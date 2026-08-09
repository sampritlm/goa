import React, { useState, useRef } from 'react'
import Uploader from '../components/Uploader'
import CanvasRenderer from '../components/CanvasRenderer'
import ShareActions from '../components/ShareActions'
import Lanyard from '../components/Lanyard'
import { use3dTilt } from '../hooks/use3dTilt'
import { RefreshCw, Rotate3D } from 'lucide-react'

export default function IdCardGenerator() {
  const [photo, setPhoto] = useState(null)
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [team, setTeam] = useState('')
  const [isCustomRole, setIsCustomRole] = useState(false)
  const [isFlipped, setIsFlipped] = useState(false)
  
  const [zoom, setZoom] = useState(1)
  const [panX, setPanX] = useState(0)
  const [panY, setPanY] = useState(0)
  const [rotate, setRotate] = useState(0)
  
  const canvasRef = useRef(null)
  const cardWrapperRef = useRef(null)
  
  // Apply 3D tilt to the wrapper when not flipped
  use3dTilt(cardWrapperRef, !isFlipped)

  const handleReset = () => {
    setPhoto(null)
    setName('')
    setRole('')
    setTeam('')
    setIsCustomRole(false)
    setIsFlipped(false)
    setZoom(1)
    setPanX(0)
    setPanY(0)
    setRotate(0)
  }

  return (
    <main>
      <div className="generator-header">
        <div>
          <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>
            🪪 FEATURE 02 • SOCIAL BUILDER BADGE
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', lineHeight: '1' }}>BUILDER ID CARD GENERATOR</h2>
        </div>
        <button onClick={handleReset} style={{ background: 'none', border: 'none', color: 'var(--accent-yellow)', cursor: 'pointer', fontFamily: 'Space Mono', fontSize: '0.8rem', textDecoration: 'underline' }}>
          <RefreshCw size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.25rem' }} />
          RESET ALL
        </button>
      </div>

      <div className="generator-grid">
        <div className="panel left-panel">

          <div style={{ marginBottom: '2rem' }}>
            {!photo ? (
              <Uploader onUpload={setPhoto} />
            ) : (
              <div className="upload-area" onClick={() => setPhoto(null)}>
                <span style={{ fontFamily: 'Bebas Neue', fontSize: '1.5rem' }}>CHANGE PHOTO</span>
              </div>
            )}
          </div>

          {/* Photo Adjustments Sliders */}
          {photo && (
            <div className="input-group" style={{ borderBottom: '1px solid rgba(254, 225, 1, 0.15)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--accent-yellow)', marginBottom: '1rem', fontFamily: 'Space Mono' }}>
                📸 PHOTO ADJUSTMENTS
              </label>
              
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem', fontFamily: 'Space Mono' }}>
                  <span>ZOOM / SCALE</span>
                  <span>{Math.round(zoom * 100)}%</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="3" 
                  step="0.01" 
                  value={zoom} 
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-pink)' }}
                />
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem', fontFamily: 'Space Mono' }}>
                  <span>PAN X</span>
                  <span>{panX}px</span>
                </div>
                <input 
                  type="range" 
                  min="-300" 
                  max="300" 
                  step="1" 
                  value={panX} 
                  onChange={(e) => setPanX(parseInt(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-pink)' }}
                />
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem', fontFamily: 'Space Mono' }}>
                  <span>PAN Y</span>
                  <span>{panY}px</span>
                </div>
                <input 
                  type="range" 
                  min="-300" 
                  max="300" 
                  step="1" 
                  value={panY} 
                  onChange={(e) => setPanY(parseInt(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-pink)' }}
                />
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem', fontFamily: 'Space Mono' }}>
                  <span>ROTATE</span>
                  <span>{rotate}°</span>
                </div>
                <input 
                  type="range" 
                  min="-180" 
                  max="180" 
                  step="1" 
                  value={rotate} 
                  onChange={(e) => setRotate(parseInt(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-pink)' }}
                />
              </div>
            </div>
          )}

          <div style={{ marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '1rem', fontFamily: 'Bebas Neue', letterSpacing: '0.05em' }}>👤 BUILDER BADGE DETAILS</span>
            <hr style={{ border: 'none', borderTop: '1px solid rgba(255, 206, 0, 0.3)', marginTop: '0.5rem', marginBottom: '1.5rem' }} />
          </div>

          <div className="input-group">
            <div className="input-header">
              <label>YOUR NAME</label>
            </div>
            <input
              type="text"
              className="retro-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              maxLength={20}
            />
          </div>

          <div className="input-group">
            <div className="input-header">
              <label>STACK / ROLE</label>
              <button className="custom-input-toggle" onClick={() => setIsCustomRole(!isCustomRole)}>
                {isCustomRole ? 'Select Preset' : 'Custom Input'}
              </button>
            </div>
            {isCustomRole ? (
              <input
                type="text"
                className="retro-input"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Next.js, Solana"
                maxLength={30}
              />
            ) : (
              <select
                className="retro-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="">Select your stack / role</option>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Full Stack Dev">Full Stack Dev</option>
                <option value="Smart Contract Dev">Smart Contract Dev</option>
                <option value="UI/UX Designer">UI/UX Designer</option>
                <option value="Product Manager">Product Manager</option>
                <option value="Founder">Founder</option>
              </select>
            )}
          </div>

          <div className="input-group">
            <div className="input-header">
              <label>TEAM NAME</label>
            </div>
            <input
              type="text"
              className="retro-input"
              value={team}
              onChange={(e) => setTeam(e.target.value)}
              placeholder="Alpha Team"
              maxLength={25}
            />
          </div>

          <div className="action-buttons">
            <ShareActions canvasRef={canvasRef} disabled={!photo} type="ID Card" />
            <button className="btn-retro outline" onClick={() => setIsFlipped(!isFlipped)}>
              <Rotate3D size={20} /> FLIP CARD
            </button>
          </div>
        </div>

        <div className="panel right-panel">
          <div className="preview-section">
            <div className="preview-header">
              <span>LIVE PREVIEW (3D HOLOGRAPHIC)</span>
              <span>PHOTO: CENTERED</span>
            </div>

            <div className="card-3d-scene">
              <Lanyard />

              <div
                ref={cardWrapperRef}
                className={`card-3d-wrapper ${isFlipped ? 'is-flipped' : ''}`}
              >
                {/* Front Side: Canvas Renderer */}
                <div className="card-side card-front">
                  <div className="card-hologram-layer"></div>
                  <div className="card-punch-hole">
                    <div className="punch-cutout"></div>
                  </div>
                  
                  {/* The generated Canvas */}
                  <div className="canvas-wrapper">
                    <CanvasRenderer 
                      canvasRef={canvasRef}
                      photo={photo}
                      name={name}
                      role={role}
                      team={team}
                      type="id-card"
                      zoom={zoom}
                      panX={panX}
                      panY={panY}
                      rotate={rotate}
                    />
                  </div>
                </div>

                {/* Back Side: Event Details / QR Code */}
                <div className="card-side card-back">
                  <div className="card-hologram-layer"></div>
                  <div className="card-punch-hole">
                    <div className="punch-cutout"></div>
                  </div>
                  
                  <div className="back-content">
                    <h3 className="font-elegant">HACKER HOUSE GOA 2026</h3>
                    <p style={{fontFamily: 'Space Mono', color: 'var(--accent-pink)', marginTop: '1rem'}}>
                      28 - 31 OCT 2026<br/>
                      GOA, INDIA
                    </p>
                    
                    <div className="qr-code-mock">
                      <div className="qr-inner"></div>
                    </div>
                    
                    <p style={{fontSize: '0.7rem', opacity: 0.7, marginTop: 'auto', textAlign: 'center'}}>
                      This pass is strictly non-transferable.<br/>
                      Loss of pass will result in ejection from the venue.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  )
}
