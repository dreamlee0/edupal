export interface User {
  id: string
  username: string
  email: string
  avatar_url: string | null
  role: 'student' | 'teacher'
  grade_level: string | null
  created_at: string
}

export interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  agent_type: string | null
  created_at: string
}

export interface Conversation {
  id: string
  title: string
  agent_type: string
  subject: string | null
  created_at: string
  updated_at: string
  message_count: number
}

export interface ChatRequest {
  message: string
  conversation_id?: string
  agent_type?: string
}

export interface ChatResponse {
  conversation_id: string
  message_id: string
  content: string
  agent_type: string
}

export interface LearningStep {
  step_id: string
  title: string
  content: string
  type: string
  order: number
  completed: boolean
}

export interface LearningPath {
  id: string
  user_id: string
  subject: string
  title: string
  description: string | null
  steps: LearningStep[]
  current_step: number
  status: string
  created_at: string
  updated_at: string
}

export interface LearningProgress {
  id: string
  user_id: string
  path_id: string
  step_id: string
  score: number | null
  time_spent_minutes: number
  completed_at: string
  notes: string | null
}

export interface LearningProfile {
  id: string
  user_id: string
  subjects: string[]
  current_level: Record<string, string>
  learning_goals: string[]
  preferred_style: string
  difficulty_preference: string
}

export enum AgentType {
  TUTOR = 'tutor',
  PLANNER = 'planner',
  ASSESSOR = 'assessor',
  COMPANION = 'companion',
}

export enum UserRole {
  STUDENT = 'student',
  TEACHER = 'teacher',
}
