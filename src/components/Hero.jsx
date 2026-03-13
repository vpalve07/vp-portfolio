import { useRef } from 'react'
import { useInView } from '../hooks/useInView'
import { useParallax } from '../hooks/useParallax'
import { useMagnetic } from '../hooks/useMagnetic'
import styles from './Hero.module.css'

export function Hero() {
  const containerRef = useRef(null)
  const bgRef = useParallax(containerRef)
  const [inviewRef, inView] = useInView()
  const btn1Ref = useMagnetic()
  const btn2Ref = useMagnetic()

  return (
    <section id="hero" className={styles.hero} ref={containerRef}>
      <div ref={bgRef} className={styles.heroBg} />
      <div className={styles.content} ref={inviewRef}>
        <p className={`${styles.label} ${inView ? styles.inview : ''}`}>
          Fullstack Developer
        </p>
        <h1 className={styles.title}>
          <span className={`${styles.line} ${inView ? styles.inview : ''}`}>Vinayak</span>
          <span className={`${styles.line} ${styles.line2} ${inView ? styles.inview : ''}`}>Palve</span>
        </h1>
        <p className={`${styles.tagline} ${inView ? styles.inview : ''}`}>
          Building scalable SaaS with Node.js, React & Vue · 2.9+ years
        </p>
        <div className={`${styles.actions} ${inView ? styles.inview : ''}`}>
          <a href="#projects" className={`${styles.btn} ${styles.primary}`} ref={btn1Ref}>
            View work
          </a>
          <a href="#contact" className={`${styles.btn} ${styles.ghost}`} ref={btn2Ref}>
            Get in touch
          </a>
        </div>
      </div>
      <div className={`${styles.scroll} ${inView ? styles.inview : ''}`}>
        <span>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}
