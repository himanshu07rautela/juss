import React from 'react'

// Draw arcs on normalized 0..100 coordinate SVG
function polarToCartesian(cx, cy, r, angleDeg) {
  const angleRad = (angleDeg - 90) * Math.PI / 180.0
  return {
    x: cx + (r * Math.cos(angleRad)),
    y: cy + (r * Math.sin(angleRad))
  }
}

function describeArc(cx, cy, r, startAngle, endAngle){
  const start = polarToCartesian(cx, cy, r, endAngle)
  const end = polarToCartesian(cx, cy, r, startAngle)
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1'
  const d = [
    'M', start.x, start.y,
    'A', r, r, 0, largeArcFlag, 0, end.x, end.y
  ].join(' ')
  return d
}

export default function DonutChart({data=[{label:'Direct',value:38.6,color:'#60a5fa'},{label:'Affiliate',value:25,color:'#34d399'},{label:'Sponsored',value:20,color:'#f97316'},{label:'Email',value:16.4,color:'#a78bfa'}], centerText='38.6%'}){
  const total = data.reduce((s,d)=>s+d.value,0)
  let angleStart = 0
  // normalized SVG dimensions
  const viewSize = 100
  const outerR = 40
  const strokeW = 8
  const innerR = outerR - strokeW - 4

  return (
    <div className="donut-chart" style={{'--donut-size':'clamp(88px, 18vw, 160px)'}}>
      <svg className="donut-svg" viewBox={`0 0 ${viewSize} ${viewSize}`} preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.12"/>
          </filter>
        </defs>
        <g transform={`translate(${viewSize/2}, ${viewSize/2})`}>
          <circle r={outerR} fill="rgba(255,255,255,0.02)" />
          {data.map((d,i)=>{
            const angle = (d.value/total) * 360
            const start = angleStart
            const end = angleStart + angle
            const path = describeArc(0,0,outerR,start,end)
            angleStart += angle
            return (
              <path key={i} d={path} fill="none" stroke={d.color} strokeWidth={strokeW} strokeLinecap="round" style={{filter:'url(#soft)'}} />
            )
          })}
          <circle r={innerR} fill="var(--panel)" />
          <text x="0" y="3" textAnchor="middle" className="donut-center-text">{centerText}</text>
        </g>
      </svg>
      <div className="donut-legend">
        {data.map((d,i)=> (
          <div className="legend-item" key={i}><span className="legend-dot" style={{background:d.color}}></span>{d.label}</div>
        ))}
      </div>
    </div>
  )
}
