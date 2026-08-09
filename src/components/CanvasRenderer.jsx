import React, { useEffect } from 'react'

const starPositions = [
  {x: 100, y: 100, size: 2, op: 0.8},
  {x: 180, y: 220, size: 4, op: 0.95, twinkle: true},
  {x: 290, y: 70, size: 1.5, op: 0.6},
  {x: 350, y: 150, size: 2.5, op: 0.7},
  {x: 420, y: 90, size: 2, op: 0.5},
  {x: 510, y: 200, size: 5, op: 0.9, twinkle: true},
  {x: 600, y: 120, size: 1.5, op: 0.6},
  {x: 700, y: 80, size: 2, op: 0.8},
  {x: 780, y: 220, size: 4, op: 0.95, twinkle: true},
  {x: 890, y: 140, size: 1.5, op: 0.5},
  {x: 980, y: 90, size: 2.5, op: 0.7},
  {x: 150, y: 280, size: 2, op: 0.6},
  {x: 920, y: 270, size: 4, op: 0.8, twinkle: true},
  {x: 80, y: 800, size: 2, op: 0.7},
  {x: 140, y: 920, size: 2.5, op: 0.8},
  {x: 220, y: 850, size: 1.5, op: 0.5},
  {x: 860, y: 820, size: 4.5, op: 0.9, twinkle: true},
  {x: 950, y: 900, size: 2, op: 0.6},
  {x: 1000, y: 780, size: 1.5, op: 0.4}
]

