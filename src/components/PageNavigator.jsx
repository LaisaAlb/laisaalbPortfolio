import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUp } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { copy, paths } from '../content/site'

const topLabelByLang = {
  pt: 'Voltar ao topo',
  en: 'Back to top',
  es: 'Volver arriba',
}

export default function PageNavigator() {
  const { pathname } = useLocation()
  const { language } = useLanguage()
  const c = copy[language]
  const topLabel = topLabelByLang[language] || topLabelByLang.pt

  const normalized = pathname.replace(/\/+$/, '') || '/'
  const effectivePath = normalized === '/academico' ? '/educacao' : normalized
  const currentIndex = paths.indexOf(effectivePath)

  const [showFloating, setShowFloating] = useState(false)

  useEffect(() => {
    function onScroll() {
      setShowFloating(window.scrollY > 260)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (currentIndex === -1) return null

  const nextIndex = (currentIndex + 1) % paths.length

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className={`mobile-quick-dock ${showFloating ? 'is-visible' : ''}`}>
      <button
        type="button"
        onClick={scrollToTop}
        className="mobile-dock-btn"
        aria-label={topLabel}
      >
        <ArrowUp size={17} aria-hidden="true" />
        <span>{topLabel}</span>
      </button>
      <Link to={paths[nextIndex]} className="mobile-dock-btn mobile-dock-btn--next">
        <span>{c.nav[nextIndex]}</span>
        <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </div>
  )
}
