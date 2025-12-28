'use client'

import React from 'react'

interface AnimatedLogoProps {
  size?: number
  className?: string
}

export default function AnimatedResumeAILogo({ size = 80, className = '' }: AnimatedLogoProps) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div 
        className="relative animate-pulse"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="animatedGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6">
                <animate attributeName="stop-color" 
                  values="#3b82f6;#8b5cf6;#06b6d4;#3b82f6" 
                  dur="3s" 
                  repeatCount="indefinite" />
              </stop>
              <stop offset="50%" stopColor="#8b5cf6">
                <animate attributeName="stop-color" 
                  values="#8b5cf6;#06b6d4;#3b82f6;#8b5cf6" 
                  dur="3s" 
                  repeatCount="indefinite" />
              </stop>
              <stop offset="100%" stopColor="#06b6d4">
                <animate attributeName="stop-color" 
                  values="#06b6d4;#3b82f6;#8b5cf6;#06b6d4" 
                  dur="3s" 
                  repeatCount="indefinite" />
              </stop>
            </linearGradient>
            
            <filter id="pulse">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Animated Background */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="url(#animatedGradient)"
            opacity="0.2"
          >
            <animate attributeName="r" values="40;50;40" dur="2s" repeatCount="indefinite" />
          </circle>

          {/* Main Document */}
          <rect
            x="25"
            y="15"
            width="35"
            height="50"
            rx="3"
            fill="url(#animatedGradient)"
            filter="url(#pulse)"
          >
            <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite" />
          </rect>

          {/* Animated Lines */}
          <g fill="white">
            <rect x="30" y="22" width="20" height="2" rx="1" opacity="0.9">
              <animate attributeName="width" values="15;25;15" dur="2s" repeatCount="indefinite" />
            </rect>
            <rect x="30" y="27" width="25" height="2" rx="1" opacity="0.7">
              <animate attributeName="width" values="20;30;20" dur="2.5s" repeatCount="indefinite" />
            </rect>
            <rect x="30" y="32" width="15" height="2" rx="1" opacity="0.7">
              <animate attributeName="width" values="10;20;10" dur="1.8s" repeatCount="indefinite" />
            </rect>
            <rect x="30" y="37" width="22" height="2" rx="1" opacity="0.7">
              <animate attributeName="width" values="18;26;18" dur="2.2s" repeatCount="indefinite" />
            </rect>
          </g>

          {/* AI Brain with Pulse */}
          <circle
            cx="75"
            cy="35"
            r="12"
            fill="url(#animatedGradient)"
            filter="url(#pulse)"
          >
            <animate attributeName="r" values="10;14;10" dur="1s" repeatCount="indefinite" />
          </circle>

          {/* Neural Network Animation */}
          <g stroke="#f59e0b" strokeWidth="2" fill="#f59e0b">
            <circle cx="75" cy="35" r="3">
              <animate attributeName="opacity" values="0.5;1;0.5" dur="1s" repeatCount="indefinite" />
            </circle>
            <circle cx="70" cy="30" r="2">
              <animate attributeName="opacity" values="0.3;0.8;0.3" dur="1.2s" repeatCount="indefinite" />
            </circle>
            <circle cx="80" cy="30" r="2">
              <animate attributeName="opacity" values="0.3;0.8;0.3" dur="1.4s" repeatCount="indefinite" />
            </circle>
            <circle cx="70" cy="40" r="2">
              <animate attributeName="opacity" values="0.3;0.8;0.3" dur="1.6s" repeatCount="indefinite" />
            </circle>
            <circle cx="80" cy="40" r="2">
              <animate attributeName="opacity" values="0.3;0.8;0.3" dur="1.8s" repeatCount="indefinite" />
            </circle>
          </g>

          {/* Rotating Sparkles */}
          <g fill="#f59e0b" opacity="0.8">
            <polygon points="85,20 87,25 92,25 88,28 90,33 85,30 80,33 82,28 78,25 83,25">
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="0 85 26;360 85 26"
                dur="4s"
                repeatCount="indefinite"
              />
            </polygon>
            <polygon points="20,75 21,78 24,78 22,80 23,83 20,81 17,83 18,80 16,78 19,78">
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="360 20 78;0 20 78"
                dur="3s"
                repeatCount="indefinite"
              />
            </polygon>
          </g>
        </svg>
      </div>
      
      <div className="mt-4 text-center">
        <div className="text-2xl font-black">
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent animate-pulse">
            Resume
          </span>
          <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent animate-pulse">
            AI
          </span>
        </div>
        <div className="text-xs text-gray-500 font-medium tracking-wide mt-1">
          AI-Powered Resume Builder
        </div>
      </div>
    </div>
  )
}