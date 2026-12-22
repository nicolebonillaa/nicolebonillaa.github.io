import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/** Scrolls to #sections on the homepage, and to the top when changing pages. */
export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation()
  const navigate = useNavigate()

  // On a page refresh, drop the #hash and start at the top.
  useEffect(() => {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    if (nav?.type === 'reload' && window.location.hash) {
      navigate({ pathname: window.location.pathname, hash: '' }, { replace: true })
      window.scrollTo({ top: 0, left: 0 })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 30)
      return () => window.clearTimeout(timer)
    }
    window.scrollTo({ top: 0, left: 0 })
  }, [pathname, hash, key])

  return null
}