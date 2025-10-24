import React from 'react'
import OrdersTable from '../components/OrdersTable'

export default function DefaultPage(){
  return (
    <section>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:18}}>
        <h2>Default</h2>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr',gap:18}}>
        <OrdersTable />
      </div>
    </section>
  )
}
