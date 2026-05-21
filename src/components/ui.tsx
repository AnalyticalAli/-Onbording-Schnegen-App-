import { ReactNode, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, Search, X, Sparkles } from 'lucide-react'
import { countries, Country } from '../data/countries'
import './ui.css'

export function ScreenHeader({
  title,
  subtitle,
  onBack,
  progress,
}: {
  title: string
  subtitle?: string
  onBack?: () => void
  progress?: string
}) {
  return (
    <header className="screen-header">
      <div className="screen-header-top">
        {onBack ? (
          <button type="button" className="back-btn" onClick={onBack} aria-label="Go back">
            <ChevronLeft size={22} />
          </button>
        ) : (
          <div className="back-spacer" />
        )}
        {progress && <span className="progress-label">{progress}</span>}
      </div>
      <h1 className="screen-title">{title}</h1>
      {subtitle && <p className="screen-subtitle">{subtitle}</p>}
    </header>
  )
}

export function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="progress-bar-track">
      <motion.div
        className="progress-bar-fill"
        initial={{ width: 0 }}
        animate={{ width: `${(current / total) * 100}%` }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}

export function PrimaryButton({
  children,
  onClick,
  disabled,
  variant = 'primary',
}: {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
  variant?: 'primary' | 'secondary' | 'ghost'
}) {
  return (
    <motion.button
      type="button"
      className={`btn btn-${variant}`}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      whileHover={disabled ? {} : { scale: 1.01 }}
    >
      {children}
    </motion.button>
  )
}

export function SelectableCard({
  selected,
  onClick,
  icon,
  title,
  description,
  illustration,
}: {
  selected: boolean
  onClick: () => void
  icon?: ReactNode
  title: string
  description?: string
  illustration?: ReactNode
}) {
  return (
    <motion.button
      type="button"
      className={`selectable-card ${selected ? 'selected' : ''}`}
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
    >
      {illustration && <div className="card-illustration">{illustration}</div>}
      <div className="card-content">
        {icon && <div className="card-icon">{icon}</div>}
        <div className="card-text">
          <span className="card-title">{title}</span>
          {description && <span className="card-desc">{description}</span>}
        </div>
      </div>
      <div className={`card-radio ${selected ? 'active' : ''}`}>
        {selected && <span className="radio-inner" />}
      </div>
    </motion.button>
  )
}

export function ChipSelect({
  options,
  value,
  onChange,
}: {
  options: { id: string; label: string }[]
  value: string | null
  onChange: (id: string) => void
}) {
  return (
    <div className="chip-grid">
      {options.map((opt) => (
        <motion.button
          key={opt.id}
          type="button"
          className={`chip ${value === opt.id ? 'active' : ''}`}
          onClick={() => onChange(opt.id)}
          whileTap={{ scale: 0.95 }}
        >
          {opt.label}
        </motion.button>
      ))}
    </div>
  )
}

export function CountryDropdown({
  label,
  value,
  onChange,
  recent = true,
}: {
  label: string
  value: Country | null
  onChange: (c: Country) => void
  recent?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const filtered = countries.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="dropdown-wrap">
      <label className="field-label">{label}</label>
      <button type="button" className="dropdown-trigger" onClick={() => setOpen(true)}>
        {value ? (
          <>
            <span className="flag">{value.flag}</span>
            <span>{value.name}</span>
          </>
        ) : (
          <span className="placeholder">Select country</span>
        )}
      </button>

      {open && (
        <motion.div
          className="dropdown-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <div className="dropdown-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="dropdown-header">
              <h3>{label}</h3>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <div className="search-box">
              <Search size={18} />
              <input
                placeholder="Search countries..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
            </div>
            {recent && query === '' && (
              <div className="recent-section">
                <span className="section-mini-label">Recent</span>
                <div className="recent-chips">
                  {countries.slice(0, 3).map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      className="recent-chip"
                      onClick={() => {
                        onChange(c)
                        setOpen(false)
                      }}
                    >
                      {c.flag} {c.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <ul className="country-list">
              {filtered.map((c) => (
                <li key={c.code}>
                  <button
                    type="button"
                    className={value?.code === c.code ? 'active' : ''}
                    onClick={() => {
                      onChange(c)
                      setOpen(false)
                      setQuery('')
                    }}
                  >
                    <span className="flag">{c.flag}</span>
                    <span>{c.name}</span>
                    {value?.code === c.code && <Sparkles size={14} className="check-spark" />}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label className="toggle-row">
      <span>{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        className={`toggle ${checked ? 'on' : ''}`}
        onClick={() => onChange(!checked)}
      >
        <motion.span
          className="toggle-thumb"
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </button>
    </label>
  )
}

export function TrustBadges() {
  return (
    <div className="trust-badges">
      {['Encrypted', 'Private', 'Secure'].map((t) => (
        <span key={t} className="trust-badge">
          <span className="trust-dot" />
          {t}
        </span>
      ))}
    </div>
  )
}

export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`skeleton ${className}`} />
}

export function BottomCTA({ children, onClick, disabled }: { children: ReactNode; onClick: () => void; disabled?: boolean }) {
  return (
    <div className="bottom-cta">
      <PrimaryButton onClick={onClick} disabled={disabled}>
        {children}
      </PrimaryButton>
    </div>
  )
}
