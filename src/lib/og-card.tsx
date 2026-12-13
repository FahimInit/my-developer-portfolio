import { ImageResponse } from 'next/og';

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

export const OG_IMAGE_ALT =
  'Md. Fahim Muhtashim — Full-Stack Developer (Next.js, React, Node.js)';

const STACK_PILLS = ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL'];

export function renderPortfolioOgImage(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 64px',
          backgroundColor: '#04060b',
          backgroundImage:
            'radial-gradient(circle at 82% 20%, rgba(37, 99, 235, 0.28), transparent 48%), radial-gradient(circle at 14% 86%, rgba(59, 130, 246, 0.18), transparent 45%)',
          color: '#F8FAFC',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '9999px',
                backgroundColor: '#3B82F6',
              }}
            />
            <span
              style={{
                fontSize: '26px',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: '#F8FAFC',
              }}
            >
              Fahim.dev
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 18px',
              borderRadius: '9999px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              backgroundColor: 'rgba(10, 15, 28, 0.9)',
              fontSize: '18px',
              color: '#94A3B8',
            }}
          >
            Software Engineering Portfolio
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <span
            style={{
              fontSize: '18px',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#60A5FA',
            }}
          >
            Full-Stack Developer
          </span>

          <h1
            style={{
              margin: 0,
              fontSize: '56px',
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              color: '#F8FAFC',
              maxWidth: '980px',
            }}
          >
            Md. Fahim Muhtashim
          </h1>

          <p
            style={{
              margin: 0,
              fontSize: '24px',
              lineHeight: 1.4,
              color: '#94A3B8',
              maxWidth: '900px',
            }}
          >
            Building reliable web applications with Next.js, React, TypeScript, and Node.js.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {STACK_PILLS.map((label) => (
              <span
                key={label}
                style={{
                  padding: '8px 16px',
                  borderRadius: '10px',
                  backgroundColor: '#0A0F1C',
                  border: '1px solid rgba(59, 130, 246, 0.28)',
                  fontSize: '18px',
                  color: '#E2E8F0',
                }}
              >
                {label}
              </span>
            ))}
          </div>

          <span style={{ fontSize: '20px', color: '#60A5FA', fontWeight: 600 }}>
            fahim-portfolio-19.vercel.app
          </span>
        </div>
      </div>
    ),
    { ...OG_IMAGE_SIZE }
  );
}
