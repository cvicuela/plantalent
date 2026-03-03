'use client'

import Link from 'next/link'
import { useUser } from '@/hooks/useUser'

export default function Navbar() {
  const { user } = useUser()

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
    }}>
      <Link href="/talentos" style={{
        fontFamily: 'Syne, sans-serif',
        fontSize: 20,
        fontWeight: 800,
        color: 'var(--talent)',
        textDecoration: 'none',
      }}>
        TalentHub
      </Link>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {user ? (
          <Link href="/dashboard/home" style={{
            background: 'var(--talent)',
            color: 'white',
            padding: '8px 16px',
            borderRadius: 12,
            fontSize: 13,
            fontWeight: 600,
            textDecoration: 'none',
          }}>
            Mi cuenta
          </Link>
        ) : (
          <Link href="/login" style={{
            background: 'var(--talent)',
            color: 'white',
            padding: '8px 16px',
            borderRadius: 12,
            fontSize: 13,
            fontWeight: 600,
            textDecoration: 'none',
          }}>
            Entrar
          </Link>
        )}
      </div>
    </div>
  )
}
