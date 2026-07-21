import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RegisterPage() {
  const [form, setForm] = useState({ username: '', email: '', password: '', grade_level: '初中' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const strength = (p: string) => {
    let s = 0
    if (p.length >= 6) s++
    if (/[A-Z]/.test(p)) s++
    if (/[0-9]/.test(p)) s++
    if (/[^A-Za-z0-9]/.test(p)) s++
    return s
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register(form)
      navigate('/dashboard')
    } catch {
      setError('注册失败，请检查输入信息')
    } finally {
      setLoading(false)
    }
  }

  const s = strength(form.password)
  const strengthLabels = ['', '弱', '一般', '较强', '强']
  const strengthColors = ['', 'bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-green-400']

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-secondary-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-slide-up">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg">E</div>
          <h1 className="text-2xl font-bold text-gray-800">创建账户</h1>
          <p className="text-gray-500 mt-1">加入EduPal，开启智能学习之旅</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 animate-slide-up">
          {error && <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-xl">{error}</div>}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">用户名</label>
            <input type="text" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition-all"
              placeholder="给自己取个名字" />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">邮箱</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition-all"
              placeholder="your@email.com" />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">年级</label>
            <select value={form.grade_level} onChange={(e) => setForm({ ...form, grade_level: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition-all">
              {['小学', '初中', '高中', '中专', '大专', '本科', '硕士研究生', '博士研究生', '在职人员', '其他'].map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">密码</label>
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 transition-all"
              placeholder="至少6位" />
            {form.password && (
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 flex gap-1">{[1, 2, 3, 4].map((i) => <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= s ? strengthColors[s] : 'bg-gray-200'}`} />)}</div>
                <span className="text-xs text-gray-500">{strengthLabels[s]}</span>
              </div>
            )}
          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50 shadow-md">
            {loading ? '注册中...' : '注册'}
          </button>
          <p className="text-center text-sm text-gray-500 mt-6">
            已有账户？ <Link to="/login" className="text-primary-600 hover:underline font-medium">去登录</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
