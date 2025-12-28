'use client'

import React from 'react'
import ResumeAILogo from './ResumeAILogo'

interface WelcomeMessageProps {
  name?: string
  className?: string
}

export default function WelcomeMessage({ name = 'Chitranjan', className = '' }: WelcomeMessageProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-10 right-0 w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/3 w-28 h-28 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center py-8">
        {/* ResumeAI Logo */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-2xl animate-pulse"></div>
            <ResumeAILogo size="lg" variant="gradient" />
          </div>
        </div>

        {/* Welcome Text */}
        <div className="mb-4">
          <span className="text-2xl md:text-4xl font-light text-gray-300 tracking-wide animate-fade-in">
            Welcome back,
          </span>
        </div>

        {/* Name with Gradient and Animation */}
        <div className="relative inline-block mb-6">
          <h1 className="text-5xl md:text-8xl font-black tracking-tight relative">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 via-blue-500 via-cyan-500 to-green-500 bg-clip-text text-transparent animate-gradient bg-[length:400%_400%]">
              {name}
            </span>
          </h1>
          
          {/* Sparkle Effects */}
          <div className="absolute -top-4 -right-4 text-yellow-400 text-3xl animate-sparkle">✨</div>
          <div className="absolute top-1/2 -left-6 text-pink-400 text-2xl animate-bounce animation-delay-2000">🌟</div>
          <div className="absolute -bottom-4 right-1/4 text-cyan-400 text-xl animate-float-up animation-delay-4000">💫</div>
        </div>

        {/* Subtitle */}
        <div className="text-lg md:text-xl text-gray-400 font-medium tracking-wide animate-fade-in">
          Ready to create something amazing? 🚀
        </div>

        {/* Decorative Line */}
        <div className="mt-6 flex justify-center">
          <div className="w-40 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}

// CSS for gradient animation (add to globals.css)
export const welcomeStyles = `
@keyframes gradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.animate-gradient {
  animation: gradient 3s ease infinite;
}
`