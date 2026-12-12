import React from 'react'
import { college } from '../content'
import { usePortfolio } from '../contexts/PortfolioContext'
import { Prompt } from '../components/Prompt'

export function AboutPage() {
  const { language, t } = usePortfolio()
  const collegeDetails = [
    college.hub,
    college.semester[language],
    `${t.courseDuration}: ${college.years}`,
  ]

  return (
    <div className="split-layout">
      <div>
        <Prompt command="cat about.md" />
        <h2 id="about-heading">{t.about}</h2>
        <p className="indented-copy">{t.bio}</p>
        <section className="mt-6" aria-labelledby="college-status-heading">
          <h3 id="college-status-heading" className="m-0 text-[clamp(1.8rem,3.8vw,3.45rem)] leading-[1.05]
            font-semibold tracking-[-.065em] text-balance">{college.university[language]}</h3>
          <ul className="mt-2 ml-1 text-[.875rem] text-muted [--branch-width:1.25rem] [--tree-line:#737a70]">
            {collegeDetails.map((detail) => (
              <li key={detail} className="tree-row min-h-8 py-1">
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <figure className="w-[min(100%,23rem)] justify-self-end border border-line-strong bg-panel p-[.55rem]
        compact:ml-5 compact:w-[calc(100%-1.25rem)] compact:max-w-70 compact:justify-self-start">
        <img className="aspect-[1/1.04] h-auto w-full object-cover object-[center_78%]"
          src="/images/joao-pedro.webp" width="900" height="1200" alt={t.portrait} />
      </figure>
    </div>
  )
}
