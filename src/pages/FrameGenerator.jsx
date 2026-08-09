import React, { useState, useRef } from 'react'
import Uploader from '../components/Uploader'
import CanvasRenderer from '../components/CanvasRenderer'
import ShareActions from '../components/ShareActions'
import { RefreshCw } from 'lucide-react'

export default function FrameGenerator() {
  const [photo, setPhoto] = useState(null)
  const [style, setStyle] = useState('01')
  const [zoom, setZoom] = useState(1)
  const [panX, setPanX] = useState(0)
  const [panY, setPanY] = useState(0)
  const [rotate, setRotate] = useState(0)
  const canvasRef = useRef(null)

  const handleReset = () => {
    setPhoto(null)
    setStyle('01')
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
            📸 FEATURE 01 • X PROFILE FRAME
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', lineHeight: '1' }}>PROFILE FRAME GENERATOR</h2>
        </div>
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

          <div className="input-group">
            <div className="input-header">
              <label>🔠 FRAME STYLE</label>
            </div>
            <div className="style-selector">
              <button className={`style-btn ${style === '01' ? 'active' : ''}`} onClick={() => setStyle('01')}>01 - GOA SUNSET</button>
              <button className={`style-btn ${style === '02' ? 'active' : ''}`} onClick={() => setStyle('02')}>02 - GOA POSTCARD</button>
              <button className={`style-btn ${style === '03' ? 'active' : ''}`} onClick={() => setStyle('03')}>03 - GOA NIGHT</button>
              <button className={`style-btn ${style === '04' ? 'active' : ''}`} onClick={() => setStyle('04')}>04 - TROPICAL GOA</button>
            </div>
          </div>

          <div className="action-buttons">
             <ShareActions canvasRef={canvasRef} disabled={!photo} type="Frame" />
             <button className="btn-retro outline" onClick={handleReset}>
               <RefreshCw size={20} /> RESET
             </button>
          </div>
        </div>

        <div className="panel right-panel">
          <div className="preview-section">
            <div className="preview-header">
              <span>LIVE PREVIEW (1080 × 1080 PX)</span>
              <span>PHOTO: CENTERED</span>
            </div>
            <div className="canvas-container" style={{ aspectRatio: '1/1' }}>
              <CanvasRenderer 
                canvasRef={canvasRef}
                photo={photo}
                type="frame"
                style={style}
                zoom={zoom}
                panX={panX}
                panY={panY}
                rotate={rotate}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
