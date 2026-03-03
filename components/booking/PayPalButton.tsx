'use client'

import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js'

interface PayPalButtonProps {
  orderId: string
  bookingId: string
  onSuccess: () => void
  onError: (err: string) => void
}

export default function PayPalButton({ orderId, bookingId, onSuccess, onError }: PayPalButtonProps) {
  return (
    <PayPalScriptProvider
      options={{
        clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '',
        currency: 'USD',
      }}
    >
      <PayPalButtons
        style={{ layout: 'vertical', shape: 'rect', color: 'gold' }}
        createOrder={() => Promise.resolve(orderId)}
        onApprove={async () => {
          try {
            const res = await fetch('/api/payments/capture', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ orderId, bookingId }),
            })
            if (!res.ok) throw new Error('Capture failed')
            onSuccess()
          } catch (e: any) {
            onError(e.message)
          }
        }}
        onError={err => onError(String(err))}
      />
    </PayPalScriptProvider>
  )
}
