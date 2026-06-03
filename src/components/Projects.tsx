import { projects } from '../data/resume'
import { Reveal } from './Reveal'
import styles from './Projects.module.css'

export function Projects() {
  return (
    <section id="projects" className={`section ${styles.section}`}>
      <div className="container">
        <Reveal>
          <p className="eyebrow">Projects</p>
          <h2 className="section-title">Featured work</h2>
          <p className="section-lead">
            Products I’ve helped design, build, and lead — shipped to K-12 educators and students.
          </p>
        </Reveal>

        <div className={styles.grid}>
          {projects.map((proj, i) => (
            <Reveal key={proj.title} delay={(i % 3) * 90}>
              <article className={`card ${styles.card}`}>
                <div className={styles.top}>
                  <span className={styles.org}>{proj.org}</span>
                  <span className={styles.period}>{proj.period}</span>
                </div>
                <h3 className={styles.title}>{proj.title}</h3>
                <p className={styles.desc}>{proj.description}</p>
                <ul className={styles.tech}>
                  {proj.tech.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
