import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  BackgroundVariant,
  useReactFlow,
  type Node,
  type Edge,
  type NodeChange,
  type NodeTypes,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import type { Goal } from './types'
import { loadGoals, saveGoals, SEED_GOALS } from './lib/storage'
import { LEVEL_META, arrangeLayout, childLevel, todayISO, uid } from './lib/meta'
import GoalNodeCard, { type GoalNodeData } from './components/GoalNodeCard'
import TopBar from './components/TopBar'
import DetailPanel from './components/DetailPanel'
import CreateModal, { type CreatePayload } from './components/CreateModal'
import ZoomControls from './components/ZoomControls'

const nodeTypes: NodeTypes = { goal: GoalNodeCard }
const SHOW_PROGRESS = true
const SHOW_DESC = true

function Board() {
  const [goals, setGoals] = useState<Goal[]>(() => loadGoals())
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState<{ open: boolean; parentId: string | null }>({
    open: false,
    parentId: null,
  })

  useEffect(() => {
    saveGoals(goals)
  }, [goals])

  const byId = useMemo(() => {
    const map: Record<string, Goal> = {}
    goals.forEach((g) => (map[g.id] = g))
    return map
  }, [goals])

  const q = query.trim().toLowerCase()
  const matches = useCallback(
    (g: Goal) => !q || g.title.toLowerCase().includes(q) || g.desc.toLowerCase().includes(q),
    [q],
  )

  const rfNodes: Node<GoalNodeData>[] = useMemo(
    () =>
      goals.map((g) => ({
        id: g.id,
        type: 'goal',
        position: { x: g.x, y: g.y },
        data: { goal: g, showProgress: SHOW_PROGRESS, showDesc: SHOW_DESC },
        selected: g.id === selectedId,
        style: { opacity: matches(g) ? 1 : 0.32, transition: 'opacity .15s' },
      })),
    [goals, selectedId, matches],
  )

  const rfEdges: Edge[] = useMemo(
    () =>
      goals
        .filter((g) => g.parentId && byId[g.parentId])
        .map((g) => {
          const m = LEVEL_META[g.level]
          const active = !!selectedId && (g.id === selectedId || g.parentId === selectedId)
          return {
            id: `${g.parentId}-${g.id}`,
            source: g.parentId as string,
            target: g.id,
            type: 'default',
            style: {
              stroke: active ? m.stripe : m.edge,
              strokeWidth: active ? 2.5 : 2,
              opacity: selectedId && !active ? 0.4 : 1,
            },
          }
        }),
    [goals, byId, selectedId],
  )

  const onNodesChange = useCallback((changes: NodeChange[]) => {
    const moves = changes.filter(
      (c): c is Extract<NodeChange, { type: 'position' }> => c.type === 'position' && !!c.position,
    )
    if (!moves.length) return
    setGoals((prev) =>
      prev.map((g) => {
        const mv = moves.find((m) => m.id === g.id)
        return mv && mv.position ? { ...g, x: mv.position.x, y: mv.position.y } : g
      }),
    )
  }, [])

  const { fitView } = useReactFlow()
  const arrange = useCallback(() => {
    setGoals((prev) => {
      const pos = arrangeLayout(prev)
      return prev.map((g) => (pos[g.id] ? { ...g, x: pos[g.id].x, y: pos[g.id].y } : g))
    })
    queueMicrotask(() => fitView({ padding: 0.2, duration: 400 }))
  }, [fitView])

  const patchSelected = useCallback(
    (patch: Partial<Goal>) => {
      if (!selectedId) return
      setGoals((prev) => prev.map((g) => (g.id === selectedId ? { ...g, ...patch } : g)))
    },
    [selectedId],
  )

  const createGoal = useCallback(
    ({ title, desc, due, parentId }: CreatePayload) => {
      setGoals((prev) => {
        const parent = parentId ? prev.find((g) => g.id === parentId) ?? null : null
        const level = childLevel(parent?.level ?? null)
        let x: number, y: number
        if (parent) {
          const siblings = prev.filter((g) => g.parentId === parent.id).length
          x = parent.x + 332
          y = parent.y + siblings * 128
        } else {
          const tops = prev.filter((g) => g.parentId === null).length
          x = 60
          y = 60 + tops * 200
        }
        const next: Goal = {
          id: uid(),
          parentId: parentId ?? null,
          level,
          title,
          desc,
          due,
          created: todayISO(),
          progress: 0,
          x,
          y,
        }
        queueMicrotask(() => setSelectedId(next.id))
        return [...prev, next]
      })
      setModal({ open: false, parentId: null })
    },
    [],
  )

  const duplicateSelected = useCallback(() => {
    if (!selectedId) return
    setGoals((prev) => {
      const src = prev.find((g) => g.id === selectedId)
      if (!src) return prev
      const copy: Goal = {
        ...src,
        id: uid(),
        title: `${src.title} copy`,
        created: todayISO(),
        x: src.x + 28,
        y: src.y + 28,
      }
      queueMicrotask(() => setSelectedId(copy.id))
      return [...prev, copy]
    })
  }, [selectedId])

  const deleteSelected = useCallback(() => {
    if (!selectedId) return
    setGoals((prev) => {
      const remove = new Set<string>([selectedId])
      let grew = true
      while (grew) {
        grew = false
        for (const g of prev) {
          if (g.parentId && remove.has(g.parentId) && !remove.has(g.id)) {
            remove.add(g.id)
            grew = true
          }
        }
      }
      return prev.filter((g) => !remove.has(g.id))
    })
    setSelectedId(null)
  }, [selectedId])

  const selected = selectedId ? byId[selectedId] ?? null : null
  const selectedChildren = useMemo(
    () => (selected ? goals.filter((g) => g.parentId === selected.id) : []),
    [goals, selected],
  )
  const parentTitle = selected?.parentId
    ? byId[selected.parentId]?.title ?? 'top-level goal'
    : 'top-level goal'

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'IBM Plex Sans',sans-serif",
        color: 'oklch(0.26 0.012 70)',
        background: 'oklch(0.985 0.003 85)',
      }}
    >
      <TopBar
        query={query}
        onQuery={setQuery}
        onNewGoal={() => setModal({ open: true, parentId: null })}
        onArrange={arrange}
        canArrange={goals.length > 0}
      />

      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <ReactFlow
          nodes={rfNodes}
          edges={rfEdges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onNodeClick={(_, node) => setSelectedId(node.id)}
          onPaneClick={() => setSelectedId(null)}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.3}
          maxZoom={2}
          nodesConnectable={false}
          proOptions={{ hideAttribution: true }}
        >
          <Background variant={BackgroundVariant.Dots} gap={22} size={1.2} color="oklch(0.9 0.005 85)" />
          <ZoomControls />
        </ReactFlow>

        {goals.length === 0 && <EmptyState onNew={() => setModal({ open: true, parentId: null })} onSeed={() => setGoals(SEED_GOALS)} />}

        {selected && (
          <DetailPanel
            goal={selected}
            parentTitle={parentTitle}
            children={selectedChildren}
            onChange={patchSelected}
            onSelect={setSelectedId}
            onAddChild={() => setModal({ open: true, parentId: selected.id })}
            onDuplicate={duplicateSelected}
            onDelete={deleteSelected}
            onClose={() => setSelectedId(null)}
          />
        )}
      </div>

      {modal.open && (
        <CreateModal
          goals={goals}
          initialParentId={modal.parentId}
          onCreate={createGoal}
          onClose={() => setModal({ open: false, parentId: null })}
        />
      )}
    </div>
  )
}

