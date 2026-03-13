import { useEffect, useState } from 'react'
import { useMousePosition } from '../hooks/useMousePosition'
import styles from './CursorGlow.module.css'

export function CursorGlow() {
  const { smooth, hasHover } = useMousePosition()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 400)
    return () => clearTimeout(t)
  }, [])

  if (!hasHover) return null

  return (
    <div
      className={`${styles.glow} ${ready ? styles.ready : ''}`}
      aria-hidden
      style={{
        left: smooth.x,
        top: smooth.y,
      }}
    />
  )
}
