import React, { useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { pages } from '../content'
import { Navigation } from '../components/Navigation'
import { useSectionTracker } from '../hooks/useSectionTracker'
import { AboutPage } from './AboutPage'
import { ContactsPage } from './ContactsPage'
import { HomePage } from './HomePage'
import { ProjectsPage } from './ProjectsPage'
import { TechnologiesPage } from './TechnologiesPage'

const sectionViews = {
  home: HomePage,
  about: AboutPage,
  technologies: TechnologiesPage,
  projects: ProjectsPage,
  contacts: ContactsPage,
}

export function PortfolioPage({ entryId }) {
  const main = useRef(null)
  const { hash } = useLocation()
  const linkedSection = pages.find(({ id }) => hash === `#${id}`)
  const activeId = useSectionTracker(main, linkedSection?.id ?? entryId)

  return (
    <>
      <Navigation activeId={activeId} />
      <main className="focus:outline-none" id="content" tabIndex={-1} ref={main}>
        {pages.map(({ id }) => {
          const View = sectionViews[id]

          return (
            <section key={id} id={id} className="screen" tabIndex={-1} aria-labelledby={`${id}-heading`}>
              <View />
            </section>
          )
        })}
      </main>
    </>
  )
}
