import { useInView } from '../hooks/useInView'
import { TiltCard } from './TiltCard'
import styles from './Education.module.css'

const education = [
  { degree: "Master's in Computer Science", school: 'Savitribai Phule Pune University', location: 'Pune, MH · 2022' },
  { degree: "Bachelor's in Computer Science", school: 'Fergusson College', location: 'Pune, MH · 2019' },
]

export function Education() {
  const [ref, inView] = useInView()

  return (
    <section id="education" className={styles.section}>
      <div className={styles.container}>
        <h2 className={`${styles.title} ${inView ? styles.inview : ''}`} ref={ref}>
          <span className={styles.num}>05</span> Education
        </h2>
        <div className={`${styles.grid} ${inView ? styles.inview : ''}`}>
          {education.map(({ degree, school, location }) => (
            <TiltCard key={school} className={styles.card}>
              <span className={styles.degree}>{degree}</span>
              <h3>{school}</h3>
              <p>{location}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
