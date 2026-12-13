import { useState } from 'react'
import { motion as Motion, useReducedMotion } from 'framer-motion'
import { AuroraBackdrop, BlurText, Magnet } from './effects/ReactBits'
import { UiverseButton } from './effects/Uiverse'
import { TextLink } from './Editorial'

export default function Hero({ c }) {
  const reduced = useReducedMotion()
  const [hoverSide, setHoverSide] = useState('none')
  const [focusSide, setFocusSide] = useState('none')
  const activeSide = focusSide !== 'none' ? focusSide : hoverSide

  const split = c.splitHero

  function handlePointerOver(side, event) {
    if (event.pointerType === 'touch') return
    setHoverSide(side)
  }

  function handlePointerOut(side, event) {
    if (event.pointerType === 'touch') return
    if (hoverSide === side) setHoverSide('none')
  }

  return (
    <section
      className="split-hero"
      data-active-side={activeSide}
      aria-labelledby="hero-title"
    >
      <AuroraBackdrop variant="dual" />

      <div className="container split-hero-inner">
        <Motion.div
          className="split-hero-identity"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 id="hero-title" className="split-hero-title">
            <BlurText text="Laísa Albuquerque" />
          </h1>
        </Motion.div>

        <div className="split-hero-stage">
          {/* LEFT: DESIGNER */}
          <div
            className="split-hero-side split-hero-design"
            onPointerOver={e => handlePointerOver('design', e)}
            onPointerOut={e => handlePointerOut('design', e)}
            onFocus={() => setFocusSide('design')}
            onBlur={() => setFocusSide('none')}
          >
            <a href="#projetos" className="split-side-trigger">
              <span className="split-side-word split-side-word--design">
                {split.designLabel}
              </span>
              <span className="split-side-desc">{split.designDesc}</span>
            </a>
          </div>

          {/* CENTER: SPLIT PORTRAIT ARTWORK */}
          <Motion.figure
            className="split-hero-portrait"
            initial={reduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="split-portrait-frame">
              <img
                src="/media/laisa-hero-split.webp"
                alt="Laísa Albuquerque — metade ilustração artística designer e metade fotografia coder"
                width="1024"
                height="1024"
                fetchPriority="high"
                decoding="async"
              />
              <span className="split-portrait-seam" aria-hidden="true" />
            </div>
          </Motion.figure>

          {/* RIGHT: <CODER> */}
          <div
            className="split-hero-side split-hero-code"
            onPointerOver={e => handlePointerOver('code', e)}
            onPointerOut={e => handlePointerOut('code', e)}
            onFocus={() => setFocusSide('code')}
            onBlur={() => setFocusSide('none')}
          >
            <a href="#habilidades" className="split-side-trigger">
              <span className="split-side-word split-side-word--code">
                {split.codeLabel}
              </span>
              <span className="split-side-desc">{split.codeDesc}</span>
            </a>
          </div>
        </div>

        <Motion.div
          className="split-hero-bottom"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="split-hero-intro">{c.heroIntro}</p>
          <div className="split-hero-actions">
            <Magnet>
              <UiverseButton href="#projetos" variant="amber">
                {split.ctaProjects}
              </UiverseButton>
            </Magnet>
            <UiverseButton href="#habilidades" variant="cyan">
              {split.ctaSkills}
            </UiverseButton>
            <TextLink to="/experiencias">{split.ctaExperience}</TextLink>
          </div>
        </Motion.div>
      </div>
    </section>
  )
}
