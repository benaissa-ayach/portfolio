import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, CodeXml, Download, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from './content'

export const sectionIds = ['home', 'about', 'education', 'skills', 'projects', 'contact']
export const asset = (name) => import.meta.env.BASE_URL + name
export const emailLink = 'mailto:' + profile.email

export function httpLink(value) {
  if (!value) return null
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : null
  } catch {
    return null
  }
}

export function Brand({ href = '#home' }) {
  return (
    <a className="brand" href={href} aria-label={profile.name}>
      <img src={asset('favicon.svg')} width="40" height="40" alt="" />
      <span dir="ltr">{profile.name}<span className="brand-dot">.</span></span>
    </a>
  )
}

export function CvLink({ children, className = 'button button-secondary' }) {
  return <a className={className} href={asset(profile.cv)} download><Download size={17} />{children}</a>
}

export function LinkedInLink() {
  return (
    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
      <Linkedin size={18} />
    </a>
  )
}

export function SocialLinks({ emailLabel = 'Email', compact = false }) {
  return (
    <div className={'social-links' + (compact ? ' social-links-compact' : '')}>
      <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><Github size={18} /></a>
      <LinkedInLink />
      <a href={emailLink} aria-label={emailLabel} title={emailLabel}><Mail size={18} /></a>
    </div>
  )
}

export function Reveal({ children, className, delay = 0 }) {
  const reducedMotion = useReducedMotion()
  return (
    <motion.div className={className} initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }}
      transition={{ duration: .5, delay, ease: [.22, 1, .36, 1] }}>
      {children}
    </motion.div>
  )
}

export function SectionHeading({ id, eyebrow, title, description }) {
  return (
    <Reveal className="section-heading">
      {eyebrow && eyebrow !== title && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </Reveal>
  )
}

export function TypedRole({ roles }) {
  const reducedMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [mode, setMode] = useState('pause')
  const glyphs = Array.from(roles[index])
  const [length, setLength] = useState(glyphs.length)

  useEffect(() => {
    if (reducedMotion) return
    const delay = mode === 'pause' ? 2400 : mode === 'erase' ? 32 : 49
    const timer = window.setTimeout(() => {
      if (mode === 'pause') setMode('erase')
      else if (mode === 'erase' && length === 0) {
        setIndex((current) => (current + 1) % roles.length)
        setMode('type')
      } else if (mode === 'type' && length === glyphs.length) setMode('pause')
      else setLength((current) => current + (mode === 'type' ? 1 : -1))
    }, delay)
    return () => window.clearTimeout(timer)
  }, [glyphs.length, length, mode, reducedMotion, roles.length])

  return (
    <div className="typed-role">
      <CodeXml size={22} />
      <span className="sr-only">{roles[0]}</span>
      <span aria-hidden="true">{reducedMotion ? roles[0] : glyphs.slice(0, length).join('')}<span className="typed-cursor" /></span>
    </div>
  )
}

export function Footer({ copy, notFound }) {
  const home = notFound ? asset('') : '#home'
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <Brand href={home} />
          <nav aria-label={copy.footer.navigation}>
            {sectionIds.slice(1).map((id) => <a href={(notFound ? asset('') : '') + '#' + id} key={id}>{copy.nav[id]}</a>)}
          </nav>
          <SocialLinks compact emailLabel={copy.contact.email} />
        </div>
        <div className="footer-bottom">
          <p>{copy.footer.copyright}</p>
          <p>{copy.footer.credit}</p>
          <a className="back-to-top" href={home}><ArrowUp size={16} />{copy.footer.top}</a>
        </div>
      </div>
    </footer>
  )
}
