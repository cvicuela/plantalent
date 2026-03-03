'use client'

import { useState } from 'react'
import GeoBar from '@/components/marketplace/GeoBar'
import MapPreview from '@/components/marketplace/MapPreview'
import ListingCard from '@/components/marketplace/ListingCard'
import SmartImage from '@/components/shared/SmartImage'
import { useListings } from '@/hooks/useListings'

const FILTERS = ['📅 Hoy', '👥 Capacidad', '💰 Precio', '🎭 Tipo', '⭐ Rating']

const STATIC_VENUES = [
  {
    img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=700&q=80',
    backup: 'https://images.pexels.com/photos/169190/pexels-photo-169190.jpeg?w=700',
    emoji: '🏛️', wrapClass: 'v1',
    bg: 'linear-gradient(135deg, #1a1228 0%, #5a3d8a 50%, #7B5EA7 100%)',
    badge: '⭐ 4.95 · Superhost', fav: '🤍', price: '$120/hr',
    name: 'Salón Imperial Piantini',
    meta: ['📍 2.1km', '👥 150 personas', '⭐ 4.95'],
    features: ['A/C Central', 'Cocina', 'Parking', 'WiFi 1Gbps'],
  },
  {
    img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=700&q=80',
    backup: 'https://images.pexels.com/photos/2833037/pexels-photo-2833037.jpeg?w=700',
    emoji: '🎬', wrapClass: 'v2',
    bg: 'linear-gradient(135deg, #0f1f2e 0%, #1e5f8a 50%, #2196F3 100%)',
    badge: '🔥 Muy Solicitado', fav: '❤️', price: '$85/hr',
    name: 'Estudio Creativo Blue Box',
    meta: ['📍 0.8km', '👥 40 personas', '⭐ 4.8'],
    features: ['Fondo Infinito', 'Iluminación Pro', 'Chromakey'],
  },
  {
    img: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=700&q=80',
    backup: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?w=700',
    emoji: '🎭', wrapClass: 'v3',
    bg: 'linear-gradient(135deg, #1a1212 0%, #8a2020 50%, #E91E63 100%)',
    badge: '✨ Premium', fav: '🤍', price: '$200/hr',
    name: 'Teatro Rooftop Gazcue',
    meta: ['📍 3.5km', '👥 300 personas', '⭐ 4.9'],
    features: ['Terraza 360°', 'Bar', 'Escenario', 'Catering'],
  },
]

function StaticVenues() {
  const [favs, setFavs] = useState<Record<number, boolean>>({})

  return (
    <div style={{ padding: '4px 24px 110px' }}>
      {STATIC_VENUES.map((v, i) => (
        <div key={i} className="card-press" style={{ background: '#F8F8F8', borderRadius: 20, overflow: 'hidden', marginBottom: 16, border: '1px solid #EBEBEB' }}>
          <div style={{ width: '100%', height: 180, position: 'relative', overflow: 'hidden', background: v.bg }}>
            <SmartImage
              primary={v.img}
              backup={v.backup}
              fallback={v.emoji}
              alt={v.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }}
            />
            <div style={{ position: 'absolute', bottom: 12, left: 12, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(10px)', padding: '6px 12px', borderRadius: 12, fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 800, color: 'white' }}>{v.price}</div>
            <div style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)', padding: '4px 10px', borderRadius: 10, fontSize: 11, fontWeight: 600, color: 'white' }}>{v.badge}</div>
            <button onClick={() => setFavs(f => ({ ...f, [i]: !f[i] }))} style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(0,0,0,0.5)', width: 34, height: 34, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, cursor: 'pointer', border: 'none' }}>
              {favs[i] ? '❤️' : '🤍'}
            </button>
          </div>
          <div style={{ padding: 16 }}>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 17, fontWeight: 700, marginBottom: 6 }}>{v.name}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: 'var(--muted)', marginBottom: 12, flexWrap: 'wrap' }}>
              {v.meta.map(m => <span key={m}>{m}</span>)}
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {v.features.map(f => <span key={f} className="venue-feat">{f}</span>)}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function VenuesPage() {
  const { listings, loading } = useListings('venues')

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh' }}>
      <div style={{ padding: '44px 24px 0', position: 'sticky', top: 0, zIndex: 10, background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(10px)' }}>
        <GeoBar dotColor="var(--venues)" label={<>Espacios en <strong style={{ color: 'var(--text)', marginLeft: 4 }}>Santo Domingo</strong> ↓</>} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 0 8px' }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800 }}>Venues</div>
          <span style={{ fontSize: 13, color: 'var(--muted)', cursor: 'pointer' }}>Mapa →</span>
        </div>
      </div>

      <MapPreview />

      <div style={{ display: 'flex', gap: 8, padding: '0 24px 8px', overflowX: 'auto', scrollbarWidth: 'none' }} className="no-scrollbar">
        {FILTERS.map(f => (
          <div key={f} style={{
            display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px',
            borderRadius: 12, background: '#F5F5F5', border: '1px solid #E5E5E5',
            fontSize: 12, fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0, color: '#333',
            ...(f === '📅 Hoy' ? { borderColor: 'rgba(123,94,167,0.4)', color: 'var(--venues)' } : {}),
          }}>
            {f}
          </div>
        ))}
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
          <div className="spinner" />
        </div>
      ) : listings.length > 0 ? (
        <div style={{ padding: '4px 24px 110px' }}>
          {listings.map(l => <ListingCard key={l.id} listing={l} variant="list" />)}
        </div>
      ) : (
        <StaticVenues />
      )}
    </div>
  )
}
