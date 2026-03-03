'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const TABS = [
  { href: '/talentos', section: 'talent', icon: '🎤', label: 'Talentos', color: 'var(--talent)' },
  { href: '/recursos', section: 'recursos', icon: '🔊', label: 'Recursos', color: 'var(--recursos)' },
  { href: '/venues', section: 'venues', icon: '🏛️', label: 'Venues', color: 'var(--venues)' },
  { href: '/anuncios', section: 'anuncios', icon: '📢', label: 'Anuncios', color: 'var(--anuncios)' },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      height: 88,
      background: 'rgba(255,255,255,0.97)',
      backdropFilter: 'blur(20px)',
      borderTop: '1px solid #e8e8e8',
      display: 'flex',
      alignItems: 'flex-start',
      paddingTop: 12,
      zIndex: 99,
    }}>
      {TABS.map(tab => {
        const isActive = pathname.startsWith(tab.href)
        return (
          <Link
            key={tab.href}
            href={tab.href}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              textDecoration: 'none',
              padding: 4,
            }}
          >
            <div style={{
              width: 28,
              height: 28,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              transform: isActive ? 'scale(1.15)' : 'scale(1)',
              transition: 'transform 0.2s',
            }}>
              {tab.icon}
            </div>
            <div style={{
              fontSize: 10,
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: 500,
              color: isActive ? tab.color : 'var(--muted)',
              transition: 'color 0.2s',
              letterSpacing: '0.3px',
            }}>
              {tab.label}
            </div>
          </Link>
        )
      })}
    </nav>
  )
}
