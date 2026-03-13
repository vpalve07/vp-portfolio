import { useRef, useEffect } from 'react'

const strength = 0.2
const radius = 80
const hasHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches
const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useMagnetic(enabled = true) {
  const ref = useRef(null)

  useEffect(() => {
    if (!enabled || !hasHover || prefersReduced) return
    const el = ref.current
    if (!el) return

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist > radius) {
        el.style.transform = 'translate(0, 0)'
        return
      }
      const force = 1 - dist / radius
      el.style.transform = `translate(${dx * strength * force}px, ${dy * strength * force}px)`
    }

    const handleLeave = () => {
      el.style.transform = 'translate(0, 0)'
    }

    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    }
  }, [enabled])

  return ref
}
