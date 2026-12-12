import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { PortfolioLayout } from './components/PortfolioLayout'
import { pages } from './content'
import { PortfolioProvider } from './contexts/PortfolioContext'
import { NotFoundPage } from './pages/NotFoundPage'
import { PortfolioPage } from './pages/PortfolioPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import './styles.css'

function App() {
  return (
    <BrowserRouter>
      <PortfolioProvider>
        <Routes>
          <Route element={<PortfolioLayout />}>
            {pages.map(({ id, path }) => (
              <Route key={id} path={path} caseSensitive element={<PortfolioPage entryId={id} />} />
            ))}
            <Route path="/projects/:slug" caseSensitive element={<ProjectDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </PortfolioProvider>
    </BrowserRouter>
  )
}

// A refresh starts the scrolling portfolio over. Direct links still open their targets.
const navigation = window.performance.getEntriesByType('navigation')[0]
const path = window.location.pathname.replace(/\/+$/, '') || '/'
if (navigation?.type === 'reload' && pages.some((page) => page.path === path)) {
  if (path !== '/' || window.location.hash) {
    window.history.replaceState(window.history.state, '', `/${window.location.search}`)
  }
}

createRoot(document.getElementById('root')).render(<App />)
