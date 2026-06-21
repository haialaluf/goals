import type { Level } from '../types'

export interface LevelMeta {
  label: string
  stripe: string
  edge: string
  tint: string
}

export const LEVEL_META: Record<Level, LevelMeta> = {
  goal: {
    label: 'GOAL',
    stripe: 'oklch(0.6 0.2 25)',
    edge: 'oklch(0.82 0.09 25)',
    tint: 'oklch(0.965 0.022 25)',
  },
  subgoal: {
    label: 'SUB-GOAL',
    stripe: 'oklch(0.52 0.16 288)',
    edge: 'oklch(0.8 0.08 288)',
    tint: 'oklch(0.965 0.022 288)',
  },
  task: {
    label: 'TASK',
    stripe: 'oklch(0.6 0.12 192)',
    edge: 'oklch(0.82 0.07 192)',
    tint: 'oklch(0.965 0.022 192)',
  },
}

/** The level a new child gets when nested under a node of the given level. */
export function childLevel(parentLevel: Level | null): Level {
  if (parentLevel === null) return 'goal'
  if (parentLevel === 'goal') return 'subgoal'
  return 'task'
}

export function addChildLabel(level: Level): string {
  return level === 'task' ? 'Add subtask' : 'Add sub-goal'
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function parse(iso: string): Date | null {
  if (!iso) return null
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d)
}

export function formatShort(iso: string): string {
  const d = parse(iso)
  if (!d) return 'No date'
  return `${MONTHS[d.getMonth()]} ${d.getDate()}`
}

export function formatFull(iso: string): string {
  const d = parse(iso)
  if (!d) return 'No date'
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`
}

export function daysLeft(iso: string): number | null {
  const d = parse(iso)
  if (!d) return null
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.round((d.getTime() - today.getTime()) / 86_400_000)
}

export function statusOf(progress: number): string {
  if (progress <= 0) return 'Not started'
  if (progress >= 100) return 'Done'
  return 'In progress'
}

export function todayISO(): string {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export function uid(): string {
  return (
    crypto.randomUUID?.() ??
    `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
  )
}
