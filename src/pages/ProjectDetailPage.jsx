import React from 'react'
import { usePortfolio } from '../contexts/PortfolioContext'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../content'
import { Icon } from '../components/Icon'
import { Prompt } from '../components/Prompt'
import { Navigation } from '../components/Navigation'
import { NotFoundPage } from './NotFoundPage'

export function ProjectDetailPage() {
  const { language, t } = usePortfolio()
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) return <NotFoundPage />

  return (
    <>
      <Navigation activeId="projects" />
      <main className="screen" id="content" tabIndex={-1}>
        <ProjectArticle project={project} language={language} t={t} />
      </main>
    </>
  )
}

function ProjectArticle({ project, language, t }) {
  return (
    <article className="split-layout">
      <div>
        <Link className="back-link mt-0" to="/#projects"><Icon name="previous" size={16} />{t.backProjects}</Link>
        <Prompt command={`cat ${project.slug}.md`} directory="~/projects" />
        <h1>{project.name}</h1>
        <p className="project-type mt-4"><Icon name="folder" size={16} />{project.type[language]}</p>
        <p className="indented-copy">{project.description[language]}</p>
      </div>
      <div className="project-images">
        {project.screenshots.map(({ src, caption, width, height }) => (
          <figure className="min-w-0 max-w-48 flex-[1_1_0]" key={src}>
            <img className="h-auto w-full border border-line-strong"
              src={src} alt={`${project.name} · ${caption[language]}`} width={width} height={height} />
            <figcaption className="mt-[.55rem] text-[.8125rem] leading-normal text-muted">{caption[language]}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  )
}
