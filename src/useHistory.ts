import { useEffect, useState } from 'react'
import { subscribeToHistory } from './patientsService'
import type { HistoryPoint } from './types'

const EMPTY: HistoryPoint[] = []

// Live list of a patient's most recent saved readings, oldest first
export function useHistory(patientId: string | undefined, max = 120): HistoryPoint[] {
  const [state, setState] = useState<{ id: string; max: number; points: HistoryPoint[] }>({
    id: '',
    max,
    points: EMPTY,
  })

  useEffect(() => {
    if (!patientId) return
    return subscribeToHistory(patientId, (points) => setState({ id: patientId, max, points }), max)
  }, [patientId, max])

  return state.id === patientId && state.max === max ? state.points : EMPTY
}