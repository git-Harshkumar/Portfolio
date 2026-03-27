import { motion } from 'framer-motion'
import {
  FaReact, FaHtml5, FaCss3Alt, FaJava, FaNodeJs, FaGitAlt,
} from 'react-icons/fa'
import {
  SiJavascript, SiCplusplus, SiMysql, SiMongodb,
} from 'react-icons/si'

const skills = [
  { icon: <FaReact />, name: 'React', level: 85, color: '#61dafb' },
  { icon: <SiJavascript />, name: 'JavaScript', level: 88, color: '#f7df1e' },
  { icon: <FaHtml5 />, name: 'HTML5', level: 95, color: '#e34f26' },
  { icon: <FaCss3Alt />, name: 'CSS3', level: 90, color: '#1572b6' },
  { icon: <SiCplusplus />, name: 'C++', level: 82, color: '#00599c' },
  { icon: <FaJava />, name: 'Java', level: 75, color: '#ed8b00' },
  { icon: <FaNodeJs />, name: 'Node.js', level: 70, color: '#339933' },
  { icon: <SiMongodb />, name: 'MongoDB', level: 68, color: '#47a248' },
  { icon: <SiMysql />, name: 'MySQL', level: 72, color: '#4479a1' },
  { icon: <FaGitAlt />, name: 'Git', level: 85, color: '#f05032' },
]

export default function Skills() {
  return (
    <section className="section" id="skills" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
        >My Skills</motion.h2>
        <motion.p
          className="section-sub"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.2 }}
        >
          Technologies I work with
        </motion.p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '1.25rem',
        }}>
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="glass-card"
              style={{ padding: '1.5rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.8rem', color: skill.color }}>{skill.icon}</span>
                <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{skill.name}</span>
              </div>
              {/* Progress bar */}
              <div style={{
                height: 6, borderRadius: 3,
                background: 'rgba(255,255,255,0.08)',
                overflow: 'hidden',
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 + 0.3, duration: 0.8, ease: 'easeOut' }}
                  style={{
                    height: '100%',
                    borderRadius: 3,
                    background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
                    boxShadow: `0 0 8px ${skill.color}60`,
                  }}
                />
              </div>
              <div style={{ textAlign: 'right', fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.4rem' }}>
                {skill.level}%
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
