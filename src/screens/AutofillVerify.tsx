import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { ScreenHeader, PrimaryButton } from '../components/ui'

interface Props {
  onBack: () => void
  onConfirm: () => void
  progress?: string
}

export function AutofillVerifyScreen({ onBack, onConfirm, progress }: Props) {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    firstName: 'Priya',
    lastName: 'Sharma',
    nationality: 'India',
    passportNumber: 'P1234567',
    dob: '1992-08-15',
  })

  const fields = [
    { key: 'firstName', label: 'First name' },
    { key: 'lastName', label: 'Last name' },
    { key: 'nationality', label: 'Nationality' },
    { key: 'passportNumber', label: 'Passport number' },
    { key: 'dob', label: 'Date of birth' },
  ] as const

  return (
    <div className="screen-body">
      <ScreenHeader
        title="We filled this for you"
        subtitle="Review your details — everything is editable."
        onBack={onBack}
        progress={progress}
      />

      <div style={{ padding: '0 20px' }}>
        {fields.map((f) => (
          <div key={f.key} className="form-field" style={{ padding: 0 }}>
            <label>
              {f.label}
              <span className="autofill-tag"><Sparkles size={10} /> Auto-filled</span>
            </label>
            <input
              readOnly={!editing}
              value={form[f.key]}
              onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
              style={!editing ? { background: 'var(--accent-soft)', borderColor: 'transparent' } : {}}
            />
          </div>
        ))}
      </div>

      <div className="verify-actions">
        <PrimaryButton variant="secondary" onClick={() => setEditing(!editing)}>
          {editing ? 'Done editing' : 'Edit'}
        </PrimaryButton>
        <PrimaryButton onClick={onConfirm}>Looks good</PrimaryButton>
      </div>
    </div>
  )
}
