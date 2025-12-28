import React from 'react'
import { ResumeData } from '@/types'

interface ElegantMinimalTemplateProps {
  data: ResumeData
  photo?: string
}

export const ElegantMinimalTemplate: React.FC<ElegantMinimalTemplateProps> = ({ data, photo }) => {
  return (
    <div className="w-full max-w-4xl mx-auto bg-white shadow-lg" style={{ minHeight: '297mm' }}>
      {/* Header */}
      <div className="border-b-2 border-gray-200 p-8">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-5xl font-light text-gray-800 mb-2">{data.personalInfo.fullName}</h1>
            <h2 className="text-xl text-gray-600 mb-4 font-light tracking-wide">{data.personalInfo.jobTitle}</h2>
            <div className="flex space-x-8 text-sm text-gray-600">
              <span>{data.personalInfo.email}</span>
              <span>{data.personalInfo.phone}</span>
              <span>{data.personalInfo.location}</span>
            </div>
          </div>
          {photo && (
            <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-gray-300">
              <img src={photo} alt="Profile" className="w-full h-full object-cover" />
            </div>
          )}
        </div>
      </div>

      <div className="p-8">
        {/* Summary */}
        {data.summary && (
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 uppercase tracking-wider">
              Profile
            </h3>
            <p className="text-gray-700 leading-relaxed text-justify">{data.summary}</p>
          </div>
        )}

        {/* Experience */}
        <div className="mb-10">
          <h3 className="text-lg font-semibold text-gray-800 mb-6 uppercase tracking-wider">
            Experience
          </h3>
          {data.experience.map((exp, index) => (
            <div key={index} className="mb-8">
              <div className="flex justify-between items-baseline mb-2">
                <div>
                  <h4 className="text-lg font-medium text-gray-800">{exp.position}</h4>
                  <p className="text-gray-600 italic">{exp.company}</p>
                </div>
                <span className="text-sm text-gray-500 font-light">{exp.duration}</span>
              </div>
              <p className="text-gray-700 mb-3 leading-relaxed">{exp.description}</p>
              {exp.achievements && exp.achievements.length > 0 && (
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-sm">{achievement}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Education & Skills Grid */}
        <div className="grid grid-cols-2 gap-12 mb-10">
          {/* Education */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-6 uppercase tracking-wider">
              Education
            </h3>
            {data.education.map((edu, index) => (
              <div key={index} className="mb-6">
                <h4 className="font-medium text-gray-800">{edu.degree}</h4>
                <p className="text-gray-600 italic">{edu.institution}</p>
                <p className="text-sm text-gray-500">{edu.year}</p>
                {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-6 uppercase tracking-wider">
              Skills
            </h3>
            <div className="space-y-4">
              {data.skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-700 font-medium">{skill.name}</span>
                    <span className="text-gray-500 text-sm">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-sm h-1">
                    <div 
                      className="bg-gray-800 h-1 rounded-sm transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Projects & Languages */}
        {(data.projects?.length > 0 || data.languages?.length > 0) && (
          <div className="grid grid-cols-2 gap-12">
            {/* Projects */}
            {data.projects && data.projects.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-6 uppercase tracking-wider">
                  Projects
                </h3>
                {data.projects.map((project, index) => (
                  <div key={index} className="mb-6">
                    <h4 className="font-medium text-gray-800 mb-2">{project.name}</h4>
                    <p className="text-gray-700 text-sm mb-2">{project.description}</p>
                    {project.technologies && (
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, i) => (
                          <span key={i} className="text-xs text-gray-600 border border-gray-300 px-2 py-1 rounded">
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
                <h3 className="text-lg font-semibold text-gray-800 mb-6 uppercase tracking-wider">
                  Languages
                </h3>
                {data.languages.map((lang, index) => (
                  <div key={index} className="mb-3">
                    <span className="text-gray-700 font-medium">{lang.name}</span>
                    <span className="text-gray-500 ml-2">({lang.proficiency})</span>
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