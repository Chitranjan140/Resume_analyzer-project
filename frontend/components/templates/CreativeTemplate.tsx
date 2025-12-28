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

interface CreativeTemplateProps {
  resume: ResumeData
  isDraft?: boolean
}

export default function CreativeTemplate({ resume, isDraft = false }: CreativeTemplateProps) {
  const {
    personalInfo = {},
    professionalSummary = '',
    workExperience = [],
    education = [],
    skills = [],
    projects = [],
    certifications = [],
  } = resume

  const getProficiencyColor = (level?: string) => {
    switch (level) {
      case 'Expert':
        return '#FF6B6B'
      case 'Advanced':
        return '#FF8C42'
      case 'Intermediate':
        return '#FFD93D'
      default:
        return '#6C5CE7'
    }
  }

  return (
    <div className="bg-gray-50 text-gray-900 min-h-screen">
      {/* Gradient Header with Creative Accent */}
      <div className="relative bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 text-white px-12 py-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full -mr-48 -mt-48"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl font-black mb-2">{personalInfo.fullName || 'Your Name'}</h1>

          <div className="flex flex-wrap gap-6 text-sm mt-4">
            {personalInfo.email && (
              <a href={`mailto:${personalInfo.email}`} className="hover:underline">
                {personalInfo.email}
              </a>
            )}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {personalInfo.website && (
              <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                Portfolio
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Content with Creative Layout */}
      <div className="max-w-4xl mx-auto px-12 py-12">
        {/* Professional Summary */}
        {professionalSummary && (
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
              <h2 className="text-2xl font-bold text-gray-900 whitespace-nowrap">ABOUT ME</h2>
              <div className="flex-1 h-1 bg-gradient-to-l from-purple-500 to-pink-500"></div>
            </div>
            <p className="text-gray-700 leading-relaxed italic">{professionalSummary}</p>
          </div>
        )}

        {/* Work Experience with Timeline */}
        {workExperience && workExperience.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
              <h2 className="text-2xl font-bold text-gray-900">EXPERIENCE</h2>
            </div>

            <div className="relative pl-8">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 to-pink-500"></div>

              <div className="space-y-8">
                {workExperience.map((job, index) => {
                  const jobTitle = job.jobTitle || ''
                  const companyName = job.companyName || job.company || ''
                  const endDate = job.endDate || (job.isCurrentlyWorking ? 'Present' : '')

                  return (
                    <div key={index} className="relative">
                      <div className="absolute -left-11 top-2 w-6 h-6 rounded-full bg-white border-4 border-purple-500"></div>

                      <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">{jobTitle}</h3>
                            <p className="text-purple-600 font-semibold">{companyName}</p>
                          </div>
                          <span className="text-sm text-gray-600">
                            {job.startDate} – {endDate}
                          </span>
                        </div>
                        {job.location && <p className="text-sm text-gray-600 mb-2">{job.location}</p>}
                        {job.description && (
                          <p className="text-gray-700 text-sm leading-relaxed">{job.description}</p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* Projects Showcase */}
        {projects && projects.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
              <h2 className="text-2xl font-bold text-gray-900">FEATURED PROJECTS</h2>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {projects.map((project, index) => {
                const projectName = project.title || project.projectName || ''
                const projectLink = project.link || project.projectLink

                return (
                  <div
                    key={index}
                    className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition border-t-4 border-gradient"
                    style={{
                      borderTopColor: ['#FF6B6B', '#FF8C42', '#FFD93D', '#6C5CE7'][index % 4],
                    }}
                  >
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{projectName}</h3>
                    {project.description && (
                      <p className="text-gray-600 text-sm mb-3">{project.description}</p>
                    )}
                    {projectLink && (
                      <a
                        href={projectLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-600 font-semibold text-sm hover:underline"
                      >
                        View Project →
                      </a>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Skills & Education in Two Columns */}
        <div className="grid grid-cols-2 gap-12">
          {/* Skills */}
          {skills && skills.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                <h2 className="text-2xl font-bold text-gray-900">SKILLS</h2>
              </div>

              <div className="space-y-4">
                {skills.map((skill, index) => {
                  const skillName = skill.name || skill.skillName || ''
                  const profLevel = skill.proficiency || skill.proficiencyLevel || 'Intermediate'
                  const color = getProficiencyColor(profLevel)

                  return (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-2">
                        <p className="font-medium text-gray-900 text-sm">{skillName}</p>
                        <span className="text-xs font-bold" style={{ color }}>
                          {profLevel}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width:
                              profLevel === 'Expert'
                                ? '100%'
                                : profLevel === 'Advanced'
                                  ? '85%'
                                  : profLevel === 'Intermediate'
                                    ? '70%'
                                    : '50%',
                            backgroundColor: color,
                          }}
                        ></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Education */}
          {education && education.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                <h2 className="text-2xl font-bold text-gray-900">EDUCATION</h2>
              </div>

              <div className="space-y-4">
                {education.map((edu, index) => {
                  const institution = edu.institution || edu.schoolName || ''
                  const degree = edu.degree || ''
                  const fieldOfStudy = edu.fieldOfStudy || edu.field || ''
                  const graduationDate = edu.graduationDate || edu.endDate || edu.year || ''

                  return (
                    <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg">
                      <h3 className="font-bold text-gray-900 text-sm">
                        {degree} {fieldOfStudy ? `in ${fieldOfStudy}` : ''}
                      </h3>
                      <p className="text-purple-600 text-sm font-medium">{institution}</p>
                      <p className="text-gray-600 text-xs mt-1">{graduationDate}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Certifications */}
        {certifications && certifications.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
              <h2 className="text-2xl font-bold text-gray-900">CERTIFICATIONS</h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {certifications.map((cert, index) => {
                const certName = cert.name || cert.certificationName || ''

                return (
                  <div
                    key={index}
                    className="px-4 py-2 rounded-full text-sm font-semibold text-white"
                    style={{
                      backgroundColor: ['#FF6B6B', '#FF8C42', '#FFD93D', '#6C5CE7'][index % 4],
                    }}
                  >
                    {certName}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Draft Status */}
        {isDraft && (
          <div className="mt-12 p-4 bg-yellow-100 border-2 border-yellow-400 rounded-lg">
            <p className="text-sm text-yellow-900">
              <span className="font-bold">✓ Draft Mode:</span> This creative resume is in draft status.
            </p>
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
          .bg-gray-50 {
            background: white !important;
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
