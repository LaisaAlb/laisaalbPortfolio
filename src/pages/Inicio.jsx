import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion'
import { Users, MessageSquare, Lightbulb, ClipboardCheck, Sparkles, Code2, Layers, Palette, GitBranch, ChevronLeft, ChevronRight } from 'lucide-react'
import { useContent } from '../content/useContent'
import { Reveal, TextLink } from '../components/Editorial'
import Project from '../components/Project'
import Hero from '../components/Hero'
import { BlurText, SpotlightCard } from '../components/effects/ReactBits'
import { UiverseBadge } from '../components/effects/Uiverse'

const projectOrder = [5, 7, 2, 1, 3]
const techIcons = [Code2, Layers, Palette, GitBranch]
const softIcons = [Users, MessageSquare, Lightbulb, ClipboardCheck, Sparkles]

export default function Inicio() {
  const { c, projects } = useContent()
  const reduced = useReducedMotion()
  const { hash } = useLocation()

  const orderedProjects = projectOrder
    .map(id => projects.find(project => project.id === id))
    .filter(Boolean)

  const [selection, setSelection] = useState({ hash: '', index: 0 })
  const [touchStartX, setTouchStartX] = useState(null)

  const hashMatch = hash.match(/^#projeto-(\d+)$/)
  const hashIndex = hashMatch
    ? orderedProjects.findIndex(p => p.id === Number(hashMatch[1]))
    : -1

  const activeIndex =
    selection.hash === hash
      ? selection.index
      : hashIndex !== -1
        ? hashIndex
        : 0

  const activeProject = orderedProjects[activeIndex] || orderedProjects[0]
  const skills = c.skillsSection

  function selectIndex(index) {
    setSelection({ hash, index })
  }

  function goPrev() {
    selectIndex((activeIndex - 1 + orderedProjects.length) % orderedProjects.length)
  }

  function goNext() {
    selectIndex((activeIndex + 1) % orderedProjects.length)
  }

  function handleTouchStart(event) {
    setTouchStartX(event.touches[0].clientX)
  }

  function handleTouchEnd(event) {
    if (touchStartX === null) return
    const delta = event.changedTouches[0].clientX - touchStartX
    if (delta > 48) goPrev()
    else if (delta < -48) goNext()
    setTouchStartX(null)
  }

  return (
    <>
      <Hero c={c} />

      {/* MEUS PROJETOS (CARROSSEL) */}
      <section className="container section-space" id="projetos" aria-labelledby="projects-title">
        <Reveal className="section-heading">
          <div>
            <h2 id="projects-title">
              <BlurText text={c.selectedTitle} />
            </h2>
            <p className="section-subtitle">{c.portfolioIntro}</p>
          </div>
          <TextLink to="/experiencias">{c.splitHero.ctaExperience}</TextLink>
        </Reveal>

        <div className="carousel-toolbar">
          <nav className="project-directory" aria-label={c.projectIndex}>
            {orderedProjects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => selectIndex(index)}
                className={`uv-dir-pill ${index === activeIndex ? 'is-active' : ''}`}
                aria-current={index === activeIndex ? 'true' : undefined}
              >
                <span>0{index + 1}</span>
                {project.title}
              </button>
            ))}
          </nav>

          <div className="carousel-controls">
            <span className="carousel-counter">
              0{activeIndex + 1} / 0{orderedProjects.length}
            </span>
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={goPrev}
              aria-label="Projeto anterior"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={goNext}
              aria-label="Próximo projeto"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="projects-carousel-viewport"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence mode="wait">
            {activeProject && (
              <Motion.div
                key={activeProject.id}
                initial={reduced ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard
                  className="project-spotlight-wrap"
                  spotlightColor={activeIndex % 2 === 0 ? 'rgba(91, 192, 222, 0.14)' : 'rgba(217, 119, 6, 0.14)'}
                >
                  <Project project={activeProject} index={activeIndex} />
                </SpotlightCard>
              </Motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* HABILIDADES TÉCNICAS E INTERPESSOAIS */}
      <section className="skills-section section-space" id="habilidades" aria-labelledby="skills-title">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <h2 id="skills-title">
                <BlurText text={skills.title} />
              </h2>
              <p className="section-subtitle">{skills.subtitle}</p>
            </div>
          </Reveal>

          {/* Técnicas */}
          <div className="skills-group">
            <Reveal>
              <h3 className="skills-group-heading">{skills.techTitle}</h3>
            </Reveal>
            <div className="skills-tech-grid">
              {c.areas.map(([title, description, tools], idx) => {
                const Icon = techIcons[idx % techIcons.length]
                const toolList = tools.split(' · ')
                return (
                  <Reveal key={title} delay={idx * 0.04}>
                    <SpotlightCard
                      className="skill-card skill-card--tech"
                      spotlightColor="rgba(91, 192, 222, 0.16)"
                    >
                      <div className="skill-card-header">
                        <span className="skill-card-icon skill-card-icon--cyan">
                          <Icon size={20} aria-hidden="true" />
                        </span>
                        <span className="entry-number">0{idx + 1}</span>
                      </div>
                      <h4>{title}</h4>
                      <p className="skill-card-desc">{description}</p>
                      <div className="skill-badges">
                        {toolList.map(tool => (
                          <UiverseBadge key={tool} label={tool} tone="cyan" />
                        ))}
                      </div>
                      {c.applications?.[idx] && (
                        <div className="skill-card-footer">
                          <span>{c.appliedIn}: </span>
                          <a href={c.applications[idx][1].replace('/portfolio', '')} className="text-link">
                            {c.applications[idx][0]}
                          </a>
                        </div>
                      )}
                    </SpotlightCard>
                  </Reveal>
                )
              })}
            </div>
          </div>

          {/* Interpessoais */}
          <div className="skills-group">
            <Reveal>
              <h3 className="skills-group-heading skills-group-heading--amber">{skills.softTitle}</h3>
            </Reveal>
            <div className="skills-soft-grid">
              {skills.softItems.map(([title, desc], idx) => {
                const Icon = softIcons[idx % softIcons.length]
                return (
                  <Reveal key={title} delay={idx * 0.04}>
                    <SpotlightCard
                      className="skill-card skill-card--soft"
                      spotlightColor="rgba(217, 119, 6, 0.18)"
                    >
                      <div className="skill-card-header">
                        <span className="skill-card-icon skill-card-icon--amber">
                          <Icon size={20} aria-hidden="true" />
                        </span>
                        <span className="entry-number">0{idx + 1}</span>
                      </div>
                      <h4>{title}</h4>
                      <p className="skill-card-desc">{desc}</p>
                    </SpotlightCard>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
