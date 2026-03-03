import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { formatCurrency } from '@/utils/fees'

export default async function ClientDashboard() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const { data: bookings } = await supabase
    .from('bookings')
    .select('*, listing:listings(title, category)')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false })
    .limit(10)

  const totalSpent = bookings?.reduce((acc, b) => acc + (b.total_paid || 0), 0) || 0
  const upcoming = bookings?.filter(b => ['paid', 'funds_held'].includes(b.status)) || []

  async function signOut() {
    'use server'
    const supabase = createClient()
    await supabase.auth.signOut()
    redirect('/login')
  }

  const STATUS_LABELS: Record<string, { label: string; color: string }> = {
    pending: { label: 'Pendiente', color: '#777' },
    paid: { label: 'Pagado', color: 'var(--recursos)' },
    funds_held: { label: 'Fondos retenidos', color: '#FF8C00' },
    dispute_window_open: { label: 'Revisión', color: '#FF8C00' },
    dispute_active: { label: 'Disputa', color: 'var(--talent)' },
    released: { label: 'Completado', color: 'var(--recursos)' },
    auto_released: { label: 'Auto-liberado', color: 'var(--recursos)' },
    completed: { label: 'Completado', color: 'var(--recursos)' },
    cancelled: { label: 'Cancelado', color: 'var(--talent)' },
  }

  return (
    <div style={{ padding: '24px 24px 60px' }}>
      {/* Welcome */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800, marginBottom: 4 }}>
          Hola, {profile?.full_name?.split(' ')[0] || 'Usuario'} 👋
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: 14 }}>{user.email}</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
        <div style={{ background: '#F8F8F8', borderRadius: 16, padding: 16, border: '1px solid #EBEBEB' }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 4 }}>Total gastado</div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: 'var(--talent)' }}>{formatCurrency(totalSpent)}</div>
        </div>
        <div style={{ background: '#F8F8F8', borderRadius: 16, padding: 16, border: '1px solid #EBEBEB' }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 4 }}>Próximos eventos</div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, color: 'var(--recursos)' }}>{upcoming.length}</div>
        </div>
      </div>

      {/* Quick links */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8, marginBottom: 28 }}>
        {[
          { href: '/talentos', icon: '🎤', label: 'Talentos' },
          { href: '/recursos', icon: '🔊', label: 'Recursos' },
          { href: '/venues', icon: '🏛️', label: 'Venues' },
          { href: '/anuncios', icon: '📢', label: 'Anuncios' },
        ].map(item => (
          <Link key={item.href} href={item.href} style={{
            textDecoration: 'none', color: 'inherit',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            padding: '12px 8px', background: '#F8F8F8', borderRadius: 14, border: '1px solid #EBEBEB',
          }}>
            <span style={{ fontSize: 24 }}>{item.icon}</span>
            <span style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 500 }}>{item.label}</span>
          </Link>
        ))}
      </div>

      {/* Bookings */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 700 }}>Mis Reservas</h2>
        <Link href="/dashboard/bookings" style={{ fontSize: 13, color: 'var(--muted)', textDecoration: 'none' }}>Ver todas →</Link>
      </div>

      {bookings && bookings.length > 0 ? (
        bookings.slice(0, 5).map(b => {
          const st = STATUS_LABELS[b.status] || { label: b.status, color: '#777' }
          return (
            <div key={b.id} style={{ background: '#F8F8F8', borderRadius: 16, padding: 16, marginBottom: 12, border: '1px solid #EBEBEB' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, marginBottom: 2 }}>
                    {b.listing?.title || 'Servicio'}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>Ref: {b.booking_ref}</div>
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: st.color, background: `${st.color}18`, padding: '3px 10px', borderRadius: 8 }}>
                  {st.label}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span style={{ color: 'var(--muted)' }}>
                  {b.event_date ? new Date(b.event_date).toLocaleDateString('es-DO') : '—'}
                </span>
                <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--talent)' }}>
                  {formatCurrency(b.total_paid || 0)}
                </span>
              </div>
            </div>
          )
        })
      ) : (
        <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--muted)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📅</div>
          <p style={{ fontSize: 14 }}>No tienes reservas aún</p>
          <Link href="/talentos" style={{ display: 'inline-block', marginTop: 16, padding: '12px 24px', background: 'var(--talent)', color: 'white', borderRadius: 14, textDecoration: 'none', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 14 }}>
            Explorar Talentos
          </Link>
        </div>
      )}

      {/* Sign out */}
      <form action={signOut} style={{ marginTop: 32 }}>
        <button type="submit" style={{ width: '100%', padding: 14, background: 'none', border: '1px solid #e0e0e0', borderRadius: 14, cursor: 'pointer', fontSize: 14, color: 'var(--muted)' }}>
          Cerrar sesión
        </button>
      </form>
    </div>
  )
}
