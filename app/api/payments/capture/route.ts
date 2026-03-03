import { createClient, createServiceClient } from '@/lib/supabase/server'
import { capturePayPalOrder } from '@/lib/paypal/orders'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { orderId, bookingId } = await request.json()

  if (!orderId || !bookingId) {
    return NextResponse.json({ error: 'Missing orderId or bookingId' }, { status: 400 })
  }

  const service = createServiceClient()

  // Verify booking belongs to user
  const { data: booking } = await service
    .from('bookings')
    .select('*')
    .eq('id', bookingId)
    .eq('client_id', user.id)
    .single()

  if (!booking) return NextResponse.json({ error: 'Booking not found' }, { status: 404 })
  if (booking.paypal_order_id !== orderId) return NextResponse.json({ error: 'Order mismatch' }, { status: 400 })

  try {
    const { captureId, status } = await capturePayPalOrder(orderId)

    if (status !== 'COMPLETED') {
      return NextResponse.json({ error: `PayPal status: ${status}` }, { status: 400 })
    }

    await service
      .from('bookings')
      .update({
        status: 'funds_held',
        paypal_capture_id: captureId,
      })
      .eq('id', bookingId)

    // Log transaction
    await service.from('transactions').insert([
      {
        booking_id: bookingId,
        user_id: user.id,
        type: 'payment',
        amount: booking.total_paid,
      },
      {
        booking_id: bookingId,
        user_id: user.id,
        type: 'protection',
        amount: booking.protection_fee,
      },
    ])

    return NextResponse.json({ ok: true, captureId })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
