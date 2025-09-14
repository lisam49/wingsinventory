import React from 'react'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <div>
  

      
      <div style={{ marginTop: 20 }}>
        <h4>Recent Activity</h4>
        <ul style={{ color: 'var(--muted)' }}>
          <li>New customer <strong>Lisebo Mokhutsoane</strong> registered.</li>
          <li>Order #1043 processed and marked as paid.</li>
          <li>Product <strong>Papa Le Moroho</strong> stock adjusted (-2).</li>
          <li>Revenue update: M1,200 added today.</li>
        </ul>
      </div>


      <div style={{ marginTop: 20 }}>
        <h4>Quick Reports</h4>
        <ul>
          <li><Link to="/reporting/low-stock">Low Stock Report</Link></li>
          <li><Link to="/shop">Sales Transactions</Link></li>
          <li><Link to="/customers">Customer Activity</Link></li>
        </ul>
      </div>

  
      <div style={{ marginTop: 20 }}>
        <p style={{ color: 'var(--muted)' }}>
          This dashboard provides a snapshot of key business metrics. Connect to your analytics back-end 
          to automatically populate data such as customer growth, daily revenue, and inventory performance.
        </p>
      </div>
          
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <div className="card" style={{ flex: '1 1 180px' }}>
          <h4>Orders</h4>
          <div className="badge">12 pending</div>
          <p style={{ color: 'var(--muted)', fontSize: 12 }}>New and unfulfilled orders awaiting processing.</p>
        </div>
        <div className="card" style={{ flex: '1 1 180px' }}>
          <h4>Customers</h4>
          <div className="badge">320</div>
          <p style={{ color: 'var(--muted)', fontSize: 12 }}>Active customers recorded in the system.</p>
        </div>
        <div className="card" style={{ flex: '1 1 180px' }}>
          <h4>Revenue</h4>
          <div className="badge">M4,560</div>
          <p style={{ color: 'var(--muted)', fontSize: 12 }}>Total sales revenue generated this month.</p>
        </div>
        <div className="card" style={{ flex: '1 1 180px' }}>
          <h4>Low Stock</h4>
          <div className="badge">5 products</div>
          <p style={{ color: 'var(--muted)', fontSize: 12 }}>Products running out of stock and need restocking.</p>
        </div>
      </div>
    </div>
  )
}
