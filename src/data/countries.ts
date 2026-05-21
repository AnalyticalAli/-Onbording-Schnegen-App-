export interface Country {
  name: string
  code: string
  flag: string
  popular?: boolean
}

export const countries: Country[] = [
  { name: 'India', code: 'IN', flag: '🇮🇳', popular: true },
  { name: 'United States', code: 'US', flag: '🇺🇸', popular: true },
  { name: 'United Kingdom', code: 'GB', flag: '🇬🇧', popular: true },
  { name: 'Canada', code: 'CA', flag: '🇨🇦', popular: true },
  { name: 'Australia', code: 'AU', flag: '🇦🇺' },
  { name: 'Germany', code: 'DE', flag: '🇩🇪', popular: true },
  { name: 'France', code: 'FR', flag: '🇫🇷', popular: true },
  { name: 'Italy', code: 'IT', flag: '🇮🇹', popular: true },
  { name: 'Spain', code: 'ES', flag: '🇪🇸', popular: true },
  { name: 'Netherlands', code: 'NL', flag: '🇳🇱', popular: true },
  { name: 'Switzerland', code: 'CH', flag: '🇨🇭', popular: true },
  { name: 'Austria', code: 'AT', flag: '🇦🇹' },
  { name: 'Belgium', code: 'BE', flag: '🇧🇪' },
  { name: 'Portugal', code: 'PT', flag: '🇵🇹' },
  { name: 'Greece', code: 'GR', flag: '🇬🇷' },
  { name: 'Poland', code: 'PL', flag: '🇵🇱' },
  { name: 'Sweden', code: 'SE', flag: '🇸🇪' },
  { name: 'Norway', code: 'NO', flag: '🇳🇴' },
  { name: 'Denmark', code: 'DK', flag: '🇩🇰' },
  { name: 'Finland', code: 'FI', flag: '🇫🇮' },
  { name: 'Japan', code: 'JP', flag: '🇯🇵' },
  { name: 'South Korea', code: 'KR', flag: '🇰🇷' },
  { name: 'Brazil', code: 'BR', flag: '🇧🇷' },
  { name: 'Mexico', code: 'MX', flag: '🇲🇽' },
  { name: 'UAE', code: 'AE', flag: '🇦🇪' },
  { name: 'Singapore', code: 'SG', flag: '🇸🇬' },
  { name: 'China', code: 'CN', flag: '🇨🇳' },
  { name: 'Philippines', code: 'PH', flag: '🇵🇭' },
  { name: 'Nigeria', code: 'NG', flag: '🇳🇬' },
  { name: 'South Africa', code: 'ZA', flag: '🇿🇦' },
]

export const schengenDestinations: Country[] = countries.filter((c) =>
  ['DE', 'FR', 'IT', 'ES', 'NL', 'CH', 'AT', 'BE', 'PT', 'GR', 'PL', 'SE', 'NO', 'DK', 'FI'].includes(c.code),
)

export const recentCountries: Country[] = [
  { name: 'France', code: 'FR', flag: '🇫🇷' },
  { name: 'Italy', code: 'IT', flag: '🇮🇹' },
  { name: 'Germany', code: 'DE', flag: '🇩🇪' },
]
