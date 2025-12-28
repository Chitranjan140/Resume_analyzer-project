import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import { auth, firebaseInitialized } from './firebase'
import toast from 'react-hot-toast'

interface ApiResponse<T = any> {
  data?: T
  error?: string
  message?: string
  code?: string
}

class ApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    this.client.interceptors.request.use(
      async (config) => {
        try {
          if (auth && firebaseInitialized.value && auth.currentUser) {
            const token = await auth.currentUser.getIdToken(true)
            config.headers.Authorization = `Bearer ${token}`
          } else {
            config.headers['x-mock-auth'] = 'true'
            config.headers['x-user-email'] = localStorage.getItem('userEmail') || 'dev@example.com'
            config.headers['x-user-name'] = localStorage.getItem('userName') || 'Development User'
          }
        } catch (error) {
          config.headers['x-mock-auth'] = 'true'
          config.headers['x-user-email'] = localStorage.getItem('userEmail') || 'dev@example.com'
          config.headers['x-user-name'] = localStorage.getItem('userName') || 'Development User'
        }
        return config
      },
      (error) => Promise.reject(error)
    )

    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true
          try {
            if (auth && auth.currentUser) {
              const token = await auth.currentUser.getIdToken(true)
              originalRequest.headers.Authorization = `Bearer ${token}`
              return this.client(originalRequest)
            }
          } catch (refreshError) {
            if (typeof window !== 'undefined') {
              localStorage.removeItem('userEmail')
              localStorage.removeItem('userName')
              localStorage.removeItem('rememberUser')
              window.location.href = '/auth/login'
            }
          }
        }

        return Promise.reject(error)
      }
    )
  }

  private async request<T>(config: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response: AxiosResponse<T> = await this.client(config)
      return { data: response.data }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error || 
                          error.message || 
                          'An unexpected error occurred'
      
      const errorCode = error.response?.data?.code || 
                       error.response?.status?.toString() || 
                       'UNKNOWN_ERROR'

      if (error.response?.status === 429) {
        toast.error('Too many requests. Please wait a moment and try again.')
      } else if (error.response?.status === 401) {
        toast.error('Authentication failed. Please sign in again.')
      } else if (error.response?.status === 403) {
        toast.error('Access denied. You may need to upgrade your subscription.')
      } else if (error.response?.status >= 500) {
        toast.error('Server error. Please try again later.')
      } else {
        toast.error(errorMessage)
      }

      return { error: errorMessage, code: errorCode }
    }
  }

  // Auth endpoints
  async verifyToken(): Promise<ApiResponse> {
    return this.request({ method: 'POST', url: '/api/auth/verify' })
  }

  async getCurrentUser(): Promise<ApiResponse> {
    return this.request({ method: 'GET', url: '/api/auth/me' })
  }

  // Resume endpoints
  async uploadResume(formData: FormData): Promise<ApiResponse> {
    return this.request({
      method: 'POST',
      url: '/api/resume/upload',
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 60000 // 1 minute for file uploads
    })
  }

  async analyzeResume(resumeId: string): Promise<ApiResponse> {
    return this.request({
      method: 'POST',
      url: `/api/resume/analyze/${resumeId}`,
      timeout: 120000 // 2 minutes for AI analysis
    })
  }

  async getAnalysis(resumeId: string): Promise<ApiResponse> {
    return this.request({ method: 'GET', url: `/api/resume/analysis/${resumeId}` })
  }

  async getResumes(): Promise<ApiResponse> {
    return this.request({ method: 'GET', url: '/api/resume/list' })
  }

  async deleteResume(resumeId: string): Promise<ApiResponse> {
    return this.request({ method: 'DELETE', url: `/api/resume/${resumeId}` })
  }

  // Job matching endpoints
  async matchJob(resumeId: string, jobDescription: string): Promise<ApiResponse> {
    return this.request({
      method: 'POST',
      url: `/api/resume/match/${resumeId}`,
      data: { jobDescription },
      timeout: 120000 // 2 minutes for AI matching
    })
  }

  async getJobMatches(resumeId: string): Promise<ApiResponse> {
    return this.request({ method: 'GET', url: `/api/resume/${resumeId}/matches` })
  }

  // User endpoints
  async getUserProfile(): Promise<ApiResponse> {
    return this.request({ method: 'GET', url: '/api/user/profile' })
  }

  async updateUserProfile(data: any): Promise<ApiResponse> {
    return this.request({
      method: 'PUT',
      url: '/api/user/profile',
      data
    })
  }

  async getDashboardData(): Promise<ApiResponse> {
    return this.request({ method: 'GET', url: '/api/user/dashboard' })
  }

  async getUsageStats(): Promise<ApiResponse> {
    return this.request({ method: 'GET', url: '/api/user/usage' })
  }

  // Resume builder endpoints
  async createResumeBuilder(data: any): Promise<ApiResponse> {
    return this.request({
      method: 'POST',
      url: '/api/resume-builder',
      data
    })
  }

  async updateResumeBuilder(id: string, data: any): Promise<ApiResponse> {
    return this.request({
      method: 'PUT',
      url: `/api/resume-builder/${id}`,
      data
    })
  }

  async getResumeBuilder(id: string): Promise<ApiResponse> {
    return this.request({ method: 'GET', url: `/api/resume-builder/${id}` })
  }

  async getResumeBuilders(): Promise<ApiResponse> {
    return this.request({ method: 'GET', url: '/api/resume-builder' })
  }

  async deleteResumeBuilder(id: string): Promise<ApiResponse> {
    return this.request({ method: 'DELETE', url: `/api/resume-builder/${id}` })
  }

  async exportResume(id: string, format: 'pdf' | 'docx'): Promise<ApiResponse> {
    return this.request({
      method: 'POST',
      url: `/api/resume-builder/${id}/export`,
      data: { format },
      responseType: 'blob'
    })
  }

  // AI endpoints
  async generateResumeContent(data: any): Promise<ApiResponse> {
    return this.request({
      method: 'POST',
      url: '/api/ai/generate-content',
      data,
      timeout: 60000
    })
  }

  async improveSections(data: any): Promise<ApiResponse> {
    return this.request({
      method: 'POST',
      url: '/api/ai/improve-sections',
      data,
      timeout: 60000
    })
  }

  // Health check
  async healthCheck(): Promise<ApiResponse> {
    return this.request({ method: 'GET', url: '/health' })
  }

  async apiStatus(): Promise<ApiResponse> {
    return this.request({ method: 'GET', url: '/api/status' })
  }
}

// Create singleton instance
const apiClient = new ApiClient()

export default apiClient
export type { ApiResponse }