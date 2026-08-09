import React from 'react'
import { BrowserRouter, Routes, Route, NavLink, Link } from 'react-router-dom'
import Home from './pages/Home'
import FrameGenerator from './pages/FrameGenerator'
import IdCardGenerator from './pages/IdCardGenerator'

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <nav className="top-nav">
          <Link to="/" className="nav-brand">
            <div className="nav-logo">HH</div>
            <div className="nav-title">
              <h1>HACKER HOUSE GOA 2026</h1>
              <span>GOA, INDIA • 28 - 31 OCT</span>
            </div>
          </Link>
          <div className="nav-links">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>HOME</NavLink>
            <NavLink to="/frame" className={({ isActive }) => (isActive ? 'active' : '')}>FRAME GENERATOR</NavLink>
            <NavLink to="/id-card" className={({ isActive }) => (isActive ? 'active' : '')}>ID CARD</NavLink>
            <a href="https://hhgoa.com" target="_blank" rel="noreferrer" className="nav-external">
              HHGOA.COM ↗
            </a>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/frame" element={<FrameGenerator />} />
          <Route path="/id-card" element={<IdCardGenerator />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
