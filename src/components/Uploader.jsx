import React, { useRef, useState } from 'react'
import { Upload } from 'lucide-react'

export default function Uploader({ onUpload }) {
  const fileInputRef = useRef(null)
  const [loading, setLoading] = useState(false)

  const processFile = async (file) => {
    if (!file) return
    setLoading(true)
    try {
      let processedFile = file
      if (file.name.toLowerCase().endsWith('.heic') || file.type === 'image/heic') {
        const heic2anyModule = await import('heic2any')
        const heic2any = heic2anyModule.default || heic2anyModule
        const converted = await heic2any({ blob: file, toType: 'image/jpeg', quality: 0.8 })
        processedFile = Array.isArray(converted) ? converted[0] : converted
      }
      const reader = new FileReader()
      reader.onload = (e) => {
        onUpload(e.target.result)
        setLoading(false)
      }
      reader.readAsDataURL(processedFile)
    } catch (err) {
      console.error(err)
      alert("Failed to process image. Try JPG/PNG.")
      setLoading(false)
    }
  }

  const onFileChange = (e) => {
    if (e.target.files && e.target.files[0]) processFile(e.target.files[0])
  }

  return (
    <div 
      className="upload-area"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault()
        if (e.dataTransfer.files && e.dataTransfer.files[0]) processFile(e.dataTransfer.files[0])
      }}
      onClick={() => fileInputRef.current.click()}
      style={{ opacity: loading ? 0.5 : 1 }}
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={onFileChange} 
        accept="image/png, image/jpeg, image/jpg, image/heic"
        style={{ display: 'none' }}
      />
      <div className="upload-btn-inner">
        <div className="upload-icon-container">
          <Upload size={24} />
        </div>
        <span style={{ fontFamily: 'Bebas Neue', fontSize: '1.5rem', letterSpacing: '0.05em' }}>
          {loading ? 'PROCESSING...' : 'UPLOAD PHOTO'}
        </span>
        <span style={{ fontSize: '0.7rem', opacity: 0.8 }}>DRAG & DROP OR CLICK • PNG, JPG, WEBP</span>
      </div>
    </div>
  )
}
