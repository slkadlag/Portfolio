import { profile } from '../data/resume'
import { ArrowUpIcon, LinkedInIcon, MailIcon } from './icons'
import styles from './Footer.module.css'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <a href="#top" className={styles.brand}>
            <span className={styles.mark} aria-hidden="true">
              {profile.initials}
            </span>
            {profile.shortName}
          </a>
          <p className={styles.copy}>
            © {year} {profile.name}. Built with React + Vite.
          </p>
        </div>

        <div className={styles.right}>
          <div className={styles.socials}>
            <a href={`mailto:${profile.email}`} aria-label="Email Shubham">
              <MailIcon />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Shubham's LinkedIn profile"
            >
              <LinkedInIcon />
            </a>
          </div>
          <a href="#top" className={styles.top}>
            Back to top <ArrowUpIcon />
          </a>
        </div>
      </div>
    </footer>
  )
}
