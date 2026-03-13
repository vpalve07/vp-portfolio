import { useInView } from '../hooks/useInView'
import { TiltCard } from './TiltCard'
import styles from './Experience.module.css'

const bullets = [
  'Developed and maintained **25+ REST APIs** using Node.js and Express.js for academic ERP modules (examination workflows, marksheet generation, institutional reporting).',
  'Designed scalable backend services handling **50k+ academic records**; optimized queries reducing API response time by **30%**.',
  'Implemented Excel-based bulk data ingestion pipelines and automation scripts, improving data processing efficiency by **40%**.',
  'Resolved critical production issues via log analysis and backend optimization; reduced issue resolution time by **35%**.',
]

function parseStrong(text) {
  const parts = []
  let rest = text
  while (rest.length) {
    const i = rest.indexOf('**')
    if (i === -1) {
      parts.push({ type: 'text', value: rest })
      break
    }
    if (i > 0) parts.push({ type: 'text', value: rest.slice(0, i) })
    const j = rest.indexOf('**', i + 2)
    if (j === -1) {
      parts.push({ type: 'text', value: rest.slice(i) })
      break
    }
    parts.push({ type: 'strong', value: rest.slice(i + 2, j) })
    rest = rest.slice(j + 2)
  }
  return parts
}

export function Experience() {
  const [ref, inView] = useInView()

  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <h2 className={`${styles.title} ${inView ? styles.inview : ''}`} ref={ref}>
          <span className={styles.num}>03</span> Experience
        </h2>
        <div className={`${styles.timeline} ${inView ? styles.inview : ''}`}>
          <article className={styles.item}>
            <div className={styles.marker} />
            <TiltCard className={styles.content}>
              <div className={styles.meta}>
                <span className={styles.role}>Fullstack Developer</span>
                <span className={styles.date}>Jul 2023 — Present</span>
              </div>
              <h3>Studium Tech Pvt. Ltd.</h3>
              <p className={styles.location}>Pune, MH</p>
              <ul className={styles.list}>
                {bullets.map((text, i) => (
                  <li key={i}>
                    {parseStrong(text).map((part, k) =>
                      part.type === 'strong' ? <strong key={k}>{part.value}</strong> : part.value
                    )}
                  </li>
                ))}
              </ul>
            </TiltCard>
          </article>
        </div>
      </div>
    </section>
  )
}
