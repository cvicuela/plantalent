import { createServiceClient, createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const service = createServiceClient()

  const { data: booking } = await service
    .from('bookings')
    .select('*')
    .eq('id', params.id)
    .single()

  if (!booking) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const allowed = booking.client_id === user.id || booking.supplier_id === user.id
  if (!allowed) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  await service
    .from('bookings')
    .update({ status: 'released' })
    .eq('id', params.id)

  // Move funds from pending to available
  const { data: wallet } = await service
    .from('supplier_wallet')
    .select('*')
    .eq('supplier_id', booking.supplier_id)
    .single()

  if (wallet) {
    await service.from('supplier_wallet').update({
      available_balance: (wallet.available_balance || 0) + (booking.supplier_net || 0),
      pending_balance: Math.max(0, (wallet.pending_balance || 0) - (booking.supplier_net || 0)),
      total_earned: (wallet.total_earned || 0) + (booking.supplier_net || 0),
    }).eq('supplier_id', booking.supplier_id)
  }

  await service.from('transactions').insert({
    booking_id: booking.id,
    user_id: booking.supplier_id,
    type: 'payment',
    amount: booking.supplier_net,
  })

  return NextResponse.json({ ok: true })
}
