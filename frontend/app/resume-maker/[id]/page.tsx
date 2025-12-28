'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Save, X, Plus, Trash2, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { Navbar } from '@/components/Navbar'
import ModernTemplate from '@/components/templates/ModernTemplate'

const sections = [
  { id: 'personalInfo', label: 'Personal Info', icon: '👤' },
  { id: 'professionalSummary', label: 'Professional Summary', icon: '📝' },
  { id: 'workExperience', label: 'Work Experience', icon: '💼' },
  { id: 'education', label: 'Education', icon: '🎓' },
  { id: 'skills', label: 'Skills', icon: '⚡' },
  { id: 'projects', label: 'Projects', icon: '🚀' },
  { id: 'certifications', label: 'Certifications', icon: '🏆' },
  { id: 'languages', label: 'Languages', icon: '🌍' },
  { id: 'achievements', label: 'Achievements', icon: '⭐' },
]

export default function ResumeEditor({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { user, isLoading: authLoading } = useAuth()
  const [resume, setResume] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeSection, setActiveSection] = useState('personalInfo')
  const [showPreview, setShowPreview] = useState(false)
  const [resumeScore, setResumeScore] = useState(null)

  const resumeId = params.id

  useEffect(() => {
    if (authLoading) return
    if (!user) {
      router.push('/auth/login')
      return
    }
    fetchResume()
  }, [user, authLoading, resumeId])

  const fetchResume = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`/api/resume-builder/${resumeId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setResume(response.data.resume)
      calculateScore(response.data.resume)
    } catch (error) {
      console.error('Failed to fetch resume:', error)
      toast.error('Failed to load resume')
      router.push('/resumes')
    } finally {
      setLoading(false)
    }
  }

  const calculateScore = async (resumeData) => {
    try {
      const response = await axios.post(
        `/api/resume-builder/${resumeId}/score`,
        {},
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }
      )
      setResumeScore(response.data.score)
    } catch (error) {
      console.error('Failed to calculate score:', error)
    }
  }

  const saveResume = useCallback(async () => {
    if (!resume) return

    try {
      setSaving(true)
      await axios.put(
        `/api/resume-builder/${resumeId}`,
        resume,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }
      )
      toast.success('Resume saved!')
      calculateScore(resume)
    } catch (error) {
      console.error('Failed to save resume:', error)
      toast.error('Failed to save resume')
    } finally {
      setSaving(false)
    }
  }, [resume, resumeId])

  const updateField = (path, value) => {
    setResume((prev) => {
      const updated = { ...prev }
      const keys = path.split('.')
      let obj = updated
      for (let i = 0; i < keys.length - 1; i++) {
        obj = obj[keys[i]]
      }
      obj[keys[keys.length - 1]] = value
      return updated
    })
  }

  const addArrayItem = (path, defaultValue) => {
    setResume((prev) => {
      const updated = { ...prev }
      const keys = path.split('.')
      let obj = updated
      for (let i = 0; i < keys.length; i++) {
        if (!obj[keys[i]]) obj[keys[i]] = []
        obj = obj[keys[i]]
      }
      obj.push(defaultValue)
      return updated
    })
  }

  const removeArrayItem = (path, index) => {
    setResume((prev) => {
      const updated = { ...prev }
      const keys = path.split('.')
      let obj = updated
      for (let i = 0; i < keys.length; i++) {
        obj = obj[keys[i]]
      }
      obj.splice(index, 1)
      return updated
    })
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navbar />
        <div className="pt-20 px-4 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="text-white mt-4">Loading resume...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar />

      <div className="pt-16 pb-8">
        {/* Header */}
        <div className="bg-slate-800 border-b border-slate-700 px-4 py-4 sticky top-16 z-40">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-white">{resume.title}</h1>
              <p className="text-slate-400 text-sm">Template: {resume.template}</p>
            </div>
            <div className="flex gap-3">
              {resumeScore && (
                <div className="bg-slate-700 px-4 py-2 rounded-lg">
                  <p className="text-slate-300 text-sm">Resume Score</p>
                  <p className="text-blue-400 font-bold">{resumeScore}/100</p>
                </div>
              )}
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
              >
                {showPreview ? <EyeOff size={16} /> : <Eye size={16} />}
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </button>
              <button
                onClick={saveResume}
                disabled={saving}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition disabled:opacity-50"
              >
                <Save size={16} />
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Section Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-slate-800 rounded-lg border border-slate-700 p-4 sticky top-28">
                <h2 className="text-white font-bold mb-4">Sections</h2>
                <div className="space-y-2">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full text-left px-4 py-2 rounded transition ${
                        activeSection === section.id
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <span className="mr-2">{section.icon}</span>
                      {section.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Form Content and Preview */}
            <div className={`${showPreview ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
              {activeSection === 'personalInfo' && (
                <PersonalInfoForm resume={resume} updateField={updateField} />
              )}
              {activeSection === 'professionalSummary' && (
                <ProfessionalSummaryForm resume={resume} updateField={updateField} />
              )}
              {activeSection === 'workExperience' && (
                <WorkExperienceForm
                  resume={resume}
                  updateField={updateField}
                  addArrayItem={addArrayItem}
                  removeArrayItem={removeArrayItem}
                />
              )}
              {activeSection === 'education' && (
                <EducationForm
                  resume={resume}
                  updateField={updateField}
                  addArrayItem={addArrayItem}
                  removeArrayItem={removeArrayItem}
                />
              )}
              {activeSection === 'skills' && (
                <SkillsForm
                  resume={resume}
                  updateField={updateField}
                  addArrayItem={addArrayItem}
                  removeArrayItem={removeArrayItem}
                />
              )}
              {activeSection === 'projects' && (
                <ProjectsForm
                  resume={resume}
                  updateField={updateField}
                  addArrayItem={addArrayItem}
                  removeArrayItem={removeArrayItem}
                />
              )}
              {activeSection === 'certifications' && (
                <CertificationsForm
                  resume={resume}
                  updateField={updateField}
                  addArrayItem={addArrayItem}
                  removeArrayItem={removeArrayItem}
                />
              )}
              {activeSection === 'languages' && (
                <LanguagesForm
                  resume={resume}
                  updateField={updateField}
                  addArrayItem={addArrayItem}
                  removeArrayItem={removeArrayItem}
                />
              )}
              {activeSection === 'achievements' && (
                <AchievementsForm
                  resume={resume}
                  updateField={updateField}
                  addArrayItem={addArrayItem}
                  removeArrayItem={removeArrayItem}
                />
              )}
            </div>

            {/* Modern Template Preview */}
            {showPreview && (
              <div className="lg:col-span-1">
                <div className="sticky top-28 bg-white rounded-lg shadow-2xl overflow-hidden max-h-[calc(100vh-120px)] overflow-y-auto border border-gray-300">
                  <ModernTemplate resume={resume} isDraft={resume.isDraft} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Form Components
function PersonalInfoForm({ resume, updateField }) {
  return (
    <div className="bg-slate-800 rounded-lg border border-slate-700 p-8 space-y-6">
      <h2 className="text-2xl font-bold text-white">Personal Information</h2>
      
      <FormField
        label="Full Name"
        value={resume.personalInfo?.fullName || ''}
        onChange={(e) => updateField('personalInfo.fullName', e.target.value)}
      />
      <FormField
        label="Email"
        type="email"
        value={resume.personalInfo?.email || ''}
        onChange={(e) => updateField('personalInfo.email', e.target.value)}
      />
      <FormField
        label="Phone"
        value={resume.personalInfo?.phone || ''}
        onChange={(e) => updateField('personalInfo.phone', e.target.value)}
      />
      <FormField
        label="Location"
        value={resume.personalInfo?.location || ''}
        onChange={(e) => updateField('personalInfo.location', e.target.value)}
      />
      <FormField
        label="Website"
        type="url"
        value={resume.personalInfo?.website || ''}
        onChange={(e) => updateField('personalInfo.website', e.target.value)}
      />
      <FormField
        label="LinkedIn Profile"
        value={resume.personalInfo?.linkedIn || ''}
        onChange={(e) => updateField('personalInfo.linkedIn', e.target.value)}
      />
    </div>
  )
}

function ProfessionalSummaryForm({ resume, updateField }) {
  return (
    <div className="bg-slate-800 rounded-lg border border-slate-700 p-8 space-y-6">
      <h2 className="text-2xl font-bold text-white">Professional Summary</h2>
      <textarea
        value={resume.professionalSummary || ''}
        onChange={(e) => updateField('professionalSummary', e.target.value)}
        placeholder="Write a brief professional summary about yourself..."
        rows={6}
        className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-500"
      />
    </div>
  )
}

function WorkExperienceForm({ resume, updateField, addArrayItem, removeArrayItem }) {
  return (
    <div className="space-y-6">
      {(resume.workExperience || []).map((job, index) => (
        <div key={index} className="bg-slate-800 rounded-lg border border-slate-700 p-8 space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-white">Experience {index + 1}</h3>
            <button
              onClick={() => removeArrayItem('workExperience', index)}
              className="text-red-500 hover:text-red-400"
            >
              <Trash2 size={20} />
            </button>
          </div>
          
          <FormField
            label="Job Title"
            value={job.jobTitle || ''}
            onChange={(e) => updateField(`workExperience.${index}.jobTitle`, e.target.value)}
          />
          <FormField
            label="Company Name"
            value={job.companyName || ''}
            onChange={(e) => updateField(`workExperience.${index}.companyName`, e.target.value)}
          />
          <FormField
            label="Location"
            value={job.location || ''}
            onChange={(e) => updateField(`workExperience.${index}.location`, e.target.value)}
          />
          <div className="grid grid-cols-2 gap-4">
            <FormField
              label="Start Date"
              value={job.startDate || ''}
              onChange={(e) => updateField(`workExperience.${index}.startDate`, e.target.value)}
              placeholder="MM/YYYY"
            />
            <FormField
              label="End Date"
              value={job.endDate || ''}
              onChange={(e) => updateField(`workExperience.${index}.endDate`, e.target.value)}
              placeholder="MM/YYYY or 'Present'"
            />
          </div>
          <div>
            <label className="block text-white font-medium mb-2">Description</label>
            <textarea
              value={job.description || ''}
              onChange={(e) => updateField(`workExperience.${index}.description`, e.target.value)}
              placeholder="Describe your responsibilities and achievements..."
              rows={4}
              className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      ))}

      <button
        onClick={() =>
          addArrayItem('workExperience', {
            jobTitle: '',
            companyName: '',
            location: '',
            startDate: '',
            endDate: '',
            description: '',
          })
        }
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition"
      >
        <Plus size={16} />
        Add Experience
      </button>
    </div>
  )
}

function EducationForm({ resume, updateField, addArrayItem, removeArrayItem }) {
  return (
    <div className="space-y-6">
      {(resume.education || []).map((edu, index) => (
        <div key={index} className="bg-slate-800 rounded-lg border border-slate-700 p-8 space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-white">Education {index + 1}</h3>
            <button
              onClick={() => removeArrayItem('education', index)}
              className="text-red-500 hover:text-red-400"
            >
              <Trash2 size={20} />
            </button>
          </div>
          
          <FormField
            label="School Name"
            value={edu.schoolName || ''}
            onChange={(e) => updateField(`education.${index}.schoolName`, e.target.value)}
          />
          <FormField
            label="Degree"
            value={edu.degree || ''}
            onChange={(e) => updateField(`education.${index}.degree`, e.target.value)}
            placeholder="e.g., Bachelor of Science"
          />
          <FormField
            label="Field of Study"
            value={edu.fieldOfStudy || ''}
            onChange={(e) => updateField(`education.${index}.fieldOfStudy`, e.target.value)}
          />
          <FormField
            label="Graduation Date"
            value={edu.graduationDate || ''}
            onChange={(e) => updateField(`education.${index}.graduationDate`, e.target.value)}
            placeholder="MM/YYYY"
          />
          <textarea
            value={edu.description || ''}
            onChange={(e) => updateField(`education.${index}.description`, e.target.value)}
            placeholder="Additional details about your education..."
            rows={3}
            className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-500"
          />
        </div>
      ))}

      <button
        onClick={() =>
          addArrayItem('education', {
            schoolName: '',
            degree: '',
            fieldOfStudy: '',
            graduationDate: '',
            description: '',
          })
        }
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition"
      >
        <Plus size={16} />
        Add Education
      </button>
    </div>
  )
}

function SkillsForm({ resume, updateField, addArrayItem, removeArrayItem }) {
  const proficiencyLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert']

  return (
    <div className="space-y-6">
      {(resume.skills || []).map((skill, index) => (
        <div key={index} className="bg-slate-800 rounded-lg border border-slate-700 p-6 flex gap-4 items-end">
          <div className="flex-1">
            <FormField
              label="Skill Name"
              value={skill.skillName || ''}
              onChange={(e) => updateField(`skills.${index}.skillName`, e.target.value)}
              placeholder="e.g., React, Python"
            />
          </div>
          <div className="w-40">
            <label className="block text-white font-medium mb-2 text-sm">Proficiency</label>
            <select
              value={skill.proficiencyLevel || 'Intermediate'}
              onChange={(e) => updateField(`skills.${index}.proficiencyLevel`, e.target.value)}
              className="w-full bg-slate-700 border border-slate-600 text-white px-3 py-2 rounded focus:outline-none focus:border-blue-500 text-sm"
            >
              {proficiencyLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={() => removeArrayItem('skills', index)}
            className="text-red-500 hover:text-red-400 p-2"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}

      <button
        onClick={() =>
          addArrayItem('skills', {
            skillName: '',
            proficiencyLevel: 'Intermediate',
          })
        }
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition"
      >
        <Plus size={16} />
        Add Skill
      </button>
    </div>
  )
}

function ProjectsForm({ resume, updateField, addArrayItem, removeArrayItem }) {
  return (
    <div className="space-y-6">
      {(resume.projects || []).map((project, index) => (
        <div key={index} className="bg-slate-800 rounded-lg border border-slate-700 p-8 space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-white">Project {index + 1}</h3>
            <button
              onClick={() => removeArrayItem('projects', index)}
              className="text-red-500 hover:text-red-400"
            >
              <Trash2 size={20} />
            </button>
          </div>
          
          <FormField
            label="Project Name"
            value={project.projectName || ''}
            onChange={(e) => updateField(`projects.${index}.projectName`, e.target.value)}
          />
          <FormField
            label="Project Link"
            type="url"
            value={project.projectLink || ''}
            onChange={(e) => updateField(`projects.${index}.projectLink`, e.target.value)}
          />
          <textarea
            value={project.description || ''}
            onChange={(e) => updateField(`projects.${index}.description`, e.target.value)}
            placeholder="Describe your project and its impact..."
            rows={4}
            className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-500"
          />
        </div>
      ))}

      <button
        onClick={() =>
          addArrayItem('projects', {
            projectName: '',
            projectLink: '',
            description: '',
          })
        }
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition"
      >
        <Plus size={16} />
        Add Project
      </button>
    </div>
  )
}

function CertificationsForm({ resume, updateField, addArrayItem, removeArrayItem }) {
  return (
    <div className="space-y-6">
      {(resume.certifications || []).map((cert, index) => (
        <div key={index} className="bg-slate-800 rounded-lg border border-slate-700 p-8 space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-white">Certification {index + 1}</h3>
            <button
              onClick={() => removeArrayItem('certifications', index)}
              className="text-red-500 hover:text-red-400"
            >
              <Trash2 size={20} />
            </button>
          </div>
          
          <FormField
            label="Certification Name"
            value={cert.certificationName || ''}
            onChange={(e) => updateField(`certifications.${index}.certificationName`, e.target.value)}
          />
          <FormField
            label="Issuing Organization"
            value={cert.issuingOrganization || ''}
            onChange={(e) => updateField(`certifications.${index}.issuingOrganization`, e.target.value)}
          />
          <FormField
            label="Issue Date"
            value={cert.issueDate || ''}
            onChange={(e) => updateField(`certifications.${index}.issueDate`, e.target.value)}
            placeholder="MM/YYYY"
          />
        </div>
      ))}

      <button
        onClick={() =>
          addArrayItem('certifications', {
            certificationName: '',
            issuingOrganization: '',
            issueDate: '',
          })
        }
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition"
      >
        <Plus size={16} />
        Add Certification
      </button>
    </div>
  )
}

function LanguagesForm({ resume, updateField, addArrayItem, removeArrayItem }) {
  const proficiencyLevels = ['Elementary', 'Intermediate', 'Advanced', 'Fluent', 'Native']

  return (
    <div className="space-y-6">
      {(resume.languages || []).map((lang, index) => (
        <div key={index} className="bg-slate-800 rounded-lg border border-slate-700 p-6 flex gap-4 items-end">
          <div className="flex-1">
            <FormField
              label="Language"
              value={lang.languageName || ''}
              onChange={(e) => updateField(`languages.${index}.languageName`, e.target.value)}
            />
          </div>
          <div className="w-40">
            <label className="block text-white font-medium mb-2 text-sm">Proficiency</label>
            <select
              value={lang.proficiencyLevel || 'Intermediate'}
              onChange={(e) => updateField(`languages.${index}.proficiencyLevel`, e.target.value)}
              className="w-full bg-slate-700 border border-slate-600 text-white px-3 py-2 rounded focus:outline-none focus:border-blue-500 text-sm"
            >
              {proficiencyLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={() => removeArrayItem('languages', index)}
            className="text-red-500 hover:text-red-400 p-2"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}

      <button
        onClick={() =>
          addArrayItem('languages', {
            languageName: '',
            proficiencyLevel: 'Intermediate',
          })
        }
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition"
      >
        <Plus size={16} />
        Add Language
      </button>
    </div>
  )
}

function AchievementsForm({ resume, updateField, addArrayItem, removeArrayItem }) {
  return (
    <div className="space-y-6">
      {(resume.achievements || []).map((achievement, index) => (
        <div key={index} className="bg-slate-800 rounded-lg border border-slate-700 p-6 flex gap-4 items-start">
          <textarea
            value={achievement.achievementTitle || ''}
            onChange={(e) => updateField(`achievements.${index}.achievementTitle`, e.target.value)}
            placeholder="Describe your achievement..."
            rows={3}
            className="flex-1 bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={() => removeArrayItem('achievements', index)}
            className="text-red-500 hover:text-red-400 p-2 flex-shrink-0 mt-1"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}

      <button
        onClick={() =>
          addArrayItem('achievements', {
            achievementTitle: '',
          })
        }
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition"
      >
        <Plus size={16} />
        Add Achievement
      </button>
    </div>
  )
}

function FormField({ label, type = 'text', value, onChange, placeholder = '' }) {
  return (
    <div>
      <label className="block text-white font-medium mb-2">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded focus:outline-none focus:border-blue-500"
      />
    </div>
  )
}
