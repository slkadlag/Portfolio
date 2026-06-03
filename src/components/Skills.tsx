import { skillGroups } from '../data/resume'
import { Reveal } from './Reveal'
import styles from './Skills.module.css'

export function Skills() {
  return (
    <section id="skills" className={`section ${styles.section}`}>
      <div className="container">
        <Reveal>
          <p className="eyebrow">Skills</p>
          <h2 className="section-title">Tools I build with</h2>
          <p className="section-lead">
            A full-stack-leaning frontend toolkit, sharpened across 7+ years of EdTech delivery.
          </p>
        </Reveal>

        <div className={styles.grid}>
          {skillGroups.map((group, i) => (
            <Reveal key={group.category} delay={(i % 3) * 90}>
              <div className={`card ${styles.group}`}>
                <h3 className={styles.groupTitle}>{group.category}</h3>
                <ul className={styles.chips}>
                  {group.skills.map((skill) => (
                    <li key={skill} className="chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
