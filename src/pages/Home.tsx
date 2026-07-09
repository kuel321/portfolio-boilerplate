import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageWrapper from '../components/PageWrapper'
import { posts } from '../data/posts'

export default function Home() {
  return (
    <PageWrapper>
      <section className="hero-photo">
        <img
          src="/images/hero.jpg"
          alt="[PLACEHOLDER] hero photo"
          className="hero-photo-media"
        />
        <div className="hero-photo-scrim" aria-hidden="true" />
        <motion.div
          className="hero-photo-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="hero-photo-eyebrow">Your City, State · Your Title</p>
          <h1 className="hero-photo-title">Your Name</h1>
          <p className="hero-photo-sub">
            [PLACEHOLDER] A short line about what you do, who you build things
            for, and what you're into outside of work.
          </p>
          <div className="hero-actions">
            <Link to="/about" className="btn btn-primary">
              About me
            </Link>
            <Link to="/blog" className="btn btn-ghost">
              Read the blog
            </Link>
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
            <h2>[PLACEHOLDER] A short, punchy headline about you.</h2>
            <p style={{ maxWidth: 560, fontSize: '1.05rem' }}>
              [PLACEHOLDER] A couple of sentences about your day job, what you
              work on, and anything else worth knowing — side projects,
              interests, or people you build things with.
            </p>
          </motion.div>
          <motion.img
            src="/images/photo.jpg"
            alt="[PLACEHOLDER] photo"
            className="intro-photo"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </section>

      <motion.a
        href="#"
        target="_blank"
        rel="noreferrer"
        className="company-hero"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <img
          src="/images/company-hero.jpg"
          alt="[PLACEHOLDER] company or project photo"
          className="company-hero-media"
        />
        <div className="company-hero-scrim" aria-hidden="true" />
        <div className="company-hero-content">
          <img
            src="/logos/company-logo.svg"
            alt="[PLACEHOLDER] company or project logo"
            className="company-hero-logo"
          />
          <div>
            <p className="company-hero-eyebrow">Featured Project</p>
            <h2 className="company-hero-title">[PLACEHOLDER] Company or Project Name</h2>
            <p className="company-hero-sub">
              [PLACEHOLDER] A sentence or two describing this company or
              project — what it does, who it's for, and why it's worth
              featuring here.
            </p>
            <span className="btn btn-ghost">Visit site →</span>
          </div>
        </div>
      </motion.a>

      <section className="container section">
        <div className="section-heading">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4 }}
          >
            Latest writing
          </motion.h2>
          <Link to="/blog" className="link-inline">
            View all →
          </Link>
        </div>
        <div className="post-grid">
          {posts.slice(0, 2).map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
            >
              <Link to={`/blog/${post.slug}`} className="post-card">
                <span className="post-date">{post.date}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </PageWrapper>
  )
}
