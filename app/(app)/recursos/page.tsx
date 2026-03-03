'use client'

import { useState } from 'react'
import SearchBar from '@/components/marketplace/SearchBar'
import CategoryPills from '@/components/marketplace/CategoryPills'
import GeoBar from '@/components/marketplace/GeoBar'
import ListingCard from '@/components/marketplace/ListingCard'
import SmartImage from '@/components/shared/SmartImage'
import { useListings } from '@/hooks/useListings'

const PILLS = [
  { label: 'Todo', value: '' },
  { label: '🎵 Audio', value: 'Audio' },
  { label: '💡 Luces', value: 'Luces' },
  { label: '📷 Video', value: 'Video' },
  { label: '🎪 Escenario', value: 'Escenario' },
  { label: '🎤 Micros', value: 'Micros' },
  { label: '📡 Streaming', value: 'Streaming' },
]

const STATIC_RECURSOS = [
  {
    img: 'https://images.unsplash.com/photo-1571266028243-d220c6a7de96?w=400&q=80',
    backup: 'https://images.pexels.com/photos/164938/pexels-photo-164938.jpeg?w=400',
    icon: '🔊', badge: 'POPULAR', badgeColor: 'var(--recursos)',
    wrapClass: 'audio', name: 'Sistema JBL Line Array 2KW',
    specs: 'Incluye SUB + técnico', price: '$180', unit: '/día', rating: '4.9', reviews: '48',
  },
  {
    img: 'https://images.unsplash.com/photo-1516450137517-162bfbeb8dba?w=400&q=80',
    backup: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?w=400',
    icon: '💡', badge: null,
    wrapClass: 'lights', name: 'Kit Iluminación 16 Moving Heads',
    specs: 'DMX + controlador', price: '$220', unit: '/día', rating: '4.8', reviews: '31',
  },
  {
    img: 'https://images.unsplash.com/photo-1498550744921-75f79806b8a7?w=400&q=80',
    backup: 'https://images.pexels.com/photos/3379934/pexels-photo-3379934.jpeg?w=400',
    icon: '📷', badge: 'NUEVO', badgeColor: 'var(--venues)',
    wrapClass: 'video', name: 'Videógrafo + Drone 4K',
    specs: 'Edición incluida', price: '$400', unit: '/evento', rating: '5.0', reviews: '12',
  },
  {
    img: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&q=80',
    backup: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?w=400',
    icon: '🎪', badge: null,
    wrapClass: 'stage', name: 'Escenario Modular 6x4m',
    specs: 'Montaje incluido', price: '$350', unit: '/día', rating: '4.7', reviews: '22',
  },
  {
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    backup: 'https://images.pexels.com/photos/144429/pexels-photo-144429.jpeg?w=400',
    icon: '🎤', badge: null,
    wrapClass: 'mic', name: 'Kit 4 Micros Inalámbricos',
    specs: 'Shure ULX-D', price: '$90', unit: '/día', rating: '4.9', reviews: '67',
  },
  {
    img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&q=80',
    backup: 'https://images.pexels.com/photos/3244513/pexels-photo-3244513.jpeg?w=400',
    icon: '📡', badge: null,
    wrapClass: 'stream', name: 'Kit Streaming Pro 4K',
    specs: 'OBS + Encoder + CDN', price: '$150', unit: '/día', rating: '4.8', reviews: '19',
  },
]

const WRAP_BG: Record<string, string> = {
  audio:  'linear-gradient(135deg, #0D1F1A, #00C9A7 200%)',
  lights: 'linear-gradient(135deg, #1a1a0D, #FFD700 200%)',
  video:  'linear-gradient(135deg, #0D0D1F, #7B5EA7 200%)',
  stage:  'linear-gradient(135deg, #1F0D0D, #FF3366 200%)',
  mic:    'linear-gradient(135deg, #0d1f1a, #005c50)',
  stream: 'linear-gradient(135deg, #1a1500, #c9a000)',
}

function StaticRecursos() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '20px 24px 110px' }}>
      {STATIC_RECURSOS.map((r, i) => (
        <div key={i} className="card-press" style={{ background: '#F8F8F8', borderRadius: 16, overflow: 'hidden', border: '1px solid #EBEBEB' }}>
          <div style={{ width: '100%', height: 110, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', background: WRAP_BG[r.wrapClass] }}>
            <SmartImage
              primary={r.img}
              backup={r.backup}
              fallback={r.icon}
              alt={r.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0, opacity: 0.75 }}
            />
            {r.badge && (
              <div style={{ position: 'absolute', top: 8, right: 8, zIndex: 2, background: r.badgeColor || 'var(--recursos)', color: r.badgeColor === 'var(--venues)' ? 'white' : '#000', fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 10 }}>
                {r.badge}
              </div>
            )}
          </div>
          <div style={{ padding: 12 }}>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 13, fontWeight: 700, marginBottom: 4, lineHeight: 1.3 }}>{r.name}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 8 }}>{r.specs}</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--recursos)', fontFamily: 'Syne, sans-serif' }}>
              {r.price} <span style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 400 }}>{r.unit}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>
              ⭐ {r.rating} ({r.reviews})
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function RecursosPage() {
  const [search, setSearch] = useState('')
  const [subcategory, setSubcategory] = useState('')
  const { listings, loading } = useListings('recursos', subcategory || undefined, search || undefined)

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh' }}>
      <div style={{
        padding: '44px 24px 0',
        background: 'linear-gradient(to bottom, rgba(0,168,132,0.05), transparent)',
        position: 'sticky', top: 0, zIndex: 10,
        background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(10px)',
      }}>
        <GeoBar />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 0 14px' }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 24, fontWeight: 800 }}>Recursos</div>
          <span style={{ fontSize: 13, color: 'var(--muted)', cursor: 'pointer' }}>Ver todo →</span>
        </div>
        <SearchBar value={search} onChange={setSearch} placeholder="Buscar equipos, sonido, luces..." />
        <div style={{ marginTop: 12 }}>
          <CategoryPills pills={PILLS} selected={subcategory} onSelect={setSubcategory} colorClass="cat-pill-recursos" />
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
          <div className="spinner" />
        </div>
      ) : listings.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '20px 24px 110px' }}>
          {listings.map(l => <ListingCard key={l.id} listing={l} variant="grid" />)}
        </div>
      ) : (
        <StaticRecursos />
      )}
    </div>
  )
}
