import { education } from '../data/resume'
import { Reveal } from './Reveal'
import styles from './Education.module.css'

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Education</p>
          <h2 className="section-title">Academic background</h2>
        </Reveal>

        <div className={styles.grid}>
          {education.map((edu, i) => (
            <Reveal key={edu.degree} delay={i * 90}>
              <article className={`card ${styles.card}`}>
                <span className={styles.period}>{edu.period}</span>
                <h3 className={styles.degree}>{edu.degree}</h3>
                <p className={styles.school}>{edu.institution}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
