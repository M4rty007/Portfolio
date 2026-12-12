import React from 'react'
import { usePortfolio } from '../contexts/PortfolioContext'
import { pages, projects } from '../content'
import { SectionHeading } from '../components/SectionHeading'
import { Icon } from '../components/Icon'
import { Card } from '../components/Card'

export function ProjectsPage() {
  const { language, t } = usePortfolio()

  return (
    <div>
      <SectionHeading id="projects-heading">{pages[3].label[language]}</SectionHeading>
      <ul className="grid gap-4">
        {projects.map((project) => (
          <li key={project.slug}>
            <Card className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[clamp(1rem,4vw,3rem)] mobile:grid-cols-1"
              to={`/projects/${project.slug}`}>
              <div>
                <p className="project-type"><Icon name="folder" size={16} />{project.type[language]}</p>
                <h3 className="mt-[.85rem] mb-[.45rem] text-[clamp(1.8rem,3.5vw,2.75rem)]
                  leading-[1.15] font-semibold tracking-[-.06em]">{project.name}</h3>
                <p className="body-copy">{project.summary[language]}</p>
                <span className="mt-[1.1rem] inline-block text-[.875rem] text-accent underline underline-offset-[.3em]">
                  {t.openProject}
                </span>
              </div>
              <div className="project-images mobile:hidden" aria-hidden="true">
                {project.screenshots.map(({ src, width, height }) => (
                  <img className="h-auto w-[clamp(2.7rem,7vw,5.75rem)] border border-line-strong"
                    key={src} src={src} alt="" width={width} height={height} />
                ))}
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  )
}
