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
    portfolio?: string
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
    achievements?: string[]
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
    technologies?: string[]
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

interface UltraModernTemplateProps {
  resume: ResumeData
  isDraft?: boolean
}

export default function UltraModernTemplate({ resume, isDraft }: UltraModernTemplateProps) {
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
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-screen text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Glassmorphism Header */}
      <div className="relative z-10 backdrop-blur-lg bg-white/10 border-b border-white/20 px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Profile Avatar */}
            <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-4xl font-bold shadow-2xl">
              {personalInfo.fullName ? personalInfo.fullName.charAt(0).toUpperCase() : '👤'}
            </div>
            
            {/* Name and Contact */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-5xl lg:text-7xl font-black mb-4 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                {personalInfo.fullName || 'Your Name'}
              </h1>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-lg">
                {personalInfo.email && (
                  <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/20 transition-all">
                    <span>📧</span> {personalInfo.email}
                  </a>
                )}
                {personalInfo.phone && (
                  <span className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span>📱</span> {personalInfo.phone}
                  </span>
                )}
                {personalInfo.location && (
                  <span className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span>📍</span> {personalInfo.location}
                  </span>
                )}
              </div>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-4">
                {personalInfo.website && (
                  <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all">
                    🌐 Website
                  </a>
                )}
                {personalInfo.linkedIn && (
                  <a href={personalInfo.linkedIn} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all">
                    💼 LinkedIn
                  </a>
                )}
                {personalInfo.github && (
                  <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-gray-700 to-gray-800 px-4 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all">
                    🐙 GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 py-12 space-y-12">
        
        {/* Professional Summary */}
        {professionalSummary && (
          <section className="backdrop-blur-lg bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                <span className="text-2xl">✨</span>
              </div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                About Me
              </h2>
            </div>
            <p className="text-xl leading-relaxed text-gray-200">{professionalSummary}</p>
          </section>
        )}

        {/* Skills with Progress Bars */}
        {skills && skills.length > 0 && (
          <section className="backdrop-blur-lg bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
            <div className="flex items-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                <span className="text-2xl">⚡</span>
              </div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
                Skills
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((skill, index) => {
                const skillName = skill.name || skill.skillName || ''
                const profLevel = skill.proficiency || skill.proficiencyLevel || 'Intermediate'
                
                const getPercentage = (level) => {
                  switch(level) {
                    case 'Expert': return 95
                    case 'Advanced': return 85
                    case 'Intermediate': return 70
                    case 'Beginner': return 50
                    default: return 70
                  }
                }
                
                const percentage = getPercentage(profLevel)
                
                return (
                  <div key={index} className="backdrop-blur-sm bg-white/5 p-6 rounded-2xl border border-white/10">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-bold text-lg">{skillName}</span>
                      <span className="text-sm bg-gradient-to-r from-orange-400 to-red-400 px-3 py-1 rounded-full">{profLevel}</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-orange-500 to-red-500 h-3 rounded-full transition-all duration-1000 shadow-lg"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <div className="text-right text-sm text-gray-300 mt-1">{percentage}%</div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Work Experience Timeline */}
        {workExperience && workExperience.length > 0 && (
          <section className="backdrop-blur-lg bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
            <div className="flex items-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                <span className="text-2xl">💼</span>
              </div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Experience
              </h2>
            </div>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></div>
              
              <div className="space-y-8">
                {workExperience.map((job, index) => {
                  const jobTitle = job.jobTitle || ''
                  const companyName = job.companyName || job.company || ''
                  const endDate = job.endDate || (job.isCurrentlyWorking ? 'Present' : '')
                  
                  return (
                    <div key={index} className="relative pl-20">
                      {/* Timeline Dot */}
                      <div className="absolute left-6 w-5 h-5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full border-4 border-slate-900 shadow-lg"></div>
                      
                      <div className="backdrop-blur-sm bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
                        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-4">
                          <div>
                            <h3 className="text-2xl font-bold mb-2">{jobTitle}</h3>
                            <p className="text-xl text-blue-300 font-semibold">{companyName}</p>
                          </div>
                          <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm px-4 py-2 rounded-full border border-blue-400/30 mt-2 lg:mt-0">
                            <span className="text-sm font-medium">
                              {job.startDate} - {endDate}
                            </span>
                          </div>
                        </div>
                        
                        {job.location && (
                          <p className="text-gray-300 mb-3 flex items-center">
                            <span className="mr-2">📍</span>{job.location}
                          </p>
                        )}
                        
                        {job.description && (
                          <p className="text-gray-200 leading-relaxed mb-4">{job.description}</p>
                        )}
                        
                        {job.achievements && job.achievements.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="font-semibold text-cyan-300">Key Achievements:</h4>
                            <ul className="space-y-1">
                              {job.achievements.map((achievement, achIndex) => (
                                <li key={achIndex} className="flex items-start text-gray-200">
                                  <span className="text-cyan-400 mr-2">▸</span>
                                  {achievement}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {/* Projects Showcase */}
        {projects && projects.length > 0 && (
          <section className="backdrop-blur-lg bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
            <div className="flex items-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                <span className="text-2xl">🚀</span>
              </div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                Featured Projects
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((project, index) => {
                const projectName = project.title || project.projectName || ''
                const projectLink = project.link || project.projectLink
                
                return (
                  <div key={index} className="backdrop-blur-sm bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold group-hover:text-purple-300 transition-colors">{projectName}</h3>
                      {projectLink && (
                        <a
                          href={projectLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all"
                        >
                          View 🔗
                        </a>
                      )}
                    </div>
                    {project.description && (
                      <p className="text-gray-200 leading-relaxed mb-4">{project.description}</p>
                    )}
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span key={techIndex} className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs border border-purple-400/30">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Education */}
        {education && education.length > 0 && (
          <section className="backdrop-blur-lg bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
            <div className="flex items-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                <span className="text-2xl">🎓</span>
              </div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-green-200 bg-clip-text text-transparent">
                Education
              </h2>
            </div>
            <div className="space-y-6">
              {education.map((edu, index) => {
                const institution = edu.institution || edu.schoolName || ''
                const degree = edu.degree || ''
                const fieldOfStudy = edu.fieldOfStudy || ''
                const graduationDate = edu.graduationDate || edu.endDate || ''
                
                return (
                  <div key={index} className="backdrop-blur-sm bg-white/5 p-6 rounded-2xl border border-white/10">
                    <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-3">
                      <div>
                        <h3 className="text-xl font-bold mb-2">
                          {degree} {fieldOfStudy ? `in ${fieldOfStudy}` : ''}
                        </h3>
                        <p className="text-green-300 font-semibold text-lg">{institution}</p>
                      </div>
                      <span className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium border border-green-400/30 mt-2 lg:mt-0">
                        {graduationDate}
                      </span>
                    </div>
                    {edu.gpa && (
                      <p className="text-gray-300">GPA: <span className="font-semibold text-green-300">{edu.gpa}</span></p>
                    )}
                    {edu.description && (
                      <p className="text-gray-200 mt-2">{edu.description}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Languages & Certifications Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Languages */}
          {languages && languages.length > 0 && (
            <section className="backdrop-blur-lg bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                  <span className="text-xl">🌍</span>
                </div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-teal-200 bg-clip-text text-transparent">
                  Languages
                </h2>
              </div>
              <div className="space-y-4">
                {languages.map((lang, index) => {
                  const langName = lang.language || lang.languageName || ''
                  const profLevel = lang.proficiency || lang.proficiencyLevel || 'Intermediate'
                  
                  return (
                    <div key={index} className="flex justify-between items-center backdrop-blur-sm bg-white/5 p-4 rounded-xl border border-white/10">
                      <span className="font-bold">{langName}</span>
                      <span className="bg-gradient-to-r from-teal-400 to-cyan-400 px-3 py-1 rounded-full text-xs font-medium text-slate-900">{profLevel}</span>
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <section className="backdrop-blur-lg bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                  <span className="text-xl">🏆</span>
                </div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
                  Certifications
                </h2>
              </div>
              <div className="space-y-4">
                {certifications.map((cert, index) => {
                  const certName = cert.name || cert.certificationName || ''
                  const issuer = cert.issuer || cert.issuingOrganization || ''
                  
                  return (
                    <div key={index} className="backdrop-blur-sm bg-white/5 p-4 rounded-xl border border-white/10">
                      <p className="font-bold text-lg">{certName}</p>
                      <p className="text-gray-300 text-sm">{issuer}</p>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-yellow-400 hover:text-yellow-300 text-sm font-medium inline-block mt-2"
                        >
                          View Credential →
                        </a>
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          )}
        </div>

        {/* Achievements */}
        {achievements && achievements.length > 0 && (
          <section className="backdrop-blur-lg bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                <span className="text-2xl">⭐</span>
              </div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
                Achievements
              </h2>
            </div>
            <div className="grid gap-4">
              {achievements.map((achievement, index) => {
                const achievementText = typeof achievement === 'string' ? achievement : (achievement?.achievementTitle || '')
                
                return (
                  <div key={index} className="flex items-center backdrop-blur-sm bg-white/5 p-4 rounded-xl border border-white/10">
                    <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center mr-4 shadow-lg">
                      <span className="text-white font-bold">★</span>
                    </div>
                    <span className="text-gray-200 font-medium">{achievementText}</span>
                  </div>
                )
              })}
            </div>
          </section>
        )}
      </div>

      {/* Draft Indicator */}
      {isDraft && (
        <div className="relative z-10 backdrop-blur-lg bg-yellow-500/20 border-t border-yellow-400/30 px-8 py-4 text-center">
          <p className="text-yellow-200 font-medium">📝 This is a draft. Save and publish to make it accessible to employers.</p>
        </div>
      )}
    </div>
  )
}