import { profile } from '../data/resume'
import {
  ArrowDownIcon,
  DownloadIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  SparkIcon,
} from './icons'
import styles from './Hero.module.css'

const resumeHref = `${import.meta.env.BASE_URL}${profile.resumeFile}`

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.blobs} aria-hidden="true">
        <span className={styles.blob1} />
        <span className={styles.blob2} />
        <span className={styles.blob3} />
      </div>

      <div className={`container ${styles.inner}`}>
        <p className={styles.badge}>
          <SparkIcon /> Open to new opportunities
        </p>

        <h1 className={styles.name}>
          Hi, I’m <span className="gradient-text">{profile.shortName}</span>
        </h1>

        <p className={styles.role}>{profile.title}</p>
        <p className={styles.tagline}>{profile.tagline}</p>

        <p className={styles.meta}>
          <span>
            <MapPinIcon /> {profile.location}
          </span>
          <span className={styles.dot} aria-hidden="true" />
          <span>{profile.relocate}</span>
        </p>

        <div className={styles.cta}>
          <a className="btn btn-primary" href="#projects">
            View my work <ArrowDownIcon />
          </a>
          <a className="btn btn-ghost" href={resumeHref} download>
            <DownloadIcon /> Download résumé
          </a>
        </div>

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
      </div>

      <a href="#about" className={styles.scrollCue} aria-label="Scroll to About section">
        <ArrowDownIcon />
      </a>
    </section>
  )
}
