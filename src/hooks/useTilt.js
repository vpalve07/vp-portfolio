import { useRef, useEffect } from 'react'

const strength = 6
const smooth = 0.12
const hasHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches
const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useTilt(enabled = true) {
  const ref = useRef(null)
  const state = useRef({ x: 0, y: 0 })
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (!enabled || !hasHover || prefersReduced) return
    const el = ref.current
    if (!el) return

    const handleMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }

    let raf
    const animate = () => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const { x: mx, y: my } = mouse.current
      const inside = mx >= rect.left && mx <= rect.right && my >= rect.top && my <= rect.bottom
      let targetX = 0
      let targetY = 0
      if (inside) {
        const x = (mx - cx) / (rect.width / 2)
        const y = (my - cy) / (rect.height / 2)
        targetX = -y * strength
        targetY = x * strength
      }
      const s = state.current
      s.x += (targetX - s.x) * smooth
      s.y += (targetY - s.y) * smooth
      el.style.transform = `perspective(800px) rotateX(${s.x}deg) rotateY(${s.y}deg)`
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    window.addEventListener('mousemove', handleMove)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [enabled])

  return ref
}
