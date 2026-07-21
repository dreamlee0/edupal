import { useState, useCallback } from 'react'
import type { Message } from '../types'
import { chatAPI } from '../services/api'

export function useChat(conversationId?: string) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [typing, setTyping] = useState(false)

  const loadMessages = useCallback(async (id: string) => {
    const res = await chatAPI.getMessages(id)
    setMessages(res.data)
  }, [])

  const sendMessage = useCallback(async (content: string, agentType?: string) => {
    const userMsg: Message = { id: crypto.randomUUID(), role: 'user', content, agent_type: null, created_at: new Date().toISOString() }
    setMessages((prev) => [...prev, userMsg])
    setTyping(true)
    setLoading(true)
    try {
      const res = await chatAPI.send({ message: content, conversation_id: conversationId, agent_type: agentType })
      const aiMsg: Message = { id: res.data.message_id, role: 'assistant', content: res.data.content, agent_type: res.data.agent_type, created_at: new Date().toISOString() }
      setMessages((prev) => [...prev, aiMsg])
      return res.data
    } catch {
      setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: 'assistant', content: '抱歉，发生了错误，请稍后再试。', agent_type: null, created_at: new Date().toISOString() }])
    } finally {
      setTyping(false)
      setLoading(false)
    }
  }, [conversationId])

  return { messages, loading, typing, sendMessage, loadMessages, setMessages }
}
