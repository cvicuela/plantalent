'use client'

import { useState } from 'react'

interface SmartImageProps {
  primary: string | null | undefined
  backup?: string | null
  fallback: string
  alt: string
  className?: string
  style?: React.CSSProperties
}

export default function SmartImage({
  primary,
  backup,
  fallback,
  alt,
  className = '',
  style,
}: SmartImageProps) {
  const [src, setSrc] = useState<string | null>(primary || null)
  const [failed, setFailed] = useState(false)
  const [triedBackup, setTriedBackup] = useState(false)

  function handleError() {
    if (!triedBackup && backup) {
      setSrc(backup)
      setTriedBackup(true)
    } else {
      setFailed(true)
    }
  }

  if (failed || !src) {
    return (
      <div
        className={className}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 42,
          ...style,
        }}
      >
        {fallback}
      </div>
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={handleError}
      loading="lazy"
    />
  )
}
