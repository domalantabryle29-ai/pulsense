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
  {
    id: 'p04',
    name: 'Patient 04',
    deviceId: 'W-04',
    battery: 91,
    stress: 'low',
    current: { heartRate: 70, hrv: 52, spo2: 98, eda: 1.6 },
    trend: [18, 20, 19, 22, 21, 20, 18, 19, 21, 20],
  },
  {
    id: 'p05',
    name: 'Patient 05',
    deviceId: 'W-05',
    battery: 55,
    stress: 'low',
    current: { heartRate: 68, hrv: 62, spo2: 99, eda: 1.2 },
    trend: [15, 14, 16, 15, 17, 16, 15, 14, 16, 15],
  },
  {
    id: 'p06',
    name: 'Patient 06',
    deviceId: 'W-06',
    battery: 79,
    stress: 'moderate',
    current: { heartRate: 84, hrv: 41, spo2: 98, eda: 3.2 },
    trend: [30, 33, 37, 41, 44, 46, 45, 47, 48, 46],
  },
  {
    id: 'p07',
    name: 'Patient 07',
    deviceId: 'W-07',
    battery: 95,
    stress: 'low',
    current: { heartRate: 69, hrv: 57, spo2: 99, eda: 1.1 },
    trend: [20, 19, 21, 18, 20, 19, 18, 20, 19, 18],
  },
  {
    id: 'p08',
    name: 'Patient 08',
    deviceId: 'W-08',
    battery: 84,
    stress: 'moderate',
    current: { heartRate: 92, hrv: 36, spo2: 97, eda: 3.4 },
    trend: [38, 42, 45, 50, 53, 55, 52, 54, 56, 53],
  },
]