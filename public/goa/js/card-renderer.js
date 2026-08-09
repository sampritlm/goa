/**
 * HH GOA 2026 // CANVAS 2D ULTRA HIGH-RES CARD RENDERER
 * Generates crystal crisp 2x/3x Retina passes for Front and Back
 */

class CardRenderer {
  constructor() {
    this.width = 1080;  // High-res export base width
    this.height = 1680; // High-res export base height
  }

  // Built-in Lightweight Algorithmic QR / Matrix Pattern Generator (No external dependencies!)
  renderQRCode(canvas, text, color = '#0B6839') {
    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    ctx.clearRect(0, 0, size, size);

    // Background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);

    const modules = 21; // 21x21 QR Grid (Version 1 standard)
    const moduleSize = size / modules;

    // Deterministic hash based on input text
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = ((hash << 5) - hash) + text.charCodeAt(i);
      hash |= 0;
    }

    ctx.fillStyle = color;

    // Helper to draw QR finder pattern (top-left, top-right, bottom-left)
    const drawFinder = (r, c) => {
      // 7x7 outer
      ctx.fillRect(c * moduleSize, r * moduleSize, 7 * moduleSize, 7 * moduleSize);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect((c + 1) * moduleSize, (r + 1) * moduleSize, 5 * moduleSize, 5 * moduleSize);
      ctx.fillStyle = color;
      ctx.fillRect((c + 2) * moduleSize, (r + 2) * moduleSize, 3 * moduleSize, 3 * moduleSize);
    };

    drawFinder(0, 0);
    drawFinder(0, modules - 7);
    drawFinder(modules - 7, 0);

