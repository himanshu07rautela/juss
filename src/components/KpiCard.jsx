import React from 'react'

export default function KpiCard({label, value, small}){
  return (
    <div className="card" style={{display:'flex',flexDirection:'column',gap:6}}>
      <div className="kpi">{value}</div>
      <div className="kpi-label">{label}</div>
    </div>
  )
}
