import { useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import { Home } from 'lucide-react'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-600.css'
import '@fontsource/poppins/latin-700.css'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/noto-sans-arabic'
import './styles.css'
import { copy } from './content'
import { asset, Footer } from './components'
import { About, Education, Projects, Skills } from './sections'
import { Contact } from './contact'
import { Hero } from './Hero'
import { IntroAnimation, shouldPlayIntro } from './IntroAnimation'
import { Navbar } from './Navbar'

function readPreference(key, allowed, fallback) {
  try {
    const saved = window.localStorage.getItem(key)
    if (allowed.includes(saved)) return saved
  } catch {}
  return fallback
}

function savePreference(key, value) {
  try {
    window.localStorage.setItem(key, value)
  } catch {}
}

const base = asset('')
const root = document.getElementById('root')
const notFound = root.dataset.notFound === 'true' ||
  ![base, base.slice(0, -1), base + 'index.html'].includes(window.location.pathname)

function NotFound({ copy: t }) {
  return (
    <div className="container not-found">
      <span className="not-found-code" aria-hidden="true">404</span>
      <h1>{t.title}</h1>
      <p>{t.description}</p>
      <a className="button button-primary" href={base}><Home size={18} />{t.home}</a>
    </div>
  )
}

function App() {
  const [locale, setLocale] = useState(() => readPreference('ba-language', Object.keys(copy), 'en'))
  const [theme, setTheme] = useState(() => readPreference('ba-theme', ['dark', 'light'], 'dark'))
  const [introActive, setIntroActive] = useState(() => !notFound && shouldPlayIntro())
  const introWasActive = useRef(introActive)
  const mainRef = useRef(null)
  const t = copy[locale]

  useLayoutEffect(() => {
    if (introActive || !introWasActive.current) return
    introWasActive.current = false
    const target = document.getElementById(window.location.hash.slice(1)) ?? mainRef.current
    target?.focus({ preventScroll: true })
  }, [introActive])

  useLayoutEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    document.title = t.name + ' — ' + (notFound ? t.notFound.title : t.title)
    savePreference('ba-language', locale)
  }, [locale, t])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    const palette = getComputedStyle(document.documentElement)
    const themeColor = palette.getPropertyValue(theme === 'dark' ? '--cinema-black' : '--cinema-white').trim()
    if (themeColor) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor)
    savePreference('ba-theme', theme)
  }, [theme])

  return (
    <MotionConfig reducedMotion="user">
      {introActive && <IntroAnimation locale={locale} onComplete={() => setIntroActive(false)} />}
      <div inert={introActive}>
        <Navbar copy={t} locale={locale} theme={theme} onLocale={setLocale} notFound={notFound}
          onTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} />
        <main ref={mainRef} id="main-content" tabIndex={-1}>
          {notFound ? <NotFound copy={t.notFound} /> : (
            <>
              <Hero copy={t} locale={locale} />
              <About copy={t} />
              <Education copy={t} />
              <Skills copy={t} />
              <Projects copy={t} />
              <Contact copy={t} />
            </>
          )}
        </main>
        <Footer copy={t} notFound={notFound} />
      </div>
    </MotionConfig>
  )
}

createRoot(root).render(<App />)
