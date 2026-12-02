// A device counts as online if it sent a reading within this many milliseconds
export const ONLINE_WINDOW_MS = 30_000

export function isOnline(date: Date | null, now: number): boolean {
  return date !== null && now - date.getTime() < ONLINE_WINDOW_MS
}

export function timeAgo(date: Date | null, now: number): string {
  if (!date) return 'no data yet'
  const seconds = Math.max(0, Math.round((now - date.getTime()) / 1000))
  if (seconds < 60) return `${seconds} s ago`
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes} min ago`
  return `${Math.floor(minutes / 60)} h ago`
}