import { useEffect, useState } from 'react'
import { Eye, Hourglass, LayoutGrid, List, Search, Smile, TriangleAlert, Users, Wifi, WifiOff } from 'lucide-react'
import type { Patient } from '../types'
import { seedSamplePatients, subscribeToPatients } from '../patientsService'
import { isOnline, timeAgo } from '../format'
import { HIGH_THRESHOLD, LOW_BATTERY_PERCENT } from '../stress'
import AppLayout from '../components/AppLayout'
import PatientCard from '../components/PatientCard'
import PatientDetail from '../components/PatientDetail'
import StressBadge from '../components/StressBadge'

type Filter = 'all' | 'high' | 'moderate' | 'battery'
type View = 'grid' | 'list'

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark'

// Lists up to three patient names, for example "Patient 02, Patient 06 +1 more"
function names(list: Patient[]): string {
  if (list.length === 0) return 'None right now'
  const shown = list
    .slice(0, 3)
    .map((p) => p.name)
    .join(', ')
  return list.length > 3 ? `${shown} +${list.length - 3} more` : shown
}

export default function Dashboard() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [view, setView] = useState<View>('grid')
  const [search, setSearch] = useState('')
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

  const byStress = [...patients].sort((a, b) => b.stressIndex - a.stressIndex)
  const high = byStress.filter((p) => p.stress === 'high')
  const moderate = patients.filter((p) => p.stress === 'moderate')
  const low = patients.filter((p) => p.stress === 'low')
  const lowBattery = patients.filter((p) => p.battery < LOW_BATTERY_PERCENT)
  const onlineCount = patients.filter((p) => isOnline(p.updatedAt, now)).length
  const selected = patients.find((p) => p.id === selectedId) ?? byStress[0]
  const topAlert = high[0]

  const latest = patients.reduce<Date | null>((acc, p) => {
    if (!p.updatedAt) return acc
    return !acc || p.updatedAt > acc ? p.updatedAt : acc
  }, null)
  const live = isOnline(latest, now)

  const query = search.trim().toLowerCase()
  const visible = patients.filter((p) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'high' && p.stress === 'high') ||
      (filter === 'moderate' && p.stress === 'moderate') ||
      (filter === 'battery' && p.battery < LOW_BATTERY_PERCENT)
    const matchesSearch =
      query === '' || p.name.toLowerCase().includes(query) || p.deviceId.toLowerCase().includes(query)
    return matchesFilter && matchesSearch
  })

  const stats = [
    {
      label: 'Total monitored',
      icon: Users,
      value: patients.length,
      note: `${onlineCount} of ${patients.length} devices online`,
      tone: 'text-ink',
    },
    {
      label: 'Low stress',
      icon: Smile,
      value: low.length,
      note: patients.length ? `${Math.round((low.length / patients.length) * 100)}% of patients` : '',
      tone: 'text-green-800',
    },
    { label: 'Moderate stress', icon: Hourglass, value: moderate.length, note: names(moderate), tone: 'text-amber-800' },
    { label: 'High stress', icon: TriangleAlert, value: high.length, note: names(high), tone: 'text-red-800' },
  ]

  const chips: { key: Filter; label: string; count: number }[] = [
    { key: 'all', label: 'All patients', count: patients.length },
    { key: 'high', label: 'High stress', count: high.length },
    { key: 'moderate', label: 'Moderate stress', count: moderate.length },
    { key: 'battery', label: 'Low battery', count: lowBattery.length },
  ]

  return (
    <AppLayout>
      {/* Search and live status */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-0 flex-1 basis-64">
          <label htmlFor="patient-search" className="sr-only">
            Search patients or devices
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-500"
            size={18}
            aria-hidden="true"
          />
          <input
            id="patient-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search patient or device…"
            className={`h-12 w-full rounded-xl border border-stone-300 bg-white pl-10 pr-3 ${focus}`}
          />
        </div>
        <div
          className={`flex h-12 items-center gap-2 rounded-xl border px-4 text-sm font-semibold ${
            live ? 'border-green-700 bg-green-50 text-green-900' : 'border-stone-300 bg-white text-stone-800'
          }`}
        >
          {live ? <Wifi size={18} aria-hidden="true" /> : <WifiOff size={18} aria-hidden="true" />}
          {live ? 'Live' : 'No live data'} · {timeAgo(latest, now)}
        </div>
      </div>

      {/* Title */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold">Live monitoring</h1>
        <span className="rounded-full bg-stone-200 px-3 py-0.5 text-xs font-semibold text-stone-800">Sample data</span>
        {import.meta.env.DEV && (
          <button
            onClick={() => seedSamplePatients()}
            className={`ml-auto min-h-11 rounded-lg border border-stone-300 bg-white px-3 text-sm font-semibold hover:bg-stone-50 ${focus}`}
          >
            Load sample data into emulator
          </button>
        )}
      </div>

      {loading && <p className="mt-6 text-stone-700">Loading…</p>}

      {!loading && patients.length === 0 && (
        <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-6 text-stone-800">
          No patients in the database yet. In development, click <b>Load sample data into emulator</b>.
        </div>
      )}

      {!loading && patients.length > 0 && (
        <>
          {/* High stress alert */}
          {topAlert && (
            <section
              aria-label="High stress alert"
              className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl border border-red-700 border-l-8 bg-red-50 p-4"
            >
              <TriangleAlert className="shrink-0 text-red-800" size={28} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-extrabold uppercase tracking-widest text-red-800">High stress alert</p>
                <p className="mt-0.5 text-lg font-extrabold text-red-950">{topAlert.name}</p>
                <p className="text-sm text-red-950">
                  Stress index {topAlert.stressIndex} (high from {HIGH_THRESHOLD}) · heart rate{' '}
                  {topAlert.current.heartRate} bpm · {timeAgo(topAlert.updatedAt, now)}
                  {high.length > 1 ? ` · ${high.length - 1} more high` : ''}
                </p>
              </div>
              <button
                onClick={() => setSelectedId(topAlert.id)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-ink px-5 font-bold text-white hover:bg-stone-800 ${focus}`}
              >
                <Eye size={18} aria-hidden="true" /> View trend
              </button>
            </section>
          )}

          {/* Summary */}
          <section aria-label="Summary" className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-stone-200 bg-white p-4">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wide text-stone-600">
                  {s.label}
                  <s.icon size={18} aria-hidden="true" className={s.tone} />
                </div>
                <div className={`mt-2 text-4xl font-extrabold tabular-nums ${s.tone}`}>{s.value}</div>
                <div className="mt-1 text-sm text-stone-600">{s.note}</div>
              </div>
            ))}
          </section>

          {/* Filters and display */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label="Filter patients" className="flex flex-wrap gap-2">
              {chips.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setFilter(c.key)}
                  aria-pressed={filter === c.key}
                  className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${focus} ${
                    filter === c.key ? 'border-ink bg-ink text-white' : 'border-stone-300 bg-white hover:bg-stone-50'
                  }`}
                >
                  {c.label} ({c.count})
                </button>
              ))}
            </div>
            <div role="group" aria-label="Display" className="flex rounded-xl border border-stone-300 bg-white p-1">
              {(
                [
                  { key: 'grid', label: 'Grid view', icon: LayoutGrid },
                  { key: 'list', label: 'List view', icon: List },
                ] as const
              ).map((v) => (
                <button
                  key={v.key}
                  onClick={() => setView(v.key)}
                  aria-pressed={view === v.key}
                  aria-label={v.label}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${focus} ${
                    view === v.key ? 'bg-ink text-white' : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <v.icon size={18} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          {/* Patients and details */}
          <div className="mt-5 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
            <div className="min-w-0">
              {visible.length === 0 && (
                <p className="rounded-2xl border border-stone-200 bg-white p-6 text-stone-700">
                  No patients match your search or filter.
                </p>
              )}

              {visible.length > 0 && view === 'grid' && (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:max-[1399px]:grid-cols-1">
                  {visible.map((p) => (
                    <PatientCard
                      key={p.id}
                      patient={p}
                      selected={p.id === selected?.id}
                      now={now}
                      onSelect={() => setSelectedId(p.id)}
                    />
                  ))}
                </div>
              )}

              {visible.length > 0 && view === 'list' && (
                <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
                  <table className="w-full min-w-160 text-left text-sm">
                    <caption className="sr-only">Patients and their latest readings</caption>
                    <thead className="bg-stone-100 text-xs font-bold text-stone-700">
                      <tr>
                        <th scope="col" className="whitespace-nowrap px-3 py-3">Patient</th>
                        <th scope="col" className="whitespace-nowrap px-3 py-3">Stress</th>
                        <th scope="col" className="whitespace-nowrap px-3 py-3">HR (bpm)</th>
                        <th scope="col" className="whitespace-nowrap px-3 py-3">HRV (ms)</th>
                        <th scope="col" className="whitespace-nowrap px-3 py-3">SpO₂ (%)</th>
                        <th scope="col" className="whitespace-nowrap px-3 py-3">EDA (µS)</th>
                        <th scope="col" className="whitespace-nowrap px-3 py-3">Battery</th>
                        <th scope="col" className="hidden whitespace-nowrap px-3 py-3 2xl:table-cell">Updated</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visible.map((p) => (
                        <tr
                          key={p.id}
                          className={`border-t border-stone-200 ${p.id === selected?.id ? 'bg-orange-50' : ''}`}
                        >
                          <th scope="row" className="px-3 py-1">
                            <button
                              onClick={() => setSelectedId(p.id)}
                              aria-pressed={p.id === selected?.id}
                              className={`min-h-11 whitespace-nowrap rounded font-bold underline-offset-2 hover:underline ${focus}`}
                            >
                              {p.name}
                            </button>
                          </th>
                          <td className="px-3 py-2">
                            <StressBadge level={p.stress} />
                          </td>
                          <td className="px-3 py-2 tabular-nums">{p.current.heartRate}</td>
                          <td className="px-3 py-2 tabular-nums">{p.current.hrv}</td>
                          <td className="px-3 py-2 tabular-nums">{p.current.spo2}</td>
                          <td className="px-3 py-2 tabular-nums">{p.current.eda.toFixed(1)}</td>
                          <td className={`whitespace-nowrap px-3 py-2 ${p.battery < LOW_BATTERY_PERCENT ? 'font-bold text-amber-800' : ''}`}>
                            {p.battery}%{p.battery < LOW_BATTERY_PERCENT ? ' · Low' : ''}
                          </td>
                          <td className="hidden whitespace-nowrap px-3 py-2 text-stone-600 2xl:table-cell">{timeAgo(p.updatedAt, now)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {selected && (
              <div className="xl:sticky xl:top-6 xl:self-start">
                <PatientDetail patient={selected} now={now} />
              </div>
            )}
          </div>
        </>
      )}

      <p className="mt-8 text-xs text-stone-600">
        Sample values for design only. PulSense is a decision-support indicator and does not diagnose or replace
        staff judgment.
      </p>
    </AppLayout>
  )
}
