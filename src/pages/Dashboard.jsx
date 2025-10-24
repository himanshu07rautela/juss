import React from 'react'
import KpiCard from '../components/KpiCard'
import ChartPlaceholder from '../components/ChartPlaceholder'
import BarGraph from '../components/BarGraph'
import DonutChart from '../components/DonutChart'
import AvatarGroup from '../components/AvatarGroup'
import OrdersTable from '../components/OrdersTable'

export default function Dashboard(){
  return (
    <section>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:18}}>
        <h2>eCommerce</h2>
        <AvatarGroup count={3} />
      </div>

      {/* Modern grid layout */}
      <div className="dashboard-grid">
        {/* KPI cards 2x2 grid left, BarGraph right */}
        <div className="kpi-bar-row-2x2">
          <div className="kpi-cards-2x2">
            <div className="card kpi-card"><KpiCard label="Customers" value="3,781" /></div>
            <div className="card kpi-card"><KpiCard label="Orders" value="1,219" /></div>
            <div className="card kpi-card"><KpiCard label="Revenue" value="$695" /></div>
            <div className="card kpi-card"><KpiCard label="Growth" value="30.1%" /></div>
          </div>
          <div className="bargraph-right">
            <div className="card bargraph-card-large"><BarGraph height={220} /></div>
          </div>
        </div>

        {/* Revenue chart and location side-by-side */}
        <div className="row">
          <div className="card revenue-card">
            <h3>Revenue</h3>
            <ChartPlaceholder height={160} />
          </div>
          <div className="card location-card">
            <h3>Revenue by Location</h3>
            <div style={{color:'var(--muted)'}}>New York — 72K</div>
            <div style={{color:'var(--muted)'}}>San Francisco — 39K</div>
          </div>
        </div>

        {/* Products and donut chart side-by-side */}
        <div className="row">
          <div className="card products-card">
            <h3>Top Selling Products</h3>
            <table className="table">
              <thead><tr><th>Name</th><th>Price</th><th>Qty</th><th>Amount</th></tr></thead>
              <tbody>
                <tr><td>ASOS Ridley High Waist</td><td>$79.49</td><td>82</td><td>$6,518.18</td></tr>
                <tr><td>Marco Lightweight Shirt</td><td>$128.50</td><td>37</td><td>$4,754.50</td></tr>
              </tbody>
            </table>
          </div>
          <div className="card donut-card">
            <DonutChart />
          </div>
        </div>

        {/* Order List full width below */}
        <div className="card orderlist-card">
          <OrdersTable />
        </div>
      </div>
    </section>
  )
}
