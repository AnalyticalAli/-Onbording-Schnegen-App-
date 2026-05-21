import { useState, useCallback, useEffect, useRef } from 'react'

import { PhoneFrame } from './components/PhoneFrame'

import {

  ScreenId,

  FlowType,

  UserProfile,

  defaultProfile,

} from './types'

import { getBackScreen, getPassportSuccessScreen } from './navigation'

import { countries } from './data/countries'

import { EntryScreen } from './screens/EntryScreen'

import { ExploreSteps } from './screens/ExploreSteps'

import { VisaSteps } from './screens/VisaSteps'

import { SmartLoadingScreen, PassportProcessingScreen } from './screens/LoadingScreens'

import { ExplorePage } from './screens/ExplorePage'

import { DestinationSheet } from './screens/DestinationSheet'

import { PassportUploadScreen } from './screens/PassportUpload'

import { AutofillVerifyScreen } from './screens/AutofillVerify'

import { HomeDashboard } from './screens/HomeDashboard'

import './screens/screens.css'



export default function App() {

  const [screen, setScreen] = useState<ScreenId>('entry')

  const [flow, setFlow] = useState<FlowType>(null)

  const [profile, setProfile] = useState<UserProfile>(defaultProfile)

  const [selectedDest, setSelectedDest] = useState('France')

  const [showSheet, setShowSheet] = useState(false)



  const flowRef = useRef(flow)

  flowRef.current = flow



  const updateProfile = useCallback((patch: Partial<UserProfile>) => {

    setProfile((p) => ({ ...p, ...patch }))

  }, [])



  const navigate = useCallback((next: ScreenId, nextFlow?: FlowType) => {

    if (nextFlow) setFlow(nextFlow)

    setShowSheet(false)

    setScreen(next)

  }, [])



  const goBack = useCallback(() => {

    const prev = getBackScreen(screen, flowRef.current)

    if (prev) setScreen(prev)

  }, [screen])



  useEffect(() => {

    if (screen !== 'explore-page') setShowSheet(false)

  }, [screen])



  useEffect(() => {

    if (screen !== 'explore-loading') return

    const t = setTimeout(() => navigate('explore-page', 'explore'), 4200)

    return () => clearTimeout(t)

  }, [screen, navigate])



  useEffect(() => {

    if (screen !== 'passport-processing') return

    const t = setTimeout(

      () => navigate(getPassportSuccessScreen(flowRef.current)),

      3800,

    )

    return () => clearTimeout(t)

  }, [screen, navigate])



  const startExplore = () => {

    navigate('explore-step1', 'explore')

  }



  const startVisa = () => {

    navigate('visa-step1', 'visa')

  }



  const finishVerify = useCallback(() => {

    setProfile((p) => {

      if (p.destination) setSelectedDest(p.destination)

      return p

    })

    setScreen('home-dashboard')

  }, [])



  const renderScreen = () => {

    switch (screen) {

      case 'entry':

        return (

          <EntryScreen

            onSelectExplore={() => setFlow('explore')}

            onSelectVisa={() => setFlow('visa')}

            flow={flow}

            onContinue={(choice) => {

              if (choice === 'explore') startExplore()

              else if (choice === 'visa') startVisa()

            }}

          />

        )

      case 'explore-step1':

      case 'explore-step2':

      case 'explore-step3':

      case 'explore-step4':

        return (

          <ExploreSteps

            step={screen}

            profile={profile}

            onUpdate={updateProfile}

            onBack={goBack}

            onNext={(next) => navigate(next, 'explore')}

          />

        )

      case 'explore-loading':

        return <SmartLoadingScreen />

      case 'explore-page':

        return (

          <ExplorePage

            profile={profile}

            onSelectDestination={(name) => {

              const match = countries.find((c) => c.name === name)

              setSelectedDest(name)

              updateProfile({

                destination: name,

                destinationCode: match?.code ?? '',

              })

              setShowSheet(true)

            }}

          />

        )

      case 'visa-step1':

      case 'visa-step2':

      case 'visa-step3':

      case 'visa-step4':

        return (

          <VisaSteps

            step={screen}

            profile={profile}

            onUpdate={updateProfile}

            onBack={goBack}

            onNext={(next) => navigate(next, 'visa')}

            onSwitchToExplore={() => navigate('explore-step1', 'explore')}

          />

        )

      case 'visa-step5':

      case 'passport-upload':

        return (

          <PassportUploadScreen

            onBack={goBack}

            onUpload={() => navigate('passport-processing')}

            progress={screen === 'visa-step5' ? 'Step 5 of 6' : undefined}

          />

        )

      case 'visa-step6':

      case 'autofill-verify':

        return (

          <AutofillVerifyScreen

            onBack={goBack}

            onConfirm={finishVerify}

            progress={screen === 'visa-step6' ? 'Step 6 of 6' : undefined}

          />

        )

      case 'passport-processing':

        return <PassportProcessingScreen />

      case 'home-dashboard':

        return <HomeDashboard profile={profile} destination={selectedDest} />

      default:

        return (

          <EntryScreen

            flow={null}

            onSelectExplore={() => {}}

            onSelectVisa={() => {}}

            onContinue={() => undefined}

          />

        )

    }

  }



  const sheetOverlay =

    showSheet && screen === 'explore-page' ? (

      <DestinationSheet

        destination={selectedDest}

        onClose={() => setShowSheet(false)}

        onContinue={() => navigate('passport-upload', 'explore')}

        onSave={() => setShowSheet(false)}

        onCompare={() => setShowSheet(false)}

      />

    ) : null



  return (

    <PhoneFrame screenKey={screen} overlay={sheetOverlay}>

      {renderScreen()}

    </PhoneFrame>

  )

}


