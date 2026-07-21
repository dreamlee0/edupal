import type { LearningPath } from '../../types'
import Card from '../common/Card'

const subjectIcons: Record<string, string> = {
  '数学': '📐', '物理': '⚛️', '化学': '🧪', '英语': '🔤', '语文': '📖', '编程': '💻',
  '政治': '📜', '历史': '🏛️', '地理': '🌍', '生物': '🧬',
  '考研数学': '🎯', '考研英语': '📝', '考研政治': '📋',
  '公务员行测': '🏢', '公务员申论': '✍️',
  '专升本英语': '📚', '专升本数学': '🔢'
}

export default function LearningCard({ path, onClick }: { path: LearningPath; onClick?: () => void }) {
  const progress = path.steps.length > 0 ? Math.round((path.steps.filter((s) => s.completed).length / path.steps.length) * 100) : 0
  const statusColors: Record<string, string> = { active: 'bg-green-100 text-green-700', completed: 'bg-blue-100 text-blue-700', paused: 'bg-yellow-100 text-yellow-700' }

  return (
    <Card hover onClick={onClick} className="group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{subjectIcons[path.subject] || '📚'}</span>
          <div>
            <h3 className="font-semibold text-gray-800 group-hover:text-primary-600 transition-colors">{path.title}</h3>
            <p className="text-xs text-gray-400">{path.subject}</p>
          </div>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[path.status] || 'bg-gray-100 text-gray-600'}`}>
          {path.status === 'active' ? '进行中' : path.status === 'completed' ? '已完成' : '已暂停'}
        </span>
      </div>
      {path.description && <p className="text-sm text-gray-500 mb-3 line-clamp-2">{path.description}</p>}
      <div className="mt-3">
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>进度</span><span>{progress}%</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <div className="mt-3 text-xs text-gray-400">
        {path.steps.length} 个步骤 · 已完成 {path.steps.filter((s) => s.completed).length} 个
      </div>
    </Card>
  )
}
