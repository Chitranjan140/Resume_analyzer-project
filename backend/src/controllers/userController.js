const User = require('../models/User')
const Resume = require('../models/Resume')
const JobMatch = require('../models/JobMatch')

class UserController {
  async getProfile(req, res) {
    try {
      const { user } = req

      res.json({
        profile: {
          id: user._id,
          email: user.email,
          name: user.name,
          profilePicture: user.profilePicture,
          subscription: user.subscription,
          usageStats: user.usageStats,
          preferences: user.preferences,
          memberSince: user.createdAt
        }
      })
    } catch (error) {
      console.error('Get profile error:', error)
      res.status(500).json({
        error: 'Failed to get profile',
        message: error.message || 'Failed to retrieve user profile'
      })
    }
  }

  async updateProfile(req, res) {
    try {
      const { user } = req
      const { name, preferences } = req.body

      const updateData = {}
      
      if (name && name.trim()) {
        updateData.name = name.trim()
      }
      
      if (preferences) {
        if (preferences.theme && ['light', 'dark'].includes(preferences.theme)) {
          updateData['preferences.theme'] = preferences.theme
        }
        if (typeof preferences.notifications === 'boolean') {
          updateData['preferences.notifications'] = preferences.notifications
        }
      }

      const updatedUser = await User.findByIdAndUpdate(
        user._id,
        { $set: updateData },
        { new: true, runValidators: true }
      )

      res.json({
        message: 'Profile updated successfully',
        profile: {
          id: updatedUser._id,
          email: updatedUser.email,
          name: updatedUser.name,
          profilePicture: updatedUser.profilePicture,
          subscription: updatedUser.subscription,
          preferences: updatedUser.preferences
        }
      })
    } catch (error) {
      console.error('Update profile error:', error)
      res.status(500).json({
        error: 'Failed to update profile',
        message: error.message || 'Failed to update user profile'
      })
    }
  }

