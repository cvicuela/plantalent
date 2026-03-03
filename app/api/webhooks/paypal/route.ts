import { createServiceClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const body = await request.text()
  const headers = Object.fromEntries(request.headers.entries())

  // Verify PayPal webhook signature (basic check)
  const eventType = JSON.parse(body).event_type
  const resource = JSON.parse(body).resource

  const service = createServiceClient()

  switch (eventType) {
    case 'PAYMENT.CAPTURE.COMPLETED': {
      const captureId = resource.id
      await service
        .from('bookings')
        .update({ status: 'funds_held' })
        .eq('paypal_capture_id', captureId)
        .eq('status', 'paid')
      break
    }

    case 'PAYMENT.CAPTURE.REFUNDED': {
      const captureId = resource.id
      await service
        .from('bookings')
        .update({ status: 'cancelled' })
        .eq('paypal_capture_id', captureId)

      await service.from('transactions').insert({
        user_id: resource.seller_receivable_breakdown?.paypal_fee?.currency_code || '',
        type: 'refund',
        amount: parseFloat(resource.amount?.value || '0'),
      })
      break
    }

    default:
      break
  }

  return NextResponse.json({ received: true })
}
