import type { Reading, StressLevel } from '../types'

// Shape of the sample patients used to fill the local emulator
export interface SamplePatient {
  id: string
  name: string
  deviceId: string
  battery: number // %
  stress: StressLevel
  current: Reading
  trend: number[] // sample stress index, oldest to newest, 3 minutes apart
}

// Sample values for design only. Real data will come from the wristbands.
export const patients: SamplePatient[] = [
  {
    id: 'p01',
    name: 'Patient 01',
    deviceId: 'W-01',
    battery: 82,
    stress: 'low',
    current: { heartRate: 72, hrv: 48, spo2: 98, eda: 2.1 },
    trend: [22, 24, 21, 25, 23, 22, 20, 24, 23, 22],
  },
  {
    id: 'p02',
    name: 'Patient 02',
    deviceId: 'W-02',
    battery: 64,
    stress: 'high',
    current: { heartRate: 104, hrv: 22, spo2: 97, eda: 7.8 },
    trend: [40, 45, 43, 52, 58, 64, 71, 78, 84, 90],
  },
  {
    id: 'p03',
    name: 'Patient 03',
    deviceId: 'W-03',
    battery: 18,
    stress: 'moderate',
    current: { heartRate: 88, hrv: 35, spo2: 96, eda: 4.6 },
    trend: [35, 38, 40, 44, 46, 48, 47, 50, 52, 51],
  },
]