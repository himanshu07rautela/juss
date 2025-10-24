import React, { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Dashboard from './pages/Dashboard'
import DefaultPage from './pages/DefaultPage'

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const [page, setPage] = React.useState('Default')

  return (
    <div className="app-root">
      <Sidebar current={page} onSelect={setPage} />
      <div className="main-area">
        <Topbar theme={theme} setTheme={setTheme} page={page} setPage={setPage} />
        <main className="content">
          {page==='Default' ? <DefaultPage /> : <Dashboard />}
        </main>
      </div>
    </div>
  )
}
