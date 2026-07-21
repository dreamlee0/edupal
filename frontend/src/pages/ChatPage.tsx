import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import ChatWindow from '../components/chat/ChatWindow'
import ChatInput from '../components/chat/ChatInput'
import AgentSelector from '../components/chat/AgentSelector'
import { useChat } from '../hooks/useChat'
import { chatAPI } from '../services/api'
import type { Conversation } from '../types'

export default function ChatPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [showAgentSelector, setShowAgentSelector] = useState(!id)
  const { messages, loading, typing, sendMessage, loadMessages } = useChat(id)

  useEffect(() => {
    chatAPI.getConversations().then((res) => setConversations(res.data)).catch(() => {})
  }, [])

  useEffect(() => { if (id) loadMessages(id) }, [id, loadMessages])

  const handleSend = async (content: string) => {
    const res = await sendMessage(content)
    if (res && !id) {
      navigate(`/chat/${res.conversation_id}`, { replace: true })
      chatAPI.getConversations().then((r) => setConversations(r.data)).catch(() => {})
    }
  }

  const handleAgentSelect = async (type: string) => {
    setShowAgentSelector(false)
    const res = await sendMessage('你好！', type)
    if (res) navigate(`/chat/${res.conversation_id}`, { replace: true })
  }

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <Sidebar conversations={conversations} activeId={id} onSelect={(cid) => navigate(`/chat/${cid}`)} onNew={() => setShowAgentSelector(true)} />
      <div className="flex-1 flex flex-col">
        {showAgentSelector ? (
          <div className="flex-1 flex items-center justify-center">
            <AgentSelector onSelect={handleAgentSelect} />
          </div>
        ) : (
          <>
            <ChatWindow messages={messages} typing={typing} />
            <ChatInput onSend={handleSend} loading={loading} />
          </>
        )}
      </div>
    </div>
  )
}
