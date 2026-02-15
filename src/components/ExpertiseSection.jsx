import Blob from './Blob'
import RevealOnScroll from './RevealOnScroll'
import ServiceRow from './ServiceRow'
import { SERVICES } from '../data/services'

/**
 * The full "Our Expertise" section matching the Figma design.
 *
 * – 4 animated background blobs (2 pink #ee4780, 2 purple #782b81)
 * – Section label row with decorative line
 * – Subtitle paragraph
 * – 5 service rows with full hover interaction
 */
export default function ExpertiseSection() {
  return (
    <section
      id="expertise"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: '#0d0d0d',
        overflow: 'hidden',
      }}
    >
      {/* ── Background blobs layer ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          overflow: 'hidden',
          // Blobs are blurred enough that they softly illuminate the section
        }}
      >
        {/* Figma positions adapted to percentages so they scale */}
        <Blob baseLeft="44%"  baseTop="55%" size="min(950px,66vw)" color="#ee4780" seed={0}    />
        <Blob baseLeft="78%"  baseTop="62%" size="min(850px,60vw)" color="#782b81" seed={1.73} />
        <Blob baseLeft="16%"  baseTop="70%" size="min(900px,63vw)" color="#ee4780" seed={3.31} />
        <Blob baseLeft="-10%" baseTop="82%" size="min(850px,60vw)" color="#782b81" seed={5.07} />
      </div>

      {/* Semi-transparent scrim so blobs don't overpower text */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          background: 'rgba(13,13,13,0.52)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Content ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '1840px',
          margin: '0 auto',
          padding: 'clamp(80px, 10vh, 160px) clamp(24px, 4vw, 80px)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(40px, 5.5vw, 96px)',
        }}
      >
        {/* ── Section label row ── */}
        <RevealOnScroll delay={0}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '32px',
            }}
          >
            {/* Decorative horizontal rule */}
            <div
              style={{
                flex: 1,
                height: '1px',
                background:
                  'linear-gradient(90deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.04) 100%)',
              }}
            />

            <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
              <span
                style={{
                  color: '#ffffff',
                  fontSize: 'clamp(16px, 1.8vw, 32px)',
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 300,
                  letterSpacing: '12px',
                  lineHeight: 2,
                }}
              >
                2//OUR{' '}
              </span>
              <span
                style={{
                  color: '#ffffff',
                  fontSize: 'clamp(16px, 1.8vw, 32px)',
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 600,
                  letterSpacing: '12px',
                  lineHeight: 2,
                }}
              >
                EXPERTISE
              </span>
            </div>
          </div>
        </RevealOnScroll>

        {/* ── Subtitle ── */}
        <RevealOnScroll delay={0.18}>
          <p
            style={{
              color: 'rgba(255,255,255,0.88)',
              fontSize: 'clamp(18px, 2.4vw, 40px)',
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 300,
              lineHeight: 1.5,
              letterSpacing: '0.06em',
              maxWidth: '820px',
            }}
          >
            At our agency, creativity flows through us like a vibrant current. We proudly showcase
            our expertise across a spectrum of services, including
          </p>
        </RevealOnScroll>

        {/* ── Service rows ── */}
        <RevealOnScroll delay={0.32}>
          <div
            style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
          >
            {SERVICES.map((service, i) => (
              <ServiceRow key={service.id} service={service} index={i} />
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}
