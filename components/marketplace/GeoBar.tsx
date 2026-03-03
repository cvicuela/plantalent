'use client'

import { useLocation } from '@/hooks/useLocation'

interface GeoBarProps {
  dotColor?: string
  label?: string
}

export default function GeoBar({ dotColor, label }: GeoBarProps) {
  const { city } = useLocation()

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '10px 0',
      fontSize: 13,
      color: 'var(--muted)',
      cursor: 'pointer',
    }}>
      <div
        className="geo-dot"
        style={dotColor ? { background: dotColor, boxShadow: `0 0 8px ${dotColor}` } : undefined}
      />
      {label || (
        <>Cerca de <strong style={{ color: 'var(--text)', marginLeft: 4 }}>{city}</strong> · 20km ↓</>
      )}
    </div>
  )
}
