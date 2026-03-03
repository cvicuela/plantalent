'use client'

import Link from 'next/link'
import SmartImage from '@/components/shared/SmartImage'
import type { Listing } from '@/types'

const PRICE_TYPE_LABEL: Record<string, string> = {
  hour: '/hr',
  day: '/día',
  event: '/evento',
  spot: '/spot',
  week: '/sem',
  month: '/mes',
}

const CATEGORY_COLORS: Record<string, string> = {
  talentos: 'var(--talent)',
  recursos: 'var(--recursos)',
  venues: 'var(--venues)',
  anuncios: 'var(--anuncios)',
}

const CATEGORY_FALLBACK: Record<string, string> = {
  talentos: '🎤',
  recursos: '🔊',
  venues: '🏛️',
  anuncios: '📢',
}

interface ListingCardProps {
  listing: Listing
  variant?: 'grid' | 'list'
}

export default function ListingCard({ listing, variant = 'grid' }: ListingCardProps) {
  const color = CATEGORY_COLORS[listing.category]
  const fallback = CATEGORY_FALLBACK[listing.category]
  const priceLabel = listing.price_type ? PRICE_TYPE_LABEL[listing.price_type] : ''

  if (variant === 'list') {
    return (
      <Link href={`/${listing.category}/${listing.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
        <div className="card-press" style={{
          background: '#F8F8F8',
          borderRadius: 20,
          overflow: 'hidden',
          marginBottom: 16,
          border: '1px solid #EBEBEB',
        }}>
          <div style={{ width: '100%', height: 180, position: 'relative', overflow: 'hidden' }}>
            <SmartImage
              primary={listing.main_image_url}
              fallback={fallback}
              alt={listing.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            {listing.price != null && (
              <div style={{
                position: 'absolute',
                bottom: 12,
                left: 12,
                background: 'rgba(0,0,0,0.75)',
                backdropFilter: 'blur(10px)',
                padding: '6px 12px',
                borderRadius: 12,
                fontFamily: 'Syne, sans-serif',
                fontSize: 15,
                fontWeight: 800,
                color: 'white',
              }}>
                ${listing.price}{priceLabel}
              </div>
            )}
          </div>
          <div style={{ padding: 16 }}>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 17, fontWeight: 700, marginBottom: 6 }}>
              {listing.title}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: 'var(--muted)', marginBottom: 12 }}>
              <span>📍 {listing.city}</span>
              {listing.total_reviews > 0 && <span>⭐ {listing.rating.toFixed(1)} ({listing.total_reviews})</span>}
            </div>
            {listing.subcategory && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' as const }}>
                <span style={{
                  background: `${color}18`,
                  border: `1px solid ${color}33`,
                  color,
                  padding: '4px 10px',
                  borderRadius: 8,
                  fontSize: 11,
                  fontWeight: 500,
                }}>
                  {listing.subcategory}
                </span>
              </div>
            )}
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={`/${listing.category}/${listing.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
      <div className="card-press" style={{
        background: '#F8F8F8',
        borderRadius: 16,
        overflow: 'hidden',
        border: '1px solid #EBEBEB',
      }}>
        <div style={{ width: '100%', height: 110, position: 'relative', overflow: 'hidden' }}>
          <SmartImage
            primary={listing.main_image_url}
            fallback={fallback}
            alt={listing.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div style={{ padding: 12 }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 13, fontWeight: 700, marginBottom: 4, lineHeight: 1.3 }}>
            {listing.title}
          </div>
          {listing.subcategory && (
            <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 8 }}>{listing.subcategory}</div>
          )}
          {listing.price != null && (
            <div style={{ fontSize: 15, fontWeight: 700, color, fontFamily: 'Syne, sans-serif' }}>
              ${listing.price} <span style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 400 }}>{priceLabel}</span>
            </div>
          )}
          {listing.total_reviews > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>
              ⭐ {listing.rating.toFixed(1)} ({listing.total_reviews})
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
