import { motion as Motion, useReducedMotion } from 'framer-motion'

export default function Portrait({ className = '', alt = 'Laísa Albuquerque' }) {
  const reduced = useReducedMotion()
  return <Motion.figure className={`portrait-cutout ${className}`}
    initial={reduced ? false : { opacity: 0, x: 14 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
    <img src="/media/laisa-cutout.webp" alt={alt} width="940" height="1674" fetchPriority="high" decoding="async" />
  </Motion.figure>
}
