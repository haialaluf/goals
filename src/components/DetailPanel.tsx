import type { Goal } from '../types'
import {
  LEVEL_META,
  formatFull,
  daysLeft,
  statusOf,
  addChildLabel,
} from '../lib/meta'

interface Props {
  goal: Goal
  parentTitle: string
  children: Goal[]
  onChange: (patch: Partial<Goal>) => void
  onSelect: (id: string) => void
  onAddChild: () => void
  onDuplicate: () => void
  onDelete: () => void
  onClose: () => void
}

const labelCss: React.CSSProperties = {
  fontSize: 10.5,
  fontWeight: 600,
  letterSpacing: '.04em',
  textTransform: 'uppercase',
  color: 'oklch(0.64 0.01 80)',
  marginBottom: 5,
}

export default function DetailPanel({
  goal,
  parentTitle,
  children,
  onChange,
  onSelect,
  onAddChild,
  onDuplicate,
  onDelete,
  onClose,
}: Props) {
  const m = LEVEL_META[goal.level]
  const left = daysLeft(goal.due)

  return (
    <aside
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        width: 362,
        background: '#fff',
        borderLeft: '1px solid oklch(0.91 0.004 80)',
        boxShadow: '-12px 0 30px -16px rgba(30,22,18,.18)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 40,
        animation: 'panelIn .18s ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px 0' }}>
        <span
          style={{
            fontFamily: "'IBM Plex Mono',monospace",
            fontSize: 10,
            letterSpacing: '.13em',
            fontWeight: 500,
            color: m.stripe,
            background: m.tint,
            padding: '5px 9px',
            borderRadius: 7,
          }}
        >
          {m.label}
        </span>
        <button onClick={onClose} className="gx-icon" style={iconBtn} title="Close">
          ✕
        </button>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '14px 18px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'oklch(0.6 0.01 80)', marginBottom: 10 }}>
          <span style={{ fontSize: 10 }}>↳</span> in{' '}
          <span style={{ fontWeight: 500, color: 'oklch(0.48 0.012 75)' }}>{parentTitle}</span>
        </div>

        {/* editable title */}
        <input
          value={goal.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Untitled"
          style={{
            width: '100%',
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontFamily: "'Space Grotesk',sans-serif",
            fontWeight: 700,
            fontSize: 21,
            lineHeight: 1.18,
            color: 'oklch(0.24 0.012 70)',
            paddingBottom: 14,
            borderBottom: '1px solid oklch(0.93 0.004 80)',
          }}
        />

        {/* description */}
        <div style={{ marginTop: 16 }}>
          <div style={{ ...labelCss, fontSize: 11, color: 'oklch(0.62 0.01 80)', marginBottom: 7 }}>Description</div>
          <textarea
            value={goal.desc}
            onChange={(e) => onChange({ desc: e.target.value })}
            placeholder="Add a description…"
            rows={3}
            style={{
              width: '100%',
              fontSize: 13.5,
              lineHeight: 1.5,
              color: 'oklch(0.4 0.012 75)',
              padding: '11px 12px',
              border: '1px solid oklch(0.92 0.004 80)',
              borderRadius: 10,
              background: 'oklch(0.99 0.002 85)',
              fontFamily: "'IBM Plex Sans',sans-serif",
              outline: 'none',
              resize: 'vertical',
            }}
          />
        </div>

        {/* meta grid */}
        <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div style={cell}>
            <div style={labelCss}>Due date</div>
            <input
              type="date"
              value={goal.due}
              onChange={(e) => onChange({ due: e.target.value })}
              style={{
                width: '100%',
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontFamily: "'IBM Plex Mono',monospace",
                fontSize: 13,
                fontWeight: 500,
                color: 'oklch(0.32 0.012 70)',
              }}
            />
          </div>
          <div style={cell}>
            <div style={labelCss}>Time left</div>
            <div
              style={{
                fontFamily: "'IBM Plex Mono',monospace",
                fontSize: 13.5,
                fontWeight: 500,
                color: left !== null && left <= 14 ? 'oklch(0.52 0.19 28)' : 'oklch(0.32 0.012 70)',
              }}
            >
              {left === null ? '—' : `${left} days`}
            </div>
          </div>
          <div style={cell}>
            <div style={labelCss}>Created</div>
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 13.5, fontWeight: 500, color: 'oklch(0.32 0.012 70)' }}>
              {formatFull(goal.created)}
            </div>
          </div>
          <div style={cell}>
            <div style={labelCss}>Status</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500, color: 'oklch(0.34 0.012 70)' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: m.stripe }} />
              {statusOf(goal.progress)}
            </div>
          </div>
        </div>

        {/* progress */}
        <div style={{ marginTop: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ ...labelCss, fontSize: 11, color: 'oklch(0.62 0.01 80)', marginBottom: 0 }}>Progress</div>
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 13, fontWeight: 500, color: m.stripe }}>
              {goal.progress}%
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={goal.progress}
            onChange={(e) => onChange({ progress: Number(e.target.value) })}
            className="gx-range"
            style={{ width: '100%', accentColor: m.stripe, cursor: 'pointer' }}
          />
        </div>

        {/* children */}
        <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid oklch(0.93 0.004 80)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'oklch(0.34 0.012 70)' }}>Sub-goals & tasks</div>
            <div
              style={{
                fontFamily: "'IBM Plex Mono',monospace",
                fontSize: 11,
                color: 'oklch(0.62 0.01 80)',
                background: 'oklch(0.96 0.003 85)',
                padding: '2px 7px',
                borderRadius: 6,
              }}
            >
              {children.length}
            </div>
          </div>

          {children.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              {children.map((c) => {
                const cm = LEVEL_META[c.level]
                return (
                  <div key={c.id} onClick={() => onSelect(c.id)} className="gx-childrow" style={childRow}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: cm.stripe, flex: 'none' }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: 'oklch(0.32 0.012 70)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {c.title || 'Untitled'}
                      </div>
                    </div>
                    <div style={{ width: 46, height: 5, borderRadius: 99, background: 'oklch(0.93 0.004 80)', overflow: 'hidden', flex: 'none' }}>
                      <div style={{ height: '100%', width: `${c.progress}%`, background: cm.stripe }} />
                    </div>
                    <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10.5, color: 'oklch(0.6 0.01 80)', flex: 'none' }}>
                      {formatFull(c.due) === 'No date' ? '—' : c.due.slice(5)}
                    </span>
                  </div>
                )
              })}
            </div>
          )}

          {goal.level !== 'task' && (
            <button onClick={onAddChild} className="gx-dashed" style={dashedBtn}>
              <span style={{ fontSize: 15, lineHeight: 1 }}>+</span> {addChildLabel(goal.level)}
            </button>
          )}
        </div>
      </div>

      {/* footer */}
      <div style={{ flex: 'none', padding: '13px 18px', borderTop: '1px solid oklch(0.92 0.004 80)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button onClick={onDelete} className="gx-delete" style={deleteBtn}>
          Delete
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={onDuplicate} className="gx-secondary" style={secondaryBtn}>
            Duplicate
          </button>
          <button onClick={onClose} className="gx-dark" style={darkBtn}>
            Done
          </button>
        </div>
      </div>
    </aside>
  )
}

