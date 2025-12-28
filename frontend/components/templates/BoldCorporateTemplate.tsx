import React from 'react'
import { ResumeData } from '@/types'

interface BoldCorporateTemplateProps {
  data: ResumeData
  photo?: string
}

export const BoldCorporateTemplate: React.FC<BoldCorporateTemplateProps> = ({ data, photo }) => {
  return (
    <div className="w-full max-w-4xl mx-auto bg-white shadow-xl" style={{ minHeight: '297mm' }}>
      {/* Header */}
      <div className="bg-gray-900 text-white p-8">
        <div className="flex items-center space-x-8">
          {photo && (
            <div className="w-36 h-36 rounded-lg overflow-hidden border-4 border-yellow-400 shadow-lg">
              <img src={photo} alt="Profile" className="w-full h-full object-cover" />
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-5xl font-bold mb-3 text-white">{data.personalInfo.fullName}</h1>
            <h2 className="text-2xl text-yellow-400 font-semibold mb-4">{data.personalInfo.jobTitle}</h2>
            <div className="grid grid-cols-2 gap-4 text-gray-300">
              <div className="flex items-center">
                <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></span>
                {data.personalInfo.email}
              </div>
              <div className="flex items-center">
                <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></span>
                {data.personalInfo.phone}
              </div>
              <div className="flex items-center">
                <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></span>
                {data.personalInfo.location}
              </div>
              {data.personalInfo.website && (
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></span>
                  {data.personalInfo.website}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Summary */}
        {data.summary && (
          <div className="mb-10 p-6 bg-gray-50 border-l-4 border-yellow-400">
            <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase">
              Executive Summary
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg">{data.summary}</p>
          </div>
        )}

        {/* Experience */}
        <div className="mb-10">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 uppercase border-b-3 border-yellow-400 pb-2">
            Professional Experience
          </h3>
          {data.experience.map((exp, index) => (
            <div key={index} className="mb-8 p-6 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-bold text-gray-900">{exp.position}</h4>
                  <p className="text-lg text-yellow-600 font-semibold">{exp.company}</p>
                </div>
                <span className="bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-medium">
                  {exp.duration}
                </span>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">{exp.description}</p>
              {exp.achievements && exp.achievements.length > 0 && (
                <div>
                  <h5 className="font-semibold text-gray-800 mb-2">Key Achievements:</h5>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start">
                        <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span className="text-gray-700">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Skills & Education Grid */}
        <div className="grid grid-cols-3 gap-8 mb-10">
          {/* Skills */}
          <div className="col-span-2">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 uppercase border-b-3 border-yellow-400 pb-2">
              Core Competencies
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {data.skills.map((skill, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-gray-800">{skill.name}</span>
                    <span className="text-yellow-600 font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-300 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-3 rounded-full transition-all duration-700"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6 uppercase border-b-3 border-yellow-400 pb-2">
              Education
            </h3>
            {data.education.map((edu, index) => (
              <div key={index} className="mb-6 p-4 bg-gray-900 text-white rounded-lg">
                <h4 className="font-bold text-yellow-400 mb-1">{edu.degree}</h4>
                <p className="text-gray-300 font-medium">{edu.institution}</p>
                <p className="text-gray-400 text-sm">{edu.year}</p>
                {edu.gpa && <p className="text-yellow-300 text-sm font-medium">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Projects & Languages */}
        {(data.projects?.length > 0 || data.languages?.length > 0) && (
          <div className="grid grid-cols-2 gap-8">
            {/* Projects */}
            {data.projects && data.projects.length > 0 && (
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 uppercase border-b-3 border-yellow-400 pb-2">
                  Key Projects
                </h3>
                {data.projects.map((project, index) => (
                  <div key={index} className="mb-6 p-4 border-l-4 border-yellow-400 bg-gray-50">
                    <h4 className="font-bold text-gray-900 mb-2">{project.name}</h4>
                    <p className="text-gray-700 mb-3">{project.description}</p>
                    {project.technologies && (
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, i) => (
                          <span key={i} className="bg-gray-900 text-white px-3 py-1 rounded-full text-xs font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Languages */}
            {data.languages && data.languages.length > 0 && (
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 uppercase border-b-3 border-yellow-400 pb-2">
                  Languages
                </h3>
                {data.languages.map((lang, index) => (
                  <div key={index} className="mb-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <span className="font-bold text-gray-900">{lang.name}</span>
                    <span className="text-yellow-600 ml-2 font-medium">({lang.proficiency})</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}