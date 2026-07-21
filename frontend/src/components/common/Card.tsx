import clsx from 'clsx'

interface Props {
  children: React.ReactNode
  className?: string
  hover?: boolean
  glass?: boolean
  onClick?: () => void
}

export default function Card({ children, className, hover, glass, onClick }: Props) {
  return (
    <div onClick={onClick}
      className={clsx(
        'rounded-2xl p-6',
        glass ? 'glass' : 'bg-white border border-gray-100 shadow-sm',
        hover && 'hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer',
        className
      )}>
      {children}
    </div>
  )
}
