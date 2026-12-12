import React from 'react'
import { Link } from 'react-router-dom'
import { pages } from '../content'
import { usePortfolio } from '../contexts/PortfolioContext'
import { Icon } from './Icon'

export function Header() {
  const { language, t, toggleLanguage } = usePortfolio()

  return (
    <header className="titlebar">
      <Link className="inline-flex min-h-[2.35rem] items-center gap-[.65rem] text-[.875rem] text-muted
        hover:text-accent [&>svg]:text-accent" to="/#home" aria-label={pages[0].label[language]}>
        <Icon name="terminal" size={19} />
        <span>~/portfolio</span>
      </Link>
      <button className="inline-flex min-h-[2.35rem] cursor-pointer items-center gap-[.65rem] border-0 bg-transparent
        px-[.45rem] py-[.35rem] text-[.875rem] text-muted hover:text-accent" type="button"
        aria-label={t.language} title={t.language} onClick={toggleLanguage}>
        <Icon name="globe" size={17} />
        <span>{language.toUpperCase()}</span>
      </button>
    </header>
  )
}
