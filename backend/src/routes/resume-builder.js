const express = require('express')
const router = express.Router()
const resumeBuilderController = require('../controllers/resumeBuilderController')
const { authenticateToken } = require('../middleware/auth')

// Apply authentication to all routes
router.use(authenticateToken)

// Resume CRUD operations
router.post('/', resumeBuilderController.createResume)
router.get('/', resumeBuilderController.getMyResumes)
router.get('/:resumeId', resumeBuilderController.getResume)
router.put('/:resumeId', resumeBuilderController.updateResume)
router.put('/:resumeId/section/:section', resumeBuilderController.updateSection)
router.delete('/:resumeId', resumeBuilderController.deleteResume)
router.post('/:resumeId/duplicate', resumeBuilderController.duplicateResume)
router.post('/:resumeId/publish', resumeBuilderController.publishResume)
router.post('/:resumeId/score', resumeBuilderController.calculateResumeScore)

// Export operations
router.get('/:resumeId/export/pdf', resumeBuilderController.exportPDF)
router.get('/:resumeId/export/docx', resumeBuilderController.exportDOCX)

// Public routes (no auth needed)
router.get('/public/:shareableLink', resumeBuilderController.viewPublicResume)

module.exports = router
