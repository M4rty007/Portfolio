import React from 'react'
import { usePortfolio } from '../contexts/PortfolioContext'
import { Link } from 'react-router-dom'
import { Navigation } from '../components/Navigation'

export function NotFoundPage() {
  const { t } = usePortfolio()

  return (
    <>
      <Navigation />
      <main className="screen" id="content" tabIndex={-1}>
        <section>
          <h1>{t.pageMissing}</h1>
          <Link className="back-link" to="/#home">{t.backHome}</Link>
        </section>
      </main>
    </>
  )
}
