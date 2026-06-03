import { experience } from '../data/resume'
import { Reveal } from './Reveal'
import styles from './Experience.module.css'

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Experience</p>
          <h2 className="section-title">Where I’ve worked</h2>
        </Reveal>

        <div className={styles.timeline}>
          {experience.map((job) => (
            <Reveal key={`${job.company}-${job.role}`}>
              <article className={styles.item}>
                <span className={styles.marker} aria-hidden="true" />

                <div className={styles.head}>
                  <div>
                    <h3 className={styles.role}>{job.role}</h3>
                    <p className={styles.company}>{job.company}</p>
                  </div>
                  <div className={styles.metaCol}>
                    <span className={styles.period}>{job.period}</span>
                    <span className={styles.location}>{job.location}</span>
                  </div>
                </div>

                <div className={styles.projects}>
                  {job.projects.map((proj) => (
                    <div key={proj.name} className={styles.project}>
                      <h4 className={styles.projectName}>{proj.name}</h4>
                      <ul className={styles.bullets}>
                        {proj.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                      <ul className={styles.tech}>
                        {proj.tech.map((tech) => (
                          <li key={tech} className="chip">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
