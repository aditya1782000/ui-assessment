import { useEffect } from 'react'
import ExpertiseSection from './components/ExpertiseSection'

/**
 * Root app component.
 *
 * Sets up:
 *  – Momentum / eased smooth scroll (intercepts wheel events, lerps scroll position)
 *  – Hero section (placeholder)
 *  – ExpertiseSection
 *  – Footer spacer
 */
export default function App() {
  // ── Momentum scroll ────────────────────────────────────────────────────────
  useEffect(() => {
    let current = window.scrollY
    let target  = window.scrollY
    let raf

    const EASE = 0.085 // lower = more momentum / slower deceleration

    const onWheel = (e) => {
      e.preventDefault()
      // Scale deltaY slightly to feel natural at different device pixel ratios
      target += e.deltaY * 0.9
      target  = Math.max(0, Math.min(target, document.body.scrollHeight - window.innerHeight))
    }

    const loop = () => {
      const diff = target - current
      if (Math.abs(diff) > 0.1) {
        current += diff * EASE
        window.scrollTo(0, current)
      }
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('wheel', onWheel)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      {/* ── Hero ── */}
      <div
        style={{
          width: '100%',
          height: '100vh',
          background: 'linear-gradient(155deg, #0a0008 0%, #1a0814 55%, #0d0d0d 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '28px',
        }}
      >
        <div
          style={{
            color: 'rgba(255,255,255,0.92)',
            fontSize: 'clamp(40px, 7vw, 96px)',
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 800,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
          }}
        >
          AGENCY
          <span style={{ color: '#ee4780' }}>.</span>
        </div>

        <div
          style={{
            color: 'rgba(255,255,255,0.35)',
            fontSize: '11px',
            fontFamily: "'Montserrat', sans-serif",
            letterSpacing: '6px',
            textTransform: 'uppercase',
            animation: 'scroll-hint 2s ease-in-out infinite',
          }}
        >
          ↓ &nbsp;scroll down
        </div>
      </div>

      {/* ── Our Expertise ── */}
      <ExpertiseSection />

      {/* ── Footer spacer ── */}
      <div
        style={{
          height: '50vh',
          background: '#0a0a0a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            color: 'rgba(255,255,255,0.1)',
            fontSize: '11px',
            fontFamily: "'Montserrat', sans-serif",
            letterSpacing: '6px',
            textTransform: 'uppercase',
          }}
        >
          CREATIVE AGENCY © 2025
        </span>
      </div>
    </>
  )
}
