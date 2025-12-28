'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Plus, Trash2, Share2, Eye, Download, FileText, Copy } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { Navbar } from '@/components/Navbar'
import { format } from 'date-fns'

export default function ResumesPage() {
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all, drafts, published
  const [showNewModal, setShowNewModal] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('modern')

  const templates = [
    { id: 'modern', name: 'Modern', color: 'from-blue-500 to-purple-500' },
    { id: 'minimal', name: 'Minimal', color: 'from-gray-500 to-slate-600' },
    { id: 'creative', name: 'Creative', color: 'from-pink-500 to-rose-500' },
    { id: 'ats-friendly', name: 'ATS Friendly', color: 'from-green-500 to-emerald-500' },
    { id: 'executive', name: 'Executive', color: 'from-amber-500 to-orange-500' },
    { id: 'academic', name: 'Academic', color: 'from-indigo-500 to-blue-500' },
  ]

  useEffect(() => {
    if (authLoading) return
    if (!user) {
      router.push('/auth/login')
      return
    }
    fetchResumes()
  }, [user, authLoading, filter])

  const fetchResumes = async () => {
    try {
      setLoading(true)
      const isDraft = filter === 'drafts' ? 'true' : filter === 'published' ? 'false' : undefined
      const params = isDraft !== undefined ? `?isDraft=${isDraft}` : ''
      
      const response = await axios.get(`/api/resume-builder${params}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setResumes(response.data.resumes || [])
    } catch (error) {
      console.error('Failed to fetch resumes:', error)
      toast.error('Failed to load resumes')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateResume = async () => {
    if (!newTitle.trim()) {
      toast.error('Please enter a resume title')
      return
    }

    try {
      const response = await axios.post(
        '/api/resume-builder',
        {
          title: newTitle,
          template: selectedTemplate,
        },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }
      )
      
      toast.success('Resume created!')
      setShowNewModal(false)
      setNewTitle('')
      router.push(`/resume-maker/${response.data.resume._id}`)
    } catch (error) {
      console.error('Failed to create resume:', error)
      toast.error('Failed to create resume')
    }
  }

  const handleDeleteResume = async (id) => {
    if (!confirm('Are you sure you want to delete this resume?')) return

    try {
      await axios.delete(`/api/resume-builder/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      toast.success('Resume deleted')
      fetchResumes()
    } catch (error) {
      console.error('Failed to delete resume:', error)
      toast.error('Failed to delete resume')
    }
  }

  const handleDuplicateResume = async (id) => {
    try {
      const response = await axios.post(
        `/api/resume-builder/${id}/duplicate`,
        {},
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }
      )
      toast.success('Resume duplicated!')
      fetchResumes()
    } catch (error) {
      console.error('Failed to duplicate resume:', error)
      toast.error('Failed to duplicate resume')
    }
  }

  const handlePublish = async (id) => {
    try {
      await axios.post(
        `/api/resume-builder/${id}/publish`,
        {},
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }
      )
      toast.success('Resume published!')
      fetchResumes()
    } catch (error) {
      console.error('Failed to publish resume:', error)
      toast.error('Failed to publish resume')
    }
  }

  const handleExport = async (id, format) => {
    try {
      const response = await axios.get(
        `/api/resume-builder/${id}/export/${format}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
          responseType: 'blob'
        }
      )
      
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `resume.${format}`)
      document.body.appendChild(link)
      link.click()
      link.parentChild.removeChild(link)
      
      toast.success(`Resume exported as ${format.toUpperCase()}`)
    } catch (error) {
      console.error(`Failed to export ${format}:`, error)
      toast.error(`Failed to export ${format.toUpperCase()}`)
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navbar />
        <div className="pt-20 px-4 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="text-white mt-4">Loading resumes...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar />

      <div className="pt-24 px-4 max-w-7xl mx-auto pb-12">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">My Resumes</h1>
            <p className="text-slate-400">Create, edit, and manage your professional resumes</p>
          </div>
          <button
            onClick={() => setShowNewModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg flex items-center gap-2 transition"
          >
            <Plus size={20} />
            New Resume
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-700">
          {[
            { id: 'all', label: 'All Resumes' },
            { id: 'drafts', label: 'Drafts' },
            { id: 'published', label: 'Published' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`py-3 px-4 font-medium transition ${
                filter === tab.id
                  ? 'border-b-2 border-blue-500 text-blue-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Resumes Grid */}
        {resumes.length === 0 ? (
          <div className="text-center py-12">
            <FileText size={48} className="text-slate-500 mx-auto mb-4" />
            <p className="text-slate-400 mb-6">No resumes yet. Create your first one!</p>
            <button
              onClick={() => setShowNewModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg inline-flex items-center gap-2"
            >
              <Plus size={16} />
              Create Resume
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume) => (
              <div
                key={resume._id}
                className="bg-slate-800 rounded-lg border border-slate-700 hover:border-blue-500 transition overflow-hidden group"
              >
                {/* Template Preview */}
                <div className={`h-24 bg-gradient-to-r ${
                  templates.find(t => t.id === resume.template)?.color || 'from-blue-500 to-purple-500'
                }`} />

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{resume.title}</h3>
                  <div className="flex flex-col gap-2 text-sm text-slate-400 mb-4">
                    <p>Template: <span className="text-slate-300 capitalize">{resume.template.replace('-', ' ')}</span></p>
                    <p>Status: <span className={`font-medium ${resume.isDraft ? 'text-yellow-400' : 'text-green-400'}`}>
                      {resume.isDraft ? 'Draft' : 'Published'}
                    </span></p>
                    <p>Updated: {format(new Date(resume.updatedAt), 'MMM dd, yyyy')}</p>
                    {resume.resumeScore?.overall && (
                      <p>Score: <span className="text-blue-400 font-medium">{resume.resumeScore.overall}/100</span></p>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2">
                    <Link
                      href={`/resume-maker/${resume._id}`}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded transition font-medium"
                    >
                      Edit Resume
                    </Link>

                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => handleExport(resume._id, 'pdf')}
                        className="bg-slate-700 hover:bg-slate-600 text-slate-300 p-2 rounded flex items-center justify-center gap-1 text-xs"
                        title="Export as PDF"
                      >
                        <Download size={14} />
                        PDF
                      </button>
                      <button
                        onClick={() => handleExport(resume._id, 'docx')}
                        className="bg-slate-700 hover:bg-slate-600 text-slate-300 p-2 rounded flex items-center justify-center gap-1 text-xs"
                        title="Export as DOCX"
                      >
                        <Download size={14} />
                        DOCX
                      </button>
                      <button
                        onClick={() => handleDuplicateResume(resume._id)}
                        className="bg-slate-700 hover:bg-slate-600 text-slate-300 p-2 rounded flex items-center justify-center gap-1 text-xs"
                        title="Duplicate resume"
                      >
                        <Copy size={14} />
                        Clone
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {resume.isDraft && (
                        <button
                          onClick={() => handlePublish(resume._id)}
                          className="bg-green-600 hover:bg-green-700 text-white text-xs p-2 rounded flex items-center justify-center gap-1"
                          title="Publish resume"
                        >
                          <Share2 size={14} />
                          Publish
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteResume(resume._id)}
                        className="bg-red-600 hover:bg-red-700 text-white text-xs p-2 rounded flex items-center justify-center gap-1"
                        title="Delete resume"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* New Resume Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg max-w-2xl w-full p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Create New Resume</h2>

            {/* Resume Title */}
            <div className="mb-6">
              <label className="block text-white font-medium mb-2">Resume Title</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Senior Developer Resume"
                className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Template Selection */}
            <div className="mb-6">
              <label className="block text-white font-medium mb-4">Select Template</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`p-4 rounded-lg border-2 transition ${
                      selectedTemplate === template.id
                        ? 'border-blue-500 bg-blue-500 bg-opacity-10'
                        : 'border-slate-600 hover:border-slate-500'
                    }`}
                  >
                    <div className={`h-12 bg-gradient-to-r ${template.color} rounded mb-2`} />
                    <p className="text-white font-medium text-sm">{template.name}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={handleCreateResume}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition"
              >
                Create Resume
              </button>
              <button
                onClick={() => {
                  setShowNewModal(false)
                  setNewTitle('')
                }}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}