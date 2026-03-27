import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'

const socials = [
  {
    icon: <FiGithub />,
    label: 'GitHub',
    value: 'git-Harshkumar',
    href: 'https://github.com/git-Harshkumar',
    color: '#fff',
  },
  {
    icon: <FiMail />,
    label: 'Email',
    value: 'harshk0825@gmail.com',
    href: 'mailto:harshk0825@gmail.com',
    color: '#00d4ff',
  },
  {
    icon: <FiLinkedin />,
    label: 'LinkedIn',
    value: 'harsh-kumar',
    href: 'https://www.linkedin.com/in/harsh-kumar-9b0896325',
    color: '#0a66c2',
  },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    window.location.href = `mailto:harshk0825@gmail.com?subject=${encodeURIComponent(form.subject.value)}&body=${encodeURIComponent(form.message.value)}`
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
        >Get In Touch</motion.h2>
        <motion.p
          className="section-sub"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.2 }}
        >
          Have a project in mind? Let's talk!
        </motion.p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '2.5rem',
          alignItems: 'start',
        }} className="contact-grid">

          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '1rem' }}>
              Let's build something <span style={{ color: 'var(--cyan)' }}>amazing</span> together
            </h3>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
              I'm currently open to freelance opportunities and collaborations.
              Whether you have a question or just want to say hi — my inbox is always open!
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {socials.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className="glass-card"
                  style={{
                    padding: '1rem 1.25rem',
                    display: 'flex', alignItems: 'center', gap: '1rem',
                    textDecoration: 'none', color: 'var(--text)',
                  }}
                >
                  <span style={{
                    width: 42, height: 42, borderRadius: 10,
                    background: `${s.color}18`,
                    border: `1px solid ${s.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.1rem', color: s.color,
                  }}>
                    {s.icon}
                  </span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{s.label}</div>
                    <div style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>{s.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card"
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.88rem', color: 'var(--muted)', fontWeight: 500 }}>Your Name</label>
              <input
                name="name"
                required
                placeholder="Harsh Kumar"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--purple)'}
                onBlur={e => e.target.style.borderColor = 'var(--card-border)'}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.88rem', color: 'var(--muted)', fontWeight: 500 }}>Subject</label>
              <input
                name="subject"
                required
                placeholder="Project collaboration"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--purple)'}
                onBlur={e => e.target.style.borderColor = 'var(--card-border)'}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.88rem', color: 'var(--muted)', fontWeight: 500 }}>Message</label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project..."
                style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={e => e.target.style.borderColor = 'var(--purple)'}
                onBlur={e => e.target.style.borderColor = 'var(--card-border)'}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
              {sent ? '✓ Message Sent!' : <><FiSend /> Send Message</>}
            </button>
          </motion.form>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

const inputStyle = {
  width: '100%',
  padding: '0.8rem 1rem',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid var(--card-border)',
  borderRadius: 10,
  color: 'var(--text)',
  fontSize: '0.9rem',
  outline: 'none',
  transition: 'border-color 0.2s',
  fontFamily: 'Inter, sans-serif',
}
