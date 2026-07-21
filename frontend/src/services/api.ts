import axios from 'axios'
import type { User, ChatRequest, ChatResponse, Conversation, Message, LearningPath, LearningProfile, DashboardResponse } from '../types'

const api = axios.create({ baseURL: '/api' })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export const authAPI = {
  login: (email: string, password: string) => api.post<{ access_token: string; user: User }>('/auth/login', { email, password }),
  register: (data: { username: string; email: string; password: string; role?: string; grade_level?: string }) =>
    api.post<{ access_token: string; user: User }>('/auth/register', data),
  getMe: () => api.get<User>('/auth/me'),
}

export const chatAPI = {
  send: (data: ChatRequest) => api.post<ChatResponse>('/chat/send', data),
  getConversations: () => api.get<Conversation[]>('/chat/conversations'),
  getMessages: (id: string) => api.get<Message[]>(`/chat/conversations/${id}/messages`),
  deleteConversation: (id: string) => api.delete(`/chat/conversations/${id}`),
}

export const learningAPI = {
  getPaths: (subject?: string) => api.get<LearningPath[]>('/learning/paths', { params: { subject } }),
  createPath: (data: { subject: string; title: string; description?: string; steps?: any[] }) =>
    api.post<LearningPath>('/learning/paths', data),
  getPath: (id: string) => api.get<LearningPath>(`/learning/paths/${id}`),
  getProfile: () => api.get<LearningProfile>('/learning/profile'),
  updateProfile: (data: Partial<LearningProfile>) => api.put<LearningProfile>('/learning/profile', data),
  getDashboard: () => api.get<DashboardResponse>('/learning/dashboard'),
  generatePath: (subject: string, level: string) =>
    api.post('/learning/generate-path', null, { params: { subject, level } }),
}

export default api
