const PRICE_TYPE_LABEL: Record<string, string> = {
  hour: 'por hora',
  day: 'por día',
  event: 'por evento',
  spot: 'por spot',
  week: 'por semana',
  month: 'por mes',
}

interface PackageCardProps {
  name: string
  description: string
  price: number
  priceType: string
}

export default function PackageCard({ name, description, price, priceType }: PackageCardProps) {
  return (
    <div style={{
      background: '#F8F8F8',
      borderRadius: 16,
      padding: 16,
      marginBottom: 12,
      border: '1px solid #EBEBEB',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <div>
        <h4 style={{ fontFamily: 'Syne, sans-serif', fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{name}</h4>
        <p style={{ fontSize: 12, color: 'var(--muted)' }}>{description}</p>
      </div>
      <div style={{ textAlign: 'right' as const }}>
        <span style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 800, color: 'var(--talent)' }}>
          ${price}
        </span>
        <span style={{ fontSize: 11, color: 'var(--muted)', display: 'block' }}>
          {PRICE_TYPE_LABEL[priceType] || priceType}
        </span>
      </div>
    </div>
  )
}
