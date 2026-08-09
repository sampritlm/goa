/**
 * HH GOA 2026 // STICKERS, THEMES, FRAMES & PRESETS DATA
 */

window.HH_DATA = {
  // Theme Presets
  themes: [
    {
      id: 'theme-official',
      name: 'HH Official',
      class: 'theme-official',
      colors: {
        primary: '#0B6839',
        secondary: '#074526',
        accent: '#FEE101',
        pink: '#FF4B82',
        cream: '#FFFBE8'
      },
      gradient: 'linear-gradient(135deg, #0B6839 0%, #FEE101 100%)'
    },
    {
      id: 'theme-sunset',
      name: 'Sunset Cyber',
      class: 'theme-sunset',
      colors: {
        primary: '#2A0845',
        secondary: '#64113F',
        accent: '#FEE101',
        pink: '#FF4B82',
        cream: '#FFFBE8'
      },
      gradient: 'linear-gradient(135deg, #FF4B82 0%, #2A0845 100%)'
    },
    {
      id: 'theme-cyber',
      name: 'Midnight Matrix',
      class: 'theme-cyber',
      colors: {
        primary: '#041F14',
        secondary: '#0D1B2A',
        accent: '#00FF66',
        pink: '#00F0FF',
        cream: '#E0FAFF'
      },
      gradient: 'linear-gradient(135deg, #00FF66 0%, #0D1B2A 100%)'
    },
    {
      id: 'theme-gold',
      name: 'Gold Titan VIP',
      class: 'theme-gold',
      colors: {
        primary: '#1C1917',
        secondary: '#292524',
        accent: '#FEE101',
        pink: '#D97706',
        cream: '#FEF3C7'
      },
      gradient: 'linear-gradient(135deg, #FEE101 0%, #78350F 100%)'
    },
    {
      id: 'theme-ocean',
      name: 'Morjim Waves',
      class: 'theme-ocean',
      colors: {
        primary: '#0F4C5C',
        secondary: '#0B333D',
        accent: '#E36414',
        pink: '#FB8B24',
        cream: '#F4F1DE'
      },
      gradient: 'linear-gradient(135deg, #00F0FF 0%, #0F4C5C 100%)'
    }
  ],

  // Lanyard Color Options
  lanyardColors: [
    { id: 'green', color: '#0B6839', label: 'HH Green' },
    { id: 'yellow', color: '#FEE101', label: 'Goa Yellow' },
    { id: 'pink', color: '#FF4B82', label: 'Neon Pink' },
    { id: 'black', color: '#111827', label: 'Stealth Black' },
    { id: 'cyan', color: '#00F0FF', label: 'Cyber Cyan' }
  ],

  // Sticker Catalog
  stickers: [
    // Category: Goa Vibes
    { id: 'palm', cat: 'goa', name: 'Goa Palm', icon: '🌴', text: 'GOA', color: '#00FF66', scale: 1 },
    { id: 'coconut', cat: 'goa', name: 'Coconut Fuel', icon: '🥥', text: 'COCONUT FUEL', color: '#FFFBE8', scale: 1 },
    { id: 'sunset-wave', cat: 'goa', name: 'Sunset Waves', icon: '🌅', text: 'SUNSET SHIP', color: '#FF7700', scale: 1.1 },
    { id: 'beach-mode', cat: 'goa', name: 'Beach Mode', icon: '🏖️', text: 'BEACH CODER', color: '#00F0FF', scale: 1 },
    { id: 'sunnies', cat: 'goa', name: 'Goa Shades', icon: '🕶️', text: 'COOLIN', color: '#FEE101', scale: 1.1 },
    { id: 'goa-hindi', cat: 'goa', name: 'गोवा Hindi', icon: '🇮🇳', text: 'गोवा 2026', color: '#FEE101', scale: 1 },

    // Category: Hacker & Builder
    { id: 'ship-it', cat: 'hacker', name: 'SHIPPED IT', icon: '🚀', text: 'PROOF OF SHIP', color: '#FF4B82', scale: 1.1 },
    { id: 'terminal', cat: 'hacker', name: 'Terminal Hacker', icon: '💻', text: '100x DEV', color: '#00FF66', scale: 1 },
    { id: 'caffeine', cat: 'hacker', name: 'Caffeine Surge', icon: '⚡', text: '24/7 SURGE', color: '#FEE101', scale: 1 },
    { id: 'night-owl', cat: 'hacker', name: 'Night Owl', icon: '🦉', text: '03:00 AM SHIP', color: '#9D4EDD', scale: 1 },
    { id: 'bug-free', cat: 'hacker', name: 'Zero Bugs', icon: '🛡️', text: 'LGTM', color: '#00F0FF', scale: 1 },

    // Category: Stamps & Badges
    { id: 'stamp-builder', cat: 'stamps', name: 'Official Builder', icon: '🏷️', text: 'HH GOA // BUILDER', color: '#FEE101', isStamp: true },
    { id: 'stamp-vip', cat: 'stamps', name: 'VIP Access', icon: '⭐', text: 'ALL-ACCESS VIP', color: '#FF4B82', isStamp: true },
    { id: 'stamp-certified', cat: 'stamps', name: '2:47 Studio', icon: '🕒', text: '2:47 PM STUDIO', color: '#FFFBE8', isStamp: true },
    { id: 'stamp-goat', cat: 'stamps', name: 'Goa GOAT', icon: '🐐', text: 'HHG26 G.O.A.T.', color: '#FEE101', isStamp: true },

    // Category: Tech
    { id: 'ai-bot', cat: 'tech', name: 'AI Agent', icon: '🤖', text: 'AGENT MESH', color: '#00F0FF', scale: 1.1 },
    { id: 'solana-bolt', cat: 'tech', name: 'Solana Speed', icon: '⚡', text: 'SOLANA ECOSYSTEM', color: '#9D4EDD', scale: 1.1 },
    { id: 'zk-shield', cat: 'tech', name: 'Zero Knowledge', icon: '🔒', text: 'ZK PROOF', color: '#00FF66', scale: 1 },
    { id: 'hardware-chip', cat: 'tech', name: 'Hardware', icon: '🔌', text: 'CYBER-PHYSICAL', color: '#FF7700', scale: 1 }
  ],

  // PFP Frame Presets
  pfpFrames: [
    {
      id: 'frame-official',
      name: 'HH Official Ring',
      icon: '🌴',
      desc: 'Official HH Goa 2026 Green & Yellow border with 28-31 OCT 2026 tags'
    },
    {
      id: 'frame-neon-palm',
      name: 'Neon Cyber Palms',
      icon: '✨',
      desc: 'Glowing neon palm silhouette frame with electric cyber pulses'
    },
    {
      id: 'frame-glitch-hud',
      name: 'Cyber HUD 2026',
      icon: '🎯',
      desc: 'Hacker house viewfinder with GPS coordinates and battery HUD'
    },
    {
      id: 'frame-retro-sunset',
      name: 'Synthwave Sunset',
      icon: '🌅',
      desc: 'Retro synthwave sun rays, retro grid and warm Goa gradient'
    },
    {
      id: 'frame-gold-laurel',
      name: 'Gold Titan VIP',
      icon: '👑',
      desc: 'Metallic chrome gold ring with Builder of the Year badges'
    },
    {
      id: 'frame-minimal',
      name: 'Minimal Goa Tag',
      icon: '🏷️',
      desc: 'Sleek rounded frame with discrete Goa 2026 corner badge'
    }
  ],

  // Filter Presets for PFP
  filters: [
    { id: 'filter-normal', name: 'Normal', filterStr: 'none' },
    { id: 'filter-cyberpunk', name: 'Cyber Neon', filterStr: 'contrast(125%) saturate(145%) hue-rotate(15deg)' },
    { id: 'filter-sunset', name: 'Goa Sunset', filterStr: 'contrast(115%) sepia(25%) saturate(160%)' },
    { id: 'filter-matrix', name: 'Terminal Green', filterStr: 'contrast(130%) hue-rotate(85deg) saturate(130%)' },
    { id: 'filter-bw', name: 'B&W Noir', filterStr: 'grayscale(100%) contrast(140%)' },
    { id: 'filter-vivid', name: 'Vivid Pop', filterStr: 'saturate(180%) contrast(110%) brightness(105%)' }
  ],

  // Cyber Accessories
  accessories: [
    { id: 'acc-none', name: 'None', icon: '🚫' },
    { id: 'acc-visor', name: 'Cyber Visor', icon: '🕶️' },
    { id: 'acc-sunnies', name: 'Goa Sunnies', icon: '😎' },
    { id: 'acc-halo', name: 'Neon Halo', icon: '😇' },
    { id: 'acc-headphones', name: 'Hacker Cans', icon: '🎧' }
  ],

  // Sample Avatars (Self-contained high-quality SVGs)
  presetAvatars: [
    {
      id: 'avatar-1',
      name: 'Cyber Hacker',
      svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0B6839"/>
            <stop offset="100%" stop-color="#042715"/>
          </linearGradient>
          <linearGradient id="skin1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFDFBA"/>
            <stop offset="100%" stop-color="#E0AC69"/>
          </linearGradient>
          <linearGradient id="visor1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#00F0FF"/>
            <stop offset="50%" stop-color="#FEE101"/>
            <stop offset="100%" stop-color="#FF4B82"/>
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#bg1)"/>
        <circle cx="100" cy="100" r="85" fill="#074526" stroke="#FEE101" stroke-width="3"/>
        <!-- Body / Hoodie -->
        <path d="M 40 200 Q 100 130 160 200 Z" fill="#141F1A" stroke="#00FF66" stroke-width="2"/>
        <!-- Neck -->
        <rect x="85" y="115" width="30" height="25" fill="#E0AC69"/>
        <!-- Head -->
        <ellipse cx="100" cy="95" rx="42" ry="48" fill="url(#skin1)"/>
        <!-- Cyber Visor -->
        <path d="M 60 82 Q 100 75 140 82 L 140 100 Q 100 108 60 100 Z" fill="url(#visor1)" stroke="#FFFFFF" stroke-width="1.5"/>
        <line x1="68" y1="91" x2="132" y2="91" stroke="#FFFFFF" stroke-width="2" opacity="0.8"/>
        <!-- Hair / Cyber Cap -->
        <path d="M 58 85 Q 100 45 142 85 Q 100 60 58 85 Z" fill="#0B6839"/>
        <circle cx="100" cy="55" r="4" fill="#FEE101"/>
      </svg>`
    },
    {
      id: 'avatar-2',
      name: 'Goa Nomad',
      svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FF4B82"/>
            <stop offset="100%" stop-color="#2A0845"/>
          </linearGradient>
          <linearGradient id="skin2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#C68642"/>
            <stop offset="100%" stop-color="#8D5524"/>
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#bg2)"/>
        <circle cx="100" cy="100" r="85" fill="#182821" stroke="#FF4B82" stroke-width="3"/>
        <!-- Hawaiian Shirt -->
        <path d="M 35 200 Q 100 125 165 200 Z" fill="#FEE101" stroke="#0B6839" stroke-width="3"/>
        <circle cx="70" cy="170" r="6" fill="#0B6839"/>
        <circle cx="130" cy="170" r="6" fill="#0B6839"/>
        <circle cx="100" cy="185" r="6" fill="#0B6839"/>
        <!-- Head -->
        <ellipse cx="100" cy="95" rx="44" ry="50" fill="url(#skin2)"/>
        <!-- Retro Sunglasses -->
        <rect x="64" y="86" width="30" height="20" rx="6" fill="#111" stroke="#FEE101" stroke-width="2"/>
        <rect x="106" y="86" width="30" height="20" rx="6" fill="#111" stroke="#FEE101" stroke-width="2"/>
        <line x1="94" y1="94" x2="106" y2="94" stroke="#FEE101" stroke-width="2"/>
        <!-- Smile -->
        <path d="M 85 125 Q 100 138 115 125" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>
        <!-- Tropical Flower in Hair -->
        <circle cx="140" cy="65" r="10" fill="#FF4B82"/>
        <circle cx="140" cy="65" r="4" fill="#FEE101"/>
      </svg>`
    },
    {
      id: 'avatar-3',
      name: 'AI Architect',
      svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#00F0FF"/>
            <stop offset="100%" stop-color="#0F4C5C"/>
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#bg3)"/>
        <circle cx="100" cy="100" r="85" fill="#041F14" stroke="#00F0FF" stroke-width="3"/>
        <path d="M 40 200 Q 100 135 160 200 Z" fill="#0F1713" stroke="#00F0FF" stroke-width="1.5"/>
        <!-- Android / Robot Head -->
        <rect x="65" y="60" width="70" height="80" rx="16" fill="#E2E8F0" stroke="#00F0FF" stroke-width="3"/>
        <line x1="100" y1="35" x2="100" y2="60" stroke="#00F0FF" stroke-width="3"/>
        <circle cx="100" cy="32" r="6" fill="#FEE101"/>
        <!-- Glowing Eyes -->
        <circle cx="85" cy="95" r="10" fill="#00FF66"/>
        <circle cx="115" cy="95" r="10" fill="#00FF66"/>
        <rect x="80" y="120" width="40" height="6" rx="3" fill="#0B6839"/>
      </svg>`
    },
    {
      id: 'avatar-4',
      name: 'Crypto Alchemist',
      svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg4" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FEE101"/>
            <stop offset="100%" stop-color="#9D4EDD"/>
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#bg4)"/>
        <circle cx="100" cy="100" r="85" fill="#1C1917" stroke="#FEE101" stroke-width="3"/>
        <!-- Wizard Hat / Tech Beanie -->
        <path d="M 40 200 Q 100 135 160 200 Z" fill="#292524"/>
        <ellipse cx="100" cy="95" rx="42" ry="46" fill="#E0AC69"/>
        <!-- Solana Purple Glasses -->
        <circle cx="82" cy="92" r="14" fill="#9D4EDD" stroke="#00F0FF" stroke-width="2"/>
        <circle cx="118" cy="92" r="14" fill="#9D4EDD" stroke="#00F0FF" stroke-width="2"/>
        <line x1="96" y1="92" x2="104" y2="92" stroke="#00F0FF" stroke-width="2"/>
        <!-- Beanie -->
        <path d="M 55 85 Q 100 35 145 85 Z" fill="#9D4EDD" stroke="#FEE101" stroke-width="2"/>
        <circle cx="100" cy="35" r="8" fill="#FEE101"/>
      </svg>`
    }
  ],

  // Generated Builder Titles
  builderTitles: [
    "10x Autonomous Agent Whisperer",
    "Chief Coconut & Caffeine Officer",
    "Solana Smart Contract Wizard",
    "Midnight Shipathon Legend",
    "Autonomous Agent Architect",
    "Zero-Knowledge Alchemist",
    "Beachside Full-Stack Nomad",
    "Neural Network Beachcomber",
    "Goa Sunset Hackathon Finalist",
    "Protocol Sorcerer & Core Dev"
  ]
};
