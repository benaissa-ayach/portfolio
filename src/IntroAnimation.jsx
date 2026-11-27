import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { AnimatedLogo } from './AnimatedLogo'
import './IntroAnimation.css'

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
const OUTRO_START_MS = 3000
const OUTRO_TRANSITION = { duration: .5, ease: [.42, 0, .22, 1] }
const overlayVariants = { outro: { opacity: 0 } }
const signatureVariants = { outro: { scale: .86 } }
const skipLabels = { en: 'Skip intro', fr: 'Passer l’intro', ar: 'تخطّي المقدّمة' }

export function shouldPlayIntro() {
  return typeof window !== 'undefined' && !window.matchMedia(REDUCED_MOTION).matches
}

export function IntroAnimation({ locale, onComplete }) {
  const skipButton = useRef(null)
  const [leaving, setLeaving] = useState(false)

  useLayoutEffect(() => {
    const previousRootOverflow = document.documentElement.style.overflow
    const previousBodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    skipButton.current?.focus({ preventScroll: true })
    return () => {
      document.documentElement.style.overflow = previousRootOverflow
      document.body.style.overflow = previousBodyOverflow
    }
  }, [])

  useEffect(() => {
    const motionPreference = window.matchMedia(REDUCED_MOTION)
    const beginExit = () => setLeaving(true)
    const followMotionPreference = ({ matches }) => {
      if (matches) beginExit()
    }
    const timer = window.setTimeout(beginExit, OUTRO_START_MS)
    motionPreference.addEventListener('change', followMotionPreference)

    return () => {
      window.clearTimeout(timer)
      motionPreference.removeEventListener('change', followMotionPreference)
    }
  }, [])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!leaving && (
        <motion.div className="portfolio-intro" role="dialog" aria-modal="true"
          aria-labelledby="portfolio-intro-name" aria-describedby="portfolio-intro-role"
          initial={false} exit="outro" variants={overlayVariants} transition={OUTRO_TRANSITION}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setLeaving(true)
            if (event.key === 'Tab') event.preventDefault()
          }}>
          <div className="intro-atmosphere" aria-hidden="true" />
          <motion.div className="intro-signature" dir="ltr" lang="en"
            variants={signatureVariants} transition={OUTRO_TRANSITION}>
            <div className="intro-mark">
              <AnimatedLogo />
              <span className="intro-light-sweep" aria-hidden="true" />
            </div>
            <p className="intro-name" id="portfolio-intro-name">BENAISSA AYACH</p>
            <p className="intro-role" id="portfolio-intro-role">FULL STACK WEB DEVELOPER</p>
          </motion.div>
          <button className="intro-skip" ref={skipButton} type="button" onClick={() => setLeaving(true)}>
            {skipLabels[locale] ?? skipLabels.en}<ArrowRight size={15} aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
