import { useState } from 'react'
import type { Goal } from '../types'
import { childLevel } from '../lib/meta'

export interface CreatePayload {
  title: string
  desc: string
  due: string
  parentId: string | null
}

interface Props {
  goals: Goal[]
  initialParentId: string | null
  onCreate: (p: CreatePayload) => void
  onClose: () => void
}

const labelCss: React.CSSProperties = {
  display: 'block',
  fontSize: 11.5,
  fontWeight: 600,
  letterSpacing: '.03em',
  textTransform: 'uppercase',
  color: 'oklch(0.5 0.012 75)',
  marginBottom: 6,
}

const fieldCss: React.CSSProperties = {
  width: '100%',
  height: 40,
  padding: '0 12px',
  border: '1px solid oklch(0.9 0.004 80)',
  borderRadius: 10,
  background: 'oklch(0.99 0.002 85)',
  fontFamily: "'IBM Plex Sans',sans-serif",
  fontSize: 14,
  color: 'oklch(0.26 0.012 70)',
  outline: 'none',
}

export default function CreateModal({ goals, initialParentId, onCreate, onClose }: Props) {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [due, setDue] = useState('')
  const [parentId, setParentId] = useState<string | null>(initialParentId)

  const level = childLevel(parentId ? goals.find((g) => g.id === parentId)?.level ?? null : null)
  const noun = level === 'goal' ? 'goal' : level === 'subgoal' ? 'sub-goal' : 'task'

  function submit() {
    if (!title.trim()) return
    onCreate({ title: title.trim(), desc: desc.trim(), due, parentId })
  }

  return (
    <div onClick={onClose} style={overlay}>
      <div onClick={(e) => e.stopPropagation()} style={modal}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 4 }}>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 19, margin: 0, color: 'oklch(0.24 0.012 70)' }}>
            New {noun}
          </h2>
          <button onClick={onClose} className="gx-icon" style={iconBtn} title="Close">
            ✕
          </button>
        </div>
        <p style={{ fontSize: 13, lineHeight: 1.5, color: 'oklch(0.55 0.012 75)', margin: '0 0 18px' }}>
          Add something you want to achieve. You can nest sub-goals and tasks under it on the board.
        </p>

        <label style={labelCss}>Title</label>
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="e.g. Run a half marathon"
          style={{ ...fieldCss, marginBottom: 15 }}
        />

        <label style={labelCss}>Description</label>
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="What does success look like?"
          rows={3}
          style={{
            ...fieldCss,
            height: 'auto',
            padding: '10px 12px',
            resize: 'none',
            lineHeight: 1.5,
            marginBottom: 15,
          }}
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 22 }}>
          <div>
            <label style={labelCss}>Due date</label>
            <input
              type="date"
              value={due}
              onChange={(e) => setDue(e.target.value)}
              style={{ ...fieldCss, fontFamily: "'IBM Plex Mono',monospace", fontSize: 13, padding: '0 11px' }}
            />
          </div>
          <div>
            <label style={labelCss}>Add under</label>
            <select
              value={parentId ?? ''}
              onChange={(e) => setParentId(e.target.value || null)}
              style={{ ...fieldCss, fontSize: 13.5, padding: '0 11px', cursor: 'pointer' }}
            >
              <option value="">Nothing — top-level goal</option>
              {goals.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.title || 'Untitled'}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button onClick={onClose} className="gx-secondary" style={cancelBtn}>
            Cancel
          </button>
          <button onClick={submit} disabled={!title.trim()} className="gx-primary" style={{ ...createBtn, opacity: title.trim() ? 1 : 0.5 }}>
            Create {noun}
          </button>
        </div>
      </div>
    </div>
  )
}

const overlay: React.CSSProperties = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(28,20,16,.34)',
  backdropFilter: 'blur(2px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 60,
  padding: 24,
  animation: 'fadeIn .14s ease',
}
const modal: React.CSSProperties = {
  width: 468,
  maxWidth: '100%',
  background: '#fff',
  borderRadius: 16,
  boxShadow: '0 24px 60px -16px rgba(28,20,16,.4)',
  padding: '22px 24px',
  animation: 'modalIn .2s cubic-bezier(.2,.8,.2,1)',
}
const iconBtn: React.CSSProperties = {
  width: 30,
  height: 30,
  border: 'none',
  background: 'oklch(0.97 0.003 85)',
  borderRadius: 8,
  cursor: 'pointer',
  fontSize: 15,
  color: 'oklch(0.5 0.01 75)',
}
const cancelBtn: React.CSSProperties = {
  height: 40,
  padding: '0 16px',
  border: '1px solid oklch(0.9 0.004 80)',
  background: '#fff',
  borderRadius: 10,
  cursor: 'pointer',
  fontFamily: "'IBM Plex Sans',sans-serif",
  fontSize: 13.5,
  fontWeight: 500,
  color: 'oklch(0.42 0.012 70)',
}
const createBtn: React.CSSProperties = {
  height: 40,
  padding: '0 18px',
  border: 'none',
  background: 'oklch(0.6 0.2 25)',
  borderRadius: 10,
  cursor: 'pointer',
  fontFamily: "'IBM Plex Sans',sans-serif",
  fontSize: 13.5,
  fontWeight: 600,
  color: '#fff',
  boxShadow: '0 3px 10px -2px oklch(0.6 0.2 25 / .5)',
}
