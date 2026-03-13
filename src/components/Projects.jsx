import { useInView } from '../hooks/useInView'
import { TiltCard } from './TiltCard'
import styles from './Projects.module.css'

const projects = [
  {
    slug: 'ai-moneypath',
    urlLabel: 'aimoneypath.in',
    liveUrl: 'https://aimoneypath.in/',
    stack: ['Next.js', 'OpenAI', 'Razorpay'],
    title: 'AI MoneyPath',
    description: 'Monetization OS with tools, categories and dashboards for turning AI into recurring revenue.',
  },
  {
    slug: 'ai-income-pathfinder',
    urlLabel: 'ai-income-pathfinder.vercel.app',
    liveUrl: 'https://ai-income-pathfinder.vercel.app/',
    stack: ['Next.js', 'Node', 'MongoDB', 'OpenAI'],
    title: 'AI Income Pathfinder',
    description: 'AI SaaS that turns user skills into monetizable income paths with teaser ideas and full blueprints.',
  },
  {
    slug: 'ideas',
    urlLabel: 'validateyours.online',
    liveUrl: 'https://www.validateyours.online/',
    stack: ['Next.js 14', 'MongoDB'],
    title: 'Idea Validator',
    description: 'No-login idea validator: one idea per day per device, public ratings and reviews.',
  },
  {
    slug: 'switchornot',
    urlLabel: 'switchornot.online',
    liveUrl: 'https://www.switchornot.online/',
    stack: ['Next.js', 'Community'],
    title: 'SwitchOrNot',
    description: 'Community layer on top of Indian job platforms with salary transparency and role reality checks.',
  },
]

export function Projects() {
  const [ref, inView] = useInView()

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <h2 className={`${styles.title} ${inView ? styles.inview : ''}`} ref={ref}>
          <span className={styles.num}>04</span> Projects
        </h2>
        <div className={`${styles.list} ${inView ? styles.inview : ''}`}>
          {projects.map(({ slug, urlLabel, liveUrl, stack, title, description }, i) => (
            <a
              key={slug}
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cardLink}
              title={`Open ${title}`}
              style={inView ? { transitionDelay: `${i * 0.08}s` } : undefined}
            >
              <TiltCard className={styles.card}>
                <span className={styles.urlLabel}>{urlLabel}</span>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDesc}>{description}</p>
                <div className={styles.pills}>
                  {stack.map((tech) => (
                    <span key={tech} className={styles.pill}>
                      {tech}
                    </span>
                  ))}
                </div>
                <span className={styles.visit}>
                  Visit site
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </span>
              </TiltCard>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
