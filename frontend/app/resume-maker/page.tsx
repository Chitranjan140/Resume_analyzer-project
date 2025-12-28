'use client'

import { useState } from 'react'
import ModernTemplate from '../../components/templates/ModernTemplate'
import UltraModernTemplate from '../../components/templates/UltraModernTemplate'
import CreativePortfolioTemplate from '../../components/templates/CreativePortfolioTemplate'
import MinimalistLuxuryTemplate from '../../components/templates/MinimalistLuxuryTemplate'
import ATSFriendlyTemplate from '../../components/templates/ATSFriendlyTemplate'
import { TechDeveloperTemplate } from '../../components/templates/TechDeveloperTemplate'

interface ResumeData {
  personalInfo: {
    fullName: string
    email: string
    phone: string
    location: string
    website?: string
    linkedIn?: string
    github?: string
  }
  professionalSummary: string
  workExperience: Array<{
    jobTitle: string
    companyName: string
    location: string
    startDate: string
    endDate: string
    description: string
    isCurrentlyWorking: boolean
  }>
  education: Array<{
    institution: string
    degree: string
    fieldOfStudy: string
    graduationDate: string
    gpa?: string
  }>
  skills: Array<{
    name: string
    proficiency: string
    category?: string
  }>
  projects: Array<{
    title: string
    link?: string
    description: string
  }>
  certifications: Array<{
    name: string
    issuer: string
    issueDate: string
  }>
  languages: Array<{
    language: string
    proficiency: string
  }>
  achievements: Array<string>
}

const templates = [
  {
    id: 'ultra-modern',
    name: 'Ultra Modern',
    description: 'Glassmorphism design with dark theme and animations',
    component: UltraModernTemplate,
    preview: '🌟 Dark & Futuristic',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'creative-portfolio',
    name: 'Creative Portfolio',
    description: 'Perfect for designers and creative professionals',
    component: CreativePortfolioTemplate,
    preview: '🎨 Creative & Colorful',
    color: 'from-indigo-500 to-purple-500'
  },
  {
    id: 'minimalist-luxury',
    name: 'Minimalist Luxury',
    description: 'Elegant and sophisticated design',
    component: MinimalistLuxuryTemplate,
    preview: '✨ Clean & Elegant',
    color: 'from-gray-600 to-gray-800'
  },
  {
    id: 'modern',
    name: 'Modern Professional',
    description: 'Modern design with gradient accents',
    component: ModernTemplate,
    preview: '💼 Professional',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'ats-friendly',
    name: 'ATS Friendly',
    description: 'Optimized for Applicant Tracking Systems',
    component: ATSFriendlyTemplate,
    preview: '🤖 ATS Optimized',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'tech-developer',
    name: 'Tech Developer',
    description: 'Perfect for software developers and engineers',
    component: TechDeveloperTemplate,
    preview: '💻 Tech Focused',
    color: 'from-orange-500 to-red-500'
  }
]