function EmptyState({ onNew, onSeed }: { onNew: () => void; onSeed: () => void }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 24,
        pointerEvents: 'none',
      }}
    >
      <svg width="168" height="116" viewBox="0 0 168 116" style={{ marginBottom: 26 }}>
        <line x1="42" y1="58" x2="110" y2="30" stroke="oklch(0.85 0.03 25)" strokeWidth="2" />
        <line x1="42" y1="58" x2="110" y2="86" stroke="oklch(0.85 0.03 288)" strokeWidth="2" />
        <circle cx="42" cy="58" r="15" fill="#fff" stroke="oklch(0.6 0.2 25)" strokeWidth="2.5" />
        <circle cx="120" cy="30" r="11" fill="#fff" stroke="oklch(0.55 0.16 288)" strokeWidth="2.5" />
        <circle cx="120" cy="86" r="11" fill="#fff" stroke="oklch(0.6 0.12 192)" strokeWidth="2.5" />
      </svg>
      <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 23, margin: '0 0 9px', color: 'oklch(0.26 0.012 70)' }}>
        Map out your first goal
      </h2>
      <p style={{ fontSize: 14, lineHeight: 1.5, color: 'oklch(0.54 0.012 75)', maxWidth: 340, margin: '0 0 22px' }}>
        Goals branch into sub-goals and tasks on an infinite board. Start with one thing you want to achieve.
      </p>
      <div style={{ display: 'flex', gap: 12, pointerEvents: 'auto' }}>
        <button onClick={onNew} className="gx-primary" style={emptyBtn}>
          <span style={{ fontSize: 17, lineHeight: 1 }}>+</span> New goal
        </button>
        <button onClick={onSeed} className="gx-secondary" style={emptySeedBtn}>
          Load sample goals
        </button>
      </div>
    </div>
  )
}

const emptyBtn: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  height: 40,
  padding: '0 18px',
  border: 'none',
  borderRadius: 10,
  background: 'oklch(0.6 0.2 25)',
  color: '#fff',
  fontFamily: "'IBM Plex Sans',sans-serif",
  fontSize: 14,
  fontWeight: 600,
  cursor: 'pointer',
  boxShadow: '0 3px 10px -2px oklch(0.6 0.2 25 / .5)',
}
const emptySeedBtn: React.CSSProperties = {
  height: 40,
  padding: '0 16px',
  border: '1px solid oklch(0.9 0.004 80)',
  borderRadius: 10,
  background: '#fff',
  color: 'oklch(0.42 0.012 70)',
  fontFamily: "'IBM Plex Sans',sans-serif",
  fontSize: 14,
  fontWeight: 500,
  cursor: 'pointer',
}

export default function App() {
  return (
    <ReactFlowProvider>
      <Board />
    </ReactFlowProvider>
  )
}
