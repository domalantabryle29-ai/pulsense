import type { StressLevel } from './types'

// Placeholder thresholds. The real values will be agreed with the facility.
export const MODERATE_THRESHOLD = 40
export const HIGH_THRESHOLD = 70

// A device with a battery below this percentage is flagged as low
export const LOW_BATTERY_PERCENT = 20

export function stressLevel(index: number): StressLevel {
  if (index >= HIGH_THRESHOLD) return 'high'
  if (index >= MODERATE_THRESHOLD) return 'moderate'
  return 'low'
}