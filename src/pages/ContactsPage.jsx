import React from 'react'
import { usePortfolio } from '../contexts/PortfolioContext'
import { contacts, pages } from '../content'
import { Icon } from '../components/Icon'
import { Prompt } from '../components/Prompt'

export function ContactsPage() {
  const { language, t } = usePortfolio()

  return (
    <div>
      <Prompt command="cat contacts.txt" />
      <h2 id="contacts-heading">{pages[4].label[language]}</h2>
      <p className="body-copy mt-[1.1rem] mb-[1.7rem]">{t.contact}</p>
      <ul className="max-w-160 border-t border-line">
        {contacts.map(({ label, detail, href, icon }) => (
          <li key={label}>
            <a className="grid grid-cols-[auto_minmax(5.7rem,.4fr)_minmax(0,1fr)_auto] items-center gap-[.8rem]
              border-b border-line px-[.3rem] py-4 hover:border-line-strong hover:text-accent
              compact:grid-cols-[auto_minmax(0,1fr)_auto] compact:gap-x-[.65rem] compact:gap-y-1
              [&>svg:last-child]:text-muted compact:[&>svg:last-child]:col-start-3 compact:[&>svg:last-child]:row-[1/3]"
              href={href}>
              <Icon name={icon} />
              <span>{label}</span>
              <span className="text-[.875rem] text-muted [overflow-wrap:anywhere] compact:col-start-2 compact:row-start-2">{detail}</span>
              <Icon name="external" size={16} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
