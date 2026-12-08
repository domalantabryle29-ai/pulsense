import { BatteryFull, BatteryLow, BatteryMedium } from 'lucide-react'
import type { Patient } from '../types'
import { isOnline, timeAgo } from '../format'
import { LOW_BATTERY_PERCENT } from '../stress'
import { useHistory } from '../useHistory'
import Sparkline from './Sparkline'
import StressBadge from './StressBadge'

interface Props {
  patient: Patient
  selected: boolean
  now: number
  onSelect: () => void
}

export default function PatientCard({ patient, selected, now, onSelect }: Props) {
  const { current, battery, stress } = patient
  const history = useHistory(patient.id, 30)
  const online = isOnline(patient.updatedAt, now)
  const lowBattery = battery < LOW_BATTERY_PERCENT
  const BatteryIcon = lowBattery ? BatteryLow : battery < 60 ? BatteryMedium : BatteryFull

  const metrics = [
    { label: 'HR', value: current.heartRate, unit: 'bpm' },
    { label: 'HRV', value: current.hrv, unit: 'ms' },
    { label: 'SpO₂', value: current.spo2, unit: '%' },
    { label: 'EDA', value: current.eda.toFixed(1), unit: 'µS' },
  ]

  return (
    <button
      onClick={onSelect}
      aria-pressed={selected}
      className={`flex h-full w-full flex-col rounded-2xl border bg-white p-4 text-left shadow-sm transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark ${
        stress === 'high' ? 'border-red-700 border-l-8' : 'border-stone-200'
      } ${selected ? 'ring-2 ring-brand' : ''}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <span className="text-lg font-extrabold">{patient.name}</span>
        <StressBadge level={stress} />
      </div>

      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-stone-600">
        <span>Device {patient.deviceId}</span>
        <span className={`flex items-center gap-1 ${lowBattery ? 'font-bold text-amber-800' : ''}`}>
          <BatteryIcon size={16} aria-hidden="true" />
          {battery}%{lowBattery ? ' · Charge soon' : ''}
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-4 gap-1 rounded-xl bg-stone-50 p-3">
        {metrics.map((m) => (
          <div key={m.label} className="text-center">
            <dt className="text-[11px] font-bold uppercase tracking-wide text-stone-600">{m.label}</dt>
            <dd className="mt-0.5">
              <span className="text-xl font-extrabold tabular-nums">{m.value}</span>
              <span className="block text-[11px] text-stone-600">{m.unit}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="text-xs text-stone-600">
          <div className="font-semibold">Recent stress trend</div>
          <div>
            Updated {timeAgo(patient.updatedAt, now)}
            {!online && <span className="ml-1 font-bold text-stone-800">· Offline</span>}
          </div>
        </div>
        <Sparkline data={history.map((h) => h.stressIndex)} level={stress} />
      </div>
    </button>
  )
}