export default function ResumeMaker() {
  const [activeTab, setActiveTab] = useState('templates')
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0])
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      fullName: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+1 (555) 123-4567',
      location: 'New York, NY',
      website: 'https://johndoe.dev',
      linkedIn: 'https://linkedin.com/in/johndoe',
      github: 'https://github.com/johndoe'
    },
    professionalSummary: 'Experienced software developer with 5+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies. Passionate about creating scalable solutions and leading development teams.',
    workExperience: [
      {
        jobTitle: 'Senior Software Developer',
        companyName: 'Tech Solutions Inc.',
        location: 'New York, NY',
        startDate: '2022',
        endDate: 'Present',
        description: 'Led development of microservices architecture, improved system performance by 40%, and mentored junior developers.',
        isCurrentlyWorking: true
      },
      {
        jobTitle: 'Full Stack Developer',
        companyName: 'StartupXYZ',
        location: 'San Francisco, CA',
        startDate: '2020',
        endDate: '2022',
        description: 'Developed and maintained web applications using React and Node.js, collaborated with cross-functional teams.',
        isCurrentlyWorking: false
      }
    ],
    education: [
      {
        institution: 'University of Technology',
        degree: 'Bachelor of Science',
        fieldOfStudy: 'Computer Science',
        graduationDate: '2020',
        gpa: '3.8'
      }
    ],
    skills: [
      { name: 'JavaScript', proficiency: 'Expert', category: 'Programming' },
      { name: 'React', proficiency: 'Expert', category: 'Frontend' },
      { name: 'Node.js', proficiency: 'Advanced', category: 'Backend' },
      { name: 'Python', proficiency: 'Advanced', category: 'Programming' },
      { name: 'AWS', proficiency: 'Intermediate', category: 'Cloud' },
      { name: 'Docker', proficiency: 'Intermediate', category: 'DevOps' }
    ],
    projects: [
      {
        title: 'E-commerce Platform',
        link: 'https://github.com/johndoe/ecommerce',
        description: 'Built a full-stack e-commerce platform with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.'
      },
      {
        title: 'Task Management App',
        link: 'https://github.com/johndoe/taskapp',
        description: 'Developed a collaborative task management application with real-time updates using Socket.io and React.'
      }
    ],
    certifications: [
      {
        name: 'AWS Certified Developer',
        issuer: 'Amazon Web Services',
        issueDate: '2023'
      },
      {
        name: 'React Developer Certification',
        issuer: 'Meta',
        issueDate: '2022'
      }
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Spanish', proficiency: 'Intermediate' }
    ],
    achievements: [
      'Led team of 5 developers to deliver project 2 weeks ahead of schedule',
      'Improved application performance by 40% through code optimization',
      'Mentored 3 junior developers who were promoted within 6 months'
    ]
  })

  const TemplateComponent = selectedTemplate.component

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            🚀 AI Resume Maker
          </h1>
          <p className="text-xl text-gray-300">
            Create stunning resumes with modern templates and AI-powered suggestions
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-2">
              <button
                onClick={() => setActiveTab('templates')}
                className={`px-8 py-4 rounded-xl transition-all font-semibold ${
                  activeTab === 'templates'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                🎨 Templates
              </button>
              <button
                onClick={() => setActiveTab('builder')}
                className={`px-8 py-4 rounded-xl transition-all font-semibold ${
                  activeTab === 'builder'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                ✏️ Builder
              </button>
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-8 py-4 rounded-xl transition-all font-semibold ${
                  activeTab === 'preview'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                👁️ Preview
              </button>
            </div>
          </div>

          {activeTab === 'templates' && (
            <div>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Choose Your Template</h2>
                <p className="text-gray-300">Select from our collection of modern, professional templates</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {templates.map((template) => (
                  <div 
                    key={template.id} 
                    className={`bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all cursor-pointer transform hover:scale-105 border-2 ${
                      selectedTemplate.id === template.id ? 'border-blue-400 bg-white/20' : 'border-transparent'
                    }`}
                    onClick={() => setSelectedTemplate(template)}
                  >
                    <div className={`bg-gradient-to-br ${template.color} rounded-xl h-48 mb-4 flex items-center justify-center text-white text-4xl font-bold shadow-lg`}>
                      {template.preview}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{template.name}</h3>
                    <p className="text-gray-300 text-sm mb-4">{template.description}</p>
                    <button 
                      className={`w-full py-3 rounded-xl font-semibold transition-all ${
                        selectedTemplate.id === template.id
                          ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                          : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg'
                      }`}
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedTemplate(template)
                        setActiveTab('preview')
                      }}
                    >
                      {selectedTemplate.id === template.id ? '✓ Selected' : 'Use Template'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'builder' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <h2 className="text-3xl font-bold mb-8 flex items-center">
                  <span className="mr-3">📝</span> Resume Information
                </h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-6 flex items-center">
                      <span className="mr-2">👤</span> Personal Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={resumeData.personalInfo.fullName}
                        onChange={(e) => setResumeData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, fullName: e.target.value }
                        }))}
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors"
                      />
                      <input
                        type="email"
                        placeholder="Email"
                        value={resumeData.personalInfo.email}
                        onChange={(e) => setResumeData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, email: e.target.value }
                        }))}
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors"
                      />
                      <input
                        type="tel"
                        placeholder="Phone"
                        value={resumeData.personalInfo.phone}
                        onChange={(e) => setResumeData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, phone: e.target.value }
                        }))}
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors"
                      />
                      <input
                        type="text"
                        placeholder="Location"
                        value={resumeData.personalInfo.location}
                        onChange={(e) => setResumeData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, location: e.target.value }
                        }))}
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-6 flex items-center">
                      <span className="mr-2">✨</span> Professional Summary
                    </h3>
                    <textarea
                      placeholder="Write your professional summary..."
                      rows={4}
                      value={resumeData.professionalSummary}
                      onChange={(e) => setResumeData(prev => ({ ...prev, professionalSummary: e.target.value }))}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="flex gap-4">
                    <button 
                      onClick={() => setActiveTab('preview')}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-4 rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg"
                    >
                      👁️ Preview Resume
                    </button>
                    <button className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-4 rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg">
                      💾 Save Resume
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <h2 className="text-3xl font-bold mb-8 flex items-center">
                  <span className="mr-3">🤖</span> AI Suggestions
                </h2>
                
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-xl p-6 border border-blue-400/30">
                    <h3 className="font-semibold mb-3 flex items-center">
                      <span className="mr-2">💡</span> Summary Suggestions
                    </h3>
                    <p className="text-sm text-gray-300 mb-4">AI-powered suggestions to improve your professional summary:</p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <span className="text-green-400 mr-2">•</span>
                        Add specific years of experience
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-400 mr-2">•</span>
                        Include key technologies you specialize in
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-400 mr-2">•</span>
                        Mention leadership or team management experience
                      </li>
                    </ul>
                  </div>

                  <div className="bg-gradient-to-r from-green-500/20 to-emerald-600/20 rounded-xl p-6 border border-green-400/30">
                    <h3 className="font-semibold mb-3 flex items-center">
                      <span className="mr-2">🎯</span> ATS Optimization
                    </h3>
                    <p className="text-sm text-gray-300 mb-4">Your resume is optimized for Applicant Tracking Systems:</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">ATS Score</span>
                      <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">85%</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-500/20 to-pink-600/20 rounded-xl p-6 border border-purple-400/30">
                    <h3 className="font-semibold mb-3 flex items-center">
                      <span className="mr-2">📊</span> Skills Analysis
                    </h3>
                    <p className="text-sm text-gray-300 mb-4">Trending skills in your field:</p>
                    <div className="flex flex-wrap gap-2">
                      {['React', 'Node.js', 'TypeScript', 'AWS', 'Docker'].map((skill) => (
                        <span key={skill} className="bg-purple-500/30 text-purple-200 px-3 py-1 rounded-full text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'preview' && (
            <div>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Resume Preview</h2>
                <p className="text-gray-300 mb-6">Template: <span className="text-blue-400 font-semibold">{selectedTemplate.name}</span></p>
                
                <div className="flex justify-center gap-4 mb-8">
                  <button className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white px-8 py-4 rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg flex items-center">
                    <span className="mr-2">📄</span> Download PDF
                  </button>
                  <button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-4 rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg flex items-center">
                    <span className="mr-2">💾</span> Save Resume
                  </button>
                  <button className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white px-8 py-4 rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg flex items-center">
                    <span className="mr-2">📤</span> Share
                  </button>
                </div>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 max-w-5xl mx-auto">
                <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
                  <TemplateComponent resume={resumeData} isDraft={false} />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="text-center mt-12">
          <a 
            href="/" 
            className="text-blue-400 hover:text-blue-300 transition-colors text-lg font-semibold"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  )
}