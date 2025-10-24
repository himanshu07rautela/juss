import React from 'react'

const items = ['Overview','eCommerce','Projects','Online Courses']

export default function Sidebar({current, onSelect}){
  return (
    <aside className="sidebar">
      <div style={{marginBottom:18}}>
        <strong>ByeWind</strong>
      </div>
      <nav>
        <ul className="nav-list">
          {items.map((it)=> (
            <li key={it} className={(current===it)? 'nav-item active' : 'nav-item'} onClick={()=>onSelect(it)}>{it}</li>
          ))}
        </ul>
      </nav>
      <div style={{marginTop:30, color:'var(--muted)'}}>Pages</div>
      <ul className="nav-list" style={{marginTop:8}}>
        <li className="nav-item">User Profile</li>
        <li className="nav-item">Projects</li>
        <li className="nav-item">Documents</li>
      </ul>
    </aside>
  )
}
