import React from 'react'
import { ResumeData } from '@/types'

interface TechDeveloperTemplateProps {
  data: ResumeData
  photo?: string
}

export const TechDeveloperTemplate: React.FC<TechDeveloperTemplateProps> = ({ data, photo }) => {
  return (
    <div className="w-full max-w-4xl mx-auto bg-gray-900 text-green-400 shadow-2xl font-mono" style={{ minHeight: '297mm' }}>
      {/* Terminal Header */}
      <div className="bg-black border-b-2 border-green-400 p-6">
        <div className="flex items-center mb-4">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <span className="ml-4 text-gray-400">~/resume/developer.json</span>
        </div>
        
        <div className="flex items-center space-x-8">
          {photo && (
            <div className="relative">
              <div className="w-32 h-32 rounded-lg overflow-hidden border-2 border-green-400 shadow-lg">
                <img src={photo} alt="Profile" className="w-full h-full object-cover filter grayscale" />
              </div>
              <div className="absolute -top-2 -right-2 bg-green-400 text-black px-2 py-1 rounded text-xs font-bold">
                ONLINE
              </div>
            </div>
          )}
          <div className="flex-1">
            <div className="text-green-400 mb-2">
              <span className="text-gray-500">$</span> whoami
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">{data.personalInfo.fullName}</h1>
            <div className="text-green-400 mb-2">
              <span className="text-gray-500">$</span> cat role.txt
            </div>
            <h2 className="text-xl text-cyan-400 mb-4">{data.personalInfo.jobTitle}</h2>
            <div className="text-green-400 mb-2">
              <span className="text-gray-500">$</span> ls contact/
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
              <div>📧 {data.personalInfo.email}</div>
              <div>📱 {data.personalInfo.phone}</div>
              <div>📍 {data.personalInfo.location}</div>
              {data.personalInfo.website && <div>🌐 {data.personalInfo.website}</div>}
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Left Terminal Panel */}
        <div className="w-2/5 bg-gray-800 p-6 border-r-2 border-green-400">
          {/* Skills */}
          <div className="mb-8">
            <div className="text-green-400 mb-4">
              <span className="text-gray-500">$</span> cat skills.json
            </div>
            <div className="bg-black p-4 rounded border border-green-400">
              <div className="text-cyan-400 mb-2">&#123;</div>
              {data.skills.map((skill, index) => (
                <div key={index} className="ml-4 mb-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-yellow-400">"{skill.name}":</span>
                    <span className="text-white">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded h-2">
                    <div 
                      className="bg-gradient-to-r from-green-400 to-cyan-400 h-2 rounded transition-all duration-700"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
              <div className="text-cyan-400">&#125;</div>
            </div>
          </div>

          {/* Education */}
          <div className="mb-8">
            <div className="text-green-400 mb-4">
              <span className="text-gray-500">$</span> cat education.log
            </div>
            {data.education.map((edu, index) => (
              <div key={index} className="mb-4 p-4 bg-black border border-green-400 rounded">
                <div className="text-cyan-400 text-sm mb-1">[{edu.year}]</div>
                <h4 className="text-white font-bold">{edu.degree}</h4>
                <p className="text-green-400">{edu.institution}</p>
                {edu.gpa && <p className="text-yellow-400 text-sm">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>

          {/* Languages */}
          {data.languages && data.languages.length > 0 && (
            <div className="mb-8">
              <div className="text-green-400 mb-4">
                <span className="text-gray-500">$</span> ls languages/
              </div>
              <div className="bg-black p-4 rounded border border-green-400">
                {data.languages.map((lang, index) => (
                  <div key={index} className="mb-2 flex justify-between">
                    <span className="text-yellow-400">{lang.name}</span>
                    <span className="text-cyan-400">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Content Panel */}
        <div className="w-3/5 p-6">
          {/* Summary */}
          {data.summary && (
            <div className="mb-8">
              <div className="text-green-400 mb-4">
                <span className="text-gray-500">$</span> cat README.md
              </div>
              <div className="bg-black p-4 rounded border border-green-400">
                <div className="text-cyan-400 mb-2"># About Me</div>
                <p className="text-gray-300 leading-relaxed">{data.summary}</p>
              </div>
            </div>
          )}

          {/* Experience */}
          <div className="mb-8">
            <div className="text-green-400 mb-4">
              <span className="text-gray-500">$</span> git log --oneline
            </div>
            {data.experience.map((exp, index) => (
              <div key={index} className="mb-6 p-4 bg-black border border-green-400 rounded">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="text-yellow-400 text-sm mb-1">
                      commit {Math.random().toString(36).substr(2, 7)}
                    </div>
                    <h4 className="text-xl font-bold text-white">{exp.position}</h4>
                    <p className="text-cyan-400 font-semibold">{exp.company}</p>
                  </div>
                  <span className="bg-green-400 text-black px-3 py-1 rounded text-sm font-bold">
                    {exp.duration}
                  </span>
                </div>
                <p className="text-gray-300 mb-3">{exp.description}</p>
                {exp.achievements && exp.achievements.length > 0 && (
                  <div>
                    <div className="text-green-400 mb-2">// Key Achievements:</div>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-gray-300">
                          <span className="text-green-400 mr-2">+</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Projects */}
          {data.projects && data.projects.length > 0 && (
            <div>
              <div className="text-green-400 mb-4">
                <span className="text-gray-500">$</span> ls projects/
              </div>
              {data.projects.map((project, index) => (
                <div key={index} className="mb-6 p-4 bg-black border border-green-400 rounded">
                  <div className="flex items-center mb-3">
                    <span className="text-yellow-400 mr-2">📁</span>
                    <h4 className="text-xl font-bold text-white">{project.name}</h4>
                  </div>
                  <p className="text-gray-300 mb-3">{project.description}</p>
                  {project.technologies && (
                    <div>
                      <div className="text-green-400 mb-2">// Tech Stack:</div>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, i) => (
                          <span key={i} className="bg-green-400 text-black px-2 py-1 rounded text-sm font-bold">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Terminal Footer */}
      <div className="bg-black border-t-2 border-green-400 p-4">
        <div className="text-green-400">
          <span className="text-gray-500">$</span> echo "Thanks for reviewing my resume! 🚀"
        </div>
        <div className="text-gray-400 text-sm mt-2">
          Last updated: {new Date().toLocaleDateString()} | Status: Ready for new opportunities
        </div>
      </div>
    </div>
  )
}