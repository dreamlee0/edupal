import { useEffect, useRef } from 'react'
import type { Message } from '../../types'
import MessageBubble from './MessageBubble'

interface Props {
  messages: Message[]
  typing: boolean
}

export default function ChatWindow({ messages, typing }: Props) {
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 animate-fade-in">
        <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl flex items-center justify-center mb-6 animate-pulse-glow">
          <span className="text-4xl">🎓</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">你好，同学！</h2>
        <p className="text-gray-500 text-center max-w-md">我是你的AI学伴，可以帮你辅导功课、制定学习计划、做测验，或者陪你聊天。有什么需要帮忙的吗？</p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
      {messages.map((msg) => <MessageBubble key={msg.id} message={msg} />)}
      {typing && (
        <div className="flex items-start gap-3 animate-fade-in">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full flex items-center justify-center text-white text-sm shadow-sm">AI</div>
          <div className="bg-white rounded-2xl rounded-tl-md px-4 py-3 shadow-sm border border-gray-100">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          </div>
        </div>
      )}
      <div ref={endRef} />
    </div>
  )
}
