interface Props {
  onSelect: (type: string) => void
}

const agents = [
  { type: 'tutor', name: '智慧老师', desc: 'K12学科辅导，数理化语文英语', icon: '🧮', color: 'from-blue-500 to-indigo-600' },
  { type: 'planner', name: '规划达人', desc: '制定个性化学习计划', icon: '📋', color: 'from-emerald-500 to-teal-600' },
  { type: 'assessor', name: '测评专家', desc: '知识测评与能力评估', icon: '📝', color: 'from-amber-500 to-orange-600' },
  { type: 'companion', name: '学伴小助手', desc: '陪伴学习，轻松聊天', icon: '💕', color: 'from-pink-500 to-rose-600' },
  { type: 'kaoyan', name: '考研导师', desc: '考研数学/英语/政治辅导', icon: '🎯', color: 'from-purple-500 to-violet-600' },
  { type: 'kaogong', name: '考公顾问', desc: '行测/申论/面试指导', icon: '🏢', color: 'from-cyan-500 to-blue-600' },
  { type: 'zhuanshengben', name: '专升本助手', desc: '专升本全科辅导', icon: '📚', color: 'from-orange-500 to-red-600' },
]

export default function AgentSelector({ onSelect }: Props) {
  return (
    <div className="p-6">
      <h2 className="text-lg font-bold text-gray-800 mb-2 text-center">选择你的AI学伴</h2>
      <p className="text-sm text-gray-500 text-center mb-6">每个智能体都有独特的专长，选择最适合你的</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {agents.map((a) => (
          <button key={a.type} onClick={() => onSelect(a.type)}
            className="p-4 bg-white rounded-2xl border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all duration-200 text-left group">
            <div className={`w-12 h-12 bg-gradient-to-br ${a.color} rounded-xl flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform shadow-md`}>
              {a.icon}
            </div>
            <h3 className="font-semibold text-gray-800">{a.name}</h3>
            <p className="text-sm text-gray-500 mt-1">{a.desc}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
