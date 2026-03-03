'use client'

import SmartImage from '@/components/shared/SmartImage'
import { useListings } from '@/hooks/useListings'
import ListingCard from '@/components/marketplace/ListingCard'

const AD_TYPES = [
  {
    img: 'https://images.unsplash.com/photo-1570612861542-284f4c12e75f?w=300&q=80',
    backup: 'https://images.pexels.com/photos/1563256/pexels-photo-1563256.jpeg?w=300',
    icon: '🗺️', wrapClass: 'billboard',
    bg: 'linear-gradient(135deg, #1a1200, #FF8C00 150%)',
    name: 'Vallas Externas', count: '24 disponibles', price: 'desde $80/día',
    color: 'var(--anuncios)', topColor: 'var(--anuncios)',
  },
  {
    img: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=300&q=80',
    backup: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?w=300',
    icon: '📱', wrapClass: 'digital',
    bg: 'linear-gradient(135deg, #001a10, #00C9A7 150%)',
    name: 'Digital & Social', count: 'YouTube, Podcast', price: 'desde $25/día',
    color: 'var(--recursos)', topColor: 'var(--recursos)',
  },
  {
    img: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=300&q=80',
    backup: 'https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?w=300',
    icon: '📰', wrapClass: 'print',
    bg: 'linear-gradient(135deg, #0e0a1a, #7B5EA7 150%)',
    name: 'Prensa & Revista', count: '12 periódicos', price: 'desde $150/pub',
    color: 'var(--venues)', topColor: 'var(--venues)',
  },
  {
    img: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=300&q=80',
    backup: 'https://images.pexels.com/photos/1626481/pexels-photo-1626481.jpeg?w=300',
    icon: '🎙️', wrapClass: 'radio',
    bg: 'linear-gradient(135deg, #1a0511, #FF3366 150%)',
    name: 'Radio & Podcast', count: '8 emisoras', price: 'desde $40/spot',
    color: 'var(--talent)', topColor: 'var(--talent)',
  },
]

const FEATURED_ADS = [
  {
    img: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=200&q=80',
    backup: 'https://images.pexels.com/photos/1187317/pexels-photo-1187317.jpeg?w=200',
    icon: '🗺️', thumbClass: 't1',
    bg: 'linear-gradient(135deg, #1a1200, #FF8C00)',
    name: 'Valla LED Autopista Duarte Km4',
    location: '📍 SD · 180k vehículos/día',
    price: '$120', priceUnit: '/día', priceColor: 'var(--anuncios)',
    avail: '● Disponible',
  },
  {
    img: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=200&q=80',
    backup: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?w=200',
    icon: '📺', thumbClass: 't2',
    bg: 'linear-gradient(135deg, #0D001A, #7B5EA7)',
    name: 'Pantalla Digital Acento.com.do',
    location: '💻 Digital · 2.1M visitas/mes',
    price: '$300', priceUnit: '/sem', priceColor: 'var(--venues)',
    avail: '● Disponible',
  },
  {
    img: 'https://images.unsplash.com/photo-1593697820826-6b3b8b0b8e7a?w=200&q=80',
    backup: 'https://images.pexels.com/photos/1626481/pexels-photo-1626481.jpeg?w=200',
    icon: '🎙️', thumbClass: 't3',
    bg: 'linear-gradient(135deg, #001A0D, #00C9A7)',
    name: 'Spot Z101 FM – Prime Time',
    location: '📻 SD · 350k oyentes',
    price: '$85', priceUnit: '/spot', priceColor: 'var(--talent)',
    avail: '● 3 slots libres',
  },
]

