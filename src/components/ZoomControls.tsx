import { useReactFlow, useStore } from '@xyflow/react'

const wrap: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  background: '#fff',
  border: '1px solid oklch(0.91 0.004 80)',
  borderRadius: 10,
  boxShadow: '0 2px 8px -3px rgba(30,22,18,.16)',
  overflow: 'hidden',
}
const btn: React.CSSProperties = {
  width: 34,
  height: 34,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  color: 'oklch(0.45 0.01 75)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}

export default function ZoomControls() {
  const { zoomIn, zoomOut, fitView } = useReactFlow()
  const zoom = useStore((s) => s.transform[2])

  return (
    <div style={{ position: 'absolute', left: 16, bottom: 16, display: 'flex', alignItems: 'center', gap: 10, zIndex: 25 }}>
      <div style={wrap}>
        <button onClick={() => zoomOut()} className="gx-zoom" style={{ ...btn, fontSize: 17 }} title="Zoom out">
          −
        </button>
        <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 12, color: 'oklch(0.42 0.012 70)', width: 46, textAlign: 'center' }}>
          {Math.round(zoom * 100)}%
        </span>
        <button onClick={() => zoomIn()} className="gx-zoom" style={{ ...btn, fontSize: 16 }} title="Zoom in">
          +
        </button>
        <span style={{ width: 1, height: 20, background: 'oklch(0.91 0.004 80)' }} />
        <button onClick={() => fitView({ duration: 300, padding: 0.2 })} className="gx-zoom" style={{ ...btn, fontSize: 13 }} title="Fit to view">
          ⤢
        </button>
      </div>
    </div>
  )
}
