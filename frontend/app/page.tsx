'use client'

import { ArrowRight, CheckCircle, Zap, BarChart3, Briefcase } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import ResumeAILogo from '@/components/ResumeAILogo'

export default function HomePage() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-6">
            <span className="px-4 py-2 rounded-full bg-blue-600/20 text-blue-300 text-sm font-medium">
              🚀 AI-Powered Resume Analysis
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            <div className="flex items-center justify-center mb-4">
              <ResumeAILogo size="xl" variant="gradient" />
            </div>
            Get Your Dream Job
            <span className="block text-blue-400">with AI-Optimized Resume</span>
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Analyze your resume with advanced AI, get actionable insights, and land more interviews.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href={user ? "/dashboard" : "/auth/login"} 
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
            >
              Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link 
              href="/resume-maker" 
              className="inline-flex items-center justify-center px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors"
            >
              🚀 Resume Builder
            </Link>
            <Link 
              href="/templates" 
              className="inline-flex items-center justify-center px-8 py-4 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg transition-colors"
            >
              🎨 View Templates
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400">10K+</div>
            <div className="text-gray-300 mt-2">Resumes Analyzed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400">92%</div>
            <div className="text-gray-300 mt-2">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400">2 Min</div>
            <div className="text-gray-300 mt-2">Analysis Time</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Powerful Features</h2>
            <p className="text-lg text-gray-300">Everything you need to optimize your resume</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-lg bg-gray-800 border border-gray-700 hover:border-blue-500 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Instant Analysis</h3>
              <p className="text-gray-300">Get comprehensive AI-driven analysis of your resume in seconds</p>
            </div>

            <div className="p-6 rounded-lg bg-gray-800 border border-gray-700 hover:border-blue-500 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Detailed Insights</h3>
              <p className="text-gray-300">Understand your resume strengths and areas for improvement</p>
            </div>

            <div className="p-6 rounded-lg bg-gray-800 border border-gray-700 hover:border-blue-500 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Job Matching</h3>
              <p className="text-gray-300">Match your resume with job descriptions to optimize for specific roles</p>
            </div>

            <div className="p-6 rounded-lg bg-gray-800 border border-gray-700 hover:border-blue-500 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">ATS Optimization</h3>
              <p className="text-gray-300">Ensure your resume passes Applicant Tracking Systems</p>
            </div>

            <div className="p-6 rounded-lg bg-gray-800 border border-gray-700 hover:border-blue-500 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center mb-4">
                <ArrowRight className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Recommendations</h3>
              <p className="text-gray-300">Get actionable suggestions to enhance your resume immediately</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-lg text-gray-300">Simple steps to optimize your resume</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">1</div>
              <h3 className="text-xl font-semibold text-white mb-3">Upload Resume</h3>
              <p className="text-gray-300">Upload your resume in PDF or Word format</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">2</div>
              <h3 className="text-xl font-semibold text-white mb-3">AI Analysis</h3>
              <p className="text-gray-300">Our AI analyzes your resume comprehensively</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">3</div>
              <h3 className="text-xl font-semibold text-white mb-3">Get Insights</h3>
              <p className="text-gray-300">Receive detailed feedback and recommendations</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-blue-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Optimize Your Resume?</h2>
          <p className="text-lg text-gray-300 mb-8">Start your free analysis today and unlock your career potential</p>
          <Link 
            href={user ? "/dashboard" : "/auth/login"} 
            className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
          >
            Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-700">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 AI Resume Analyzer. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
