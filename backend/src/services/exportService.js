const jsPDF = require('jspdf');
const { Document, Packer, Paragraph, TextRun, Table, TableCell, TableRow, BorderStyle, UnderlineType, ImageRun } = require('docx');
const fs = require('fs');
const path = require('path');
const JSZip = require('jszip');
const axios = require('axios');

/**
 * Resume Export Service - Handles PDF and DOCX generation
 */

class ExportService {
  /**
   * Export resume as PDF with photo support
   * @param {Object} resume - Resume document from MongoDB
   * @returns {Buffer} PDF file buffer
   */
  static async exportPDF(resume) {
    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 15;
      const contentWidth = pageWidth - 2 * margin;
      let yPosition = margin;
      
      // Add photo if available
      let photoHeight = 0;
      if (resume.personalInfo.photo) {
        try {
          const photoSize = 30;
          doc.addImage(resume.personalInfo.photo, 'JPEG', pageWidth - margin - photoSize, margin, photoSize, photoSize);
          photoHeight = photoSize + 5;
        } catch (error) {
          console.warn('Failed to add photo to PDF:', error.message);
        }
      }

      // Helper function to add section with title
      const addSection = (title) => {
        if (yPosition > pageHeight - 20) {
          doc.addPage();
          yPosition = margin;
        }
        doc.setFontSize(12);
        doc.setFont(undefined, 'bold');
        doc.text(title.toUpperCase(), margin, yPosition);
        yPosition += 8;
        doc.setLineWidth(0.5);
        doc.line(margin, yPosition, pageWidth - margin, yPosition);
        yPosition += 5;
        doc.setFont(undefined, 'normal');
        doc.setFontSize(10);
        return yPosition;
      };

      // Helper to check and add page break
      const checkPageBreak = (neededSpace = 10) => {
        if (yPosition + neededSpace > pageHeight - margin) {
          doc.addPage();
          yPosition = margin;
        }
      };

      // Header - Personal Info
      doc.setFontSize(18);
      doc.setFont(undefined, 'bold');
      yPosition = Math.max(margin + 5, photoHeight + margin);
      if (resume.personalInfo.fullName) {
        doc.text(resume.personalInfo.fullName, margin, yPosition);
        yPosition += 10;
      }
      
      // Add professional title if available
      if (resume.personalInfo.title) {
        doc.setFontSize(12);
        doc.setFont(undefined, 'italic');
        doc.text(resume.personalInfo.title, margin, yPosition);
        yPosition += 6;
      }

      doc.setFontSize(9);
      doc.setFont(undefined, 'normal');
      const contactInfo = [];
      if (resume.personalInfo.email) contactInfo.push(resume.personalInfo.email);
      if (resume.personalInfo.phone) contactInfo.push(resume.personalInfo.phone);
      if (resume.personalInfo.location) contactInfo.push(resume.personalInfo.location);
      if (resume.personalInfo.website) contactInfo.push(resume.personalInfo.website);
      if (resume.personalInfo.linkedIn) contactInfo.push(`LinkedIn: ${resume.personalInfo.linkedIn}`);

      if (contactInfo.length > 0) {
        doc.text(contactInfo.join(' | '), margin, yPosition);
        yPosition += 5;
      }

      yPosition += 5;

      // Professional Summary
      if (resume.professionalSummary) {
        checkPageBreak(15);
        addSection('Professional Summary');
        const summaryLines = doc.splitTextToSize(resume.professionalSummary, contentWidth);
        doc.text(summaryLines, margin, yPosition);
        yPosition += summaryLines.length * 4 + 3;
      }

      // Work Experience
      if (resume.workExperience && resume.workExperience.length > 0) {
        checkPageBreak(20);
        addSection('Work Experience');
        
        resume.workExperience.forEach((job) => {
          checkPageBreak(15);
          doc.setFont(undefined, 'bold');
          doc.setFontSize(11);
          doc.text(`${job.jobTitle} - ${job.companyName}`, margin, yPosition);
          yPosition += 5;
          
          doc.setFont(undefined, 'normal');
          doc.setFontSize(9);
          doc.text(`${job.startDate} - ${job.endDate || 'Present'} | ${job.location || ''}`, margin, yPosition);
          yPosition += 4;
          
          if (job.description) {
            const descLines = doc.splitTextToSize(`• ${job.description}`, contentWidth - 5);
            doc.text(descLines, margin + 5, yPosition);
            yPosition += descLines.length * 4 + 3;
          }
        });
      }

      // Education
      if (resume.education && resume.education.length > 0) {
        checkPageBreak(20);
        addSection('Education');
        
        resume.education.forEach((edu) => {
          checkPageBreak(12);
          doc.setFont(undefined, 'bold');
          doc.setFontSize(11);
          doc.text(`${edu.degree} in ${edu.fieldOfStudy}`, margin, yPosition);
          yPosition += 5;
          
          doc.setFont(undefined, 'normal');
          doc.setFontSize(9);
          doc.text(`${edu.schoolName}, ${edu.graduationDate}`, margin, yPosition);
          yPosition += 4;
          
          if (edu.description) {
            const descLines = doc.splitTextToSize(edu.description, contentWidth);
            doc.text(descLines, margin, yPosition);
            yPosition += descLines.length * 4 + 3;
          }
        });
      }

      // Skills
      if (resume.skills && resume.skills.length > 0) {
        checkPageBreak(15);
        addSection('Skills');
        
        const skillsByProficiency = {};
        resume.skills.forEach((skill) => {
          const level = skill.proficiencyLevel || 'Intermediate';
          if (!skillsByProficiency[level]) skillsByProficiency[level] = [];
          skillsByProficiency[level].push(skill.skillName);
        });

        Object.entries(skillsByProficiency).forEach(([level, skills]) => {
          checkPageBreak(8);
          doc.setFont(undefined, 'bold');
          doc.setFontSize(10);
          doc.text(`${level}:`, margin, yPosition);
          
          doc.setFont(undefined, 'normal');
          const skillsText = skills.join(', ');
          const skillLines = doc.splitTextToSize(skillsText, contentWidth - 5);
          doc.text(skillLines, margin + 5, yPosition + 4);
          yPosition += skillLines.length * 4 + 5;
        });
      }

      // Projects
      if (resume.projects && resume.projects.length > 0) {
        checkPageBreak(20);
        addSection('Projects');
        
        resume.projects.forEach((project) => {
          checkPageBreak(12);
          doc.setFont(undefined, 'bold');
          doc.setFontSize(11);
          doc.text(project.projectName, margin, yPosition);
          yPosition += 5;
          
          doc.setFont(undefined, 'normal');
          doc.setFontSize(9);
          if (project.projectLink) {
            doc.text(`Link: ${project.projectLink}`, margin, yPosition);
            yPosition += 4;
          }
          
          if (project.description) {
            const descLines = doc.splitTextToSize(project.description, contentWidth);
            doc.text(descLines, margin, yPosition);
            yPosition += descLines.length * 4 + 2;
          }
        });
      }

      // Certifications
      if (resume.certifications && resume.certifications.length > 0) {
        checkPageBreak(15);
        addSection('Certifications');
        
        resume.certifications.forEach((cert) => {
          checkPageBreak(8);
          doc.setFont(undefined, 'bold');
          doc.setFontSize(10);
          doc.text(`• ${cert.certificationName}`, margin, yPosition);
          
          doc.setFont(undefined, 'normal');
          doc.setFontSize(9);
          doc.text(`${cert.issuingOrganization}, ${cert.issueDate}`, margin + 5, yPosition + 4);
          yPosition += 8;
        });
      }

      // Languages
      if (resume.languages && resume.languages.length > 0) {
        checkPageBreak(10);
        addSection('Languages');
        
        const langText = resume.languages
          .map((lang) => `${lang.languageName} (${lang.proficiencyLevel})`)
          .join(', ');
        const langLines = doc.splitTextToSize(langText, contentWidth);
        doc.text(langLines, margin, yPosition);
        yPosition += langLines.length * 4;
      }

      // Achievements
      if (resume.achievements && resume.achievements.length > 0) {
        checkPageBreak(15);
        addSection('Achievements');
        
        resume.achievements.forEach((achievement) => {
          checkPageBreak(8);
          doc.setFont(undefined, 'normal');
          const achLines = doc.splitTextToSize(`• ${achievement.achievementTitle}`, contentWidth - 5);
          doc.text(achLines, margin + 5, yPosition);
          yPosition += achLines.length * 4 + 2;
        });
      }

      return Buffer.from(doc.output('arraybuffer'));
    } catch (error) {
      throw new Error(`PDF generation failed: ${error.message}`);
    }
  }

  /**
   * Export resume as DOCX
   * @param {Object} resume - Resume document from MongoDB
   * @returns {Buffer} DOCX file buffer
   */
  static async exportDOCX(resume) {
    try {
      const sections = [];

      // Personal Info Header
      const headerText = [];
      if (resume.personalInfo.fullName) {
        headerText.push(
          new Paragraph({
            text: resume.personalInfo.fullName,
            bold: true,
            size: 32,
          })
        );
      }

      const contactInfo = [];
      if (resume.personalInfo.email) contactInfo.push(resume.personalInfo.email);
      if (resume.personalInfo.phone) contactInfo.push(resume.personalInfo.phone);
      if (resume.personalInfo.location) contactInfo.push(resume.personalInfo.location);
      if (resume.personalInfo.website) contactInfo.push(resume.personalInfo.website);
      if (resume.personalInfo.linkedIn) contactInfo.push(`LinkedIn: ${resume.personalInfo.linkedIn}`);

      if (contactInfo.length > 0) {
        headerText.push(
          new Paragraph({
            text: contactInfo.join(' | '),
            size: 18,
          })
        );
      }

      sections.push(...headerText);
      sections.push(new Paragraph(''));

      // Helper to create section heading
      const createSectionHeading = (title) => [
        new Paragraph({
          text: title.toUpperCase(),
          bold: true,
          size: 24,
          border: {
            bottom: {
              color: '000000',
              space: 1,
              style: BorderStyle.SINGLE,
              size: 6,
            },
          },
        }),
        new Paragraph(''),
      ];

      // Professional Summary
      if (resume.professionalSummary) {
        sections.push(...createSectionHeading('Professional Summary'));
        sections.push(
          new Paragraph({
            text: resume.professionalSummary,
            size: 20,
          })
        );
        sections.push(new Paragraph(''));
      }

      // Work Experience
      if (resume.workExperience && resume.workExperience.length > 0) {
        sections.push(...createSectionHeading('Work Experience'));
        resume.workExperience.forEach((job) => {
          sections.push(
            new Paragraph({
              text: `${job.jobTitle} - ${job.companyName}`,
              bold: true,
              size: 22,
            })
          );
          sections.push(
            new Paragraph({
              text: `${job.startDate} - ${job.endDate || 'Present'} | ${job.location || ''}`,
              italic: true,
              size: 18,
            })
          );
          if (job.description) {
            sections.push(
              new Paragraph({
                text: job.description,
                size: 20,
              })
            );
          }
          sections.push(new Paragraph(''));
        });
      }

      // Education
      if (resume.education && resume.education.length > 0) {
        sections.push(...createSectionHeading('Education'));
        resume.education.forEach((edu) => {
          sections.push(
            new Paragraph({
              text: `${edu.degree} in ${edu.fieldOfStudy}`,
              bold: true,
              size: 22,
            })
          );
          sections.push(
            new Paragraph({
              text: `${edu.schoolName}, ${edu.graduationDate}`,
              size: 20,
            })
          );
          if (edu.description) {
            sections.push(
              new Paragraph({
                text: edu.description,
                size: 20,
              })
            );
          }
          sections.push(new Paragraph(''));
        });
      }

      // Skills
      if (resume.skills && resume.skills.length > 0) {
        sections.push(...createSectionHeading('Skills'));
        const skillsByProficiency = {};
        resume.skills.forEach((skill) => {
          const level = skill.proficiencyLevel || 'Intermediate';
          if (!skillsByProficiency[level]) skillsByProficiency[level] = [];
          skillsByProficiency[level].push(skill.skillName);
        });

        Object.entries(skillsByProficiency).forEach(([level, skills]) => {
          sections.push(
            new Paragraph({
              text: `${level}: ${skills.join(', ')}`,
              size: 20,
            })
          );
        });
        sections.push(new Paragraph(''));
      }

      // Projects
      if (resume.projects && resume.projects.length > 0) {
        sections.push(...createSectionHeading('Projects'));
        resume.projects.forEach((project) => {
          sections.push(
            new Paragraph({
              text: project.projectName,
              bold: true,
              size: 22,
            })
          );
          if (project.projectLink) {
            sections.push(
              new Paragraph({
                text: `Link: ${project.projectLink}`,
                size: 20,
              })
            );
          }
          if (project.description) {
            sections.push(
              new Paragraph({
                text: project.description,
                size: 20,
              })
            );
          }
          sections.push(new Paragraph(''));
        });
      }

      // Certifications
      if (resume.certifications && resume.certifications.length > 0) {
        sections.push(...createSectionHeading('Certifications'));
        resume.certifications.forEach((cert) => {
          sections.push(
            new Paragraph({
              text: `${cert.certificationName} - ${cert.issuingOrganization}, ${cert.issueDate}`,
              size: 20,
            })
          );
        });
        sections.push(new Paragraph(''));
      }

      // Languages
      if (resume.languages && resume.languages.length > 0) {
        sections.push(...createSectionHeading('Languages'));
        const langText = resume.languages
          .map((lang) => `${lang.languageName} (${lang.proficiencyLevel})`)
          .join(', ');
        sections.push(
          new Paragraph({
            text: langText,
            size: 20,
          })
        );
        sections.push(new Paragraph(''));
      }

      // Achievements
      if (resume.achievements && resume.achievements.length > 0) {
        sections.push(...createSectionHeading('Achievements'));
        resume.achievements.forEach((achievement) => {
          sections.push(
            new Paragraph({
              text: `• ${achievement.achievementTitle}`,
              size: 20,
            })
          );
        });
      }

      const doc = new Document({
        sections: [
          {
            children: sections,
          },
        ],
      });

      const buffer = await Packer.toBuffer(doc);
      return buffer;
    } catch (error) {
      throw new Error(`DOCX generation failed: ${error.message}`);
    }
  }

  /**
   * Export resume as ODF (Open Document Format)
   * @param {Object} resume - Resume document from MongoDB
   * @returns {Buffer} ODF file buffer
   */
  static async exportODF(resume) {
    try {
      const zip = new JSZip();
      
      // Create ODF structure
      zip.file('mimetype', 'application/vnd.oasis.opendocument.text');
      
      // META-INF folder
      const metaInf = zip.folder('META-INF');
      metaInf.file('manifest.xml', `<?xml version="1.0" encoding="UTF-8"?>
<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0">
  <manifest:file-entry manifest:full-path="/" manifest:media-type="application/vnd.oasis.opendocument.text"/>
  <manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/>
  <manifest:file-entry manifest:full-path="styles.xml" manifest:media-type="text/xml"/>
  <manifest:file-entry manifest:full-path="meta.xml" manifest:media-type="text/xml"/>
</manifest:manifest>`);
      
      // Meta information
      zip.file('meta.xml', `<?xml version="1.0" encoding="UTF-8"?>
<office:document-meta xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0">
  <office:meta>
    <meta:generator>AI Resume Builder</meta:generator>
    <meta:creation-date>${new Date().toISOString()}</meta:creation-date>
    <meta:document-statistic meta:character-count="0" meta:word-count="0" meta:paragraph-count="0"/>
  </office:meta>
</office:document-meta>`);
      
      // Styles
      zip.file('styles.xml', `<?xml version="1.0" encoding="UTF-8"?>
<office:document-styles xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0" xmlns:fo="urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0">
  <office:styles>
    <style:style style:name="Standard" style:family="paragraph" style:class="text"/>
    <style:style style:name="Heading_20_1" style:display-name="Heading 1" style:family="paragraph" style:parent-style-name="Heading" style:class="text">
      <style:text-properties fo:font-size="18pt" fo:font-weight="bold"/>
    </style:style>
    <style:style style:name="Heading_20_2" style:display-name="Heading 2" style:family="paragraph" style:parent-style-name="Heading" style:class="text">
      <style:text-properties fo:font-size="14pt" fo:font-weight="bold"/>
    </style:style>
  </office:styles>
</office:document-styles>`);
      
      // Content
      let content = `<?xml version="1.0" encoding="UTF-8"?>
<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0" xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0">
  <office:body>
    <office:text>`;
      
      // Personal Information
      if (resume.personalInfo.fullName) {
        content += `\n      <text:h text:style-name="Heading_20_1">${this.escapeXml(resume.personalInfo.fullName)}</text:h>`;
      }
      
      if (resume.personalInfo.title) {
        content += `\n      <text:p><text:span style:font-style="italic">${this.escapeXml(resume.personalInfo.title)}</text:span></text:p>`;
      }
      
      // Contact Information
      const contactInfo = [];
      if (resume.personalInfo.email) contactInfo.push(resume.personalInfo.email);
      if (resume.personalInfo.phone) contactInfo.push(resume.personalInfo.phone);
      if (resume.personalInfo.location) contactInfo.push(resume.personalInfo.location);
      if (resume.personalInfo.website) contactInfo.push(resume.personalInfo.website);
      if (resume.personalInfo.linkedIn) contactInfo.push(`LinkedIn: ${resume.personalInfo.linkedIn}`);
      
      if (contactInfo.length > 0) {
        content += `\n      <text:p>${this.escapeXml(contactInfo.join(' | '))}</text:p>`;
      }
      
      content += `\n      <text:p></text:p>`; // Empty line
      
      // Professional Summary
      if (resume.professionalSummary) {
        content += `\n      <text:h text:style-name="Heading_20_2">PROFESSIONAL SUMMARY</text:h>`;
        content += `\n      <text:p>${this.escapeXml(resume.professionalSummary)}</text:p>`;
        content += `\n      <text:p></text:p>`;
      }
      
      // Work Experience
      if (resume.workExperience && resume.workExperience.length > 0) {
        content += `\n      <text:h text:style-name="Heading_20_2">WORK EXPERIENCE</text:h>`;
        resume.workExperience.forEach((job) => {
          content += `\n      <text:p><text:span style:font-weight="bold">${this.escapeXml(job.jobTitle)} - ${this.escapeXml(job.companyName)}</text:span></text:p>`;
          content += `\n      <text:p><text:span style:font-style="italic">${this.escapeXml(job.startDate)} - ${this.escapeXml(job.endDate || 'Present')} | ${this.escapeXml(job.location || '')}</text:span></text:p>`;
          if (job.description) {
            content += `\n      <text:p>• ${this.escapeXml(job.description)}</text:p>`;
          }
          content += `\n      <text:p></text:p>`;
        });
      }
      
      // Education
      if (resume.education && resume.education.length > 0) {
        content += `\n      <text:h text:style-name="Heading_20_2">EDUCATION</text:h>`;
        resume.education.forEach((edu) => {
          content += `\n      <text:p><text:span style:font-weight="bold">${this.escapeXml(edu.degree)} in ${this.escapeXml(edu.fieldOfStudy)}</text:span></text:p>`;
          content += `\n      <text:p>${this.escapeXml(edu.schoolName)}, ${this.escapeXml(edu.graduationDate)}</text:p>`;
          if (edu.description) {
            content += `\n      <text:p>${this.escapeXml(edu.description)}</text:p>`;
          }
          content += `\n      <text:p></text:p>`;
        });
      }
      
      // Skills
      if (resume.skills && resume.skills.length > 0) {
        content += `\n      <text:h text:style-name="Heading_20_2">SKILLS</text:h>`;
        const skillsByProficiency = {};
        resume.skills.forEach((skill) => {
          const level = skill.proficiencyLevel || 'Intermediate';
          if (!skillsByProficiency[level]) skillsByProficiency[level] = [];
          skillsByProficiency[level].push(skill.skillName);
        });
        
        Object.entries(skillsByProficiency).forEach(([level, skills]) => {
          content += `\n      <text:p><text:span style:font-weight="bold">${this.escapeXml(level)}:</text:span> ${this.escapeXml(skills.join(', '))}</text:p>`;
        });
        content += `\n      <text:p></text:p>`;
      }
      
      // Projects
      if (resume.projects && resume.projects.length > 0) {
        content += `\n      <text:h text:style-name="Heading_20_2">PROJECTS</text:h>`;
        resume.projects.forEach((project) => {
          content += `\n      <text:p><text:span style:font-weight="bold">${this.escapeXml(project.projectName)}</text:span></text:p>`;
          if (project.projectLink) {
            content += `\n      <text:p>Link: ${this.escapeXml(project.projectLink)}</text:p>`;
          }
          if (project.description) {
            content += `\n      <text:p>${this.escapeXml(project.description)}</text:p>`;
          }
          content += `\n      <text:p></text:p>`;
        });
      }
      
      // Certifications
      if (resume.certifications && resume.certifications.length > 0) {
        content += `\n      <text:h text:style-name="Heading_20_2">CERTIFICATIONS</text:h>`;
        resume.certifications.forEach((cert) => {
          content += `\n      <text:p>• <text:span style:font-weight="bold">${this.escapeXml(cert.certificationName)}</text:span> - ${this.escapeXml(cert.issuingOrganization)}, ${this.escapeXml(cert.issueDate)}</text:p>`;
        });
        content += `\n      <text:p></text:p>`;
      }
      
      // Languages
      if (resume.languages && resume.languages.length > 0) {
        content += `\n      <text:h text:style-name="Heading_20_2">LANGUAGES</text:h>`;
        const langText = resume.languages
          .map((lang) => `${lang.languageName} (${lang.proficiencyLevel})`)
          .join(', ');
        content += `\n      <text:p>${this.escapeXml(langText)}</text:p>`;
        content += `\n      <text:p></text:p>`;
      }
      
      // Achievements
      if (resume.achievements && resume.achievements.length > 0) {
        content += `\n      <text:h text:style-name="Heading_20_2">ACHIEVEMENTS</text:h>`;
        resume.achievements.forEach((achievement) => {
          content += `\n      <text:p>• ${this.escapeXml(achievement.achievementTitle)}</text:p>`;
        });
      }
      
      content += `\n    </office:text>
  </office:body>
</office:document-content>`;
      
      zip.file('content.xml', content);
      
      const buffer = await zip.generateAsync({ type: 'nodebuffer' });
      return buffer;
    } catch (error) {
      throw new Error(`ODF generation failed: ${error.message}`);
    }
  }
  
  /**
   * Escape XML special characters
   * @param {string} text - Text to escape
   * @returns {string} Escaped text
   */
  static escapeXml(text) {
    if (!text) return '';
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  /**
   * Get resume filename with timestamp
   * @param {string} format - 'pdf', 'docx', or 'odf'
   * @param {string} resumeTitle - Resume title from DB
   * @returns {string} Filename
   */
  static getFilename(format, resumeTitle) {
    const sanitized = (resumeTitle || 'Resume')
      .replace(/[^a-z0-9]/gi, '_')
      .toLowerCase()
      .substring(0, 30);
    const timestamp = new Date().toISOString().split('T')[0];
    const extension = format === 'odf' ? 'odt' : format;
    return `${sanitized}_${timestamp}.${extension}`;
  }
}

module.exports = ExportService;
