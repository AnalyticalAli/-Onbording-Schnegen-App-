import { motion } from 'framer-motion'
import { Sparkles, ChevronRight, MessageCircle } from 'lucide-react'
import { UserProfile } from '../types'

const visaFree = [
  { name: 'Georgia', flag: '🇬🇪', stay: '1 year', cost: '~$0 visa', highlight: 'Easy entry, stunning mountains' },
  { name: 'Malaysia', flag: '🇲🇾', stay: '30 days', cost: '~$50', highlight: 'Food, culture & beaches' },
  { name: 'Serbia', flag: '🇷🇸', stay: '30 days', cost: '~$0', highlight: 'European vibe, lower costs' },
]

const schengenEasy = [
  { name: 'France', flag: '🇫🇷', speed: '12–15 days', friendly: 'High', confidence: '82%', timeline: 'Apply 6 weeks ahead' },
  { name: 'Italy', flag: '🇮🇹', speed: '10–14 days', friendly: 'High', confidence: '79%', timeline: 'Good for tourism' },
  { name: 'Spain', flag: '🇪🇸', speed: '14–18 days', friendly: 'Medium', confidence: '76%', timeline: 'Popular summer route' },
]

const compareRows = [
  { country: 'France', difficulty: 'Medium', approval: '82%', time: '12d', cost: '€80' },
  { country: 'Italy', difficulty: 'Medium', approval: '79%', time: '10d', cost: '€80' },
  { country: 'Germany', difficulty: 'Higher', approval: '74%', time: '18d', cost: '€80' },
]

function purposeLabel(p: UserProfile['purpose']) {
  const map: Record<string, string> = {
    tourism: 'Tourism', business: 'Business', study: 'Study', family: 'Family Visit', remote: 'Remote Work', other: 'Other',
  }
  return p ? map[p] ?? p : 'Travel'
}

function tripLabel(t: UserProfile['tripType']) {
  if (t === 'multi') return 'Multi-country trip'
  if (t === 'single') return 'Single-country'
  return 'Flexible itinerary'
}

interface Props {
  profile: UserProfile
  onSelectDestination: (name: string) => void
}

export function ExplorePage({ profile, onSelectDestination }: Props) {
  const chips = [
    `${profile.nationality} passport`,
    purposeLabel(profile.purpose),
    tripLabel(profile.tripType),
    profile.timeline === '2weeks' ? 'Fast processing' : 'Flexible timeline',
  ]

  return (
    <div className="explore-page">
      <nav className="explore-nav">
        <h2>Explore</h2>
        <Sparkles size={22} color="var(--accent)" />
      </nav>

      <section className="explore-section">
        <h3 className="section-heading">Recommended for you</h3>
        <div className="banner-card glass-card">
          <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>Why these picks?</p>
          <p>Matched to your passport, trip purpose, and timeline — not generic lists.</p>
          <div className="why-chips" style={{ marginTop: 12 }}>
            {chips.map((c) => (
              <span key={c} className="why-chip">{c}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="explore-section">
        <h3 className="section-heading">Visa-free destinations</h3>
        <div className="dest-scroll">
          {visaFree.map((d) => (
            <motion.button
              key={d.name}
              type="button"
              className="dest-card"
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectDestination(d.name)}
            >
              <div className="dest-card-img">
                <span className="flag-lg">{d.flag}</span>
              </div>
              <div className="dest-card-body">
                <h4>{d.name}</h4>
                <p className="dest-meta">Stay up to {d.stay} · {d.cost}</p>
                <p className="dest-meta">{d.highlight}</p>
                <span className="dest-badge">No Schengen visa</span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="explore-section">
        <h3 className="section-heading">Easy Schengen countries</h3>
        {schengenEasy.map((s) => (
          <motion.button
            key={s.name}
            type="button"
            className="schengen-card"
            style={{ width: '100%', textAlign: 'left' }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelectDestination(s.name)}
          >
            <div className="schengen-card-header">
              <span style={{ fontSize: 28 }}>{s.flag}</span>
              <div>
                <strong>{s.name}</strong>
                <p className="dest-meta">{s.timeline}</p>
              </div>
              <ChevronRight size={18} color="var(--text-muted)" style={{ marginLeft: 'auto' }} />
            </div>
            <div className="schengen-stats">
              <div className="stat-pill"><strong>{s.speed}</strong><span>Processing</span></div>
              <div className="stat-pill"><strong>{s.confidence}</strong><span>Approval confidence</span></div>
              <div className="stat-pill"><strong>{s.friendly}</strong><span>Embassy friendliness</span></div>
              <div className="stat-pill"><strong>Low</strong><span>Document complexity</span></div>
            </div>
          </motion.button>
        ))}
      </section>

      <section className="explore-section">
        <h3 className="section-heading">Compare countries</h3>
        <div className="compare-table">
          <div className="compare-row header">
            <span>Country</span><span>Approval</span><span>Time</span>
          </div>
          {compareRows.map((r) => (
            <div key={r.country} className="compare-row">
              <span><strong>{r.country}</strong><br /><small>{r.difficulty}</small></span>
              <span>{r.approval}</span>
              <span>{r.time}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="explore-section">
        <div className="assistant-cta">
          <MessageCircle size={22} style={{ marginBottom: 8 }} />
          <h4>Not sure where to apply?</h4>
          <p>We'll help determine the best embassy based on your itinerary.</p>
        </div>
      </section>
    </div>
  )
}
