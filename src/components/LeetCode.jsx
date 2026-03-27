import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import { FiRefreshCw, FiAward, FiTarget, FiTrendingUp, FiExternalLink } from 'react-icons/fi'

const LEETCODE_USERNAME = 'harsh0825'

// Ordered list of API endpoints to try (CORS-friendly first)
const LEETCODE_ENDPOINTS = [
  {
    url: `https://alfa-leetcode-api.0x7.de/userProfile/${LEETCODE_USERNAME}`,
    parse: (json) => {
      const ac = json.submitStats?.acSubmissionNum ?? []
      const tot = json.submitStats?.totalSubmissionNum ?? []
      return {
        totalSolved: ac.find(x => x.difficulty === 'All')?.count ?? null,
        totalQuestions: tot.find(x => x.difficulty === 'All')?.count ?? null,
        easySolved: ac.find(x => x.difficulty === 'Easy')?.count ?? null,
        totalEasy: tot.find(x => x.difficulty === 'Easy')?.count ?? null,
        mediumSolved: ac.find(x => x.difficulty === 'Medium')?.count ?? null,
        totalMedium: tot.find(x => x.difficulty === 'Medium')?.count ?? null,
        hardSolved: ac.find(x => x.difficulty === 'Hard')?.count ?? null,
        totalHard: tot.find(x => x.difficulty === 'Hard')?.count ?? null,
        ranking: json.ranking ?? null,
        acceptanceRate: null,
      }
    }
  },
  {
    url: `https://alfa-leetcode-api.0x7.de/${LEETCODE_USERNAME}/solved`,
    parse: (json) => ({
      totalSolved: json.solvedProblem ?? null,
      totalQuestions: null,
      easySolved: json.easySolved ?? null,
      totalEasy: null,
      mediumSolved: json.mediumSolved ?? null,
      totalMedium: null,
      hardSolved: json.hardSolved ?? null,
      totalHard: null,
      ranking: null,
      acceptanceRate: null,
    })
  },
]

function StatCard({ label, value, icon, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="glass-card"
      style={{ padding: '1.5rem', textAlign: 'center' }}
    >
      <div style={{
        width: 48, height: 48, borderRadius: 12,
        background: `${color}20`, border: `1px solid ${color}40`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.3rem', color, margin: '0 auto 1rem',
      }}>
        {icon}
      </div>
      <div style={{ fontSize: '2rem', fontWeight: 800, color, marginBottom: '0.25rem' }}>
        {value ?? '—'}
      </div>
      <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{label}</div>
    </motion.div>
  )
}

function Skeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
      <div style={{
        width: 160, height: 160, borderRadius: '50%',
        background: 'rgba(255,255,255,0.06)',
        animation: 'shimmer 1.5s infinite',
      }} />
      <div style={{ width: 120, height: 16, borderRadius: 8, background: 'rgba(255,255,255,0.06)', animation: 'shimmer 1.5s infinite' }} />
      <style>{`@keyframes shimmer { 0%,100%{opacity:0.5} 50%{opacity:1} }`}</style>
    </div>
  )
}

