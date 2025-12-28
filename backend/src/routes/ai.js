const express = require('express')
const router = express.Router()
const aiController = require('../controllers/aiController')
const { authenticateToken } = require('../middleware/auth')

// Apply authentication to all routes
router.use(authenticateToken)

// AI Resume Generation
router.post('/generate-resume', aiController.generateResume)

// AI Cover Letter Generation
router.post('/generate-cover-letter', aiController.generateCoverLetter)

// AI Content Suggestions
router.post('/suggest-content', aiController.suggestContent)

module.exports = router
