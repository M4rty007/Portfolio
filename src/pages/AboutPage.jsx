import React from 'react'
import { usePortfolio } from '../contexts/PortfolioContext'
import { Prompt } from '../components/Prompt'

export function AboutPage() {
  const { t } = usePortfolio()

  return (
    <div className="split-layout">
      <div>
        <Prompt command="cat about.md" />
        <h2 id="about-heading">{t.about}</h2>
        <p className="indented-copy">{t.bio}</p>
      </div>
      <figure className="w-[min(100%,23rem)] justify-self-end border border-line-strong bg-panel p-[.55rem]
        compact:ml-5 compact:w-[calc(100%-1.25rem)] compact:max-w-70 compact:justify-self-start">
        <img className="aspect-[1/1.04] h-auto w-full object-cover object-[center_78%]"
          src="/images/joao-pedro.webp" width="900" height="1200" alt={t.portrait} />
      </figure>
    </div>
  )
}