function StaticAnuncios() {
  return (
    <>
      {/* Hero */}
      <div style={{ margin: '16px 24px', background: 'linear-gradient(135deg, #FF8C00, #FF5722)', borderRadius: 20, padding: 20, position: 'relative', overflow: 'hidden', color: 'white' }}>
        <SmartImage
          primary="https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&q=80"
          backup="https://images.pexels.com/photos/2510428/pexels-photo-2510428.jpeg?w=800"
          fallback="📢"
          alt="ads"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.2 }}
        />
        <div style={{ position: 'absolute', right: -10, top: -10, fontSize: 100, opacity: 0.15, pointerEvents: 'none' }}>📢</div>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800, marginBottom: 6, position: 'relative', zIndex: 1 }}>Llega a miles hoy 🚀</h2>
        <p style={{ fontSize: 13, opacity: 0.85, position: 'relative', zIndex: 1 }}>Vallas, digital, print, radio, podcast y más. Todo en un lugar.</p>
        <button style={{ marginTop: 14, display: 'inline-flex', background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.3)', color: 'white', padding: '10px 20px', borderRadius: 12, fontSize: 13, fontWeight: 700, cursor: 'pointer', position: 'relative', zIndex: 1 }}>
          Crear campaña →
        </button>
      </div>

      {/* Ad type header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '8px 0 10px' }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 700, paddingLeft: 24 }}>Tipos de Anuncio</div>
      </div>

      {/* Ad Types Grid */}
      <div style={{ padding: '0 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
        {AD_TYPES.map((a, i) => (
          <div key={i} className="card-press" style={{ background: '#F8F8F8', borderRadius: 16, padding: 16, border: '1px solid #EBEBEB', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: a.color }} />
            <div style={{ width: '100%', height: 70, borderRadius: 10, overflow: 'hidden', marginBottom: 10, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', background: a.bg }}>
              <SmartImage
                primary={a.img}
                backup={a.backup}
                fallback={a.icon}
                alt={a.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0, opacity: 0.65 }}
              />
              <span style={{ fontSize: 26, position: 'relative', zIndex: 1, display: 'none' }}>{a.icon}</span>
            </div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{a.name}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)' }}>{a.count}</div>
            <div style={{ fontSize: 13, fontWeight: 700, marginTop: 8, color: a.color }}>{a.price}</div>
          </div>
        ))}
      </div>

      {/* Featured */}
      <div style={{ padding: '0 24px', marginBottom: 110 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 700 }}>Espacios Destacados</h3>
          <span style={{ fontSize: 13, color: 'var(--muted)', cursor: 'pointer' }}>Ver todo →</span>
        </div>
        {FEATURED_ADS.map((ad, i) => (
          <div key={i} style={{ background: '#F8F8F8', borderRadius: 16, padding: 16, marginBottom: 12, border: '1px solid #EBEBEB', display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 80, height: 70, borderRadius: 12, overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, background: ad.bg }}>
              <SmartImage
                primary={ad.img}
                backup={ad.backup}
                fallback={ad.icon}
                alt={ad.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0, opacity: 0.8 }}
              />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 14, fontWeight: 700, marginBottom: 4, lineHeight: 1.3 }}>{ad.name}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 4 }}>{ad.location}</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 800, color: ad.priceColor }}>
                  {ad.price}<span style={{ fontSize: 11, fontWeight: 400, color: 'var(--muted)' }}>{ad.priceUnit}</span>
                </div>
                <span style={{ fontSize: 10, color: 'var(--recursos)', fontWeight: 600, background: 'rgba(0,201,167,0.1)', padding: '3px 8px', borderRadius: 8 }}>
                  {ad.avail}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default function AnunciosPage() {
  const { listings, loading } = useListings('anuncios')

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh' }}>
      <div style={{ padding: '44px 24px 0', position: 'sticky', top: 0, zIndex: 10, background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(10px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 0 14px' }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800 }}>Anuncios</div>
          <span style={{ fontSize: 13, color: 'var(--muted)', cursor: 'pointer' }}>Mis campañas →</span>
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
          <div className="spinner" />
        </div>
      ) : listings.length > 0 ? (
        <div style={{ padding: '0 24px 110px' }}>
          {listings.map(l => <ListingCard key={l.id} listing={l} variant="list" />)}
        </div>
      ) : (
        <StaticAnuncios />
      )}
    </div>
  )
}
