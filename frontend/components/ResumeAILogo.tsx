'use client'

import React from 'react'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'default' | 'white' | 'dark' | 'gradient'
  showText?: boolean
  className?: string
}

export default function ResumeAILogo({ 
  size = 'md', 
  variant = 'default', 
  showText = true,
  className = '' 
}: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12', 
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  }

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl', 
    xl: 'text-5xl'
  }

  const getLogoColors = () => {
    switch (variant) {
      case 'white':
        return {
          primary: '#ffffff',
          secondary: '#f3f4f6',
          accent: '#e5e7eb'
        }
      case 'dark':
        return {
          primary: '#1f2937',
          secondary: '#374151',
          accent: '#4b5563'
        }
      case 'gradient':
        return {
          primary: 'url(#logoGradient)',
          secondary: 'url(#logoGradient2)',
          accent: 'url(#logoAccent)'
        }
      default:
        return {
          primary: '#3b82f6',
          secondary: '#8b5cf6',
          accent: '#06b6d4'
        }
    }
  }

  const colors = getLogoColors()

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`relative ${sizeClasses[size]} flex-shrink-0`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-lg"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
            <linearGradient id="logoGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <linearGradient id="logoAccent" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Background Circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill={colors.primary}
            opacity="0.1"
            className="animate-pulse"
          />

          {/* Main Document Shape */}
          <rect
            x="25"
            y="15"
            width="35"
            height="50"
            rx="3"
            fill={colors.primary}
            className="drop-shadow-md"
          />

          {/* Document Lines */}
          <rect x="30" y="22" width="20" height="2" rx="1" fill="white" opacity="0.9" />
          <rect x="30" y="27" width="25" height="2" rx="1" fill="white" opacity="0.7" />
          <rect x="30" y="32" width="15" height="2" rx="1" fill="white" opacity="0.7" />
          <rect x="30" y="37" width="22" height="2" rx="1" fill="white" opacity="0.7" />
          <rect x="30" y="42" width="18" height="2" rx="1" fill="white" opacity="0.7" />

          {/* AI Brain/Circuit */}
          <circle
            cx="75"
            cy="35"
            r="12"
            fill={colors.secondary}
            className="drop-shadow-lg"
          />

          {/* AI Neural Network Lines */}
          <g stroke={colors.accent} strokeWidth="2" fill="none" opacity="0.8">
            <circle cx="75" cy="35" r="3" fill={colors.accent} />
            <circle cx="70" cy="30" r="2" fill={colors.accent} />
            <circle cx="80" cy="30" r="2" fill={colors.accent} />
            <circle cx="70" cy="40" r="2" fill={colors.accent} />
            <circle cx="80" cy="40" r="2" fill={colors.accent} />
            
            <line x1="75" y1="32" x2="70" y2="30" />
            <line x1="75" y1="32" x2="80" y2="30" />
            <line x1="75" y1="38" x2="70" y2="40" />
            <line x1="75" y1="38" x2="80" y2="40" />
          </g>

          {/* Sparkle Effects */}
          <g fill={colors.accent} opacity="0.6">
            <polygon points="85,20 87,25 92,25 88,28 90,33 85,30 80,33 82,28 78,25 83,25" className="animate-pulse" />
            <polygon points="20,75 21,78 24,78 22,80 23,83 20,81 17,83 18,80 16,78 19,78" className="animate-pulse animation-delay-2000" />
          </g>

          {/* Connecting Line */}
          <line
            x1="60"
            y1="40"
            x2="63"
            y2="37"
            stroke={colors.accent}
            strokeWidth="2"
            opacity="0.6"
            strokeDasharray="2,2"
            className="animate-pulse"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className={`font-black ${textSizeClasses[size]} leading-none`}>
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              Resume
            </span>
            <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              AI
            </span>
          </span>
          {size !== 'sm' && (
            <span className="text-xs text-gray-500 font-medium tracking-wide">
              AI-Powered Resume Builder
            </span>
          )}
        </div>
      )}
    </div>
  )
}