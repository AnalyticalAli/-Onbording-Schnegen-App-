import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Compass, FileCheck, Plane } from 'lucide-react'
import { FlowType } from '../types'
import { SelectableCard, PrimaryButton } from '../components/ui'

interface EntryScreenProps {
  flow: FlowType
  onSelectExplore: () => void
  onSelectVisa: () => void
  onContinue: (choice: NonNullable<FlowType>) => void
}

export function EntryScreen({ flow, onSelectExplore, onSelectVisa, onContinue }: EntryScreenProps) {
  const [selected, setSelected] = useState<FlowType>(flow)

  useEffect(() => {
    if (flow) setSelected(flow)
  }, [flow])

  return (
    <div className="screen-body">
      <motion.div
        className="entry-hero"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="entry-logo">
          <Plane size={28} />
        </div>
        <h1 className="screen-title">What would you like help with?</h1>
        <p className="screen-subtitle" style={{ marginTop: 12 }}>
          Start quickly based on where you are in your travel journey.
        </p>
      </motion.div>

      <div className="entry-cards">
        <SelectableCard
          selected={selected === 'explore'}
          onClick={() => {
            setSelected('explore')
            onSelectExplore()
          }}
          icon={<Compass size={22} />}
          title="Explore Destinations"
          description="I'm still deciding where to travel."
        />
        <SelectableCard
          selected={selected === 'visa'}
          onClick={() => {
            setSelected('visa')
            onSelectVisa()
          }}
          icon={<FileCheck size={22} />}
          title="Start Visa Preparation"
          description="I already know my destination."
        />
      </div>

      <div className="bottom-cta">
        <PrimaryButton
          onClick={() => selected && onContinue(selected)}
          disabled={!selected}
        >
          Continue
        </PrimaryButton>
      </div>
    </div>
  )
}
