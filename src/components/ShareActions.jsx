import React from 'react'
import { Download, Share2 } from 'lucide-react'

export default function ShareActions({ canvasRef, disabled, type }) {
  const handleDownload = () => {
    if (disabled || !canvasRef.current) return
    const link = document.createElement('a')
    link.download = `HH-GOA-${type.replace(' ', '-')}.png`
    link.href = canvasRef.current.toDataURL('image/png')
    link.click()
  }

  const handleShare = () => {
    if (disabled || !canvasRef.current) return
    const text = encodeURIComponent(`I'm heading to Hacker House Goa 2026! 🌴💻 Just generated my ${type}. Less noise, more signal.\n\n#FrameInGoa`)
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank')
    setTimeout(() => handleDownload(), 500)
  }

  return (
    <>
      <button 
        className="btn-retro primary" 
        onClick={handleDownload}
        disabled={disabled}
      >
        <Download size={24} />
        DOWNLOAD<br/>PNG
      </button>

      <button 
        className="btn-retro outline" 
        onClick={handleShare}
        disabled={disabled}
      >
        <Share2 size={24} />
        SHARE TO X
      </button>
    </>
  )
}
