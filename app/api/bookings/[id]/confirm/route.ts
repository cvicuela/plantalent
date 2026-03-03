import { createServiceClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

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
  if (booking.supplier_id !== user.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  await service
    .from('bookings')
    .update({ status: 'dispute_window_open', event_completed_at: new Date().toISOString(), release_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() })
    .eq('id', params.id)

  // Credit supplier wallet (pending)
  await service.from('supplier_wallet').upsert({
    supplier_id: booking.supplier_id,
    pending_balance: booking.supplier_net,
  }, { onConflict: 'supplier_id', ignoreDuplicates: false })

  return NextResponse.json({ ok: true })
}
