'use client'

import React from 'react'

type ColorTheme = 'indigo' | 'pink' | 'maroon' | 'blue'

interface ResumeData {
  personalInfo?: {
    fullName?: string
    email?: string
    phone?: string
    location?: string
    website?: string
    linkedIn?: string
    profileImage?: string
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

interface MinimalTemplateProps {
  resume: ResumeData
  colorTheme?: ColorTheme
  isDraft?: boolean
  showPremiumBadge?: boolean
}

const themeColors = {
  indigo: {
    primary: '#4F46E5',
    light: '#E0E7FF',
    dark: '#312E81',
    accent: '#6366F1',
  },
  pink: {
    primary: '#EC4899',
    light: '#FCE7F3',
    dark: '#831843',
    accent: '#F472B6',
  },
  maroon: {
    primary: '#7F1D1D',
    light: '#FEE2E2',
    dark: '#450A0A',
    accent: '#B91C1C',
  },
  blue: {
    primary: '#60A5FA',
    light: '#DBEAFE',
    dark: '#1E3A8A',
    accent: '#93C5FD',
  },
}

const getProficiencyDots = (level?: string) => {
  const levels = {
    Beginner: 1,
    Intermediate: 2,
    Advanced: 3,
    Expert: 4,
  }
  return levels[level as keyof typeof levels] || 2
}

export default function MinimalTemplate({
  resume,
  colorTheme = 'indigo',
  isDraft = false,
  showPremiumBadge = true,
}: MinimalTemplateProps) {
  const theme = themeColors[colorTheme]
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
    <div className="bg-white text-gray-900 min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      {/* A4 Print Container */}
      <div className="max-w-4xl mx-auto" style={{ aspectRatio: '210 / 297' }}>
        {/* Premium Badge */}
        {showPremiumBadge && (
          <div
            className="absolute top-6 right-6 px-4 py-2 rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: theme.primary }}
          >
            PREMIUM
          </div>
        )}

        <div className="grid grid-cols-3 gap-8 p-12 h-full">
          {/* LEFT SIDEBAR */}
          <div className="space-y-8">
            {/* Profile Section */}
            <div className="space-y-4">
              {personalInfo.profileImage && (
                <div className="flex justify-center mb-4">
                  <div
                    className="w-32 h-32 rounded-full overflow-hidden border-4"
                    style={{ borderColor: theme.primary }}
                  >
                    <img
                      src={personalInfo.profileImage}
                      alt={personalInfo.fullName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}

              <div className="text-center space-y-2">
                <h1 className="text-2xl font-bold" style={{ color: theme.dark }}>
                  {personalInfo.fullName || 'Your Name'}
                </h1>
                {personalInfo.email && (
                  <p className="text-sm text-gray-600">{personalInfo.email}</p>
                )}
                {personalInfo.phone && (
                  <p className="text-sm text-gray-600">{personalInfo.phone}</p>
                )}
                {personalInfo.location && (
                  <p className="text-sm text-gray-600">{personalInfo.location}</p>
                )}
              </div>
            </div>

            {/* Contact Links */}
            <div className="space-y-2 pt-4 border-t-2" style={{ borderColor: theme.light }}>
              {personalInfo.website && (
                <a href={personalInfo.website} className="text-sm hover:underline flex items-center gap-2">
                  <span style={{ color: theme.primary }}>🌐</span> {personalInfo.website}
                </a>
              )}
              {personalInfo.linkedIn && (
                <a href={personalInfo.linkedIn} className="text-sm hover:underline flex items-center gap-2">
                  <span style={{ color: theme.primary }}>💼</span> LinkedIn
                </a>
              )}
            </div>

            {/* Skills Section */}
            {skills && skills.length > 0 && (
              <div className="space-y-3 pt-4 border-t-2" style={{ borderColor: theme.light }}>
                <h3 className="font-bold text-lg" style={{ color: theme.dark }}>
                  SKILLS
                </h3>
                <div className="space-y-3">
                  {skills.map((skill, index) => {
                    const skillName = skill.name || skill.skillName || ''
                    const profLevel = skill.proficiency || skill.proficiencyLevel || 'Intermediate'
                    const dots = getProficiencyDots(profLevel)

                    return (
                      <div key={index} className="space-y-1">
                        <p className="text-sm font-medium">{skillName}</p>
                        <div className="flex gap-1">
                          {[...Array(4)].map((_, i) => (
                            <div
                              key={i}
                              className="w-2 h-2 rounded-full"
                              style={{
                                backgroundColor: i < dots ? theme.primary : '#E5E7EB',
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Languages Section */}
            {languages && languages.length > 0 && (
              <div className="space-y-3 pt-4 border-t-2" style={{ borderColor: theme.light }}>
                <h3 className="font-bold text-lg" style={{ color: theme.dark }}>
                  LANGUAGES
                </h3>
                <div className="space-y-2">
                  {languages.map((lang, index) => {
                    const langName = lang.language || lang.languageName || ''
                    const profLevel = lang.proficiency || lang.proficiencyLevel || ''

                    return (
                      <div key={index} className="space-y-1">
                        <p className="text-sm font-medium">{langName}</p>
                        <p className="text-xs text-gray-600">{profLevel}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT MAIN SECTION */}
          <div className="col-span-2 space-y-8">
            {/* Professional Summary */}
            {professionalSummary && (
              <div className="space-y-2">
                <h2 className="text-sm font-bold tracking-widest" style={{ color: theme.primary }}>
                  PROFESSIONAL SUMMARY
                </h2>
                <p className="text-sm leading-relaxed text-gray-700">{professionalSummary}</p>
              </div>
            )}

            {/* Work Experience */}
            {workExperience && workExperience.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-sm font-bold tracking-widest" style={{ color: theme.primary }}>
                  WORK EXPERIENCE
                </h2>
                <div className="space-y-4">
                  {workExperience.map((job, index) => {
                    const jobTitle = job.jobTitle || ''
                    const companyName = job.companyName || job.company || ''
                    const endDate = job.endDate || (job.isCurrentlyWorking ? 'Present' : '')

                    return (
                      <div
                        key={index}
                        className="p-4 rounded-lg border-l-4"
                        style={{
                          backgroundColor: theme.light,
                          borderColor: theme.primary,
                        }}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-bold text-sm">{jobTitle}</h3>
                            <p className="text-xs font-medium" style={{ color: theme.primary }}>
                              {companyName}
                            </p>
                          </div>
                          <span className="text-xs text-gray-600">
                            {job.startDate} – {endDate}
                          </span>
                        </div>
                        {job.location && (
                          <p className="text-xs text-gray-600 mb-2">{job.location}</p>
                        )}
                        {job.description && (
                          <p className="text-xs text-gray-700 leading-relaxed">{job.description}</p>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Education */}
            {education && education.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-sm font-bold tracking-widest" style={{ color: theme.primary }}>
                  EDUCATION
                </h2>
                <div className="space-y-4">
                  {education.map((edu, index) => {
                    const institution = edu.institution || edu.schoolName || ''
                    const degree = edu.degree || ''
                    const fieldOfStudy = edu.fieldOfStudy || edu.field || ''
                    const graduationDate = edu.graduationDate || edu.endDate || edu.year || ''

                    return (
                      <div
                        key={index}
                        className="p-4 rounded-lg border-l-4"
                        style={{
                          backgroundColor: theme.light,
                          borderColor: theme.accent,
                        }}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-bold text-sm">
                              {degree} {fieldOfStudy ? `in ${fieldOfStudy}` : ''}
                            </h3>
                            <p className="text-xs font-medium" style={{ color: theme.primary }}>
                              {institution}
                            </p>
                          </div>
                          <span className="text-xs text-gray-600">{graduationDate}</span>
                        </div>
                        {edu.gpa && (
                          <p className="text-xs text-gray-600">GPA: {edu.gpa}</p>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-sm font-bold tracking-widest" style={{ color: theme.primary }}>
                  CERTIFICATIONS
                </h2>
                <div className="space-y-2">
                  {certifications.map((cert, index) => {
                    const certName = cert.name || cert.certificationName || ''
                    const issuer = cert.issuer || cert.issuingOrganization || ''

                    return (
                      <div key={index} className="flex gap-2 text-xs">
                        <span style={{ color: theme.primary }}>▸</span>
                        <div>
                          <p className="font-medium">{certName}</p>
                          {issuer && <p className="text-gray-600">{issuer}</p>}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Draft Indicator */}
        {isDraft && (
          <div
            className="text-center py-2 text-xs font-medium text-white"
            style={{ backgroundColor: theme.primary }}
          >
            DRAFT MODE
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
          .min-h-screen {
            min-height: auto;
          }
          .max-w-4xl {
            max-width: 100%;
          }
        }
        @page {
          size: A4;
          margin: 0;
        }
      `}</style>
    </div>
  )
}
