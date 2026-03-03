import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { formatCurrency } from '@/utils/fees'

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  pending: { label: 'Pendiente', color: '#777' },
  paid: { label: 'Pagado', color: 'var(--recursos)' },
  funds_held: { label: 'Fondos en custodia', color: '#FF8C00' },
  dispute_window_open: { label: 'Ventana de revisión', color: '#FF8C00' },
  dispute_active: { label: 'Disputa activa', color: 'var(--talent)' },
  released: { label: 'Fondos liberados', color: 'var(--recursos)' },
  auto_released: { label: 'Auto-liberado', color: 'var(--recursos)' },
  completed: { label: 'Completado', color: 'var(--recursos)' },
  cancelled: { label: 'Cancelado', color: 'var(--talent)' },
}

export default async function BookingsPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: bookings } = await supabase
    .from('bookings')
    .select('*, listing:listings(title, category), supplier:profiles!supplier_id(full_name, business_name)')
    .or(`client_id.eq.${user.id},supplier_id.eq.${user.id}`)
    .order('created_at', { ascending: false })

  const clientBookings = bookings?.filter(b => b.client_id === user.id) || []
  const supplierBookings = bookings?.filter(b => b.supplier_id === user.id) || []

  return (
    <div style={{ padding: '24px 24px 60px' }}>
      <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800, marginBottom: 24 }}>Reservas</h1>

      {/* Client bookings */}
      {clientBookings.length > 0 && (
        <>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 700, marginBottom: 16, color: 'var(--muted)' }}>MIS CONTRATACIONES</h2>
          {clientBookings.map(b => {
            const st = STATUS_LABELS[b.status] || { label: b.status, color: '#777' }
            return (
              <div key={b.id} style={{ background: '#F8F8F8', borderRadius: 16, padding: 16, marginBottom: 12, border: '1px solid #EBEBEB' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700 }}>{b.listing?.title || '—'}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                      {b.supplier?.business_name || b.supplier?.full_name || '—'}
                    </div>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: st.color, background: `${st.color}18`, padding: '3px 10px', borderRadius: 8, whiteSpace: 'nowrap' }}>
                    {st.label}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span style={{ color: 'var(--muted)' }}>
                    Ref: {b.booking_ref} · {b.event_date ? new Date(b.event_date).toLocaleDateString('es-DO') : '—'}
                  </span>
                  <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--talent)' }}>
                    {formatCurrency(b.total_paid || 0)}
                  </span>
                </div>
              </div>
            )
          })}
        </>
      )}

      {/* Supplier bookings */}
      {supplierBookings.length > 0 && (
        <>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 700, marginBottom: 16, marginTop: 28, color: 'var(--muted)' }}>COMO PROVEEDOR</h2>
          {supplierBookings.map(b => {
            const st = STATUS_LABELS[b.status] || { label: b.status, color: '#777' }
            return (
              <div key={b.id} style={{ background: '#F8F8F8', borderRadius: 16, padding: 16, marginBottom: 12, border: '1px solid #EBEBEB' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700 }}>{b.listing?.title || '—'}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Ref: {b.booking_ref}</div>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: st.color, background: `${st.color}18`, padding: '3px 10px', borderRadius: 8, whiteSpace: 'nowrap' }}>
                    {st.label}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span style={{ color: 'var(--muted)' }}>
                    {b.event_date ? new Date(b.event_date).toLocaleDateString('es-DO') : '—'}
                  </span>
                  <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--recursos)' }}>
                    +{formatCurrency(b.supplier_net || 0)}
                  </span>
                </div>
              </div>
            )
          })}
        </>
      )}

      {(!bookings || bookings.length === 0) && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--muted)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
          <p style={{ fontSize: 14 }}>No hay reservas aún</p>
        </div>
      )}
    </div>
  )
}
