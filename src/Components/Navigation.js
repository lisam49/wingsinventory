import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'


export default function Navivation({ onNavigate, user, onLogin }) {
  const [q, setQ] = useState('')
  const nav = useNavigate()

  return (
    <nav className="nav-bar">
      <div className="brand" onClick={() => nav('/')}>
        <svg viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="6" fill="#6a6372ff" />
          <path d="M6 12h12" stroke="#fff" strokeWidth="1.5" />
        </svg>
        <div className="brand-text">
          <div>WingCafe</div>
          <small>Lisebo • Mokhutsoane</small>
        </div>
      </div>

      <div className="nav-center">
        <div className="search">
          <input
            placeholder="Search menu..."
            value={q}
            onChange={e => setQ(e.target.value)}
          />
          <button className="btn" onClick={() => nav('/search?q=' + encodeURIComponent(q))}>
            Search
          </button>
        </div>

        <div className="menu">
          <Link to="/">Home</Link>
          <Link to="/Shop">Shop</Link>
          <Link to="/Products">Products</Link>
          <Link to="/Dashboard">Dashboard</Link>
          <Link to="/Customers">Customers</Link>
          <Link to="/Myblog">Myblog</Link>
          <Link to="/Contact">Contact</Link>
          <Link to={"Reporting"}>Reporting</Link>
          
        </div>
      </div>

      <div className="nav-right">
        <button className="icon-btn" onClick={() => alert('Notification demo')}>
          
        </button>

        {user ? (
          <div className="user-info">
            <span className="badge">Hello, {user.name}</span>
            <button className="btn" onClick={() => onLogin(null)}>Logout</button>
          </div>
        ) : (
          <button className="btn" onClick={() => onLogin({ name: 'Lisebo' })}>
            Login
          </button>
        )}
      </div>
    </nav>
  )
}
