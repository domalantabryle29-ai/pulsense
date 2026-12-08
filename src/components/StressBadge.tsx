import type { StressLevel } from '../types'

const styles: Record<StressLevel, { label: string; icon: string; className: string }> = {
  low: { label: 'Low stress', icon: '●', className: 'bg-green-100 text-green-800' },
  moderate: { label: 'Moderate stress', icon: '◆', className: 'bg-amber-100 text-amber-800' },
  high: { label: 'High stress', icon: '▲', className: 'bg-red-100 text-red-800' },
}

export default function StressBadge({ level }: { level: StressLevel }) {
  const s = styles[level]
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-sm font-semibold ${s.className}`}>
      {s.icon} {s.label}
    </span>
  )
}