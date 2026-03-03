import { paypalFetch } from './client'
import type { FeeBreakdown } from '@/types'

export async function createPayPalOrder(
  fees: FeeBreakdown,
  bookingRef: string
): Promise<string> {
  const res = await paypalFetch('/v2/checkout/orders', {
    method: 'POST',
    body: JSON.stringify({
      intent: 'CAPTURE',
      purchase_units: [
        {
          reference_id: bookingRef,
          description: `TalentHub Booking ${bookingRef}`,
          amount: {
            currency_code: 'USD',
            value: fees.totalPaid.toFixed(2),
            breakdown: {
              item_total: {
                currency_code: 'USD',
                value: fees.basePrice.toFixed(2),
              },
              handling: {
                currency_code: 'USD',
                value: fees.protectionFee.toFixed(2),
              },
            },
          },
          items: [
            {
              name: `TalentHub Service`,
              quantity: '1',
              unit_amount: {
                currency_code: 'USD',
                value: fees.basePrice.toFixed(2),
              },
              category: 'DIGITAL_GOODS',
            },
          ],
        },
      ],
      application_context: {
        brand_name: 'TalentHub',
        return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/bookings`,
        cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/bookings`,
      },
    }),
  })

  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.message || 'Failed to create PayPal order')
  }

  const data = await res.json()
  return data.id
}

export async function capturePayPalOrder(orderId: string): Promise<{
  captureId: string
  status: string
}> {
  const res = await paypalFetch(`/v2/checkout/orders/${orderId}/capture`, {
    method: 'POST',
  })

  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.message || 'Failed to capture PayPal order')
  }

  const data = await res.json()
  const capture =
    data.purchase_units?.[0]?.payments?.captures?.[0]

  return {
    captureId: capture?.id || '',
    status: data.status,
  }
}

export async function refundPayPalCapture(
  captureId: string,
  amount: number
): Promise<void> {
  const res = await paypalFetch(`/v2/payments/captures/${captureId}/refund`, {
    method: 'POST',
    body: JSON.stringify({
      amount: {
        currency_code: 'USD',
        value: amount.toFixed(2),
      },
    }),
  })

  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.message || 'Failed to refund PayPal capture')
  }
}
