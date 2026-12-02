import { BatteryLow } from 'lucide-react'
import type { Patient } from '../types'
import { isOnline, timeAgo } from '../format'
import StressBadge from './StressBadge'

interface Props {
  patient: Patient
  selected: boolean
  now: number
  onSelect: () => void
}

export default function PatientCard({ patient, selected, now, onSelect }: Props) {
  const { current, battery, stress } = patient
  const online = isOnline(patient.updatedAt, now)
  const metrics = [
    { label: 'Heart rate', value: current.heartRate, unit: 'bpm' },
    { label: 'HRV', value: current.hrv, unit: 'ms' },
    { label: 'SpO₂', value: current.spo2, unit: '%' },
    { label: 'EDA', value: current.eda, unit: 'µS' },
  ]

  return (
    <button
      onClick={onSelect}
      aria-pressed={selected}
      className={`w-full rounded-xl bg-white p-4 text-left shadow-sm transition hover:shadow-md ${
        stress === 'high' ? 'border-2 border-red-600' : 'border border-slate-200'
      } ${selected ? 'ring-2 ring-brand' : ''}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-base font-bold">{patient.name}</span>
        <StressBadge level={stress} />
      </div>
      <div className="mt-1 flex items-center gap-2 text-xs text-slate-600">
        <span>Device {patient.deviceId}</span>
        <span aria-hidden>·</span>
        <span className={`flex items-center gap-1 ${battery < 20 ? 'font-semibold text-amber-800' : ''}`}>
          {battery < 20 && <BatteryLow size={14} />} Battery {battery}%{battery < 20 ? ' (low)' : ''}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2">
        {metrics.map((m) => (
          <div key={m.label}>
            <div className="text-[11px] text-slate-600">{m.label}</div>
            <div>
              <span className="text-xl font-bold">{m.value}</span>{' '}
              <span className="text-[11px] text-slate-600">{m.unit}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-xs text-slate-600">
        Updated {timeAgo(patient.updatedAt, now)}
        {!online && <span className="ml-2 font-semibold text-slate-700">· Offline</span>}
      </div>
    </button>
  )
}