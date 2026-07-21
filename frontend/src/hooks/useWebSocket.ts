import { useEffect, useRef, useCallback, useState } from 'react'

interface WebSocketMessage {
  type: 'message' | 'typing' | 'error'
  content?: string
  agent_type?: string
  conversation_id?: string
}

export function useWebSocket(conversationId: string | null) {
  const ws = useRef<WebSocket | null>(null)
  const [connected, setConnected] = useState(false)
  const [lastMessage, setLastMessage] = useState<WebSocketMessage | null>(null)

  useEffect(() => {
    if (!conversationId) return

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    const wsUrl = `${protocol}//${window.location.host}/api/chat/ws/${conversationId}`

    ws.current = new WebSocket(wsUrl)

    ws.current.onopen = () => {
      setConnected(true)
    }

    ws.current.onmessage = (event) => {
      const data = JSON.parse(event.data)
      setLastMessage(data)
    }

    ws.current.onclose = () => {
      setConnected(false)
    }

    ws.current.onerror = (error) => {
      console.error('WebSocket error:', error)
      setConnected(false)
    }

    return () => {
      ws.current?.close()
    }
  }, [conversationId])

  const sendMessage = useCallback((content: string, agentType?: string) => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({
        content,
        agent_type: agentType || 'companion'
      }))
    }
  }, [])

  return { connected, lastMessage, sendMessage }
}
