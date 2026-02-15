import { useRef, useState, useEffect } from 'react'

/**
 * Wraps children and fades + slides them in when they enter the viewport.
 *
 * Props:
 *   delay – seconds (float) for CSS transition-delay
 */
export default function RevealOnScroll({ children, delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.08 },
    )

    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : 'translateY(52px)',
        transition: `
          opacity  1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s,
          transform 1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s
        `,
      }}
    >
      {children}
    </div>
  )
}
