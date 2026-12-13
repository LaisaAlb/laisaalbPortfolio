import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

export function usePageNavigation(main) {
  const location = useLocation()
  const navigationType = useNavigationType()
  const positions = useRef(new Map())
  const activeEntry = useRef(location.key)

  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    const save = () => {
      positions.current.set(activeEntry.current, { x: window.scrollX, y: window.scrollY })
      if (positions.current.size > 60) positions.current.delete(positions.current.keys().next().value)
    }
    window.addEventListener('scroll', save, { passive: true })
    return () => {
      window.removeEventListener('scroll', save)
      window.history.scrollRestoration = previous || 'auto'
    }
  }, [])

  useLayoutEffect(() => {
    // Each history entry has its own position, including repeated visits to a route.
    const saved = positions.current.get(location.key)
    activeEntry.current = location.key
    const frame = requestAnimationFrame(() => {
      if (navigationType === 'POP' && saved) {
        window.scrollTo({ left: saved.x, top: saved.y, behavior: 'instant' })
        return
      }
      if (location.hash) {
        let anchor = location.hash.slice(1)
        try { anchor = decodeURIComponent(anchor) } catch { /* Keep literal malformed anchors safe. */ }
        const target = document.getElementById(anchor)
        if (target) {
          target.setAttribute('tabindex', '-1')
          target.scrollIntoView({ behavior: 'instant', block: 'start' })
          target.focus({ preventScroll: true })
          return
        }
      }
      window.scrollTo({ left: 0, top: 0, behavior: 'instant' })
      if (navigationType !== 'POP') main.current?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [location.key, location.pathname, location.hash, navigationType, main])
}
