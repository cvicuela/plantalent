import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { formatCurrency } from '@/utils/fees'
import Link from 'next/link'

export default async function SupplierDashboard() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
  const { data: wallet } = await supabase.from('supplier_wallet').select('*').eq('supplier_id', user.id).single()
  const { data: listings } = await supabase.from('listings').select('*').eq('supplier_id', user.id).order('created_at', { ascending: false })
  const { data: bookings } = await supabase
    .from('bookings')
    .select('*, listing:listings(title), client:profiles!client_id(full_name)')
    .eq('supplier_id', user.id)
    .order('created_at', { ascending: false })
    .limit(10)

  if (!profile?.role_supplier) {
    return (
      <div style={{ padding: 24, textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🎤</div>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, marginBottom: 12 }}>Activa modo Proveedor</h2>
        <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 24 }}>Ofrece tus servicios y empieza a generar ingresos en TalentHub.</p>
        <ActivateSupplierButton userId={user.id} />
      </div>
    )
  }

  const STATUS_COLORS: Record<string, string> = {
    pending: '#777', paid: 'var(--recursos)', funds_held: '#FF8C00',
    released: 'var(--recursos)', completed: 'var(--recursos)', cancelled: 'var(--talent)',
  }

  return (
    <div style={{ padding: '24px 24px 60px' }}>
      <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800, marginBottom: 24 }}>Panel Proveedor</h1>

      {/* Wallet */}
      <div style={{ background: 'linear-gradient(135deg, var(--talent) 0%, #FF6B9D 100%)', borderRadius: 20, padding: 20, marginBottom: 24, color: 'white' }}>
        <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 4 }}>Balance disponible</div>
        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 32, fontWeight: 800, marginBottom: 16 }}>
          {formatCurrency(wallet?.available_balance || 0)}
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          <div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>Pendiente</div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 700 }}>{formatCurrency(wallet?.pending_balance || 0)}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>Total ganado</div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 700 }}>{formatCurrency(wallet?.total_earned || 0)}</div>
          </div>
        </div>
      </div>

      {/* My Listings */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 700 }}>Mis Servicios</h2>
        <Link href="/dashboard/supplier/new" style={{ fontSize: 13, color: 'var(--talent)', textDecoration: 'none', fontWeight: 600 }}>+ Nuevo</Link>
      </div>

      {listings && listings.length > 0 ? (
        listings.map(l => (
          <div key={l.id} style={{ background: '#F8F8F8', borderRadius: 16, padding: 16, marginBottom: 12, border: '1px solid #EBEBEB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700 }}>{l.title}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>{l.category} · ${l.price}/{l.price_type}</div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{ fontSize: 10, fontWeight: 600, background: l.is_active ? 'rgba(0,168,132,0.1)' : '#f0f0f0', color: l.is_active ? 'var(--recursos)' : '#777', padding: '3px 10px', borderRadius: 8 }}>
                {l.is_active ? '● Activo' : '○ Inactivo'}
              </span>
            </div>
          </div>
        ))
      ) : (
        <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--muted)' }}>
          <p style={{ fontSize: 14, marginBottom: 16 }}>No tienes servicios publicados</p>
          <Link href="/dashboard/supplier/new" style={{ display: 'inline-block', padding: '12px 24px', background: 'var(--talent)', color: 'white', borderRadius: 14, textDecoration: 'none', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 14 }}>
            Crear primer servicio
          </Link>
        </div>
      )}

      {/* Recent Bookings */}
      <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 700, marginTop: 28, marginBottom: 16 }}>Reservas Recientes</h2>
      {bookings && bookings.length > 0 ? (
        bookings.map(b => (
          <div key={b.id} style={{ background: '#F8F8F8', borderRadius: 16, padding: 16, marginBottom: 12, border: '1px solid #EBEBEB' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 14, fontWeight: 700 }}>{b.listing?.title || '—'}</div>
              <span style={{ fontSize: 11, fontWeight: 600, color: STATUS_COLORS[b.status] || '#777', background: `${STATUS_COLORS[b.status] || '#777'}18`, padding: '3px 8px', borderRadius: 8 }}>
                {b.status}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <span style={{ color: 'var(--muted)' }}>{b.client?.full_name || 'Cliente'}</span>
              <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--recursos)' }}>
                +{formatCurrency(b.supplier_net || 0)}
              </span>
            </div>
          </div>
        ))
      ) : (
        <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--muted)', fontSize: 14 }}>
          Sin reservas aún
        </div>
      )}
    </div>
  )
}

function ActivateSupplierButton({ userId }: { userId: string }) {
  async function activate() {
    'use server'
    const supabase = createClient()
    await supabase.from('profiles').update({ role_supplier: true }).eq('id', userId)
    redirect('/dashboard/supplier')
  }

  return (
    <form action={activate}>
      <button type="submit" style={{ padding: '16px 32px', background: 'var(--talent)', color: 'white', border: 'none', borderRadius: 16, fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>
        Activar modo Proveedor
      </button>
    </form>
  )
}
