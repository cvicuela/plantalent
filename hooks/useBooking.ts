'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Booking } from '@/types'

export function useBooking() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function createBooking(data: {
    listingId: string
    supplierId: string
    basePrice: number
    eventDate: string
    notes?: string
  }): Promise<{ booking: Booking; orderId: string } | null> {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/payments/intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Failed to create booking')
      const result = await res.json()
      return result
    } catch (e: any) {
      setError(e.message)
      return null
    } finally {
      setLoading(false)
    }
  }

  async function captureBooking(
    orderId: string,
    bookingId: string
  ): Promise<boolean> {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/payments/capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, bookingId }),
      })
      if (!res.ok) throw new Error('Failed to capture payment')
      return true
    } catch (e: any) {
      setError(e.message)
      return false
    } finally {
      setLoading(false)
    }
  }

  async function getBookings(): Promise<Booking[]> {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return []

    const { data } = await supabase
      .from('bookings')
      .select('*, listing:listings(*), client:profiles!client_id(*), supplier:profiles!supplier_id(*)')
      .or(`client_id.eq.${user.id},supplier_id.eq.${user.id}`)
      .order('created_at', { ascending: false })

    return data || []
  }

  return { createBooking, captureBooking, getBookings, loading, error }
}
