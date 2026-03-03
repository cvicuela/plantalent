import type { Review } from '@/types'

interface ReviewCardProps {
  review: Review
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const days = Math.floor(diff / 86400000)
  if (days < 1) return 'hoy'
  if (days === 1) return 'hace 1 día'
  if (days < 7) return `hace ${days} días`
  if (days < 30) return `hace ${Math.floor(days / 7)} sem`
  return `hace ${Math.floor(days / 30)} mes`
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating)
  return (
    <div style={{
      minWidth: 220,
      background: '#F8F8F8',
      borderRadius: 16,
      padding: 16,
      border: '1px solid #EBEBEB',
      flexShrink: 0,
    }}>
      <div style={{ color: '#FFD700', fontSize: 13, marginBottom: 8 }}>{stars}</div>
      {review.comment && (
        <div style={{ fontSize: 13, color: '#444', lineHeight: 1.5, marginBottom: 10 }}>
          &ldquo;{review.comment}&rdquo;
        </div>
      )}
      <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>
        — {review.reviewer?.full_name || 'Anónimo'} · {timeAgo(review.created_at)}
      </div>
    </div>
  )
}
