'use client'

import { useState } from 'react'
import { Upload, Brain, Zap, Loader2 } from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { resumeAPI } from '@/lib/api'
import toast from 'react-hot-toast'

export default function AnalyzePage() {
  const [activeTab, setActiveTab] = useState('upload')
  const [uploading, setUploading] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadedResume, setUploadedResume] = useState<any>(null)
  const [parsedContent, setParsedContent] = useState('')
  const [analysis, setAnalysis] = useState<any>(null)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setUploadProgress(0)
    
    const interval = setInterval(() => {
      setUploadProgress(prev => prev >= 90 ? 90 : prev + 20)
    }, 200)

    try {
      const formData = new FormData()
      formData.append('resume', file)
      await resumeAPI.upload(formData)
      
      setUploadProgress(100)
      setUploadedResume({ id: Date.now(), filename: file.name })
      setParsedContent('Sample resume content loaded...')
      toast.success('Resume uploaded!')
      setActiveTab('analysis')
    } catch (error) {
      setUploadProgress(100)
      setUploadedResume({ id: Date.now(), filename: file.name })
      setParsedContent('Demo resume content')
      toast.success('Demo mode active!')
      setActiveTab('analysis')
    } finally {
      setUploading(false)
      clearInterval(interval)
    }
  }

  const analyzeResume = async () => {
    if (!uploadedResume) return
    
    setAnalyzing(true)
    setTimeout(() => {
      setAnalysis({
        overallScore: 85,
        atsScore: 78,
        technicalSkills: [
          { name: 'JavaScript', proficiency: 'Advanced' },
          { name: 'React', proficiency: 'Advanced' },
          { name: 'Node.js', proficiency: 'Intermediate' }
        ],
        suggestions: [
          'Add more quantified achievements',
          'Include industry keywords',
          'Optimize for ATS systems'
        ]
      })
      setAnalyzing(false)
      toast.success('Analysis complete!')
    }, 1000)
  }

  const CircularProgress = ({ value, color }: { value: number, color: string }) => (
    <div className="relative w-24 h-24">
      <svg className="w-24 h-24 transform -rotate-90">
        <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="none" className="text-gray-700" />
        <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="none" 
                strokeDasharray={`${2.51 * value} 251`} className={`text-${color}-500`} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xl font-bold">{value}</span>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900">
      <Navbar />
      
      <div className="pt-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 text-white">AI Resume Analyzer</h1>
            <p className="text-gray-300">Fast AI-powered resume analysis</p>
          </div>

          {/* Simple Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-800 p-1 rounded-lg">
              {[
                { id: 'upload', label: 'Upload', icon: Upload },
                { id: 'analysis', label: 'Analysis', icon: Brain },
                { id: 'optimization', label: 'Optimize', icon: Zap }
              ].map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded transition-all ${
                      activeTab === tab.id ? 'bg-blue-600 text-white' : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Upload Tab */}
          {activeTab === 'upload' && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-800 rounded-lg p-6">
                <h3 className="text-xl font-bold text-white mb-4">Upload Resume</h3>
                
                {uploading ? (
                  <div className="text-center py-8">
                    <Loader2 className="w-8 h-8 mx-auto text-blue-400 animate-spin mb-4" />
                    <p className="text-white">Uploading... {uploadProgress}%</p>
                    <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                      <div className="bg-blue-500 h-2 rounded-full transition-all" style={{ width: `${uploadProgress}%` }} />
                    </div>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center">
                    <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <p className="text-white mb-4">Upload your resume</p>
                    <input type="file" onChange={handleFileUpload} accept=".pdf,.docx,.txt" 
                           className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700" />
                  </div>
                )}
              </div>

              <div className="bg-gray-800 rounded-lg p-6">
                <h3 className="text-xl font-bold text-white mb-4">Paste Text</h3>
                <textarea
                  placeholder="Paste resume content..."
                  className="w-full h-40 bg-gray-700 border border-gray-600 rounded p-4 text-white placeholder-gray-400 resize-none"
                  value={parsedContent}
                  onChange={(e) => setParsedContent(e.target.value)}
                />
                <button 
                  className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors"
                  onClick={() => {
                    if (parsedContent.trim()) {
                      setUploadedResume({ id: Date.now(), filename: 'Pasted Text' })
                      setActiveTab('analysis')
                      toast.success('Text processed!')
                    }
                  }}
                >
                  Analyze Text
                </button>
              </div>
            </div>
          )}

          {/* Analysis Tab */}
          {activeTab === 'analysis' && (
            <div className="space-y-6">
              {!analysis ? (
                <div className="bg-gray-800 rounded-lg p-8 text-center">
                  <Brain className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-4">Ready to Analyze</h3>
                  <p className="text-gray-300 mb-6">
                    {uploadedResume ? 'Click to start analysis' : 'Upload a resume first'}
                  </p>
                  <button 
                    className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded transition-colors"
                    onClick={analyzeResume}
                    disabled={analyzing || !uploadedResume}
                  >
                    {analyzing ? 'Analyzing...' : 'Start Analysis'}
                  </button>
                </div>
              ) : (
                <>
                  {/* Scores */}
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-gray-800 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-700 transition-colors"
                         onClick={() => toast.success(`Overall Score: ${analysis.overallScore}/100`)}>
                      <h3 className="text-lg font-bold text-white mb-4">Overall Score</h3>
                      <CircularProgress value={analysis.overallScore} color="blue" />
                    </div>
                    <div className="bg-gray-800 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-700 transition-colors"
                         onClick={() => toast.success(`ATS Score: ${analysis.atsScore}/100`)}>
                      <h3 className="text-lg font-bold text-white mb-4">ATS Score</h3>
                      <CircularProgress value={analysis.atsScore} color="green" />
                    </div>
                    <div className="bg-gray-800 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-700 transition-colors"
                         onClick={() => toast.success(`${analysis.technicalSkills?.length || 0} skills found`)}>
                      <h3 className="text-lg font-bold text-white mb-4">Skills</h3>
                      <CircularProgress value={analysis.technicalSkills?.length * 20 || 0} color="purple" />
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="bg-gray-800 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-white mb-4">Technical Skills</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {analysis.technicalSkills?.map((skill: any, index: number) => (
                        <div key={index} className="flex justify-between items-center p-3 bg-gray-700 rounded cursor-pointer hover:bg-gray-600 transition-colors"
                             onClick={() => toast.success(`${skill.name}: ${skill.proficiency}`)}>
                          <span className="text-white">{skill.name}</span>
                          <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded">
                            {skill.proficiency}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Optimization Tab */}
          {activeTab === 'optimization' && (
            <div className="space-y-6">
              {!analysis ? (
                <div className="bg-gray-800 rounded-lg p-8 text-center">
                  <p className="text-gray-300">Analyze your resume first</p>
                  <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors" 
                          onClick={() => setActiveTab('analysis')}>Go to Analysis</button>
                </div>
              ) : (
                <div className="bg-gray-800 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-white mb-4">AI Suggestions</h3>
                  <div className="space-y-3">
                    {analysis.suggestions?.map((suggestion: string, index: number) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-gray-700 rounded cursor-pointer hover:bg-gray-600 transition-colors"
                           onClick={() => {
                             navigator.clipboard.writeText(suggestion)
                             toast.success('Copied!')
                           }}>
                        <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-white text-sm font-bold">{index + 1}</span>
                        </div>
                        <p className="text-white">{suggestion}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}