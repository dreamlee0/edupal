import type { Conversation } from '../../types'

interface Props {
  conversations: Conversation[]
  activeId?: string
  onSelect: (id: string) => void
  onNew: () => void
}

const agentIcons: Record<string, string> = {
  tutor: '🧮', planner: '📋', assessor: '📝', companion: '💕',
  kaoyan: '🎯', kaogong: '🏢', zhuanshengben: '📚'
}

export default function Sidebar({ conversations, activeId, onSelect, onNew }: Props) {
  return (
    <div className="w-72 bg-white border-r border-gray-100 flex flex-col h-full">
      <div className="p-4">
        <button onClick={onNew}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-medium text-sm hover:shadow-lg transition-all duration-200 shadow-md">
          <span>✦</span> 新对话
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-4">
        <p className="px-3 py-2 text-xs font-medium text-gray-400 uppercase tracking-wider">历史对话</p>
        {conversations.length === 0 ? (
          <p className="px-3 py-8 text-sm text-gray-400 text-center">还没有对话记录<br/>开始你的第一次对话吧！</p>
        ) : (
          conversations.map((c) => (
            <button key={c.id} onClick={() => onSelect(c.id)}
              className={`w-full text-left px-3 py-2.5 rounded-xl mb-1 transition-all duration-150 ${
                activeId === c.id ? 'bg-primary-50 border border-primary-100' : 'hover:bg-gray-50'
              }`}>
              <div className="flex items-center gap-2">
                <span className="text-lg">{agentIcons[c.agent_type] || '💬'}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{c.title}</p>
                  <p className="text-xs text-gray-400">{c.message_count} 条消息</p>
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  )
}
