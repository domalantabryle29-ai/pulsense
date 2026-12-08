import { collection, doc, limit, onSnapshot, orderBy, query, Timestamp, writeBatch } from 'firebase/firestore'
import { db } from './firebase'
import { patients as samplePatients } from './data/sampleData'
import { stressLevel } from './stress'
import type { HistoryPoint, Patient } from './types'

const patientsCol = collection(db, 'patients')

// About 30 minutes of history at one saved reading every 15 seconds
const HISTORY_LIMIT = 120

// Copies the sample patients, plus about 30 minutes of sample history, into Firestore.
// For local testing only.
export async function seedSamplePatients() {
  const now = Date.now()

  for (const p of samplePatients) {
    const batch = writeBatch(db)
    const latest = p.trend[p.trend.length - 1]

    // The patient document holds the latest reading
    batch.set(doc(patientsCol, p.id), {
      name: p.name,
      deviceId: p.deviceId,
      battery: p.battery,
      stress: p.stress,
      stressIndex: latest,
      current: p.current,
      updatedAt: Timestamp.fromMillis(now),
    })

    // The readings subcollection holds the history
    p.trend.forEach((value, i) => {
      const minutesAgo = (p.trend.length - 1 - i) * 3
      batch.set(doc(db, 'patients', p.id, 'readings', `seed-${i}`), {
        ...p.current,
        stress: stressLevel(value),
        stressIndex: value,
        timestamp: Timestamp.fromMillis(now - minutesAgo * 60_000),
      })
    })

    await batch.commit()
  }
}

// Calls back every time a patient's latest reading changes
export function subscribeToPatients(callback: (patients: Patient[]) => void) {
  return onSnapshot(patientsCol, (snapshot) => {
    const list = snapshot.docs.map((d) => {
      const data = d.data()
      return { ...data, id: d.id, updatedAt: data.updatedAt?.toDate() ?? null } as Patient
    })
    list.sort((a, b) => a.name.localeCompare(b.name))
    callback(list)
  })
}

// Calls back with a patient's most recent saved readings, oldest first
export function subscribeToHistory(
  patientId: string,
  callback: (points: HistoryPoint[]) => void,
  max: number = HISTORY_LIMIT,
) {
  const q = query(collection(db, 'patients', patientId, 'readings'), orderBy('timestamp', 'desc'), limit(max))
  return onSnapshot(q, (snapshot) => {
    const points = snapshot.docs
      .filter((d) => d.data().timestamp)
      .map((d) => {
        const data = d.data()
        return { ...data, id: d.id, timestamp: data.timestamp.toDate() } as HistoryPoint
      })
      .reverse()
    callback(points)
  })
}