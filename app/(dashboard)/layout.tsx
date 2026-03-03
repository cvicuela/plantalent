import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh' }}>
      {/* Top Nav */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 24px', borderBottom: '1px solid #F0F0F0',
        position: 'sticky', top: 0, background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(10px)', zIndex: 10,
      }}>
        <Link href="/talentos" style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800, color: 'var(--talent)', textDecoration: 'none' }}>
          TalentHub
        </Link>
        <div style={{ display: 'flex', gap: 12, fontSize: 13, alignItems: 'center' }}>
          <Link href="/dashboard/home" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Inicio</Link>
          <Link href="/dashboard/bookings" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Reservas</Link>
          <Link href="/dashboard/supplier" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Proveedor</Link>
        </div>
      </div>
      {children}
    </div>
  )
}
