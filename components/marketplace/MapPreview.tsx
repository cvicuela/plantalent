export default function MapPreview() {
  return (
    <div style={{
      margin: '16px 24px',
      height: 160,
      background: 'linear-gradient(135deg, #f0ecf8 0%, #e8e0f5 50%, #f0ecf8 100%)',
      borderRadius: 20,
      border: '1px solid rgba(123,94,167,0.25)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(rgba(123,94,167,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(123,94,167,0.2) 1px, transparent 1px)',
        backgroundSize: '30px 30px',
      }} />
      <div className="map-dot" style={{ background: 'var(--venues)', top: '40%', left: '30%', animationDelay: '0s' }} />
      <div className="map-dot" style={{ background: 'var(--talent)', top: '30%', left: '55%', animationDelay: '0.4s' }} />
      <div className="map-dot" style={{ background: 'var(--recursos)', top: '55%', left: '70%', animationDelay: '0.8s' }} />
      <div className="map-dot" style={{ background: 'var(--anuncios)', top: '60%', left: '40%', animationDelay: '1.2s' }} />
      <div style={{
        fontFamily: 'Syne, sans-serif',
        fontSize: 13,
        fontWeight: 700,
        color: 'rgba(90,60,150,0.6)',
        zIndex: 2,
      }}>
        📍 Ver mapa completo
      </div>
    </div>
  )
}
