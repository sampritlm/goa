/**
 * HH GOA 2026 // EXPORT, PRINT & SOCIAL SHARING MANAGER
 */

class ExportManager {
  constructor() {
    this.storageKey = 'hh_goa_2026_hall_of_fame';
  }

  // Download High-Resolution Canvas as PNG
  async downloadPNG(canvas, filename = 'HH_GOA_2026_BUILDER_PASS.png') {
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png', 1.0));
    if (!blob) throw new Error('Failed to generate PNG blob');

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  // Copy Canvas Image to Clipboard
  async copyToClipboard(canvas) {
    if (!navigator.clipboard || !window.ClipboardItem) {
      throw new Error('Clipboard image copy not supported in this browser');
    }

    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png', 1.0));
    const item = new ClipboardItem({ 'image/png': blob });
    await navigator.clipboard.write([item]);
  }

  // Generate Shareable URL from current state
  generateShareUrl(state) {
    const baseUrl = window.location.origin + window.location.pathname;
    const params = new URLSearchParams();
    if (state.name) params.set('name', state.name);
    if (state.handle) params.set('handle', state.handle);
    if (state.track) params.set('track', state.track);
    if (state.role) params.set('role', state.role);
    if (state.builderTitle) params.set('title', state.builderTitle);
    if (state.project) params.set('project', state.project);
    if (state.tagline) params.set('tagline', state.tagline);
    if (state.themeId) params.set('theme', state.themeId);
    if (state.mode) params.set('mode', state.mode);
    return `${baseUrl}?${params.toString()}`;
  }

  // Share to X (Twitter) Intent with live link and #FrameInGoa
  shareToTwitter(state) {
    const shareUrl = this.generateShareUrl(state);
    const builderName = state.name || 'Builder';
    const handle = state.handle || 'builder';
    const track = state.track || 'AI & AGENTS';
    const title = state.builderTitle ? ` // ${state.builderTitle}` : '';

    const tweetText = `🌴 Just generated my Official Builder Pass for Hacker House Goa 2026! 🚀⚡\n\n` +
      `👤 Builder: ${builderName} (@${handle})\n` +
      `🏷️ Role: ${state.role || 'Core Builder'}${title}\n` +
      `🤖 Track: ${track}\n` +
      `📍 Morjim Bay, Goa · 28–31 OCT 2026\n\n` +
      `View my live badge & build yours with #FrameInGoa:\n` +
      `${shareUrl}\n\n` +
      `Apply: https://hacker-house-goa-2026.devfolio.co/\n` +
      `#HHGoa2026 #FrameInGoa #HackerHouseGoa #BuildInGoa`;

    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
    window.open(tweetUrl, '_blank', 'noopener,noreferrer,width=600,height=520');
  }

  // Hall of Fame: Get Saved Badges from LocalStorage
  getSavedBadges() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  // Hall of Fame: Save Current Badge
  saveBadge(state, frontThumbnailDataUrl) {
    const badges = this.getSavedBadges();
    const newBadge = {
      id: 'badge_' + Date.now(),
      name: state.name || 'Satoshi Dev',
      handle: state.handle || 'satoshigoa',
      track: state.track || 'AI & AGENTS',
      passId: state.passId || '#HH-GOA-26-4091',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      thumb: frontThumbnailDataUrl,
      stateCopy: JSON.parse(JSON.stringify({
        name: state.name,
        handle: state.handle,
        track: state.track,
        role: state.role,
        project: state.project,
        tagline: state.tagline,
        qrLink: state.qrLink,
        themeId: state.themeId,
        passId: state.passId,
        hash: state.hash
      }))
    };

    badges.unshift(newBadge);
    localStorage.setItem(this.storageKey, JSON.stringify(badges));
    return badges;
  }

  // Hall of Fame: Delete Badge
  deleteBadge(badgeId) {
    let badges = this.getSavedBadges();
    badges = badges.filter(b => b.id !== badgeId);
    localStorage.setItem(this.storageKey, JSON.stringify(badges));
    return badges;
  }

  // Hall of Fame: Bulk Export (ZIP/PNGs)
  async exportAllBadgesZip() {
    const badges = this.getSavedBadges();
    if (!badges || badges.length === 0) {
      throw new Error('No saved badges in Hall of Fame to export!');
    }

    if (window.JSZip) {
      const zip = new JSZip();
      const folder = zip.folder('HH_Goa_2026_Badges');

      for (let i = 0; i < badges.length; i++) {
        const b = badges[i];
        const name = (b.name || `Builder_${i+1}`).replace(/[^A-Za-z0-9]/g, '_');
        if (b.thumb && b.thumb.startsWith('data:image/')) {
          const base64Data = b.thumb.split(',')[1];
          folder.file(`HH_GOA_2026_${name}_${b.passId ? b.passId.replace('#', '') : i+1}.jpg`, base64Data, { base64: true });
        }
      }

      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const link = document.createElement('a');
      link.href = url;
      link.download = `HH_Goa_2026_Hall_of_Fame_${Date.now()}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } else {
      for (let i = 0; i < badges.length; i++) {
        const b = badges[i];
        if (b.thumb) {
          const link = document.createElement('a');
          link.href = b.thumb;
          link.download = `HH_GOA_2026_${(b.name || 'Builder').replace(/[^A-Za-z0-9]/g, '_')}_${i+1}.jpg`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          await new Promise(r => setTimeout(r, 400));
        }
      }
    }
  }

  // Hall of Fame: Clear All
  clearAllBadges() {
    localStorage.removeItem(this.storageKey);
    return [];
  }

  // Prepare & Trigger Print Mode
  async triggerPrint(frontCanvas, backCanvas) {
    const frontImg = document.getElementById('print-front-img');
    const backImg = document.getElementById('print-back-img');

    if (frontImg && backImg) {
      frontImg.src = frontCanvas.toDataURL('image/png');
      backImg.src = backCanvas.toDataURL('image/png');
      
      setTimeout(() => {
        window.print();
      }, 250);
    }
  }
}

window.exportManager = new ExportManager();
