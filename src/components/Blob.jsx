import { useRef, useEffect } from 'react'

/**
 * Animated colour blob that moves in an organic loop.
 * Speed = 0.2 × 60fps as per spec.
 *
 * Props:
 *   baseLeft  – CSS left string  e.g. "44%"
 *   baseTop   – CSS top string   e.g. "50%"
 *   size      – CSS size string  e.g. "900px"
 *   color     – hex / rgb
 *   seed      – float, offsets the phase so blobs don't sync
 */
export default function Blob({ baseLeft, baseTop, size, color, seed }) {
  const ref = useRef(null)
  const tRef = useRef(seed * 137.508) // golden-ratio-ish phase spread

  useEffect(() => {
    let raf
    const SPEED = 0.2 // 0.2 × 60fps rate

    const tick = () => {
      // Advance time at 0.2 units per frame (60fps baseline)
      tRef.current += SPEED / 60

      const t = tRef.current

      // Lissajous-like drift — unique path per blob
      const dx =
        Math.sin(t * 0.8  + seed)        * 120 +
        Math.cos(t * 0.3  + seed * 1.7)  *  60
      const dy =
        Math.cos(t * 0.6  + seed * 2.1)  *  90 +
        Math.sin(t * 0.4  + seed)        *  50
      const dr = Math.sin(t * 0.5 + seed * 0.9) * 22

      if (ref.current) {
        ref.current.style.transform = `translate(${dx}px, ${dy}px) rotate(${dr}deg)`
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seed])

  return (
    <div
      ref={ref}
      style={{
        position: 'absolute',
        left: baseLeft,
        top: baseTop,
        width: size,
        height: size,
        borderRadius: '50%',
        background: color,
        filter: 'blur(90px)',
        opacity: 0.72,
        willChange: 'transform',
        pointerEvents: 'none',
        transform: 'translate(0,0) rotate(0deg)',
      }}
    />
  )
}
