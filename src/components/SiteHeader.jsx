import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion as Motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { copy, paths } from '../content/site'
import { Arrow } from './Editorial'
import Brand from './Brand'

export default function SiteHeader() {
  const { language, setLanguage } = useLanguage()
  const c = copy[language]
  const [expandedPath, setExpandedPath] = useState(null)
  const { pathname } = useLocation()
  const open = expandedPath === pathname
  const toggle = useRef(null)
  const panel = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    if (!open) return
    function onKey(event) {
      if (event.key === 'Escape') {
        setExpandedPath(null)
        toggle.current?.focus()
      }
    }
    function onOutside(event) {
      if (!panel.current?.contains(event.target) && !toggle.current?.contains(event.target)) setExpandedPath(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onOutside)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onOutside)
    }
  }, [open])

  return <>
    <a className="skip-link" href="#main-content">{c.skip}</a>
    <header className="site-header">
      <Motion.div
        className="scroll-progress-bar"
        aria-hidden="true"
        style={{ scaleX: reduced ? scrollYProgress : scaleX }}
      />
      <div className="container header-inner">
        <Link to="/" className="wordmark" aria-label={`Laísa Albuquerque — ${c.nav[0]}`} onClick={() => setExpandedPath(null)}>
          <Brand />
        </Link>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? c.close : c.open} onClick={() => setExpandedPath(open ? null : pathname)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <div ref={panel} id="main-navigation" className={`navigation-panel ${open ? 'is-open' : ''}`} onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== toggle.current) setExpandedPath(null)
        }}>
          <nav aria-label={c.navigation}>
            {paths.map((path, i) => <NavLink key={path} to={path} end={path === '/'} onClick={() => { setExpandedPath(null); if (open) toggle.current?.focus() }}>{c.nav[i]}</NavLink>)}
          </nav>
          <div className="header-actions">
            <select className="language-select" aria-label={c.language} value={language} onChange={event => setLanguage(event.target.value)}>
              <option value="pt">PT</option><option value="en">EN</option><option value="es">ES</option>
            </select>
            <Link className="header-contact" to="/sobre#contato" onClick={() => setExpandedPath(null)}>{c.contact}<Arrow /></Link>
          </div>
        </div>
      </div>
    </header>
  </>
}
