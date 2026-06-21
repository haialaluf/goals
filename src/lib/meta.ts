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

// --- Auto-layout -----------------------------------------------------------
// Tidy-tree layout: each level becomes a column (left → right), every node
// gets equal vertical spacing, and parents are centred over their children.
const ARRANGE_X0 = 60 // left margin of the first column
const ARRANGE_Y0 = 60 // top margin
const ARRANGE_COL = 332 // horizontal gap between levels
const ARRANGE_ROW = 132 // vertical gap between sibling rows

interface Positioned {
  id: string
  parentId: string | null
  x: number
  y: number
}

/**
 * Returns new x/y for every node so the goal tree is laid out with equal
 * spacing and columns by depth. Order of roots/children follows current y,
 * so a manual ordering is preserved while spacing is normalised.
 */
export function arrangeLayout<T extends Positioned>(nodes: T[]): Record<string, { x: number; y: number }> {
  const byParent = new Map<string | null, T[]>()
  for (const n of nodes) {
    const key = n.parentId
    const list = byParent.get(key) ?? []
    list.push(n)
    byParent.set(key, list)
  }
  // Keep existing visual order (top → bottom) within each sibling group.
  for (const list of byParent.values()) list.sort((a, b) => a.y - b.y || a.x - b.x)

  const pos: Record<string, { x: number; y: number }> = {}
  let nextLeafRow = 0

  const place = (node: T, depth: number): number => {
    const x = ARRANGE_X0 + depth * ARRANGE_COL
    const children = byParent.get(node.id) ?? []
    let y: number
    if (children.length === 0) {
      y = ARRANGE_Y0 + nextLeafRow * ARRANGE_ROW
      nextLeafRow += 1
    } else {
      const childYs = children.map((c) => place(c, depth + 1))
      y = (childYs[0] + childYs[childYs.length - 1]) / 2
    }
    pos[node.id] = { x, y }
    return y
  }

  const roots = byParent.get(null) ?? []
  for (const root of roots) place(root, 0)

  return pos
}
