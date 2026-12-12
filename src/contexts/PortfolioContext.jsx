import React, { createContext, useContext, useEffect, useState } from 'react'
import { copy } from '../content'

const PortfolioContext = createContext(null)
const languageKey = 'portfolio-language'

export function PortfolioProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem(languageKey) === 'pt' ? 'pt' : 'en')

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
  }, [language])

  function toggleLanguage() {
    const next = language === 'en' ? 'pt' : 'en'
    setLanguage(next)
    localStorage.setItem(languageKey, next)
  }

  return (
    <PortfolioContext.Provider value={{ language, t: copy[language], toggleLanguage }}>
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  return useContext(PortfolioContext)
}
