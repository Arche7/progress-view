export type SetEntry = {
  day: string
  kg: number
  reps: number
  done: boolean
}

// The journal sends ISO calendar dates. Timed events must be normalized before calling.
export function bestByDay(entries: SetEntry[], kg: number, days: number) {
  if (!Number.isInteger(days) || days < 1) return []
  const best = new Map<string, number>()
  for (const entry of entries) {
    if (!entry.done || entry.kg !== kg) continue
    if (!Number.isInteger(entry.reps) || entry.reps <= 0) continue
    best.set(entry.day, Math.max(entry.reps, best.get(entry.day) ?? 0))
  }
  return [...best.keys()].sort().slice(-days).map(day => ({ day, reps: best.get(day)! }))
}
