'use client'

export default function StatusBar() {
  const now = new Date()
  const time = now.toLocaleTimeString('es-DO', { hour: '2-digit', minute: '2-digit', hour12: false })

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 24px 8px',
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--text)',
      position: 'sticky',
      top: 0,
      zIndex: 10,
      background: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(10px)',
    }}>
      <span>{time}</span>
      <span>●●● ▲ 100%</span>
    </div>
  )
}
