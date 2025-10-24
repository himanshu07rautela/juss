import React from 'react'

export default function ChartPlaceholder({height=120}){
  return (
    <div style={{height, display:'flex',alignItems:'center',justifyContent:'center', color:'var(--muted)'}}> 
      <svg width="100%" height="100%" viewBox="0 0 200 60" preserveAspectRatio="none">
        <polyline fill="none" stroke="var(--accent)" strokeWidth="3" points="0,40 30,30 60,45 90,20 120,28 150,18 180,30 200,10" />
      </svg>
    </div>
  )
}
