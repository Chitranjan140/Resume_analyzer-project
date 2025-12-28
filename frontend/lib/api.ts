import axios from 'axios'
import { auth } from './firebase'

export const api = axios.create({
  baseURL: (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000') + '/api',
  timeout: 10000,
})

// Add request interceptor to include auth token
api.interceptors.request.use(
  async (config) => {
    try {
      if (auth && auth.currentUser) {
        const token = await auth.currentUser.getIdToken()
        config.headers.Authorization = `Bearer ${token}`
      } else {
        const userEmail = localStorage.getItem('userEmail')
        const userName = localStorage.getItem('userName')
        const rememberUser = localStorage.getItem('rememberUser')
        
        if (rememberUser === 'true' && userEmail) {
          config.headers['x-user-email'] = userEmail
          config.headers['x-user-name'] = userName || 'User'
          config.headers['x-mock-auth'] = 'true'
        }
      }
    } catch (error) {
      console.warn('Failed to get auth token:', error)
    }
    return config
  },
  (error) => Promise.reject(error)
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      setTimeout(() => {
        window.location.href = '/auth/login'
      }, 100)
    }
    return Promise.reject(error)
  }
)

export const resumeAPI = {
  upload: (formData: FormData) => api.post('/resume/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 20000
  }),
  list: () => api.get('/resume/list'),
  analyze: (resumeId: string) => api.post(`/resume/analyze/${resumeId}`, {}, { timeout: 30000 }),
  getAnalysis: (resumeId: string) => api.get(`/resume/analysis/${resumeId}`),
  delete: (resumeId: string) => api.delete(`/resume/${resumeId}`),
  matchJob: (resumeId: string, data: { jobDescription: string; jobTitle?: string; company?: string }) => 
    api.post(`/resume/match/${resumeId}`, data, { timeout: 20000 }),
}

export const userAPI = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data: any) => api.put('/user/profile', data),
  getDashboard: () => api.get('/user/dashboard'),
  getTopSkills: () => api.get('/user/skills'),
}