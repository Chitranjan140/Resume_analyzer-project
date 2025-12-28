import React from 'react'
import { ResumeData } from '@/types'

interface ArtisticDesignerTemplateProps {
  data: ResumeData
  photo?: string
}

export const ArtisticDesignerTemplate: React.FC<ArtisticDesignerTemplateProps> = ({ data, photo }) => {
  return (
    <div className="w-full max-w-4xl mx-auto bg-white shadow-2xl overflow-hidden" style={{ minHeight: '297mm' }}>
      {/* Creative Header */}
      <div className="relative bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 p-8 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full -translate-x-16 -translate-y-16"></div>
          <div className="absolute top-20 right-10 w-24 h-24 bg-yellow-300 rounded-full"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full translate-x-20 translate-y-20"></div>
        </div>
        
        <div className="relative z-10 flex items-center space-x-8">
          {photo && (
            <div className="relative">
              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                <img src={photo} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                <span className="text-2xl">✨</span>
              </div>
            </div>
          )}
          <div className="flex-1 text-white">
            <h1 className="text-6xl font-bold mb-3 leading-tight">{data.personalInfo.fullName}</h1>
            <h2 className="text-2xl text-yellow-300 font-light mb-6 tracking-wide">{data.personalInfo.jobTitle}</h2>
            <div className="space-y-2 text-lg">
              <div className="flex items-center">
                <span className="mr-3">💌</span>
                {data.personalInfo.email}
              </div>
              <div className="flex items-center">
                <span className="mr-3">📞</span>
                {data.personalInfo.phone}
              </div>
              <div className="flex items-center">
                <span className="mr-3">📍</span>
                {data.personalInfo.location}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Creative Sidebar */}
        <div className="w-2/5 bg-gradient-to-b from-gray-900 to-gray-800 text-white p-8">
          {/* Summary */}
          {data.summary && (
            <div className="mb-10">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center mr-3">
                  <span className="text-white font-bold">💡</span>
                </div>
                <h3 className="text-xl font-bold">ABOUT ME</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">{data.summary}</p>
            </div>
          )}

          {/* Skills */}
          <div className="mb-10">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold">🚀</span>
              </div>
              <h3 className="text-xl font-bold">SKILLS</h3>
            </div>
            <div className="space-y-4">
              {data.skills.map((skill, index) => (
                <div key={index} className="relative">
                  <div className="flex justify-between mb-2">
                    <span className="text-white font-medium">{skill.name}</span>
                    <span className="text-yellow-400">{skill.level}%</span>
                  </div>
                  <div className="relative">
                    <div className="w-full bg-gray-700 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-pink-400 to-purple-500 h-3 rounded-full transition-all duration-700 relative overflow-hidden"
                        style={{ width: `${skill.level}%` }}
                      >
                        <div className="absolute inset-0 bg-white opacity-30 animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mb-10">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold">🎓</span>
              </div>
              <h3 className="text-xl font-bold">EDUCATION</h3>
            </div>
            {data.education.map((edu, index) => (
              <div key={index} className="mb-6 p-4 bg-gray-800 rounded-lg border-l-4 border-gradient-to-b from-green-400 to-blue-500">
                <h4 className="font-bold text-green-400 mb-1">{edu.degree}</h4>
                <p className="text-gray-300">{edu.institution}</p>
                <p className="text-gray-400 text-sm">{edu.year}</p>
                {edu.gpa && <p className="text-blue-400 text-sm">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>

          {/* Languages */}
          {data.languages && data.languages.length > 0 && (
            <div>
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-gradient-to-r from-red-400 to-pink-500 rounded-full flex items-center justify-center mr-3">
                  <span className="text-white font-bold">🌍</span>
                </div>
                <h3 className="text-xl font-bold">LANGUAGES</h3>
              </div>
              {data.languages.map((lang, index) => (
                <div key={index} className="mb-3 p-3 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-lg border border-red-400/30">
                  <span className="text-white font-medium">{lang.name}</span>
                  <span className="text-pink-400 ml-2">({lang.proficiency})</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="w-3/5 p-8">
          {/* Experience */}
          <div className="mb-10">
            <div className="flex items-center mb-8">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4">
                <span className="text-white font-bold text-lg">💼</span>
              </div>
              <h3 className="text-3xl font-bold text-gray-800">EXPERIENCE</h3>
            </div>
            
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-400 to-pink-400"></div>
              
              {data.experience.map((exp, index) => (
                <div key={index} className="relative mb-12 ml-16">
                  {/* Timeline Dot */}
                  <div className="absolute -left-12 top-2 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-4 border-white shadow-lg"></div>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg border-l-4 border-purple-400 shadow-md">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="text-xl font-bold text-gray-800">{exp.position}</h4>
                        <p className="text-purple-600 font-semibold text-lg">{exp.company}</p>
                      </div>
                      <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-4 leading-relaxed">{exp.description}</p>
                    {exp.achievements && exp.achievements.length > 0 && (
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-purple-500 mr-2 mt-1">✨</span>
                            <span className="text-gray-700">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          {data.projects && data.projects.length > 0 && (
            <div>
              <div className="flex items-center mb-8">
                <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">🎨</span>
                </div>
                <h3 className="text-3xl font-bold text-gray-800">PROJECTS</h3>
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                {data.projects.map((project, index) => (
                  <div key={index} className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg border-l-4 border-yellow-400 shadow-md hover:shadow-lg transition-shadow">
                    <h4 className="text-xl font-bold text-gray-800 mb-3">{project.name}</h4>
                    <p className="text-gray-700 mb-4">{project.description}</p>
                    {project.technologies && (
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, i) => (
                          <span key={i} className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}