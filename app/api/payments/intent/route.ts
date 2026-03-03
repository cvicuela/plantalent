import { createClient, createServiceClient } from '@/lib/supabase/server'
import { createPayPalOrder } from '@/lib/paypal/orders'
import { calculateFees } from '@/utils/fees'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const { listingId, supplierId, basePrice, eventDate, notes } = body

  if (!listingId || !supplierId || !basePrice || !eventDate) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const service = createServiceClient()

  // Check listing
  const { data: listing } = await service
    .from('listings')
    .select('*')
    .eq('id', listingId)
    .single()

  if (!listing || !listing.is_active) {
    return NextResponse.json({ error: 'Listing not available' }, { status: 404 })
  }

  const isAd = listing.category === 'anuncios'
  const fees = calculateFees(Number(basePrice), isAd)

  // Create booking
  const { data: booking, error: bookingErr } = await service
    .from('bookings')
    .insert({
      client_id: user.id,
      supplier_id: supplierId,
      listing_id: listingId,
      status: 'pending',
      event_date: eventDate,
      base_price: fees.basePrice,
      commission_rate: fees.commissionRate,
      commission_amount: fees.commissionAmount,
      protection_fee: fees.protectionFee,
      total_paid: fees.totalPaid,
      supplier_net: fees.supplierNet,
      platform_net: fees.platformNet,
      notes: notes || null,
    })
    .select()
    .single()

  if (bookingErr || !booking) {
    return NextResponse.json({ error: bookingErr?.message || 'Failed to create booking' }, { status: 500 })
  }

  // Create PayPal order
  try {
    const orderId = await createPayPalOrder(fees, booking.booking_ref)

    await service
      .from('bookings')
      .update({ paypal_order_id: orderId })
      .eq('id', booking.id)

    return NextResponse.json({ orderId, bookingId: booking.id, bookingRef: booking.booking_ref, fees })
  } catch (e: any) {
    // Clean up booking on PayPal failure
    await service.from('bookings').delete().eq('id', booking.id)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
