'use client'

import React from 'react'

interface ResumeData {
  personalInfo?: {
    fullName?: string
    email?: string
    phone?: string
    location?: string
    website?: string
    linkedIn?: string
  }
  professionalSummary?: string
  workExperience?: Array<{
    jobTitle?: string
    companyName?: string
    company?: string
    location?: string
    startDate?: string
    endDate?: string
    description?: string
    isCurrentlyWorking?: boolean
  }>
  education?: Array<{
    institution?: string
    schoolName?: string
    degree?: string
    fieldOfStudy?: string
    field?: string
    graduationDate?: string
    startDate?: string
    endDate?: string
    gpa?: string
  }>
  skills?: Array<{
    name?: string
    skillName?: string
    category?: string
    proficiency?: string
    proficiencyLevel?: string
  }>
  projects?: Array<{
    title?: string
    projectName?: string
    link?: string
    projectLink?: string
    description?: string
  }>
  certifications?: Array<{
    name?: string
    certificationName?: string
    issuer?: string
    issuingOrganization?: string
    issueDate?: string
  }>
  languages?: Array<{
    language?: string
    languageName?: string
    proficiency?: string
    proficiencyLevel?: string
  }>
  achievements?: Array<string | { achievementTitle?: string }>
}

interface ATSFriendlyTemplateProps {
  resume: ResumeData
  isDraft?: boolean
}

export default function ATSFriendlyTemplate({ resume, isDraft = false }: ATSFriendlyTemplateProps) {
  const {
    personalInfo = {},
    professionalSummary = '',
    workExperience = [],
    education = [],
    skills = [],
    certifications = [],
    languages = [],
  } = resume

  return (
    <div className="bg-white text-gray-900 font-sans" style={{ lineHeight: '1.5' }}>
      {/* A4 Container for printing */}
      <div className="max-w-4xl mx-auto p-12">
        {/* Header */}
        <div className="border-b-2 border-gray-300 pb-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {personalInfo.fullName || 'Your Name'}
          </h1>

          {/* Contact Info */}
          <div className="flex flex-wrap gap-4 text-sm text-gray-700">
            {personalInfo.email && (
              <a href={`mailto:${personalInfo.email}`} className="hover:underline">
                {personalInfo.email}
              </a>
            )}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {personalInfo.website && (
              <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {personalInfo.website}
              </a>
            )}
            {personalInfo.linkedIn && (
              <a href={personalInfo.linkedIn} target="_blank" rel="noopener noreferrer" className="hover:underline">
                LinkedIn
              </a>
            )}
          </div>
        </div>

        {/* Professional Summary */}
        {professionalSummary && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-2">PROFESSIONAL SUMMARY</h2>
            <p className="text-sm text-gray-700 leading-relaxed">{professionalSummary}</p>
          </div>
        )}

        {/* Work Experience */}
        {workExperience && workExperience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">WORK EXPERIENCE</h2>
            <div className="space-y-4">
              {workExperience.map((job, index) => {
                const jobTitle = job.jobTitle || ''
                const companyName = job.companyName || job.company || ''
                const endDate = job.endDate || (job.isCurrentlyWorking ? 'Present' : '')

                return (
                  <div key={index} className="mb-3">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h3 className="text-sm font-bold text-gray-900">{jobTitle}</h3>
                        <p className="text-sm text-gray-700">{companyName}</p>
                      </div>
                      <span className="text-sm text-gray-700">
                        {job.startDate} – {endDate}
                      </span>
                    </div>
                    {job.location && <p className="text-sm text-gray-600">{job.location}</p>}
                    {job.description && (
                      <p className="text-sm text-gray-700 mt-1 leading-relaxed">{job.description}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Education */}
        {education && education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">EDUCATION</h2>
            <div className="space-y-3">
              {education.map((edu, index) => {
                const institution = edu.institution || edu.schoolName || ''
                const degree = edu.degree || ''
                const fieldOfStudy = edu.fieldOfStudy || edu.field || ''
                const graduationDate = edu.graduationDate || edu.endDate || edu.year || ''

                return (
                  <div key={index}>
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h3 className="text-sm font-bold text-gray-900">
                          {degree} {fieldOfStudy ? `in ${fieldOfStudy}` : ''}
                        </h3>
                        <p className="text-sm text-gray-700">{institution}</p>
                      </div>
                      <span className="text-sm text-gray-700">{graduationDate}</span>
                    </div>
                    {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills && skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-2">SKILLS</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => {
                const skillName = skill.name || skill.skillName || ''
                return (
                  <span key={index} className="inline-block text-sm text-gray-700 px-2 py-1 border border-gray-300 rounded">
                    {skillName}
                  </span>
                )
              })}
            </div>
          </div>
        )}

        {/* Certifications */}
        {certifications && certifications.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-2">CERTIFICATIONS</h2>
            <ul className="list-disc pl-5 space-y-1">
              {certifications.map((cert, index) => {
                const certName = cert.name || cert.certificationName || ''
                const issuer = cert.issuer || cert.issuingOrganization || ''

                return (
                  <li key={index} className="text-sm text-gray-700">
                    <span className="font-medium">{certName}</span>
                    {issuer && <span> – {issuer}</span>}
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        {/* Languages */}
        {languages && languages.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-2">LANGUAGES</h2>
            <div className="space-y-1">
              {languages.map((lang, index) => {
                const langName = lang.language || lang.languageName || ''
                const profLevel = lang.proficiency || lang.proficiencyLevel || ''

                return (
                  <p key={index} className="text-sm text-gray-700">
                    <span className="font-medium">{langName}</span>
                    {profLevel && <span> – {profLevel}</span>}
                  </p>
                )
              })}
            </div>
          </div>
        )}

        {/* Draft Indicator */}
        {isDraft && (
          <div className="mt-6 p-3 bg-yellow-100 border border-yellow-400 text-yellow-800 text-sm rounded">
            This is a draft resume. Publish to make it accessible.
          </div>
        )}
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body {
            margin: 0;
            padding: 0;
            background: white;
          }
        }
        @page {
          size: A4;
          margin: 0.5in;
        }
      `}</style>
    </div>
  )
}
