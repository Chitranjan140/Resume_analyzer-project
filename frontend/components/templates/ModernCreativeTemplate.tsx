import React from 'react'
import { ResumeData } from '@/types'

interface ModernCreativeTemplateProps {
  data: ResumeData
  photo?: string
}

export const ModernCreativeTemplate: React.FC<ModernCreativeTemplateProps> = ({ data, photo }) => {
  return (
    <div className="w-full max-w-4xl mx-auto bg-white shadow-2xl" style={{ minHeight: '297mm' }}>
      {/* Header Section */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-teal-500 text-white p-8">
        <div className="flex items-center space-x-6">
          {photo && (
            <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-lg">
              <img src={photo} alt="Profile" className="w-full h-full object-cover" />
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">{data.personalInfo.fullName}</h1>
            <h2 className="text-xl text-blue-100 mb-4">{data.personalInfo.jobTitle}</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>📧 {data.personalInfo.email}</div>
              <div>📱 {data.personalInfo.phone}</div>
              <div>📍 {data.personalInfo.location}</div>
              {data.personalInfo.website && <div>🌐 {data.personalInfo.website}</div>}
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Left Sidebar */}
        <div className="w-1/3 bg-gray-50 p-6">
          {/* Skills */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-800 mb-4 border-b-2 border-purple-500 pb-2">
              🚀 SKILLS
            </h3>
            <div className="space-y-3">
              {data.skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-purple-600">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-800 mb-4 border-b-2 border-teal-500 pb-2">
              🎓 EDUCATION
            </h3>
            {data.education.map((edu, index) => (
              <div key={index} className="mb-4 p-3 bg-white rounded-lg shadow-sm">
                <h4 className="font-semibold text-gray-800">{edu.degree}</h4>
                <p className="text-teal-600 font-medium">{edu.institution}</p>
                <p className="text-sm text-gray-600">{edu.year}</p>
                {edu.gpa && <p className="text-sm text-purple-600">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>

          {/* Languages */}
          {data.languages && data.languages.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2">
                🌍 LANGUAGES
              </h3>
              {data.languages.map((lang, index) => (
                <div key={index} className="mb-2 p-2 bg-white rounded">
                  <span className="font-medium">{lang.name}</span>
                  <span className="text-blue-600 ml-2">({lang.proficiency})</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Content */}
        <div className="w-2/3 p-6">
          {/* Summary */}
          {data.summary && (
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4 border-b-2 border-purple-500 pb-2">
                💼 PROFESSIONAL SUMMARY
              </h3>
              <p className="text-gray-700 leading-relaxed">{data.summary}</p>
            </div>
          )}

          {/* Experience */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2">
              💼 WORK EXPERIENCE
            </h3>
            {data.experience.map((exp, index) => (
              <div key={index} className="mb-6 p-4 border-l-4 border-gradient-to-b from-purple-500 to-blue-500 bg-gray-50 rounded-r-lg">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800">{exp.position}</h4>
                    <p className="text-purple-600 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-600 bg-white px-3 py-1 rounded-full">
                    {exp.duration}
                  </span>
                </div>
                <p className="text-gray-700 mb-2">{exp.description}</p>
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Projects */}
          {data.projects && data.projects.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4 border-b-2 border-teal-500 pb-2">
                🚀 PROJECTS
              </h3>
              {data.projects.map((project, index) => (
                <div key={index} className="mb-4 p-4 bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">{project.name}</h4>
                  <p className="text-gray-700 text-sm mb-2">{project.description}</p>
                  {project.technologies && (
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="px-2 py-1 bg-teal-100 text-teal-700 text-xs rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}