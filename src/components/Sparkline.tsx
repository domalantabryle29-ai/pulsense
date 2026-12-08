import type { StressLevel } from '../types'

const colors: Record<StressLevel, string> = {
  low: '#15803D',
  moderate: '#B45309',
  high: '#B91C1C',
}

interface Props {
  data: number[] // stress index values, oldest to newest
  level: StressLevel
}

// A tiny line that shows the recent stress trend of one patient
export default function Sparkline({ data, level }: Props) {
  const width = 120
  const height = 32
  const pad = 3

  if (data.length < 2) {
    return <span className="text-xs text-stone-600">No trend yet</span>
  }

  // Scale to the recent range so small changes are visible, with a minimum span so noise does not look dramatic
  const lo = Math.min(...data)
  const hi = Math.max(...data)
  const span = Math.max(hi - lo, 24)
  const mid = (hi + lo) / 2
  const min = mid - span / 2

  const points = data
    .map((v, i) => {
      const x = pad + (i / (data.length - 1)) * (width - pad * 2)
      const y = height - pad - ((v - min) / span) * (height - pad * 2)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label="Recent stress trend"
      className="shrink-0"
    >
      <polyline
        fill="none"
        stroke={colors[level]}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={points}
      />
    </svg>
  )
}