const cell: React.CSSProperties = { padding: '11px 12px', border: '1px solid oklch(0.92 0.004 80)', borderRadius: 10 }
const iconBtn: React.CSSProperties = {
  width: 30,
  height: 30,
  border: 'none',
  background: 'oklch(0.97 0.003 85)',
  borderRadius: 8,
  cursor: 'pointer',
  fontSize: 15,
  color: 'oklch(0.5 0.01 75)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}
const childRow: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '10px 11px',
  border: '1px solid oklch(0.92 0.004 80)',
  borderRadius: 9,
  cursor: 'pointer',
  background: '#fff',
}
const dashedBtn: React.CSSProperties = {
  marginTop: 9,
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 7,
  height: 38,
  border: '1px dashed oklch(0.84 0.004 80)',
  borderRadius: 9,
  background: 'transparent',
  cursor: 'pointer',
  fontFamily: "'IBM Plex Sans',sans-serif",
  fontSize: 13,
  fontWeight: 500,
  color: 'oklch(0.5 0.012 75)',
}
const deleteBtn: React.CSSProperties = {
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  fontFamily: "'IBM Plex Sans',sans-serif",
  fontSize: 13,
  fontWeight: 500,
  color: 'oklch(0.55 0.16 25)',
  padding: '7px 9px',
  borderRadius: 7,
}
const secondaryBtn: React.CSSProperties = {
  border: '1px solid oklch(0.9 0.004 80)',
  background: '#fff',
  cursor: 'pointer',
  fontFamily: "'IBM Plex Sans',sans-serif",
  fontSize: 13,
  fontWeight: 500,
  color: 'oklch(0.4 0.012 70)',
  padding: '8px 13px',
  borderRadius: 8,
}
const darkBtn: React.CSSProperties = {
  border: 'none',
  background: 'oklch(0.3 0.012 70)',
  cursor: 'pointer',
  fontFamily: "'IBM Plex Sans',sans-serif",
  fontSize: 13,
  fontWeight: 600,
  color: '#fff',
  padding: '8px 15px',
  borderRadius: 8,
}
