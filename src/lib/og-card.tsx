import { ImageResponse } from 'next/og';

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

export const OG_IMAGE_ALT =
  'Fahim — Fast, Mobile-Friendly Websites for Australian Trades Businesses';

const STACK_PILLS = ['Mobile-First', 'Fast Load Times', 'Local SEO', 'Next.js', 'Quote Forms'];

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
          backgroundColor: '#090A0F',
          backgroundImage:
            'radial-gradient(circle at 85% 18%, rgba(0, 240, 255, 0.16), transparent 48%), radial-gradient(circle at 12% 88%, rgba(59, 130, 246, 0.16), transparent 45%)',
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
                backgroundColor: '#00F0FF',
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
              backgroundColor: 'rgba(18, 21, 30, 0.9)',
              fontSize: '18px',
              color: '#94A3B8',
            }}
          >
            Australian Trades Businesses
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <span
            style={{
              fontSize: '18px',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#00F0FF',
            }}
          >
            Fast, Mobile-Friendly Websites
          </span>

          <h1
            style={{
              margin: 0,
              fontSize: '54px',
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              color: '#F8FAFC',
              maxWidth: '980px',
            }}
          >
            Fast, Mobile-Friendly Websites for Australian Trades Businesses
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
            Built for plumbers, electricians, builders, and local tradies who want more calls
            and fast, reliable pages on mobile.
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
                  backgroundColor: '#12151E',
                  border: '1px solid #1E293B',
                  fontSize: '18px',
                  color: '#E2E8F0',
                }}
              >
                {label}
              </span>
            ))}
          </div>

          <span style={{ fontSize: '20px', color: '#00F0FF', fontWeight: 600 }}>
            fahim-portfolio-19.vercel.app
          </span>
        </div>
      </div>
    ),
    { ...OG_IMAGE_SIZE }
  );
}
