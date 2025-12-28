'use client'

import { useState } from 'react'
import ModernTemplate from '../../components/templates/ModernTemplate'
import UltraModernTemplate from '../../components/templates/UltraModernTemplate'
import CreativePortfolioTemplate from '../../components/templates/CreativePortfolioTemplate'
import MinimalistLuxuryTemplate from '../../components/templates/MinimalistLuxuryTemplate'
import ATSFriendlyTemplate from '../../components/templates/ATSFriendlyTemplate'
import TechDeveloperTemplate from '../../components/templates/TechDeveloperTemplate'

const sampleData = {
  personalInfo: {
    fullName: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    website: 'https://alexjohnson.dev',
    linkedIn: 'https://linkedin.com/in/alexjohnson',
    github: 'https://github.com/alexjohnson'
  },
  professionalSummary: 'Innovative software engineer with 6+ years of experience in full-stack development, cloud architecture, and team leadership. Passionate about creating scalable solutions and mentoring developers.',
  workExperience: [
    {
      jobTitle: 'Senior Software Engineer',
      companyName: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      startDate: '2022',
      endDate: 'Present',
      description: 'Lead development of microservices architecture serving 1M+ users. Improved system performance by 45% and reduced deployment time by 60%.',
      isCurrentlyWorking: true
    }
  ],
  education: [
    {
      institution: 'Stanford University',
      degree: 'Master of Science',
      fieldOfStudy: 'Computer Science',
      graduationDate: '2020',
      gpa: '3.9'
    }
  ],
  skills: [
    { name: 'JavaScript', proficiency: 'Expert' },
    { name: 'React', proficiency: 'Expert' },
    { name: 'Node.js', proficiency: 'Advanced' },
    { name: 'Python', proficiency: 'Advanced' }
  ],
  projects: [
    {
      title: 'E-commerce Platform',
      link: 'https://github.com/alexjohnson/ecommerce',
      description: 'Built a full-stack e-commerce platform with React, Node.js, and MongoDB.'
    }
  ],
  certifications: [
    {
      name: 'AWS Solutions Architect',
      issuer: 'Amazon Web Services',
      issueDate: '2023'
    }
  ],
  languages: [
    { language: 'English', proficiency: 'Native' },
    { language: 'Spanish', proficiency: 'Intermediate' }
  ],
  achievements: [
    'Led team of 8 developers to deliver project 3 weeks ahead of schedule',
    'Improved application performance by 45% through optimization'
  ]
}

const templates = [
  {
    id: 'ultra-modern',
    name: 'Ultra Modern',
    description: 'Glassmorphism design with dark theme and stunning animations',
    component: UltraModernTemplate,
    category: 'Creative'
  },
  {
    id: 'creative-portfolio',
    name: 'Creative Portfolio',
    description: 'Perfect for designers and creative professionals',
    component: CreativePortfolioTemplate,
    category: 'Creative'
  },
  {
    id: 'minimalist-luxury',
    name: 'Minimalist Luxury',
    description: 'Elegant and sophisticated design with clean typography',
    component: MinimalistLuxuryTemplate,
    category: 'Professional'
  },
  {
    id: 'modern',
    name: 'Modern Professional',
    description: 'Modern design with gradient accents and clean layout',
    component: ModernTemplate,
    category: 'Professional'
  },
  {
    id: 'ats-friendly',
    name: 'ATS Friendly',
    description: 'Optimized for Applicant Tracking Systems',
    component: ATSFriendlyTemplate,
    category: 'ATS Optimized'
  },
  {
    id: 'tech-developer',
    name: 'Tech Developer',
    description: 'Perfect for software developers and engineers',
    component: TechDeveloperTemplate,
    category: 'Tech'
  }
]

export default function TemplateShowcase() {
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0])

  const TemplateComponent = selectedTemplate.component

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            🎨 Resume Templates
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose from our collection of modern, professional resume templates designed to make you stand out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold mb-6">Available Templates</h2>
            <div className="space-y-4">
              {templates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => setSelectedTemplate(template)}
                  className={`bg-white/10 backdrop-blur-sm rounded-2xl p-6 cursor-pointer transition-all hover:bg-white/20 border-2 ${
                    selectedTemplate.id === template.id ? 'border-blue-400 bg-white/20' : 'border-transparent'
                  }`}
                >
                  <h3 className="text-xl font-bold mb-2">{template.name}</h3>
                  <p className="text-gray-300 text-sm mb-3">{template.description}</p>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/30 text-blue-200">
                    {template.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">{selectedTemplate.name}</h2>
                  <p className="text-gray-300">{selectedTemplate.description}</p>
                </div>
                <button 
                  onClick={() => window.location.href = '/resume-maker'}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-3 rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg"
                >
                  🚀 Use Template
                </button>
              </div>
              
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden max-h-[800px] overflow-y-auto">
                <div className="transform scale-75 origin-top">
                  <TemplateComponent resume={sampleData} isDraft={false} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={() => window.location.href = '/resume-maker'}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-12 py-4 rounded-2xl font-bold text-xl transition-all transform hover:scale-105 shadow-lg mr-6"
          >
            🚀 Start Building
          </button>
          <button 
            onClick={() => window.location.href = '/'}
            className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-12 py-4 rounded-2xl font-bold text-xl transition-all border border-white/20"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}