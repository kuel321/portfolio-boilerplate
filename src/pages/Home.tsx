import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageWrapper from '../components/PageWrapper'
import { experience } from '../data/experience'

export default function Home() {
  return (
    <PageWrapper>
      <section className="hero-photo">
        <img
          src="/images/hero.jpg"
          alt="Chelsey Short"
          className="hero-photo-media"
        />
        <div className="hero-photo-scrim" aria-hidden="true" />
        <motion.div
          className="hero-photo-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="hero-photo-eyebrow">Hurricane, WV · ICU Nurse → Software Engineer</p>
          <h1 className="hero-photo-title">Chelsey Short</h1>
          <p className="hero-photo-sub">
            ICU nurse turned software engineer. I build full-stack .NET
            applications, and with six years of critical care experience, I bring a unique perspective to healthcare software.
          </p>
          <div className="hero-actions">
            <Link to="/about" className="btn btn-primary">
              About me
            </Link>
            <a
              href="/ChelseyShortResume.pdf"
              download
              className="btn btn-ghost"
            >
              Download resume
            </a>
            <a
              href="https://www.linkedin.com/in/chelsey-short-rn-034392263/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-icon"
            >
              <svg width="16" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1a53.79 53.79 0 1 1 0-107.58 53.79 53.79 0 0 1 0 107.58zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.7 37.7-55.7 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
              </svg>
              LinkedIn
            </a>
            <a
              href="https://github.com/ChelseyRoseShort"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-icon"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.43-2.69 5.41-5.25 5.69.42.36.78 1.08.78 2.18 0 1.57-.01 2.84-.01 3.23 0 .3.21.66.79.55A10.52 10.52 0 0 0 23.5 12c0-6.35-5.15-11.5-11.5-11.5z" />
              </svg>
              GitHub
            </a>
          </div>
        </motion.div>
        {/* <div className="scroll-cue">
          <span className="scroll-cue-dot" />
          Scroll
        </div> */}
      </section>

      <section className="container section">
        <div className="intro-grid">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <p className="eyebrow">A bit about me</p>
            <h2>From code blue to codebase.</h2>
            <p style={{ maxWidth: 560, fontSize: '1.05rem' }}>
              I'm a Software Developer at Chasing a Chance, LLC,
              building full-stack apps and internal tools. Before that, I spent six years as an ICU nurse.
            </p>
          </motion.div>
          <motion.img
            src="/images/photo.jpg"
            alt="Chelsey Short"
            className="intro-photo"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </section>

      <section className="container section">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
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

      <motion.a
        href="https://emr.chelseyshort.com/"
        target="_blank"
        rel="noreferrer"
        className="company-hero"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <video
          src="/images/showcase-1.mp4"
          className="company-hero-media"
          autoPlay
          loop
          muted
          playsInline
          controls={false}
        />
        <div className="company-hero-scrim" aria-hidden="true" />
        <div className="company-hero-content">
          <div>
            <p className="company-hero-eyebrow">Featured Project</p>
            <h2 className="company-hero-title">PetChance EMR</h2>
            <p className="company-hero-sub">
              A Blazor WASM and ASP.NET Core EMR-style app for pet patient
              records, with REST APIs secured by JWT auth, an Entity
              Framework Core data model, and an interactive body-map for
              clinical notes.
            </p>
            <span className="btn btn-ghost">Visit demo →</span>
          </div>
        </div>
      </motion.a>
    </PageWrapper>
  )
}
