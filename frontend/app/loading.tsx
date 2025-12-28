import React from 'react'

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="text-center">
        {/* Optimized spinner */}
        <div className="relative w-16 h-16 mx-auto mb-4">
          <div className="absolute inset-0 border-4 border-blue-200 dark:border-blue-800 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-transparent border-t-blue-500 rounded-full animate-spin"></div>
        </div>
        
        {/* Loading text with skeleton effect */}
        <div className="space-y-2">
          <div className="h-4 w-32 mx-auto loading-skeleton rounded"></div>
          <div className="h-3 w-24 mx-auto loading-skeleton rounded"></div>
        </div>
      </div>
    </div>
  )
}