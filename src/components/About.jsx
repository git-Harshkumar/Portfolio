import { motion } from 'framer-motion'
import { FiCode, FiZap, FiAward } from 'react-icons/fi'

const highlights = [
  { icon: <FiCode />, label: 'Full Stack Dev', desc: 'MERN stack & beyond' },
  { icon: <FiZap />, label: 'Problem Solver', desc: 'Competitive programming' },
  { icon: <FiAward />, label: 'Always Learning', desc: 'DSA & system design' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6 } }),
}

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
        >About Me</motion.h2>
        <motion.p
          className="section-sub"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.2 }}
        >
          A little bit about who I am
        </motion.p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '3rem',
          alignItems: 'center',
        }} className="about-grid">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
          >
            <div style={{
              width: 200, height: 200,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(168,85,247,0.3), rgba(0,212,255,0.3))',
              border: '3px solid rgba(168,85,247,0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '5rem',
              marginBottom: '2rem',
              boxShadow: '0 0 60px rgba(168,85,247,0.2)',
            }}>
              👨‍💻
            </div>

            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text)' }}>
              Hi, I'm <span style={{ color: 'var(--cyan)' }}>Harsh Kumar</span>
            </h3>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '1rem', fontSize: '1rem' }}>
              I'm a passionate <strong style={{ color: 'var(--text)' }}>Full Stack Developer</strong> who loves
              turning ideas into elegant, high-performance web applications. I enjoy working across the
              entire stack — from crafting pixel-perfect UIs to designing robust backend APIs.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: '1rem' }}>
              When I'm not coding, you'll find me grinding LeetCode problems, learning new technologies,
              or exploring open-source projects. I believe in writing clean, maintainable code and
              building software that makes a difference.
            </p>

            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {['React', 'HTML/CSS', 'JavaScript', 'C++', 'Java', 'Node.js'].map(s => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>
          </motion.div>

          {/* Highlights */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="glass-card"
                style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}
              >
                <div style={{
                  width: 50, height: 50, borderRadius: 14,
                  background: 'var(--gradient)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.25rem', color: '#fff', flexShrink: 0,
                }}>
                  {h.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.2rem' }}>{h.label}</div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>{h.desc}</div>
                </div>
              </motion.div>
            ))}

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.5 }}
              className="glass-card"
              style={{ padding: '1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'center' }}
            >
              {[{ n: '2+', l: 'Years Exp.' }, { n: '10+', l: 'Projects' }, { n: '300+', l: 'Problems Solved' }, { n: '∞', l: 'Curiosity' }].map(s => (
                <div key={s.l}>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, background: 'var(--gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{s.n}</div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>{s.l}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
