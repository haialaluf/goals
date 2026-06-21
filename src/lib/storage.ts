import type { Goal } from '../types'

const KEY = 'goals.board.v1'

export const SEED_GOALS: Goal[] = [
  { id: 'g1', parentId: null, level: 'goal', title: 'Run a half marathon', desc: 'Cross the finish line of a 21 km race feeling strong.', due: '2026-10-12', created: '2026-04-02', progress: 38, x: 60, y: 250 },
  { id: 'sg1', parentId: 'g1', level: 'subgoal', title: 'Build base mileage', desc: 'Steady weekly volume without picking up an injury.', due: '2026-08-03', created: '2026-04-02', progress: 62, x: 392, y: 70 },
  { id: 'sg2', parentId: 'g1', level: 'subgoal', title: 'Strength & mobility', desc: 'Support the legs and stay durable through training.', due: '2026-09-01', created: '2026-04-05', progress: 30, x: 392, y: 250 },
  { id: 'sg3', parentId: 'g1', level: 'subgoal', title: 'Race logistics', desc: 'Everything off the road sorted out early.', due: '2026-09-28', created: '2026-04-10', progress: 15, x: 392, y: 430 },
  { id: 't1', parentId: 'sg1', level: 'task', title: 'Run 3× per week', desc: 'Two easy runs, one tempo.', due: '2026-06-28', created: '2026-04-03', progress: 80, x: 724, y: 60 },
  { id: 't2', parentId: 'sg1', level: 'task', title: 'Hit a 20 km long run', desc: 'Build up by 2 km each week.', due: '2026-07-26', created: '2026-04-03', progress: 25, x: 724, y: 188 },
  { id: 't3', parentId: 'sg2', level: 'task', title: 'Gym 2× per week', desc: 'Squats, lunges, core work.', due: '2026-07-05', created: '2026-04-06', progress: 45, x: 724, y: 320 },
  { id: 't4', parentId: 'sg3', level: 'task', title: 'Register for the race', desc: 'Book before the early-bird window closes.', due: '2026-06-24', created: '2026-04-10', progress: 0, x: 724, y: 452 },
]

export function loadGoals(): Goal[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw === null) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as Goal[]
  } catch {
    return []
  }
}

export function saveGoals(goals: Goal[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(goals))
  } catch {
    // ignore quota / serialization errors
  }
}
