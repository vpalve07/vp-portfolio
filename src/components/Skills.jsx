import { useInView } from '../hooks/useInView'
import { TiltCard } from './TiltCard'
import styles from './Skills.module.css'

const skills = [
  { title: 'Languages', items: 'JavaScript (ES6+), Python' },
  { title: 'Frontend', items: 'React.js, Vue.js, HTML, CSS' },
  { title: 'Backend', items: 'Node.js, Express.js, REST APIs' },
  { title: 'Database', items: 'MongoDB, Redis, PostgreSQL' },
  { title: 'Cloud', items: 'AWS S3, DigitalOcean' },
  { title: 'Tools & Concepts', items: 'Git, Bitbucket, Puppeteer, Kibana · API design, scalable systems, auth, data processing' },
]

export function Skills() {
  const [ref, inView] = useInView()

  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <h2 className={`${styles.title} ${inView ? styles.inview : ''}`} ref={ref}>
          <span className={styles.num}>02</span> Skills
        </h2>
        <div className={`${styles.grid} ${inView ? styles.inview : ''}`}>
          {skills.map(({ title, items }) => (
            <TiltCard key={title} className={styles.group}>
              <h3>{title}</h3>
              <p>{items}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
