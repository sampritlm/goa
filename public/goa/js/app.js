/**
 * HH GOA 2026 // MAIN APPLICATION CONTROLLER
 */

class AppController {
  constructor() {
    this.state = {
      mode: 'card', // 'card' | 'pfp' | 'gallery'
      isFlipped: false,
      tiltEnabled: true,
      lanyardEnabled: true,
      aspectRatio: '1:1',

      // Profile State
      name: 'Satoshi Dev',
      handle: 'satoshigoa',
      track: 'AI & AGENTS',
      role: 'CORE BUILDER',
      builderTitle: '10x Autonomous Agent Whisperer',
      project: 'Autonomous Agents',
      tagline: 'Building the next-gen decentralized agent mesh in the Goa sun 🌴⚡',
      qrLink: 'https://hhgoa.com',
      passId: '#HH-GOA-26-4091',
      hash: '0x9a8f...4e21',

      // Avatar & Adjustments
      avatarImg: new Image(),
      avatarZoom: 100,
      avatarPanX: 0,
      avatarPanY: 0,
      avatarRot: 0,

      // Themes & FX
      themeId: 'theme-official',
      holoFoil: true,
      holoSparkles: true,
      scannerLine: true,
      lanyardColor: '#0B6839',

      // PFP Frame & FX
      pfpFrameId: 'frame-official',
      pfpFilterId: 'filter-normal',
      accessoryId: 'acc-none',

      // Stickers Attached
      stickers: [],     // on Card
      pfpStickers: [],  // on PFP

      // Team State
      teamState: {
        teamName: 'Goa Agent Mesh',
        teamSize: 3,
        projectName: 'Autonomous Agent Mesh Protocol',
        motto: 'Heads down. Ship or ship. 4 days in Goa 🌴⚡',
        members: [
          { name: 'Satoshi Dev', handle: 'satoshigoa', role: 'AI ARCHITECT', avatarIdx: 0, img: new Image() },
          { name: 'Aria Chen', handle: 'ariachen26', role: 'SMART CONTRACTS', avatarIdx: 1, img: new Image() },
          { name: 'Vikram Vance', handle: 'vikramv', role: 'FULL-STACK LEAD', avatarIdx: 2, img: new Image() },
          { name: 'Elena Matrix', handle: 'elenamatrix', role: 'HARDWARE & IOT', avatarIdx: 3, img: new Image() }
        ]
      }
    };

    this.activeDragSticker = null;
    this.dragOffset = { x: 0, y: 0 };
  }

  async init() {
    // 1. Initialize Ambient Animated Background
    this.initAmbientCanvas();

    // 2. Setup Default Avatar & Team Avatars
    this.loadDefaultAvatar();
    this.initTeamState();

    // 3. Render Dynamic UI Components (Presets, Themes, Stickers, Frames)
    this.renderUIComponents();

    // 4. Bind All User Interactions & Events
    this.bindEvents();

    // 5. Restore State from Public URL if shared
    this.loadStateFromURL();

    // 6. Update Live Previews
    this.updateCardLivePreview();
    this.renderTeamPreview();
    this.updateGalleryCount();

    console.log("🌴 HH Goa 2026 Studio Initialized!");
  }

