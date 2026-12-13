import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import MainLayout from './layout/MainLayout'
import AppRoutes from './routes/routes'
import { useLanguage } from './contexts/LanguageContext'
import { copy, paths } from './content/site'
import { usePageNavigation } from './components/usePageNavigation'

export default function App() {
  const { pathname } = useLocation()
  const { language } = useLanguage()
  const main = useRef(null)
  usePageNavigation(main)

  useEffect(() => {
    const normalizedPath = pathname.replace(/\/+$/, '') || '/'
    const meta = copy[language].meta[paths.indexOf(normalizedPath)]
    document.title = meta?.[0] || `404 — Laísa Albuquerque`
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta?.[1] || copy[language].notFound)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta?.[1] || copy[language].notFound)
  }, [pathname, language])

  return <MotionConfig reducedMotion="user"><MainLayout>
    <main id="main-content" tabIndex={-1} ref={main} key={pathname}>
      <span className="route-accent" aria-hidden="true" />
      <AppRoutes />
    </main></MainLayout>
  </MotionConfig>
}
