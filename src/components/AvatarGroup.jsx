import React from 'react'

const PEOPLE = []

export default function AvatarGroup({count=3}){
  const visible = PEOPLE.slice(0,count)
  const extra = PEOPLE.length - count
  return (
    <div style={{display:'flex',alignItems:'center',gap:8}}>
      {visible.map((p,idx)=> (
        <div key={p.name} style={{width:44,height:44,borderRadius:999,background:p.color,display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:700,boxShadow:'0 6px 14px rgba(0,0,0,0.08)',border:'3px solid var(--panel)', transform:`translateX(-${idx*10}px)`}}>
          {p.initials}
        </div>
      ))}
      {extra>0 && (
        <div style={{width:44,height:44,borderRadius:999,background:'#111827',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:700,boxShadow:'0 6px 14px rgba(0,0,0,0.12)',border:'3px solid var(--panel)', transform:`translateX(-${visible.length*10}px)`}}>+{extra}</div>
      )}
    </div>
  )
}
