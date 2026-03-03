import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { formatCurrency } from '@/utils/fees'

export default async function EarningsPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: wallet } = await supabase.from('supplier_wallet').select('*').eq('supplier_id', user.id).single()
  const { data: transactions } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(20)

  const TX_TYPE_LABELS: Record<string, string> = {
    payment: 'Pago recibido',
    commission: 'Comisión plataforma',
    protection: 'Fee de protección',
    payout: 'Retiro',
    arbitration: 'Fee arbitraje',
    refund: 'Reembolso',
  }

  const TX_COLORS: Record<string, string> = {
    payment: 'var(--recursos)',
    commission: 'var(--talent)',
    protection: '#FF8C00',
    payout: 'var(--venues)',
    arbitration: 'var(--talent)',
    refund: 'var(--talent)',
  }

  return (
    <div style={{ padding: '24px 24px 60px' }}>
      <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800, marginBottom: 24 }}>Ganancias</h1>

      {/* Wallet summary */}
      <div style={{ background: 'linear-gradient(135deg, var(--recursos) 0%, #00C9A7 100%)', borderRadius: 20, padding: 20, marginBottom: 24, color: 'black' }}>
        <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 4 }}>Balance disponible</div>
        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 36, fontWeight: 800, marginBottom: 16 }}>
          {formatCurrency(wallet?.available_balance || 0)}
        </div>
        <div style={{ display: 'flex', gap: 20 }}>
          <div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>Pendiente de liberar</div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 700 }}>{formatCurrency(wallet?.pending_balance || 0)}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>Total histórico</div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 700 }}>{formatCurrency(wallet?.total_earned || 0)}</div>
          </div>
        </div>
      </div>

      <button style={{ width: '100%', padding: 16, background: 'var(--recursos)', color: 'black', border: 'none', borderRadius: 14, fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, cursor: 'pointer', marginBottom: 28 }}>
        Retirar fondos vía PayPal
      </button>

      {/* Transaction history */}
      <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Historial de Transacciones</h2>
      {transactions && transactions.length > 0 ? (
        transactions.map(tx => (
          <div key={tx.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #F0F0F0' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{TX_TYPE_LABELS[tx.type] || tx.type}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                {new Date(tx.created_at).toLocaleDateString('es-DO')}
              </div>
            </div>
            <div style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 16,
              fontWeight: 700,
              color: TX_COLORS[tx.type] || 'var(--text)',
            }}>
              {['commission', 'protection', 'arbitration'].includes(tx.type) ? '-' : '+'}
              {formatCurrency(Math.abs(tx.amount))}
            </div>
          </div>
        ))
      ) : (
        <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--muted)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>💰</div>
          <p style={{ fontSize: 14 }}>Sin transacciones aún</p>
        </div>
      )}
    </div>
  )
}
