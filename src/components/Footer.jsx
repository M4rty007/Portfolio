import React from 'react'
import { usePortfolio } from '../contexts/PortfolioContext'

export function Footer() {
  const { t } = usePortfolio()

  return <footer className="sr-only">João Pedro · {t.portfolio}</footer>
}
