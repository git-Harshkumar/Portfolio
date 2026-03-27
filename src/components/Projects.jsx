import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const projects = [
  {
    title: 'Project One',
    desc: 'A full-stack web application built with React and Node.js. Features user authentication, real-time updates, and a clean dashboard UI.',
    tags: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/git-Harshkumar',
    demo: '#',
    gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
    emoji: '🚀',
  },
  {
    title: 'Project Two',
    desc: 'An algorithmic problem visualizer that demonstrates sorting and graph traversal algorithms with interactive animations.',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    github: 'https://github.com/git-Harshkumar',
    demo: '#',
    gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
    emoji: '⚡',
  },
  {
    title: 'Project Three',
    desc: 'A responsive e-commerce platform with product listings, cart functionality, and a seamless checkout experience.',
    tags: ['React', 'CSS', 'Firebase'],
    github: 'https://github.com/git-Harshkumar',
    demo: '#',
    gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
    emoji: '🛒',
  },
]

export default function Projects() {
  return (
    <section className="section" id="projects" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
        >My Projects</motion.h2>
        <motion.p
          className="section-sub"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.2 }}
        >
          Things I've built — more coming soon!
        </motion.p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="glass-card"
              style={{ padding: 0, overflow: 'hidden' }}
            >
              {/* Card header */}
              <div style={{
                height: 140, background: p.gradient,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '4rem', position: 'relative',
              }}>
                {p.emoji}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'rgba(0,0,0,0.15)',
                }} />
              </div>

              {/* Card body */}
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.6rem' }}>{p.title}</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: '1rem' }}>
                  {p.desc}
                </p>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                    style={{ flex: 1, justifyContent: 'center', padding: '0.5rem', fontSize: '0.85rem' }}
                  >
                    <FiGithub /> Code
                  </a>
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                    style={{ flex: 1, justifyContent: 'center', padding: '0.5rem', fontSize: '0.85rem' }}
                  >
                    <FiExternalLink /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          style={{ textAlign: 'center', marginTop: '2.5rem' }}
        >
          <a
            href="https://github.com/git-Harshkumar"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            <FiGithub /> View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
