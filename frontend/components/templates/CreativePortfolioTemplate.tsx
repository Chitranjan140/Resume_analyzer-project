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

interface CreativePortfolioTemplateProps {
  resume: ResumeData
  isDraft?: boolean
}

export default function CreativePortfolioTemplate({ resume, isDraft }: CreativePortfolioTemplateProps) {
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
    <div className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
        {/* Animated Background Shapes */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white opacity-10 rounded-full -translate-x-36 -translate-y-36 animate-pulse"></div>
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-white opacity-5 rounded-full translate-x-48 -translate-y-48 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-white opacity-10 rounded-full translate-y-40 animate-pulse animation-delay-4000"></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-8 py-20">
          <div className="text-center">
            {/* Profile Image Placeholder */}
            <div className="w-40 h-40 mx-auto mb-8 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-6xl font-bold border-4 border-white/30 shadow-2xl">
              {personalInfo.fullName ? personalInfo.fullName.charAt(0).toUpperCase() : '👨‍💼'}
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
              {personalInfo.fullName || 'Your Name'}
            </h1>
            
            <div className="flex flex-wrap justify-center gap-6 text-xl mb-8">
              {personalInfo.email && (
                <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full hover:bg-white/30 transition-all shadow-lg">
                  <span>✉️</span> {personalInfo.email}
                </a>
              )}
              {personalInfo.phone && (
                <span className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
                  <span>📞</span> {personalInfo.phone}
                </span>
              )}
              {personalInfo.location && (
                <span className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
                  <span>🌍</span> {personalInfo.location}
                </span>
              )}
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              {personalInfo.website && (
                <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="bg-white text-indigo-600 px-8 py-3 rounded-full font-bold hover:shadow-xl transition-all transform hover:scale-105">
                  🌐 Portfolio
                </a>
              )}
              {personalInfo.linkedIn && (
                <a href={personalInfo.linkedIn} target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:shadow-xl transition-all transform hover:scale-105">
                  💼 LinkedIn
                </a>
              )}
              {personalInfo.github && (
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="bg-gray-800 text-white px-8 py-3 rounded-full font-bold hover:shadow-xl transition-all transform hover:scale-105">
                  🐙 GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8 py-16 space-y-20">
        
        {/* About Me Card */}
        {professionalSummary && (
          <section className="relative">
            <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mr-6 shadow-xl">
                    <span className="text-3xl">✨</span>
                  </div>
                  <h2 className="text-5xl font-black text-gray-800">About Me</h2>
                </div>
                <p className="text-xl text-gray-700 leading-relaxed">{professionalSummary}</p>
              </div>
            </div>
          </section>
        )}

        {/* Skills Grid */}
        {skills && skills.length > 0 && (
          <section>
            <div className="text-center mb-12">
              <h2 className="text-5xl font-black text-gray-800 mb-4">My Skills</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skills.map((skill, index) => {
                const skillName = skill.name || skill.skillName || ''
                const profLevel = skill.proficiency || skill.proficiencyLevel || 'Intermediate'
                
                const getGradient = (index) => {
                  const gradients = [
                    'from-red-400 to-pink-500',
                    'from-blue-400 to-indigo-500',
                    'from-green-400 to-emerald-500',
                    'from-yellow-400 to-orange-500',
                    'from-purple-400 to-pink-500',
                    'from-cyan-400 to-blue-500'
                  ]
                  return gradients[index % gradients.length]
                }
                
                return (
                  <div key={index} className="group">
                    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all transform hover:-translate-y-2">
                      <div className={`w-16 h-16 bg-gradient-to-br ${getGradient(index)} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                        <span className="text-2xl">⚡</span>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-3">{skillName}</h3>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-gray-600 font-medium">{profLevel}</span>
                        <span className={`bg-gradient-to-r ${getGradient(index)} text-white px-3 py-1 rounded-full text-sm font-bold`}>
                          {profLevel === 'Expert' ? '95%' : profLevel === 'Advanced' ? '85%' : profLevel === 'Intermediate' ? '70%' : '50%'}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className={`bg-gradient-to-r ${getGradient(index)} h-3 rounded-full transition-all duration-1000`}
                          style={{ 
                            width: profLevel === 'Expert' ? '95%' : profLevel === 'Advanced' ? '85%' : profLevel === 'Intermediate' ? '70%' : '50%'
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Experience Timeline */}
        {workExperience && workExperience.length > 0 && (
          <section>
            <div className="text-center mb-12">
              <h2 className="text-5xl font-black text-gray-800 mb-4">Work Experience</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-600 mx-auto rounded-full"></div>
            </div>
            <div className="relative">
              {/* Central Timeline */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-cyan-600 rounded-full"></div>
              
              <div className="space-y-16">
                {workExperience.map((job, index) => {
                  const jobTitle = job.jobTitle || ''
                  const companyName = job.companyName || job.company || ''
                  const endDate = job.endDate || (job.isCurrentlyWorking ? 'Present' : '')
                  const isEven = index % 2 === 0
                  
                  return (
                    <div key={index} className={`flex items-center ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
                      {/* Content Card */}
                      <div className={`w-5/12 ${isEven ? 'pr-8' : 'pl-8'}`}>
                        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all">
                          <div className="flex items-center mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                              <span className="text-white text-xl">💼</span>
                            </div>
                            <div className="bg-gradient-to-r from-blue-100 to-cyan-100 px-4 py-2 rounded-full">
                              <span className="text-sm font-bold text-blue-700">
                                {job.startDate} - {endDate}
                              </span>
                            </div>
                          </div>
                          <h3 className="text-2xl font-bold text-gray-800 mb-2">{jobTitle}</h3>
                          <p className="text-xl text-blue-600 font-semibold mb-4">{companyName}</p>
                          {job.location && (
                            <p className="text-gray-600 mb-4 flex items-center">
                              <span className="mr-2">📍</span>{job.location}
                            </p>
                          )}
                          {job.description && (
                            <p className="text-gray-700 leading-relaxed">{job.description}</p>
                          )}
                        </div>
                      </div>
                      
                      {/* Timeline Dot */}
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                      
                      {/* Spacer */}
                      <div className="w-5/12"></div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {/* Projects Showcase */}
        {projects && projects.length > 0 && (
          <section>
            <div className="text-center mb-12">
              <h2 className="text-5xl font-black text-gray-800 mb-4">Featured Projects</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-600 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {projects.map((project, index) => {
                const projectName = project.title || project.projectName || ''
                const projectLink = project.link || project.projectLink
                
                return (
                  <div key={index} className="group">
                    <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all transform hover:-translate-y-2 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full -translate-y-12 translate-x-12"></div>
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                            <span className="text-2xl">🚀</span>
                          </div>
                          {projectLink && (
                            <a
                              href={projectLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-6 py-3 rounded-full font-bold hover:shadow-lg transition-all transform hover:scale-105"
                            >
                              View Project 🔗
                            </a>
                          )}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">{projectName}</h3>
                        {project.description && (
                          <p className="text-gray-700 leading-relaxed">{project.description}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Education */}
          {education && education.length > 0 && (
            <section>
              <div className="text-center mb-8">
                <h2 className="text-4xl font-black text-gray-800 mb-4">Education</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-green-500 to-emerald-600 mx-auto rounded-full"></div>
              </div>
              <div className="space-y-6">
                {education.map((edu, index) => {
                  const institution = edu.institution || edu.schoolName || ''
                  const degree = edu.degree || ''
                  const fieldOfStudy = edu.fieldOfStudy || ''
                  const graduationDate = edu.graduationDate || ''
                  
                  return (
                    <div key={index} className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                          <span className="text-white text-xl">🎓</span>
                        </div>
                        <span className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold">
                          {graduationDate}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {degree} {fieldOfStudy ? `in ${fieldOfStudy}` : ''}
                      </h3>
                      <p className="text-green-600 font-semibold">{institution}</p>
                      {edu.gpa && (
                        <p className="text-gray-600 mt-2">GPA: <span className="font-bold">{edu.gpa}</span></p>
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
              <div className="text-center mb-8">
                <h2 className="text-4xl font-black text-gray-800 mb-4">Certifications</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-yellow-500 to-orange-600 mx-auto rounded-full"></div>
              </div>
              <div className="space-y-6">
                {certifications.map((cert, index) => {
                  const certName = cert.name || cert.certificationName || ''
                  const issuer = cert.issuer || cert.issuingOrganization || ''
                  const issueDate = cert.issueDate || ''
                  
                  return (
                    <div key={index} className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                          <span className="text-white text-xl">🏆</span>
                        </div>
                        {issueDate && (
                          <span className="bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-bold">
                            {issueDate}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{certName}</h3>
                      <p className="text-orange-600 font-semibold">{issuer}</p>
                    </div>
                  )
                })}
              </div>
            </section>
          )}
        </div>

        {/* Languages & Achievements */}
        {(languages?.length > 0 || achievements?.length > 0) && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Languages */}
            {languages && languages.length > 0 && (
              <section>
                <div className="text-center mb-8">
                  <h2 className="text-4xl font-black text-gray-800 mb-4">Languages</h2>
                  <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-cyan-600 mx-auto rounded-full"></div>
                </div>
                <div className="space-y-4">
                  {languages.map((lang, index) => {
                    const langName = lang.language || lang.languageName || ''
                    const profLevel = lang.proficiency || lang.proficiencyLevel || 'Intermediate'
                    
                    return (
                      <div key={index} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex justify-between items-center hover:shadow-xl transition-all">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-full flex items-center justify-center mr-4 shadow-lg">
                            <span className="text-white text-sm">🌍</span>
                          </div>
                          <span className="font-bold text-gray-800 text-lg">{langName}</span>
                        </div>
                        <span className="bg-gradient-to-r from-teal-100 to-cyan-100 text-teal-700 px-4 py-2 rounded-full text-sm font-bold">
                          {profLevel}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </section>
            )}

            {/* Achievements */}
            {achievements && achievements.length > 0 && (
              <section>
                <div className="text-center mb-8">
                  <h2 className="text-4xl font-black text-gray-800 mb-4">Achievements</h2>
                  <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-rose-600 mx-auto rounded-full"></div>
                </div>
                <div className="space-y-4">
                  {achievements.map((achievement, index) => {
                    const achievementText = typeof achievement === 'string' ? achievement : (achievement?.achievementTitle || '')
                    
                    return (
                      <div key={index} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex items-center hover:shadow-xl transition-all">
                        <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center mr-4 shadow-lg">
                          <span className="text-white font-bold">★</span>
                        </div>
                        <span className="text-gray-700 font-medium">{achievementText}</span>
                      </div>
                    )
                  })}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      {/* Draft Footer */}
      {isDraft && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 px-8 py-6 text-center">
          <p className="text-white font-bold text-lg">📝 This is a draft. Save and publish to make it accessible to employers.</p>
        </div>
      )}
    </div>
  )
}