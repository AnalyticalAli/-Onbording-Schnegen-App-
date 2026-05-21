import { motion } from 'framer-motion'
import { PrimaryButton } from '../components/ui'

interface Props {
  destination: string
  onClose: () => void
  onContinue: () => void
  onSave: () => void
  onCompare: () => void
}

export function DestinationSheet({ destination, onClose, onContinue, onSave, onCompare }: Props) {
  return (
    <motion.div
      className="sheet-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClose}
    >
      <motion.div
        className="sheet"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 320 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-handle" />
        <h3>Ready to start your visa preparation?</h3>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 14, marginBottom: 20 }}>
          You selected <strong>{destination}</strong>. We'll build your personalized checklist next.
        </p>
        <div className="sheet-actions">
          <PrimaryButton onClick={onContinue}>Continue</PrimaryButton>
          <PrimaryButton variant="secondary" onClick={onSave}>Save for later</PrimaryButton>
          <PrimaryButton variant="ghost" onClick={onCompare}>Compare another country</PrimaryButton>
        </div>
      </motion.div>
    </motion.div>
  )
}
