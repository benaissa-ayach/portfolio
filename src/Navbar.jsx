import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Globe2, Moon, Sun, X } from 'lucide-react'
import { asset, CvLink, LinkedInLink, sectionIds } from './components'
import './navbar.css'

const languageOptions = { en: 'English', fr: 'Français', ar: 'العربية' }

export function Navbar({ copy, locale, theme, onLocale, onTheme, notFound }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [currentSection, setCurrentSection] = useState('home')
  const [overHero, setOverHero] = useState(!notFound)
  const header = useRef(null)
  const trigger = useRef(null)
  const navigation = useRef(null)
  const { nav } = copy
  const themeLabel = theme === 'dark' ? nav.light : nav.dark

  useEffect(() => {
    if (notFound) return

    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    const hero = sections.find((section) => section.id === 'home')
    let frame = 0

    function update() {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const threshold = window.innerHeight * .3
        let active = 'home'

        for (const section of sections) {
          if (section.getBoundingClientRect().top > threshold) break
          active = section.id
        }

        setCurrentSection(active)
        if (hero && trigger.current) {
          setOverHero(hero.getBoundingClientRect().bottom > trigger.current.getBoundingClientRect().top + 18)
        }
      })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [notFound])

  useEffect(() => {
    if (!menuOpen) return

    const active = navigation.current?.querySelector('[aria-current]') ?? navigation.current?.querySelector('a')
    active?.focus({ preventScroll: true })

    function handleOutsidePointer(event) {
      if (!header.current?.contains(event.target)) setMenuOpen(false)
    }

    document.addEventListener('pointerdown', handleOutsidePointer)
    return () => document.removeEventListener('pointerdown', handleOutsidePointer)
  }, [menuOpen])

  function closeMenuWithFocus() {
    setMenuOpen(false)
    trigger.current?.focus()
  }

  function handleKeyDown(event) {
    if (event.key !== 'Escape' || !menuOpen) return
    event.preventDefault()
    closeMenuWithFocus()
  }

  function handleBlur(event) {
    if (menuOpen && event.relatedTarget && !header.current?.contains(event.relatedTarget)) {
      setMenuOpen(false)
    }
  }

  return (
    <header className="cinematic-nav" data-hero-visible={overHero ? '' : undefined}
      ref={header} onKeyDown={handleKeyDown} onBlur={handleBlur}>
      <a className="cinematic-nav-skip" href="#main-content">{nav.skip}</a>
      <button type="button" ref={trigger} className="cinematic-nav-trigger" aria-label={nav.menu}
        aria-expanded={menuOpen} aria-controls="cinematic-navigation"
        onClick={() => menuOpen ? closeMenuWithFocus() : setMenuOpen(true)}>
        <ArrowUpRight className="cinematic-nav-arrow" size={30} strokeWidth={1.4} aria-hidden="true" />
        <X className="cinematic-nav-close" size={26} strokeWidth={1.5} aria-hidden="true" />
      </button>
      <div className="cinematic-nav-panel" id="cinematic-navigation" hidden={!menuOpen}>
        <nav className="cinematic-nav-links" aria-label={nav.navigation} ref={navigation}>
          {sectionIds.map((id) => (
            <a key={id} href={(notFound ? asset('') : '') + '#' + id}
              aria-current={!notFound && currentSection === id ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}>
              {nav[id]}
            </a>
          ))}
        </nav>
        <div className="cinematic-nav-actions">
          <button type="button" className="cinematic-nav-theme" onClick={onTheme}>
            {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
            {themeLabel}
          </button>
          <div className="cinematic-nav-languages">
            <Globe2 size={16} aria-hidden="true" />
            <select aria-label={nav.language} value={locale} onChange={(event) => onLocale(event.target.value)}>
              {Object.entries(languageOptions).map(([code, label]) => (
                <option key={code} value={code} lang={code} aria-label={label}>{code.toUpperCase()}</option>
              ))}
            </select>
            <ChevronDown className="cinematic-nav-select-arrow" size={12} aria-hidden="true" />
          </div>
          <div className="social-links">
            <LinkedInLink />
          </div>
        </div>
        <CvLink className="button button-secondary cinematic-nav-cv">{nav.download}</CvLink>
      </div>
    </header>
  )
}
