import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Check, Plane } from 'lucide-react'
import { TrustBadges } from '../components/ui'

const exploreChecks = [
  'Checking visa requirements',
  'Comparing processing times',
  'Finding easy approval countries',
  'Matching your travel purpose',
]

const passportChecks = [
  'Reading passport',
  'Extracting identity details',
  'Verifying document quality',
  'Preparing your visa profile',
]

function AnimatedChecklist({ items }: { items: string[] }) {
  const [done, setDone] = useState(0)

  useEffect(() => {
    const timers = items.map((_, i) =>
      setTimeout(() => setDone(i + 1), 800 + i * 700),
    )
    return () => timers.forEach(clearTimeout)
  }, [items.length])

  return (
    <div className="checklist">
      {items.map((item, i) => (
        <motion.div
          key={item}
          className={`checklist-item ${i < done ? 'done' : ''}`}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: i < done ? 1 : 0.5 }}
        >
          <span className="check-icon">
            {i < done ? <Check size={12} /> : null}
          </span>
          {item}
        </motion.div>
      ))}
    </div>
  )
}

export function SmartLoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loading-visual">
        <div className="passport-illus" />
        <Plane className="plane-icon" size={28} />
      </div>
      <h2 className="loading-title">Finding destinations for you…</h2>
      <p className="loading-subtitle">
        Creating visa-friendly recommendations based on your travel profile.
      </p>
      <AnimatedChecklist items={exploreChecks} />
      <TrustBadges />
    </div>
  )
}

export function PassportProcessingScreen() {
  return (
    <div className="loading-screen">
      <motion.div
        className="loading-visual"
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="passport-illus" />
      </motion.div>
      <h2 className="loading-title">Securely processing your details</h2>
      <p className="loading-subtitle">This usually takes a few seconds.</p>
      <AnimatedChecklist items={passportChecks} />
      <TrustBadges />
    </div>
  )
}
