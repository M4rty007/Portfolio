import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { pages } from '../content'

export function useRouteScroll() {
  const { hash, key, pathname } = useLocation()
  const navigationType = useNavigationType()
  const positions = useRef(new Map())
  const wasPortfolio = useRef(false)

  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    return () => {
      window.history.scrollRestoration = previous
    }
  }, [])

  useLayoutEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const entry = pages.find((page) => page.path === path)
    const linkedSection = pages.find((page) => hash === `#${page.id}`)
    const main = document.getElementById('content')
    const target = hash === '#content' ? main : entry && document.getElementById(linkedSection?.id ?? entry.id)
    const scrollPosition = navigationType === 'POP' ? positions.current.get(key) : undefined
    const focusTarget = target || main

    if (scrollPosition !== undefined) {
      window.scrollTo({ top: scrollPosition, behavior: 'instant' })
    } else if (target) {
      const staysOnPortfolio = wasPortfolio.current && navigationType !== 'POP'
      target.scrollIntoView({ behavior: staysOnPortfolio ? 'auto' : 'instant' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    if (navigationType !== 'POP') focusTarget?.focus({ preventScroll: true })
    wasPortfolio.current = Boolean(entry)

    function rememberPosition() {
      positions.current.set(key, window.scrollY)
    }

    rememberPosition()
    window.addEventListener('scroll', rememberPosition, { passive: true })
    return () => window.removeEventListener('scroll', rememberPosition)
  }, [hash, key, navigationType, pathname])
}
