import React, { useEffect } from 'react'
import { Link, Outlet, useLocation, useMatch } from 'react-router-dom'
import { pages, projects } from '../content'
import { usePortfolio } from '../contexts/PortfolioContext'
import { useRouteScroll } from '../hooks/useRouteScroll'
import { Footer } from './Footer'
import { Header } from './Header'
import { MatrixRain } from './MatrixRain'

export function PortfolioLayout() {
  const { t } = usePortfolio()
  const { pathname, search } = useLocation()
  const projectRoute = useMatch({ path: '/projects/:slug', caseSensitive: true })
  const project = projects.find(({ slug }) => slug === projectRoute?.params.slug)
  const isPortfolio = pages.some(({ path }) => path === (pathname.replace(/\/+$/, '') || '/'))
  const title = isPortfolio ? `João Pedro · ${t.portfolio}` : `${project?.name ?? t.pageMissing} · João Pedro`
  useRouteScroll()

  useEffect(() => {
    document.title = title
  }, [title])

  return (
    <>
      <Link className="not-focus:sr-only focus:fixed focus:top-4 focus:left-4 focus:z-5 focus:bg-accent
        focus:px-4 focus:py-[.8rem] focus:text-surface" to={{ search, hash: '#content' }}>{t.skip}</Link>
      <div className="terminal-window">
        <MatrixRain />
        <Header />
        <Outlet />
        <Footer />
      </div>
    </>
  )
}
