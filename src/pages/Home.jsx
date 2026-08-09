import React from 'react'
import { Link } from 'react-router-dom'
import { Camera, Badge } from 'lucide-react'

export default function Home() {
  return (
    <main>
      <div style={{ display: 'inline-block', margin: '0 auto 2rem', padding: '0.25rem 1rem', fontSize: '0.8rem', position: 'relative', left: '50%', transform: 'translateX(-50%)', fontFamily: 'Space Mono' }}>
        GOA, INDIA • 28 - 31 OCT 2026
      </div>

      <section className="home-hero">
        <div className="home-logo-container" style={{ width: '100%', maxWidth: '950px', aspectRatio: '950 / 350', overflow: 'hidden', margin: '0 auto 1.5rem', display: 'block', position: 'relative' }}>
          <img src="/logo.png" alt="Hacker House Goa Logo" style={{ width: '100%', position: 'absolute', top: '50%', left: '-2.1%', transform: 'translateY(-50%)' }} />
        </div>
        <h3>LESS NOISE. MORE SIGNAL.</h3>
        <p>
          500 Elite Builders. High-Speed Fiber. The Ocean at Your Doorstep. Select a tool below to generate your official profile frame or builder badge.
        </p>
      </section>

      <section className="home-options">
        <div className="option-card">
          <div className="option-header">
            <span>OPTION 01</span>
            <Camera size={20} />
          </div>
          <h3 className="font-elegant">FRAME GENERATOR</h3>
          <p>
            Create your Hacker House Goa profile picture frame. Wraps your uploaded photo in iconic official branding while keeping your photo strictly centered.
          </p>
          <Link to="/frame" className="btn-retro primary" style={{ textDecoration: 'none' }}>
            CREATE FRAME →
          </Link>
        </div>

        <div className="option-card">
          <div className="option-header">
            <span>OPTION 02</span>
            <Badge size={20} />
          </div>
          <h3 className="font-elegant">ID CARD GENERATOR</h3>
          <p>
            Create your Hacker House Goa builder ID card with your name, stack, and a fun generated builder title. Designed for social media posting.
          </p>
          <Link to="/id-card" className="btn-retro primary" style={{ textDecoration: 'none' }}>
            CREATE ID CARD →
          </Link>
        </div>
      </section>
    </main>
  )
}
