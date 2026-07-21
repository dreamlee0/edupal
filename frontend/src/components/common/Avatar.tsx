import clsx from 'clsx'

interface Props {
  name: string
  src?: string | null
  size?: 'sm' | 'md' | 'lg'
  online?: boolean
  className?: string
}

const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-lg' }

const gradients = ['from-primary-400 to-secondary-400', 'from-blue-400 to-indigo-400', 'from-pink-400 to-rose-400', 'from-amber-400 to-orange-400', 'from-emerald-400 to-teal-400']

export default function Avatar({ name, src, size = 'md', online, className }: Props) {
  const gradient = gradients[name.charCodeAt(0) % gradients.length]
  return (
    <div className={clsx('relative inline-flex', className)}>
      {src ? (
        <img src={src} alt={name} className={clsx('rounded-full object-cover', sizes[size])} />
      ) : (
        <div className={clsx(`bg-gradient-to-br ${gradient} rounded-full flex items-center justify-center text-white font-medium shadow-sm`, sizes[size])}>
          {name[0]?.toUpperCase()}
        </div>
      )}
      {online !== undefined && (
        <span className={clsx('absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white', online ? 'bg-green-400' : 'bg-gray-300')} />
      )}
    </div>
  )
}
