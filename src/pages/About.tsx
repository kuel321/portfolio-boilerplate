import { motion } from 'framer-motion'
import PageWrapper from '../components/PageWrapper'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

interface Job {
  role: string
  company: string
  period: string
  description: string
  link?: string
}

// [PLACEHOLDER] — replace with your real work history.
const experience: Job[] = [
  {
    role: '[PLACEHOLDER] Your Role',
    company: '[PLACEHOLDER] Company Name',
    period: '20XX - Present',
    description:
      '[PLACEHOLDER] Describe what you actually do here — the product, the stack, the impact.',
  },
  {
    role: '[PLACEHOLDER] Your Role',
    company: '[PLACEHOLDER] Company Name',
    period: '20XX - 20XX',
    description:
      '[PLACEHOLDER] Describe what you actually do here — the product, the stack, the impact.',
  },
  {
    role: '[PLACEHOLDER] Your Role',
    company: '[PLACEHOLDER] Company Name',
    period: '20XX - 20XX',
    link: '#',
    description:
      '[PLACEHOLDER] Describe what you actually do here — the product, the stack, the impact.',
  },
]

// [PLACEHOLDER] — replace with real skills/tools.
const skillGroups = [
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'SQL'] },
  { label: 'Frontend', items: ['React', 'Vite', 'CSS'] },
  { label: 'Backend', items: ['Node.js', 'REST APIs', 'PostgreSQL'] },
  { label: 'Tools', items: ['Git', 'AWS', 'Docker'] },
]

export default function About() {
  return (
    <PageWrapper>
      <section className="container section">
        <div className="about-intro">
          <motion.img
            src="/images/profile.jpg"
            alt="[PLACEHOLDER] profile photo"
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
              Your Name
            </motion.h1>
            <motion.p
              className="about-bio"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              [PLACEHOLDER] A couple of sentences introducing yourself — your
              role, where you're based, and what you're currently working on.
            </motion.p>
          </div>
        </div>
        <motion.p
          className="about-bio"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
        >
          [PLACEHOLDER] A sentence or two about what you do outside of work —
          hobbies, interests, whatever makes this page feel like you.
        </motion.p>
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
