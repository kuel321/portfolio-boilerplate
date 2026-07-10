import { motion } from 'framer-motion'
import PageWrapper from '../components/PageWrapper'
import { experience } from '../data/experience'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const skillGroups = [
  { label: 'Languages', items: ['C#', 'JavaScript', 'Python', 'SQL'] },
  { label: 'Backend', items: ['ASP.NET Core Web API', 'Entity Framework Core', 'REST APIs', 'JWT Auth'] },
  { label: 'Frontend', items: ['Blazor WASM', 'HTML', 'CSS'] },
  { label: 'Tools', items: ['Git & GitHub', 'SQL Server', 'SQLite'] },
]

export default function About() {
  return (
    <PageWrapper>
      <section className="container section">
        <div className="about-intro">
          <motion.img
            src="/images/profile.jpg"
            alt="Chelsey Short"
            className="about-photo"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          />
          <div>
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              About
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Chelsey Short
            </motion.h1>
            <motion.p
              className="about-bio"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              ICU nurse turned software engineer based in Hurricane, WV. I
              spent six years in high-acuity critical care before making the
              jump to full-stack development.
            </motion.p>
            <motion.a
              href="/ChelseyShortResume.pdf"
              download
              className="btn btn-ghost"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              Download resume
            </motion.a>
          </div>
        </div>

      </section>

      <section className="container section">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          Experience
        </motion.h2>
        <div className="timeline">
          {experience.map((job, i) => (
            <motion.div
              key={job.role + job.company}
              className="timeline-item"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <div className="timeline-dot" />
              <div>
                <h3>{job.role}</h3>
                <p className="timeline-meta">
                  {job.link ? (
                    <a href={job.link} target="_blank" rel="noreferrer" className="link-inline-plain">
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}{' '}
                  · {job.period}
                </p>
                <p>{job.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container section">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          Skills
        </motion.h2>
        <div className="skills-columns">
          {skillGroups.map((group) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4 }}
            >
              <h4>{group.label}</h4>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>
    </PageWrapper>
  )
}
