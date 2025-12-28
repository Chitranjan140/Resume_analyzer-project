'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface PerformanceMetrics {
  fcp: number
  lcp: number
  cls: number
  fid: number
}

export function PerformanceDashboard() {
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        const newMetrics: Partial<PerformanceMetrics> = {}

        entries.forEach((entry) => {
          if (entry.entryType === 'paint' && entry.name === 'first-contentful-paint') {
            newMetrics.fcp = entry.startTime
          }
          if (entry.entryType === 'largest-contentful-paint') {
            newMetrics.lcp = entry.startTime
          }
          if (entry.entryType === 'layout-shift' && !entry.hadRecentInput) {
            newMetrics.cls = (newMetrics.cls || 0) + entry.value
          }
        })

        setMetrics(prev => ({ ...prev, ...newMetrics } as PerformanceMetrics))
      })

      observer.observe({ entryTypes: ['paint', 'largest-contentful-paint', 'layout-shift'] })

      // Toggle visibility with keyboard shortcut
      const handleKeyPress = (e: KeyboardEvent) => {
        if (e.ctrlKey && e.shiftKey && e.key === 'P') {
          setIsVisible(!isVisible)
        }
      }

      window.addEventListener('keydown', handleKeyPress)

      return () => {
        observer.disconnect()
        window.removeEventListener('keydown', handleKeyPress)
      }
    }
  }, [isVisible])

  if (!isVisible || !metrics) return null

  const getScoreColor = (value: number, thresholds: [number, number]) => {
    if (value <= thresholds[0]) return 'text-green-500'
    if (value <= thresholds[1]) return 'text-yellow-500'
    return 'text-red-500'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 right-4 bg-black/80 text-white p-4 rounded-lg text-sm font-mono z-50"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold">Performance Metrics</h3>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-white"
        >
          ×
        </button>
      </div>
      <div className="space-y-1">
        <div className={`flex justify-between ${getScoreColor(metrics.fcp, [1800, 3000])}`}>
          <span>FCP:</span>
          <span>{Math.round(metrics.fcp)}ms</span>
        </div>
        <div className={`flex justify-between ${getScoreColor(metrics.lcp, [2500, 4000])}`}>
          <span>LCP:</span>
          <span>{Math.round(metrics.lcp)}ms</span>
        </div>
        <div className={`flex justify-between ${getScoreColor(metrics.cls * 1000, [100, 250])}`}>
          <span>CLS:</span>
          <span>{metrics.cls.toFixed(3)}</span>
        </div>
      </div>
      <div className="text-xs text-gray-400 mt-2">
        Press Ctrl+Shift+P to toggle
      </div>
    </motion.div>
  )
}