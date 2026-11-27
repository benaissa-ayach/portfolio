import { useRef } from 'react'
import { ArrowDown, FolderOpen } from 'lucide-react'
import '@fontsource/anton/latin-400.css'
import { asset, CvLink, SocialLinks, TypedRole } from './components'
import { InteractiveTypography } from './InteractiveTypography'
import './hero.css'

export function Hero({ copy, locale }) {
  const interactionRef = useRef(null)
  const { hero } = copy

  return (
    <>
      <section className="cinematic-hero" id="home" ref={interactionRef} tabIndex={-1}
        aria-labelledby="hero-title">
        <div className="cinematic-lighting" aria-hidden="true" />
        <div className="cinematic-rule" aria-hidden="true" />
        <p className="cinematic-role">{hero.roles[0]}</p>

        <InteractiveTypography interactionRef={interactionRef}>
          <img className="cinematic-portrait" src={asset('portrait-cinematic.webp')}
            alt={copy.portrait} width="1024" height="1536" fetchPriority="high" decoding="async" />
        </InteractiveTypography>

        <div className="cinematic-vignette" aria-hidden="true" />
        <div className="cinematic-meta">
          <div className="cinematic-identity">
            <h1 id="hero-title">{copy.name}</h1>
            <p>{hero.student}</p>
          </div>
          <div className="cinematic-status">
            <p><span aria-hidden="true" />{hero.available}</p>
            <a href="#profile-overview">{hero.scroll}<ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="profile-overview" id="profile-overview" tabIndex={-1} aria-labelledby="profile-overview-title">
        <div className="container profile-overview-grid">
          <div>
            <h2 id="profile-overview-title">{hero.greeting} {copy.name}.</h2>
            <TypedRole key={locale} roles={hero.roles} />
            <SocialLinks emailLabel={copy.contact.email} />
          </div>
          <div>
            <p className="profile-overview-lead">{hero.description}</p>
            <div className="profile-overview-actions">
              <a className="button button-primary" href="#projects"><FolderOpen size={18} />{hero.explore}</a>
              <CvLink>{hero.download}</CvLink>
              <a className="text-link" href="#contact">{hero.contact}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
