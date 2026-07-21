import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { learningAPI } from '../services/api'
import Card from '../components/common/Card'
import ProgressChart from '../components/learning/ProgressChart'

export default function DashboardPage() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ total_study_hours: 0, completed_tasks: 0, streak_days: 0, knowledge_mastery: 0, subject_progress: [] as any[] })

  useEffect(() => { learningAPI.getDashboard().then((r) => setStats(r.data)).catch(() => {}) }, [])

  const statCards = [
    { icon: '⏱️', label: '学习时长', value: `${stats.total_study_hours}h`, color: 'from-primary-500 to-blue-500' },
    { icon: '✅', label: '完成任务', value: stats.completed_tasks, color: 'from-secondary-500 to-emerald-500' },
    { icon: '🔥', label: '连续学习', value: `${stats.streak_days}天`, color: 'from-amber-500 to-orange-500' },
    { icon: '🧠', label: '知识掌握', value: `${stats.knowledge_mastery}%`, color: 'from-pink-500 to-rose-500' },
    { icon: '📚', label: '学习路径', value: stats.subject_progress?.length || 0, color: 'from-purple-500 to-violet-500' },
    { icon: '💬', label: '对话次数', value: '-', color: 'from-cyan-500 to-blue-500' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">你好，{user?.username}！👋</h1>
        <p className="text-gray-500 mt-1">今天也要加油学习哦</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((s, i) => (
          <Card key={i} hover className="flex items-center gap-4">
            <div className={`w-12 h-12 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center text-xl shadow-md`}>{s.icon}</div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{s.value}</p>
              <p className="text-xs text-gray-400">{s.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <h2 className="text-lg font-bold text-gray-800 mb-4">学习进度</h2>
            {stats.subject_progress.length > 0 ? (
              <div className="space-y-3">
                {stats.subject_progress.map((p: any, i: number) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700">{p.title}</span>
                      <span className="text-gray-400">{p.percentage}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full transition-all duration-700" style={{ width: `${p.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400">
                <p className="text-3xl mb-2">📚</p>
                <p className="text-sm">还没有学习记录</p>
                <Link to="/learning" className="inline-block mt-3 text-primary-500 text-sm hover:underline">去创建学习路径 →</Link>
              </div>
            )}
          </Card>
        </div>

        <Card>
          <h2 className="text-lg font-bold text-gray-800 mb-4">综合掌握度</h2>
          <div className="flex justify-center py-4">
            <ProgressChart percentage={stats.knowledge_mastery} size={140} />
          </div>
          <div className="mt-4 space-y-2">
            <Link to="/chat" className="block w-full text-center py-2.5 bg-primary-50 text-primary-600 rounded-xl text-sm font-medium hover:bg-primary-100 transition-colors">
              💬 开始学习对话
            </Link>
            <Link to="/learning" className="block w-full text-center py-2.5 bg-gray-50 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors">
              📋 查看学习计划
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
