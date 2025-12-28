const aiService = require('../services/aiService')
const ResumeBuilder = require('../models/ResumeBuilder')

class AIController {
  async generateResume(req, res) {
    try {
      const { user } = req
      const { jobTitle, industry, yearsOfExperience, skills, achievements, education } = req.body

      if (!jobTitle || !industry) {
        return res.status(400).json({ error: 'Job title and industry are required' })
      }

      const generatedResume = await aiService.generateResume({
        jobTitle,
        industry,
        yearsOfExperience: parseInt(yearsOfExperience) || 3,
        skills,
        achievements,
        education,
      })

      res.json({ resume: generatedResume })
    } catch (error) {
      console.error('Generate resume error:', error)
      res.status(500).json({ error: 'Failed to generate resume', message: error.message })
    }
  }

  async generateCoverLetter(req, res) {
    try {
      const { user } = req
      const { resumeId, jobDescription } = req.body

      if (!resumeId || !jobDescription) {
        return res.status(400).json({ error: 'Resume ID and job description are required' })
      }

      const resume = await ResumeBuilder.findById(resumeId)
      if (!resume) {
        return res.status(404).json({ error: 'Resume not found' })
      }

      if (resume.userId.toString() !== user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' })
      }

      const coverLetter = await aiService.generateCoverLetter(resume.toObject(), jobDescription)

      res.json({ coverLetter })
    } catch (error) {
      console.error('Generate cover letter error:', error)
      res.status(500).json({ error: 'Failed to generate cover letter', message: error.message })
    }
  }

  async suggestContent(req, res) {
    try {
      const { user } = req
      const { resumeId, section } = req.body

      if (!resumeId || !section) {
        return res.status(400).json({ error: 'Resume ID and section are required' })
      }

      const resume = await ResumeBuilder.findById(resumeId)
      if (!resume) {
        return res.status(404).json({ error: 'Resume not found' })
      }

      if (resume.userId.toString() !== user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' })
      }

      const suggestions = await aiService.improveResumeContent(resume.toObject(), section)

      res.json({ suggestions })
    } catch (error) {
      console.error('Suggest content error:', error)
      res.status(500).json({ error: 'Failed to suggest content', message: error.message })
    }
  }
}

module.exports = new AIController()
