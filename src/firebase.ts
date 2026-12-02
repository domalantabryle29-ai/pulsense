import { initializeApp } from 'firebase/app'
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore'
import { getAuth, connectAuthEmulator } from 'firebase/auth'

// Placeholder config for the local emulator.
// The real project's config replaces this when we move online.
const app = initializeApp({
  projectId: 'demo-pulsense', // must match the emulator's --project value
  apiKey: 'demo-key',
})

export const db = getFirestore(app)
export const auth = getAuth(app)

// Only connect to the emulator when running on your own computer
if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
}