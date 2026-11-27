import { useState } from 'react'
import {
  Blocks, BookOpen, Braces, CalendarDays, CodeXml, Database,
  GitBranch, Github, GraduationCap, Languages, Lightbulb, MapPin, MessageCircle, Monitor, MonitorSmartphone,
  Puzzle, Repeat2, Server, ShieldCheck, SquareTerminal, Target, Timer, UserRound, Users, Wrench,
} from 'lucide-react'
import {
  siGit, siGithub, siHtml5, siJavascript, siLaravel, siMysql, siPhp, siPython, siReact, siRedux,
} from 'simple-icons'
import { education, languages, projects, skillGroups, softSkills } from './content'
import { asset, httpLink, Reveal, SectionHeading } from './components'

export function About({ copy }) {
  const { about } = copy
  const facts = [
    [UserRound, about.age, about.ageValue],
    [MapPin, about.location, about.locationValue],
    [CodeXml, about.focus, about.focusValue],
  ]
  return (
    <section className="section about-section" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="container about-grid">
        <Reveal className="about-image">
          <img src={asset('portrait-about.webp')} alt={copy.portrait} loading="lazy" decoding="async" width="790" height="864" />
        </Reveal>
        <div className="about-copy">
          <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} />
          <Reveal>
            <div className="about-description">
              {about.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <dl className="facts">
              {facts.map(([Icon, label, value]) => (
                <div key={label}><Icon size={19} /><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Education({ copy }) {
  const t = copy.education
  return (
    <section className="section education-section section-tint" id="education" tabIndex={-1} aria-labelledby="education-title">
      <div className="container education-grid">
        <SectionHeading id="education-title" eyebrow={t.eyebrow} title={t.title} description={t.description} />
        <ol className="timeline">
          {education.map(({ id, date }, index) => {
            const { title, school } = t.entries[id]
            return (
              <li className="timeline-item" key={id}>
                <span className="timeline-node" aria-hidden="true"><GraduationCap size={17} /></span>
                <Reveal className="timeline-card" delay={index * .035}>
                  <div className="timeline-meta">
                    <span className="timeline-date" dir="ltr"><CalendarDays size={15} />{date}</span>
                    {index === 0 && <span className="timeline-current">{t.current}</span>}
                  </div>
                  <h3>{title}</h3><p>{school}</p>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

const brandIcons = {
  html: siHtml5, javascript: siJavascript, react: siReact, redux: siRedux, php: siPhp,
  laravel: siLaravel, mysql: siMysql, python: siPython, git: siGit, github: siGithub, gitbash: siGit,
}
const otherIcons = {
  responsive: MonitorSmartphone, oop: Blocks, sql: Database,
  scrum: Users, agile: Repeat2, devops: GitBranch, rest: Braces,
}
const skillImages = { css: 'skills/css3.svg', vscode: 'skills/vscode.svg' }
const groupIcons = { frontend: MonitorSmartphone, backend: Server, database: Database, programming: SquareTerminal, tools: Wrench }
const softIcons = {
  teamwork: Users, communication: MessageCircle, problemSolving: Puzzle, adaptability: Repeat2,
  discipline: ShieldCheck, learning: BookOpen, timeManagement: Timer, creativity: Lightbulb,
}

function SkillIcon({ id }) {
  if (skillImages[id]) return <img src={asset(skillImages[id])} alt="" width="19" height="19" loading="lazy" />
  const icon = brandIcons[id]
  if (icon) return <svg className="skill-brand-icon" viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
  const Icon = otherIcons[id] ?? CodeXml
  return <Icon size={19} className="skill-fallback-icon" />
}

export function Skills({ copy }) {
  const { skills, soft } = copy
  return (
    <section className="section skills-section" id="skills" tabIndex={-1} aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading id="skills-title" eyebrow={skills.eyebrow} title={skills.title} description={skills.description} />
        <div className="skills-grid">
          {skillGroups.map(({ id, skills: items }) => {
            const Icon = groupIcons[id] ?? CodeXml
            return (
              <Reveal key={id} className={'skill-group skill-group-' + id}>
                <h3><span className="panel-icon"><Icon size={19} /></span>{skills.groups[id]}</h3>
                <ul>
                  {items.map((item) => (
                    <li key={item.id}><SkillIcon id={item.id} /><span>{skills.labels[item.id] ?? item.label}</span></li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
        <div className="soft-and-languages">
          <Reveal className="soft-panel">
            <h3><span className="panel-icon"><Target size={19} /></span>{soft.title}</h3>
            <ul>
              {softSkills.map((id) => {
                const Icon = softIcons[id]
                return <li key={id}><Icon size={17} />{soft.labels[id]}</li>
              })}
            </ul>
          </Reveal>
          <Reveal className="languages-panel">
            <h3><span className="panel-icon"><Languages size={19} /></span>{copy.languages.title}</h3>
            <ul>{languages.map((id) => <li key={id}>{copy.languages.labels[id]}</li>)}</ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function GitPreview() {
  return (
    <div className="preview-window git-preview">
      <div className="git-preview-toolbar"><i /><i /><i /><GitBranch size={14} /></div>
      <svg viewBox="0 0 286 92" fill="none" aria-hidden="true">
        <path className="git-preview-main" d="M25 34h235" strokeWidth="2.5" />
        <path className="git-preview-branch" d="M67 34c19 0 21 33 47 33h48c21 0 26-33 50-33" strokeWidth="2.5" />
        {[25, 67, 140, 212, 260].map((x) => <circle key={x} className="git-preview-commit" cx={x} cy="34" r="5" />)}
        <circle className="git-preview-commit-branch" cx="115" cy="67" r="5" />
        <circle className="git-preview-commit-branch" cx="161" cy="67" r="5" />
      </svg>
      <div className="git-preview-lines"><i /><i /></div>
    </div>
  )
}

const projectPreviews = { git: GitPreview }
const filterTechnologies = [...new Set(projects.flatMap(({ technologies }) => technologies))].sort()

function ProjectCard({ project, copy }) {
  const t = copy.projects
  const { title, description, features } = t.entries[project.id]
  const Preview = projectPreviews[project.id]
  const repository = httpLink(project.repository)
  const demo = httpLink(project.demo)
  return (
    <article className="project-card">
      {project.screenshot ? (
        <div className="project-art"><img src={asset(project.screenshot)} alt={t.preview + ' — ' + title} loading="lazy" decoding="async" /></div>
      ) : Preview && (
        <div className={'project-art project-art-' + project.id}>
          <div className="project-illustration" aria-hidden="true"><Preview /></div>
          <span className="preview-caption">{t.illustrative}</span>
        </div>
      )}
      <div className="project-body">
        <h3>{title}</h3><p>{description}</p>
        {features.length > 0 && <ul className="project-features">{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>}
        <ul className="tech-badges">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        {(repository || demo) && (
          <div className="project-links">
            {repository && <a className="button button-secondary" href={repository} target="_blank" rel="noopener noreferrer"><Github size={16} />{t.repository}</a>}
            {demo && <a className="button button-secondary" href={demo} target="_blank" rel="noopener noreferrer"><Monitor size={16} />{t.demo}</a>}
          </div>
        )}
      </div>
    </article>
  )
}

export function Projects({ copy }) {
  const [filter, setFilter] = useState('')
  const t = copy.projects
  const visibleProjects = filter ? projects.filter(({ technologies }) => technologies.includes(filter)) : projects
  return (
    <section className="section projects-section section-tint" id="projects" tabIndex={-1} aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading id="projects-title" eyebrow={t.eyebrow} title={t.title} description={t.description} />
        <div className="project-filters" role="group" aria-label={t.filter}>
          {['', ...filterTechnologies].map((tech) => (
            <button type="button" key={tech} aria-pressed={filter === tech} onClick={() => setFilter(tech)}>{tech || t.all}</button>
          ))}
        </div>
        <div className="projects-grid">
          {visibleProjects.map((project) => <ProjectCard project={project} copy={copy} key={project.id} />)}
        </div>
      </div>
    </section>
  )
}
