'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import BookingCalendar from './BookingCalendar'
import PayPalButton from './PayPalButton'
import { calculateFees, formatCurrency } from '@/utils/fees'
import type { Listing } from '@/types'

interface BookingFlowProps {
  listing: Listing
  onClose: () => void
}

type Step = 'date' | 'review' | 'pay' | 'success'

export default function BookingFlow({ listing, onClose }: BookingFlowProps) {
  const router = useRouter()
  const [step, setStep] = useState<Step>('date')
  const [eventDate, setEventDate] = useState('')
  const [notes, setNotes] = useState('')
  const [orderId, setOrderId] = useState('')
  const [bookingId, setBookingId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const price = listing.price || 0
  const fees = calculateFees(price, listing.category === 'anuncios')

  async function handleDateConfirm() {
    if (!eventDate) { setError('Selecciona una fecha'); return }
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/payments/intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          listingId: listing.id,
          supplierId: listing.supplier_id,
          basePrice: price,
          eventDate,
          notes,
        }),
      })
      if (!res.ok) {
        const d = await res.json()
        throw new Error(d.error || 'Error al crear reserva')
      }
      const data = await res.json()
      setOrderId(data.orderId)
      setBookingId(data.bookingId)
      setStep('review')
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  function handleSuccess() {
    setStep('success')
    setTimeout(() => {
      router.push('/dashboard/bookings')
    }, 2000)
  }

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 200,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
    }}>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
      />

      {/* Sheet */}
      <div style={{
        position: 'relative',
        background: '#fff',
        borderRadius: '24px 24px 0 0',
        padding: '24px 24px 40px',
        zIndex: 1,
        maxHeight: '90vh',
        overflowY: 'auto',
      }}>
        <div style={{ width: 40, height: 4, background: '#e0e0e0', borderRadius: 2, margin: '0 auto 20px' }} />

        {step === 'date' && (
          <>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, marginBottom: 6 }}>
              Reservar · {listing.title}
            </h2>
            <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 24 }}>
              Completa tu reserva con pago seguro via PayPal
            </p>
            <BookingCalendar value={eventDate} onChange={setEventDate} />
            <div style={{ marginTop: 16 }}>
              <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 8 }}>
                Notas adicionales (opcional)
              </label>
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Tipo de evento, requerimientos especiales..."
                rows={3}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: '#F5F5F5',
                  border: '1px solid #E0E0E0',
                  borderRadius: 14,
                  fontSize: 14,
                  fontFamily: 'DM Sans, sans-serif',
                  resize: 'none',
                  outline: 'none',
                }}
              />
            </div>

            {/* Fee breakdown */}
            <div style={{ background: '#F8F8F8', borderRadius: 16, padding: 16, marginTop: 20, border: '1px solid #EBEBEB' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 8 }}>
                <span>Servicio</span>
                <span>{formatCurrency(fees.basePrice)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 8, color: 'var(--muted)' }}>
                <span>Fee de protección (3%)</span>
                <span>{formatCurrency(fees.protectionFee)}</span>
              </div>
              <div style={{ height: 1, background: '#E0E0E0', margin: '12px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 700 }}>
                <span>Total</span>
                <span style={{ color: 'var(--talent)', fontFamily: 'Syne, sans-serif' }}>{formatCurrency(fees.totalPaid)}</span>
              </div>
            </div>

            {error && <p style={{ color: 'var(--talent)', fontSize: 13, marginTop: 12 }}>{error}</p>}

            <button
              onClick={handleDateConfirm}
              disabled={loading}
              style={{
                width: '100%',
                padding: 18,
                background: loading ? '#ccc' : 'var(--talent)',
                color: 'white',
                border: 'none',
                borderRadius: 16,
                fontFamily: 'Syne, sans-serif',
                fontSize: 16,
                fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer',
                marginTop: 20,
              }}
            >
              {loading ? 'Procesando...' : `Continuar al pago · ${formatCurrency(fees.totalPaid)}`}
            </button>
          </>
        )}

        {step === 'review' && (
          <>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, marginBottom: 20 }}>
              Paga con PayPal
            </h2>
            <div style={{ background: '#F8F8F8', borderRadius: 16, padding: 16, marginBottom: 20, border: '1px solid #EBEBEB' }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{listing.title}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 12 }}>📅 {eventDate}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 700 }}>
                <span>Total</span>
                <span style={{ color: 'var(--talent)', fontFamily: 'Syne, sans-serif' }}>{formatCurrency(fees.totalPaid)}</span>
              </div>
            </div>
            <PayPalButton
              orderId={orderId}
              bookingId={bookingId}
              onSuccess={handleSuccess}
              onError={err => { setError(err); setStep('date') }}
            />
            <button
              onClick={() => setStep('date')}
              style={{ width: '100%', padding: 14, background: 'none', border: '1px solid #e0e0e0', borderRadius: 14, cursor: 'pointer', marginTop: 12, fontSize: 14, color: 'var(--muted)' }}
            >
              ← Volver
            </button>
          </>
        )}

        {step === 'success' && (
          <div style={{ textAlign: 'center' as const, padding: '20px 0' }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800, marginBottom: 8 }}>¡Reserva Confirmada!</h2>
            <p style={{ fontSize: 14, color: 'var(--muted)' }}>Tu pago está protegido. Redirigiendo a tus reservas...</p>
          </div>
        )}
      </div>
    </div>
  )
}
