const ResumeBuilder = require('../models/ResumeBuilder')
const ExportService = require('../services/exportService')
const { v4: uuidv4 } = require('uuid')

class ResumeBuilderController {
  // Create new resume
  async createResume(req, res) {
    try {
      const { user } = req
      const { title, template = 'modern', jobTitleTarget } = req.body

      const resume = new ResumeBuilder({
        userId: user._id,
        title: title || 'My Resume',
        template,
        jobTitleTarget,
        personalInfo: {
          fullName: user.displayName || '',
          email: user.email || ''
        }
      })

      await resume.save()
      res.status(201).json({ resume })
    } catch (error) {
      console.error('Create resume error:', error)
      res.status(500).json({ error: 'Failed to create resume', message: error.message })
    }
  }

  // Get all user resumes
  async getMyResumes(req, res) {
    try {
      const { user } = req
      const { isDraft } = req.query

      const filter = { userId: user._id }
      if (isDraft !== undefined) filter.isDraft = isDraft === 'true'

      const resumes = await ResumeBuilder.find(filter)
        .select('title template isDraft createdAt updatedAt resumeScore.overall jobTitleTarget analytics')
        .sort({ createdAt: -1 })
        .lean()

      res.json({ resumes })
    } catch (error) {
      console.error('Get resumes error:', error)
      res.status(500).json({ error: 'Failed to fetch resumes', message: error.message })
    }
  }

  // Get single resume
  async getResume(req, res) {
    try {
      const { resumeId } = req.params
      const { user } = req

      const resume = await ResumeBuilder.findById(resumeId)
      if (!resume) return res.status(404).json({ error: 'Resume not found' })
      
      if (resume.userId.toString() !== user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' })
      }

      res.json({ resume })
    } catch (error) {
      console.error('Get resume error:', error)
      res.status(500).json({ error: 'Failed to fetch resume', message: error.message })
    }
  }

  // Update resume (partial)
  async updateResume(req, res) {
    try {
      const { resumeId } = req.params
      const { user } = req
      const updateData = req.body

      const resume = await ResumeBuilder.findById(resumeId)
      if (!resume) return res.status(404).json({ error: 'Resume not found' })
      
      if (resume.userId.toString() !== user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' })
      }

      // Update allowed fields
      Object.assign(resume, updateData)
      resume.updatedAt = new Date()
      await resume.save()

      res.json({ resume })
    } catch (error) {
      console.error('Update resume error:', error)
      res.status(500).json({ error: 'Failed to update resume', message: error.message })
    }
  }

  // Update specific section
  async updateSection(req, res) {
    try {
      const { resumeId, section } = req.params
      const { user } = req
      const sectionData = req.body

      const resume = await ResumeBuilder.findById(resumeId)
      if (!resume) return res.status(404).json({ error: 'Resume not found' })
      
      if (resume.userId.toString() !== user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' })
      }

      // Update specific section
      if (resume[section] !== undefined) {
        resume[section] = sectionData
        resume.updatedAt = new Date()
        await resume.save()
      } else {
        return res.status(400).json({ error: 'Invalid section' })
      }

      res.json({ resume })
    } catch (error) {
      console.error('Update section error:', error)
      res.status(500).json({ error: 'Failed to update section', message: error.message })
    }
  }

  // Publish resume
  async publishResume(req, res) {
    try {
      const { resumeId } = req.params
      const { user } = req

      const resume = await ResumeBuilder.findById(resumeId)
      if (!resume) return res.status(404).json({ error: 'Resume not found' })
      
      if (resume.userId.toString() !== user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' })
      }

      resume.isDraft = false
      resume.isPublished = true
      if (!resume.shareableLink) {
        resume.shareableLink = uuidv4()
      }
      resume.updatedAt = new Date()
      await resume.save()

      res.json({ resume })
    } catch (error) {
      console.error('Publish resume error:', error)
      res.status(500).json({ error: 'Failed to publish resume', message: error.message })
    }
  }

  // Delete resume
  async deleteResume(req, res) {
    try {
      const { resumeId } = req.params
      const { user } = req

      const resume = await ResumeBuilder.findById(resumeId)
      if (!resume) return res.status(404).json({ error: 'Resume not found' })
      
      if (resume.userId.toString() !== user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' })
      }

      await ResumeBuilder.findByIdAndDelete(resumeId)
      res.json({ message: 'Resume deleted' })
    } catch (error) {
      console.error('Delete resume error:', error)
      res.status(500).json({ error: 'Failed to delete resume', message: error.message })
    }
  }

  // Duplicate resume
  async duplicateResume(req, res) {
    try {
      const { resumeId } = req.params
      const { user } = req

      const resume = await ResumeBuilder.findById(resumeId)
      if (!resume) return res.status(404).json({ error: 'Resume not found' })
      
      if (resume.userId.toString() !== user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' })
      }

      const newResume = new ResumeBuilder({
        ...resume.toObject(),
        _id: undefined,
        userId: user._id,
        title: `${resume.title} (Copy)`,
        isDraft: true,
        isPublished: false,
        shareableLink: undefined,
        createdAt: new Date(),
        updatedAt: new Date()
      })

      await newResume.save()
      res.status(201).json({ resume: newResume })
    } catch (error) {
      console.error('Duplicate resume error:', error)
      res.status(500).json({ error: 'Failed to duplicate resume', message: error.message })
    }
  }

