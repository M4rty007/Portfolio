import React from 'react'
import { Link } from 'react-router-dom'
import { pages } from '../content'
import { usePortfolio } from '../contexts/PortfolioContext'

export function Navigation({ activeId }) {
  const { language, t } = usePortfolio()
  const activePage = pages.find(({ id }) => id === activeId)

  return (
    <nav className="nav-rail" aria-label={t.navigation}>
      <ul className="grid gap-[.15rem] mobile:flex">
        {pages.map(({ id, path, label }) => (
          <li key={id}>
            <Link className="nav-link" to={path} aria-current={id === activeId ? 'location' : undefined}>
              <span>{label[language]}</span>
            </Link>
          </li>
        ))}
      </ul>
      <span className="hidden min-h-4 text-[.8125rem] leading-4 text-accent mobile:block" aria-hidden="true">
        {activePage?.label[language]}
      </span>
    </nav>
  )
}
