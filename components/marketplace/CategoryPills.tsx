'use client'

interface CategoryPillsProps {
  pills: { label: string; value: string }[]
  selected: string
  onSelect: (v: string) => void
  colorClass?: string
}

export default function CategoryPills({ pills, selected, onSelect, colorClass = 'cat-pill-recursos' }: CategoryPillsProps) {
  return (
    <div style={{
      display: 'flex',
      gap: 8,
      overflowX: 'auto',
      scrollbarWidth: 'none',
      paddingBottom: 8,
      margin: '0 -24px',
      paddingLeft: 24,
      paddingRight: 24,
    }} className="no-scrollbar">
      {pills.map(pill => (
        <button
          key={pill.value}
          onClick={() => onSelect(pill.value)}
          className={`cat-pill ${colorClass} ${selected === pill.value ? 'selected' : ''}`}
          style={{ border: 'none', fontFamily: 'DM Sans, sans-serif' }}
        >
          {pill.label}
        </button>
      ))}
    </div>
  )
}
