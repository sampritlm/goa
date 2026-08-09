/**
 * HH GOA 2026 // PFP & SOCIAL FRAME RENDERER
 * Supports Solo PFP, Squad / Team Combined Frames, and Multiple Aspect Ratios
 */

class PfpRenderer {
  constructor() {
    this.resolutions = {
      '1:1': { w: 1200, h: 1200 },
      '9:16': { w: 1080, h: 1920 },
      '3:1': { w: 1500, h: 500 }
    };
  }

  async renderPfp(state, targetCanvas, aspect = '1:1') {
    const res = this.resolutions[aspect] || this.resolutions['1:1'];
    const canvas = targetCanvas || document.createElement('canvas');
    canvas.width = res.w;
    canvas.height = res.h;
    const ctx = canvas.getContext('2d');

    const theme = HH_DATA.themes.find(t => t.id === state.themeId) || HH_DATA.themes[0];

    // 1. Background Fill
    ctx.fillStyle = '#042715';
    ctx.fillRect(0, 0, res.w, res.h);

    // 2. Render Avatar Image with Filters
    ctx.save();
    
    // Apply Filter string
    const activeFilter = HH_DATA.filters.find(f => f.id === state.pfpFilterId);
    if (activeFilter && activeFilter.filterStr !== 'none') {
      ctx.filter = activeFilter.filterStr;
    }

    if (state.avatarImg && state.avatarImg.complete) {
      const zoom = (state.avatarZoom || 100) / 100;
      const panX = (state.avatarPanX || 0) * (res.w / 380);
      const panY = (state.avatarPanY || 0) * (res.h / 380);
      const rot = (state.avatarRot || 0) * (Math.PI / 180);

      ctx.translate(res.w / 2 + panX, res.h / 2 + panY);
      ctx.rotate(rot);
      ctx.scale(zoom, zoom);

      // Fit avatar within canvas bounds
      const minDim = Math.max(res.w, res.h);
      ctx.drawImage(
        state.avatarImg,
        -minDim / 2,
        -minDim / 2,
        minDim,
        minDim
      );
    } else {
      // Default Gradient
      const grad = ctx.createLinearGradient(0, 0, res.w, res.h);
      grad.addColorStop(0, '#0B6839');
      grad.addColorStop(1, '#042715');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, res.w, res.h);
    }
    ctx.restore();

    // 3. Render Cyber Accessories (e.g. Visor / Shades)
    if (state.accessoryId && state.accessoryId !== 'acc-none') {
      this.drawAccessory(ctx, state.accessoryId, res.w, res.h);
    }

    // 4. Render Frame Overlay based on Frame Selection
    const frameId = state.pfpFrameId || 'frame-official';
    this.drawFrameOverlay(ctx, frameId, res.w, res.h, theme, state, aspect);

    // 5. Render Stamped Stickers on PFP
    if (state.pfpStickers && state.pfpStickers.length > 0) {
      state.pfpStickers.forEach(stk => {
        this.drawStickerOnPfp(ctx, stk, res.w, res.h);
      });
    }

