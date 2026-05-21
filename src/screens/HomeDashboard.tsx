import { Calendar, FileText, AlertTriangle, Sparkles, CheckCircle2 } from 'lucide-react'
import { UserProfile } from '../types'

interface Props {
  profile: UserProfile
  destination: string
}

export function HomeDashboard({ profile, destination }: Props) {
  const dest = profile.destination || destination || 'France'

  return (
    <div className="dashboard">
      <header className="dash-header">
        <p className="dash-greeting">Your visa journey</p>
        <h1 className="dash-title">{dest} Schengen Visa</h1>
      </header>

      <div className="progress-ring-card">
        <div className="progress-header">
          <div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Active visa progress</p>
            <strong style={{ fontSize: 18 }}>35% complete</strong>
          </div>
          <div className="progress-ring">
            <div className="progress-ring-inner">35%</div>
          </div>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          Next: Upload travel insurance · Est. submission in 12 days
        </p>
      </div>

      <section className="dash-section">
        <h3 className="section-heading">Required documents</h3>
        <div className="doc-item done">
          <div className="doc-icon"><CheckCircle2 size={20} /></div>
          <div style={{ flex: 1 }}>
            <strong>Passport copy</strong>
            <p className="dest-meta">Verified & extracted</p>
          </div>
          <span className="status-pill success">Done</span>
        </div>
        <div className="doc-item">
          <div className="doc-icon"><FileText size={20} /></div>
          <div style={{ flex: 1 }}>
            <strong>Travel insurance</strong>
            <p className="dest-meta">Min. €30,000 coverage</p>
          </div>
          <span className="status-pill warning">Needed</span>
        </div>
        <div className="doc-item">
          <div className="doc-icon"><FileText size={20} /></div>
          <div style={{ flex: 1 }}>
            <strong>Flight itinerary</strong>
            <p className="dest-meta">Round-trip reservation</p>
          </div>
          <span className="status-pill">Pending</span>
        </div>
      </section>

      <section className="dash-section">
        <h3 className="section-heading">Appointment tracking</h3>
        <div className="doc-item">
          <div className="doc-icon"><Calendar size={20} /></div>
          <div style={{ flex: 1 }}>
            <strong>VFS appointment</strong>
            <p className="dest-meta">Not booked yet — slots open in 4 days</p>
          </div>
        </div>
      </section>

      <section className="dash-section">
        <h3 className="section-heading">Timeline</h3>
        <div className="timeline-item active">
          <div className="timeline-dot" />
          <div><strong>Profile created</strong><p className="dest-meta">Today</p></div>
        </div>
        <div className="timeline-item">
          <div className="timeline-dot" style={{ background: 'var(--border)' }} />
          <div><strong>Documents complete</strong><p className="dest-meta">Est. May 28</p></div>
        </div>
        <div className="timeline-item">
          <div className="timeline-dot" style={{ background: 'var(--border)' }} />
          <div><strong>Embassy submission</strong><p className="dest-meta">Est. Jun 5</p></div>
        </div>
      </section>

      <section className="dash-section">
        <h3 className="section-heading">Smart recommendations</h3>
        <div className="glass-card" style={{ padding: 16 }}>
          <Sparkles size={18} color="var(--accent)" />
          <p style={{ marginTop: 8, fontSize: 14, lineHeight: 1.5 }}>
            Book your VFS slot early — {dest} appointments fill quickly for {profile.purpose === 'tourism' ? 'summer tourism' : 'your trip type'}.
          </p>
        </div>
      </section>

      <section className="dash-section">
        <div className="alert-item">
          <AlertTriangle size={20} color="#b45309" />
          <div>
            <strong>Missing document alert</strong>
            <p className="dest-meta">Travel insurance required before booking appointment</p>
          </div>
        </div>
      </section>
    </div>
  )
}
