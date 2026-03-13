import { useState, useEffect, useRef } from 'react'

const opts = { rootMargin: '0px 0px -60px 0px', threshold: 0.1 }

export function useInView() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true)
    }, opts)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, inView]
}