    return canvas;
  }

  // Draw Specific Frame Overlays
  drawFrameOverlay(ctx, frameId, w, h, theme, state, aspect) {
    switch (frameId) {
      case 'frame-official':
        this.drawOfficialFrame(ctx, w, h, theme, state, aspect);
        break;
      case 'frame-neon-palm':
        this.drawNeonPalmFrame(ctx, w, h, theme, state, aspect);
        break;
      case 'frame-glitch-hud':
        this.drawGlitchHudFrame(ctx, w, h, theme, state, aspect);
        break;
      case 'frame-retro-sunset':
        this.drawRetroSunsetFrame(ctx, w, h, theme, state, aspect);
        break;
      case 'frame-gold-laurel':
        this.drawGoldLaurelFrame(ctx, w, h, theme, state, aspect);
        break;
      case 'frame-minimal':
      default:
        this.drawMinimalFrame(ctx, w, h, theme, state, aspect);
        break;
    }
  }

  // Official HH Goa 2026 Badge Ring Frame
  drawOfficialFrame(ctx, w, h, theme, state, aspect) {
    const borderThick = Math.round(w * 0.05);

    // Outer Border Ring
    ctx.strokeStyle = theme.colors.primary;
    ctx.lineWidth = borderThick;
    ctx.strokeRect(borderThick / 2, borderThick / 2, w - borderThick, h - borderThick);

    // Inner Neon Accent Line
    ctx.strokeStyle = theme.colors.accent;
    ctx.lineWidth = Math.round(w * 0.012);
    ctx.strokeRect(borderThick, borderThick, w - borderThick * 2, h - borderThick * 2);

    // Top Header Banner
    ctx.fillStyle = theme.colors.primary;
    ctx.fillRect(borderThick, borderThick, w - borderThick * 2, Math.round(h * 0.12));

    ctx.font = `800 ${Math.round(w * 0.048)}px "Space Grotesk", sans-serif`;
    ctx.fillStyle = theme.colors.accent;
    ctx.fillText('🌴 HH GOA 2026', borderThick + 25, borderThick + Math.round(h * 0.075));

    ctx.font = `700 ${Math.round(w * 0.024)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = '#FFFBE8';
    ctx.textAlign = 'right';
    ctx.fillText('28 – 31 OCT 2026', w - borderThick - 25, borderThick + Math.round(h * 0.072));
    ctx.textAlign = 'left';

    // Bottom Badge Banner
    const bottomH = Math.round(h * 0.14);
    const bottomY = h - borderThick - bottomH;

    ctx.fillStyle = 'rgba(4, 39, 21, 0.95)';
    ctx.fillRect(borderThick, bottomY, w - borderThick * 2, bottomH);

    // Coral Accent Bar
    ctx.fillStyle = theme.colors.pink;
    ctx.fillRect(borderThick, bottomY, w - borderThick * 2, Math.round(h * 0.008));

    // Builder Name & Handle
    ctx.font = `800 ${Math.round(w * 0.042)}px "Outfit", sans-serif`;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(state.name || 'Satoshi Dev', borderThick + 25, bottomY + Math.round(bottomH * 0.45));

    ctx.font = `600 ${Math.round(w * 0.028)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = theme.colors.accent;
    ctx.fillText(`@${state.handle || 'satoshigoa'}  •  #FrameInGoa`, borderThick + 25, bottomY + Math.round(bottomH * 0.82));

    // Right side Track Pill
    ctx.fillStyle = theme.colors.pink;
    this.roundRect(ctx, w - borderThick - 220, bottomY + 22, 195, 48, 24);
    ctx.fill();
    ctx.font = `800 ${Math.round(w * 0.02)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText(state.track || 'AI AGENTS', w - borderThick - 122, bottomY + 52);
    ctx.textAlign = 'left';
  }

  // Neon Cyber Palm Frame
  drawNeonPalmFrame(ctx, w, h, theme, state, aspect) {
    ctx.strokeStyle = '#00FF66';
    ctx.lineWidth = 14;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    ctx.strokeStyle = '#FF4B82';
    ctx.lineWidth = 4;
    ctx.strokeRect(32, 32, w - 64, h - 64);

    // Neon Corner Palm Emblems
    const drawCornerPalm = (x, y, flipX) => {
      ctx.save();
      ctx.translate(x, y);
      if (flipX) ctx.scale(-1, 1);
      ctx.font = '72px "Outfit", sans-serif';
      ctx.fillText('🌴', 0, 0);
      ctx.restore();
    };

    drawCornerPalm(45, 100, false);
    drawCornerPalm(w - 110, 100, true);

    // Bottom Cyber Tag
    ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
    this.roundRect(ctx, w / 2 - 280, h - 110, 560, 70, 35);
    ctx.fill();
    ctx.strokeStyle = '#FEE101';
    ctx.lineWidth = 3;
    this.roundRect(ctx, w / 2 - 280, h - 110, 560, 70, 35);
    ctx.stroke();

    ctx.font = '800 28px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#00FF66';
    ctx.textAlign = 'center';
    ctx.fillText(`⚡ ${state.name || 'Satoshi Dev'} // HH GOA 2026`, w / 2, h - 66);
    ctx.textAlign = 'left';
  }

  // Cyber HUD Hacker Viewfinder Frame
  drawGlitchHudFrame(ctx, w, h, theme, state, aspect) {
    // HUD Outer Brackets
    const bLen = 140;
    const bThick = 8;
    ctx.strokeStyle = '#00F0FF';
    ctx.lineWidth = bThick;

    // Top-Left
    ctx.beginPath();
    ctx.moveTo(30, 30 + bLen);
    ctx.lineTo(30, 30);
    ctx.lineTo(30 + bLen, 30);
    ctx.stroke();

    // Top-Right
    ctx.beginPath();
    ctx.moveTo(w - 30 - bLen, 30);
    ctx.lineTo(w - 30, 30);
    ctx.lineTo(w - 30, 30 + bLen);
    ctx.stroke();

    // Bottom-Left
    ctx.beginPath();
    ctx.moveTo(30, h - 30 - bLen);
    ctx.lineTo(30, h - 30);
    ctx.lineTo(30 + bLen, h - 30);
    ctx.stroke();

    // Bottom-Right
    ctx.beginPath();
    ctx.moveTo(w - 30 - bLen, h - 30);
    ctx.lineTo(w - 30, h - 30);
    ctx.lineTo(w - 30, h - 30 - bLen);
    ctx.stroke();

    // Target Reticle Center
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 90, 0, Math.PI * 2);
    ctx.stroke();

    // HUD Text
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillStyle = '#00F0FF';
    ctx.fillText('TARGET: BUILDER_VERIFIED [OK]', 50, 70);
    ctx.fillText('LOC: 15.2993° N, 74.1240° E (GOA)', 50, 100);

    ctx.textAlign = 'right';
    ctx.fillText('BATTERY: 100% // COCONUT SURGE', w - 50, 70);
    ctx.fillText('PROTOCOL: HHG-2026-ACTV', w - 50, 100);
    ctx.textAlign = 'left';

    // Bottom Identifier
    ctx.fillStyle = 'rgba(0, 20, 15, 0.9)';
    ctx.fillRect(40, h - 100, w - 80, 60);
    ctx.strokeStyle = '#00FF66';
    ctx.lineWidth = 2;
    ctx.strokeRect(40, h - 100, w - 80, 60);

    ctx.font = '800 26px "JetBrains Mono", monospace';
    ctx.fillStyle = '#FEE101';
    ctx.fillText(`ID: ${state.passId || '#HH-GOA-26-4091'} • @${state.handle || 'satoshigoa'}`, 65, h - 60);
  }

  // Retro Synthwave Sunset Frame
  drawRetroSunsetFrame(ctx, w, h, theme, state, aspect) {
    // Sunset Sunburst Rays at top
    const sunGrad = ctx.createLinearGradient(w / 2, 0, w / 2, h * 0.4);
    sunGrad.addColorStop(0, '#FF4B82');
    sunGrad.addColorStop(1, '#FEE101');

    ctx.strokeStyle = '#FF4B82';
    ctx.lineWidth = 12;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    // Retro Neon Bottom Banner
    const bannerH = 140;
    const bannerY = h - bannerH - 20;

    const bGrad = ctx.createLinearGradient(0, bannerY, 0, h);
    bGrad.addColorStop(0, '#2A0845');
    bGrad.addColorStop(1, '#64113F');
    ctx.fillStyle = bGrad;
    ctx.fillRect(20, bannerY, w - 40, bannerH);

    ctx.strokeStyle = '#FEE101';
    ctx.lineWidth = 3;
    ctx.strokeRect(20, bannerY, w - 40, bannerH);

    ctx.font = '800 44px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#FEE101';
    ctx.fillText('HACKER HOUSE GOA 2026', 50, bannerY + 55);

    ctx.font = '700 24px "JetBrains Mono", monospace';
    ctx.fillStyle = '#FF4B82';
    ctx.fillText(`🌴 @${state.handle || 'satoshigoa'}  •  28-31 OCT 2026`, 50, bannerY + 100);
  }

  // Gold Titan VIP Frame
  drawGoldLaurelFrame(ctx, w, h, theme, state, aspect) {
    const goldGrad = ctx.createLinearGradient(0, 0, w, h);
    goldGrad.addColorStop(0, '#FFE853');
    goldGrad.addColorStop(0.5, '#D97706');
    goldGrad.addColorStop(1, '#FEE101');

    ctx.strokeStyle = goldGrad;
    ctx.lineWidth = 18;
    ctx.strokeRect(24, 24, w - 48, h - 48);

    ctx.fillStyle = 'rgba(28, 25, 23, 0.9)';
    this.roundRect(ctx, w / 2 - 260, h - 120, 520, 75, 20);
    ctx.fill();
    ctx.strokeStyle = '#FEE101';
    ctx.lineWidth = 3;
    this.roundRect(ctx, w / 2 - 260, h - 120, 520, 75, 20);
    ctx.stroke();

    ctx.font = '800 28px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#FEE101';
    ctx.textAlign = 'center';
    ctx.fillText(`👑 VIP BUILDER // ${state.name || 'Satoshi Dev'}`, w / 2, h - 72);
    ctx.textAlign = 'left';
  }

  // Minimal Frame
  drawMinimalFrame(ctx, w, h, theme, state, aspect) {
    ctx.strokeStyle = theme.colors.accent;
    ctx.lineWidth = 8;
    this.roundRect(ctx, 24, 24, w - 48, h - 48, 32);
    ctx.stroke();

    // Corner Minimal Pill
    ctx.fillStyle = theme.colors.primary;
    this.roundRect(ctx, 40, h - 90, 320, 50, 25);
    ctx.fill();
    ctx.strokeStyle = theme.colors.accent;
    ctx.lineWidth = 2;
    this.roundRect(ctx, 40, h - 90, 320, 50, 25);
    ctx.stroke();

    ctx.font = '800 20px "JetBrains Mono", monospace';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('🌴 HH GOA 2026 BUILDER', 60, h - 58);
  }

  // Accessories Drawing
  drawAccessory(ctx, accId, w, h) {
    ctx.save();
    if (accId === 'acc-visor') {
      const vW = w * 0.45;
      const vH = h * 0.12;
      const vX = (w - vW) / 2;
      const vY = h * 0.38;

      const grad = ctx.createLinearGradient(vX, vY, vX + vW, vY);
      grad.addColorStop(0, '#00F0FF');
      grad.addColorStop(0.5, '#FEE101');
      grad.addColorStop(1, '#FF4B82');
      ctx.fillStyle = grad;
      this.roundRect(ctx, vX, vY, vW, vH, 18);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      this.roundRect(ctx, vX, vY, vW, vH, 18);
      ctx.stroke();
    } else if (accId === 'acc-sunnies') {
      const sW = w * 0.42;
      const sH = h * 0.11;
      const sX = (w - sW) / 2;
      const sY = h * 0.40;

      ctx.fillStyle = '#111827';
      this.roundRect(ctx, sX, sY, sW * 0.46, sH, 14);
      ctx.fill();
      this.roundRect(ctx, sX + sW * 0.54, sY, sW * 0.46, sH, 14);
      ctx.fill();

      ctx.strokeStyle = '#FEE101';
      ctx.lineWidth = 5;
      this.roundRect(ctx, sX, sY, sW * 0.46, sH, 14);
      ctx.stroke();
      this.roundRect(ctx, sX + sW * 0.54, sY, sW * 0.46, sH, 14);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(sX + sW * 0.46, sY + sH / 2);
      ctx.lineTo(sX + sW * 0.54, sY + sH / 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw Sticker on PFP
  drawStickerOnPfp(ctx, stk, w, h) {
    ctx.save();
    const sx = (stk.x / 380) * w;
    const sy = (stk.y / 380) * h;
    const size = 120 * (stk.scale || 1);

    ctx.translate(sx, sy);
    ctx.rotate((stk.rot || 0) * Math.PI / 180);

    ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
    ctx.shadowBlur = 16;

    ctx.font = `${size * 0.6}px "Outfit", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(stk.icon, 0, 0);

    ctx.restore();
  }

  // ==========================================================================
  // SQUAD / TEAM COMBINED FRAME RENDERER (1400 x 950)
  // ==========================================================================
  async renderTeamFrame(teamState, targetCanvas, theme) {
    const w = 1400;
    const h = 950;
    const canvas = targetCanvas || document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    const curTheme = theme || HH_DATA.themes[0];

    // 1. Background Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#0B6839');
    bgGrad.addColorStop(0.45, '#042715');
    bgGrad.addColorStop(1, '#02120A');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Cyber Grid
    ctx.strokeStyle = 'rgba(254, 225, 1, 0.05)';
    ctx.lineWidth = 2;
    for (let x = 0; x < w; x += 50) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 50) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Outer Neon Border
    ctx.strokeStyle = curTheme.colors.accent;
    ctx.lineWidth = 10;
    this.roundRect(ctx, 24, 24, w - 48, h - 48, 36);
    ctx.stroke();

    // Top Header Banner
    ctx.fillStyle = 'rgba(4, 39, 21, 0.9)';
    this.roundRect(ctx, 40, 40, w - 80, 130, 24);
    ctx.fill();
    ctx.strokeStyle = 'rgba(254, 225, 1, 0.3)';
    ctx.lineWidth = 2;
    this.roundRect(ctx, 40, 40, w - 80, 130, 24);
    ctx.stroke();

    // Header Branding
    ctx.font = '800 46px "Space Grotesk", sans-serif';
    ctx.fillStyle = curTheme.colors.accent;
    ctx.fillText('🌴⚡ HH GOA 2026 // SQUAD PROOF OF SHIP', 70, 105);

    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillStyle = curTheme.colors.cream;
    ctx.fillText('OFFICIAL COMBINED SQUAD PASS • 28-31 OCT 2026 • MORJIM BAY', 70, 145);

    // Right side #FrameInGoa pill
    ctx.fillStyle = curTheme.colors.pink;
    this.roundRect(ctx, w - 300, 65, 230, 48, 24);
    ctx.fill();
    ctx.font = '800 22px "JetBrains Mono", monospace';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText('#FrameInGoa', w - 185, 98);
    ctx.textAlign = 'left';

    // Squad Info Bar (Middle Header)
    const squadY = 200;
    ctx.font = '800 48px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(`⚡ SQUAD: ${teamState.teamName.toUpperCase() || 'GOA PIRATES'}`, 70, squadY + 35);

    ctx.font = '700 26px "Outfit", sans-serif';
    ctx.fillStyle = curTheme.colors.accent;
    ctx.fillText(`PROJECT: ${teamState.projectName || 'Autonomous Agent Mesh'}`, 70, squadY + 75);

    ctx.font = 'italic 500 22px "Outfit", sans-serif';
    ctx.fillStyle = curTheme.colors.cream;
    ctx.fillText(`"${teamState.motto || 'Heads down. Ship or ship. 4 days in Goa 🌴⚡'}"`, 70, squadY + 110);

    // Teammates Grid Section
    const members = teamState.members || [];
    const memberCount = members.length;
    const cardAreaY = 350;
    const cardAreaH = 430;
    const totalW = w - 140;
    const gap = 24;
    const cardW = (totalW - (gap * (memberCount - 1))) / memberCount;

    for (let i = 0; i < memberCount; i++) {
      const m = members[i];
      const cardX = 70 + i * (cardW + gap);

      // Card Background
      ctx.fillStyle = 'rgba(7, 69, 38, 0.6)';
      this.roundRect(ctx, cardX, cardAreaY, cardW, cardAreaH, 20);
      ctx.fill();
      ctx.strokeStyle = curTheme.colors.accent;
      ctx.lineWidth = 3;
      this.roundRect(ctx, cardX, cardAreaY, cardW, cardAreaH, 20);
      ctx.stroke();

      // Teammate Avatar
      const avSize = Math.min(cardW - 40, 180);
      const avX = cardX + (cardW - avSize) / 2;
      const avY = cardAreaY + 25;

      ctx.save();
      this.roundRect(ctx, avX, avY, avSize, avSize, 20);
      ctx.clip();

      if (m.img && m.img.complete) {
        ctx.drawImage(m.img, avX, avY, avSize, avSize);
      } else {
        ctx.fillStyle = '#042715';
        ctx.fillRect(avX, avY, avSize, avSize);
      }
      ctx.restore();

      ctx.strokeStyle = curTheme.colors.accent;
      ctx.lineWidth = 4;
      this.roundRect(ctx, avX, avY, avSize, avSize, 20);
      ctx.stroke();

      // Teammate Role Pill
      ctx.fillStyle = curTheme.colors.pink;
      this.roundRect(ctx, cardX + 20, avY + avSize + 20, cardW - 40, 36, 18);
      ctx.fill();
      ctx.font = '800 16px "JetBrains Mono", monospace';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.fillText(m.role || 'BUILDER', cardX + cardW / 2, avY + avSize + 44);

      // Teammate Name
      ctx.font = '800 26px "Space Grotesk", sans-serif';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(m.name || `Hacker ${i + 1}`, cardX + cardW / 2, avY + avSize + 95);

      // Handle
      ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.fillStyle = curTheme.colors.accent;
      ctx.fillText(`@${m.handle || 'builder'}`, cardX + cardW / 2, avY + avSize + 125);
      ctx.textAlign = 'left';
    }

    // Bottom Footer
    const footY = h - 65;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(254, 225, 1, 0.6)';
    ctx.fillText('HACKER HOUSE GOA 2026 // 2:47 PM STUDIO • GPS: 15.2993° N, 74.1240° E • PROOF OF SHIP', 70, footY);

    ctx.font = '800 18px "JetBrains Mono", monospace';
    ctx.fillStyle = curTheme.colors.accent;
    ctx.textAlign = 'right';
    ctx.fillText('APPLY: hacker-house-goa-2026.devfolio.co', w - 70, footY);
    ctx.textAlign = 'left';

    return canvas;
  }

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
}

window.pfpRenderer = new PfpRenderer();
