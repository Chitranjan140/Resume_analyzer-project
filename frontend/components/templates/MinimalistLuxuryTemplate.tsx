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
    github?: string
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
    graduationDate?: string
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

interface MinimalistLuxuryTemplateProps {
  resume: ResumeData
  isDraft?: boolean
}

export default function MinimalistLuxuryTemplate({ resume, isDraft }: MinimalistLuxuryTemplateProps) {
  const {
    personalInfo = {},
    professionalSummary = '',
    workExperience = [],
    education = [],
    skills = [],
    projects = [],
    certifications = [],
    languages = [],
    achievements = [],
  } = resume

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Elegant Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-12 py-16">
          <div className="text-center">
            <h1 className="text-6xl font-light text-gray-900 mb-6 tracking-wide">
              {personalInfo.fullName || 'Your Name'}
            </h1>
            
            <div className="flex flex-wrap justify-center gap-8 text-gray-600 mb-8">
              {personalInfo.email && (
                <a href={`mailto:${personalInfo.email}`} className="hover:text-gray-900 transition-colors font-light">
                  {personalInfo.email}
                </a>
              )}
              {personalInfo.phone && (
                <span className="font-light">{personalInfo.phone}</span>
              )}
              {personalInfo.location && (
                <span className="font-light">{personalInfo.location}</span>
              )}
            </div>
            
            <div className="flex justify-center gap-6">
              {personalInfo.website && (
                <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="text-gray-900 border-b border-gray-300 hover:border-gray-900 transition-colors font-light">
                  Website
                </a>
              )}
              {personalInfo.linkedIn && (
                <a href={personalInfo.linkedIn} target="_blank" rel="noopener noreferrer" className="text-gray-900 border-b border-gray-300 hover:border-gray-900 transition-colors font-light">
                  LinkedIn
                </a>
              )}
              {personalInfo.github && (
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-gray-900 border-b border-gray-300 hover:border-gray-900 transition-colors font-light">
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-12 py-16 space-y-20">
        
        {/* Professional Summary */}
        {professionalSummary && (
          <section>
            <div className="border-l-2 border-gray-900 pl-8">
              <h2 className="text-2xl font-light text-gray-900 mb-8 tracking-wide uppercase">
                Professional Summary
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed font-light max-w-3xl">
                {professionalSummary}
              </p>
            </div>
          </section>
        )}

        {/* Work Experience */}
        {workExperience && workExperience.length > 0 && (
          <section>
            <div className="border-l-2 border-gray-900 pl-8">
              <h2 className="text-2xl font-light text-gray-900 mb-12 tracking-wide uppercase">
                Experience
              </h2>
              <div className="space-y-12">
                {workExperience.map((job, index) => {
                  const jobTitle = job.jobTitle || ''
                  const companyName = job.companyName || job.company || ''
                  const endDate = job.endDate || (job.isCurrentlyWorking ? 'Present' : '')
                  
                  return (
                    <div key={index} className="relative">
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-4">
                        <div>
                          <h3 className="text-xl font-medium text-gray-900 mb-2">{jobTitle}</h3>
                          <p className="text-lg text-gray-600 font-light">{companyName}</p>
                        </div>
                        <div className="text-gray-500 font-light mt-2 lg:mt-0">
                          {job.startDate} — {endDate}
                        </div>
                      </div>
                      
                      {job.location && (
                        <p className="text-gray-500 font-light mb-4">{job.location}</p>
                      )}
                      
                      {job.description && (
                        <p className="text-gray-700 leading-relaxed font-light max-w-3xl">
                          {job.description}
                        </p>
                      )}
                      
                      {index < workExperience.length - 1 && (
                        <div className="mt-12 border-b border-gray-200"></div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {/* Skills */}
        {skills && skills.length > 0 && (
          <section>
            <div className="border-l-2 border-gray-900 pl-8">
              <h2 className="text-2xl font-light text-gray-900 mb-12 tracking-wide uppercase">
                Skills
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {skills.map((skill, index) => {
                  const skillName = skill.name || skill.skillName || ''
                  const profLevel = skill.proficiency || skill.proficiencyLevel || 'Intermediate'
                  
                  return (
                    <div key={index} className="text-center">
                      <h3 className="text-lg font-medium text-gray-900 mb-3">{skillName}</h3>
                      <div className="w-full bg-gray-200 h-1 rounded-full mb-2">
                        <div
                          className="bg-gray-900 h-1 rounded-full transition-all duration-1000"
                          style={{ 
                            width: profLevel === 'Expert' ? '95%' : profLevel === 'Advanced' ? '85%' : profLevel === 'Intermediate' ? '70%' : '50%'
                          }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-500 font-light">{profLevel}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <section>
            <div className="border-l-2 border-gray-900 pl-8">
              <h2 className="text-2xl font-light text-gray-900 mb-12 tracking-wide uppercase">
                Projects
              </h2>
              <div className="space-y-12">
                {projects.map((project, index) => {
                  const projectName = project.title || project.projectName || ''
                  const projectLink = project.link || project.projectLink
                  
                  return (
                    <div key={index} className="relative">
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-4">
                        <h3 className="text-xl font-medium text-gray-900">{projectName}</h3>
                        {projectLink && (
                          <a
                            href={projectLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-900 border-b border-gray-300 hover:border-gray-900 transition-colors font-light mt-2 lg:mt-0"
                          >
                            View Project
                          </a>
                        )}
                      </div>
                      {project.description && (
                        <p className="text-gray-700 leading-relaxed font-light max-w-3xl">
                          {project.description}
                        </p>
                      )}
                      
                      {index < projects.length - 1 && (
                        <div className="mt-12 border-b border-gray-200"></div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {/* Education */}
        {education && education.length > 0 && (
          <section>
            <div className="border-l-2 border-gray-900 pl-8">
              <h2 className="text-2xl font-light text-gray-900 mb-12 tracking-wide uppercase">
                Education
              </h2>
              <div className="space-y-8">
                {education.map((edu, index) => {
                  const institution = edu.institution || edu.schoolName || ''
                  const degree = edu.degree || ''
                  const fieldOfStudy = edu.fieldOfStudy || ''
                  const graduationDate = edu.graduationDate || ''
                  
                  return (
                    <div key={index} className="flex flex-col lg:flex-row lg:justify-between lg:items-start">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-1">
                          {degree} {fieldOfStudy ? `in ${fieldOfStudy}` : ''}
                        </h3>
                        <p className="text-gray-600 font-light">{institution}</p>
                        {edu.gpa && (
                          <p className="text-gray-500 font-light text-sm mt-1">GPA: {edu.gpa}</p>
                        )}
                      </div>
                      <span className="text-gray-500 font-light mt-2 lg:mt-0">{graduationDate}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {/* Certifications & Languages Grid */}
        {(certifications?.length > 0 || languages?.length > 0) && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Certifications */}
            {certifications && certifications.length > 0 && (
              <section>
                <div className="border-l-2 border-gray-900 pl-8">
                  <h2 className="text-2xl font-light text-gray-900 mb-8 tracking-wide uppercase">
                    Certifications
                  </h2>
                  <div className="space-y-6">
                    {certifications.map((cert, index) => {
                      const certName = cert.name || cert.certificationName || ''
                      const issuer = cert.issuer || cert.issuingOrganization || ''
                      const issueDate = cert.issueDate || ''
                      
                      return (
                        <div key={index}>
                          <h3 className="text-lg font-medium text-gray-900 mb-1">{certName}</h3>
                          <p className="text-gray-600 font-light">
                            {issuer}
                            {issueDate && ` • ${issueDate}`}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* Languages */}
            {languages && languages.length > 0 && (
              <section>
                <div className="border-l-2 border-gray-900 pl-8">
                  <h2 className="text-2xl font-light text-gray-900 mb-8 tracking-wide uppercase">
                    Languages
                  </h2>
                  <div className="space-y-4">
                    {languages.map((lang, index) => {
                      const langName = lang.language || lang.languageName || ''
                      const profLevel = lang.proficiency || lang.proficiencyLevel || 'Intermediate'
                      
                      return (
                        <div key={index} className="flex justify-between items-center">
                          <span className="font-medium text-gray-900">{langName}</span>
                          <span className="text-gray-500 font-light">{profLevel}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </section>
            )}
          </div>
        )}

        {/* Achievements */}
        {achievements && achievements.length > 0 && (
          <section>
            <div className="border-l-2 border-gray-900 pl-8">
              <h2 className="text-2xl font-light text-gray-900 mb-8 tracking-wide uppercase">
                Achievements
              </h2>
              <div className="space-y-4">
                {achievements.map((achievement, index) => {
                  const achievementText = typeof achievement === 'string' ? achievement : (achievement?.achievementTitle || '')
                  
                  return (
                    <div key={index} className="flex items-start">
                      <span className="text-gray-400 mr-4 mt-2">•</span>
                      <span className="text-gray-700 font-light leading-relaxed">{achievementText}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Draft Footer */}
      {isDraft && (
        <div className="bg-gray-900 text-white px-12 py-6 text-center">
          <p className="font-light">This is a draft. Save and publish to make it accessible to employers.</p>
        </div>
      )}
    </div>
  )
}