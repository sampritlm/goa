import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const srcPath = 'C:/Users/sampr/.gemini/antigravity-ide/brain/b5358dab-04e9-41bc-a62d-da0d57d05392/media__1786286082601.png'
const destPath = path.join(__dirname, 'public', 'logo.png')

try {
  if (fs.existsSync(srcPath)) {
    const publicDir = path.dirname(destPath)
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true })
    }
    fs.copyFileSync(srcPath, destPath)

    // Read PNG dimensions
    const buf = fs.readFileSync(srcPath)
    const width = buf.readInt32BE(16)
    const height = buf.readInt32BE(20)

    // Write dimensions to a file in the workspace
    fs.writeFileSync(path.join(__dirname, 'logo_dimensions.txt'), `${width}x${height}`)
    console.log(`🌴 HH GOA: Logo copied. Dimensions = ${width}x${height}`)
  } else {
    console.warn('🌴 HH GOA: Source logo file not found')
  }
} catch (err) {
  console.error('🌴 HH GOA: Error processing logo:', err)
}

export default defineConfig({
  plugins: [react()],
})