  // --------------------------------------------------------------------------
  // AMBIENT ANIMATED BACKGROUND CANVAS
  // --------------------------------------------------------------------------
  initAmbientCanvas() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    // Particle nodes for cyber-tropical ambient dust
    const particles = [];
    const count = 45;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.5 + 1,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.2,
        color: Math.random() > 0.5 ? '#FEE101' : '#00FF66'
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };
    animate();
  }

  // --------------------------------------------------------------------------
  // DEFAULT AVATAR LOADER
  // --------------------------------------------------------------------------
  loadDefaultAvatar() {
    const preset = HH_DATA.presetAvatars[0];
    const blob = new Blob([preset.svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);

    this.state.avatarImg.onload = () => {
      this.syncAvatarToDOM();
      this.updateCardLivePreview();
      this.renderPfpPreview();
    };
    this.state.avatarImg.src = url;
  }

  // --------------------------------------------------------------------------
  // TEAM STATE & TEAMMATES INITIALIZER
  // --------------------------------------------------------------------------
  initTeamState() {
    this.state.teamState.members.forEach((m, idx) => {
      const preset = HH_DATA.presetAvatars[idx % HH_DATA.presetAvatars.length];
      const blob = new Blob([preset.svg], { type: 'image/svg+xml' });
      m.img = new Image();
      m.img.onload = () => {
        if (this.state.mode === 'team') this.renderTeamPreview();
      };
      m.img.src = URL.createObjectURL(blob);
    });

    this.renderTeammatesInputList();
  }

  renderTeammatesInputList() {
    const container = document.getElementById('teammates-input-list');
    if (!container) return;
    container.innerHTML = '';

    const count = parseInt(this.state.teamState.teamSize, 10) || 3;

    for (let i = 0; i < count; i++) {
      const m = this.state.teamState.members[i];
      const card = document.createElement('div');
      card.className = 'teammate-card-editor';
      card.innerHTML = `
        <div class="teammate-card-header">
          <span><i class="fa-solid fa-user"></i> Teammate #${i + 1}</span>
          <span class="pill-badge">${m.role}</span>
        </div>
        <div class="input-grid" style="grid-template-columns: 1fr 1fr; gap: 8px;">
          <div class="input-field">
            <label>Name</label>
            <input type="text" class="input-teammate-name" data-idx="${i}" value="${m.name}" maxlength="24">
          </div>
          <div class="input-field">
            <label>Handle</label>
            <input type="text" class="input-teammate-handle" data-idx="${i}" value="${m.handle}" maxlength="20">
          </div>
          <div class="input-field full-width">
            <label>Role</label>
            <input type="text" class="input-teammate-role" data-idx="${i}" value="${m.role}" maxlength="26">
          </div>
        </div>
        <div class="input-field">
          <label>Avatar Preset</label>
          <div class="teammate-avatar-picker" id="teammate-picker-${i}">
            ${HH_DATA.presetAvatars.map((av, avIdx) => `
              <button class="teammate-avatar-thumb ${m.avatarIdx === avIdx ? 'active' : ''}" data-midx="${i}" data-avidx="${avIdx}" title="${av.name}">
                <img src="${URL.createObjectURL(new Blob([av.svg], { type: 'image/svg+xml' }))}" alt="${av.name}">
              </button>
            `).join('')}
          </div>
        </div>
      `;

      // Bind name/handle/role
      card.querySelector('.input-teammate-name').addEventListener('input', (e) => {
        m.name = e.target.value;
        this.renderTeamPreview();
      });
      card.querySelector('.input-teammate-handle').addEventListener('input', (e) => {
        m.handle = e.target.value;
        this.renderTeamPreview();
      });
      card.querySelector('.input-teammate-role').addEventListener('input', (e) => {
        m.role = e.target.value;
        this.renderTeamPreview();
      });

      // Bind avatar picker
      card.querySelectorAll('.teammate-avatar-thumb').forEach(btn => {
        btn.addEventListener('click', () => {
          const avIdx = parseInt(btn.dataset.avidx, 10);
          m.avatarIdx = avIdx;
          const preset = HH_DATA.presetAvatars[avIdx];
          const blob = new Blob([preset.svg], { type: 'image/svg+xml' });
          m.img.src = URL.createObjectURL(blob);

          card.querySelectorAll('.teammate-avatar-thumb').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');

          this.renderTeamPreview();
          window.cyberAudio.playClick();
        });
      });

      container.appendChild(card);
    }
  }

  // --------------------------------------------------------------------------
  // RENDER DYNAMIC UI COMPONENTS
  // --------------------------------------------------------------------------
  renderUIComponents() {
    // 1. Preset Avatars
    const avatarList = document.getElementById('preset-avatars-list');
    if (avatarList) {
      avatarList.innerHTML = '';
      HH_DATA.presetAvatars.forEach((av, idx) => {
        const btn = document.createElement('button');
        btn.className = `preset-avatar-btn ${idx === 0 ? 'active' : ''}`;
        btn.title = av.name;
        
        const blob = new Blob([av.svg], { type: 'image/svg+xml' });
        const img = document.createElement('img');
        img.src = URL.createObjectURL(blob);
        img.alt = av.name;
        btn.appendChild(img);

        btn.addEventListener('click', () => {
          document.querySelectorAll('.preset-avatar-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.state.avatarImg.src = img.src;
          window.cyberAudio.playClick();
        });

        avatarList.appendChild(btn);
      });
    }

    // 2. Theme Presets Grid
    const themeGrid = document.getElementById('theme-presets-grid');
    if (themeGrid) {
      themeGrid.innerHTML = '';
      HH_DATA.themes.forEach(t => {
        const card = document.createElement('div');
        card.className = `theme-swatch-card ${t.id === this.state.themeId ? 'active' : ''}`;
        card.innerHTML = `
          <div class="theme-preview-circle" style="background: ${t.gradient};"></div>
          <span class="theme-title">${t.name}</span>
        `;
        card.addEventListener('click', () => {
          document.querySelectorAll('.theme-swatch-card').forEach(c => c.classList.remove('active'));
          card.classList.add('active');
          this.state.themeId = t.id;
          
          document.body.className = t.class;
          this.updateCardLivePreview();
          this.renderPfpPreview();
          window.cyberAudio.playClick();
        });
        themeGrid.appendChild(card);
      });
    }

    // 3. Lanyard Color Picker
    const lanyardRow = document.getElementById('lanyard-color-picker');
    if (lanyardRow) {
      lanyardRow.innerHTML = '';
      HH_DATA.lanyardColors.forEach((lc, idx) => {
        const btn = document.createElement('button');
        btn.className = `lanyard-color-btn ${idx === 0 ? 'active' : ''}`;
        btn.style.backgroundColor = lc.color;
        btn.title = lc.label;
        btn.addEventListener('click', () => {
          document.querySelectorAll('.lanyard-color-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.state.lanyardColor = lc.color;
          const strap = document.querySelector('.lanyard-strap');
          if (strap) strap.style.backgroundColor = lc.color;
          window.cyberAudio.playClick();
        });
        lanyardRow.appendChild(btn);
      });
    }

    // 4. Stickers Catalog Grid
    this.renderStickersCatalog('all');

    // 5. PFP Frames Grid
    const pfpFramesGrid = document.getElementById('pfp-frames-grid');
    if (pfpFramesGrid) {
      pfpFramesGrid.innerHTML = '';
      HH_DATA.pfpFrames.forEach((frm, idx) => {
        const btn = document.createElement('button');
        btn.className = `pfp-frame-option-btn ${idx === 0 ? 'active' : ''}`;
        btn.innerHTML = `
          <div class="frame-preview-thumb">${frm.icon}</div>
          <span class="frame-opt-title">${frm.name}</span>
        `;
        btn.addEventListener('click', () => {
          document.querySelectorAll('.pfp-frame-option-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.state.pfpFrameId = frm.id;
          this.renderPfpPreview();
          window.cyberAudio.playClick();
        });
        pfpFramesGrid.appendChild(btn);
      });
    }

    // 6. Filter Presets
    const filtersGrid = document.getElementById('filters-presets-grid');
    if (filtersGrid) {
      filtersGrid.innerHTML = '';
      HH_DATA.filters.forEach((flt, idx) => {
        const btn = document.createElement('button');
        btn.className = `filter-option-btn ${idx === 0 ? 'active' : ''}`;
        btn.innerHTML = `
          <div class="frame-preview-thumb"><i class="fa-solid fa-wand-magic"></i></div>
          <span class="frame-opt-title">${flt.name}</span>
        `;
        btn.addEventListener('click', () => {
          document.querySelectorAll('.filter-option-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.state.pfpFilterId = flt.id;
          this.renderPfpPreview();
          window.cyberAudio.playClick();
        });
        filtersGrid.appendChild(btn);
      });
    }

    // 7. Cyber Accessories
    const accGrid = document.getElementById('accessories-grid');
    if (accGrid) {
      accGrid.innerHTML = '';
      HH_DATA.accessories.forEach((acc, idx) => {
        const btn = document.createElement('button');
        btn.className = `accessory-option-btn ${idx === 0 ? 'active' : ''}`;
        btn.innerHTML = `
          <div class="frame-preview-thumb">${acc.icon}</div>
          <span class="frame-opt-title">${acc.name}</span>
        `;
        btn.addEventListener('click', () => {
          document.querySelectorAll('.accessory-option-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.state.accessoryId = acc.id;
          this.renderPfpPreview();
          window.cyberAudio.playClick();
        });
        accGrid.appendChild(btn);
      });
    }
  }

  // Render Sticker Category
  renderStickersCatalog(category) {
    const grid = document.getElementById('stickers-catalog-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const list = category === 'all' 
      ? HH_DATA.stickers 
      : HH_DATA.stickers.filter(s => s.cat === category);

    list.forEach(stk => {
      const btn = document.createElement('button');
      btn.className = 'sticker-card-btn';
      btn.innerHTML = `
        <span class="sticker-preview-icon">${stk.icon}</span>
        <span class="sticker-name">${stk.name}</span>
      `;
      btn.addEventListener('click', () => {
        this.addStickerToCard(stk);
      });
      grid.appendChild(btn);
    });
  }

  // --------------------------------------------------------------------------
  // BIND USER EVENTS & INTERACTIONS
  // --------------------------------------------------------------------------
  bindEvents() {
    // Mode Switcher (ID Card vs PFP vs Gallery)
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const mode = btn.dataset.mode;
        this.switchMode(mode);
      });
    });

    // Control Deck Tabs
    document.querySelectorAll('.deck-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.deck-tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.deck-tab-pane').forEach(p => p.classList.remove('active'));
        
        btn.classList.add('active');
        const targetId = btn.dataset.deckTab;
        const targetPane = document.getElementById(targetId);
        if (targetPane) targetPane.classList.add('active');
        
        window.cyberAudio.playClick();
      });
    });

    // 3D Tilt Interaction
    this.init3DCardParallax();

    // Flip Pass Button & Spacebar Shortcut
    const flipBtn = document.getElementById('btn-flip-card');
    if (flipBtn) {
      flipBtn.addEventListener('click', () => this.toggleFlip());
    }

    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        this.toggleFlip();
      }
    });

    // Toggle Lanyard
    const lanyardBtn = document.getElementById('btn-toggle-lanyard');
    if (lanyardBtn) {
      lanyardBtn.addEventListener('click', () => {
        this.state.lanyardEnabled = !this.state.lanyardEnabled;
        const lanyardEl = document.getElementById('lanyard-element');
        if (lanyardEl) {
          lanyardEl.classList.toggle('hidden', !this.state.lanyardEnabled);
        }
        lanyardBtn.classList.toggle('active', this.state.lanyardEnabled);
        window.cyberAudio.playClick();
      });
    }

    // Toggle Tilt
    const tiltBtn = document.getElementById('btn-toggle-tilt');
    if (tiltBtn) {
      tiltBtn.addEventListener('click', () => {
        this.state.tiltEnabled = !this.state.tiltEnabled;
        tiltBtn.classList.toggle('active', this.state.tiltEnabled);
        if (!this.state.tiltEnabled) {
          const card = document.getElementById('interactive-card');
          if (card) card.style.transform = this.state.isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg) rotateX(0deg)';
        }
        window.cyberAudio.playClick();
      });
    }

    // Sound Toggle
    const soundBtn = document.getElementById('btn-sound-toggle');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        const muted = window.cyberAudio.toggleMute();
        soundBtn.innerHTML = muted ? '<i class="fa-solid fa-volume-xmark"></i>' : '<i class="fa-solid fa-volume-high"></i>';
        this.showToast(muted ? 'Audio FX Muted' : 'Audio FX Enabled', 'info');
      });
    }

    // Randomize Builder Persona
    const randBtn = document.getElementById('btn-randomize-builder');
    if (randBtn) {
      randBtn.addEventListener('click', () => this.randomizeBuilder());
    }

    // Print Pass
    const printBtn = document.getElementById('btn-print-mode');
    if (printBtn) {
      printBtn.addEventListener('click', () => this.handlePrint());
    }

    // Export High-Res PNG
    const exportBtn = document.getElementById('btn-export-png');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => this.handleExportPNG());
    }

    // Copy to Clipboard
    const copyBtn = document.getElementById('btn-copy-clipboard');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => this.handleCopyClipboard());
    }

    // Save to Hall of Fame
    const saveBtn = document.getElementById('btn-save-gallery');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => this.handleSaveBadge());
    }

    // Copy Shareable Public Link
    const copyLinkBtn = document.getElementById('btn-copy-share-link');
    if (copyLinkBtn) {
      copyLinkBtn.addEventListener('click', () => {
        const shareUrl = window.exportManager.generateShareUrl(this.state);
        navigator.clipboard.writeText(shareUrl).then(() => {
          window.cyberAudio.playSuccess();
          this.showToast('🔗 Public share link copied! Anyone with this link can view your pass.', 'success');
        }).catch(() => {
          prompt('Copy your public share link:', shareUrl);
        });
      });
    }

    // Share to X
    const xBtn = document.getElementById('btn-share-twitter');
    if (xBtn) {
      xBtn.addEventListener('click', () => {
        window.exportManager.shareToTwitter(this.state);
      });
    }

    // Image Upload & Drag-Drop
    const fileInput = document.getElementById('input-avatar-file');
    const dropZone = document.getElementById('avatar-drop-zone');

    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          this.handleImageFile(e.target.files[0]);
        }
      });
    }

    if (dropZone) {
      dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
      });
      dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
      dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          this.handleImageFile(e.dataTransfer.files[0]);
        }
      });
    }

    // Image Adjust Sliders
    this.bindSlider('slider-avatar-zoom', 'val-avatar-zoom', '%', (v) => { this.state.avatarZoom = v; });
    this.bindSlider('slider-avatar-pan-x', 'val-avatar-pan-x', 'px', (v) => { this.state.avatarPanX = v; });
    this.bindSlider('slider-avatar-pan-y', 'val-avatar-pan-y', 'px', (v) => { this.state.avatarPanY = v; });
    this.bindSlider('slider-avatar-rot', 'val-avatar-rot', '°', (v) => { this.state.avatarRot = v; });

    // Profile Input Bindings
    this.bindInput('input-builder-name', (val) => {
      this.state.name = val;
      const el = document.getElementById('card-display-name');
      const sig = document.getElementById('card-back-sig');
      if (el) el.textContent = val || 'Satoshi Dev';
      if (sig) sig.textContent = val || 'Satoshi Dev';
      this.renderPfpPreview();
    });

    this.bindInput('input-builder-handle', (val) => {
      this.state.handle = val;
      const el = document.getElementById('card-display-handle');
      if (el) el.textContent = `@${val || 'satoshigoa'}`;
      this.renderPfpPreview();
    });

    this.bindInput('select-builder-track', (val) => {
      this.state.track = val;
      const el = document.getElementById('card-track-badge');
      if (el) el.textContent = val;
      this.renderPfpPreview();
    });

    this.bindInput('select-builder-role', (val) => {
      this.state.role = val;
      const el = document.getElementById('card-display-role');
      if (el) el.textContent = val + (this.state.builderTitle ? ' // ' + this.state.builderTitle : '');
    });

    this.bindInput('input-builder-title', (val) => {
      this.state.builderTitle = val;
      const el = document.getElementById('card-display-role');
      if (el) el.textContent = this.state.role + (val ? ' // ' + val : '');
      this.renderPfpPreview();
    });

    const rollTitleBtn = document.getElementById('btn-roll-title');
    if (rollTitleBtn) {
      rollTitleBtn.addEventListener('click', () => {
        const titles = HH_DATA.builderTitles || [];
        const randomTitle = titles[Math.floor(Math.random() * titles.length)] || 'Goa Hacker';
        this.state.builderTitle = randomTitle;
        this.syncInputVal('input-builder-title', randomTitle);
        const el = document.getElementById('card-display-role');
        if (el) el.textContent = this.state.role + ' // ' + randomTitle;
        this.updateCardLivePreview();
        this.renderPfpPreview();
        window.cyberAudio.playClick();
        this.showToast(`Rolled Title: ${randomTitle}`, 'info');
      });
    }

    this.bindInput('input-builder-project', (val) => {
      this.state.project = val;
      const el = document.getElementById('card-display-project');
      if (el) el.innerHTML = `<i class="fa-solid fa-laptop-code"></i> ${val || 'Autonomous Agents'}`;
    });

    this.bindInput('input-builder-tagline', (val) => {
      this.state.tagline = val;
      const el = document.getElementById('card-display-tagline');
      if (el) el.textContent = `"${val || 'Building in the Goa sun 🌴⚡'}"`;
    });

    this.bindInput('input-qr-link', (val) => {
      this.state.qrLink = val || 'https://hhgoa.com';
      this.renderCardQR();
    });

    // Team Bindings
    this.bindInput('input-team-name', (val) => {
      this.state.teamState.teamName = val;
      this.renderTeamPreview();
    });

    this.bindInput('select-team-size', (val) => {
      this.state.teamState.teamSize = parseInt(val, 10) || 3;
      this.renderTeammatesInputList();
      this.renderTeamPreview();
    });

    this.bindInput('input-team-project', (val) => {
      this.state.teamState.projectName = val;
      this.renderTeamPreview();
    });

    this.bindInput('input-team-motto', (val) => {
      this.state.teamState.motto = val;
      this.renderTeamPreview();
    });

    // Hologram Toggles
    const checkFoil = document.getElementById('check-holo-foil');
    if (checkFoil) {
      checkFoil.addEventListener('change', (e) => {
        this.state.holoFoil = e.target.checked;
        document.querySelectorAll('.card-hologram-layer').forEach(l => {
          l.style.display = this.state.holoFoil ? 'block' : 'none';
        });
      });
    }

    const checkSparkles = document.getElementById('check-holo-sparkles');
    if (checkSparkles) {
      checkSparkles.addEventListener('change', (e) => {
        this.state.holoSparkles = e.target.checked;
        const spk = document.querySelector('.card-shimmer-sparkles');
        if (spk) spk.style.display = this.state.holoSparkles ? 'block' : 'none';
      });
    }

    const checkScanner = document.getElementById('check-scanner-line');
    if (checkScanner) {
      checkScanner.addEventListener('change', (e) => {
        this.state.scannerLine = e.target.checked;
        const sc = document.querySelector('.avatar-scanner-line');
        if (sc) sc.style.display = this.state.scannerLine ? 'block' : 'none';
      });
    }

    // Sticker Category Tabs
    document.querySelectorAll('.sticker-tab').forEach(t => {
      t.addEventListener('click', () => {
        document.querySelectorAll('.sticker-tab').forEach(b => b.classList.remove('active'));
        t.classList.add('active');
        this.renderStickersCatalog(t.dataset.cat);
      });
    });

    // Clear all stickers
    const clearStkBtn = document.getElementById('btn-clear-all-stickers');
    if (clearStkBtn) {
      clearStkBtn.addEventListener('click', () => {
        this.state.stickers = [];
        this.state.pfpStickers = [];
        this.renderActiveStickersList();
        this.updateCardStickersLayer();
        this.renderPfpPreview();
        this.showToast('All stickers cleared', 'info');
      });
    }

    // Aspect Ratio Selector
    document.querySelectorAll('.aspect-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.aspect-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.state.aspectRatio = btn.dataset.aspect;
        this.renderPfpPreview();
        window.cyberAudio.playClick();
      });
    });

    // Gallery Modal Controls
    const closeGal = document.getElementById('btn-close-gallery');
    if (closeGal) {
      closeGal.addEventListener('click', () => this.toggleGalleryModal(false));
    }

    const modalGal = document.getElementById('modal-gallery');
    if (modalGal) {
      modalGal.addEventListener('click', (e) => {
        if (e.target === modalGal) this.toggleGalleryModal(false);
      });
    }

    const exportAllGal = document.getElementById('btn-export-all-gallery');
    if (exportAllGal) {
      exportAllGal.addEventListener('click', async () => {
        try {
          this.showToast('Exporting Hall of Fame collection...', 'info');
          await window.exportManager.exportAllBadgesZip();
          window.cyberAudio.playSuccess();
          this.showToast('Hall of Fame exported!', 'success');
        } catch (err) {
          console.error(err);
          this.showToast('Export failed: ' + err.message, 'danger');
        }
      });
    }

    const clearGal = document.getElementById('btn-clear-gallery');
    if (clearGal) {
      clearGal.addEventListener('click', () => {
        window.exportManager.clearAllBadges();
        this.renderGalleryModal();
        this.updateGalleryCount();
        this.showToast('Hall of Fame cleared', 'info');
      });
    }
  }

  // --------------------------------------------------------------------------
  // 3D CARD PARALLAX & TILT
  // --------------------------------------------------------------------------
  init3DCardParallax() {
    const scene = document.getElementById('card-3d-scene');
    const card = document.getElementById('interactive-card');
    const holoGlare = document.getElementById('card-holo-glare');

    if (!scene || !card) return;

    scene.addEventListener('mousemove', (e) => {
      if (!this.state.tiltEnabled) return;

      const rect = scene.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -16;
      const rotateY = ((x - centerX) / centerX) * 18;

      const flipBase = this.state.isFlipped ? 180 : 0;
      card.style.transform = `rotateY(${flipBase + rotateY}deg) rotateX(${rotateX}deg)`;

      // Dynamic Holographic Refraction Glare
      if (holoGlare && this.state.holoFoil) {
        const glX = (x / rect.width) * 100;
        const glY = (y / rect.height) * 100;
        holoGlare.style.backgroundPosition = `${glX}% ${glY}%`;
      }
    });

    scene.addEventListener('mouseleave', () => {
      if (!this.state.tiltEnabled) return;
      card.style.transform = this.state.isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg) rotateX(0deg)';
      if (holoGlare) holoGlare.style.backgroundPosition = '50% 50%';
    });
  }

  // Toggle Flip Card (Front / Back)
  toggleFlip() {
    this.state.isFlipped = !this.state.isFlipped;
    const card = document.getElementById('interactive-card');
    if (card) {
      card.classList.toggle('is-flipped', this.state.isFlipped);
      card.style.transform = this.state.isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)';
    }
    window.cyberAudio.playFlip();
  }

  // --------------------------------------------------------------------------
  // MODE SWITCHER
  // --------------------------------------------------------------------------
  switchMode(mode) {
    this.state.mode = mode;
    
    document.querySelectorAll('.mode-btn').forEach(btn => {
      const isAct = btn.dataset.mode === mode;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct);
    });

    const cardScene = document.getElementById('card-3d-scene');
    const pfpScene = document.getElementById('pfp-stage-scene');
    const teamScene = document.getElementById('team-stage-scene');
    const cardControls = document.getElementById('card-stage-controls');
    const pfpControls = document.getElementById('pfp-stage-controls');
    const previewLabel = document.getElementById('preview-mode-label');

    if (mode === 'card') {
      if (cardScene) cardScene.classList.remove('hidden');
      if (pfpScene) pfpScene.classList.add('hidden');
      if (teamScene) teamScene.classList.add('hidden');
      if (cardControls) cardControls.classList.remove('hidden');
      if (pfpControls) pfpControls.classList.add('hidden');
      if (previewLabel) previewLabel.textContent = 'HOLOGRAPHIC ID PASS // INTERACTIVE 3D';
      
      const profTabBtn = document.getElementById('tab-profile-btn');
      if (profTabBtn) profTabBtn.click();
      this.updateCardLivePreview();
    } else if (mode === 'team') {
      if (cardScene) cardScene.classList.add('hidden');
      if (pfpScene) pfpScene.classList.add('hidden');
      if (teamScene) teamScene.classList.remove('hidden');
      if (cardControls) cardControls.classList.add('hidden');
      if (pfpControls) pfpControls.classList.add('hidden');
      if (previewLabel) previewLabel.textContent = 'SQUAD PROOF OF SHIP // COMBINED TEAM FRAME';

      const teamTabBtn = document.getElementById('tab-team-btn');
      if (teamTabBtn) teamTabBtn.click();
      this.renderTeamPreview();
    } else if (mode === 'pfp') {
      if (cardScene) cardScene.classList.add('hidden');
      if (pfpScene) pfpScene.classList.remove('hidden');
      if (teamScene) teamScene.classList.add('hidden');
      if (cardControls) cardControls.classList.add('hidden');
      if (pfpControls) pfpControls.classList.remove('hidden');
      if (previewLabel) previewLabel.textContent = 'SOCIAL PFP FRAME STUDIO // RETINA 2D';
      
      // Auto switch control deck to Frames tab
      const framesTabBtn = document.getElementById('tab-pfp-frames-btn');
      if (framesTabBtn) framesTabBtn.click();

      this.renderPfpPreview();
    } else if (mode === 'gallery') {
      this.toggleGalleryModal(true);
    }

    window.cyberAudio.playClick();
  }

  // --------------------------------------------------------------------------
  // STICKERS & STAMPS MANAGEMENT
  // --------------------------------------------------------------------------
  addStickerToCard(stkData) {
    const isPFP = this.state.mode === 'pfp';
    const newStk = {
      ...stkData,
      instanceId: 'stk_' + Date.now() + Math.random().toString(36).substr(2, 4),
      x: isPFP ? 190 : 180,
      y: isPFP ? 190 : 280,
      scale: 1,
      rot: (Math.random() - 0.5) * 20
    };

    if (isPFP) {
      this.state.pfpStickers.push(newStk);
      this.renderPfpPreview();
    } else {
      this.state.stickers.push(newStk);
      this.updateCardStickersLayer();
    }

    this.renderActiveStickersList();
    window.cyberAudio.playStamp();
    this.showToast(`Stamped ${stkData.name}! Drag to reposition`, 'success');
  }

  updateCardStickersLayer() {
    const layer = document.getElementById('card-stickers-layer');
    if (!layer) return;
    layer.innerHTML = '';

    this.state.stickers.forEach(stk => {
      const el = document.createElement('div');
      el.className = 'card-sticker-item';
      el.style.left = `${stk.x}px`;
      el.style.top = `${stk.y}px`;
      el.style.transform = `translate(-50%, -50%) rotate(${stk.rot}deg) scale(${stk.scale})`;
      el.innerHTML = `
        <span style="font-size: ${stk.isStamp ? '2.4rem' : '2rem'};">${stk.icon}</span>
        ${stk.text ? `<div style="font-family: var(--font-mono); font-size: 0.6rem; font-weight: 800; color: ${stk.color}; text-align: center; text-shadow: 0 2px 4px #000;">${stk.text}</div>` : ''}
      `;

      // Draggable logic
      el.addEventListener('mousedown', (e) => {
        e.stopPropagation();
        this.activeDragSticker = stk;
        const rect = layer.getBoundingClientRect();
        this.dragOffset.x = e.clientX - rect.left - stk.x;
        this.dragOffset.y = e.clientY - rect.top - stk.y;
      });

      layer.appendChild(el);
    });

    // Global drag listener on card
    layer.onmousemove = (e) => {
      if (!this.activeDragSticker) return;
      const rect = layer.getBoundingClientRect();
      this.activeDragSticker.x = Math.max(20, Math.min(rect.width - 20, e.clientX - rect.left - this.dragOffset.x));
      this.activeDragSticker.y = Math.max(20, Math.min(rect.height - 20, e.clientY - rect.top - this.dragOffset.y));
      this.updateCardStickersLayer();
    };

    window.onmouseup = () => {
      this.activeDragSticker = null;
    };
  }

  renderActiveStickersList() {
    const container = document.getElementById('active-stickers-list');
    const countBadge = document.getElementById('stickers-count');
    if (!container) return;

    const list = this.state.mode === 'pfp' ? this.state.pfpStickers : this.state.stickers;
    if (countBadge) countBadge.textContent = list.length;

    if (list.length === 0) {
      container.innerHTML = '<div class="empty-state-text">No stickers attached yet. Click one above!</div>';
      return;
    }

    container.innerHTML = '';
    list.forEach(stk => {
      const chip = document.createElement('div');
      chip.className = 'active-sticker-chip';
      chip.innerHTML = `
        <span>${stk.icon} ${stk.name}</span>
        <button class="remove-sticker-btn" title="Remove Sticker">✕</button>
      `;

      chip.querySelector('.remove-sticker-btn').addEventListener('click', () => {
        if (this.state.mode === 'pfp') {
          this.state.pfpStickers = this.state.pfpStickers.filter(s => s.instanceId !== stk.instanceId);
          this.renderPfpPreview();
        } else {
          this.state.stickers = this.state.stickers.filter(s => s.instanceId !== stk.instanceId);
          this.updateCardStickersLayer();
        }
        this.renderActiveStickersList();
        window.cyberAudio.playClick();
      });

      container.appendChild(chip);
    });
  }

  // --------------------------------------------------------------------------
  // LIVE PREVIEW RENDERING & SYNCS
  // --------------------------------------------------------------------------
  updateCardLivePreview() {
    this.syncAvatarToDOM();
    this.renderCardQR();
    this.updateCardStickersLayer();
    const roleEl = document.getElementById('card-display-role');
    if (roleEl) {
      roleEl.textContent = this.state.role + (this.state.builderTitle ? ' // ' + this.state.builderTitle : '');
    }
  }

  syncAvatarToDOM() {
    const imgEl = document.getElementById('card-avatar-img');
    if (imgEl && this.state.avatarImg.src) {
      imgEl.src = this.state.avatarImg.src;
      imgEl.style.transform = `scale(${this.state.avatarZoom / 100}) translate(${this.state.avatarPanX}px, ${this.state.avatarPanY}px) rotate(${this.state.avatarRot}deg)`;
    }
  }

  renderCardQR() {
    const qrCanvas = document.getElementById('card-qr-canvas');
    if (qrCanvas) {
      window.cardRenderer.renderQRCode(qrCanvas, this.state.qrLink || 'https://hhgoa.com', '#0B6839');
    }
  }

  renderPfpPreview() {
    const canvas = document.getElementById('pfp-render-canvas');
    if (canvas && this.state.mode === 'pfp') {
      window.pfpRenderer.renderPfp(this.state, canvas, this.state.aspectRatio);
    }
  }

  renderTeamPreview() {
    const canvas = document.getElementById('team-render-canvas');
    if (canvas) {
      const activeTheme = HH_DATA.themes.find(t => t.id === this.state.themeId) || HH_DATA.themes[0];
      window.pfpRenderer.renderTeamFrame(this.state.teamState, canvas, activeTheme);
    }
  }

  // --------------------------------------------------------------------------
  // URL STATE RESTORATION (PUBLIC SHAREABLE PASSES)
  // --------------------------------------------------------------------------
  loadStateFromURL() {
    const params = new URLSearchParams(window.location.search);
    if (!params.has('name') && !params.has('handle') && !params.has('title') && !params.has('mode') && !params.has('track')) {
      return false;
    }

    if (params.get('name')) this.state.name = params.get('name');
    if (params.get('handle')) this.state.handle = params.get('handle');
    if (params.get('track')) this.state.track = params.get('track');
    if (params.get('role')) this.state.role = params.get('role');
    if (params.get('title')) this.state.builderTitle = params.get('title');
    if (params.get('project')) this.state.project = params.get('project');
    if (params.get('tagline')) this.state.tagline = params.get('tagline');
    if (params.get('theme')) this.state.themeId = params.get('theme');
    if (params.get('mode')) this.state.mode = params.get('mode');

    // Sync input fields
    this.syncInputVal('input-builder-name', this.state.name);
    this.syncInputVal('input-builder-handle', this.state.handle);
    this.syncInputVal('select-builder-track', this.state.track);
    this.syncInputVal('select-builder-role', this.state.role);
    this.syncInputVal('input-builder-title', this.state.builderTitle);
    this.syncInputVal('input-builder-project', this.state.project);
    this.syncInputVal('input-builder-tagline', this.state.tagline);

    // Sync displays
    const nameEl = document.getElementById('card-display-name');
    if (nameEl) nameEl.textContent = this.state.name;

    const handleEl = document.getElementById('card-display-handle');
    if (handleEl) handleEl.textContent = `@${this.state.handle}`;

    const trackEl = document.getElementById('card-track-badge');
    if (trackEl) trackEl.textContent = this.state.track;

    const roleEl = document.getElementById('card-display-role');
    if (roleEl) roleEl.textContent = this.state.role + (this.state.builderTitle ? ' // ' + this.state.builderTitle : '');

    const projEl = document.getElementById('card-display-project');
    if (projEl) projEl.innerHTML = `<i class="fa-solid fa-laptop-code"></i> ${this.state.project}`;

    const tagEl = document.getElementById('card-display-tagline');
    if (tagEl) tagEl.textContent = `"${this.state.tagline}"`;

    if (this.state.mode && this.state.mode !== 'card') {
      this.switchMode(this.state.mode);
    }

    this.showToast(`🌴 Loaded ${this.state.name}'s Official HH Goa 2026 Pass!`, 'success');
    return true;
  }

  // --------------------------------------------------------------------------
  // RANDOM PERSONA GENERATOR
  // --------------------------------------------------------------------------
  randomizeBuilder() {
    const names = ['Satoshi Dev', 'Aria Chen', 'Vikram Vance', 'Elena Vance', 'Rohan Cyber', 'Zara Matrix', 'Kabir Nova', 'Morjim Hacker'];
    const tracks = ['AI & AGENTS', 'SOLANA & WEB3', 'FULL-STACK & CLOUD', 'HARDWARE & IOT', 'ZERO KNOWLEDGE', 'FOUNDER / VENTURE'];
    const roles = ['CORE BUILDER', 'HACKATHON FINALIST', 'MENTOR & JUDGE', 'SPEAKER / VIP', 'ORGANIZER', 'CYBER NOMAD'];
    const projects = ['Agent Mesh Protocol', 'Solana Pay Goa', 'Zero-Knowledge Vault', 'Autonomous Drone Fleet', 'Beachside AI Compute'];
    const taglines = [
      'Building the decentralized future under the Goa sun 🌴⚡',
      'Heads down. Ship or ship. 4 days of pure velocity 🚀',
      'Less noise, more signal. 247 builders in sync 🥥',
      'Merging zero-knowledge cryptography with autonomous AI mesh'
    ];

    const titles = HH_DATA.builderTitles || ['10x Autonomous Agent Whisperer'];
    this.state.builderTitle = titles[Math.floor(Math.random() * titles.length)];

    this.state.name = names[Math.floor(Math.random() * names.length)];
    this.state.handle = this.state.name.toLowerCase().replace(/[^a-z0-9]/g, '') + '26';
    this.state.track = tracks[Math.floor(Math.random() * tracks.length)];
    this.state.role = roles[Math.floor(Math.random() * roles.length)];
    this.state.project = projects[Math.floor(Math.random() * projects.length)];
    this.state.tagline = taglines[Math.floor(Math.random() * taglines.length)];
    this.state.passId = `#HH-GOA-26-${Math.floor(1000 + Math.random() * 9000)}`;
    this.state.hash = `0x${Math.random().toString(16).substr(2, 4)}...${Math.random().toString(16).substr(2, 4)}`;

    // Sync input fields
    this.syncInputVal('input-builder-name', this.state.name);
    this.syncInputVal('input-builder-handle', this.state.handle);
    this.syncInputVal('select-builder-track', this.state.track);
    this.syncInputVal('select-builder-role', this.state.role);
    this.syncInputVal('input-builder-title', this.state.builderTitle);
    this.syncInputVal('input-builder-project', this.state.project);
    this.syncInputVal('input-builder-tagline', this.state.tagline);

    // Sync displays
    document.getElementById('card-display-name').textContent = this.state.name;
    document.getElementById('card-display-handle').textContent = `@${this.state.handle}`;
    document.getElementById('card-track-badge').textContent = this.state.track;
    document.getElementById('card-display-role').textContent = this.state.role + ' // ' + this.state.builderTitle;
    document.getElementById('card-display-project').innerHTML = `<i class="fa-solid fa-laptop-code"></i> ${this.state.project}`;
    document.getElementById('card-display-tagline').textContent = `"${this.state.tagline}"`;
    document.getElementById('card-display-pass-id').textContent = this.state.passId;
    document.getElementById('card-display-hash').textContent = this.state.hash;
    document.getElementById('card-back-sig').textContent = this.state.name;

    // Pick random avatar
    const randAvatar = HH_DATA.presetAvatars[Math.floor(Math.random() * HH_DATA.presetAvatars.length)];
    const blob = new Blob([randAvatar.svg], { type: 'image/svg+xml' });
    this.state.avatarImg.src = URL.createObjectURL(blob);

    window.cyberAudio.playSuccess();
    this.showToast('Randomized Builder Persona!', 'success');
  }

  // --------------------------------------------------------------------------
  // EXPORT & SAVE HANDLERS
  // --------------------------------------------------------------------------
  async handleExportPNG() {
    this.showToast('Generating Ultra-HD Render...', 'info');
    try {
      let canvas;
      let filename;
      const sanitizedName = (this.state.name || 'BUILDER').toUpperCase().replace(/[^A-Z0-9]/g, '_');

      if (this.state.mode === 'card') {
        canvas = this.state.isFlipped
          ? await window.cardRenderer.renderBackCanvas(this.state)
          : await window.cardRenderer.renderFrontCanvas(this.state);
        filename = `HH_GOA_2026_${sanitizedName}_${this.state.isFlipped ? 'BACK' : 'FRONT'}.png`;
      } else if (this.state.mode === 'team') {
        const activeTheme = HH_DATA.themes.find(t => t.id === this.state.themeId) || HH_DATA.themes[0];
        canvas = await window.pfpRenderer.renderTeamFrame(this.state.teamState, null, activeTheme);
        const teamSanitized = (this.state.teamState.teamName || 'SQUAD').toUpperCase().replace(/[^A-Z0-9]/g, '_');
        filename = `HH_GOA_2026_SQUAD_${teamSanitized}.png`;
      } else {
        canvas = await window.pfpRenderer.renderPfp(this.state, null, this.state.aspectRatio);
        filename = `HH_GOA_2026_PFP_${sanitizedName}.png`;
      }

      await window.exportManager.downloadPNG(canvas, filename);
      window.cyberAudio.playSuccess();
      this.showToast('Downloaded High-Res PNG!', 'success');
    } catch (err) {
      console.error(err);
      this.showToast('Export failed: ' + err.message, 'danger');
    }
  }

  async handleCopyClipboard() {
    try {
      const activeTheme = HH_DATA.themes.find(t => t.id === this.state.themeId) || HH_DATA.themes[0];
      let canvas;
      if (this.state.mode === 'card') {
        canvas = await window.cardRenderer.renderFrontCanvas(this.state);
      } else if (this.state.mode === 'team') {
        canvas = await window.pfpRenderer.renderTeamFrame(this.state.teamState, null, activeTheme);
      } else {
        canvas = await window.pfpRenderer.renderPfp(this.state, null, this.state.aspectRatio);
      }

      await window.exportManager.copyToClipboard(canvas);
      window.cyberAudio.playSuccess();
      this.showToast('Copied High-Res PNG to Clipboard!', 'success');
    } catch (err) {
      console.error(err);
      this.showToast('Clipboard copy failed: ' + err.message, 'danger');
    }
  }

  async handleSaveBadge() {
    try {
      const canvas = await window.cardRenderer.renderFrontCanvas(this.state);
      const thumb = canvas.toDataURL('image/jpeg', 0.85);
      window.exportManager.saveBadge(this.state, thumb);
      this.updateGalleryCount();
      window.cyberAudio.playSuccess();
      this.showToast('Badge archived to Hall of Fame!', 'success');
    } catch (err) {
      console.error(err);
      this.showToast('Save failed: ' + err.message, 'danger');
    }
  }

  async handlePrint() {
    this.showToast('Preparing Print Sheet...', 'info');
    try {
      const frontCanvas = await window.cardRenderer.renderFrontCanvas(this.state);
      const backCanvas = await window.cardRenderer.renderBackCanvas(this.state);
      await window.exportManager.triggerPrint(frontCanvas, backCanvas);
    } catch (err) {
      console.error(err);
      this.showToast('Print preparation failed', 'danger');
    }
  }

  // --------------------------------------------------------------------------
  // HALL OF FAME GALLERY MODAL
  // --------------------------------------------------------------------------
  toggleGalleryModal(open) {
    const modal = document.getElementById('modal-gallery');
    if (!modal) return;
    if (open) {
      this.renderGalleryModal();
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    } else {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }
    window.cyberAudio.playClick();
  }

  renderGalleryModal() {
    const grid = document.getElementById('gallery-items-grid');
    const empty = document.getElementById('gallery-empty-state');
    if (!grid) return;

    const badges = window.exportManager.getSavedBadges();
    if (badges.length === 0) {
      if (empty) empty.style.display = 'flex';
      grid.innerHTML = '';
      return;
    }

    if (empty) empty.style.display = 'none';
    grid.innerHTML = '';

    badges.forEach(b => {
      const card = document.createElement('div');
      card.className = 'gallery-card';
      card.innerHTML = `
        <img src="${b.thumb}" class="gallery-thumb" alt="${b.name}">
        <div class="gallery-info">
          <div class="gallery-name">${b.name} (@${b.handle})</div>
          <div class="gallery-date">${b.track} • ${b.date}</div>
          <div class="gallery-actions">
            <button class="btn-micro btn-load-badge" title="Load this Badge"><i class="fa-solid fa-upload"></i> Load</button>
            <button class="btn-micro btn-danger btn-del-badge" title="Delete"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      `;

      card.querySelector('.btn-load-badge').addEventListener('click', () => {
        this.loadBadgeFromArchive(b);
        this.toggleGalleryModal(false);
        this.showToast(`Loaded ${b.name}'s Badge!`, 'success');
      });

      card.querySelector('.btn-del-badge').addEventListener('click', () => {
        window.exportManager.deleteBadge(b.id);
        this.renderGalleryModal();
        this.updateGalleryCount();
        this.showToast('Badge removed', 'info');
      });

      grid.appendChild(card);
    });
  }

  loadBadgeFromArchive(b) {
    if (b.stateCopy) {
      Object.assign(this.state, b.stateCopy);
      this.syncInputVal('input-builder-name', this.state.name);
      this.syncInputVal('input-builder-handle', this.state.handle);
      this.syncInputVal('select-builder-track', this.state.track);
      this.syncInputVal('select-builder-role', this.state.role);
      this.syncInputVal('input-builder-project', this.state.project);
      this.syncInputVal('input-builder-tagline', this.state.tagline);
      this.updateCardLivePreview();
      this.renderPfpPreview();
    }
  }

  updateGalleryCount() {
    const badge = document.getElementById('gallery-count-badge');
    if (badge) {
      const list = window.exportManager.getSavedBadges();
      badge.textContent = list.length;
    }
  }

  // --------------------------------------------------------------------------
  // UTILITY HELPERS
  // --------------------------------------------------------------------------
  async handleImageFile(file) {
    if (!file) return;

    // Check for iPhone HEIC / HEIF format
    const fileName = (file.name || '').toLowerCase();
    if (fileName.endsWith('.heic') || fileName.endsWith('.heif') || file.type === 'image/heic' || file.type === 'image/heif') {
      this.showToast('Converting iPhone HEIC image...', 'info');
      try {
        if (window.heic2any) {
          const conversionResult = await window.heic2any({
            blob: file,
            toType: 'image/jpeg',
            quality: 0.92
          });
          const convertedBlob = Array.isArray(conversionResult) ? conversionResult[0] : conversionResult;
          const reader = new FileReader();
          reader.onload = (e) => {
            this.state.avatarImg.src = e.target.result;
            this.showToast('iPhone photo converted & loaded!', 'success');
            window.cyberAudio.playSuccess();
          };
          reader.readAsDataURL(convertedBlob);
          return;
        }
      } catch (err) {
        console.warn('HEIC conversion fallback error:', err);
      }
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      this.state.avatarImg.src = e.target.result;
      this.showToast('Photo uploaded successfully!', 'success');
      window.cyberAudio.playSuccess();
    };
    reader.readAsDataURL(file);
  }

  bindSlider(sliderId, valId, suffix, callback) {
    const slider = document.getElementById(sliderId);
    const valDisplay = document.getElementById(valId);
    if (slider) {
      slider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        if (valDisplay) valDisplay.textContent = `${val}${suffix}`;
        callback(val);
        this.updateCardLivePreview();
        this.renderPfpPreview();
      });
    }
  }

  bindInput(inputId, callback) {
    const input = document.getElementById(inputId);
    if (input) {
      input.addEventListener('input', (e) => {
        callback(e.target.value);
        this.updateCardLivePreview();
        this.renderPfpPreview();
      });
    }
  }

  syncInputVal(inputId, val) {
    const input = document.getElementById(inputId);
    if (input && val !== undefined) input.value = val;
  }

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    const icon = type === 'success' ? 'fa-circle-check' : (type === 'danger' ? 'fa-triangle-exclamation' : 'fa-circle-info');
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'toast-out 0.3s ease forwards';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }
}

// Instantiate on DOM Load
window.addEventListener('DOMContentLoaded', () => {
  window.app = new AppController();
  window.app.init();
});
