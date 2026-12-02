import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts'
import type { HistoryPoint } from '../types'
import { HIGH_THRESHOLD } from '../stress'

const WINDOW_MINUTES = 30

interface Props {
  data: HistoryPoint[]
  now: number
}

export default function TrendChart({ data, now }: Props) {
  // Position each saved reading by how many minutes ago it arrived
  const points = data
    .map((p) => ({
      minutesAgo: Math.min(0, (p.timestamp.getTime() - now) / 60_000),
      stress: p.stressIndex,
    }))
    .filter((p) => p.minutesAgo >= -WINDOW_MINUTES)

  return (
    <div
      className="h-64 w-full"
      role="img"
      aria-label="Line chart of the stress index over the last 30 minutes, with the high-stress threshold line"
    >
      {points.length === 0 ? (
        <p className="pt-8 text-center text-sm text-slate-600">No readings in the last 30 minutes.</p>
      ) : (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={points} margin={{ top: 10, right: 16, bottom: 0, left: -10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis
              type="number"
              dataKey="minutesAgo"
              domain={[-WINDOW_MINUTES, 0]}
              ticks={[-30, -25, -20, -15, -10, -5, 0]}
              tickFormatter={(v: number) => (v === 0 ? 'Now' : `${v} min`)}
              tick={{ fontSize: 12, fill: '#475569' }}
              allowDataOverflow
            />
            <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#475569' }} />
            <Tooltip labelFormatter={(v) => `${Math.abs(Math.round(Number(v)))} min ago`} />
            <ReferenceLine
              y={HIGH_THRESHOLD}
              stroke="#B91C1C"
              strokeDasharray="5 4"
              label={{ value: 'High threshold (sample)', position: 'insideTopLeft', fill: '#991B1B', fontSize: 12 }}
            />
            <Line
              type="monotone"
              dataKey="stress"
              name="Stress index"
              stroke="#C2410C"
              strokeWidth={3}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}