export default function LeetCode() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  const fetchStats = async () => {
    setLoading(true)
    setError(null)
    for (const endpoint of LEETCODE_ENDPOINTS) {
      try {
        const controller = new AbortController()
        const timeout = setTimeout(() => controller.abort(), 8000)
        const res = await fetch(endpoint.url, { signal: controller.signal })
        clearTimeout(timeout)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const json = await res.json()
        const parsed = endpoint.parse(json)
        // Only accept if we got at least totalSolved
        if (parsed.totalSolved === null) throw new Error('No usable data')
        setData(parsed)
        setLastUpdated(new Date().toLocaleTimeString())
        setLoading(false)
        return
      } catch {
        // Try next endpoint
      }
    }
    setError(null)  // Don't show error — still show the card embed
    setLoading(false)
  }

  useEffect(() => { fetchStats() }, [])

  const totalPercent = data && data.totalQuestions
    ? Math.round((data.totalSolved / data.totalQuestions) * 100)
    : 0

  return (
    <section className="section" id="leetcode">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
        >LeetCode Performance</motion.h2>
        <motion.div
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '3.5rem', flexWrap: 'wrap' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.2 }}
        >
          <p className="section-sub" style={{ margin: 0 }}>Live stats for @{LEETCODE_USERNAME}</p>
          <button
            onClick={fetchStats}
            disabled={loading}
            style={{
              background: 'none', border: '1px solid var(--card-border)',
              borderRadius: 8, padding: '0.3rem 0.6rem',
              color: 'var(--muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem',
              fontSize: '0.8rem', transition: 'all 0.2s',
            }}
          >
            <FiRefreshCw style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
            Refresh
          </button>
        </motion.div>

        {/* Live Circular Stats (shown when API data loads) */}
        {data && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '2rem',
            alignItems: 'center',
            marginBottom: '2rem',
          }} className="lc-grid">
            {/* Big circular total */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="glass-card"
              style={{ padding: '2rem', textAlign: 'center' }}
            >
              <div style={{ width: 160, margin: '0 auto 1rem' }}>
                <CircularProgressbar
                  value={totalPercent}
                  text={`${data.totalSolved}`}
                  styles={buildStyles({
                    pathColor: '#a855f7',
                    textColor: 'var(--text)',
                    trailColor: 'rgba(255,255,255,0.06)',
                    textSize: '18px',
                  })}
                />
              </div>
              <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
                {data.totalQuestions ? <>of <strong style={{ color: 'var(--text)' }}>{data.totalQuestions}</strong> problems</> : 'problems solved'}
              </div>
              {data.totalQuestions && (
                <div style={{
                  marginTop: '1rem', padding: '0.5rem 1rem', borderRadius: 50,
                  background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.2)',
                  display: 'inline-block', fontSize: '0.8rem', color: 'var(--purple)',
                }}>
                  {totalPercent}% Complete
                </div>
              )}
              {lastUpdated && (
                <div style={{ color: 'var(--muted)', fontSize: '0.72rem', marginTop: '0.75rem' }}>
                  Updated: {lastUpdated}
                </div>
              )}
            </motion.div>

            {/* Easy / Medium / Hard + summary stats */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                {[
                  { label: 'Easy', key: 'easySolved', total: 'totalEasy', color: '#22c55e' },
                  { label: 'Medium', key: 'mediumSolved', total: 'totalMedium', color: '#f59e0b' },
                  { label: 'Hard', key: 'hardSolved', total: 'totalHard', color: '#ef4444' },
                ].map((d, i) => (
                  <motion.div
                    key={d.label}
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.2 }}
                    className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}
                  >
                    <div style={{ width: 90, margin: '0 auto 0.75rem' }}>
                      <CircularProgressbar
                        value={data[d.total] ? Math.round((data[d.key] / data[d.total]) * 100) : 0}
                        text={`${data[d.key] ?? '—'}`}
                        styles={buildStyles({
                          pathColor: d.color,
                          textColor: d.color,
                          trailColor: 'rgba(255,255,255,0.06)',
                          textSize: '22px',
                        })}
                      />
                    </div>
                    <div style={{ fontWeight: 700, color: d.color, fontSize: '0.9rem' }}>{d.label}</div>
                    {data[d.total] && (
                      <div style={{ color: 'var(--muted)', fontSize: '0.75rem', marginTop: '0.2rem' }}>/ {data[d.total]}</div>
                    )}
                  </motion.div>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <StatCard label="Global Ranking" value={data.ranking?.toLocaleString()} icon={<FiAward />} color="#f59e0b" delay={0.3} />
                <StatCard label="Acceptance Rate" value={data.acceptanceRate ? `${data.acceptanceRate.toFixed(1)}%` : null} icon={<FiTarget />} color="#22c55e" delay={0.4} />
                <StatCard label="Total Solved" value={data.totalSolved} icon={<FiTrendingUp />} color="#00d4ff" delay={0.5} />
              </div>
            </div>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', marginBottom: '2rem' }}>
            <Skeleton />
            <p style={{ color: 'var(--muted)', marginTop: '1rem', fontSize: '0.9rem' }}>Fetching LeetCode stats...</p>
          </div>
        )}

        {/* Always-visible: embedded LeetCode stats card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="glass-card"
          style={{ padding: '2rem', textAlign: 'center' }}
        >
          <p style={{ color: 'var(--muted)', fontSize: '0.82rem', marginBottom: '1rem' }}>
            📊 Live Stats Card
          </p>
          <img
            src={`https://leetcard.jacoblin.cool/${LEETCODE_USERNAME}?theme=dark&font=Baloo+2&ext=heatmap&border=0&radius=12`}
            alt="LeetCode Stats Card"
            style={{
              maxWidth: '100%',
              borderRadius: 12,
              filter: 'brightness(1.05)',
            }}
            onError={e => { e.target.style.display = 'none' }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.5 }}
          style={{ textAlign: 'center', marginTop: '2rem' }}
        >
          <a
            href={`https://leetcode.com/u/${LEETCODE_USERNAME}/`}
            target="_blank" rel="noreferrer"
            className="btn btn-outline"
          >
            <FiExternalLink /> View Full LeetCode Profile
          </a>
        </motion.div>
      </div>

      <style>{`
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @media (max-width: 768px) {
          .lc-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
