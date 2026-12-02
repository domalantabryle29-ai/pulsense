import { useEffect, useState } from 'react'
import type { HistoryPoint, Patient } from '../types'
import { seedSamplePatients, subscribeToHistory, subscribeToPatients } from '../patientsService'
import { isOnline, timeAgo } from '../format'
import AppLayout from '../components/AppLayout'
import PatientCard from '../components/PatientCard'
import TrendChart from '../components/TrendChart'

const toneStyles = {
  red: 'border-red-200 bg-red-50 text-red-900',
  amber: 'border-amber-200 bg-amber-50 text-amber-900',
}

export default function Dashboard() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedId, setSelectedId] = useState('p02')
  const [history, setHistory] = useState<{ patientId: string; points: HistoryPoint[] }>({
    patientId: '',
    points: [],
  })
  const [now, setNow] = useState(() => Date.now())

  // Latest reading for every patient
  useEffect(() => {
    const unsubscribe = subscribeToPatients((list) => {
      setPatients(list)
      setLoading(false)
    })
    return unsubscribe
  }, [])

  // A clock that ticks every second, so "x s ago" stays current
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const selected = patients.find((p) => p.id === selectedId) ?? patients[0]
  const selectedPatientId = selected?.id

  // Saved history for the selected patient
  useEffect(() => {
    if (!selectedPatientId) return
    return subscribeToHistory(selectedPatientId, (points) =>
      setHistory({ patientId: selectedPatientId, points }),
    )
  }, [selectedPatientId])

  const historyPoints = history.patientId === selectedPatientId ? history.points : []

  const alerts = [
    ...patients
      .filter((p) => p.stress === 'high')
      .map((p) => ({
        id: `${p.id}-stress`,
        tone: 'red' as const,
        title: 'High stress threshold reached',
        detail: `${p.name} · ${timeAgo(p.updatedAt, now)}`,
      })),
    ...patients
      .filter((p) => p.battery < 20)
      .map((p) => ({
        id: `${p.id}-battery`,
        tone: 'amber' as const,
        title: 'Low battery',
        detail: `Device ${p.deviceId} · ${p.battery}%`,
      })),
  ]

  const onlineCount = patients.filter((p) => isOnline(p.updatedAt, now)).length

  const summary = [
    { label: 'Devices online', value: `${onlineCount} of ${patients.length}` },
    { label: 'Active alerts', value: String(alerts.length) },
    { label: 'Patients monitored', value: String(patients.length) },
  ]

  return (
    <AppLayout>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">Live monitoring</h1>
        <span className="rounded-full bg-slate-200 px-3 py-0.5 text-xs text-slate-700">Sample data</span>
        {import.meta.env.DEV && (
          <button
            onClick={() => seedSamplePatients()}
            className="ml-auto rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
          >
            Load sample data into emulator
          </button>
        )}
      </div>

      {loading && <p className="mt-6 text-slate-600">Loading…</p>}

      {!loading && patients.length === 0 && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 text-slate-700">
          No patients in the database yet. In development, click <b>Load sample data into emulator</b>.
        </div>
      )}

      {!loading && patients.length > 0 && (
        <>
          <section aria-label="Summary" className="mt-6 grid gap-4 sm:grid-cols-3">
            {summary.map((s) => (
              <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="text-sm text-slate-600">{s.label}</div>
                <div className="mt-1 text-2xl font-bold">{s.value}</div>
              </div>
            ))}
          </section>

          <section aria-label="Patients" className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {patients.map((p) => (
              <PatientCard
                key={p.id}
                patient={p}
                selected={p.id === selected?.id}
                now={now}
                onSelect={() => setSelectedId(p.id)}
              />
            ))}
          </section>

          <section className="mt-6 grid gap-4 xl:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-4 xl:col-span-2">
              <h2 className="text-base font-bold">Stress trend · {selected.name} · last 30 min</h2>
              <TrendChart data={historyPoints} now={now} />
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h2 className="text-base font-bold">Alerts</h2>
              <ul className="mt-3 space-y-2">
                {alerts.length === 0 && <li className="text-sm text-slate-600">No active alerts.</li>}
                {alerts.map((a) => (
                  <li key={a.id} className={`rounded-lg border p-3 ${toneStyles[a.tone]}`}>
                    <div className="font-semibold">{a.title}</div>
                    <div className="text-xs">{a.detail}</div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      <p className="mt-6 text-xs text-slate-600">
        Sample values for design only. PulSense is a decision-support indicator and does not diagnose or replace
        staff judgment.
      </p>
    </AppLayout>
  )
}