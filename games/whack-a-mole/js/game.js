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
  let currentShopTab = 'hammers';
  let activeSeasonId = 'summer';
  let isPlaying = false;
  let timeLeftSec = ROUND_DURATION_SEC;
  let timerIntervalId = null;
  let spawnerTimeoutId = null;
  let toastTimeoutId = null;
  let stunTimeoutId = null;
  let touchHammerHideId = null;
  let stunnedUntil = 0;

  // Per-round stats
  let roundStats = {
    goldDelta: 0,
    molesHit: 0,
    specialHit: 0,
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
    gameTimerPill: document.getElementById('game-timer-pill'),
    gameTimer: document.getElementById('game-timer'),
    gameHammerMini: document.getElementById('game-hammer-mini'),
    gameHammerLabel: document.getElementById('game-hammer-label'),
    btnGameSound: document.getElementById('btn-game-sound'),
    btnQuitGame: document.getElementById('btn-quit-game'),
    meadowBoard: document.getElementById('meadow-board'),
    bushGrid: document.getElementById('bush-grid'),
    comboBadge: document.getElementById('combo-badge'),
    comboText: document.getElementById('combo-text'),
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
    achievementsGrid: document.getElementById('achievements-grid'),
    btnCloseStats: document.getElementById('btn-close-stats'),

    modalSummary: document.getElementById('modal-summary'),
    summaryRecordBadge: document.getElementById('summary-record-badge'),
    summaryRoundGold: document.getElementById('summary-round-gold'),
    summaryTotalGold: document.getElementById('summary-total-gold'),
    sumMoles: document.getElementById('sum-moles'),
    sumSpecial: document.getElementById('sum-special'),
    sumComboGold: document.getElementById('sum-combo-gold'),
    sumWrong: document.getElementById('sum-wrong'),
    sumBestComboLine: document.getElementById('sum-best-combo-line'),
    summaryNewAch: document.getElementById('summary-new-ach'),
    btnPlayAgain: document.getElementById('btn-play-again'),
    btnSummaryShop: document.getElementById('btn-summary-shop'),
    btnSummaryHub: document.getElementById('btn-summary-hub'),
  };

  // ==================== HELPERS ====================
  function getAvatar(avatarId) {
    return AVATARS.find((a) => a.id === avatarId) || AVATARS[0];
  }

  function getHammer(hammerId) {
    return HAMMERS.find((h) => h.id === hammerId) || HAMMERS[0];
  }

  function getSeason(seasonId) {
    return SEASONS.find((s) => s.id === seasonId) || SEASONS[0];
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
    const elapsed = ROUND_DURATION_SEC - timeLeftSec;
    let activePhase = DIFFICULTY_PHASES[0];
    for (const phase of DIFFICULTY_PHASES) {
      if (elapsed >= phase.startSec) {
        activePhase = phase;
      }
    }
    return activePhase;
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
    populateLegendSprites();
    buildAvatarPicker();
    buildMeadowBushes();
    applySeasonTheme('summer');
    bindEvents();
    renderProfilesScreen();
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

      const state = {
        index: i,
        slotEl: slot,
        critterEl: critterWrap,
        timerFillEl: timerFill,
        active: false,
        whacked: false,
        critterType: null,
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
          <span class="slot-gold">🪙 ${p.gold} vàng</span>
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

    els.hubAvatar.textContent = av.emoji;
    els.hubAvatar.style.background = av.bg;
    els.hubPlayerName.textContent = currentProfile.name;
    els.hubPlayerBest.textContent = `Kỷ lục: ${currentProfile.stats.bestRoundGold} vàng/màn • ${currentProfile.stats.gamesPlayed} màn đã chơi`;
    els.hubGold.textContent = currentProfile.gold;

    els.hubHammerIcon.innerHTML = window.GameSprites.getHammerSVG(hammer.id);
    els.hubHammerName.textContent = hammer.name;
    els.hubHammerFx.textContent = `Hiệu ứng: ${hammer.effectLabel}`;
    els.hubSeasonTag.textContent = `${season.icon} Cảnh vật: ${season.shortName}`;

    const canAffordHammer = HAMMERS.some(
      (h) => !currentProfile.ownedHammers.includes(h.id) && currentProfile.gold >= h.price
    );
    const canAffordSeason = SEASONS.some(
      (s) => !currentProfile.ownedSeasons.includes(s.id) && currentProfile.gold >= s.price
    );
    els.shopAffordDot.classList.toggle('hidden', !(canAffordHammer || canAffordSeason));
  }

  // ==================== GAMEPLAY ====================
  function startRound() {
    if (!currentProfile) return;
    window.SoundFX.playClick();
    closeAllModals();

    isPlaying = true;
    timeLeftSec = ROUND_DURATION_SEC;
    clearHammerStun();
    clearSplats();
    roundStats = {
      goldDelta: 0,
      molesHit: 0,
      specialHit: 0,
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
    els.gameHammerMini.innerHTML = window.GameSprites.getHammerSVG(hammer.id);
    els.gameHammerLabel.textContent = hammer.shortName;
    els.hammerCursorInner.innerHTML = window.GameSprites.getHammerSVG(hammer.id);

    updateGameHUD();
    updateComboBadge();
    els.gameTimerPill.classList.remove('urgent');

    switchScreen('game');
    // Randomize bush layout AFTER game screen is visible so clientWidth reflects mobile/desktop accurately
    randomizeBushLayout();

    clearInterval(timerIntervalId);
    timerIntervalId = setInterval(() => {
      if (!isPlaying) return;
      timeLeftSec -= 1;
      updateGameHUD();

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

  function updateGameHUD() {
    els.gameTotalGold.textContent = currentProfile.gold;
    const sign = roundStats.goldDelta >= 0 ? '+' : '';
    els.gameRoundGold.textContent = `Màn này: ${sign}${roundStats.goldDelta}`;
    els.gameRoundGold.classList.toggle('negative', roundStats.goldDelta < 0);
    els.gameTimer.textContent = formatTime(Math.max(0, timeLeftSec));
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
    const type = pickRandomCritterType();
    const critterCfg = CRITTERS[type];

    // Rule 1: Golden mole only stays 2.0s; other critters stay 3.0s - 4.0s
    const stayDuration =
      critterCfg.stayDurationMs ||
      (type === 'special_mole'
        ? SPECIAL_MOLE_STAY_MS
        : STAY_DURATION_MIN_MS + Math.random() * (STAY_DURATION_MAX_MS - STAY_DURATION_MIN_MS));

    clearBushTimers(bush);
    bush.active = true;
    bush.whacked = false;
    bush.critterType = type;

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
    bush.slotEl.classList.remove('active', 'whacked');
    bush.critterEl.classList.remove('idle-bob');
    if (bush.timerAnim) bush.timerAnim.cancel();

    bush.clearTimeout = setTimeout(() => {
      bush.active = false;
      bush.whacked = false;
      bush.critterType = null;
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
      b.slotEl.classList.remove('active', 'whacked', 'rustle');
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
      bushState.whacked = true;
      clearBushTimers(bushState);

      const critter = CRITTERS[bushState.critterType];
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
        if (critter.timePenaltySec) {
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

        if (timeLeftSec <= 0) {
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
    els.hammerCursor.classList.add('hidden');

    if (!completedFullRound) {
      currentProfile = window.ProfileStorage.updateProfile(currentProfile);
      renderHubScreen();
      switchScreen('hub');
      return;
    }

    window.SoundFX.playRoundEnd();

    const previouslyUnlocked = new Set(
      ACHIEVEMENTS.filter((a) => a.check(currentProfile)).map((a) => a.id)
    );

    const netRoundGold = Math.max(0, roundStats.goldDelta);
    const isNewRecord = netRoundGold > currentProfile.stats.bestRoundGold && netRoundGold > 0;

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

    currentProfile = window.ProfileStorage.updateProfile(currentProfile);

    const newlyUnlocked = ACHIEVEMENTS.filter(
      (a) => !previouslyUnlocked.has(a.id) && a.check(currentProfile)
    );

    const sign = roundStats.goldDelta >= 0 ? '+' : '';
    els.summaryRoundGold.textContent = `${sign}${roundStats.goldDelta} 🪙`;
    els.summaryTotalGold.textContent = `Tổng vàng hiện có: ${currentProfile.gold} 🪙`;
    els.sumMoles.textContent = `${roundStats.molesHit} (+${roundStats.molesHit} 🪙)`;
    els.sumSpecial.textContent = `${roundStats.specialHit} (+${roundStats.specialHit * 3} 🪙)`;
    els.sumComboGold.textContent = `+${roundStats.comboBonusGold} 🪙`;
    els.sumWrong.textContent = `${roundStats.wrongHit} (-${roundStats.wrongGoldLost} 🪙)`;
    els.sumBestComboLine.textContent = `🔥 Chuỗi Combo cao nhất màn này: x${roundStats.bestCombo}`;
    els.summaryRecordBadge.classList.toggle('hidden', !isNewRecord);

    if (newlyUnlocked.length > 0) {
      els.summaryNewAch.innerHTML =
        '🎖️ Mở khóa huy hiệu mới: ' +
        newlyUnlocked.map((a) => `<strong>${a.icon} ${a.title}</strong>`).join(', ');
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
    syncShopTabs();
    renderShopContent();
    els.modalShop.classList.remove('hidden');
  }

  function closeShop() {
    els.modalShop.classList.add('hidden');
    if (currentProfile) {
      applySeasonTheme(currentProfile.equippedSeason || 'summer');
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

      let actionBtnHTML = '';
      if (equipped) {
        actionBtnHTML = `<button class="btn btn-play" disabled>✅ Đang trang bị</button>`;
      } else if (owned) {
        actionBtnHTML = `<button class="btn btn-primary btn-equip" data-id="${h.id}">Trang bị</button>`;
      } else {
        actionBtnHTML = `<button class="btn ${canAfford ? 'btn-gold' : 'btn-soft'} btn-buy" data-id="${h.id}" ${canAfford ? '' : 'disabled'}>🪙 Mua (${h.price})</button>`;
      }

      card.innerHTML = `
        <div class="shop-item-top">
          <div class="shop-hammer-stage" style="background:${h.badgeBg}">
            ${window.GameSprites.getHammerSVG(h.id)}
          </div>
          <div>
            <div class="shop-item-title">${h.name}</div>
            <span class="shop-fx-tag">✨ ${h.effectLabel}</span>
            <div style="margin-top:5px; font-weight:900; font-size:0.86rem; color:${owned ? '#16a34a' : '#b45309'}">
              ${owned ? 'Đã sở hữu' : h.price === 0 ? 'Miễn phí' : `🪙 ${h.price} vàng`}
            </div>
          </div>
        </div>
        <p class="shop-item-desc">${h.description}</p>
        <div class="shop-item-actions">
          ${actionBtnHTML}
          <button class="btn btn-preview-fx" data-preview="${h.id}" title="Xem thử hiệu ứng đập">Thử ✨</button>
        </div>
      `;

      const buyBtn = card.querySelector('.btn-buy');
      if (buyBtn) {
        buyBtn.addEventListener('click', (e) => {
          const res = window.ProfileStorage.buyHammer(currentProfile.id, h.id);
          if (!res.ok) {
            showToast(res.error);
            return;
          }
          currentProfile = res.profile;
          window.SoundFX.playBuySuccess();
          const rect = e.currentTarget.getBoundingClientRect();
          window.FXEngine.spawnHammerEffect(h.id, rect.left + rect.width / 2, rect.top, 1.35);
          showToast(`Đã mua & trang bị ${h.name}! ✨`);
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
            window.FXEngine.spawnHammerEffect(h.id, rect.left + rect.width / 2, rect.top, 1.15);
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
          1.35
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
        actionBtnHTML = `<button class="btn ${canAfford ? 'btn-gold' : 'btn-soft'} btn-buy-season" data-season="${s.id}" ${canAfford ? '' : 'disabled'}>🪙 Mua (${s.price})</button>`;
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
            ${owned ? 'Đã sở hữu' : s.price === 0 ? 'Miễn phí' : `🪙 ${s.price} vàng`}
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

    els.statsPlayerSubtitle.textContent = `${av.emoji} ${currentProfile.name} • Tổng vàng hiện tại: ${currentProfile.gold} 🪙`;

    const tiles = [
      { val: `${currentProfile.gold} 🪙`, label: 'Vàng hiện có' },
      { val: `${s.bestRoundGold} 🪙`, label: 'Kỷ lục 1 màn' },
      { val: `${s.totalGoldEarned} 🪙`, label: 'Tổng vàng kiếm được' },
      { val: `${s.gamesPlayed}`, label: 'Số màn đã chơi' },
      { val: `${s.totalMolesHit}`, label: 'Chuột thường đã đập' },
      { val: `${s.totalSpecialHit}`, label: 'Chuột vàng 2s (+3)' },
      { val: `x${s.bestCombo}`, label: 'Combo cao nhất' },
      { val: `${currentProfile.ownedHammers.length}/${HAMMERS.length}`, label: 'Búa đã sưu tầm' },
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
