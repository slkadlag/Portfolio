import { profile } from '../data/resume'
import { Reveal } from './Reveal'
import { LinkedInIcon, MailIcon } from './icons'
import styles from './Contact.module.css'

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className={styles.card}>
            <span className={styles.blob} aria-hidden="true" />
            <p className="eyebrow">Contact</p>
            <h2 className={styles.title}>Let’s build something great</h2>
            <p className={styles.lead}>
              I’m open to senior frontend and full-stack roles — and to relocating to Pune or
              Mumbai. The fastest way to reach me is email or LinkedIn.
            </p>
            <div className={styles.actions}>
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <MailIcon /> {profile.email}
              </a>
              <a
                className="btn btn-ghost"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
              >
                <LinkedInIcon /> {profile.linkedinLabel}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
