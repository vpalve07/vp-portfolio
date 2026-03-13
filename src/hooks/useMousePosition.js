import { useState, useEffect, useRef } from 'react'

const hasHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches

export function useMousePosition() {
  const [smooth, setSmooth] = useState({ x: 0, y: 0 })
  const posRef = useRef({ x: 0, y: 0 })
  const smoothRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (!hasHover) return

    const handleMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY }
    }

    let raf
    const animate = () => {
      const pos = posRef.current
      const s = smoothRef.current
      s.x += (pos.x - s.x) * 0.08
      s.y += (pos.y - s.y) * 0.08
      smoothRef.current = s
      setSmooth({ x: s.x, y: s.y })
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    window.addEventListener('mousemove', handleMove)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return { position: posRef.current, smooth, hasHover }
}
