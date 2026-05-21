import { ScreenId, UserProfile, TravelPurpose } from '../types'
import { countries, schengenDestinations } from '../data/countries'
import {
  ScreenHeader,
  ProgressBar,
  BottomCTA,
  CountryDropdown,
  SelectableCard,
} from '../components/ui'
import { Briefcase, GraduationCap, Heart, Palmtree, MapPin, Route } from 'lucide-react'

const purposes = [
  { id: 'tourism' as TravelPurpose, label: 'Tourism', icon: <Palmtree size={20} /> },
  { id: 'business' as TravelPurpose, label: 'Business', icon: <Briefcase size={20} /> },
  { id: 'study' as TravelPurpose, label: 'Study', icon: <GraduationCap size={20} /> },
  { id: 'family' as TravelPurpose, label: 'Family Visit', icon: <Heart size={20} /> },
]

interface Props {
  step: ScreenId
  profile: UserProfile
  onUpdate: (p: Partial<UserProfile>) => void
  onBack: () => void
  onNext: (s: ScreenId) => void
  onSwitchToExplore: () => void
}

export function VisaSteps({ step, profile, onUpdate, onBack, onNext, onSwitchToExplore }: Props) {
  const total = 6
  const stepNum = parseInt(step.replace('visa-step', ''), 10)

  if (step === 'visa-step1') {
    const hasDestination = Boolean(profile.destinationCode || profile.destination)

    return (
      <div className="screen-body">
        <ScreenHeader title="Where are you traveling?" onBack={onBack} progress={`Step ${stepNum} of ${total}`} />
        <ProgressBar current={stepNum} total={total} />
        <div style={{ padding: '0 20px 8px' }}>
          <span className="section-mini-label">Popular Schengen</span>
          <div className="recent-chips" style={{ marginTop: 8, marginBottom: 16 }}>
            {schengenDestinations.slice(0, 6).map((c) => (
              <button
                key={c.code}
                type="button"
                className={`recent-chip ${profile.destinationCode === c.code ? 'active' : ''}`}
                style={profile.destinationCode === c.code ? { background: 'var(--accent)', color: 'white' } : {}}
                onClick={() => onUpdate({ destination: c.name, destinationCode: c.code })}
              >
                {c.flag} {c.name}
              </button>
            ))}
          </div>
        </div>
        <CountryDropdown
          label="Destination country"
          value={countries.find((c) => c.code === profile.destinationCode) ?? null}
          onChange={(c) => onUpdate({ destination: c.name, destinationCode: c.code })}
        />
        {!hasDestination && (
          <p style={{ padding: '0 20px', fontSize: 13, color: 'var(--text-muted)', marginBottom: 8 }}>
            Select a country above, or tap below if you're still deciding.
          </p>
        )}
        <button type="button" className="link-cta" onClick={onSwitchToExplore}>
          I'm not sure where to apply — explore destinations
        </button>
        <BottomCTA onClick={() => onNext('visa-step2')} disabled={!hasDestination}>
          Continue
        </BottomCTA>
      </div>
    )
  }

  if (step === 'visa-step2') {
    return (
      <div className="screen-body">
        <ScreenHeader
          title="Tell us about your trip"
          subtitle="We'll help you pick the right embassy for multi-country trips."
          onBack={onBack}
          progress={`Step ${stepNum} of ${total}`}
        />
        <ProgressBar current={stepNum} total={total} />
        <div style={{ padding: '0 20px' }}>
          <SelectableCard
            selected={profile.tripStructure === 'single'}
            onClick={() => onUpdate({ tripStructure: 'single' })}
            icon={<MapPin size={20} />}
            title="Single-country visa"
            description="One main destination for your entire trip"
          />
          <SelectableCard
            selected={profile.tripStructure === 'multi'}
            onClick={() => onUpdate({ tripStructure: 'multi' })}
            icon={<Route size={20} />}
            title="Multi-country Schengen trip"
            description="We'll clarify main destination & first entry"
          />
        </div>
        {profile.tripStructure === 'multi' && (
          <div className="multi-fields">
            <div className="form-field">
              <label>Main destination (longest stay)</label>
              <input
                placeholder="e.g. France"
                value={profile.mainDestination}
                onChange={(e) => onUpdate({ mainDestination: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>First entry country</label>
              <input
                placeholder="e.g. Netherlands"
                value={profile.firstEntry}
                onChange={(e) => onUpdate({ firstEntry: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Number of countries</label>
              <div className="stepper">
                <button type="button" onClick={() => onUpdate({ countryCount: Math.max(2, profile.countryCount - 1) })}>−</button>
                <span>{profile.countryCount} countries</span>
                <button type="button" onClick={() => onUpdate({ countryCount: profile.countryCount + 1 })}>+</button>
              </div>
            </div>
          </div>
        )}
        <BottomCTA onClick={() => onNext('visa-step3')} disabled={!profile.tripStructure}>
          Continue
        </BottomCTA>
      </div>
    )
  }

  if (step === 'visa-step3') {
    const nat = countries.find((c) => c.code === profile.nationalityCode) ?? null
    const res = countries.find((c) => c.code === profile.residenceCode) ?? null
    return (
      <div className="screen-body">
        <ScreenHeader title="Identity & residency" onBack={onBack} progress={`Step ${stepNum} of ${total}`} />
        <ProgressBar current={stepNum} total={total} />
        <CountryDropdown label="Nationality" value={nat} onChange={(c) => onUpdate({ nationality: c.name, nationalityCode: c.code })} />
        <CountryDropdown label="Country of residence" value={res} onChange={(c) => onUpdate({ residence: c.name, residenceCode: c.code })} />
        <BottomCTA onClick={() => onNext('visa-step4')}>Continue</BottomCTA>
      </div>
    )
  }

  if (step === 'visa-step4') {
    return (
      <div className="screen-body">
        <ScreenHeader title="Purpose of travel" onBack={onBack} progress={`Step ${stepNum} of ${total}`} />
        <ProgressBar current={stepNum} total={total} />
        <div style={{ padding: '0 20px' }}>
          {purposes.map((p) => (
            <SelectableCard
              key={p.id}
              selected={profile.purpose === p.id}
              onClick={() => onUpdate({ purpose: p.id })}
              icon={p.icon}
              title={p.label}
            />
          ))}
        </div>
        <BottomCTA onClick={() => onNext('visa-step5')} disabled={!profile.purpose}>
          Continue
        </BottomCTA>
      </div>
    )
  }

  return null
}
