export type FlowType = 'explore' | 'visa' | null

export type TravelPurpose =
  | 'tourism'
  | 'business'
  | 'study'
  | 'family'
  | 'remote'
  | 'other'

export type TripType = 'single' | 'multi' | 'unsure'

export type Timeline = '2weeks' | '1-2months' | '3-6months' | 'exploring'

export type VisaTripStructure = 'single' | 'multi'

export interface UserProfile {
  nationality: string
  nationalityCode: string
  residence: string
  residenceCode: string
  sameAsPassport: boolean
  purpose: TravelPurpose | null
  tripType: TripType | null
  timeline: Timeline | null
  destination: string
  destinationCode: string
  tripStructure: VisaTripStructure | null
  mainDestination: string
  firstEntry: string
  countryCount: number
}

export type ScreenId =
  | 'entry'
  | 'explore-step1'
  | 'explore-step2'
  | 'explore-step3'
  | 'explore-step4'
  | 'explore-loading'
  | 'explore-page'
  | 'destination-sheet'
  | 'passport-upload'
  | 'passport-processing'
  | 'autofill-verify'
  | 'visa-step1'
  | 'visa-step2'
  | 'visa-step3'
  | 'visa-step4'
  | 'visa-step5'
  | 'visa-step6'
  | 'home-dashboard'

export const defaultProfile: UserProfile = {
  nationality: 'India',
  nationalityCode: 'IN',
  residence: 'India',
  residenceCode: 'IN',
  sameAsPassport: true,
  purpose: null,
  tripType: null,
  timeline: null,
  destination: '',
  destinationCode: '',
  tripStructure: null,
  mainDestination: '',
  firstEntry: '',
  countryCount: 2,
}
