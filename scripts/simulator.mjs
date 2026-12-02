// PulSense reading simulator (development only)
// Sends fake, changing readings to the LOCAL Firestore emulator,
// so the dashboard can be tested without a wristband.
// The stress formula below is a placeholder for demonstration, not a validated method.
import net from 'node:net'
import { initializeApp } from 'firebase-admin/app'
import { getFirestore, FieldValue } from 'firebase-admin/firestore'

const EMULATOR_HOST = '127.0.0.1'
const EMULATOR_PORT = 8080
const PROJECT_ID = 'demo-pulsense'
const TICK_MS = 3000 // how often the latest reading is updated
const HISTORY_EVERY_TICKS = 5 // save a history record every 5th tick (every 15 s)

// Point the Admin SDK at the emulator so it can never reach a real project
process.env.FIRESTORE_EMULATOR_HOST = `${EMULATOR_HOST}:${EMULATOR_PORT}`

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
const rand = (min, max) => min + Math.random() * (max - min)
const pick = (list) => list[Math.floor(Math.random() * list.length)]

// Turns a 0-100 "arousal" level into typical readings (before sensor noise)
function readingsFor(arousal) {
  const a = arousal / 100
  return {
    heartRate: 60 + a * 50, // 60 to 110 bpm
    hrv: 65 - a * 45, // 65 to 20 ms
    spo2: 98 - a * 2, // 98 to 96 %
    eda: 1.5 + a * 7, // 1.5 to 8.5 microsiemens
  }
}

// Adds a little sensor noise and rounds the values
function addNoise(r) {
  return {
    heartRate: Math.round(clamp(r.heartRate + rand(-2, 2), 45, 140)),
    hrv: Math.round(clamp(r.hrv + rand(-3, 3), 10, 90)),
    spo2: Math.round(clamp(r.spo2 + rand(-0.5, 0.5), 90, 100)),
    eda: Math.round(clamp(r.eda + rand(-0.3, 0.3), 0.5, 12) * 10) / 10,
  }
}

// Placeholder stress index (0-100) worked out from the readings
function stressIndex(r) {
  const hr = clamp((r.heartRate - 55) / (120 - 55), 0, 1)
  const hrv = clamp((r.hrv - 15) / (70 - 15), 0, 1)
  const eda = clamp((r.eda - 1) / (10 - 1), 0, 1)
  return Math.round((0.4 * hr + 0.35 * (1 - hrv) + 0.25 * eda) * 100)
}

// Same bands as the dashboard (src/stress.ts): high starts at 70, moderate at 40
function stressLevel(index) {
  if (index >= 70) return 'high'
  if (index >= 40) return 'moderate'
  return 'low'
}

function emulatorIsUp() {
  return new Promise((resolve) => {
    const socket = net.connect(EMULATOR_PORT, EMULATOR_HOST)
    socket.once('connect', () => {
      socket.destroy()
      resolve(true)
    })
    socket.once('error', () => resolve(false))
  })
}

async function main() {
  if (!(await emulatorIsUp())) {
    console.error(`Cannot reach the Firestore emulator at ${EMULATOR_HOST}:${EMULATOR_PORT}.`)
    console.error('Start it first: firebase emulators:start --project demo-pulsense')
    process.exit(1)
  }

  initializeApp({ projectId: PROJECT_ID })
  const db = getFirestore()

  const snapshot = await db.collection('patients').get()
  if (snapshot.empty) {
    console.error('No patients found. Open the dashboard and click "Load sample data into emulator" first.')
    process.exit(1)
  }

  const sims = snapshot.docs.map((doc) => {
    const p = doc.data()
    const start = typeof p.stressIndex === 'number' ? p.stressIndex : 40
    return {
      ref: doc.ref,
      name: p.name,
      battery: p.battery ?? 100,
      arousal: start,
      target: start,
      nextTargetAt: 0,
    }
  })

  console.log(`Simulating ${sims.length} patients every ${TICK_MS / 1000} s.`)
  console.log(`History is saved every ${(TICK_MS * HISTORY_EVERY_TICKS) / 1000} s. Press Ctrl+C to stop.\n`)

  let tick = 0
  const timer = setInterval(async () => {
    tick += 1
    const saveHistory = tick % HISTORY_EVERY_TICKS === 0

    const writes = sims.map((s) => {
      // Every 30-90 seconds, pick a new calm, moderate or stressed target
      if (Date.now() >= s.nextTargetAt) {
        s.target = clamp(pick([15, 25, 40, 55, 70, 85]) + rand(-5, 5), 0, 100)
        s.nextTargetAt = Date.now() + rand(30000, 90000)
      }

      // Move gradually towards the target, with a little random drift
      s.arousal = clamp(s.arousal + (s.target - s.arousal) * 0.25 + rand(-3, 3), 0, 100)

      const current = addNoise(readingsFor(s.arousal))
      const index = stressIndex(current)
      const stress = stressLevel(index)
      if (tick % 20 === 0) s.battery = Math.max(5, s.battery - 1) // slow battery drain

      console.log(
        `${s.name.padEnd(12)} HR ${String(current.heartRate).padStart(3)}  HRV ${String(current.hrv).padStart(2)}  ` +
          `SpO2 ${current.spo2}  EDA ${current.eda.toFixed(1)}  stress ${stress} (${index})` +
          (saveHistory ? '  [saved to history]' : ''),
      )

      // 1) The patient document always holds the latest reading
      const jobs = [
        s.ref.update({
          current,
          stress,
          stressIndex: index,
          battery: s.battery,
          updatedAt: FieldValue.serverTimestamp(),
        }),
      ]

      // 2) Every few ticks, also keep a copy in the history subcollection
      if (saveHistory) {
        jobs.push(
          s.ref.collection('readings').add({
            ...current,
            stress,
            stressIndex: index,
            timestamp: FieldValue.serverTimestamp(),
          }),
        )
      }
      return Promise.all(jobs)
    })

    try {
      await Promise.all(writes)
    } catch (err) {
      console.error('Write failed:', err.message)
    }
    console.log('')
  }, TICK_MS)

  process.on('SIGINT', () => {
    clearInterval(timer)
    console.log('\nSimulator stopped.')
    process.exit(0)
  })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
