import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import LeetCode from './components/LeetCode'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <>
      <div className="glow-bg" />
      <div className="glow-bg2" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <LeetCode />
        <Projects />
        <Contact />
      </main>
      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        color: 'var(--muted)',
        fontSize: '0.85rem',
        borderTop: '1px solid var(--card-border)',
        position: 'relative',
        zIndex: 1
      }}>
        Designed & built by <span style={{ color: 'var(--purple)', fontWeight: 600 }}>Harsh Kumar</span> · 2025
      </footer>
    </>
  )
}

export default App