  async getDashboard(req, res) {
    try {
      const { user } = req
      const userId = user._id
      const startTime = Date.now()

      // Execute all queries in parallel for better performance
      const [resumeStats, matchStats, recentResumes, recentMatches] = await Promise.all([
        // Resume statistics - use faster countDocuments and simple aggregation
        Promise.all([
          Resume.countDocuments({ userId }),
          Resume.countDocuments({ userId, status: 'analyzed' }),
          Resume.aggregate([
            { $match: { userId } },
            { $group: { _id: null, avg: { $avg: '$analysis.overallScore' } } }
          ]),
          Resume.aggregate([
            { $match: { userId } },
            { $group: { _id: null, avg: { $avg: '$analysis.atsScore' } } }
          ])
        ]).then(([total, analyzed, scoreRes, atsRes]) => ({
          totalResumes: total,
          analyzedResumes: analyzed,
          averageScore: Math.round(scoreRes[0]?.avg || 0),
          averageAtsScore: Math.round(atsRes[0]?.avg || 0)
        })),
        
        // Job match statistics - use countDocuments for faster counts
        Promise.all([
          JobMatch.countDocuments({ userId }),
          JobMatch.aggregate([
            { $match: { userId } },
            { $group: { _id: null, avg: { $avg: '$matchScore' } } }
          ]),
          JobMatch.countDocuments({ userId, matchScore: { $gte: 80 } })
        ]).then(([total, scoreRes, highMatches]) => ({
          totalMatches: total,
          averageMatchScore: Math.round(scoreRes[0]?.avg || 0),
          highMatches: highMatches
        })),

        // Recent resumes with minimal data
        Resume.find({ userId })
          .select('originalName status createdAt analysis.overallScore')
          .sort({ createdAt: -1 })
          .limit(5)
          .lean(),
        
        // Recent job matches with minimal data
        JobMatch.find({ userId })
          .select('jobTitle company matchScore createdAt')
          .sort({ createdAt: -1 })
          .limit(5)
          .lean()
      ])

      // Combine and sort recent activity
      const recentActivity = [
        ...recentResumes.map(resume => ({
          id: resume._id,
          type: 'resume',
          title: `Uploaded "${resume.originalName}"`,
          subtitle: `Score: ${resume.analysis?.overallScore || 'Not analyzed'}`,
          timestamp: resume.createdAt,
          status: resume.status
        })),
        ...recentMatches.map(match => ({
          id: match._id,
          type: 'match',
          title: `Matched with "${match.jobTitle}"`,
          subtitle: `${match.company} - ${match.matchScore}% match`,
          timestamp: match.createdAt,
          status: 'completed'
        }))
      ].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 10)

      const duration = Date.now() - startTime
      console.log(`[Dashboard] Query completed in ${duration}ms for user ${userId}`)

      res.json({
        dashboard: {
          stats: {
            totalResumes: resumeStats.totalResumes,
            analyzedResumes: resumeStats.analyzedResumes,
            totalMatches: matchStats.totalMatches,
            averageScore: resumeStats.averageScore,
            averageAtsScore: resumeStats.averageAtsScore,
            averageMatchScore: matchStats.averageMatchScore,
            highMatches: matchStats.highMatches
          },
          topSkills: [],
          recentActivity,
          usageStats: user.usageStats,
          subscription: user.subscription
        }
      })
    } catch (error) {
      console.error('Get dashboard error:', error)
      res.status(500).json({
        error: 'Failed to get dashboard',
        message: error.message || 'Failed to retrieve dashboard data'
      })
    }
  }

  async getTopSkills(req, res) {
    try {
      const { user } = req
      const userId = user._id

      // Get top skills aggregation
      const topSkills = await Resume.aggregate([
        { $match: { userId, status: 'analyzed' } },
        { $unwind: '$analysis.technicalSkills' },
        {
          $group: {
            _id: '$analysis.technicalSkills.name',
            category: { $first: '$analysis.technicalSkills.category' },
            count: { $sum: 1 },
            avgProficiency: { $avg: '$analysis.technicalSkills.yearsOfExperience' }
          }
        },
        { $sort: { count: -1 } },
        { $limit: 10 }
      ])

      const skills = topSkills.map(skill => ({
        name: skill._id,
        category: skill.category,
        count: skill.count,
        experience: Math.round(skill.avgProficiency || 0)
      }))

      res.json({ skills })
    } catch (error) {
      console.error('Get top skills error:', error)
      res.status(500).json({
        error: 'Failed to get top skills',
        message: error.message || 'Failed to retrieve top skills'
      })
    }
  }

  async getUsageStats(req, res) {
    try {
      const { user } = req

      const limits = {
        free: {
          resumesUploaded: 3,
          analysesPerformed: 5,
          jobMatches: 10
        },
        premium: {
          resumesUploaded: 20,
          analysesPerformed: 50,
          jobMatches: 100
        },
        enterprise: {
          resumesUploaded: Infinity,
          analysesPerformed: Infinity,
          jobMatches: Infinity
        }
      }

      const userLimits = limits[user.subscription] || limits.free

      res.json({
        usage: {
          current: user.usageStats,
          limits: userLimits,
          subscription: user.subscription,
          percentageUsed: {
            resumesUploaded: userLimits.resumesUploaded === Infinity 
              ? 0 
              : Math.round((user.usageStats.resumesUploaded / userLimits.resumesUploaded) * 100),
            analysesPerformed: userLimits.analysesPerformed === Infinity 
              ? 0 
              : Math.round((user.usageStats.analysesPerformed / userLimits.analysesPerformed) * 100),
            jobMatches: userLimits.jobMatches === Infinity 
              ? 0 
              : Math.round((user.usageStats.jobMatches / userLimits.jobMatches) * 100)
          }
        }
      })
    } catch (error) {
      console.error('Get usage stats error:', error)
      res.status(500).json({
        error: 'Failed to get usage stats',
        message: error.message || 'Failed to retrieve usage statistics'
      })
    }
  }
}

module.exports = new UserController()