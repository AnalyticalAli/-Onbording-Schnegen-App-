import { FlowType, ScreenId } from './types'

export function getBackScreen(screen: ScreenId, flow: FlowType): ScreenId | null {
  const map: Partial<Record<ScreenId, ScreenId>> = {
    'explore-step1': 'entry',
    'explore-step2': 'explore-step1',
    'explore-step3': 'explore-step2',
    'explore-step4': 'explore-step3',
    'visa-step1': 'entry',
    'visa-step2': 'visa-step1',
    'visa-step3': 'visa-step2',
    'visa-step4': 'visa-step3',
    'visa-step5': 'visa-step4',
    'visa-step6': 'visa-step5',
    'passport-upload': flow === 'explore' ? 'explore-page' : 'visa-step4',
    'autofill-verify': 'passport-upload',
  }
  return map[screen] ?? null
}

export function getPassportSuccessScreen(flow: FlowType): ScreenId {
  return flow === 'visa' ? 'visa-step6' : 'autofill-verify'
}

export function isPassportScreen(screen: ScreenId): boolean {
  return screen === 'passport-upload' || screen === 'visa-step5'
}

export function isVerifyScreen(screen: ScreenId): boolean {
  return screen === 'autofill-verify' || screen === 'visa-step6'
}
