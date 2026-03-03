'use client'

import { useEffect, useState } from 'react'
import { haversineDistance, formatDistance } from '@/utils/distance'

interface LocationState {
  lat: number | null
  lng: number | null
  city: string
  loading: boolean
  error: string | null
}

export function useLocation() {
  const [state, setState] = useState<LocationState>({
    lat: null,
    lng: null,
    city: 'Santo Domingo',
    loading: true,
    error: null,
  })

  useEffect(() => {
    if (!navigator.geolocation) {
      setState(s => ({ ...s, loading: false }))
      return
    }

    navigator.geolocation.getCurrentPosition(
      pos => {
        setState({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          city: 'Tu ubicación',
          loading: false,
          error: null,
        })
      },
      () => {
        setState(s => ({ ...s, loading: false }))
      },
      { timeout: 5000 }
    )
  }, [])

  function distanceTo(lat: number, lng: number): string | null {
    if (state.lat === null || state.lng === null) return null
    const km = haversineDistance(state.lat, state.lng, lat, lng)
    return formatDistance(km)
  }

  return { ...state, distanceTo }
}
