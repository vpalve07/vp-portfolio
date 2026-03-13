import { useInView } from '../hooks/useInView'
import { useMagnetic } from '../hooks/useMagnetic'
import styles from './Contact.module.css'

const links = [
  { href: 'mailto:vinayak.palve02@gmail.com', icon: '✉', label: 'vinayak.palve02@gmail.com' },
  { href: 'tel:+918766571832', icon: '📞', label: '+91 8766571832' },
  { href: 'https://www.linkedin.com/in/vinayak-palve-60279a220/', icon: 'in', label: 'LinkedIn', external: true },
  { href: 'https://github.com/vpalve07', icon: 'gh', label: 'GitHub', external: true },
]

function ContactLink({ href, icon, label, external }) {
  const ref = useMagnetic()
  return (
    <a
      ref={ref}
      href={href}
      className={styles.link}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span className={styles.icon}>{icon}</span>
      {label}
    </a>
  )
}

export function Contact() {
  const [ref, inView] = useInView()

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <h2 className={`${styles.title} ${inView ? styles.inview : ''}`} ref={ref}>
          <span className={styles.num}>06</span> Contact
        </h2>
        <div className={`${styles.content} ${inView ? styles.inview : ''}`}>
          <p className={styles.intro}>Open to opportunities and collaboration.</p>
          <div className={styles.links}>
            {links.map((link) => (
              <ContactLink key={link.href} {...link} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
