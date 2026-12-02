export type StressLevel = 'low' | 'moderate' | 'high'

export interface Reading {
  heartRate: number // bpm
  hrv: number // ms
  spo2: number // %
  eda: number // microsiemens
}

export interface Patient {
  id: string
  name: string
  deviceId: string
  battery: number // %
  stress: StressLevel
  stressIndex: number // 0-100
  current: Reading
  updatedAt: Date | null // when the latest reading arrived
}

// One saved reading in a patient's history
export interface HistoryPoint extends Reading {
  id: string
  timestamp: Date
  stress: StressLevel
  stressIndex: number
}