  // Calculate resume score
  async calculateResumeScore(req, res) {
    try {
      const { resumeId } = req.params
      const { user } = req

      const resume = await ResumeBuilder.findById(resumeId)
      if (!resume) return res.status(404).json({ error: 'Resume not found' })
      
      if (resume.userId.toString() !== user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' })
      }

      // Calculate scores
      const completeness = calculateCompleteness(resume)
      const readability = calculateReadability(resume)
      const atsScore = calculateATSScore(resume)
      const overall = Math.round((completeness + readability + atsScore) / 3)

      resume.resumeScore = {
        overall,
        atsScore,
        readability,
        completeness
      }

      await resume.save()
      res.json({ resumeScore: resume.resumeScore })
    } catch (error) {
      console.error('Calculate score error:', error)
      res.status(500).json({ error: 'Failed to calculate score', message: error.message })
    }
  }

  // View resume (public)
  async viewPublicResume(req, res) {
    try {
      const { shareableLink } = req.params

      const resume = await ResumeBuilder.findOne({ shareableLink, isPublished: true })
      if (!resume) return res.status(404).json({ error: 'Resume not found' })

      // Increment views
      resume.analytics.views += 1
      resume.analytics.lastViewed = new Date()
      await resume.save()

      res.json({ resume })
    } catch (error) {
      console.error('View public resume error:', error)
      res.status(500).json({ error: 'Failed to fetch resume', message: error.message })
    }
  }
}

// Helper functions
function calculateCompleteness(resume) {
  let filledFields = 0
  let totalFields = 0

  const sections = {
    personalInfo: 5,
    professionalSummary: 1,
    workExperience: 3,
    education: 3,
    skills: 1,
    projects: 2,
    certifications: 2,
    languages: 1
  }

  Object.entries(sections).forEach(([section, weight]) => {
    totalFields += weight
    if (resume[section]) {
      if (Array.isArray(resume[section])) {
        filledFields += Math.min(resume[section].length, weight)
      } else if (resume[section]) {
        filledFields += weight
      }
    }
  })

  return Math.round((filledFields / totalFields) * 100)
}

function calculateReadability(resume) {
  let score = 50

  // Check for summary
  if (resume.professionalSummary && resume.professionalSummary.length > 50) score += 10

  // Check for work experience descriptions
  if (resume.workExperience && resume.workExperience.some(w => w.description && w.description.length > 30)) score += 15

  // Check for skills diversity
  if (resume.skills && resume.skills.length > 5) score += 15

  // Check for achievements
  if (resume.achievements && resume.achievements.length > 0) score += 10

  return Math.min(score, 100)
}

function calculateATSScore(resume) {
  let score = 50

  // Contact info
  if (resume.personalInfo?.email && resume.personalInfo?.phone) score += 15

  // Clear sections
  if (resume.workExperience && resume.workExperience.length > 0) score += 10
  if (resume.education && resume.education.length > 0) score += 10
  if (resume.skills && resume.skills.length > 0) score += 10

  // Check for keywords
  const allText = JSON.stringify(resume).toLowerCase()
  const atsKeywords = ['achieved', 'implemented', 'designed', 'managed', 'developed']
  const keywordCount = atsKeywords.filter(kw => allText.includes(kw)).length
  score += Math.min(keywordCount * 3, 15)

  return Math.min(score, 100)
}

  // Export resume as PDF
  async exportPDF(req, res) {
    try {
      const { user } = req
      const { resumeId } = req.params

      const resume = await ResumeBuilder.findById(resumeId)
      if (!resume) {
        return res.status(404).json({ error: 'Resume not found' })
      }

      // Check authorization
      if (resume.userId.toString() !== user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' })
      }

      const pdfBuffer = await ExportService.exportPDF(resume.toObject())
      const filename = ExportService.getFilename('pdf', resume.title)

      res.setHeader('Content-Type', 'application/pdf')
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`)
      res.send(pdfBuffer)
    } catch (error) {
      console.error('PDF export error:', error)
      res.status(500).json({ error: 'Failed to export PDF', message: error.message })
    }
  }

  // Export resume as DOCX
  async exportDOCX(req, res) {
    try {
      const { user } = req
      const { resumeId } = req.params

      const resume = await ResumeBuilder.findById(resumeId)
      if (!resume) {
        return res.status(404).json({ error: 'Resume not found' })
      }

      // Check authorization
      if (resume.userId.toString() !== user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' })
      }

      const docxBuffer = await ExportService.exportDOCX(resume.toObject())
      const filename = ExportService.getFilename('docx', resume.title)

      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`)
      res.send(docxBuffer)
    } catch (error) {
      console.error('DOCX export error:', error)
      res.status(500).json({ error: 'Failed to export DOCX', message: error.message })
    }
  }

module.exports = new ResumeBuilderController()
