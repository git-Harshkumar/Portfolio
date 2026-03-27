import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiMail, FiArrowDown } from 'react-icons/fi'

const roles = ['Full Stack Developer', 'React Enthusiast', 'Competitive Programmer', 'Problem Solver']

function useTypewriter(texts, speed = 80, pause = 1800) {
  const [display, setDisplay] = [useRef(''), useRef('')]
  return display
}

export default function Hero() {
  const typedRef = useRef(null)

  useEffect(() => {
    let roleIndex = 0
    let charIndex = 0
    let deleting = false
    let timer

    function type() {
      const current = roles[roleIndex]
      if (!deleting) {
        charIndex++
        if (typedRef.current) typedRef.current.textContent = current.slice(0, charIndex)
        if (charIndex === current.length) {
          deleting = true
          timer = setTimeout(type, 1800)
          return
        }
      } else {
        charIndex--
        if (typedRef.current) typedRef.current.textContent = current.slice(0, charIndex)
        if (charIndex === 0) {
          deleting = false
          roleIndex = (roleIndex + 1) % roles.length
        }
      }
      timer = setTimeout(type, deleting ? 40 : 80)
    }

    timer = setTimeout(type, 600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 1.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Floating orbs */}
      <div style={{
        position: 'absolute', top: '20%', left: '10%',
        width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(168,85,247,0.15), transparent 70%)',
        borderRadius: '50%', filter: 'blur(40px)', animation: 'float 6s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', bottom: '20%', right: '10%',
        width: 250, height: 250,
        background: 'radial-gradient(circle, rgba(0,212,255,0.12), transparent 70%)',
        borderRadius: '50%', filter: 'blur(40px)', animation: 'float 8s ease-in-out infinite reverse',
      }} />

      <div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span style={{
            display: 'inline-block',
            padding: '0.4rem 1.2rem',
            borderRadius: 50,
            background: 'rgba(168,85,247,0.12)',
            border: '1px solid rgba(168,85,247,0.3)',
            color: 'var(--purple)',
            fontSize: '0.85rem',
            fontWeight: 600,
            marginBottom: '1.5rem',
            letterSpacing: '0.05em',
          }}>
            👋 Hello, World!
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{
            fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: '1rem',
            letterSpacing: '-0.02em',
          }}
        >
          Harsh{' '}
          <span style={{
            background: 'var(--gradient)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>Kumar</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
            color: 'var(--muted)',
            marginBottom: '2rem',
            fontFamily: "'JetBrains Mono', monospace",
            minHeight: '2rem',
          }}
        >
          <span style={{ color: 'var(--cyan)' }}>&gt; </span>
          <span ref={typedRef} />
          <span style={{
            display: 'inline-block',
            width: 2, height: '1.2em',
            background: 'var(--cyan)',
            marginLeft: 2,
            verticalAlign: 'middle',
            animation: 'blink 1s step-end infinite',
          }} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          style={{
            color: 'var(--muted)',
            maxWidth: 520,
            margin: '0 auto 2.5rem',
            fontSize: '1.05rem',
            lineHeight: 1.7,
          }}
        >
          Building beautiful, performant web applications and solving algorithmic challenges.
          Passionate about clean code and great user experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a href="#projects" className="btn btn-primary">
            View My Work
          </a>
          <a href="#contact" className="btn btn-outline">
            <FiMail /> Contact Me
          </a>
          <a
            href="https://github.com/git-Harshkumar"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            <FiGithub /> GitHub
          </a>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            marginTop: '4rem',
            color: 'var(--muted)',
            textDecoration: 'none',
            fontSize: '0.85rem',
            animation: 'bounce 2s infinite',
          }}
        >
          <FiArrowDown /> Scroll to explore
        </motion.a>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
      `}</style>
    </section>
  )
}
