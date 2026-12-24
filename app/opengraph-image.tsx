import { ImageResponse } from 'next/og'

export const alt = 'MesoflixLabs — Build. Rank. Promote.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const BARS = [
  { height: 26, opacity: 0.55 },
  { height: 42, opacity: 0.8 },
  { height: 60, opacity: 1 },
]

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
          padding: '76px',
          background: 'linear-gradient(160deg, #0b1a1e 0%, #05080d 58%)',
          color: '#e9f1ef',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              gap: 8,
              width: 68,
              height: 68,
              borderRadius: 22,
              background: 'linear-gradient(150deg, #bdfdeb 0%, #52e8c7 40%, #17a58d 100%)',
              paddingBottom: 18,
            }}
          >
            {BARS.map((bar, index) => (
              <div
                key={index}
                style={{
                  width: 10,
                  height: bar.height,
                  borderRadius: 5,
                  background: '#02231e',
                  opacity: bar.opacity,
                }}
              />
            ))}
          </div>
          <div style={{ display: 'flex', fontSize: 34, fontWeight: 600, letterSpacing: -0.5 }}>
            mesoflix<span style={{ color: '#4fe9c6' }}>labs</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: -6, lineHeight: 1 }}>
            Build. Rank.
          </div>
          <div
            style={{
              fontSize: 132,
              fontWeight: 700,
              letterSpacing: -6,
              lineHeight: 1,
              color: '#4fe9c6',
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
            color: '#90a3a7',
          }}
        >
          <span>Studio, SEO and Ads for digital entrepreneurs.</span>
          <span style={{ color: '#ffb765' }}>mesoflixlabs.com</span>
        </div>
      </div>
    ),
    size,
  )
}
