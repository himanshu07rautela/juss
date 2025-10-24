import React from 'react'

const defaultData = [
  {label:'Jan', value:18},
  {label:'Feb', value:32},
  {label:'Mar', value:24},
  {label:'Apr', value:28},
  {label:'May', value:36},
  {label:'Jun', value:30}
]

export default function BarGraph({data=defaultData, height=140, barColor='#7c3aed'}){
  const max = Math.max(...data.map(d=>d.value))
  // Animate bars on mount
  const [animated, setAnimated] = React.useState(false)
  React.useEffect(()=>{ setTimeout(()=>setAnimated(true), 100) },[])
  return (
    <div className="bar-graph" style={{height}}>
      <svg width="100%" height={height} viewBox={`0 0 ${data.length*36} ${height}`} style={{overflow:'visible'}}>
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        {data.map((d,i)=>(
          <g key={d.label}>
            <rect
              x={i*36+10}
              y={height-(animated?(d.value/max)*(height-28):0)-12}
              width={20}
              rx={10}
              height={animated?(d.value/max)*(height-28):0}
              fill="url(#barGrad)"
              style={{filter:'drop-shadow(0 4px 16px rgba(124,58,237,0.18))', transition:'height 0.7s cubic-bezier(.5,1.6,.5,1), y 0.7s cubic-bezier(.5,1.6,.5,1)'}}
            />
            <text x={i*36+20} y={height-4} textAnchor="middle" fontSize={14} fill="#b4b8c7" style={{fontFamily:'Inter, sans-serif',fontWeight:500}}>{d.label}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}