import { createElement, useRef, useState } from 'react'
import { motion as Motion, useReducedMotion } from 'framer-motion'

/**
 * React Bits — BlurText
 * Reveals text word by word with a soft blur-to-crisp transition.
 */
export function BlurText({
  text,
  as = 'span',
  className = '',
  delay = 0.05,
  stagger = 0.06,
}) {
  const reduced = useReducedMotion()
  const words = String(text).split(' ')

  if (reduced) {
    return createElement(as, { className }, text)
  }

  return createElement(
    as,
    { className: `rb-blur-text ${className}` },
    words.map((word, index) => (
      <Motion.span
        key={`${word}-${index}`}
        className="rb-blur-word"
        initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.45,
          delay: delay + index * stagger,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {word}
        {index < words.length - 1 ? '\u00A0' : ''}
      </Motion.span>
    )),
  )
}

/**
 * React Bits — SpotlightCard
 * Tracks pointer position to project a subtle radial spotlight onto the card surface.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(91, 192, 222, 0.16)',
  as = 'div',
  ...props
}) {
  const cardRef = useRef(null)
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false })

  function handlePointerMove(event) {
    if (event.pointerType === 'touch' || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    setCoords({ x, y, active: true })
  }

  function handlePointerLeave() {
    setCoords(prev => ({ ...prev, active: false }))
  }

  const sharedProps = {
    ref: cardRef,
    className: `rb-spotlight-card ${coords.active ? 'is-lit' : ''} ${className}`,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    style: {
      '--spotlight-x': `${coords.x}px`,
      '--spotlight-y': `${coords.y}px`,
      '--spotlight-color': spotlightColor,
    },
    ...props,
  }

  if (as === 'article') {
    return <article {...sharedProps}>{children}</article>
  }

  return <div {...sharedProps}>{children}</div>
}

/**
 * React Bits — Magnet
 * Subtle magnetic pull toward the pointer on desktop hover.
 */
export function Magnet({ children, className = '', strength = 0.22 }) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  function handlePointerMove(event) {
    if (reduced || event.pointerType === 'touch' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    setOffset({
      x: (event.clientX - cx) * strength,
      y: (event.clientY - cy) * strength,
    })
  }

  function handlePointerLeave() {
    setOffset({ x: 0, y: 0 })
  }

  return (
    <Motion.div
      ref={ref}
      className={`rb-magnet ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      animate={reduced ? undefined : { x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.4 }}
    >
      {children}
    </Motion.div>
  )
}

/**
 * React Bits — AuroraBackdrop
 * Ambient dual-tone aurora glow in the portfolio palette (#D97706 warm + #5BC0DE cool).
 */
export function AuroraBackdrop({ variant = 'dual', className = '' }) {
  return (
    <div className={`rb-aurora rb-aurora--${variant} ${className}`} aria-hidden="true">
      <span className="rb-aurora-orb rb-aurora-orb--amber" />
      <span className="rb-aurora-orb rb-aurora-orb--cyan" />
      <span className="rb-aurora-grid" />
    </div>
  )
}
