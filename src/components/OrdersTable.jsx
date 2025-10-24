import React from 'react'

const rows = new Array(8).fill(0).map((_,i)=>({
  id:'#CM'+(9800+i),
  user: ['Natali Craig','Kate Morrison','Drew Cano','Orlando Diggs'][i%4],
  project: ['Landing Page','CRM Admin pages','Client Project','Admin Dashboard'][i%4],
  date: ['Just now','A minute ago','1 hour ago','Yesterday'][i%4],
  status: ['In Progress','Complete','Pending','Approved'][i%4]
}))

export default function OrdersTable(){
  return (
  <div className="card panel-dark full-width">
      <h3>Order List</h3>
      <div className="table-wrap">
        <table className="table" role="table" aria-label="Orders">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>User</th>
            <th>Project</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r=> (
            <tr key={r.id} tabIndex={0} style={{cursor:'pointer'}} onKeyDown={(e)=>{ if(e.key==='Enter') alert('Open '+r.id)}}>
              <td style={{padding:'14px 8px'}}>{r.id}</td>
              <td style={{padding:'14px 8px'}}>{r.user}</td>
              <td style={{padding:'14px 8px'}}>{r.project}</td>
              <td style={{padding:'14px 8px'}}>{r.date}</td>
              <td style={{padding:'14px 8px'}}><span className={r.status==='Approved'?'chip ok': r.status==='Complete'?'chip ok': r.status==='Pending'?'chip warn':'chip'}>{r.status}</span></td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
    </div>
  )
}
