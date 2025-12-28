'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Sparkles, Loader } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { Navbar } from '@/components/Navbar'

export default function AIResumeGenerator() {
  const router = useRouter()
  const { user, isLoading: authLoading } = useAuth()
  const [formData, setFormData] = useState({
    jobTitle: '',
    industry: '',
    yearsOfExperience: '3',
    skills: '',
    achievements: '',
    education: '',
  })
  const [loading, setLoading] = useState(false)
  const [generatedResume, setGeneratedResume] = useState(null)

  const industries = [
    'Technology',
    'Finance',
    'Healthcare',
    'Education',
    'Marketing',
    'Sales',
    'Operations',
    'Human Resources',
    'Design',
    'Other',
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleGenerateResume = async () => {
    if (!formData.jobTitle || !formData.industry) {
      toast.error('Please fill in job title and industry')
      return
    }

    try {
      setLoading(true)

      // Call OpenAI API through your backend
      const response = await axios.post(
        '/api/ai/generate-resume',
        formData,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }
      )

      setGeneratedResume(response.data.resume)
      toast.success('Resume generated successfully!')
    } catch (error) {
      console.error('Failed to generate resume:', error)
      toast.error('Failed to generate resume. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveResume = async () => {
    if (!generatedResume) return

    try {
      setLoading(true)

      // Create a new resume from the generated content
      const response = await axios.post(
        '/api/resume-builder',
        {
          title: `AI Generated - ${formData.jobTitle}`,
          template: 'modern',
          ...generatedResume,
        },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }
      )

      toast.success('Resume saved!')
      router.push(`/resume-maker/${response.data.resume._id}`)
    } catch (error) {
      console.error('Failed to save resume:', error)
      toast.error('Failed to save resume')
    } finally {
      setLoading(false)
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navbar />
        <div className="pt-20 px-4 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        </div>
      </div>
    )
  }

  if (!user) {
    router.push('/auth/login')
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar />

      <div className="pt-24 px-4 max-w-4xl mx-auto pb-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles size={32} className="text-purple-400" />
            <h1 className="text-4xl font-bold text-white">AI Resume Generator</h1>
          </div>
          <p className="text-slate-400 text-lg">
            Create a professional resume using AI in seconds
          </p>
        </div>

        {!generatedResume ? (
          // Input Form
          <div className="bg-slate-800 rounded-lg border border-slate-700 p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Job Title */}
              <div className="md:col-span-2">
                <label className="block text-white font-medium mb-2">
                  Target Job Title *
                </label>
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleInputChange}
                  placeholder="e.g., Senior Software Engineer"
                  className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Industry */}
              <div>
                <label className="block text-white font-medium mb-2">Industry *</label>
                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-500"
                >
                  <option value="">Select an industry</option>
                  {industries.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
              </div>

              {/* Years of Experience */}
              <div>
                <label className="block text-white font-medium mb-2">
                  Years of Experience
                </label>
                <select
                  name="yearsOfExperience"
                  value={formData.yearsOfExperience}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-500"
                >
                  {[0, 1, 2, 3, 5, 7, 10, 15, 20].map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              {/* Skills */}
              <div className="md:col-span-2">
                <label className="block text-white font-medium mb-2">
                  Key Skills (comma-separated)
                </label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleInputChange}
                  placeholder="e.g., React, Node.js, TypeScript, AWS"
                  className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Achievements */}
              <div className="md:col-span-2">
                <label className="block text-white font-medium mb-2">
                  Notable Achievements
                </label>
                <textarea
                  name="achievements"
                  value={formData.achievements}
                  onChange={handleInputChange}
                  placeholder="Describe your major accomplishments and projects..."
                  rows={4}
                  className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Education */}
              <div className="md:col-span-2">
                <label className="block text-white font-medium mb-2">
                  Education
                </label>
                <input
                  type="text"
                  name="education"
                  value={formData.education}
                  onChange={handleInputChange}
                  placeholder="e.g., BS in Computer Science from MIT, 2020"
                  className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerateResume}
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader size={20} className="animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Generate Resume with AI
                </>
              )}
            </button>
          </div>
        ) : (
          // Generated Resume Preview
          <div className="space-y-6">
            {/* Preview */}
            <div className="bg-slate-800 rounded-lg border border-slate-700 p-8 prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-white mb-4">Generated Resume Preview</h2>
              <div className="bg-white text-gray-900 p-8 rounded-lg whitespace-pre-wrap font-mono text-sm max-h-96 overflow-y-auto">
                {JSON.stringify(generatedResume, null, 2)}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={handleSaveResume}
                disabled={loading}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Save Resume'}
              </button>
              <button
                onClick={() => {
                  setGeneratedResume(null)
                  setFormData({
                    jobTitle: '',
                    industry: '',
                    yearsOfExperience: '3',
                    skills: '',
                    achievements: '',
                    education: '',
                  })
                }}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                Generate New
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
