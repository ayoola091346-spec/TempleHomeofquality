import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Reset scroll on route change, or glide to the section when the link
 * carries a hash (e.g. /#categories, /#contact).
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
      return
    }

    // The destination section may mount a frame after the route changes
    // (page transition), so look for it briefly instead of giving up.
    const id = hash.slice(1)
    let cancelled = false
    let attempts = 0
    let timer = 0

    const attempt = () => {
      if (cancelled) return
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      if (attempts++ < 20) timer = window.setTimeout(attempt, 60)
    }

    timer = window.setTimeout(attempt, 60)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [pathname, hash])

  return null
}

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()

  return (
    <motion.main
      key={pathname}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      {children}
    </motion.main>
  )
}
