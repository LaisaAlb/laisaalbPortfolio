import { motion as Motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion()
  return <Motion.div className={className}
    initial={reduced ? false : { opacity: 1, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.38, delay: Math.min(delay, 0.12), ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </Motion.div>
}

export function Arrow({ className = '' }) {
  return <ArrowUpRight className={className} size={20} strokeWidth={1.6} aria-hidden="true" />
}

export function TextLink({ to, children, className = '', ...props }) {
  const content = <>{children}<Arrow /></>
  return to ? <Link to={to} className={`text-link ${className}`} {...props}>{content}</Link>
    : <a className={`text-link ${className}`} {...props}>{content}</a>
}

export function PageHeader({ number, label, title, description }) {
  return <header className="page-heading container">
    <Reveal className="page-heading-grid"><div><p className="eyebrow accent-label"><span>{number} /</span> {label}</p><h1 className="display-heading">{title.map(line => <span key={line}>{line}</span>)}</h1></div><p className="page-intro">{description}</p></Reveal>
  </header>
}
