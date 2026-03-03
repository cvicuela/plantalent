'use client'

import { useState } from 'react'
import SmartImage from '@/components/shared/SmartImage'
import PackageCard from './PackageCard'
import ReviewCard from './ReviewCard'
import BookingFlow from '@/components/booking/BookingFlow'
import type { Listing, Review } from '@/types'

interface TalentProfileProps {
  listing: Listing
  reviews: Review[]
}

export default function TalentProfile({ listing, reviews }: TalentProfileProps) {
  const [showBooking, setShowBooking] = useState(false)

  const tags = listing.subcategory?.split(',').map(t => t.trim()) || []

  return (
    <>
      <div style={{ background: '#ffffff', minHeight: '100vh', paddingBottom: 100 }}>
        {/* Cover */}
        <div style={{
          width: '100%',
          height: 240,
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #FF3366 0%, #FF6B9D 40%, #c0065a 100%)',
        }}>
          <SmartImage
            primary={listing.main_image_url}
            fallback="🎤"
            alt={listing.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }}
          />
          <div style={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: '#FF3366',
            color: 'white',
            fontSize: 11,
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: 20,
            letterSpacing: 1,
            animation: 'pulse 2s infinite',
          }}>
            ● DISPONIBLE
          </div>
        </div>

        {/* Avatar */}
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', top: -50, left: 24, zIndex: 3 }}>
            <div style={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              border: '4px solid #ffffff',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, #FF3366, #FF8C69)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 40,
            }}>
              <SmartImage
                primary={listing.supplier?.avatar_url}
                fallback="🎤"
                alt={listing.supplier?.full_name || ''}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>

        {/* Info */}
        <div style={{ padding: '60px 24px 24px' }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 28, fontWeight: 800, lineHeight: 1.1, marginBottom: 4 }}>
            {listing.title} <span style={{ color: 'var(--talent)', fontSize: 14 }}>✓</span>
          </div>
          <div style={{ color: 'var(--talent)', fontSize: 13, fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase' as const, marginBottom: 12 }}>
            🎵 {listing.subcategory || 'Artista'}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--muted)', fontSize: 13, marginBottom: 16, flexWrap: 'wrap' as const }}>
            <span>📍 {listing.city}, DR</span>
            <span style={{ color: 'var(--recursos)' }}>● Disponible hoy</span>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 24, marginBottom: 20 }}>
            <div style={{ textAlign: 'center' as const }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800 }}>{listing.rating.toFixed(1)}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>Rating</div>
            </div>
            <div style={{ textAlign: 'center' as const }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800 }}>{listing.total_reviews}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>Reseñas</div>
            </div>
            <div style={{ textAlign: 'center' as const }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800 }}>
                {listing.supplier?.reputation_score || 100}%
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>Reputación</div>
            </div>
          </div>

          {/* Bio */}
          {listing.description && (
            <div style={{ fontSize: 14, lineHeight: 1.6, color: '#555', marginBottom: 20 }}>
              {listing.description}
            </div>
          )}

          {/* Tags */}
          {tags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: 8, marginBottom: 24 }}>
              {tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          )}

          {/* Social */}
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
            Redes Sociales
          </div>
          <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
            <button style={{
              flex: 1, padding: 12, borderRadius: 14, display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer',
              border: 'none', background: 'linear-gradient(135deg, #E1306C, #C13584, #833AB4)', color: 'white',
            }}>📸 IG</button>
            <button style={{
              flex: 1, padding: 12, borderRadius: 14, display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer',
              border: 'none', background: '#FF0000', color: 'white',
            }}>▶ YouTube</button>
            <button style={{
              flex: 1, padding: 12, borderRadius: 14, display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer',
              border: '1px solid #333', background: '#000', color: 'white',
            }}>🎵 TikTok</button>
          </div>

          {/* Reviews */}
          {reviews.length > 0 && (
            <>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
                Reseñas
              </div>
              <div style={{
                display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8,
                scrollbarWidth: 'none', margin: '0 -24px', paddingLeft: 24, paddingRight: 24,
              }} className="no-scrollbar">
                {reviews.map(r => <ReviewCard key={r.id} review={r} />)}
              </div>
            </>
          )}

          {/* Packages */}
          {listing.price != null && (
            <>
              <div style={{ marginTop: 24, fontFamily: 'Syne, sans-serif', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
                Paquetes Disponibles
              </div>
              <PackageCard
                name="Paquete Básico"
                description="Servicio estándar"
                price={listing.price}
                priceType={listing.price_type || 'event'}
              />
            </>
          )}

          <button
            onClick={() => setShowBooking(true)}
            className="book-btn"
          >
            📅 Reservar Ahora · Disponible Hoy
          </button>
        </div>
      </div>

      {showBooking && (
        <BookingFlow
          listing={listing}
          onClose={() => setShowBooking(false)}
        />
      )}
    </>
  )
}
