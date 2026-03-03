'use client'

interface BookingCalendarProps {
  value: string
  onChange: (date: string) => void
}

export default function BookingCalendar({ value, onChange }: BookingCalendarProps) {
  const today = new Date().toISOString().split('T')[0]

  return (
    <div>
      <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 8 }}>
        Fecha del evento
      </label>
      <input
        type="date"
        value={value}
        min={today}
        onChange={e => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '14px 16px',
          background: '#F5F5F5',
          border: '1px solid #E0E0E0',
          borderRadius: 14,
          fontSize: 15,
          fontFamily: 'DM Sans, sans-serif',
          color: 'var(--text)',
          outline: 'none',
        }}
      />
    </div>
  )
}
