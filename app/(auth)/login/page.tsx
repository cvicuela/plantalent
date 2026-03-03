'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { error: err } = await supabase.auth.signInWithPassword({ email, password })

    if (err) {
      setError(err.message)
      setLoading(false)
    } else {
      router.push('/dashboard/home')
      router.refresh()
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 24, background: '#fff' }}>
      <div style={{ maxWidth: 400, margin: '0 auto', width: '100%' }}>
        <Link href="/talentos" style={{ display: 'block', fontFamily: 'Syne, sans-serif', fontSize: 28, fontWeight: 800, color: 'var(--talent)', textDecoration: 'none', marginBottom: 8, textAlign: 'center' }}>
          TalentHub
        </Link>
        <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 14, marginBottom: 32 }}>Conecta. Crea. Celebra.</p>

        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800, marginBottom: 24, textAlign: 'center' }}>Iniciar Sesión</h1>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="tu@email.com"
              style={{ width: '100%', padding: '14px 16px', background: '#F5F5F5', border: '1px solid #E0E0E0', borderRadius: 14, fontSize: 15, fontFamily: 'DM Sans, sans-serif', outline: 'none' }}
            />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              style={{ width: '100%', padding: '14px 16px', background: '#F5F5F5', border: '1px solid #E0E0E0', borderRadius: 14, fontSize: 15, fontFamily: 'DM Sans, sans-serif', outline: 'none' }}
            />
          </div>

          {error && (
            <div style={{ background: 'rgba(255,51,102,0.1)', border: '1px solid rgba(255,51,102,0.3)', borderRadius: 12, padding: '10px 14px', fontSize: 13, color: 'var(--talent)', marginBottom: 16 }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{ width: '100%', padding: 18, background: loading ? '#ccc' : 'var(--talent)', color: 'white', border: 'none', borderRadius: 16, fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer' }}
          >
            {loading ? 'Ingresando...' : 'Entrar'}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--muted)', marginTop: 24 }}>
          ¿No tienes cuenta?{' '}
          <Link href="/register" style={{ color: 'var(--talent)', fontWeight: 600, textDecoration: 'none' }}>
            Regístrate
          </Link>
        </p>
        <p style={{ textAlign: 'center', marginTop: 16 }}>
          <Link href="/talentos" style={{ fontSize: 13, color: 'var(--muted)', textDecoration: 'none' }}>
            ← Explorar sin cuenta
          </Link>
        </p>
      </div>
    </div>
  )
}
