// Main Game Controller: Profiles (max 5), Organic Meadow Gameplay (60s), Progressive Difficulty & Combo Bonus

(function () {
  const {
    ROUND_DURATION_SEC,
    MAX_PLAYERS,
    STAY_DURATION_MIN_MS,
    STAY_DURATION_MAX_MS,
    SPECIAL_MOLE_STAY_MS,
    SPARROW_SPLAT_DURATION_MS,
    BEAR_CLAW_DURATION_MS,
    HEDGEHOG_STUN_MS,
    BUSH_COUNT,
    GAME_MODES,
    DIFFICULTY_PHASES,
    COMBO_TIERS,
    AVATARS,
    HAMMERS,
    SEASONS,
    CRITTERS,
    ACHIEVEMENTS,
  } = window.GAME_CONFIG;

  // ==================== STATE ====================
  let currentProfile = null;
  let selectedAvatarId = AVATARS[0].id;
  let selectedModeId = GAME_MODES[0].id;
  let currentShopTab = 'hammers';
  let previewCosmicSkin = 'indigo';
  let activeSeasonId = 'summer';
  let isPlaying = false;
  let timeLeftSec = ROUND_DURATION_SEC;
  let elapsedSec = 0;
  let survivalLives = 3;
  let bossSpawned = false;
  let chaosFeverActive = false;
  let timerIntervalId = null;
  let spawnerTimeoutId = null;
  let toastTimeoutId = null;
  let stunTimeoutId = null;
  let modeEventTimeoutId = null;
  let touchHammerHideId = null;
  let stunnedUntil = 0;

  // Per-round stats
  let roundStats = {
    goldDelta: 0,
    molesHit: 0,
    specialHit: 0,
    bossDefeated: false,
    comboBonusGold: 0,
    wrongHit: 0,
    wrongGoldLost: 0,
    combo: 0,
    bestCombo: 0,
  };

  // Organically scattered bush slots state
  const bushStates = [];

  // ==================== DOM REFS ====================
  const screens = {
    profiles: document.getElementById('screen-profiles'),
    hub: document.getElementById('screen-hub'),
    game: document.getElementById('screen-game'),
  };

  const els = {
    fxCanvas: document.getElementById('fx-canvas'),
    hammerCursor: document.getElementById('hammer-cursor'),
    hammerCursorInner: document.getElementById('hammer-cursor-inner'),
    hammerStunIcon: document.getElementById('hammer-stun-icon'),
    toast: document.getElementById('toast'),

    // Profiles screen
    profilesGrid: document.getElementById('profiles-grid'),
    profileCountBadge: document.getElementById('profile-count-badge'),
    createBox: document.getElementById('create-player-box'),
    inputPlayerName: document.getElementById('input-player-name'),
    avatarPicker: document.getElementById('avatar-picker'),
    createError: document.getElementById('create-error'),
    btnCancelCreate: document.getElementById('btn-cancel-create'),
    btnConfirmCreate: document.getElementById('btn-confirm-create'),

    // Hub screen
    hubAvatar: document.getElementById('hub-avatar'),
    hubPlayerName: document.getElementById('hub-player-name'),
    hubPlayerBest: document.getElementById('hub-player-best'),
    hubGold: document.getElementById('hub-gold'),
    hubHammerIcon: document.getElementById('hub-hammer-icon'),
    hubHammerName: document.getElementById('hub-hammer-name'),
    hubHammerFx: document.getElementById('hub-hammer-fx'),
    hubSeasonTag: document.getElementById('hub-season-tag'),
    modePickerGrid: document.getElementById('mode-picker-grid'),
    modeDescText: document.getElementById('mode-desc-text'),
    shopAffordDot: document.getElementById('shop-afford-dot'),
    btnHubSound: document.getElementById('btn-hub-sound'),
    btnSwitchPlayer: document.getElementById('btn-switch-player'),
    btnStartGame: document.getElementById('btn-start-game'),
    btnOpenShop: document.getElementById('btn-open-shop'),
    btnOpenStats: document.getElementById('btn-open-stats'),

    // Game screen
    gameAvatar: document.getElementById('game-avatar'),
    gamePlayerName: document.getElementById('game-player-name'),
    hudGoldPill: document.getElementById('hud-gold-pill'),
    gameTotalGold: document.getElementById('game-total-gold'),
    gameRoundGold: document.getElementById('game-round-gold'),
    gameModeChip: document.getElementById('game-mode-chip'),
    gameTimerPill: document.getElementById('game-timer-pill'),
    gameTimer: document.getElementById('game-timer'),
    gameLivesPill: document.getElementById('game-lives-pill'),
    gameHammerMini: document.getElementById('game-hammer-mini'),
    gameHammerLabel: document.getElementById('game-hammer-label'),
    btnGameSound: document.getElementById('btn-game-sound'),
    btnQuitGame: document.getElementById('btn-quit-game'),
    meadowBoard: document.getElementById('meadow-board'),
    bushGrid: document.getElementById('bush-grid'),
    comboBadge: document.getElementById('combo-badge'),
    comboText: document.getElementById('combo-text'),
    modeEventBadge: document.getElementById('mode-event-badge'),
    stunBadge: document.getElementById('stun-badge'),
    splatLayer: document.getElementById('splat-layer'),

    // Modals
    modalShop: document.getElementById('modal-shop'),
    shopGold: document.getElementById('shop-gold'),
    shopGrid: document.getElementById('shop-grid'),
    tabShopHammers: document.getElementById('tab-shop-hammers'),
    tabShopSeasons: document.getElementById('tab-shop-seasons'),
    btnCloseShop: document.getElementById('btn-close-shop'),

    modalStats: document.getElementById('modal-stats'),
    statsPlayerSubtitle: document.getElementById('stats-player-subtitle'),
    statsNumbersGrid: document.getElementById('stats-numbers-grid'),
    achCountPill: document.getElementById('ach-count-pill'),
    achievementsGrid: document.getElementById('achievements-grid'),
    btnCloseStats: document.getElementById('btn-close-stats'),

    modalSummary: document.getElementById('modal-summary'),
    summaryModeTag: document.getElementById('summary-mode-tag'),
    summaryTitle: document.getElementById('summary-title'),
    summaryRecordBadge: document.getElementById('summary-record-badge'),
    summaryRoundGold: document.getElementById('summary-round-gold'),
    summaryTotalGold: document.getElementById('summary-total-gold'),
    sumMoles: document.getElementById('sum-moles'),
    sumBestCombo: document.getElementById('sum-best-combo'),
    sumStat3Label: document.getElementById('sum-stat3-label'),
    sumWrong: document.getElementById('sum-wrong'),
    summaryNewAch: document.getElementById('summary-new-ach'),
    btnPlayAgain: document.getElementById('btn-play-again'),
    btnSummaryShop: document.getElementById('btn-summary-shop'),
    btnSummaryHub: document.getElementById('btn-summary-hub'),
  };

  // ==================== HELPERS ====================
  function goldCoinHTML() {
    return window.GameSprites.getGoldCoinSVG();
  }

  function withGoldCoin(text) {
    return String(text).replace(/🪙/g, goldCoinHTML());
  }

  function upgradeStaticCoins() {
    document.querySelectorAll('.coin-icon, .score-tag, #summary-round-gold, #summary-total-gold').forEach((el) => {
      if (el.innerHTML.includes('🪙')) {
        el.innerHTML = withGoldCoin(el.innerHTML);
      }
    });
  }

  function getAvatar(avatarId) {
    return AVATARS.find((a) => a.id === avatarId) || AVATARS[0];
  }

  function getHammer(hammerId) {
    return HAMMERS.find((h) => h.id === hammerId) || HAMMERS[0];
  }

  function getHammerVariant(hammerId) {
    if (hammerId !== 'cosmic') return null;
    return currentProfile?.cosmicStyle === 'obsidian' ? 'obsidian' : 'indigo';
  }

  function getSeason(seasonId) {
    return SEASONS.find((s) => s.id === seasonId) || SEASONS[0];
  }

  function getMode(modeId) {
    return GAME_MODES.find((m) => m.id === modeId) || GAME_MODES[0];
  }

  function applySeasonTheme(seasonId) {
    const season = getSeason(seasonId);
    activeSeasonId = season.id;
    SEASONS.forEach((s) => document.body.classList.remove(`season-${s.id}`));
    document.body.classList.add(`season-${season.id}`);
    window.FXEngine.setSeason(season.id);

    const clusters = document.querySelectorAll('.meadow-decor .flower-cluster');
    clusters.forEach((node, idx) => {
      node.textContent = season.decorEmojis[idx % season.decorEmojis.length];
    });

    bushStates.forEach((bush, idx) => {
      const front = bush.slotEl.querySelector('.bush-front');
      if (front) {
        front.innerHTML = window.GameSprites.getBushFrontSVG(idx, season.id);
      }
    });
  }

  function getCurrentPhase() {
    if (selectedModeId === 'blitz') {
      return {
        spawnDelayMin: 240,
        spawnDelayMax: 440,
        maxSimultaneous: 6,
        stayMinMs: 1850,
        stayMaxMs: 2450,
        specialStayMs: 1400,
        weights: {
          mole: 44,
          special_mole: 18,
          bear: 10,
          sparrow: 10,
          hedgehog: 9,
          bee: 9,
        },
      };
    }

    if (selectedModeId === 'survival') {
      const tier = Math.min(4, Math.floor(elapsedSec / 18));
      const stayScale = Math.max(0.58, 1 - tier * 0.1);
      return {
        spawnDelayMin: Math.max(250, 520 - tier * 65),
        spawnDelayMax: Math.max(460, 860 - tier * 95),
        maxSimultaneous: Math.min(6, 3 + Math.floor(elapsedSec / 22)),
        stayMinMs: Math.round(STAY_DURATION_MIN_MS * stayScale),
        stayMaxMs: Math.round(STAY_DURATION_MAX_MS * stayScale),
        specialStayMs: Math.max(1300, Math.round(SPECIAL_MOLE_STAY_MS * stayScale)),
        weights: tier === 0
          ? { mole: 48, special_mole: 10, bear: 18, sparrow: 18, hedgehog: 0, bee: 0 }
          : tier === 1
          ? { mole: 40, special_mole: 10, bear: 14, sparrow: 14, hedgehog: 12, bee: 10 }
          : { mole: 32, special_mole: 9, bear: 14, sparrow: 14, hedgehog: 16, bee: 15 },
      };
    }

    if (selectedModeId === 'golden_hunt') {
      return {
        spawnDelayMin: 340,
        spawnDelayMax: 590,
        maxSimultaneous: 5,
        stayMinMs: 2400,
        stayMaxMs: 3100,
        specialStayMs: 1800,
        weights: {
          mole: 14,
          special_mole: 36,
          bear: 6,
          sparrow: 24,
          hedgehog: 0,
          bee: 20,
        },
      };
    }

    if (selectedModeId === 'chaos' && chaosFeverActive) {
      return {
        spawnDelayMin: 210,
        spawnDelayMax: 350,
        maxSimultaneous: 6,
        stayMinMs: 2000,
        stayMaxMs: 2700,
        specialStayMs: 1600,
        weights: {
          mole: 58,
          special_mole: 28,
          bear: 4,
          sparrow: 4,
          hedgehog: 3,
          bee: 3,
        },
      };
    }

    // Classic, Chaos (non-fever), and Boss base phases
    let activePhase = DIFFICULTY_PHASES[0];
    for (const phase of DIFFICULTY_PHASES) {
      if (elapsedSec >= phase.startSec) {
        activePhase = phase;
      }
    }
    return activePhase;
  }

  function showModeEventBadge(text, variantClass = '', durationMs = 2200) {
    if (!els.modeEventBadge) return;
    els.modeEventBadge.innerHTML = withGoldCoin(text);
    els.modeEventBadge.classList.remove('hidden', 'event-boss', 'event-fever');
    if (variantClass) els.modeEventBadge.classList.add(variantClass);
    clearTimeout(modeEventTimeoutId);
    if (durationMs > 0) {
      modeEventTimeoutId = setTimeout(() => {
        els.modeEventBadge.classList.add('hidden');
      }, durationMs);
    }
  }

  function hideModeEventBadge() {
    clearTimeout(modeEventTimeoutId);
    if (els.modeEventBadge) {
      els.modeEventBadge.classList.add('hidden');
      els.modeEventBadge.classList.remove('event-boss', 'event-fever');
    }
  }

  function getComboTier(combo) {
    for (const tier of COMBO_TIERS) {
      if (combo >= tier.minCombo) return tier;
    }
    return null;
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimeoutId);
    toastTimeoutId = setTimeout(() => {
      els.toast.classList.add('hidden');
    }, 2600);
  }

  function switchScreen(name) {
    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle('active', key === name);
    });
    if (name !== 'game') {
      els.hammerCursor.classList.add('hidden');
    }
    window.FXEngine.resize();
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function syncSoundButtons() {
    const icon = window.SoundFX.isMuted() ? '🔇' : '🔊';
    els.btnHubSound.textContent = icon;
    els.btnGameSound.textContent = icon;
  }

  // ==================== INIT ====================
  function init() {
    window.FXEngine.init(els.fxCanvas);
    upgradeStaticCoins();
    populateLegendSprites();
    buildAvatarPicker();
    buildModePicker();
    buildMeadowBushes();
    applySeasonTheme('summer');
    bindEvents();
    renderProfilesScreen();
  }

  function buildModePicker() {
    if (!els.modePickerGrid) return;
    els.modePickerGrid.innerHTML = '';
    GAME_MODES.forEach((mode) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mode-btn' + (mode.id === selectedModeId ? ' active' : '');
      btn.style.setProperty('--mode-accent', mode.accent);
      btn.dataset.modeId = mode.id;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(mode.id === selectedModeId));
      btn.innerHTML = `
        <div class="mode-btn-top">
          <span class="mode-btn-icon">${mode.icon}</span>
          <span class="mode-btn-tag">${mode.tag}</span>
        </div>
        <span class="mode-btn-name">${mode.name}</span>
      `;
      btn.addEventListener('click', () => {
        window.SoundFX.playClick();
        selectedModeId = mode.id;
        syncModePickerUI();
      });
      els.modePickerGrid.appendChild(btn);
    });
    syncModePickerUI();
  }

  function syncModePickerUI() {
    const mode = getMode(selectedModeId);
    if (els.modePickerGrid) {
      els.modePickerGrid.querySelectorAll('.mode-btn').forEach((btn) => {
        const isActive = btn.dataset.modeId === mode.id;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-checked', String(isActive));
      });
    }
    if (els.modeDescText) {
      els.modeDescText.innerHTML = withGoldCoin(mode.shortDesc);
    }
    if (els.btnStartGame) {
      const timeLabel = mode.durationSec > 0 ? formatTime(mode.durationSec) : '3 ❤️';
      els.btnStartGame.innerHTML = `<span>${mode.icon}</span> Chơi ${mode.name} (${timeLabel})`;
    }
  }

  function populateLegendSprites() {
    document.querySelectorAll('[data-sprite]').forEach((node) => {
      node.innerHTML = window.GameSprites.getCritterSVG(node.dataset.sprite, false);
    });
  }

  function buildAvatarPicker() {
    els.avatarPicker.innerHTML = '';
    AVATARS.forEach((av) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avatar-option' + (av.id === selectedAvatarId ? ' selected' : '');
      btn.innerHTML = `<span style="font-size:1.35rem">${av.emoji}</span><span>${av.name}</span>`;
      btn.addEventListener('click', () => {
        window.SoundFX.playClick();
        selectedAvatarId = av.id;
        els.avatarPicker.querySelectorAll('.avatar-option').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
      els.avatarPicker.appendChild(btn);
    });
  }

  function buildMeadowBushes() {
    els.bushGrid.innerHTML = '';
    bushStates.length = 0;

    for (let i = 0; i < BUSH_COUNT; i++) {
      const slot = document.createElement('div');
      slot.className = 'bush-slot';
      slot.dataset.index = String(i);
      slot.innerHTML = `
        <div class="boss-hp-bar hidden">
          <div class="boss-hp-fill"></div>
          <span class="boss-hp-text"></span>
        </div>
        <div class="bush-back-leaves"></div>
        <div class="bush-back"></div>
        <div class="critter-stage">
          <div class="critter-wrap"></div>
        </div>
        <div class="bush-front">${window.GameSprites.getBushFrontSVG(i)}</div>
        <div class="bush-timer-track"><div class="bush-timer-fill"></div></div>
      `;

      const critterWrap = slot.querySelector('.critter-wrap');
      const timerFill = slot.querySelector('.bush-timer-fill');
      const bossHpBar = slot.querySelector('.boss-hp-bar');
      const bossHpFill = slot.querySelector('.boss-hp-fill');
      const bossHpText = slot.querySelector('.boss-hp-text');

      const state = {
        index: i,
        slotEl: slot,
        critterEl: critterWrap,
        timerFillEl: timerFill,
        bossHpBarEl: bossHpBar,
        bossHpFillEl: bossHpFill,
        bossHpTextEl: bossHpText,
        active: false,
        whacked: false,
        critterType: null,
        hp: 1,
        maxHp: 1,
        hideTimeout: null,
        clearTimeout: null,
        timerAnim: null,
      };

      // Whack on pointerdown for crisp zero-latency response!
      slot.addEventListener('pointerdown', (e) => {
        if (!isPlaying) return;
        e.stopPropagation();
        handleBoardClick(e.clientX, e.clientY, state, e.pointerType === 'touch');
      });

      bushStates.push(state);
      els.bushGrid.appendChild(slot);
    }

    randomizeBushLayout();
  }

  // Rule 4: Place grass bushes organically & randomly across the meadow with no grid pattern!
  function randomizeBushLayout() {
    const positions = [];
    const boardWidth = els.meadowBoard ? els.meadowBoard.clientWidth : window.innerWidth;
    const isNarrow = boardWidth < 560;

    const minX = isNarrow ? 15 : 11;
    const maxX = isNarrow ? 85 : 89;
    const minY = isNarrow ? 16 : 22;
    const maxY = isNarrow ? 88 : 85;

    // Elliptical minimum clearance (% of board width/height) tuned for both desktop & portrait mobile
    const rx = isNarrow ? 23.5 : 18.5;
    const ry = isNarrow ? 16.5 : 23.5;

    for (let i = 0; i < BUSH_COUNT; i++) {
      let placed = null;

      for (let relax = 0; relax < 4 && !placed; relax++) {
        const curRx = rx - relax * 2.3;
        const curRy = ry - relax * 2.0;

        for (let attempt = 0; attempt < 180; attempt++) {
          const x = minX + Math.random() * (maxX - minX);
          const y = minY + Math.random() * (maxY - minY);

          const overlaps = positions.some((p) => {
            const dx = (x - p.x) / curRx;
            const dy = (y - p.y) / curRy;
            return dx * dx + dy * dy < 1;
          });

          if (!overlaps) {
            placed = { x, y };
            break;
          }
        }
      }

      if (!placed) {
        placed = {
          x: minX + Math.random() * (maxX - minX),
          y: minY + Math.random() * (maxY - minY),
        };
      }

      positions.push(placed);
    }

    bushStates.forEach((bush, idx) => {
      const pos = positions[idx];
      const depthRatio = (pos.y - minY) / (maxY - minY);
      const naturalScale = (0.86 + depthRatio * 0.18 + (Math.random() - 0.5) * 0.04).toFixed(3);

      bush.slotEl.style.left = `${pos.x.toFixed(2)}%`;
      bush.slotEl.style.top = `${pos.y.toFixed(2)}%`;
      bush.slotEl.style.zIndex = String(Math.round(pos.y));
      bush.slotEl.style.setProperty('--bush-scale', naturalScale);
    });
  }

  // ==================== PROFILES SCREEN ====================
  function renderProfilesScreen() {
    const profiles = window.ProfileStorage.loadAll();
    els.profileCountBadge.textContent = `${profiles.length} / ${MAX_PLAYERS} người chơi`;
    els.profilesGrid.innerHTML = '';

    profiles.forEach((p) => {
      const av = getAvatar(p.avatarId);
      const card = document.createElement('div');
      card.className = 'profile-slot';
      card.innerHTML = `
        <button class="btn-delete-slot" title="Xóa nhân vật">🗑️</button>
        <div class="avatar-circle" style="background:${av.bg}">${av.emoji}</div>
        <div class="slot-name"></div>
        <div class="slot-meta">
          <span class="slot-gold">${goldCoinHTML()} ${p.gold} vàng</span>
          <span>🏆 Kỷ lục: ${p.stats.bestRoundGold} vàng</span>
          <span>🔨 Búa: ${p.ownedHammers.length}/${HAMMERS.length}</span>
        </div>
        <div class="slot-play-hint">Chọn chơi ▶</div>
      `;
      card.querySelector('.slot-name').textContent = p.name;

      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-delete-slot')) return;
        window.SoundFX.playClick();
        selectProfile(p.id);
      });

      card.querySelector('.btn-delete-slot').addEventListener('click', (e) => {
        e.stopPropagation();
        const confirmed = window.confirm(`Bạn có chắc muốn xóa nhân vật "${p.name}" cùng toàn bộ vàng và thành tích?`);
        if (confirmed) {
          window.SoundFX.playClick();
          window.ProfileStorage.deleteProfile(p.id);
          renderProfilesScreen();
          showToast(`Đã xóa nhân vật "${p.name}".`);
        }
      });

      els.profilesGrid.appendChild(card);
    });

    if (profiles.length < MAX_PLAYERS) {
      const emptyCard = document.createElement('div');
      emptyCard.className = 'profile-slot empty-slot';
      emptyCard.innerHTML = `
        <div class="empty-plus">+</div>
        <strong style="font-family:var(--font-display); color:#15803d; font-size:1.05rem;">Tạo nhân vật mới</strong>
        <span style="font-size:0.82rem; color:#4b5563; font-weight:700;">Còn ${MAX_PLAYERS - profiles.length} ô trống</span>
      `;
      emptyCard.addEventListener('click', () => {
        window.SoundFX.playClick();
        openCreateForm();
      });
      els.profilesGrid.appendChild(emptyCard);
    }

    if (profiles.length === 0) {
      openCreateForm();
    } else {
      els.createBox.classList.add('hidden');
    }
  }

  function openCreateForm() {
    els.createBox.classList.remove('hidden');
    els.createError.classList.add('hidden');
    els.inputPlayerName.value = '';
    els.inputPlayerName.focus();
  }

  function handleCreateProfile() {
    const res = window.ProfileStorage.createProfile(els.inputPlayerName.value, selectedAvatarId);
    if (!res.ok) {
      els.createError.textContent = res.error;
      els.createError.classList.remove('hidden');
      return;
    }
    window.SoundFX.playBuySuccess();
    els.createBox.classList.add('hidden');
    showToast(`Chào mừng ${res.profile.name}! Bạn được tặng Búa Gỗ Cơ Bản 🔨`);
    selectProfile(res.profile.id);
  }

  function selectProfile(profileId) {
    currentProfile = window.ProfileStorage.getProfile(profileId);
    if (!currentProfile) return;
    selectedModeId = 'classic';
    applySeasonTheme(currentProfile.equippedSeason || 'summer');
    renderHubScreen();
    switchScreen('hub');
  }

  // ==================== HUB SCREEN ====================
  function renderHubScreen() {
    if (!currentProfile) return;
    currentProfile = window.ProfileStorage.getProfile(currentProfile.id) || currentProfile;
    const av = getAvatar(currentProfile.avatarId);
    const hammer = getHammer(currentProfile.equippedHammer);
    const season = getSeason(currentProfile.equippedSeason);

    applySeasonTheme(season.id);
    window.FXEngine.setCosmicStyle(currentProfile.cosmicStyle || 'indigo');

    els.hubAvatar.textContent = av.emoji;
    els.hubAvatar.style.background = av.bg;
    els.hubPlayerName.textContent = currentProfile.name;
    els.hubPlayerBest.textContent = `Kỷ lục: ${currentProfile.stats.bestRoundGold} vàng/màn • ${currentProfile.stats.gamesPlayed} màn đã chơi`;
    els.hubGold.textContent = currentProfile.gold;

    els.hubHammerIcon.innerHTML = window.GameSprites.getHammerSVG(hammer.id, '', getHammerVariant(hammer.id));
    els.hubHammerName.textContent = hammer.name;
    els.hubHammerFx.textContent = `Hiệu ứng: ${hammer.effectLabel}`;
    els.hubSeasonTag.textContent = `${season.icon} Cảnh vật: ${season.shortName}`;

    const canAffordHammer = HAMMERS.some(
      (h) => !currentProfile.ownedHammers.includes(h.id) && currentProfile.gold >= h.price
    );
    const canAffordSeason = SEASONS.some(
      (s) => !currentProfile.ownedSeasons.includes(s.id) && currentProfile.gold >= s.price
    );
    const cosmicCfg = getHammer('cosmic');
    const canAffordExtraCosmicSkin =
      currentProfile.ownedHammers.includes('cosmic') &&
      (currentProfile.ownedCosmicSkins || []).length < 2 &&
      currentProfile.gold >= (cosmicCfg.extraSkinPrice || 1100);
    els.shopAffordDot.classList.toggle(
      'hidden',
      !(canAffordHammer || canAffordSeason || canAffordExtraCosmicSkin)
    );
    syncModePickerUI();
  }

  // ==================== GAMEPLAY ====================
  function startRound() {
    if (!currentProfile) return;
    window.SoundFX.playClick();
    closeAllModals();

    const mode = getMode(selectedModeId);
    isPlaying = true;
    elapsedSec = 0;
    timeLeftSec = mode.durationSec > 0 ? mode.durationSec : 0;
    survivalLives = mode.maxLives || 3;
    bossSpawned = false;
    chaosFeverActive = false;
    clearHammerStun();
    clearSplats();
    hideModeEventBadge();
    els.meadowBoard.classList.remove('chaos-fever', 'chaos-shuffling');

    roundStats = {
      goldDelta: 0,
      molesHit: 0,
      specialHit: 0,
      bossDefeated: false,
      comboBonusGold: 0,
      wrongHit: 0,
      wrongGoldLost: 0,
      combo: 0,
      bestCombo: 0,
    };

    resetAllBushes();

    const av = getAvatar(currentProfile.avatarId);
    const hammer = getHammer(currentProfile.equippedHammer);

    els.gameAvatar.textContent = av.emoji;
    els.gamePlayerName.textContent = currentProfile.name;
    els.gameModeChip.textContent = `${mode.icon} ${mode.name}`;
    els.gameLivesPill.classList.toggle('hidden', mode.id !== 'survival');
    els.gameHammerMini.innerHTML = window.GameSprites.getHammerSVG(hammer.id, '', getHammerVariant(hammer.id));
    els.gameHammerLabel.textContent = hammer.shortName;
    els.hammerCursorInner.innerHTML = window.GameSprites.getHammerSVG(hammer.id, '', getHammerVariant(hammer.id));

    updateGameHUD();
    updateComboBadge();
    els.gameTimerPill.classList.remove('urgent');

    switchScreen('game');
    // Randomize bush layout AFTER game screen is visible so clientWidth reflects mobile/desktop accurately
    randomizeBushLayout();

    clearInterval(timerIntervalId);
    timerIntervalId = setInterval(() => {
      if (!isPlaying) return;
      elapsedSec += 1;

      if (mode.id === 'survival') {
        updateGameHUD();
        return;
      }

      timeLeftSec -= 1;
      updateGameHUD();

      // Chaos mode: shuffle bushes every 15s + Fever storm in last 10s!
      if (mode.id === 'chaos') {
        if (
          mode.shuffleIntervalSec &&
          elapsedSec % mode.shuffleIntervalSec === 0 &&
          timeLeftSec > 3
        ) {
          triggerChaosShuffle();
        }
        if (timeLeftSec === mode.feverLastSec && !chaosFeverActive) {
          chaosFeverActive = true;
          els.meadowBoard.classList.add('chaos-fever');
          window.SoundFX.playFeverStart();
          showModeEventBadge('🔥 BÃO CHUỘT FEVER! Đập xả láng!', 'event-fever', 0);
        }
      }

      // Boss mode: summon Giant King Mole at 20s left!
      if (mode.id === 'boss' && !bossSpawned && timeLeftSec <= mode.bossTriggerLeftSec && timeLeftSec > 4) {
        spawnBossKingMole();
      }

      if (timeLeftSec <= 10 && timeLeftSec > 0) {
        els.gameTimerPill.classList.add('urgent');
        window.SoundFX.playTick();
      }
      if (timeLeftSec <= 0) {
        finishRound(true);
      }
    }, 1000);

    // Pop up initial critters right away
    spawnOneCritter();
    setTimeout(() => {
      if (isPlaying) spawnOneCritter();
    }, 450);

    scheduleNextSpawn();
  }

  function triggerChaosShuffle() {
    window.SoundFX.playShuffle();
    els.meadowBoard.classList.add('chaos-shuffling');
    randomizeBushLayout();
    showModeEventBadge('🌪️ Khóm cỏ đổi chỗ!', '', 1600);
    setTimeout(() => {
      els.meadowBoard.classList.remove('chaos-shuffling');
    }, 580);
  }

  function spawnBossKingMole() {
    if (bossSpawned || !isPlaying) return;
    bossSpawned = true;
    const mode = getMode('boss');
    const maxHp = mode.bossMaxHp || 7;
    const stayDuration = mode.bossStayMs || 9500;

    // Pick a free bush closest to center, or force-clear the closest-to-center bush
    const sorted = [...bushStates].sort((a, b) => {
      const ax = parseFloat(a.slotEl.style.left) || 50;
      const ay = parseFloat(a.slotEl.style.top) || 50;
      const bx = parseFloat(b.slotEl.style.left) || 50;
      const by = parseFloat(b.slotEl.style.top) || 50;
      return Math.hypot(ax - 50, ay - 52) - Math.hypot(bx - 50, by - 52);
    });
    const bush = sorted.find((b) => !b.active) || sorted[0];

    clearBushTimers(bush);
    bush.active = true;
    bush.whacked = false;
    bush.critterType = 'king_mole';
    bush.hp = maxHp;
    bush.maxHp = maxHp;

    bush.critterEl.innerHTML = window.GameSprites.getCritterSVG('king_mole', false);
    bush.critterEl.classList.add('idle-bob');
    bush.slotEl.classList.remove('whacked', 'boss-hit-bounce');
    bush.slotEl.classList.add('active', 'rustle', 'boss-slot');
    setTimeout(() => bush.slotEl.classList.remove('rustle'), 280);

    updateBossHpUI(bush);

    if (bush.timerAnim) bush.timerAnim.cancel();
    bush.timerFillEl.style.background = '#f97316';
    bush.timerAnim = bush.timerFillEl.animate(
      [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
      { duration: stayDuration, easing: 'linear', fill: 'forwards' }
    );

    window.SoundFX.playBossAppear();
    showModeEventBadge(`👑 CHUỘT VUA XUẤT HIỆN! Đập ${maxHp} nhát!`, 'event-boss', 3200);

    bush.hideTimeout = setTimeout(() => {
      if (bush.active && bush.critterType === 'king_mole' && bush.hp > 0) {
        showModeEventBadge('👑 Chuột Vua đã trốn mất!', '', 1600);
        hideBush(bush);
      }
    }, stayDuration);
  }

  function updateBossHpUI(bush) {
    if (!bush.bossHpBarEl) return;
    const pct = Math.max(0, (bush.hp / bush.maxHp) * 100);
    bush.bossHpBarEl.classList.remove('hidden');
    bush.bossHpFillEl.style.width = `${pct}%`;
    bush.bossHpTextEl.textContent = `👑 ${bush.hp}/${bush.maxHp}`;
  }

  function updateGameHUD() {
    const mode = getMode(selectedModeId);
    els.gameTotalGold.textContent = currentProfile.gold;
    const sign = roundStats.goldDelta >= 0 ? '+' : '';
    els.gameRoundGold.textContent = `Màn này: ${sign}${roundStats.goldDelta}`;
    els.gameRoundGold.classList.toggle('negative', roundStats.goldDelta < 0);

    if (mode.id === 'survival') {
      els.gameTimer.textContent = formatTime(elapsedSec);
      const maxLives = mode.maxLives || 3;
      const alive = Math.max(0, survivalLives);
      els.gameLivesPill.textContent = '❤️'.repeat(alive) + '🖤'.repeat(maxLives - alive);
    } else {
      els.gameTimer.textContent = formatTime(Math.max(0, timeLeftSec));
    }
  }

  function updateComboBadge() {
    const combo = roundStats.combo;
    els.comboBadge.classList.remove('tier-0', 'tier-1', 'tier-2', 'tier-3', 'tier-4', 'combo-pop');
    if (combo < 2) {
      els.comboBadge.classList.add('hidden');
      return;
    }
    const tier = getComboTier(combo);
    if (tier) {
      els.comboText.textContent = `${tier.icon} Combo x${combo}`;
      els.comboBadge.classList.add(tier.tierClass);
    } else {
      els.comboText.textContent = `Combo x${combo}`;
      els.comboBadge.classList.add('tier-0');
    }
    els.comboBadge.classList.remove('hidden');
    void els.comboBadge.offsetWidth;
    els.comboBadge.classList.add('combo-pop');
  }

  function bumpGoldHUD() {
    els.hudGoldPill.classList.remove('bump');
    void els.hudGoldPill.offsetWidth;
    els.hudGoldPill.classList.add('bump');
  }

  function scheduleNextSpawn() {
    if (!isPlaying) return;
    const phase = getCurrentPhase();
    const delay =
      phase.spawnDelayMin + Math.random() * (phase.spawnDelayMax - phase.spawnDelayMin);

    spawnerTimeoutId = setTimeout(() => {
      if (!isPlaying) return;
      const activeCount = bushStates.filter((b) => b.active).length;

      if (activeCount < phase.maxSimultaneous) {
        spawnOneCritter();
        if (activeCount <= 1 && Math.random() < 0.32) {
          setTimeout(() => {
            if (isPlaying) spawnOneCritter();
          }, 230);
        }
      }
      scheduleNextSpawn();
    }, delay);
  }

  // Rules 2 & 3: Fewer moles later in the round, and Sóc Nâu + Vịt Vàng join in mid/late phases!
  function pickRandomCritterType() {
    const phase = getCurrentPhase();
    const entries = Object.entries(phase.weights).filter(([, w]) => w > 0);
    const totalWeight = entries.reduce((sum, [, w]) => sum + w, 0);
    let r = Math.random() * totalWeight;
    for (const [id, weight] of entries) {
      r -= weight;
      if (r <= 0) return id;
    }
    return 'mole';
  }

  function spawnOneCritter() {
    const freeBushes = bushStates.filter((b) => !b.active);
    if (freeBushes.length === 0) return;

    const bush = freeBushes[Math.floor(Math.random() * freeBushes.length)];
    const phase = getCurrentPhase();
    const type = pickRandomCritterType();
    const critterCfg = CRITTERS[type];

    // Mode-aware stay durations (Blitz/Survival/Golden Hunt tighten stay duration!)
    const minStay = phase.stayMinMs || STAY_DURATION_MIN_MS;
    const maxStay = phase.stayMaxMs || STAY_DURATION_MAX_MS;
    const specialStay = phase.specialStayMs || SPECIAL_MOLE_STAY_MS;
    const stayDuration =
      type === 'special_mole'
        ? specialStay
        : minStay + Math.random() * (maxStay - minStay);

    clearBushTimers(bush);
    bush.active = true;
    bush.whacked = false;
    bush.critterType = type;
    bush.hp = 1;
    bush.maxHp = 1;
    if (bush.bossHpBarEl) bush.bossHpBarEl.classList.add('hidden');
    bush.slotEl.classList.remove('boss-slot', 'boss-hit-bounce');

    bush.critterEl.innerHTML = window.GameSprites.getCritterSVG(type, false);
    bush.critterEl.classList.add('idle-bob');
    bush.slotEl.classList.remove('whacked');
    bush.slotEl.classList.add('active', 'rustle');
    setTimeout(() => bush.slotEl.classList.remove('rustle'), 260);

    if (bush.timerAnim) bush.timerAnim.cancel();
    bush.timerFillEl.style.background =
      type === 'special_mole'
        ? '#f59e0b'
        : critterCfg.isTarget
        ? '#4ade80'
        : '#fca5a5';
    bush.timerAnim = bush.timerFillEl.animate(
      [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
      { duration: stayDuration, easing: 'linear', fill: 'forwards' }
    );

    window.SoundFX.playPopUp();

    bush.hideTimeout = setTimeout(() => {
      hideBush(bush);
    }, stayDuration);
  }

  function hideBush(bush) {
    if (!bush.active) return;
    bush.slotEl.classList.remove('active', 'whacked', 'boss-slot', 'boss-hit-bounce');
    bush.critterEl.classList.remove('idle-bob');
    if (bush.bossHpBarEl) bush.bossHpBarEl.classList.add('hidden');
    if (bush.timerAnim) bush.timerAnim.cancel();

    bush.clearTimeout = setTimeout(() => {
      bush.active = false;
      bush.whacked = false;
      bush.critterType = null;
      bush.hp = 1;
      bush.maxHp = 1;
      bush.critterEl.innerHTML = '';
    }, 240);
  }

  function clearBushTimers(bush) {
    if (bush.hideTimeout) {
      clearTimeout(bush.hideTimeout);
      bush.hideTimeout = null;
    }
    if (bush.clearTimeout) {
      clearTimeout(bush.clearTimeout);
      bush.clearTimeout = null;
    }
    if (bush.timerAnim) {
      bush.timerAnim.cancel();
      bush.timerAnim = null;
    }
  }

  function resetAllBushes() {
    bushStates.forEach((b) => {
      clearBushTimers(b);
      b.active = false;
      b.whacked = false;
      b.critterType = null;
      b.hp = 1;
      b.maxHp = 1;
      b.slotEl.classList.remove('active', 'whacked', 'rustle', 'boss-slot', 'boss-hit-bounce');
      if (b.bossHpBarEl) b.bossHpBarEl.classList.add('hidden');
      b.critterEl.innerHTML = '';
    });
  }

  function triggerHammerSwing(clientX, clientY, isTouch = false) {
    els.hammerCursor.style.left = `${clientX}px`;
    els.hammerCursor.style.top = `${clientY}px`;
    els.hammerCursor.classList.remove('hidden', 'swing');
    void els.hammerCursor.offsetWidth;
    els.hammerCursor.classList.add('swing');

    clearTimeout(touchHammerHideId);
    if (isTouch) {
      touchHammerHideId = setTimeout(() => {
        if (Date.now() >= stunnedUntil) {
          els.hammerCursor.classList.add('hidden');
        }
      }, 260);
    }
  }

  function applyHammerStun(durationMs) {
    const ms = durationMs || HEDGEHOG_STUN_MS || 1500;
    stunnedUntil = Date.now() + ms;
    els.hammerCursor.classList.add('stunned');
    els.hammerStunIcon.classList.remove('hidden');
    els.stunBadge.classList.remove('hidden');
    clearTimeout(stunTimeoutId);
    stunTimeoutId = setTimeout(() => {
      clearHammerStun();
    }, ms);
  }

  function clearHammerStun() {
    stunnedUntil = 0;
    clearTimeout(stunTimeoutId);
    els.hammerCursor.classList.remove('stunned');
    els.hammerStunIcon.classList.add('hidden');
    els.stunBadge.classList.add('hidden');
  }

  function spawnBirdSplat() {
    // Center of meadow playfield, 2x larger than before (2s duration)
    const offsetX = (Math.random() - 0.5) * 6;
    const offsetY = (Math.random() - 0.5) * 6;

    const splatEl = document.createElement('div');
    splatEl.className = 'bird-splat';
    splatEl.style.left = `${(50 + offsetX).toFixed(1)}%`;
    splatEl.style.top = `${(50 + offsetY).toFixed(1)}%`;
    splatEl.style.setProperty('--splat-rot', `${Math.round((Math.random() - 0.5) * 26)}deg`);
    splatEl.innerHTML = window.GameSprites.getBirdSplatSVG();
    els.splatLayer.appendChild(splatEl);

    const dur = SPARROW_SPLAT_DURATION_MS || 2000;
    setTimeout(() => {
      splatEl.remove();
    }, dur + 60);
  }

  function spawnBearClaw() {
    // Center of meadow playfield: dramatic 3-claw bear slash mark (1s duration)
    const clawEl = document.createElement('div');
    clawEl.className = 'bear-claw';
    clawEl.style.left = '50%';
    clawEl.style.top = '50%';
    clawEl.style.setProperty('--claw-rot', `${Math.round((Math.random() - 0.5) * 16)}deg`);
    clawEl.innerHTML = window.GameSprites.getBearClawSVG();
    els.splatLayer.appendChild(clawEl);

    const dur = BEAR_CLAW_DURATION_MS || 1000;
    setTimeout(() => {
      clawEl.remove();
    }, dur + 60);
  }

  function clearSplats() {
    if (els.splatLayer) {
      els.splatLayer.innerHTML = '';
    }
  }

  function handleBoardClick(clientX, clientY, bushState = null, isTouch = false) {
    if (!isPlaying) return;

    // If hammer is stunned by Hedgehog spikes, block whacking until stun wears off!
    if (Date.now() < stunnedUntil) {
      window.SoundFX.playStunBlocked();
      window.FXEngine.spawnFloatingText(clientX, clientY - 18, '💫 Choáng!', null, '#fb923c');
      return;
    }

    const hammerId = currentProfile.equippedHammer;
    triggerHammerSwing(clientX, clientY, isTouch);

    if (bushState && bushState.active && !bushState.whacked && bushState.critterType) {
      const critter = CRITTERS[bushState.critterType];

      // Multi-hit Boss King Mole handling
      if (critter.isBoss) {
        bushState.hp -= 1;
        roundStats.combo += 1;
        if (roundStats.combo > roundStats.bestCombo) {
          roundStats.bestCombo = roundStats.combo;
        }
        updateComboBadge();

        if (bushState.hp > 0) {
          currentProfile.gold += 1;
          roundStats.goldDelta += 1;
          updateBossHpUI(bushState);
          bushState.slotEl.classList.remove('boss-hit-bounce', 'rustle');
          void bushState.slotEl.offsetWidth;
          bushState.slotEl.classList.add('boss-hit-bounce', 'rustle');
          window.SoundFX.playBossHit(hammerId, bushState.hp / bushState.maxHp);
          window.FXEngine.spawnHammerEffect(hammerId, clientX, clientY, 1.05);
          window.FXEngine.spawnFloatingText(
            clientX,
            clientY - 28,
            `+1 🪙`,
            `👑 Còn ${bushState.hp} HP!`,
            '#fde047'
          );
          updateGameHUD();
          bumpGoldHUD();
          return;
        }

        // Boss defeated — JACKPOT +25 gold!
        bushState.whacked = true;
        clearBushTimers(bushState);
        if (bushState.bossHpBarEl) bushState.bossHpBarEl.classList.add('hidden');
        bushState.critterEl.classList.remove('idle-bob');
        bushState.critterEl.innerHTML = window.GameSprites.getCritterSVG('king_mole', true);
        bushState.slotEl.classList.add('whacked', 'rustle');

        const reward = critter.goldDelta || 25;
        currentProfile.gold += reward;
        roundStats.goldDelta += reward;
        roundStats.specialHit += 1;
        roundStats.bossDefeated = true;

        window.SoundFX.playBossDefeat();
        window.FXEngine.spawnHammerEffect(hammerId, clientX, clientY, 1.45);
        setTimeout(() => {
          window.FXEngine.spawnHammerEffect(hammerId, clientX - 50, clientY - 30, 1.15);
          window.FXEngine.spawnHammerEffect(hammerId, clientX + 50, clientY - 30, 1.15);
        }, 120);
        window.FXEngine.spawnFloatingText(
          clientX,
          clientY - 32,
          `+${reward} 🪙`,
          '👑 NỔ HŨ CHUỘT VUA!',
          '#fef08a'
        );
        showModeEventBadge(`👑 HẠ GỤC CHUỘT VUA! +${reward} 🪙`, 'event-boss', 2600);

        updateGameHUD();
        bumpGoldHUD();
        bushState.hideTimeout = setTimeout(() => hideBush(bushState), 420);
        return;
      }

      bushState.whacked = true;
      clearBushTimers(bushState);

      bushState.critterEl.classList.remove('idle-bob');
      bushState.critterEl.innerHTML = window.GameSprites.getCritterSVG(critter.id, true);
      bushState.slotEl.classList.add('whacked', 'rustle');
      setTimeout(() => bushState.slotEl.classList.remove('rustle'), 240);

      if (critter.isTarget) {
        roundStats.combo += 1;
        if (roundStats.combo > roundStats.bestCombo) {
          roundStats.bestCombo = roundStats.combo;
        }
        const comboTier = getComboTier(roundStats.combo);
        const comboBonus = comboTier ? comboTier.bonusGold : 0;
        const totalGain = critter.goldDelta + comboBonus;

        currentProfile.gold = Math.max(0, currentProfile.gold + totalGain);
        roundStats.goldDelta += totalGain;
        roundStats.comboBonusGold += comboBonus;

        const fxScale = (critter.id === 'special_mole' ? 1.15 : 0.95) + Math.min(0.18, comboBonus * 0.05);
        if (critter.id === 'special_mole') {
          roundStats.specialHit += 1;
          window.SoundFX.playHitSpecial(hammerId);
        } else {
          roundStats.molesHit += 1;
          window.SoundFX.playHitMole(hammerId);
        }
        window.FXEngine.spawnHammerEffect(hammerId, clientX, clientY, fxScale);

        const subLabel = comboBonus > 0
          ? `${comboTier.icon} Combo x${roundStats.combo}`
          : critter.subText;

        window.FXEngine.spawnFloatingText(
          clientX,
          clientY - 26,
          `+${totalGain} 🪙`,
          subLabel,
          comboBonus >= 2 ? '#fef08a' : critter.textColor
        );
        updateComboBadge();
      } else {
        // Wrong animal penalties: Bear (-2), Sparrow (-1 + 2s splat), Hedgehog (-1 + 1.5s stun), Bee (-1 + -2s time), Rabbit (-1)
        currentProfile.gold = Math.max(0, currentProfile.gold + critter.goldDelta);
        roundStats.goldDelta += critter.goldDelta;
        roundStats.wrongHit += 1;
        roundStats.wrongGoldLost += Math.abs(critter.goldDelta);
        roundStats.combo = 0;
        updateComboBadge();

        window.SoundFX.playHitWrong(critter.id);
        window.FXEngine.spawnWrongHitEffect(clientX, clientY);

        let mainFloat = `${critter.goldDelta} 🪙`;
        if (selectedModeId === 'survival') {
          const lifeLoss = critter.id === 'bear' ? 2 : 1;
          survivalLives = Math.max(0, survivalLives - lifeLoss);
          mainFloat = `${critter.goldDelta} 🪙  -${lifeLoss} ❤️`;
          window.SoundFX.playHeartLost();
          els.gameLivesPill.classList.remove('heart-hit');
          void els.gameLivesPill.offsetWidth;
          els.gameLivesPill.classList.add('heart-hit');
        } else if (critter.timePenaltySec) {
          timeLeftSec = Math.max(0, timeLeftSec - critter.timePenaltySec);
          mainFloat = `${critter.goldDelta} 🪙  -${critter.timePenaltySec}s ⏱️`;
          els.gameTimerPill.classList.remove('time-hit');
          void els.gameTimerPill.offsetWidth;
          els.gameTimerPill.classList.add('time-hit');
          setTimeout(() => els.gameTimerPill.classList.remove('time-hit'), 380);
          if (timeLeftSec <= 10 && timeLeftSec > 0) {
            els.gameTimerPill.classList.add('urgent');
          }
        }

        if (critter.triggersSplat) {
          spawnBirdSplat();
        }

        if (critter.triggersClaw) {
          spawnBearClaw();
        }

        if (critter.stunMs) {
          applyHammerStun(critter.stunMs);
        }

        window.FXEngine.spawnFloatingText(
          clientX,
          clientY - 26,
          mainFloat,
          critter.subText,
          critter.textColor
        );

        const shakeClass = critter.heavyShake ? 'shake-heavy' : 'shake-bad';
        els.meadowBoard.classList.remove('shake-bad', 'shake-heavy');
        void els.meadowBoard.offsetWidth;
        els.meadowBoard.classList.add(shakeClass);

        if ((selectedModeId === 'survival' && survivalLives <= 0) || (selectedModeId !== 'survival' && timeLeftSec <= 0)) {
          updateGameHUD();
          finishRound(true);
          return;
        }
      }

      updateGameHUD();
      bumpGoldHUD();

      bushState.hideTimeout = setTimeout(() => {
        hideBush(bushState);
      }, 340);
    } else {
      window.SoundFX.playSwing(hammerId);
      window.FXEngine.spawnHammerEffect(hammerId, clientX, clientY, 0.72);
    }
  }

  function finishRound(completedFullRound) {
    if (!isPlaying) return;
    isPlaying = false;
    clearInterval(timerIntervalId);
    clearTimeout(spawnerTimeoutId);
    clearTimeout(touchHammerHideId);
    resetAllBushes();
    clearHammerStun();
    clearSplats();
    hideModeEventBadge();
    els.meadowBoard.classList.remove('chaos-fever', 'chaos-shuffling');
    els.hammerCursor.classList.add('hidden');

    if (!completedFullRound) {
      currentProfile = window.ProfileStorage.updateProfile(currentProfile);
      renderHubScreen();
      switchScreen('hub');
      return;
    }

    window.SoundFX.playRoundEnd();

    const mode = getMode(selectedModeId);
    const previouslyUnlocked = new Set(
      ACHIEVEMENTS.filter((a) => a.check(currentProfile)).map((a) => a.id)
    );

    const netRoundGold = Math.max(0, roundStats.goldDelta);
    const isNewGoldRecord = netRoundGold > currentProfile.stats.bestRoundGold && netRoundGold > 0;
    const isNewSurvivalRecord =
      mode.id === 'survival' && elapsedSec > (currentProfile.stats.bestSurvivalSec || 0) && elapsedSec >= 10;
    const isNewRecord = isNewGoldRecord || isNewSurvivalRecord;

    currentProfile.stats.gamesPlayed += 1;
    if (netRoundGold > currentProfile.stats.bestRoundGold) {
      currentProfile.stats.bestRoundGold = netRoundGold;
    }
    currentProfile.stats.totalGoldEarned += netRoundGold;
    currentProfile.stats.totalMolesHit += roundStats.molesHit;
    currentProfile.stats.totalSpecialHit += roundStats.specialHit;
    currentProfile.stats.totalWrongHit += roundStats.wrongHit;
    if (roundStats.bestCombo > currentProfile.stats.bestCombo) {
      currentProfile.stats.bestCombo = roundStats.bestCombo;
    }
    if (roundStats.wrongHit === 0 && netRoundGold >= 15) {
      currentProfile.stats.perfectRounds += 1;
    }
    if (netRoundGold >= 50 && roundStats.wrongHit >= 3) {
      currentProfile.stats.stormSurvivorRounds = (currentProfile.stats.stormSurvivorRounds || 0) + 1;
    }
    if (mode.id === 'blitz' && netRoundGold > (currentProfile.stats.bestBlitzGold || 0)) {
      currentProfile.stats.bestBlitzGold = netRoundGold;
    }
    if (mode.id === 'survival' && elapsedSec > (currentProfile.stats.bestSurvivalSec || 0)) {
      currentProfile.stats.bestSurvivalSec = elapsedSec;
    }
    if (mode.id === 'golden_hunt' && netRoundGold > (currentProfile.stats.bestGoldenHuntGold || 0)) {
      currentProfile.stats.bestGoldenHuntGold = netRoundGold;
    }
    if (roundStats.bossDefeated) {
      currentProfile.stats.bossesDefeated = (currentProfile.stats.bossesDefeated || 0) + 1;
    }
    const playedSet = new Set(currentProfile.stats.modesPlayed || []);
    playedSet.add(mode.id);
    currentProfile.stats.modesPlayed = Array.from(playedSet);

    currentProfile = window.ProfileStorage.updateProfile(currentProfile);

    const newlyUnlocked = ACHIEVEMENTS.filter(
      (a) => !previouslyUnlocked.has(a.id) && a.check(currentProfile)
    );

    const sign = roundStats.goldDelta >= 0 ? '+' : '';
    const totalMoles = roundStats.molesHit + roundStats.specialHit;
    els.summaryModeTag.textContent = `${mode.icon} ${mode.name}`;
    els.summaryTitle.textContent = mode.id === 'survival' ? '💔 Hết Mạng!' : '🎉 Hết Giờ!';
    els.summaryRoundGold.innerHTML = `${sign}${roundStats.goldDelta} ${goldCoinHTML()}`;
    els.summaryTotalGold.innerHTML = `Tổng vàng: ${currentProfile.gold} ${goldCoinHTML()}`;
    els.sumMoles.textContent = `${totalMoles}`;
    els.sumBestCombo.textContent = `x${roundStats.bestCombo}`;
    if (mode.id === 'survival') {
      els.sumStat3Label.textContent = '⏱️ Sống sót';
      els.sumWrong.textContent = formatTime(elapsedSec);
    } else {
      els.sumStat3Label.textContent = '🐾 Nhầm';
      els.sumWrong.textContent = `${roundStats.wrongHit}`;
    }
    els.summaryRecordBadge.classList.toggle('hidden', !isNewRecord);

    if (newlyUnlocked.length === 1) {
      const a = newlyUnlocked[0];
      els.summaryNewAch.innerHTML = `🎖️ Huy hiệu mới: <strong>${a.icon} ${a.title}</strong>`;
      els.summaryNewAch.classList.remove('hidden');
    } else if (newlyUnlocked.length > 1) {
      els.summaryNewAch.innerHTML = `🎖️ Mở khóa <strong>+${newlyUnlocked.length} huy hiệu mới</strong>!`;
      els.summaryNewAch.classList.remove('hidden');
    } else {
      els.summaryNewAch.classList.add('hidden');
    }

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.35;
    window.FXEngine.spawnHammerEffect(currentProfile.equippedHammer, cx, cy, 1.5);

    els.modalSummary.classList.remove('hidden');
    renderHubScreen();
  }

  // ==================== SHOP MODAL (HAMMERS + 4 SEASONS) ====================
  function openShop(initialTab = 'hammers') {
    if (!currentProfile) return;
    currentProfile = window.ProfileStorage.getProfile(currentProfile.id) || currentProfile;
    currentShopTab = initialTab;
    previewCosmicSkin = currentProfile.cosmicStyle || 'indigo';
    syncShopTabs();
    renderShopContent();
    els.modalShop.classList.remove('hidden');
  }

  function closeShop() {
    els.modalShop.classList.add('hidden');
    if (currentProfile) {
      applySeasonTheme(currentProfile.equippedSeason || 'summer');
      window.FXEngine.setCosmicStyle(currentProfile.cosmicStyle || 'indigo');
    }
  }

  function syncShopTabs() {
    const isHammers = currentShopTab === 'hammers';
    els.tabShopHammers.classList.toggle('active', isHammers);
    els.tabShopHammers.setAttribute('aria-selected', String(isHammers));
    els.tabShopSeasons.classList.toggle('active', !isHammers);
    els.tabShopSeasons.setAttribute('aria-selected', String(!isHammers));
  }

  function renderShopContent() {
    els.shopGold.textContent = currentProfile.gold;
    els.shopGrid.innerHTML = '';

    if (currentShopTab === 'seasons') {
      renderSeasonShopItems();
      return;
    }

    HAMMERS.forEach((h) => {
      const owned = currentProfile.ownedHammers.includes(h.id);
      const equipped = currentProfile.equippedHammer === h.id;
      const canAfford = currentProfile.gold >= h.price;

      const card = document.createElement('div');
      card.className = 'shop-item' + (equipped ? ' equipped' : '');

      const ownedCosmicSkins = Array.isArray(currentProfile.ownedCosmicSkins)
        ? currentProfile.ownedCosmicSkins
        : [];
      const activeVariantId = h.variants ? previewCosmicSkin : null;
      const activeVariant = h.variants
        ? h.variants.find((v) => v.id === activeVariantId) || h.variants[0]
        : null;
      const stageBg = activeVariant ? activeVariant.badgeBg : h.badgeBg;
      const extraSkinPrice = h.extraSkinPrice || 1100;
      const isViewingLockedCosmicSkin =
        Boolean(h.variants) && owned && !ownedCosmicSkins.includes(activeVariant.id);
      const canAffordExtraSkin = currentProfile.gold >= extraSkinPrice;

      let actionBtnHTML = '';
      if (isViewingLockedCosmicSkin) {
        actionBtnHTML = `<button class="btn ${canAffordExtraSkin ? 'btn-gold' : 'btn-soft'} btn-buy-skin" data-skin="${activeVariant.id}" ${canAffordExtraSkin ? '' : 'disabled'}>${goldCoinHTML()} Mua skin (${extraSkinPrice})</button>`;
      } else if (equipped) {
        actionBtnHTML = `<button class="btn btn-play" disabled>✅ Đang trang bị</button>`;
      } else if (owned) {
        actionBtnHTML = `<button class="btn btn-primary btn-equip" data-id="${h.id}">Trang bị</button>`;
      } else {
        actionBtnHTML = `<button class="btn ${canAfford ? 'btn-gold' : 'btn-soft'} btn-buy" data-id="${h.id}" ${canAfford ? '' : 'disabled'}>${goldCoinHTML()} Mua (${h.price})</button>`;
      }

      const variantSwitcherHTML = h.variants
        ? `<div class="hammer-variant-block">
            <div class="hammer-variant-row" role="group" aria-label="Chọn skin búa">
              ${h.variants
                .map((v) => {
                  const skinOwned = owned && ownedCosmicSkins.includes(v.id);
                  const skinLocked = owned && !skinOwned;
                  const isSelected = v.id === activeVariant.id;
                  const suffix = skinLocked ? ' 🔒' : skinOwned ? ' ✓' : '';
                  return `<button type="button" class="variant-pill ${isSelected ? 'active' : ''} ${skinLocked ? 'locked' : ''}" data-variant="${v.id}">${v.label}${suffix}</button>`;
                })
                .join('')}
            </div>
            <div class="variant-hint">
              ${
                !owned
                  ? `Chọn 1 skin kèm khi mua • Skin thứ 2: ${extraSkinPrice} vàng`
                  : ownedCosmicSkins.length < h.variants.length
                  ? `Đã mở ${ownedCosmicSkins.length}/${h.variants.length} skin • Mở thêm skin còn lại: ${extraSkinPrice} vàng`
                  : `✨ Đã sở hữu đủ cả 2 skin Vũ Trụ`
              }
            </div>
          </div>`
        : '';

      card.innerHTML = `
        <div class="shop-item-top">
          <div class="shop-hammer-stage" style="background:${stageBg}">
            ${window.GameSprites.getHammerSVG(h.id, '', activeVariantId)}
          </div>
          <div>
            <div class="shop-item-title">${h.name}</div>
            <span class="shop-fx-tag">✨ ${h.effectLabel}</span>
            <div style="margin-top:5px; font-weight:900; font-size:0.86rem; color:${owned ? '#16a34a' : '#b45309'}">
              ${owned ? 'Đã sở hữu' : h.price === 0 ? 'Miễn phí' : `${goldCoinHTML()} ${h.price} vàng`}
            </div>
          </div>
        </div>
        <p class="shop-item-desc">${h.description}</p>
        ${variantSwitcherHTML}
        <div class="shop-item-actions">
          ${actionBtnHTML}
          <button class="btn btn-preview-fx" data-preview="${h.id}" title="Xem thử hiệu ứng đập">Thử ✨</button>
        </div>
      `;

      if (h.variants) {
        card.querySelectorAll('.variant-pill').forEach((pill) => {
          pill.addEventListener('click', () => {
            const nextStyle = pill.dataset.variant;
            previewCosmicSkin = nextStyle;
            const ownsNext = owned && ownedCosmicSkins.includes(nextStyle);
            if (ownsNext) {
              const res = window.ProfileStorage.equipCosmicSkin(currentProfile.id, nextStyle);
              if (res.ok) {
                currentProfile = res.profile;
                window.FXEngine.setCosmicStyle(nextStyle);
              }
            }
            window.SoundFX.playHitMole(h.id);
            const rect = card.querySelector('.shop-hammer-stage').getBoundingClientRect();
            renderShopContent();
            renderHubScreen();
            window.FXEngine.spawnHammerEffect(
              h.id,
              rect.left + rect.width / 2,
              rect.top + rect.height / 2,
              1.35,
              nextStyle
            );
          });
        });
      }

      const buySkinBtn = card.querySelector('.btn-buy-skin');
      if (buySkinBtn) {
        buySkinBtn.addEventListener('click', (e) => {
          const targetSkin = buySkinBtn.dataset.skin;
          const res = window.ProfileStorage.buyCosmicSkin(currentProfile.id, targetSkin);
          if (!res.ok) {
            showToast(res.error);
            return;
          }
          currentProfile = res.profile;
          previewCosmicSkin = targetSkin;
          window.FXEngine.setCosmicStyle(targetSkin);
          window.SoundFX.playBuySuccess();
          const rect = e.currentTarget.getBoundingClientRect();
          window.FXEngine.spawnHammerEffect(h.id, rect.left + rect.width / 2, rect.top, 1.35, targetSkin);
          const skinObj = h.variants.find((v) => v.id === targetSkin);
          showToast(`Đã mở khóa skin ${skinObj ? skinObj.label : targetSkin} cho Búa Vũ Trụ! ✨`);
          renderShopContent();
          renderHubScreen();
        });
      }

      const buyBtn = card.querySelector('.btn-buy');
      if (buyBtn) {
        buyBtn.addEventListener('click', (e) => {
          const initialSkin = h.variants ? previewCosmicSkin : 'indigo';
          const res = window.ProfileStorage.buyHammer(currentProfile.id, h.id, initialSkin);
          if (!res.ok) {
            showToast(res.error);
            return;
          }
          currentProfile = res.profile;
          if (h.id === 'cosmic') {
            previewCosmicSkin = currentProfile.cosmicStyle;
            window.FXEngine.setCosmicStyle(currentProfile.cosmicStyle);
          }
          window.SoundFX.playBuySuccess();
          const rect = e.currentTarget.getBoundingClientRect();
          window.FXEngine.spawnHammerEffect(
            h.id,
            rect.left + rect.width / 2,
            rect.top,
            1.35,
            h.id === 'cosmic' ? currentProfile.cosmicStyle : null
          );
          const chosenLabel =
            h.variants && h.variants.find((v) => v.id === currentProfile.cosmicStyle)?.label;
          showToast(
            chosenLabel
              ? `Đã mua ${h.name} (${chosenLabel})! ✨`
              : `Đã mua & trang bị ${h.name}! ✨`
          );
          renderShopContent();
          renderHubScreen();
        });
      }

      const equipBtn = card.querySelector('.btn-equip');
      if (equipBtn) {
        equipBtn.addEventListener('click', (e) => {
          const res = window.ProfileStorage.equipHammer(currentProfile.id, h.id);
          if (res.ok) {
            currentProfile = res.profile;
            window.SoundFX.playHitMole(h.id);
            const rect = e.currentTarget.getBoundingClientRect();
            window.FXEngine.spawnHammerEffect(
              h.id,
              rect.left + rect.width / 2,
              rect.top,
              1.15,
              h.id === 'cosmic' ? currentProfile.cosmicStyle : null
            );
            showToast(`Đã trang bị ${h.name}!`);
            renderShopContent();
            renderHubScreen();
          }
        });
      }

      card.querySelector('.btn-preview-fx').addEventListener('click', () => {
        const rect = card.querySelector('.shop-hammer-stage').getBoundingClientRect();
        window.SoundFX.playHitMole(h.id);
        window.FXEngine.spawnHammerEffect(
          h.id,
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          1.35,
          h.variants ? previewCosmicSkin : null
        );
      });

      els.shopGrid.appendChild(card);
    });
  }

  function renderSeasonShopItems() {
    SEASONS.forEach((s) => {
      const owned = currentProfile.ownedSeasons.includes(s.id);
      const equipped = currentProfile.equippedSeason === s.id;
      const canAfford = currentProfile.gold >= s.price;

      const card = document.createElement('div');
      card.className = 'shop-item' + (equipped ? ' equipped' : '');

      let actionBtnHTML = '';
      if (equipped) {
        actionBtnHTML = `<button class="btn btn-play" disabled>✅ Đang áp dụng</button>`;
      } else if (owned) {
        actionBtnHTML = `<button class="btn btn-primary btn-equip-season" data-season="${s.id}">Áp dụng</button>`;
      } else {
        actionBtnHTML = `<button class="btn ${canAfford ? 'btn-gold' : 'btn-soft'} btn-buy-season" data-season="${s.id}" ${canAfford ? '' : 'disabled'}>${goldCoinHTML()} Mua (${s.price})</button>`;
      }

      card.innerHTML = `
        <div class="season-banner-preview" style="background:${s.previewBg}">
          <span>${s.icon}</span>
          <span class="season-banner-emojis">${s.decorEmojis[0]} ${s.decorEmojis[1]}</span>
        </div>
        <div>
          <div class="shop-item-title">${s.name}</div>
          <span class="shop-fx-tag">🌿 ${s.ambientLabel}</span>
          <div style="margin-top:5px; font-weight:900; font-size:0.86rem; color:${owned ? '#16a34a' : '#b45309'}">
            ${owned ? 'Đã sở hữu' : s.price === 0 ? 'Miễn phí' : `${goldCoinHTML()} ${s.price} vàng`}
          </div>
        </div>
        <p class="shop-item-desc">${s.description}</p>
        <div class="shop-item-actions">
          ${actionBtnHTML}
          <button class="btn btn-preview-fx btn-preview-season" data-season="${s.id}" title="Xem thử cảnh vật mùa này">Xem thử ✨</button>
        </div>
      `;

      const buyBtn = card.querySelector('.btn-buy-season');
      if (buyBtn) {
        buyBtn.addEventListener('click', () => {
          const res = window.ProfileStorage.buySeason(currentProfile.id, s.id);
          if (!res.ok) {
            showToast(res.error);
            return;
          }
          currentProfile = res.profile;
          window.SoundFX.playBuySuccess();
          applySeasonTheme(s.id);
          showToast(`Đã mở khóa cảnh vật ${s.shortName} ${s.icon}!`);
          renderShopContent();
          renderHubScreen();
        });
      }

      const equipBtn = card.querySelector('.btn-equip-season');
      if (equipBtn) {
        equipBtn.addEventListener('click', () => {
          const res = window.ProfileStorage.equipSeason(currentProfile.id, s.id);
          if (res.ok) {
            currentProfile = res.profile;
            window.SoundFX.playClick();
            applySeasonTheme(s.id);
            showToast(`Đã đổi cảnh vật sang ${s.shortName} ${s.icon}!`);
            renderShopContent();
            renderHubScreen();
          }
        });
      }

      card.querySelector('.btn-preview-season').addEventListener('click', () => {
        window.SoundFX.playClick();
        applySeasonTheme(s.id);
        showToast(`Đang xem thử cảnh vật ${s.shortName} ${s.icon}`);
      });

      els.shopGrid.appendChild(card);
    });
  }

  // ==================== STATS MODAL ====================
  function openStats() {
    if (!currentProfile) return;
    currentProfile = window.ProfileStorage.getProfile(currentProfile.id) || currentProfile;
    const av = getAvatar(currentProfile.avatarId);
    const s = currentProfile.stats;

    els.statsPlayerSubtitle.innerHTML = withGoldCoin(
      `${av.emoji} ${currentProfile.name} • Tổng vàng hiện tại: ${currentProfile.gold} 🪙`
    );

    const tiles = [
      { val: `${currentProfile.gold} ${goldCoinHTML()}`, label: 'Vàng hiện có' },
      { val: `${s.bestRoundGold} ${goldCoinHTML()}`, label: 'Kỷ lục 1 màn' },
      { val: `${s.totalGoldEarned} ${goldCoinHTML()}`, label: 'Tổng vàng kiếm được' },
      { val: `${s.gamesPlayed}`, label: 'Số màn đã chơi' },
      { val: `${s.totalMolesHit + s.totalSpecialHit}`, label: 'Tổng chuột đã đập' },
      { val: `${s.totalSpecialHit}`, label: 'Chuột Hoàng Kim' },
      { val: `x${s.bestCombo}`, label: 'Combo cao nhất' },
      { val: formatTime(s.bestSurvivalSec || 0), label: 'Kỷ lục Sinh Tồn' },
      { val: `${s.bossesDefeated || 0} 👑`, label: 'Chuột Vua hạ gục' },
      { val: `${currentProfile.ownedHammers.length}/${HAMMERS.length}`, label: 'Búa đã sưu tầm' },
      { val: `${currentProfile.ownedSeasons.length}/${SEASONS.length}`, label: 'Cảnh vật đã mở' },
      { val: `${(s.modesPlayed || []).length}/${GAME_MODES.length}`, label: 'Chế độ đã chơi' },
    ];

    els.statsNumbersGrid.innerHTML = tiles
      .map(
        (t) => `
          <div class="stat-tile">
            <div class="stat-tile-val">${t.val}</div>
            <div class="stat-tile-label">${t.label}</div>
          </div>
        `
      )
      .join('');

    const unlockedCount = ACHIEVEMENTS.filter((a) => a.check(currentProfile)).length;
    if (els.achCountPill) {
      els.achCountPill.textContent = `${unlockedCount} / ${ACHIEVEMENTS.length}`;
    }

    els.achievementsGrid.innerHTML = ACHIEVEMENTS.map((a) => {
      const unlocked = a.check(currentProfile);
      return `
        <div class="ach-card ${unlocked ? 'unlocked' : ''}">
          <div class="ach-icon">${a.icon}</div>
          <div>
            <div class="ach-title">${a.title}</div>
            <div class="ach-desc">${a.desc}</div>
          </div>
        </div>
      `;
    }).join('');

    els.modalStats.classList.remove('hidden');
  }

  function closeAllModals() {
    els.modalShop.classList.add('hidden');
    els.modalStats.classList.add('hidden');
    els.modalSummary.classList.add('hidden');
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    els.btnCancelCreate.addEventListener('click', () => {
      window.SoundFX.playClick();
      els.createBox.classList.add('hidden');
    });
    els.btnConfirmCreate.addEventListener('click', handleCreateProfile);
    els.inputPlayerName.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleCreateProfile();
    });

    els.btnStartGame.addEventListener('click', startRound);
    els.btnOpenShop.addEventListener('click', () => {
      window.SoundFX.playClick();
      openShop();
    });
    els.btnOpenStats.addEventListener('click', () => {
      window.SoundFX.playClick();
      openStats();
    });
    els.btnSwitchPlayer.addEventListener('click', () => {
      window.SoundFX.playClick();
      renderProfilesScreen();
      switchScreen('profiles');
    });

    [els.btnHubSound, els.btnGameSound].forEach((btn) => {
      btn.addEventListener('click', () => {
        window.SoundFX.toggleMute();
        syncSoundButtons();
        if (!window.SoundFX.isMuted()) window.SoundFX.playClick();
      });
    });

    els.btnQuitGame.addEventListener('click', () => {
      window.SoundFX.playClick();
      finishRound(false);
    });

    els.meadowBoard.addEventListener('pointerenter', (e) => {
      if (!isPlaying || e.pointerType === 'touch') return;
      els.hammerCursor.classList.remove('hidden');
    });
    els.meadowBoard.addEventListener('pointerleave', () => {
      els.hammerCursor.classList.add('hidden');
    });
    els.meadowBoard.addEventListener('pointermove', (e) => {
      if (!isPlaying || e.pointerType === 'touch') return;
      els.hammerCursor.style.left = `${e.clientX}px`;
      els.hammerCursor.style.top = `${e.clientY}px`;
      els.hammerCursor.classList.remove('hidden');
    });
    els.meadowBoard.addEventListener('pointerdown', (e) => {
      if (!isPlaying) return;
      handleBoardClick(e.clientX, e.clientY, null, e.pointerType === 'touch');
    });

    els.btnCloseShop.addEventListener('click', () => {
      window.SoundFX.playClick();
      closeShop();
    });
    els.tabShopHammers.addEventListener('click', () => {
      window.SoundFX.playClick();
      currentShopTab = 'hammers';
      syncShopTabs();
      renderShopContent();
    });
    els.tabShopSeasons.addEventListener('click', () => {
      window.SoundFX.playClick();
      currentShopTab = 'seasons';
      syncShopTabs();
      renderShopContent();
    });
    els.btnCloseStats.addEventListener('click', () => {
      window.SoundFX.playClick();
      els.modalStats.classList.add('hidden');
    });

    els.modalShop.addEventListener('click', (e) => {
      if (e.target === els.modalShop) closeShop();
    });
    els.modalStats.addEventListener('click', (e) => {
      if (e.target === els.modalStats) els.modalStats.classList.add('hidden');
    });

    els.btnPlayAgain.addEventListener('click', startRound);
    els.btnSummaryShop.addEventListener('click', () => {
      window.SoundFX.playClick();
      els.modalSummary.classList.add('hidden');
      switchScreen('hub');
      openShop('hammers');
    });
    els.btnSummaryHub.addEventListener('click', () => {
      window.SoundFX.playClick();
      els.modalSummary.classList.add('hidden');
      renderHubScreen();
      switchScreen('hub');
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!els.modalShop.classList.contains('hidden')) closeShop();
        els.modalStats.classList.add('hidden');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
