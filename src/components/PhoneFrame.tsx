import { ReactNode } from 'react'

import { motion, AnimatePresence } from 'framer-motion'

import './PhoneFrame.css'



interface PhoneFrameProps {

  children: ReactNode

  screenKey: string

  overlay?: ReactNode

}



export function PhoneFrame({ children, screenKey, overlay }: PhoneFrameProps) {

  return (

    <div className="phone-frame-wrapper">

      <div className="phone-frame">

        <div className="phone-notch" />

        <AnimatePresence mode="wait">

          <motion.main

            key={screenKey}

            className="phone-screen"

            initial={{ opacity: 0, x: 24 }}

            animate={{ opacity: 1, x: 0 }}

            exit={{ opacity: 0, x: -24 }}

            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}

          >

            {children}

          </motion.main>

        </AnimatePresence>

        {overlay}

        <div className="phone-home-indicator" />

      </div>

    </div>

  )

}


