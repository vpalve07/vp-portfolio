import { useRef, useEffect } from 'react'

const amount = 12
const hasHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches
const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useParallax(containerRef, enabled = true) {
  const bgRef = useRef(null)

  useEffect(() => {
    if (!enabled || !hasHover || prefersReduced) return
    const container = containerRef?.current
    const bg = bgRef.current
    if (!container || !bg) return

    const handleMove = (e) => {
      const rect = container.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      bg.style.transform = `translate(${x * amount}px, ${y * amount}px)`
    }
    const handleLeave = () => {
      bg.style.transform = 'translate(0, 0)'
    }

    container.addEventListener('mousemove', handleMove)
    container.addEventListener('mouseleave', handleLeave)
    return () => {
      container.removeEventListener('mousemove', handleMove)
      container.removeEventListener('mouseleave', handleLeave)
    }
  }, [enabled, containerRef])

  return bgRef
}
