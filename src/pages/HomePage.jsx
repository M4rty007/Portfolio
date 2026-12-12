import React from 'react'
import { usePortfolio } from '../contexts/PortfolioContext'
import { contacts, pages } from '../content'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { Prompt } from '../components/Prompt'

export function HomePage() {
  const { language, t } = usePortfolio()

  return (
    <div className="pb-9 compact:pb-5">
      <Prompt command="./whoami.sh" />
      <h1 id="home-heading" className="text-[clamp(3.15rem,8.2vw,8.5rem)] tracking-[-.072em] whitespace-nowrap
        mobile:text-[clamp(2.5rem,10.5vw,5.3rem)]">João Pedro</h1>
      <ul className="mt-3 ml-[.65rem] [--branch-width:2.2rem] [--tree-line:#737a70]
        mobile:ml-[.2rem] mobile:[--branch-width:1.3rem]">
        <li className="tree-row">
          <p className="text-[clamp(1rem,2.1vw,1.65rem)] text-[#c2c2b9] italic">{t.role}</p>
        </li>
        <li className="tree-row">
          <div className="flex flex-wrap gap-[.65rem] narrow:gap-[.35rem]">
            <Button className="narrow:px-[.45rem]" href={contacts[0].href}>
              <Icon name="github" size={17} />GitHub
            </Button>
            <Button className="border-[#626f61] bg-[#252b25] text-accent narrow:px-[.45rem]" to="/#about">
              {pages[1].label[language]}
            </Button>
          </div>
        </li>
      </ul>
    </div>
  )
}
