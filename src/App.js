
import './App.css';
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import API from './Components/API.js';
import VRP from './Components/VRP.jsx';
import Navigation from './Components/Navigation.js';
import Footer from './Components/Footer.js';
import Buy from './Components/Buy.js';
import Dashboard from './Components/Dashboard.js';
import Contact from './Components/Contact.js';
import Myblog from './Components/Myblog.js';
import Search from './Components/Search.js';
import Products from './Components/Products.js';
import Customers from './Components/Customers.js'; 
import Reporting from './Components/Reporting.js';


function HomePage() {
  const navigate = useNavigate(); // Initialize navigate

  return (
    <div className="header-hero">
      <h2 className="hero-title">
        Welcome to <span className="highlight">WingCafe Inventory Portal</span>
        <br />
        Manage product listings, monitor stock levels,
         <br />
        and gain actionable insights into your business.
        <br /><br />
         Use the menu above to navigate each section efficiently.
      </h2>


      <div className="hero-buttons">
        <button className="btn" onClick={() => navigate('/shop')}>Browse Store</button>
        <button className="btn" onClick={() => navigate('/products')}>Product Control</button>
        <button className="btn" onClick={() => navigate('/dashboard')}>View Dashboard</button>
      </div>
      <div className="hero-search">
        <Search onSearch={q => navigate('/search:' + q)} />
      </div>
    </div>
  );
}



export default function App(){
  const [,setPage] = useState('home')
  const [user,setUser] = useState(null)
  const [bgIdx,setBgIdx] = useState(0)

  useEffect(()=>{ const t = setInterval(()=> setBgIdx(i => (i+1)%4), 8000); return ()=> clearInterval(t) },[])

  const bgStyles = [
    'linear-gradient(120deg,#071025 0%, #386685ff 100%)',
  ]

  return (
    <div style={{minHeight:'100vh',background:bgStyles[bgIdx],transition:'background 1s'}}>
      <div className="container">
        <Router>
          <Navigation onNavigate={setPage} user={user} onLogin={setUser} />
          <Routes>
            <Route path="/" element={<HomePage setPage={setPage} setUser={setUser} user={user} />} />
            <Route path="/shop" element={<Buy />} />
            <Route path="/products" element={<Products />} />
            <Route path="/myblog" element={<Myblog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/api" element={<API />} />
            <Route path="/vrp" element={<VRP />} />
            <Route path="/reporting" element={<Reporting />} />
            <Route path="/customers" element={<Customers />} />
          </Routes>
          <Footer />
        </Router>
      </div>
    </div>
  )
}
