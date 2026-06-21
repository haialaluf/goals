import { useState } from 'react'

interface Props {
  query: string
  onQuery: (q: string) => void
  onNewGoal: () => void
  onArrange: () => void
  canArrange: boolean
}

export default function TopBar({ query, onQuery, onNewGoal, onArrange, canArrange }: Props) {
  const [focused, setFocused] = useState(false)
  return (
    <header
      style={{
        height: 56,
        flex: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 16px',
        background: '#fff',
        borderBottom: '1px solid oklch(0.91 0.004 80)',
        zIndex: 30,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 8,
            background: 'oklch(0.6 0.14 152)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 6px -1px oklch(0.6 0.14 152 / .5)',
          }}
        >
          <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 15, color: '#fff' }}>
            G
          </span>
        </div>
        <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 17, letterSpacing: '-.01em' }}>
          Goals
        </span>
        <span style={{ width: 1, height: 18, background: 'oklch(0.9 0.004 80)', margin: '0 4px' }} />
        <button className="gx-ghost" style={ghostBtn}>
          My goals
          <span style={{ fontSize: 10, color: 'oklch(0.65 0.01 80)' }}>▾</span>
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            width: 210,
            height: 34,
            padding: '0 11px',
            border: `1px solid ${focused ? 'oklch(0.6 0.14 152)' : 'oklch(0.91 0.004 80)'}`,
            borderRadius: 9,
            background: focused ? '#fff' : 'oklch(0.99 0.002 85)',
          }}
        >
          <span style={{ fontSize: 13, color: 'oklch(0.68 0.01 80)' }}>⌕</span>
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search goals…"
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontFamily: "'IBM Plex Sans',sans-serif",
              fontSize: 13,
              color: 'oklch(0.26 0.012 70)',
            }}
          />
        </div>
        <button
          onClick={onArrange}
          disabled={!canArrange}
          title="Arrange goals into evenly spaced columns by level"
          className="gx-secondary"
          style={{ ...arrangeBtn, opacity: canArrange ? 1 : 0.45, cursor: canArrange ? 'pointer' : 'default' }}
        >
          <span style={{ fontSize: 14, lineHeight: 1 }}>⊞</span>
          Arrange
        </button>
        <button onClick={onNewGoal} className="gx-primary" style={primaryBtn}>
          <span style={{ fontSize: 16, fontWeight: 500, lineHeight: 1 }}>+</span>
          New goal
        </button>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: 'oklch(0.55 0.16 288)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 12,
            fontWeight: 600,
            color: '#fff',
          }}
        >
          AM
        </div>
      </div>
    </header>
  )
}

const ghostBtn: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  padding: '6px 8px',
  borderRadius: 7,
  fontFamily: "'IBM Plex Sans',sans-serif",
  fontSize: 13.5,
  fontWeight: 500,
  color: 'oklch(0.4 0.012 70)',
}

const arrangeBtn: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  height: 34,
  padding: '0 12px',
  border: '1px solid oklch(0.91 0.004 80)',
  borderRadius: 9,
  background: '#fff',
  color: 'oklch(0.4 0.012 70)',
  fontFamily: "'IBM Plex Sans',sans-serif",
  fontSize: 13.5,
  fontWeight: 600,
}

const primaryBtn: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 7,
  height: 34,
  padding: '0 14px',
  border: 'none',
  borderRadius: 9,
  background: 'oklch(0.6 0.14 152)',
  color: '#fff',
  fontFamily: "'IBM Plex Sans',sans-serif",
  fontSize: 13.5,
  fontWeight: 600,
  cursor: 'pointer',
  boxShadow: '0 2px 6px -1px oklch(0.6 0.14 152 / .45)',
}
