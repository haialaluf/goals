import { Handle, Position, type NodeProps } from '@xyflow/react'
import type { Goal } from '../types'
import { LEVEL_META, formatShort, daysLeft } from '../lib/meta'

export interface GoalNodeData {
  goal: Goal
  showProgress: boolean
  showDesc: boolean
  [key: string]: unknown
}

const HANDLE_STYLE: React.CSSProperties = {
  opacity: 0,
  width: 1,
  height: 1,
  border: 'none',
  background: 'transparent',
  pointerEvents: 'none',
}

export default function GoalNodeCard({ data, selected }: NodeProps) {
  const { goal, showProgress, showDesc } = data as GoalNodeData
  const m = LEVEL_META[goal.level]
  const left = daysLeft(goal.due)
  const soon = left !== null && left <= 14
  const dueColor = soon ? 'oklch(0.52 0.19 28)' : 'oklch(0.46 0.012 70)'
  const dueBg = soon ? 'oklch(0.95 0.045 32)' : 'oklch(0.955 0.004 80)'

  return (
    <div
      style={{
        width: 230,
        background: '#fff',
        border: '1px solid oklch(0.9 0.004 80)',
        borderLeft: `4px solid ${m.stripe}`,
        borderRadius: 12,
        boxShadow: selected
          ? `0 0 0 2.5px ${m.stripe}, 0 16px 36px -12px rgba(30,22,18,.3)`
          : '0 1px 2px rgba(30,22,18,.05), 0 8px 18px -12px rgba(30,22,18,.22)',
        padding: '11px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        cursor: 'pointer',
        transition: 'box-shadow .12s, transform .12s',
      }}
    >
      <Handle type="target" position={Position.Left} style={HANDLE_STYLE} isConnectable={false} />
      <Handle type="source" position={Position.Right} style={HANDLE_STYLE} isConnectable={false} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span
          style={{
            fontFamily: "'IBM Plex Mono',monospace",
            fontSize: 9.5,
            letterSpacing: '.13em',
            fontWeight: 500,
            color: m.stripe,
          }}
        >
          {m.label}
        </span>
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: m.stripe, opacity: 0.9 }} />
      </div>

      <div
        style={{
          fontFamily: "'Space Grotesk',sans-serif",
          fontWeight: 600,
          fontSize: 14.5,
          lineHeight: 1.2,
          color: 'oklch(0.26 0.012 70)',
        }}
      >
        {goal.title || 'Untitled'}
      </div>

      {showDesc && goal.desc && (
        <div
          style={{
            fontSize: 12,
            lineHeight: 1.35,
            color: 'oklch(0.55 0.012 75)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 1,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {goal.desc}
        </div>
      )}

      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span
          style={{
            fontFamily: "'IBM Plex Mono',monospace",
            fontSize: 10.5,
            fontWeight: 500,
            color: dueColor,
            background: dueBg,
            padding: '3px 7px',
            borderRadius: 6,
            whiteSpace: 'nowrap',
          }}
        >
          {formatShort(goal.due)}
        </span>
        {showProgress && (
          <>
            <div
              style={{
                flex: 1,
                height: 6,
                borderRadius: 99,
                background: 'oklch(0.93 0.004 80)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{ height: '100%', width: `${goal.progress}%`, background: m.stripe, borderRadius: 99 }}
              />
            </div>
            <span
              style={{
                fontFamily: "'IBM Plex Mono',monospace",
                fontSize: 10,
                color: 'oklch(0.62 0.01 80)',
                width: 26,
                textAlign: 'right',
              }}
            >
              {goal.progress}%
            </span>
          </>
        )}
      </div>
    </div>
  )
}
