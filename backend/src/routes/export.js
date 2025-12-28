const express = require('express');
const router = express.Router();
const ExportService = require('../services/exportService');

/**
 * Export resume in various formats
 * POST /api/resume/export
 */
router.post('/export', async (req, res) => {
  try {
    const { resume, format = 'pdf' } = req.body;

    if (!resume) {
      return res.status(400).json({
        success: false,
        message: 'Resume data is required'
      });
    }

    let buffer;
    let contentType;
    let filename;

    switch (format.toLowerCase()) {
      case 'pdf':
        buffer = await ExportService.exportPDF(resume);
        contentType = 'application/pdf';
        filename = ExportService.getFilename('pdf', resume.personalInfo?.fullName);
        break;
      
      case 'docx':
        buffer = await ExportService.exportDOCX(resume);
        contentType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        filename = ExportService.getFilename('docx', resume.personalInfo?.fullName);
        break;
      
      case 'odf':
        buffer = await ExportService.exportODF(resume);
        contentType = 'application/vnd.oasis.opendocument.text';
        filename = ExportService.getFilename('odf', resume.personalInfo?.fullName);
        break;
      
      default:
        return res.status(400).json({
          success: false,
          message: 'Unsupported format. Use pdf, docx, or odf'
        });
    }

    res.set({
      'Content-Type': contentType,
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Length': buffer.length
    });

    res.send(buffer);

  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to export resume',
      error: error.message
    });
  }
});

/**
 * Get supported export formats
 * GET /api/resume/export/formats
 */
router.get('/export/formats', (req, res) => {
  res.json({
    success: true,
    formats: [
      {
        name: 'PDF',
        value: 'pdf',
        description: 'Portable Document Format - Best for sharing and printing',
        extension: '.pdf'
      },
      {
        name: 'DOCX',
        value: 'docx',
        description: 'Microsoft Word Document - Editable format',
        extension: '.docx'
      },
      {
        name: 'ODF',
        value: 'odf',
        description: 'Open Document Format - Open standard document format',
        extension: '.odt'
      }
    ]
  });
});

module.exports = router;