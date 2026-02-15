import { useState, useEffect, useRef, useCallback } from 'react'

/**
 * A single service row with:
 *  – Rectangle that scales in from the right on hover
 *  – Service text colour change (white → accent)
 *  – Floating image that tracks the cursor with lerp smoothing
 *  – Custom cursor ring
 *  – Index number that slides in from the right
 *
 * All transitions use cubic-bezier easing matching the Figma speed graph.
 */
export default function ServiceRow({ service, index }) {
  const [hovered, setHovered]     = useState(false)
  const [rawMouse, setRawMouse]   = useState({ x: 0, y: 0 })
  const [imgPos, setImgPos]       = useState({ x: 0, y: 0 })

  const rowRef    = useRef(null)
  const targetRef = useRef({ x: 0, y: 0 })
  const currentRef= useRef({ x: 0, y: 0 })
  const rafRef    = useRef(null)

  // ── Smooth-follow RAF for the floating image ────────────────────────────
  useEffect(() => {
    const lerp = (a, b, t) => a + (b - a) * t

    const tick = () => {
      currentRef.current.x = lerp(currentRef.current.x, targetRef.current.x, 0.1)
      currentRef.current.y = lerp(currentRef.current.y, targetRef.current.y, 0.1)
      setImgPos({ x: currentRef.current.x, y: currentRef.current.y })
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  const handleMouseMove = useCallback((e) => {
    if (!rowRef.current) return
    const rect = rowRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    targetRef.current = { x, y }
    setRawMouse({ x, y })
  }, [])

  // Image card size
  const IMG_W = 220
  const IMG_H = 280

  return (
    <div
      ref={rowRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        minHeight: 'clamp(90px, 9vw, 148px)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        overflow: 'hidden',
        cursor: 'none',
      }}
    >
      {/* ── Accent rectangle: scales in from the right ── */}
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: '10%',
          height: '80%',
          width: '58%',
          background: service.color,
          transformOrigin: 'right center',
          transform: `scaleX(${hovered ? 1 : 0})`,
          // Expo ease-out so it feels punchy, then settles
          transition: 'transform 0.6s cubic-bezier(0.76, 0, 0.24, 1)',
          zIndex: 1,
          borderRadius: '3px 0 0 3px',
        }}
      />

      {/* ── Service label ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          paddingLeft: 'clamp(20px, 3vw, 40px)',
          lineHeight: 1,
          userSelect: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        {/* Medium weight part */}
        <span
          style={{
            color: hovered ? service.color : '#ffffff',
            fontSize: 'clamp(38px, 6.5vw, 100px)',
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.28em',
            // Slightly delayed so rect arrives first, then text recolours
            transition: 'color 0.45s cubic-bezier(0.76, 0, 0.24, 1) 0.05s',
            mixBlendMode: hovered ? 'multiply' : 'normal',
          }}
        >
          {service.label1}
        </span>

        {/* Bold weight part */}
        <span
          style={{
            color: hovered ? service.color : '#ffffff',
            fontSize: 'clamp(38px, 6.5vw, 100px)',
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.28em',
            transition: 'color 0.45s cubic-bezier(0.76, 0, 0.24, 1) 0.05s',
            mixBlendMode: hovered ? 'multiply' : 'normal',
          }}
        >
          {service.label2}
        </span>
      </div>

      {/* ── Index number (slides in from right on hover) ── */}
      <div
        style={{
          position: 'absolute',
          right: 'clamp(20px, 4vw, 60px)',
          zIndex: 3,
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateX(0)' : 'translateX(20px)',
          transition: `
            opacity   0.4s ease                                     ${hovered ? '0.18s' : '0s'},
            transform 0.4s cubic-bezier(0.76, 0, 0.24, 1)          ${hovered ? '0.18s' : '0s'}
          `,
          fontFamily: "'Montserrat', sans-serif",
          fontSize: '13px',
          fontWeight: 700,
          letterSpacing: '4px',
          color: '#0d0d0d',
        }}
      >
        0{index + 1}
      </div>

      {/* ── Floating image card (follows cursor via lerp) ── */}
      <div
        style={{
          position: 'absolute',
          // Centre the card on the smoothed cursor position
          left: imgPos.x - IMG_W / 2,
          top:  imgPos.y - IMG_H * 0.65,
          width:  `${IMG_W}px`,
          height: `${IMG_H}px`,
          zIndex: 10,
          pointerEvents: 'none',
          // Scale-in spring easing with slight overshoot
          transform: `rotate(${service.rotation}deg) scale(${hovered ? 1 : 0.35})`,
          transformOrigin: 'center center',
          opacity: hovered ? 1 : 0,
          transition: `
            opacity   0.45s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)
          `,
          borderRadius: '6px',
          overflow: 'hidden',
          boxShadow: '0 30px 80px rgba(0,0,0,0.55)',
        }}
      >
        <img
          src={service.image}
          alt={service.label1 + service.label2}
          crossOrigin="anonymous"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        {/* Subtle tint overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: service.color,
            opacity: 0.18,
            mixBlendMode: 'multiply',
          }}
        />
      </div>

      {/* ── Custom cursor ring ── */}
      <div
        style={{
          position: 'absolute',
          left: rawMouse.x - 22,
          top:  rawMouse.y - 22,
          width:  44,
          height: 44,
          borderRadius: '50%',
          border: `2px solid ${service.color}`,
          zIndex: 20,
          pointerEvents: 'none',
          opacity: hovered ? 1 : 0,
          transform: `scale(${hovered ? 1 : 0.3})`,
          transition: 'opacity 0.2s ease, transform 0.2s ease, border-color 0.3s ease',
        }}
      />
    </div>
  )
}
