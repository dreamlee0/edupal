import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import type { Message } from '../../types'

const agentNames: Record<string, string> = {
  tutor: '智慧老师', planner: '规划达人', assessor: '测评专家', companion: '学伴小助手',
  kaoyan: '考研导师', kaogong: '考公顾问', zhuanshengben: '专升本助手'
}
const agentColors: Record<string, string> = {
  tutor: 'from-blue-400 to-indigo-500', planner: 'from-emerald-400 to-teal-500',
  assessor: 'from-amber-400 to-orange-500', companion: 'from-pink-400 to-rose-500',
  kaoyan: 'from-purple-400 to-violet-500', kaogong: 'from-cyan-400 to-blue-500',
  zhuanshengben: 'from-orange-400 to-red-500'
}

export default function MessageBubble({ message }: { message: Message }) {
  const [copied, setCopied] = useState(false)
  const isUser = message.role === 'user'

  const copy = () => {
    navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`flex items-start gap-3 animate-slide-up ${isUser ? 'flex-row-reverse' : ''}`}>
      {!isUser && (
        <div className={`w-8 h-8 bg-gradient-to-br ${agentColors[message.agent_type || 'companion']} rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm flex-shrink-0`}>
          {agentNames[message.agent_type || 'companion']?.[0] || 'AI'}
        </div>
      )}
      <div className={`max-w-[75%] group ${isUser ? 'order-1' : ''}`}>
        {!isUser && <p className="text-xs text-gray-400 mb-1 ml-1">{agentNames[message.agent_type || 'companion']}</p>}
        <div className={`rounded-2xl px-4 py-3 shadow-sm ${
          isUser
            ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-tr-md'
            : 'bg-white border border-gray-100 rounded-tl-md'
        }`}>
          <div className="markdown-body text-sm leading-relaxed">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        </div>
        <div className={`flex items-center gap-2 mt-1 ${isUser ? 'justify-end' : ''}`}>
          <span className="text-xs text-gray-400">{new Date(message.created_at).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}</span>
          {!isUser && (
            <button onClick={copy} className="text-xs text-gray-400 hover:text-primary-500 transition-colors opacity-0 group-hover:opacity-100">
              {copied ? '✓ 已复制' : '复制'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
