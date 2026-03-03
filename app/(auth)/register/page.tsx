'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    role: 'client' as 'client' | 'supplier',
    business_name: '',
    description: '',
    payout_email: '',
    category: 'talentos',
  })

  function set(key: string, value: string) {
    setForm(f => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (step === 1 && form.role === 'supplier') { setStep(2); return }

    setLoading(true)
    setError('')

    const supabase = createClient()
    const { data, error: signUpErr } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: { full_name: form.full_name },
      },
    })

    if (signUpErr || !data.user) {
      setError(signUpErr?.message || 'Error al registrar')
      setLoading(false)
      return
    }

    await supabase.from('profiles').upsert({
      id: data.user.id,
      full_name: form.full_name,
      phone: form.phone,
      role_client: true,
      role_supplier: form.role === 'supplier',
      business_name: form.role === 'supplier' ? form.business_name : null,
      description: form.role === 'supplier' ? form.description : null,
      payout_email: form.role === 'supplier' ? form.payout_email : null,
    })

    router.push('/dashboard/home')
    router.refresh()
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '14px 16px', background: '#F5F5F5',
    border: '1px solid #E0E0E0', borderRadius: 14, fontSize: 15,
    fontFamily: 'DM Sans, sans-serif', outline: 'none',
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 24, background: '#fff' }}>
      <div style={{ maxWidth: 400, margin: '0 auto', width: '100%' }}>
        <Link href="/talentos" style={{ display: 'block', fontFamily: 'Syne, sans-serif', fontSize: 28, fontWeight: 800, color: 'var(--talent)', textDecoration: 'none', marginBottom: 8, textAlign: 'center' }}>
          TalentHub
        </Link>
        <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 14, marginBottom: 32 }}>Conecta. Crea. Celebra.</p>

        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800, marginBottom: 24, textAlign: 'center' }}>
          {step === 1 ? 'Crear Cuenta' : 'Perfil de Proveedor'}
        </h1>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Nombre completo</label>
                <input type="text" value={form.full_name} onChange={e => set('full_name', e.target.value)} required placeholder="Tu nombre" style={inputStyle} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Email</label>
                <input type="email" value={form.email} onChange={e => set('email', e.target.value)} required placeholder="tu@email.com" style={inputStyle} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Teléfono</label>
                <input type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+1 (809) 000-0000" style={inputStyle} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Contraseña</label>
                <input type="password" value={form.password} onChange={e => set('password', e.target.value)} required placeholder="Mínimo 8 caracteres" minLength={8} style={inputStyle} />
              </div>

              {/* Role selector */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 8 }}>¿Cómo quieres usar TalentHub?</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  {[
                    { value: 'client', label: '🎉 Cliente', desc: 'Busco servicios' },
                    { value: 'supplier', label: '🎤 Proveedor', desc: 'Ofrezco servicios' },
                  ].map(r => (
                    <button
                      key={r.value}
                      type="button"
                      onClick={() => set('role', r.value)}
                      style={{
                        padding: '14px 12px', borderRadius: 14, border: `2px solid ${form.role === r.value ? 'var(--talent)' : '#E0E0E0'}`,
                        background: form.role === r.value ? 'rgba(255,51,102,0.08)' : '#F8F8F8',
                        cursor: 'pointer', textAlign: 'center',
                      }}
                    >
                      <div style={{ fontSize: 20, marginBottom: 4 }}>{r.label}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>{r.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Nombre del negocio</label>
                <input type="text" value={form.business_name} onChange={e => set('business_name', e.target.value)} required placeholder="Tu nombre artístico o empresa" style={inputStyle} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Categoría principal</label>
                <select value={form.category} onChange={e => set('category', e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }}>
                  <option value="talentos">🎤 Talentos</option>
                  <option value="recursos">🔊 Recursos</option>
                  <option value="venues">🏛️ Venues</option>
                  <option value="anuncios">📢 Anuncios</option>
                </select>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Descripción</label>
                <textarea
                  value={form.description}
                  onChange={e => set('description', e.target.value)}
                  rows={3}
                  placeholder="Describe tu experiencia y servicios..."
                  style={{ ...inputStyle, resize: 'none' }}
                />
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 8 }}>Email de PayPal para cobros</label>
                <input type="email" value={form.payout_email} onChange={e => set('payout_email', e.target.value)} required placeholder="paypal@email.com" style={inputStyle} />
              </div>
            </>
          )}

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
            {loading ? 'Creando cuenta...' : step === 1 && form.role === 'supplier' ? 'Continuar →' : 'Crear Cuenta'}
          </button>

          {step === 2 && (
            <button type="button" onClick={() => setStep(1)} style={{ width: '100%', padding: 14, background: 'none', border: '1px solid #e0e0e0', borderRadius: 14, cursor: 'pointer', marginTop: 12, fontSize: 14, color: 'var(--muted)' }}>
              ← Volver
            </button>
          )}
        </form>

        <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--muted)', marginTop: 24 }}>
          ¿Ya tienes cuenta?{' '}
          <Link href="/login" style={{ color: 'var(--talent)', fontWeight: 600, textDecoration: 'none' }}>
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  )
}
