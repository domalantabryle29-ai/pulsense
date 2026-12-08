import { BatteryFull, BatteryLow, BatteryMedium, Wifi, WifiOff } from 'lucide-react'
import type { Patient } from '../types'
import { isOnline, timeAgo } from '../format'
import { HIGH_THRESHOLD, LOW_BATTERY_PERCENT, MODERATE_THRESHOLD } from '../stress'
import { useHistory } from '../useHistory'
import StressBadge from './StressBadge'
import TrendChart from './TrendChart'

interface Props {
  patient: Patient
  now: number
}

const barColor = { low: 'bg-green-700', moderate: 'bg-amber-600', high: 'bg-red-700' }

export default function PatientDetail({ patient, now }: Props) {
  const history = useHistory(patient.id, 120)
  const online = isOnline(patient.updatedAt, now)
  const lowBattery = patient.battery < LOW_BATTERY_PERCENT
  const BatteryIcon = lowBattery ? BatteryLow : patient.battery < 60 ? BatteryMedium : BatteryFull
  const { current } = patient

  const tiles = [
    { label: 'Heart rate', value: current.heartRate, unit: 'bpm' },
    { label: 'HRV', value: current.hrv, unit: 'ms' },
    { label: 'SpO₂', value: current.spo2, unit: '%' },
    { label: 'EDA', value: current.eda.toFixed(1), unit: 'µS' },
  ]

  return (
    <section
      aria-label={`Details for ${patient.name}`}
      className={`rounded-2xl border bg-white p-5 shadow-sm ${
        patient.stress === 'high' ? 'border-red-700 border-t-8' : 'border-stone-200'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="text-2xl font-extrabold">{patient.name}</h2>
        <StressBadge level={patient.stress} />
      </div>

      <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-stone-600">Stress trend · last 30 min</h3>
      <TrendChart data={history} now={now} />

      <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-stone-600">Current readings</h3>
      <dl className="mt-2 grid grid-cols-2 gap-3">
        {tiles.map((t) => (
          <div key={t.label} className="rounded-xl bg-stone-50 p-3">
            <dt className="text-xs font-semibold text-stone-600">{t.label}</dt>
            <dd className="mt-1">
              <span className="text-2xl font-extrabold tabular-nums">{t.value}</span>{' '}
              <span className="text-sm text-stone-600">{t.unit}</span>
            </dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-stone-600">Stress index</h3>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold tabular-nums">{patient.stressIndex}</span>
        <span className="text-sm text-stone-600">out of 100</span>
      </div>
      <div
        role="meter"
        aria-label="Stress index"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={patient.stressIndex}
        className="relative mt-2 h-3 rounded-full bg-stone-200"
      >
        <div
          className={`h-3 rounded-full ${barColor[patient.stress]}`}
          style={{ width: `${Math.min(100, Math.max(0, patient.stressIndex))}%` }}
        />
        <span aria-hidden="true" className="absolute top-0 h-3 w-0.5 bg-stone-700" style={{ left: `${MODERATE_THRESHOLD}%` }} />
        <span aria-hidden="true" className="absolute top-0 h-3 w-0.5 bg-stone-900" style={{ left: `${HIGH_THRESHOLD}%` }} />
      </div>
      <div className="mt-1 flex justify-between text-xs text-stone-600">
        <span>0</span>
        <span>Moderate from {MODERATE_THRESHOLD}</span>
        <span>High from {HIGH_THRESHOLD}</span>
      </div>

      <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-stone-600">Device</h3>
      <ul className="mt-2 space-y-2 text-sm">
        <li className="flex items-center justify-between">
          <span className="text-stone-600">Device ID</span>
          <span className="font-bold">{patient.deviceId}</span>
        </li>
        <li className="flex items-center justify-between">
          <span className="text-stone-600">Battery</span>
          <span className={`flex items-center gap-1 font-bold ${lowBattery ? 'text-amber-800' : ''}`}>
            <BatteryIcon size={16} aria-hidden="true" /> {patient.battery}%{lowBattery ? ' · Charge soon' : ''}
          </span>
        </li>
        <li className="flex items-center justify-between">
          <span className="text-stone-600">Connection</span>
          <span className="flex items-center gap-1 font-bold">
            {online ? <Wifi size={16} aria-hidden="true" /> : <WifiOff size={16} aria-hidden="true" />}
            {online ? 'Online' : 'Offline'} · {timeAgo(patient.updatedAt, now)}
          </span>
        </li>
      </ul>

      <p className="mt-5 text-xs leading-relaxed text-stone-600">
        PulSense supports staff observation. It does not diagnose, and staff decide what care is needed.
      </p>
    </section>
  )
}