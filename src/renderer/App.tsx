import React, { useState } from 'react'
import './styles/global.css'
import TopBar from './components/TopBar'
import Sidebar, { PageName } from './components/SideBar'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import GitActivity from './pages/GitActivity'
import TimeTracker from './pages/TimeTracker'
import Tasks from './pages/Tasks'
import Documents from './pages/Documents'

const App: React.FC = () => {
  const [page, setPage] = useState<PageName>('dashboard')

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard onNavigate={(p) => setPage(p as PageName)} />
      case 'projects':  return <Projects />
      case 'git':       return <GitActivity />
      case 'timer':     return <TimeTracker />
      case 'tasks':     return <Tasks />
      case 'docs':      return <Documents />
      default:          return <Dashboard onNavigate={(p) => setPage(p as PageName)} />
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: 'var(--bg)', overflow: 'hidden' }}>
      <TopBar onNewProject={() => setPage('projects')} />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar active={page} onChange={setPage} />
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', background: 'var(--bg)' }}>
          {renderPage()}
        </div>
      </div>
    </div>
  )
}

export default App
