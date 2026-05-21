import { ScreenId, UserProfile, TravelPurpose, TripType, Timeline } from '../types'
import { countries, Country } from '../data/countries'
import {
  ScreenHeader,
  ProgressBar,
  BottomCTA,
  CountryDropdown,
  Toggle,
  SelectableCard,
  ChipSelect,
} from '../components/ui'
import {
  Briefcase,
  GraduationCap,
  Heart,
  Laptop,
  MapPin,
  MoreHorizontal,
  Palmtree,
  Route,
  HelpCircle,
} from 'lucide-react'

const purposes: { id: TravelPurpose; label: string; icon: React.ReactNode }[] = [
  { id: 'tourism', label: 'Tourism', icon: <Palmtree size={20} /> },
  { id: 'business', label: 'Business', icon: <Briefcase size={20} /> },
  { id: 'study', label: 'Study', icon: <GraduationCap size={20} /> },
  { id: 'family', label: 'Family Visit', icon: <Heart size={20} /> },
  { id: 'remote', label: 'Remote Work', icon: <Laptop size={20} /> },
  { id: 'other', label: 'Other', icon: <MoreHorizontal size={20} /> },
]

const timelineOpts = [
  { id: '2weeks', label: 'Within 2 weeks' },
  { id: '1-2months', label: '1–2 months' },
  { id: '3-6months', label: '3–6 months' },
  { id: 'exploring', label: 'Just exploring' },
]

interface Props {
  step: ScreenId
  profile: UserProfile
  onUpdate: (p: Partial<UserProfile>) => void
  onBack: () => void
  onNext: (s: ScreenId) => void
}

function countryFrom(code: string, name: string): Country | null {
  return countries.find((c) => c.code === code) ?? { name, code, flag: '🌍' }
}

export function ExploreSteps({ step, profile, onUpdate, onBack, onNext }: Props) {
  if (step === 'explore-step1') {
    const nat = countryFrom(profile.nationalityCode, profile.nationality)
    const res = countryFrom(profile.residenceCode, profile.residence)
    return (
      <div className="screen-body">
        <ScreenHeader title="Tell us about yourself" onBack={onBack} progress="Step 1 of 4" />
        <ProgressBar current={1} total={4} />
        <CountryDropdown
          label="Nationality / Passport Country"
          value={nat}
          onChange={(c) => onUpdate({ nationality: c.name, nationalityCode: c.code })}
        />
        <CountryDropdown
          label="Country of Residence"
          value={res}
          onChange={(c) => onUpdate({ residence: c.name, residenceCode: c.code })}
        />
        <Toggle
          label="I currently live in the same country as my passport"
          checked={profile.sameAsPassport}
          onChange={(v) => {
            if (v) {
              onUpdate({
                sameAsPassport: true,
                residence: profile.nationality,
                residenceCode: profile.nationalityCode,
              })
            } else {
              onUpdate({ sameAsPassport: false })
            }
          }}
        />
        <BottomCTA onClick={() => onNext('explore-step2')}>Continue</BottomCTA>
      </div>
    )
  }

  if (step === 'explore-step2') {
    return (
      <div className="screen-body">
        <ScreenHeader title="What's the purpose of your trip?" onBack={onBack} progress="Step 2 of 4" />
        <ProgressBar current={2} total={4} />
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
        <BottomCTA onClick={() => onNext('explore-step3')} disabled={!profile.purpose}>
          Continue
        </BottomCTA>
      </div>
    )
  }

  if (step === 'explore-step3') {
    const trips: { id: TripType; title: string; desc: string; emoji: string }[] = [
      { id: 'single', title: 'Single-country trip', desc: 'Visiting one Schengen country', emoji: '📍' },
      { id: 'multi', title: 'Multi-country Europe trip', desc: 'Several countries — we help with embassy rules', emoji: '🗺️' },
      { id: 'unsure', title: 'Not sure yet', desc: "We'll guide you when you're ready", emoji: '✨' },
    ]
    return (
      <div className="screen-body">
        <ScreenHeader
          title="What kind of trip are you planning?"
          subtitle="We clarify first entry vs. main destination — common Schengen confusion."
          onBack={onBack}
          progress="Step 3 of 4"
        />
        <ProgressBar current={3} total={4} />
        <div style={{ padding: '0 20px' }}>
          {trips.map((t) => (
            <SelectableCard
              key={t.id}
              selected={profile.tripType === t.id}
              onClick={() => onUpdate({ tripType: t.id })}
              illustration={<div className="trip-illustration">{t.emoji}</div>}
              icon={t.id === 'multi' ? <Route size={20} /> : t.id === 'single' ? <MapPin size={20} /> : <HelpCircle size={20} />}
              title={t.title}
              description={t.desc}
            />
          ))}
        </div>
        <BottomCTA onClick={() => onNext('explore-step4')} disabled={!profile.tripType}>
          Continue
        </BottomCTA>
      </div>
    )
  }

  return (
    <div className="screen-body">
      <ScreenHeader title="When are you planning to travel?" onBack={onBack} progress="Step 4 of 4" />
      <ProgressBar current={4} total={4} />
      <ChipSelect
        options={timelineOpts}
        value={profile.timeline}
        onChange={(id) => onUpdate({ timeline: id as Timeline })}
      />
      <BottomCTA onClick={() => onNext('explore-loading')} disabled={!profile.timeline}>
        Find destinations
      </BottomCTA>
    </div>
  )
}
