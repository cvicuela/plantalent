'use client'

import { useState } from 'react'
import SearchBar from '@/components/marketplace/SearchBar'
import CategoryPills from '@/components/marketplace/CategoryPills'
import GeoBar from '@/components/marketplace/GeoBar'
import ListingCard from '@/components/marketplace/ListingCard'
import SmartImage from '@/components/shared/SmartImage'
import { useListings } from '@/hooks/useListings'
import Link from 'next/link'

const PILLS = [
  { label: 'Todo', value: '' },
  { label: '🎤 Cantantes', value: 'Cantantes' },
  { label: '🎧 DJs', value: 'DJs' },
  { label: '😂 Comediantes', value: 'Comediantes' },
  { label: '📸 Modelos', value: 'Modelos' },
  { label: '🎭 Animadores', value: 'Animadores' },
]

// Static featured talent from index.html for when no Supabase data
function FeaturedTalent() {
  return (
    <>
      {/* Cover hero */}
      <div style={{ position: 'relative' }}>
        <div style={{
          width: '100%', height: 240, position: 'relative', overflow: 'hidden',
          background: 'linear-gradient(135deg, #FF3366 0%, #FF6B9D 40%, #c0065a 100%)',
        }}>
          <SmartImage
            primary="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80"
            backup="https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?w=800"
            fallback="🎵"
            alt="concert cover"
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }}
          />
          <div style={{
            position: 'absolute', top: 16, right: 16,
            background: '#FF3366', color: 'white', fontSize: 11, fontWeight: 700,
            padding: '4px 10px', borderRadius: 20, letterSpacing: 1,
            animation: 'pulse 2s infinite',
          }}>● EN VIVO HOY</div>
        </div>
        <div style={{ position: 'absolute', bottom: -50, left: 24, zIndex: 3 }}>
          <div style={{
            width: 100, height: 100, borderRadius: '50%', border: '4px solid #ffffff',
            overflow: 'hidden', background: 'linear-gradient(135deg, #FF3366, #FF8C69)',
            fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <SmartImage
              primary="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80"
              backup="https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?w=200"
              fallback="🎤"
              alt="Valentina Ríos"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: '60px 24px 24px' }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 28, fontWeight: 800, lineHeight: 1.1, marginBottom: 4 }}>
          Valentina Ríos <span style={{ color: 'var(--talent)', fontSize: 14 }}>✓</span>
        </div>
        <div style={{ color: 'var(--talent)', fontSize: 13, fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: 12 }}>
          🎵 Cantante · DJ · Animadora
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--muted)', fontSize: 13, marginBottom: 16, flexWrap: 'wrap' }}>
          <span>📍 Santo Domingo, DR</span>
          <span style={{ color: 'var(--recursos)' }}>● Disponible hoy</span>
        </div>

        <div style={{ display: 'flex', gap: 24, marginBottom: 20 }}>
          {[['4.9','Rating'],['312','Eventos'],['98%','Responde'],['52k','Seguidores']].map(([num, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800 }}>{num}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 14, lineHeight: 1.6, color: '#555', marginBottom: 20 }}>
          Cantante urbana y animadora de eventos con 8 años de experiencia. Especialista en bodas, corporativos y festivales.
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
          {['Bachata','Pop Latino','Reggaeton','Jazz','MC'].map(t => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Reseñas</div>
        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8, scrollbarWidth: 'none', margin: '0 -24px', paddingLeft: 24, paddingRight: 24 }} className="no-scrollbar">
          {[
            { stars: 5, text: '¡La mejor animadora! Hizo que nuestra boda fuera mágica.', author: 'María G. · hace 2 días' },
            { stars: 5, text: 'Valentina transformó el evento. Todos quedaron encantados.', author: 'Empresa XYZ · hace 1 sem' },
            { stars: 4, text: 'Muy talentosa y puntual. La contrataría de nuevo.', author: 'Roberto M. · hace 3 sem' },
          ].map((r, i) => (
            <div key={i} style={{ minWidth: 220, background: '#F8F8F8', borderRadius: 16, padding: 16, border: '1px solid #EBEBEB', flexShrink: 0 }}>
              <div style={{ color: '#FFD700', fontSize: 13, marginBottom: 8 }}>{'★'.repeat(r.stars)}{'☆'.repeat(5-r.stars)}</div>
              <div style={{ fontSize: 13, color: '#444', lineHeight: 1.5, marginBottom: 10 }}>&ldquo;{r.text}&rdquo;</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>— {r.author}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 24 }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Paquetes Disponibles</div>
          {[
            { name: 'Set Musical 2hrs', desc: 'Voz + Equipo básico incluido', price: '$350', unit: 'por set' },
            { name: 'Evento Completo', desc: '4hrs · MC + Shows + DJ', price: '$900', unit: 'todo incluido' },
            { name: 'Corporativo Premium', desc: '6hrs + Video disponible', price: '$1,500', unit: 'custom' },
          ].map((pkg, i) => (
            <div key={i} style={{ background: '#F8F8F8', borderRadius: 16, padding: 16, marginBottom: 12, border: '1px solid #EBEBEB', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h4 style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{pkg.name}</h4>
                <p style={{ fontSize: 12, color: 'var(--muted)' }}>{pkg.desc}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800, color: 'var(--talent)' }}>{pkg.price}</span>
                <span style={{ fontSize: 11, color: 'var(--muted)', display: 'block' }}>{pkg.unit}</span>
              </div>
            </div>
          ))}
        </div>

        <Link href="/login" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          width: '100%', padding: 18, background: 'var(--talent)', color: 'white',
          border: 'none', borderRadius: 16, fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 700,
          cursor: 'pointer', marginTop: 20, textDecoration: 'none',
        }}>
          📅 Reservar Ahora · Disponible Hoy
        </Link>
      </div>
    </>
  )
}

export default function TalentosPage() {
  const [search, setSearch] = useState('')
  const [subcategory, setSubcategory] = useState('')
  const { listings, loading } = useListings('talentos', subcategory || undefined, search || undefined)

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh', paddingBottom: 100 }}>
      {/* Header */}
      <div style={{
        padding: '44px 24px 14px',
        background: 'linear-gradient(to bottom, rgba(255,51,102,0.06), transparent)',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(10px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 22, fontWeight: 800 }}>Talentos</h1>
          <span style={{ fontSize: 13, color: 'var(--muted)', cursor: 'pointer' }}>Filtros ⚙️</span>
        </div>
        <SearchBar value={search} onChange={setSearch} placeholder="Buscar cantante, DJ, comediante..." />
        <div style={{ marginTop: 12 }}>
          <CategoryPills pills={PILLS} selected={subcategory} onSelect={setSubcategory} colorClass="cat-pill-talent" />
        </div>
        <GeoBar />
      </div>

      {/* Content */}
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
          <div className="spinner" />
        </div>
      ) : listings.length > 0 ? (
        <div style={{ padding: '0 24px' }}>
          {listings.map(l => <ListingCard key={l.id} listing={l} variant="list" />)}
        </div>
      ) : (
        <FeaturedTalent />
      )}
    </div>
  )
}