export default function CanvasRenderer({ 
  canvasRef, 
  photo, 
  name, 
  role, 
  team, 
  type, 
  style,
  zoom = 1,
  panX = 0,
  panY = 0,
  rotate = 0
}) {
  
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    
    const isFrame = type === 'frame'
    const cw = 1080
    const ch = isFrame ? 1080 : 1350
    canvas.width = cw
    canvas.height = ch

    // Colors
    const yellow = '#FEE101'
    const pink = '#FF4B82'
    const cream = '#FFFBE8'
    const darkGreen = '#02120A'

    // Photo Box coordinates
    const photoSize = 580
    const photoX = cw/2 - photoSize/2
    const photoY = isFrame ? 340 : 320

    // Helper functions (hoisted function declarations)
    function drawAccentLine(y) {
      ctx.save()
      ctx.shadowBlur = 0 // Reset shadows for lines
      ctx.strokeStyle = style === '02' ? 'rgba(7, 69, 38, 0.4)' : yellow
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(50, y)
      ctx.lineTo(cw - 50, y)
      ctx.stroke()
      
      // Middle pink dash
      ctx.strokeStyle = pink
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(cw/2 - 100, y)
      ctx.lineTo(cw/2 + 100, y)
      ctx.stroke()
      ctx.restore()
    }

    function drawPhotoFrame() {
      ctx.save()
      if (style === '03') {
        // GOA NIGHT: Cyber Glow Borders
        ctx.shadowColor = pink
        ctx.shadowBlur = 18
        ctx.strokeStyle = pink
        ctx.lineWidth = 6
        ctx.strokeRect(photoX, photoY, photoSize, photoSize)
        
        ctx.shadowColor = '#00F0FF'
        ctx.shadowBlur = 12
        ctx.strokeStyle = '#00F0FF'
        ctx.lineWidth = 2
        ctx.strokeRect(photoX - 10, photoY - 10, photoSize + 20, photoSize + 20)
      } else if (style === '02') {
        // GOA POSTCARD: Vintage Mounting Corners
        ctx.strokeStyle = darkGreen
        ctx.lineWidth = 8
        ctx.strokeRect(photoX, photoY, photoSize, photoSize)
        
        ctx.strokeStyle = '#8B5A2B' // Bronze/Brown
        ctx.lineWidth = 3
        ctx.strokeRect(photoX - 6, photoY - 6, photoSize + 12, photoSize + 12)
      } else {
        // SUNSET & TROPICAL: Golden yellow and neon pink double border
        ctx.strokeStyle = yellow
        ctx.lineWidth = 8
        ctx.strokeRect(photoX, photoY, photoSize, photoSize)
        
        ctx.strokeStyle = pink
        ctx.lineWidth = 2
        ctx.strokeRect(photoX - 10, photoY - 10, photoSize + 20, photoSize + 20)
      }
      ctx.restore()
    }

    function drawFrameStyleOverlay() {
      ctx.save()
      ctx.fillStyle = style === '02' ? darkGreen : yellow
      ctx.font = '700 22px "Space Mono", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      
      let styleText = '01 - GOA SUNSET'
      if (style === '02') styleText = '02 - GOA POSTCARD'
      if (style === '03') styleText = '03 - GOA NIGHT'
      if (style === '04') styleText = '04 - TROPICAL GOA'
      
      ctx.fillText(styleText, cw/2, ch - 80)
      ctx.restore()
    }

    function drawPostcardRealisticDetails() {
      ctx.save()

      // 1. Postage Stamp Box in top right
      const stampX = 860
      const stampY = 80
      const stampW = 110
      const stampH = 135

      // White stamp background with shadow
      ctx.fillStyle = '#FFFBE8'
      ctx.shadowColor = 'rgba(0, 0, 0, 0.15)'
      ctx.shadowBlur = 4
      ctx.fillRect(stampX, stampY, stampW, stampH)
      ctx.shadowColor = 'transparent'

      // Draw serrated/scalloped border (dots representing perforated edges)
      ctx.fillStyle = '#E8DFCA'
      for (let x = stampX + 5; x <= stampX + stampW - 5; x += 10) {
        ctx.beginPath()
        ctx.arc(x, stampY, 4, 0, Math.PI * 2)
        ctx.arc(x, stampY + stampH, 4, 0, Math.PI * 2)
        ctx.fill()
      }
      for (let y = stampY + 5; y <= stampY + stampH - 5; y += 10) {
        ctx.beginPath()
        ctx.arc(stampX, y, 4, 0, Math.PI * 2)
        ctx.arc(stampX + stampW, y, 4, 0, Math.PI * 2)
        ctx.fill()
      }

      // Draw mini palm tree illustration inside the stamp
      ctx.strokeStyle = '#0B6839'
      ctx.lineWidth = 3
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'
      
      // Palm trunk
      ctx.beginPath()
      ctx.moveTo(stampX + stampW/2, stampY + stampH - 25)
      ctx.quadraticCurveTo(stampX + stampW/2 - 10, stampY + stampH/2 + 10, stampX + stampW/2, stampY + stampH/2 - 10)
      ctx.stroke()
      
      // Palm leaves
      ctx.beginPath()
      const tx = stampX + stampW/2
      const ty = stampY + stampH/2 - 10
      ctx.moveTo(tx, ty)
      ctx.quadraticCurveTo(tx - 20, ty - 10, tx - 25, ty + 10)
      ctx.moveTo(tx, ty)
      ctx.quadraticCurveTo(tx + 20, ty - 10, tx + 25, ty + 10)
      ctx.moveTo(tx, ty)
      ctx.quadraticCurveTo(tx, ty - 25, tx - 10, ty - 30)
      ctx.moveTo(tx, ty)
      ctx.quadraticCurveTo(tx, ty - 25, tx + 10, ty - 30)
      ctx.stroke()

      // Stamp value label
      ctx.fillStyle = '#0B6839'
      ctx.font = '700 12px "Space Mono", monospace'
      ctx.fillText('₹5.00', stampX + 15, stampY + 25)

      // 2. Circular Postmark Stamp overlapping the postage stamp
      ctx.strokeStyle = 'rgba(7, 69, 38, 0.45)'
      ctx.lineWidth = 2.5
      
      const pmX = stampX + 20
      const pmY = stampY + stampH - 20
      
      // Outer ring
      ctx.beginPath()
      ctx.arc(pmX, pmY, 55, 0, Math.PI * 2)
      ctx.stroke()
      
      // Inner ring
      ctx.beginPath()
      ctx.arc(pmX, pmY, 48, 0, Math.PI * 2)
      ctx.stroke()

      // Stamp text
      ctx.fillStyle = 'rgba(7, 69, 38, 0.45)'
      ctx.font = '700 9px "Space Mono", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('ARRIVED GOA', pmX, pmY - 12)
      ctx.fillText('28 OCT 2026', pmX, pmY + 3)
      ctx.fillText('HHG-2026', pmX, pmY + 18)

      // Post lines
      ctx.beginPath()
      ctx.moveTo(pmX - 110, pmY - 15)
      ctx.bezierCurveTo(pmX - 90, pmY - 20, pmX - 80, pmY - 10, pmX - 60, pmY - 15)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(pmX - 115, pmY + 5)
      ctx.bezierCurveTo(pmX - 95, pmY, pmX - 85, pmY + 10, pmX - 65, pmY + 5)
      ctx.stroke()

      ctx.restore()
    }

    // Stars overlay for GOA NIGHT
    function drawStars() {
      ctx.save()
      starPositions.forEach((star) => {
        ctx.fillStyle = `rgba(255, 255, 255, ${star.op})`
        ctx.shadowColor = '#FFFFFF'
        
        if (star.twinkle) {
          ctx.shadowBlur = 6
          ctx.strokeStyle = `rgba(255, 255, 255, ${star.op})`
          ctx.lineWidth = 1.2
          ctx.beginPath()
          ctx.moveTo(star.x - star.size, star.y)
          ctx.lineTo(star.x + star.size, star.y)
          ctx.moveTo(star.x, star.y - star.size)
          ctx.lineTo(star.x, star.y + star.size)
          ctx.stroke()
        } else {
          ctx.shadowBlur = 2
          ctx.beginPath()
          ctx.arc(star.x, star.y, star.size / 2, 0, Math.PI * 2)
          ctx.fill()
        }
      })
      ctx.restore()
    }

    // Gold Smartcard Chip
    function drawSmartChip(x, y, w, h) {
      ctx.save()
      ctx.shadowColor = 'rgba(0, 0, 0, 0.3)'
      ctx.shadowBlur = 6
      ctx.shadowOffsetX = 1
      ctx.shadowOffsetY = 2

      ctx.fillStyle = '#E6B800'
      ctx.strokeStyle = '#B38F00'
      ctx.lineWidth = 2.5
      
      ctx.beginPath()
      if (ctx.roundRect) {
        ctx.roundRect(x, y, w, h, 8)
      } else {
        ctx.rect(x, y, w, h)
      }
      ctx.fill()
      ctx.stroke()

      ctx.shadowColor = 'transparent'
      ctx.strokeStyle = '#806600'
      ctx.lineWidth = 1.5

      ctx.beginPath()
      ctx.moveTo(x, y + h/2)
      ctx.lineTo(x + w, y + h/2)
      ctx.moveTo(x + w/3, y)
      ctx.lineTo(x + w/3, y + h)
      ctx.moveTo(x + 2*w/3, y)
      ctx.lineTo(x + 2*w/3, y + h)
      ctx.stroke()

      ctx.fillStyle = '#B38F00'
      ctx.beginPath()
      if (ctx.roundRect) {
        ctx.roundRect(x + w/3 + 4, y + h/4, w/3 - 8, h/2, 4)
      } else {
        ctx.rect(x + w/3 + 4, y + h/4, w/3 - 8, h/2)
      }
      ctx.fill()
      ctx.restore()
    }

    // Barcode
    function drawBarcode(x, y, w, h) {
      ctx.save()
      ctx.fillStyle = '#FFFFFF'
      ctx.shadowColor = 'rgba(0, 0, 0, 0.15)'
      ctx.shadowBlur = 8
      ctx.fillRect(x - 10, y - 8, w + 20, h + 24)

      ctx.fillStyle = '#000000'
      const pattern = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 1, 4, 2, 1]
      let currentX = x
      for (let i = 0; i < pattern.length; i++) {
        const barW = pattern[i] * 2
        ctx.fillRect(currentX, y, barW, h)
        currentX += barW + (i % 3 === 0 ? 3 : 1)
      }

      ctx.fillStyle = '#444444'
      ctx.font = '500 10px "Space Mono", monospace'
      ctx.textAlign = 'center'
      ctx.fillText('PASS-ID: HHG-2026-784D', x + w/2, y + h + 10)
      ctx.restore()
    }

    // Holographic Security Lines
    function drawHoloOverlay() {
      ctx.save()
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)'
      ctx.lineWidth = 1.5
      for (let i = -cw; i < cw; i += 25) {
        ctx.beginPath()
        ctx.moveTo(i, 0)
        ctx.lineTo(i + ch, ch)
        ctx.stroke()
      }
      ctx.restore()
    }

    function drawIdCardText() {
      // Name (Elegant Serif)
      ctx.fillStyle = style === '02' ? darkGreen : yellow
      ctx.font = '700 80px "Bodoni Moda", serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      const displayName = (name || '').trim() || 'JOHN DOE'
      ctx.fillText(displayName.toUpperCase(), cw/2, 1020)

      // Role (Monospace, pink)
      const displayRole = (role || '').trim() || 'YOUR STACK / ROLE'
      ctx.fillStyle = pink
      ctx.font = '700 22px "Space Mono", monospace'
      ctx.fillText(displayRole.toUpperCase(), cw/2, 1100)

      // Team
      const displayTeam = (team || '').trim() || 'ALPHA TEAM'
      ctx.fillStyle = style === '02' ? darkGreen : yellow
      ctx.font = '400 20px "Space Mono", monospace'
      ctx.fillText(`TEAM: ${displayTeam.toUpperCase()}`, cw/2, 1150)

      // Draw Barcode at the bottom center of the pass
      drawBarcode(cw/2 - 120, 1180, 240, 40)

      // Postcard partition lines for ID Card bottom section
      if (style === '02') {
        ctx.strokeStyle = 'rgba(7, 69, 38, 0.18)'
        ctx.lineWidth = 2
        
        // Vertical divider separating details from barcode area
        ctx.beginPath()
        ctx.moveTo(cw/2, 960)
        ctx.lineTo(cw/2, 1220)
        ctx.stroke()

        // 3 horizontal postlines on the right side
        ctx.beginPath()
        ctx.moveTo(cw/2 + 50, 1040)
        ctx.lineTo(cw - 80, 1040)
        ctx.moveTo(cw/2 + 50, 1090)
        ctx.lineTo(cw - 80, 1090)
        ctx.moveTo(cw/2 + 50, 1140)
        ctx.lineTo(cw - 80, 1140)
        ctx.stroke()
      }

      // Footer
      drawAccentLine(ch - 60)
      ctx.fillStyle = style === '02' ? darkGreen : yellow
      ctx.font = '400 16px "Space Mono", monospace'
      ctx.fillText('2:47 PM STUDIO', cw/2, ch - 30)
    }

    function drawCanvas(userImg = null) {
      // 1. BACKGROUND LAYOUT BY STYLE
      if (style === '04' && beachImg.complete && beachImg.naturalWidth !== 0) {
        // TROPICAL GOA: Beach Illustration background
        const scale = Math.max(cw / beachImg.width, ch / beachImg.height)
        const dw = beachImg.width * scale
        const dh = beachImg.height * scale
        const dx = (cw - dw) / 2
        const dy = (ch - dh) / 2
        ctx.drawImage(beachImg, dx, dy, dw, dh)
        
        ctx.fillStyle = 'rgba(7, 69, 38, 0.4)'
        ctx.fillRect(0, 0, cw, ch)
      } else if (style === '03') {
        // GOA NIGHT: Cyber dark background (darkened to #010503) + grid lines
        ctx.fillStyle = '#010503'
        ctx.fillRect(0, 0, cw, ch)
        
        // Fainter cyber grid lines
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.02)'
        ctx.lineWidth = 1
        for (let x = 0; x < cw; x += 40) {
          ctx.beginPath()
          ctx.moveTo(x, 0)
          ctx.lineTo(x, ch)
          ctx.stroke()
        }
        for (let y = 0; y < ch; y += 40) {
          ctx.beginPath()
          ctx.moveTo(0, y)
          ctx.lineTo(cw, y)
          ctx.stroke()
        }

        // Draw realistic night stars scattered
        drawStars()
      } else if (style === '02') {
        // GOA POSTCARD: Vintage post paper style
        ctx.fillStyle = '#E8DFCA'
        ctx.fillRect(0, 0, cw, ch)
      } else {
        // GOA SUNSET: Solid Green background
        ctx.fillStyle = '#0B6839'
        ctx.fillRect(0, 0, cw, ch)
      }

      // Add Vignette (warm orange for Sunset, extra deep black for Night)
      const gradient = ctx.createRadialGradient(cw/2, ch/2, 200, cw/2, ch/2, Math.max(cw, ch))
      if (style === '01') {
        gradient.addColorStop(0, 'rgba(255, 119, 0, 0.05)')
        gradient.addColorStop(1, 'rgba(4, 39, 21, 0.55)')
      } else if (style === '02') {
        gradient.addColorStop(0, 'rgba(0,0,0,0)')
        gradient.addColorStop(1, 'rgba(0,0,0,0.12)')
      } else if (style === '03') {
        gradient.addColorStop(0, 'rgba(0,0,0,0)')
        gradient.addColorStop(1, 'rgba(0,0,0,0.85)') // Extra dark border shadow
      } else {
        gradient.addColorStop(0, 'rgba(0,0,0,0)')
        gradient.addColorStop(1, 'rgba(0,0,0,0.45)')
      }
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, cw, ch)

      // Postcard cream outer border + realistic markings
      if (style === '02') {
        ctx.strokeStyle = cream
        ctx.lineWidth = 30
        ctx.strokeRect(15, 15, cw - 30, ch - 30)
        drawPostcardRealisticDetails()
      }

      // 2. Draw Logo Image (rendered dynamically from public folder)
      ctx.save()
      if (style === '02') {
        ctx.shadowColor = 'transparent'
      }
      if (logoImg.complete && logoImg.naturalWidth !== 0) {
        ctx.drawImage(logoImg, 187, -110, 682, 455)
      }
      ctx.restore()

      // Draw Subtitles (Bottom-Left and Bottom-Right)
      ctx.save()
      ctx.fillStyle = style === '02' ? darkGreen : yellow
      ctx.font = '700 24px "Space Mono", monospace'
      ctx.textAlign = 'left'
      ctx.fillText('GOA, INDIA  •  28 - 31 OCT 2026', 50, 240)
      
      ctx.textAlign = 'right'
      ctx.fillText('2:47 PM STUDIO', cw - 50, 240)
      ctx.restore()

      // Draw ID Card specific realistic details (top punch hole and gold smart chip)
      if (!isFrame) {
        // Draw Lanyard Cutout slot at the top center
        ctx.fillStyle = style === '02' ? 'rgba(7, 69, 38, 0.15)' : '#011208'
        ctx.strokeStyle = style === '02' ? 'rgba(7, 69, 38, 0.25)' : 'rgba(254, 225, 1, 0.25)'
        ctx.lineWidth = 3
        ctx.beginPath()
        if (ctx.roundRect) {
          ctx.roundRect(cw/2 - 65, 18, 130, 24, 12)
        } else {
          ctx.rect(cw/2 - 65, 18, 130, 24)
        }
        ctx.fill()
        ctx.stroke()

        // Draw Gold Contact Smart Chip at top right (unless postcard, which is paper)
        if (style !== '02') {
          drawSmartChip(cw - 150, 80, 80, 60)
        }
      }

      // Draw accent line
      drawAccentLine(260)

      // 4. Draw photo or placeholder
      if (userImg) {
        ctx.save()
        // Clip to photo box
        ctx.beginPath()
        ctx.rect(photoX, photoY, photoSize, photoSize)
        ctx.clip()
        
        // Translate center of the photo frame
        ctx.translate(photoX + photoSize / 2, photoY + photoSize / 2)
        
        // Apply rotation
        ctx.rotate((rotate || 0) * Math.PI / 180)
        
        // Draw photo centered, applying zoom and pan offsets
        const baseScale = Math.max(photoSize / userImg.width, photoSize / userImg.height)
        const currentScale = baseScale * (zoom || 1)
        
        const dw = userImg.width * currentScale
        const dh = userImg.height * currentScale
        
        const dx = -dw / 2 + (panX || 0)
        const dy = -dh / 2 + (panY || 0)
        
        ctx.drawImage(userImg, dx, dy, dw, dh)
        ctx.restore()
        drawPhotoFrame()
        
        if (!isFrame) drawIdCardText()
        if (isFrame) drawFrameStyleOverlay()
      } else {
        drawPhotoFrame()
        ctx.fillStyle = style === '02' ? darkGreen : yellow
        ctx.font = '400 24px "Space Mono", monospace'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText('[ UPLOAD PHOTO ]', cw/2, photoY + photoSize/2)
        
        if (!isFrame) drawIdCardText()
        if (isFrame) drawFrameStyleOverlay()
      }

      // 5. Draw Holographic scan watermark overlay across the entire card
      if (!isFrame && style !== '02') {
        drawHoloOverlay()
      }
    }

    // Load Transparent Logo
    const logoImg = new Image()
    logoImg.src = '/logo.png'
    logoImg.onload = () => {
      drawCanvas()
    }

    // Load Beach Background Image
    const beachImg = new Image()
    beachImg.src = '/beach.jpg'
    beachImg.onload = () => {
      if (style === '04') {
        drawCanvas()
      }
    }

    // Load User Photo
    if (photo) {
      const userImg = new Image()
      if (!photo.startsWith('data:')) {
        userImg.crossOrigin = 'anonymous'
      }
      userImg.onload = () => {
        drawCanvas(userImg)
      }
      userImg.src = photo
    } else {
      drawCanvas()
    }

  }, [photo, name, role, team, type, style, zoom, panX, panY, rotate, canvasRef])

  return (
    <canvas 
      ref={canvasRef} 
      className="canvas-element"
    />
  )
}
