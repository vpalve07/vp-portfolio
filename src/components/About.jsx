import { useInView } from '../hooks/useInView'
import { TiltCard } from './TiltCard'
import styles from './About.module.css'

const items = [
  'Fullstack Developer with **2.9+ years of experience** building scalable SaaS applications using **Node.js, Express.js, MongoDB, React.js, and Vue.js**.',
  'Experienced in developing backend systems, REST APIs, and data processing pipelines for enterprise academic ERP platforms serving multiple institutions.',
  'Strong expertise in designing scalable backend services, optimizing database queries, and improving system performance for large datasets.',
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

export function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <h2 className={`${styles.title} ${inView ? styles.inview : ''}`} ref={ref}>
          <span className={styles.num}>01</span> About
        </h2>
        <div className={`${styles.grid} ${inView ? styles.inview : ''}`}>
          {items.map((text, i) => (
            <TiltCard key={i} className={styles.card}>
              <p>
                {parseStrong(text).map((part, k) =>
                  part.type === 'strong' ? <strong key={k}>{part.value}</strong> : part.value
                )}
              </p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
