interface RatingStarsProps {
  rating: number
  size?: number
  showNumber?: boolean
  count?: number
}

export default function RatingStars({ rating, size = 13, showNumber = true, count }: RatingStarsProps) {
  const stars = Math.round(rating)
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: size }}>
      <span style={{ color: '#FFD700', letterSpacing: 1 }}>
        {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
      </span>
      {showNumber && (
        <span style={{ color: '#777', fontSize: size - 1 }}>
          {rating.toFixed(1)}{count !== undefined ? ` (${count})` : ''}
        </span>
      )}
    </span>
  )
}
