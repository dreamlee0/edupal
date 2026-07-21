import { useEffect, useState } from 'react'
import { learningAPI } from '../services/api'
import type { LearningPath } from '../types'
import LearningCard from '../components/learning/LearningCard'
import EmptyState from '../components/common/EmptyState'

export default function LearningPage() {
  const [paths, setPaths] = useState<LearningPath[]>([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ subject: '数学', title: '', description: '' })
  const [filter, setFilter] = useState('all')

  useEffect(() => { loadPaths() }, [])

  const loadPaths = () => learningAPI.getPaths().then((r) => setPaths(r.data)).catch(() => {})

  const createPath = async (e: React.FormEvent) => {
    e.preventDefault()
    await learningAPI.createPath(form)
    setForm({ subject: '数学', title: '', description: '' })
    setShowForm(false)
    loadPaths()
  }

  const filtered = filter === 'all' ? paths : paths.filter((p) => p.status === filter)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">学习路径</h1>
          <p className="text-gray-500 text-sm mt-1">规划你的学习旅程</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="px-5 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all shadow-md">
          + 新建路径
        </button>
      </div>

      {showForm && (
        <form onSubmit={createPath} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6 animate-slide-up">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">学科</label>
              <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-300">
                {['数学', '物理', '化学', '英语', '语文', '编程', '政治', '历史', '地理', '生物', '考研数学', '考研英语', '考研政治', '公务员行测', '公务员申论', '专升本英语', '专升本数学'].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">标题</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-300"
                placeholder="例如：高中数学函数专题" />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">描述（可选）</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-300 resize-none" rows={2}
              placeholder="简要描述学习目标..." />
          </div>
          <div className="mt-4 flex gap-2">
            <button type="submit" className="px-5 py-2 bg-primary-500 text-white rounded-xl text-sm font-medium hover:bg-primary-600 transition-colors">创建</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors">取消</button>
          </div>
        </form>
      )}

      <div className="flex gap-2 mb-6">
        {[{ key: 'all', label: '全部' }, { key: 'active', label: '进行中' }, { key: 'completed', label: '已完成' }, { key: 'paused', label: '已暂停' }].map((f) => (
          <button key={f.key} onClick={() => setFilter(f.key)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${filter === f.key ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => <LearningCard key={p.id} path={p} />)}
        </div>
      ) : (
        <EmptyState icon="📚" title="还没有学习路径" description="创建你的第一个学习路径，开始有计划的学习" action={{ label: '创建学习路径', onClick: () => setShowForm(true) }} />
      )}
    </div>
  )
}
