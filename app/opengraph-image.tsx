import { ImageResponse } from 'next/og'

export const alt = 'MesoflixLabs — Build. Rank. Promote.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: 'linear-gradient(155deg, #fdf8f0 0%, #f2e7d6 100%)',
          color: '#251911',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: -120,
            top: -140,
            width: 520,
            height: 520,
            borderRadius: 999,
            background: 'linear-gradient(160deg, #ffd0b0 0%, #ff8a52 60%, #f25c22 100%)',
            opacity: 0.32,
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 76,
              height: 76,
              borderRadius: 24,
              background: 'linear-gradient(150deg, #ffb98f 0%, #ff7d43 40%, #dc4d0d 100%)',
            }}
          >
            <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
              <path
                d="M6.1 17.2V8.9c0-1.34 1.6-2 2.53-1.04L12 11.3l3.37-3.44c.93-.96 2.53-.3 2.53 1.04v8.3"
                stroke="#2a1005"
                strokeWidth="2.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div style={{ display: 'flex', fontSize: 36, fontWeight: 600, letterSpacing: -0.8 }}>
            Mesoflix
            <span style={{ color: '#e04f13' }}>Labs</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 138, fontWeight: 700, letterSpacing: -7, lineHeight: 0.95 }}>
            Build. Rank.
          </div>
          <div
            style={{
              fontSize: 138,
              fontWeight: 700,
              letterSpacing: -7,
              lineHeight: 0.95,
              color: '#e4500f',
            }}
          >
            Promote.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 28,
            color: '#6e5c4b',
          }}
        >
          <span>One subscription. Studio, SEO and Ads for digital entrepreneurs.</span>
          <span style={{ color: '#b83d0b', fontWeight: 600 }}>mesoflixlabs.com</span>
        </div>
      </div>
    ),
    size,
  )
}
