import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const features = [
  { icon: '🎯', title: '个性化学习', desc: 'AI分析你的水平，定制专属学习路径', color: 'from-primary-500 to-blue-600' },
  { icon: '📚', title: '1V1辅导', desc: '像请了家教一样，随时问随时答', color: 'from-secondary-500 to-emerald-600' },
  { icon: '🤖', title: '多智能体协作', desc: '7个AI专家分工合作，全方位辅导', color: 'from-amber-500 to-orange-600' },
  { icon: '💕', title: '陪伴式学习', desc: '不再孤单，AI学伴陪你一起学', color: 'from-pink-500 to-rose-600' },
]

const examTypes = [
  { icon: '🏫', title: 'K12教育', desc: '小学/初中/高中全科辅导', subjects: '数学、语文、英语、物理、化学等' },
  { icon: '🎯', title: '考研辅导', desc: '研究生入学考试备考', subjects: '考研数学、考研英语、考研政治、专业课' },
  { icon: '🏢', title: '公务员考试', desc: '国考/省考备考指导', subjects: '行测、申论、面试技巧' },
  { icon: '📚', title: '专升本', desc: '专科升本科考试辅导', subjects: '专升本英语、专升本数学、专业课' },
]

export default function HomePage() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-secondary-300 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32 text-center">
          <div className="animate-bounce-in">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-8 border border-white/20">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              AI学伴系统已上线
            </div>
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up leading-tight">
            学习，从此<span className="text-accent-300">不再孤单</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 animate-slide-up leading-relaxed">
            EduPal 是你的AI学伴助手，拥有4个专业AI智能体，为你提供个性化的学习辅导、计划制定和知识测评
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link to={user ? '/chat' : '/register'}
              className="px-8 py-4 bg-white text-primary-700 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              {user ? '开始学习 ✦' : '免费开始 ✦'}
            </Link>
            <Link to="/dashboard"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/30 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all duration-300">
              了解更多 →
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">四大核心能力</h2>
          <p className="text-gray-500 text-center mb-12 max-w-xl mx-auto">多智能体协作，让AI真正理解你的需求</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group" style={{ animationDelay: `${i * 100}ms` }}>
                <div className={`w-14 h-14 bg-gradient-to-br ${f.color} rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agents Preview */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">认识你的AI学伴团队</h2>
          <p className="text-gray-500 mb-12">每个智能体都有独特的专长，协同为你服务</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
            {[
              { icon: '🧮', name: '智慧老师', role: 'K12学科导师', color: 'from-blue-500 to-indigo-500' },
              { icon: '📋', name: '规划达人', role: '学习规划师', color: 'from-emerald-500 to-teal-500' },
              { icon: '📝', name: '测评专家', role: '评估分析师', color: 'from-amber-500 to-orange-500' },
              { icon: '💕', name: '学伴小助手', role: '学习伙伴', color: 'from-pink-500 to-rose-500' },
              { icon: '🎯', name: '考研导师', role: '考研辅导专家', color: 'from-purple-500 to-violet-500' },
              { icon: '🏢', name: '考公顾问', role: '公务员考试顾问', color: 'from-cyan-500 to-blue-500' },
              { icon: '📚', name: '专升本助手', role: '专升本辅导', color: 'from-orange-500 to-red-500' },
            ].map((a, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-lg transition-all duration-300 group">
                <div className={`w-16 h-16 bg-gradient-to-br ${a.color} rounded-2xl flex items-center justify-center text-3xl mx-auto mb-3 group-hover:rotate-12 transition-transform shadow-lg`}>
                  {a.icon}
                </div>
                <h4 className="font-bold text-gray-800">{a.name}</h4>
                <p className="text-xs text-gray-400 mt-1">{a.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Types */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">覆盖各类考试</h2>
          <p className="text-gray-500 text-center mb-12">从K12到考研考公，全方位辅导</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {examTypes.map((e, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="text-4xl mb-4">{e.icon}</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{e.title}</h3>
                <p className="text-gray-500 text-sm mb-3">{e.desc}</p>
                <p className="text-xs text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full inline-block">{e.subjects}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-400">
        <p>© 2024 EduPal - 智能学伴助手 · 让学习更智能</p>
      </footer>
    </div>
  )
}
