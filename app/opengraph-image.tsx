import { ImageResponse } from 'next/og'

export const alt = 'FitClub - Coaching Premium'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 128,
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontFamily: 'system-ui',
          fontWeight: 'bold',
        }}
      >
        <div style={{ fontSize: 180, marginBottom: 40 }}>🏋️</div>
        <div style={{ fontSize: 80, marginBottom: 20 }}>FitClub</div>
        <div style={{ fontSize: 40, opacity: 0.9 }}>Coaching Premium</div>
      </div>
    ),
    {
      ...size,
    }
  )
}