    // Data matrix pseudo-random based on text hash
    let seed = Math.abs(hash);
    for (let r = 0; r < modules; r++) {
      for (let c = 0; c < modules; c++) {
        // Skip finder pattern zones
        if ((r < 8 && c < 8) || (r < 8 && c >= modules - 8) || (r >= modules - 8 && c < 8)) {
          continue;
        }
        // Timing lines
        if (r === 6 || c === 6) {
          if ((r + c) % 2 === 0) {
            ctx.fillRect(c * moduleSize, r * moduleSize, moduleSize, moduleSize);
          }
          continue;
        }

        seed = (seed * 9301 + 49297) % 233280;
        const rnd = seed / 233280;
        if (rnd > 0.45) {
          ctx.fillRect(c * moduleSize, r * moduleSize, moduleSize, moduleSize);
        }
      }
    }
  }

  // Render High-Resolution Front Pass onto an offscreen Canvas
  async renderFrontCanvas(state, targetCanvas) {
    const canvas = targetCanvas || document.createElement('canvas');
    canvas.width = this.width;
    canvas.height = this.height;
    const ctx = canvas.getContext('2d');

    const theme = HH_DATA.themes.find(t => t.id === state.themeId) || HH_DATA.themes[0];

    // 1. Background Gradient & Cyber Grid
    const bgGrad = ctx.createLinearGradient(0, 0, this.width, this.height);
    bgGrad.addColorStop(0, theme.colors.primary);
    bgGrad.addColorStop(0.5, theme.colors.secondary);
    bgGrad.addColorStop(1, '#02120A');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, this.width, this.height);

    // Subtle Palm & Cyber Matrix Texture Overlay
    ctx.strokeStyle = 'rgba(254, 225, 1, 0.04)';
    ctx.lineWidth = 2;
    for (let x = 0; x < this.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
      ctx.stroke();
    }
    for (let y = 0; y < this.height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();
    }

    // 2. High-Tech Rounded Outer Border
    ctx.strokeStyle = theme.colors.accent;
    ctx.lineWidth = 10;
    this.roundRect(ctx, 20, 20, this.width - 40, this.height - 40, 48);
    ctx.stroke();

    // 3. Punch Hole Cutout (Top)
    ctx.fillStyle = '#042715';
    ctx.strokeStyle = theme.colors.accent;
    ctx.lineWidth = 4;
    this.roundRect(ctx, this.width / 2 - 70, 36, 140, 26, 13);
    ctx.fill();
    ctx.stroke();

    // 4. Header Bar: HH Goa 2026 Branding
    ctx.font = '800 52px "Space Grotesk", sans-serif';
    ctx.fillStyle = theme.colors.accent;
    ctx.fillText('🌴⚡ HH GOA 2026', 60, 150);

    ctx.font = '700 24px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.colors.cream;
    ctx.fillText('OFFICIAL BUILDER PASS // 28-31 OCT', 65, 195);

    // Hindi Goa Callout (गोवा)
    ctx.font = '700 36px "Outfit", sans-serif';
    ctx.fillStyle = 'rgba(254, 225, 1, 0.4)';
    ctx.fillText('गोवा', 520, 150);

    // NFC Chip & Track Badge (Top Right)
    this.drawNfcChip(ctx, this.width - 160, 105, 100, 70, theme.colors.accent);

    // Track Badge
    ctx.fillStyle = theme.colors.pink;
    this.roundRect(ctx, this.width - 340, 190, 280, 44, 22);
    ctx.fill();
    ctx.font = '800 20px "JetBrains Mono", monospace';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText(state.track || 'AI & AGENTS', this.width - 200, 220);
    ctx.textAlign = 'left';

    // Divider Line
    ctx.strokeStyle = 'rgba(254, 225, 1, 0.3)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(60, 260);
    ctx.lineTo(this.width - 60, 260);
    ctx.stroke();

    // 5. Avatar Section
    const avatarX = 60;
    const avatarY = 300;
    const avatarSize = 310;

    // Avatar Box Frame
    ctx.save();
    this.roundRect(ctx, avatarX, avatarY, avatarSize, avatarSize, 32);
    ctx.clip();

    // Draw Avatar Image
    if (state.avatarImg && state.avatarImg.complete) {
      const zoom = (state.avatarZoom || 100) / 100;
      const panX = (state.avatarPanX || 0) * 3;
      const panY = (state.avatarPanY || 0) * 3;
      const rot = (state.avatarRot || 0) * (Math.PI / 180);

      ctx.translate(avatarX + avatarSize / 2 + panX, avatarY + avatarSize / 2 + panY);
      ctx.rotate(rot);
      ctx.scale(zoom, zoom);
      ctx.drawImage(
        state.avatarImg,
        -avatarSize / 2,
        -avatarSize / 2,
        avatarSize,
        avatarSize
      );
    } else {
      ctx.fillStyle = '#074526';
      ctx.fillRect(avatarX, avatarY, avatarSize, avatarSize);
    }
    ctx.restore();

    // Avatar Neon Border
    ctx.strokeStyle = theme.colors.accent;
    ctx.lineWidth = 6;
    this.roundRect(ctx, avatarX, avatarY, avatarSize, avatarSize, 32);
    ctx.stroke();

    // 6. Builder Details (Right of Avatar)
    const detailsX = avatarX + avatarSize + 40;
    
    // Role Tag & Builder Title
    ctx.font = '800 20px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.colors.accent;
    const titleText = state.builderTitle ? `${state.role.toUpperCase()} // ${state.builderTitle.toUpperCase()}` : state.role.toUpperCase();
    ctx.fillText(this.truncate(ctx, titleText, this.width - detailsX - 60), detailsX, 360);

    // Builder Name
    ctx.font = '800 58px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#FFFFFF';
    const nameText = this.truncate(ctx, state.name || 'Satoshi Dev', this.width - detailsX - 60);
    ctx.fillText(nameText, detailsX, 435);

    // Handle
    ctx.font = '600 34px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.colors.cream;
    ctx.fillText(`@${state.handle || 'satoshigoa'}`, detailsX, 490);

    // Project / Organization
    ctx.fillStyle = 'rgba(254, 225, 1, 0.15)';
    this.roundRect(ctx, detailsX, 520, this.width - detailsX - 60, 60, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(254, 225, 1, 0.4)';
    ctx.lineWidth = 2;
    this.roundRect(ctx, detailsX, 520, this.width - detailsX - 60, 60, 14);
    ctx.stroke();

    ctx.font = '700 24px "Outfit", sans-serif';
    ctx.fillStyle = theme.colors.accent;
    ctx.fillText(`⚡ ${state.project || 'Autonomous Agents'}`, detailsX + 20, 558);

    // 7. Builder Tagline Box
    const quoteY = 660;
    ctx.fillStyle = 'rgba(4, 39, 21, 0.7)';
    this.roundRect(ctx, 60, quoteY, this.width - 120, 130, 20);
    ctx.fill();
    ctx.strokeStyle = theme.colors.accent;
    ctx.lineWidth = 4;
    // Left Accent Bar
    ctx.beginPath();
    ctx.moveTo(60, quoteY);
    ctx.lineTo(60, quoteY + 130);
    ctx.stroke();

    ctx.font = 'italic 500 28px "Outfit", sans-serif';
    ctx.fillStyle = theme.colors.cream;
    this.wrapText(ctx, `"${state.tagline || 'Building the future of decentralized intelligence in Goa 🌴⚡'}"`, 90, quoteY + 50, this.width - 180, 40);

    // 8. Stamped Stickers on Card
    if (state.stickers && state.stickers.length > 0) {
      state.stickers.forEach(stk => {
        this.drawSticker(ctx, stk);
      });
    }

    // 9. Footer Security Section
    const footerY = this.height - 380;
    ctx.strokeStyle = 'rgba(254, 225, 1, 0.3)';
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 8]);
    ctx.beginPath();
    ctx.moveTo(60, footerY);
    ctx.lineTo(this.width - 60, footerY);
    ctx.stroke();
    ctx.setLineDash([]); // Reset line dash

    // Pass ID & Hash
    ctx.font = '800 28px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.colors.cream;
    ctx.fillText('PASS ID: ', 60, footerY + 60);
    ctx.fillStyle = theme.colors.accent;
    ctx.fillText(state.passId || '#HH-GOA-26-4091', 200, footerY + 60);

    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillText('VERIFY: ', 60, footerY + 105);
    ctx.fillStyle = '#00FF66';
    ctx.fillText(state.hash || '0x9a8f...4e21 (HHG-VERIFIED)', 180, footerY + 105);

    // Barcode Graphic
    this.drawBarcode(ctx, 60, footerY + 135, 480, 70);

    // QR Code Box (Bottom Right)
    const qrSize = 200;
    const qrX = this.width - qrSize - 60;
    const qrY = footerY + 30;

    // QR white base
    ctx.fillStyle = '#FFFFFF';
    this.roundRect(ctx, qrX - 10, qrY - 10, qrSize + 20, qrSize + 20, 16);
    ctx.fill();

    // Render QR matrix
    const qrCanvas = document.createElement('canvas');
    qrCanvas.width = qrSize;
    qrCanvas.height = qrSize;
    this.renderQRCode(qrCanvas, state.qrLink || 'https://hhgoa.com', theme.colors.primary);
    ctx.drawImage(qrCanvas, qrX, qrY);

    ctx.font = '800 18px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.colors.primary;
    ctx.textAlign = 'center';
    ctx.fillText('SCAN PASS', qrX + qrSize / 2, qrY + qrSize + 30);
    ctx.textAlign = 'left';

    // 10. Microprint Security Line (Bottom)
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(254, 225, 1, 0.5)';
    ctx.textAlign = 'center';
    ctx.fillText('HACKER HOUSE GOA 2026 • 2:47 PM STUDIO • MORJIM BAY RESIDENCY • PROOF OF SHIP', this.width / 2, this.height - 45);
    ctx.textAlign = 'left';

    return canvas;
  }

  // Render High-Resolution Back Pass onto an offscreen Canvas
  async renderBackCanvas(state, targetCanvas) {
    const canvas = targetCanvas || document.createElement('canvas');
    canvas.width = this.width;
    canvas.height = this.height;
    const ctx = canvas.getContext('2d');

    const theme = HH_DATA.themes.find(t => t.id === state.themeId) || HH_DATA.themes[0];

    // Background
    const bgGrad = ctx.createLinearGradient(0, 0, this.width, this.height);
    bgGrad.addColorStop(0, '#074526');
    bgGrad.addColorStop(0.5, '#042715');
    bgGrad.addColorStop(1, '#001209');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, this.width, this.height);

    // Border
    ctx.strokeStyle = theme.colors.accent;
    ctx.lineWidth = 10;
    this.roundRect(ctx, 20, 20, this.width - 40, this.height - 40, 48);
    ctx.stroke();

    // Punch Hole Cutout
    ctx.fillStyle = '#042715';
    ctx.strokeStyle = theme.colors.accent;
    ctx.lineWidth = 4;
    this.roundRect(ctx, this.width / 2 - 70, 36, 140, 26, 13);
    ctx.fill();
    ctx.stroke();

    // Header
    ctx.font = '800 48px "Space Grotesk", sans-serif';
    ctx.fillStyle = theme.colors.accent;
    ctx.fillText('🌴 HH GOA 2026', 60, 150);

    ctx.font = '700 24px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.colors.cream;
    ctx.fillText('ACCESS LEVEL: ALL-AREAS BUILDER', 60, 195);

    // Section 1: Agenda Protocol
    ctx.font = '800 28px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.colors.accent;
    ctx.fillText('📅 HACKATHON RHYTHM // 28-31 OCT 2026', 60, 290);

    const schedule = [
      { day: 'DAY 01 (OCT 28):', title: 'Genesis Day — Where it all begins & Team Sync' },
      { day: 'DAY 02 (OCT 29):', title: 'Day of Triangle — Problem. Solution. Market' },
      { day: 'DAY 03 (OCT 30):', title: 'Build Day — Heads down. Ship or Ship' },
      { day: 'DAY 04 (OCT 31):', title: 'Launch Day — The World Watches & Sunset Gala 🌅' }
    ];

    let schedY = 350;
    schedule.forEach(item => {
      ctx.fillStyle = 'rgba(254, 225, 1, 0.1)';
      this.roundRect(ctx, 60, schedY - 35, this.width - 120, 60, 12);
      ctx.fill();

      ctx.font = '800 22px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.colors.accent;
      ctx.fillText(item.day, 80, schedY);

      ctx.font = '600 22px "Outfit", sans-serif';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(item.title, 340, schedY);

      schedY += 75;
    });

    // Section 2: Wi-Fi & Hotlines Grid
    const infoY = 700;
    ctx.font = '800 28px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.colors.accent;
    ctx.fillText('⚡ RESIDENCY CREDENTIALS & HOTLINES', 60, infoY);

    const infoCells = [
      { label: 'SSID:', val: 'HH_GOA_5G_FAST' },
      { label: 'WIFI KEY:', val: 'ship_or_swim_2026' },
      { label: 'COCONUT HOTLINE:', val: '+91 832-HACK-GOA' },
      { label: 'VENUE:', val: 'Morjim Bay Beach Resort, Goa' },
      { label: 'STUDIO:', val: '2:47 pm Studio (@247pmstudio)' },
      { label: 'DEVFOLIO:', val: 'hacker-house-goa-2026.devfolio.co' }
    ];

    let cellGridY = infoY + 40;
    for (let i = 0; i < infoCells.length; i += 2) {
      const c1 = infoCells[i];
      const c2 = infoCells[i + 1];

      // Cell 1
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      this.roundRect(ctx, 60, cellGridY, (this.width - 140) / 2, 75, 12);
      ctx.fill();
      ctx.font = '700 18px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.fillText(c1.label, 80, cellGridY + 30);
      ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.colors.accent;
      ctx.fillText(c1.val, 80, cellGridY + 60);

      // Cell 2
      if (c2) {
        const c2X = 60 + (this.width - 140) / 2 + 20;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        this.roundRect(ctx, c2X, cellGridY, (this.width - 140) / 2, 75, 12);
        ctx.fill();
        ctx.font = '700 18px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.fillText(c2.label, c2X + 20, cellGridY + 30);
        ctx.font = '700 22px "JetBrains Mono", monospace';
        ctx.fillStyle = theme.colors.accent;
        ctx.fillText(c2.val, c2X + 20, cellGridY + 60);
      }

      cellGridY += 95;
    }

    // Section 3: Signature & Certified Seal
    const sigY = this.height - 320;
    ctx.strokeStyle = 'rgba(254, 225, 1, 0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(60, sigY);
    ctx.lineTo(this.width - 60, sigY);
    ctx.stroke();

    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillText('BUILDER SIGNATURE:', 60, sigY + 50);

    ctx.font = 'italic 700 48px "Brush Script MT", cursive';
    ctx.fillStyle = theme.colors.accent;
    ctx.fillText(state.name || 'Satoshi Dev', 80, sigY + 120);

    // Official Seal Stamp
    ctx.save();
    ctx.translate(this.width - 200, sigY + 110);
    ctx.rotate(-15 * Math.PI / 180);
    ctx.strokeStyle = theme.colors.pink;
    ctx.lineWidth = 5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(0, 0, 80, 0, Math.PI * 2);
    ctx.stroke();
    ctx.font = '900 22px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.colors.pink;
    ctx.textAlign = 'center';
    ctx.fillText('CERTIFIED', 0, -10);
    ctx.fillText('BUILDER', 0, 20);
    ctx.fillText('HHG 2026', 0, 45);
    ctx.restore();

    return canvas;
  }

  // Helper: NFC Chip
  drawNfcChip(ctx, x, y, w, h, goldColor) {
    const chipGrad = ctx.createLinearGradient(x, y, x + w, y + h);
    chipGrad.addColorStop(0, '#FFE853');
    chipGrad.addColorStop(0.5, goldColor);
    chipGrad.addColorStop(1, '#9E7400');

    ctx.fillStyle = chipGrad;
    this.roundRect(ctx, x, y, w, h, 10);
    ctx.fill();

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    this.roundRect(ctx, x + 8, y + 8, w - 16, h - 16, 6);
    ctx.stroke();

    ctx.fillStyle = '#5B4000';
    ctx.fillRect(x + w / 2 - 2, y + 8, 4, h - 16);
    ctx.fillRect(x + 8, y + h / 2 - 2, w - 16, 4);
  }

  // Helper: Barcode
  drawBarcode(ctx, x, y, w, h) {
    ctx.fillStyle = '#FFFBE8';
    let curX = x;
    const barWidths = [3, 6, 2, 8, 4, 3, 7, 2, 5, 9, 3, 4, 6, 2, 8, 4, 3, 6, 2, 8, 4, 3, 7, 2, 5, 9, 3, 4, 6];
    let idx = 0;
    while (curX < x + w - 10) {
      const bw = barWidths[idx % barWidths.length];
      ctx.fillRect(curX, y, bw, h);
      curX += bw + (idx % 3 === 0 ? 6 : 3);
      idx++;
    }
  }

  // Helper: Draggable / Stamped Stickers
  drawSticker(ctx, stk) {
    ctx.save();
    const sx = (stk.x / 360) * this.width;
    const sy = (stk.y / 560) * this.height;
    const size = 110 * (stk.scale || 1);

    ctx.translate(sx, sy);
    ctx.rotate((stk.rot || 0) * Math.PI / 180);

    // Sticker shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetX = 6;
    ctx.shadowOffsetY = 8;

    if (stk.isStamp) {
      ctx.strokeStyle = stk.color || '#FEE101';
      ctx.lineWidth = 4;
      ctx.setLineDash([6, 4]);
      this.roundRect(ctx, -size / 2, -size / 2, size, size, 16);
      ctx.stroke();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
      this.roundRect(ctx, -size / 2, -size / 2, size, size, 16);
      ctx.fill();
    }

    ctx.font = `${size * 0.55}px "Outfit", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(stk.icon, 0, stk.text ? -10 : 0);

    if (stk.text) {
      ctx.font = `800 ${size * 0.16}px "JetBrains Mono", monospace`;
      ctx.fillStyle = stk.color || '#FFFFFF';
      ctx.fillText(stk.text, 0, size * 0.32);
    }

    ctx.restore();
  }

  // Helper: Round Rectangle Path
  roundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  // Helper: Wrap Text
  wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let curY = y;
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        ctx.fillText(line, x, curY);
        line = words[n] + ' ';
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, curY);
  }

  // Helper: Truncate Text
  truncate(ctx, text, maxWidth) {
    if (ctx.measureText(text).width <= maxWidth) return text;
    let t = text;
    while (t.length > 0 && ctx.measureText(t + '...').width > maxWidth) {
      t = t.substring(0, t.length - 1);
    }
    return t + '...';
  }
}

window.cardRenderer = new CardRenderer();
