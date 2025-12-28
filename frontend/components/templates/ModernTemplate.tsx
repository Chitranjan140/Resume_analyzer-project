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

interface ModernTemplateProps {
  resume: ResumeData
  isDraft?: boolean
}

export default function ModernTemplate({ resume, isDraft }: ModernTemplateProps) {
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
    <div className="bg-white text-gray-900 min-h-screen shadow-2xl">
      {/* Modern Header with Gradient */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700 text-white px-8 py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full -translate-y-48 translate-x-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full translate-y-32 -translate-x-32"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-6xl font-black mb-4 tracking-tight">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          
          {personalInfo.email || personalInfo.phone || personalInfo.location ? (
            <div className="flex flex-wrap gap-6 text-lg font-medium opacity-95">
              {personalInfo.email && (
                <a href={`mailto:${personalInfo.email}`} className="hover:text-yellow-300 transition-colors">
                  📧 {personalInfo.email}
                </a>
              )}
              {personalInfo.phone && <span>📱 {personalInfo.phone}</span>}
              {personalInfo.location && <span>📍 {personalInfo.location}</span>}
              {personalInfo.website && (
                <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition-colors">
                  🌐 Website
                </a>
              )}
              {personalInfo.linkedIn && (
                <a href={personalInfo.linkedIn} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition-colors">
                  💼 LinkedIn
                </a>
              )}
            </div>
          ) : null}
        </div>
      </div>

      {/* Main Content with Modern Layout */}
      <div className="max-w-4xl mx-auto px-8 py-12 space-y-12">
        {/* Professional Summary */}
        {professionalSummary && (
          <section className="relative">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                <span className="text-white text-xl">👤</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800">
                Professional Summary
              </h2>
            </div>
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-2xl border-l-4 border-indigo-500">
              <p className="text-gray-700 leading-relaxed text-lg">{professionalSummary}</p>
            </div>
          </section>
        )}

        {/* Work Experience */}
        {workExperience && workExperience.length > 0 && (
          <section>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center mr-4">
                <span className="text-white text-xl">💼</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800">
                Work Experience
              </h2>
            </div>
            <div className="space-y-8">
              {workExperience.map((job, index) => {
                const jobTitle = job.jobTitle || ''
                const companyName = job.companyName || job.company || ''
                const endDate = job.endDate || (job.isCurrentlyWorking ? 'Present' : '')
                
                return (
                  <div key={index} className="relative bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                    <div className="absolute -left-4 top-8 w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full border-4 border-white"></div>
                    
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">{jobTitle}</h3>
                        <p className="text-xl text-blue-600 font-semibold">{companyName}</p>
                      </div>
                      <div className="bg-gradient-to-r from-indigo-100 to-purple-100 px-4 py-2 rounded-full">
                        <span className="text-sm font-medium text-indigo-700">
                          {job.startDate} - {endDate}
                        </span>
                      </div>
                    </div>
                    
                    {job.location && <p className="text-gray-600 mb-3 flex items-center"><span className="mr-2">📍</span>{job.location}</p>}
                    
                    {job.description && (
                      <p className="text-gray-700 leading-relaxed">{job.description}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Education */}
        {education && education.length > 0 && (
          <section>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mr-4">
                <span className="text-white text-xl">🎓</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800">
                Education
              </h2>
            </div>
            <div className="grid gap-6">
              {education.map((edu, index) => {
                const institution = edu.institution || edu.schoolName || ''
                const degree = edu.degree || ''
                const fieldOfStudy = edu.fieldOfStudy || edu.field || ''
                const graduationDate = edu.graduationDate || edu.endDate || edu.year || ''
                
                return (
                  <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border-l-4 border-green-500">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          {degree} {fieldOfStudy ? `in ${fieldOfStudy}` : ''}
                        </h3>
                        <p className="text-green-600 font-semibold text-lg">{institution}</p>
                      </div>
                      <span className="bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-600">{graduationDate}</span>
                    </div>
                    {edu.gpa && (
                      <p className="text-gray-600">GPA: <span className="font-semibold">{edu.gpa}</span></p>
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
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl flex items-center justify-center mr-4">
                <span className="text-white text-xl">⚡</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800">
                Skills
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((skill, index) => {
                const skillName = skill.name || skill.skillName || ''
                const profLevel = skill.proficiency || skill.proficiencyLevel || 'Intermediate'
                
                const getWidthClass = (level) => {
                  switch(level) {
                    case 'Expert': return 'w-full'
                    case 'Advanced': return 'w-[85%]'
                    case 'Intermediate': return 'w-[70%]'
                    case 'Beginner': return 'w-1/2'
                    default: return 'w-[70%]'
                  }
                }
                
                return (
                  <div key={index} className="bg-white p-4 rounded-xl shadow-md border border-gray-100">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-bold text-gray-900 text-lg">{skillName}</span>
                      <span className="bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 px-3 py-1 rounded-full text-xs font-medium">{profLevel}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`bg-gradient-to-r from-orange-500 to-red-600 h-3 rounded-full transition-all duration-1000 ${getWidthClass(profLevel)}`}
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
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mr-4">
                <span className="text-white text-xl">🚀</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800">
                Projects
              </h2>
            </div>
            <div className="grid gap-6">
              {projects.map((project, index) => {
                const projectName = project.title || project.projectName || ''
                const projectLink = project.link || project.projectLink
                
                return (
                  <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border-l-4 border-purple-500 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{projectName}</h3>
                      {projectLink && (
                        <a
                          href={projectLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-shadow"
                        >
                          View Project 🔗
                        </a>
                      )}
                    </div>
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
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center mr-4">
                <span className="text-white text-xl">🏆</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800">
                Certifications
              </h2>
            </div>
            <div className="grid gap-4">
              {certifications.map((cert, index) => {
                const certName = cert.name || cert.certificationName || ''
                const issuer = cert.issuer || cert.issuingOrganization || ''
                const issueDate = cert.issueDate || ''
                
                return (
                  <div key={index} className="flex items-center bg-white p-4 rounded-xl shadow-md border border-gray-100">
                    <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-bold">✓</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900 text-lg">{certName}</p>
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

        {/* Languages */}
        {languages && languages.length > 0 && (
          <section>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center mr-4">
                <span className="text-white text-xl">🌍</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800">
                Languages
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              {languages.map((lang, index) => {
                const langName = lang.language || lang.languageName || ''
                const profLevel = lang.proficiency || lang.proficiencyLevel || 'Intermediate'
                
                return (
                  <div key={index} className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 px-6 py-4 rounded-2xl">
                    <p className="font-bold text-gray-900 text-lg">{langName}</p>
                    <p className="text-teal-600 font-medium">{profLevel}</p>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Achievements */}
        {achievements && achievements.length > 0 && (
          <section>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-600 rounded-xl flex items-center justify-center mr-4">
                <span className="text-white text-xl">⭐</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800">
                Achievements
              </h2>
            </div>
            <div className="grid gap-3">
              {achievements.map((achievement, index) => {
                const achievementText = typeof achievement === 'string' ? achievement : (achievement?.achievementTitle || '')
                
                return (
                  <div key={index} className="flex items-center bg-gradient-to-r from-pink-50 to-rose-50 p-4 rounded-xl border-l-4 border-pink-500">
                    <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-bold text-sm">★</span>
                    </div>
                    <span className="text-gray-700 font-medium">{achievementText}</span>
                  </div>
                )
              })}
            </div>
          </section>
        )}
      </div>

      {/* Modern Footer */}
      {isDraft && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 px-8 py-4 text-center">
          <p className="text-white font-medium">📝 This is a draft. Save and publish to make it accessible to employers.</p>
        </div>
      )}
    </div>
  )
}