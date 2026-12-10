import { ImageResponse } from 'next/og'
import { personalInfo, projects } from '@/lib/data'

export const alt = `${personalInfo.fullName} — ${personalInfo.title}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  const featuredNames = projects
    .filter((p) => p.featured)
    .slice(0, 4)
    .map((p) => p.title)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #07090f 0%, #0f172a 55%, #111827 100%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: 22,
            letterSpacing: '0.16em',
            color: '#60a5fa',
            textTransform: 'uppercase',
          }}
        >
          <span>{personalInfo.title}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', fontSize: 78, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.05 }}>
            {personalInfo.fullName}
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#94a3b8', maxWidth: '880px', lineHeight: 1.35 }}>
            {personalInfo.tagline}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '14px' }}>
            {featuredNames.map((name) => (
              <div
                key={name}
                style={{
                  display: 'flex',
                  padding: '10px 20px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(148, 163, 184, 0.28)',
                  background: 'rgba(30, 41, 59, 0.7)',
                  fontSize: 20,
                  color: '#e2e8f0',
                }}
              >
                {name}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', fontSize: 20, color: '#64748b' }}>
            {`${personalInfo.location} · ${personalInfo.university}`}
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
