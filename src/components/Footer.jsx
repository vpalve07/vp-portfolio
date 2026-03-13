import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} Vinayak Palve. Built with care.</p>
    </footer>
  )
}
