import { useEffect } from 'react'

export function use3dTilt(ref, isActive = true) {
  useEffect(() => {
    const el = ref.current
    if (!el || !isActive) return

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      
      // Calculate rotation (max 15 degrees)
      const rotateX = ((y - centerY) / centerY) * -15
      const rotateY = ((x - centerX) / centerX) * 15

      // Holographic glare effect
      const glareX = (x / rect.width) * 100
      const glareY = (y / rect.height) * 100

      el.style.transform = `perspective(1400px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
      
      const glareEl = el.querySelector('.card-hologram-layer')
      if (glareEl) {
        glareEl.style.backgroundPosition = `${glareX}% ${glareY}%`
      }
    }

    const handleMouseLeave = () => {
      el.style.transform = `perspective(1400px) rotateX(0deg) rotateY(0deg)`
      const glareEl = el.querySelector('.card-hologram-layer')
      if (glareEl) {
        glareEl.style.backgroundPosition = `50% 50%`
      }
    }

    el.addEventListener('mousemove', handleMouseMove)
    el.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      el.removeEventListener('mousemove', handleMouseMove)
      el.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [ref, isActive])
}
