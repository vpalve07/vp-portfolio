import { useState, useEffect } from 'react'
import styles from './Header.module.css'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact', cta: true },
]

export function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={styles.header}>
      <nav className={`${styles.nav} ${open ? styles.open : ''}`}>
        <a href="#hero" className={styles.logo} onClick={close}>
          VP
        </a>
        <ul className={styles.links}>
          {links.map(({ href, label, cta }) => (
            <li key={href}>
              <a
                href={href}
                className={cta ? styles.cta : undefined}
                onClick={close}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={styles.toggle}
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </nav>
    </header>
  )
}
