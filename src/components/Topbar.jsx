import React from 'react'

export default function Topbar({theme,setTheme, page, setPage}){
  return (
    <header className="topbar">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <div className="segmented" role="tablist" aria-label="Page selector">
          <button className={page==='Default' ? 'seg-btn active' : 'seg-btn'} onClick={()=>setPage('Default')} aria-pressed={page==='Default'}>Default</button>
          <button className={page==='Dashboard' ? 'seg-btn active' : 'seg-btn'} onClick={()=>setPage('Dashboard')} aria-pressed={page==='Dashboard'}>Dashboard</button>
        </div>
        <select className="segmented-select" value={page} onChange={(e)=>setPage(e.target.value)} aria-label="Select page">
          <option value="Default">Default</option>
          <option value="Dashboard">Dashboard</option>
        </select>
      </div>
      <div className="toggle">
        <button className="btn" aria-label="Search">🔍</button>
        <button className="btn" aria-pressed={theme==='dark'} aria-label="Toggle theme" onClick={()=>setTheme(theme==='light'?'dark':'light')}> {theme==='light' ? '🌙' : '☀️'} </button>
      </div>
    </header>
  )
}
