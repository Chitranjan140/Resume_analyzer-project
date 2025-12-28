'use client'

import React from 'react'
import Image from 'next/image'

interface ResumeData {
  personalInfo?: {
    fullName?: string
    email?: string
    phone?: string
    location?: string
    website?: string
    linkedIn?: string
    photo?: string
    title?: string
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
    startDate?: string
    endDate?: string
    description?: string
    gpa?: string
  }>
  skills?: Array<{
    name?: string
    skillName?: string
    category?: string
    proficiency?: string
    proficiencyLevel?: string
    yearsOfExperience?: number
  }>
  projects?: Array<{
    title?: string
    projectName?: string
    link?: string
    projectLink?: string
    description?: string
    technologies?: string
  }>
  certifications?: Array<{
    name?: string
    certificationName?: string
    issuer?: string
    issuingOrganization?: string
    issueDate?: string
    credentialUrl?: string
  }>
  languages?: Array<{
    language?: string
    languageName?: string
    proficiency?: string
    proficiencyLevel?: string
  }>
  achievements?: Array<string | { achievementTitle?: string }>
}

interface ProfessionalPhotoTemplateProps {
  resume: ResumeData
  isDraft?: boolean
}

export default function ProfessionalPhotoTemplate({ resume, isDraft }: ProfessionalPhotoTemplateProps) {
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
    <div className="bg-white text-gray-900 min-h-screen shadow-2xl max-w-4xl mx-auto">
      {/* Header with Photo */}
      <div className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 text-white px-8 py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-32 translate-x-32"></div>
        
        <div className="relative z-10 flex items-center space-x-8">
          {/* Photo Section */}
          <div className="flex-shrink-0">
            {personalInfo.photo ? (
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <Image
                  src={personalInfo.photo}
                  alt={personalInfo.fullName || 'Profile Photo'}
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center border-4 border-white shadow-xl">
                <span className="text-4xl font-bold text-white">
                  {personalInfo.fullName ? personalInfo.fullName.charAt(0).toUpperCase() : 'U'}
                </span>
              </div>
            )}
          </div>
          
          {/* Name and Title */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2 tracking-tight">
              {personalInfo.fullName || 'Your Name'}
            </h1>
            {personalInfo.title && (
              <h2 className="text-xl font-medium text-blue-200 mb-4">
                {personalInfo.title}
              </h2>
            )}
            
            {/* Contact Info */}
            {(personalInfo.email || personalInfo.phone || personalInfo.location) && (
              <div className="flex flex-wrap gap-4 text-sm font-medium opacity-95">
                {personalInfo.email && (
                  <a href={`mailto:${personalInfo.email}`} className="hover:text-blue-300 transition-colors flex items-center">
                    <span className="mr-1">✉</span> {personalInfo.email}
                  </a>
                )}
                {personalInfo.phone && (
                  <span className="flex items-center">
                    <span className="mr-1">📱</span> {personalInfo.phone}
                  </span>
                )}
                {personalInfo.location && (
                  <span className="flex items-center">
                    <span className="mr-1">📍</span> {personalInfo.location}
                  </span>
                )}
                {personalInfo.website && (
                  <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition-colors flex items-center">
                    <span className="mr-1">🌐</span> Website
                  </a>
                )}
                {personalInfo.linkedIn && (
                  <a href={personalInfo.linkedIn} target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition-colors flex items-center">
                    <span className="mr-1">💼</span> LinkedIn
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-10 space-y-10">
        {/* Professional Summary */}
        {professionalSummary && (
          <section>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white text-sm font-bold">📋</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-slate-300 pb-1">
                PROFESSIONAL SUMMARY
              </h2>
            </div>
            <div className="bg-slate-50 p-6 rounded-lg border-l-4 border-slate-700">
              <p className="text-gray-700 leading-relaxed">{professionalSummary}</p>
            </div>
          </section>
        )}

        {/* Work Experience */}
        {workExperience && workExperience.length > 0 && (
          <section>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white text-sm font-bold">💼</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-blue-300 pb-1">
                WORK EXPERIENCE
              </h2>
            </div>
            <div className="space-y-6">
              {workExperience.map((job, index) => {
                const jobTitle = job.jobTitle || ''
                const companyName = job.companyName || job.company || ''
                const endDate = job.endDate || (job.isCurrentlyWorking ? 'Present' : '')
                
                return (
                  <div key={index} className="relative pl-6 border-l-2 border-blue-200">
                    <div className="absolute -left-2 top-2 w-4 h-4 bg-blue-600 rounded-full border-2 border-white"></div>
                    
                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{jobTitle}</h3>
                          <p className="text-lg text-blue-600 font-semibold">{companyName}</p>
                        </div>
                        <div className="bg-blue-100 px-3 py-1 rounded-full">
                          <span className="text-sm font-medium text-blue-700">
                            {job.startDate} - {endDate}
                          </span>
                        </div>
                      </div>
                      
                      {job.location && (
                        <p className="text-gray-600 mb-3 flex items-center">
                          <span className="mr-2">📍</span>{job.location}
                        </p>
                      )}
                      
                      {job.description && (
                        <p className="text-gray-700 leading-relaxed">{job.description}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Education */}
        {education && education.length > 0 && (
          <section>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white text-sm font-bold">🎓</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-green-300 pb-1">
                EDUCATION
              </h2>
            </div>
            <div className="grid gap-4">
              {education.map((edu, index) => {
                const institution = edu.institution || edu.schoolName || ''
                const degree = edu.degree || ''
                const fieldOfStudy = edu.fieldOfStudy || ''
                const graduationDate = edu.graduationDate || edu.endDate || ''
                
                return (
                  <div key={index} className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          {degree} {fieldOfStudy ? `in ${fieldOfStudy}` : ''}
                        </h3>
                        <p className="text-green-600 font-semibold">{institution}</p>
                      </div>
                      <span className="bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-600">
                        {graduationDate}
                      </span>
                    </div>
                    {edu.gpa && (
                      <p className="text-gray-600 mt-2">GPA: <span className="font-semibold">{edu.gpa}</span></p>
                    )}
                    {edu.description && (
                      <p className="text-gray-600 mt-2">{edu.description}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills && skills.length > 0 && (
          <section>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white text-sm font-bold">⚡</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-purple-300 pb-1">
                SKILLS
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skills.map((skill, index) => {
                const skillName = skill.name || skill.skillName || ''
                const profLevel = skill.proficiency || skill.proficiencyLevel || 'Intermediate'
                
                const getWidthClass = (level) => {
                  switch(level.toLowerCase()) {
                    case 'expert': return 'w-full'
                    case 'advanced': return 'w-[85%]'
                    case 'intermediate': return 'w-[70%]'
                    case 'beginner': return 'w-1/2'
                    default: return 'w-[70%]'
                  }
                }
                
                return (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-gray-900">{skillName}</span>
                      <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium">
                        {profLevel}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ${getWidthClass(profLevel)}`}
                      ></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <section>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white text-sm font-bold">🚀</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-orange-300 pb-1">
                PROJECTS
              </h2>
            </div>
            <div className="grid gap-6">
              {projects.map((project, index) => {
                const projectName = project.title || project.projectName || ''
                const projectLink = project.link || project.projectLink
                
                return (
                  <div key={index} className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-600">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-lg font-bold text-gray-900">{projectName}</h3>
                      {projectLink && (
                        <a
                          href={projectLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-medium hover:bg-orange-700 transition-colors"
                        >
                          View Project →
                        </a>
                      )}
                    </div>
                    {project.technologies && (
                      <p className="text-orange-600 font-medium mb-2">
                        Technologies: {project.technologies}
                      </p>
                    )}
                    {project.description && (
                      <p className="text-gray-700 leading-relaxed">{project.description}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Certifications */}
        {certifications && certifications.length > 0 && (
          <section>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-yellow-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white text-sm font-bold">🏆</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-yellow-300 pb-1">
                CERTIFICATIONS
              </h2>
            </div>
            <div className="grid gap-3">
              {certifications.map((cert, index) => {
                const certName = cert.name || cert.certificationName || ''
                const issuer = cert.issuer || cert.issuingOrganization || ''
                const issueDate = cert.issueDate || ''
                
                return (
                  <div key={index} className="flex items-center bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-bold text-sm">✓</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900">{certName}</p>
                      <p className="text-gray-600">
                        {issuer}
                        {issueDate && ` • ${issueDate}`}
                      </p>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          View Credential →
                        </a>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Languages & Achievements in two columns */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Languages */}
          {languages && languages.length > 0 && (
            <section>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white text-sm font-bold">🌍</span>
                </div>
                <h2 className="text-xl font-bold text-slate-800 border-b-2 border-teal-300 pb-1">
                  LANGUAGES
                </h2>
              </div>
              <div className="space-y-3">
                {languages.map((lang, index) => {
                  const langName = lang.language || lang.languageName || ''
                  const profLevel = lang.proficiency || lang.proficiencyLevel || 'Intermediate'
                  
                  return (
                    <div key={index} className="bg-teal-50 border border-teal-200 px-4 py-3 rounded-lg">
                      <p className="font-bold text-gray-900">{langName}</p>
                      <p className="text-teal-600 font-medium text-sm">{profLevel}</p>
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          {/* Achievements */}
          {achievements && achievements.length > 0 && (
            <section>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white text-sm font-bold">⭐</span>
                </div>
                <h2 className="text-xl font-bold text-slate-800 border-b-2 border-pink-300 pb-1">
                  ACHIEVEMENTS
                </h2>
              </div>
              <div className="space-y-2">
                {achievements.map((achievement, index) => {
                  const achievementText = typeof achievement === 'string' ? achievement : (achievement?.achievementTitle || '')
                  
                  return (
                    <div key={index} className="flex items-start bg-pink-50 p-3 rounded-lg border-l-4 border-pink-500">
                      <div className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center mr-3 mt-0.5">
                        <span className="text-white font-bold text-xs">★</span>
                      </div>
                      <span className="text-gray-700 font-medium text-sm">{achievementText}</span>
                    </div>
                  )
                })}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Footer */}
      {isDraft && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 px-8 py-3 text-center">
          <p className="text-white font-medium text-sm">📝 This is a draft. Save and publish to make it accessible to employers.</p>
        </div>
      )}
    </div>
  )
}