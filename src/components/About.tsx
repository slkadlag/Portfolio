import { profile, stats } from '../data/resume'
import { Reveal } from './Reveal'
import styles from './About.module.css'

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="section-title">A bit about me</h2>
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.bio}>
            <p>{profile.summary}</p>
          </Reveal>

          <div className={styles.stats}>
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 80}>
                <div className={`card ${styles.stat}`}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
