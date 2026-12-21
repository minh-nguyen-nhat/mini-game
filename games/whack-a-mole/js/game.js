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
    DIFFICULTY_LEVELS,
    GAME_MODES,
    BOSS_RUSH_STAGES,
    BOSS_RUSH_CONFIG,
    BOSS_RUSH_BLESSINGS,
    BOSS_RUSH_PACTS,
    CHARMS,
    MAX_EQUIPPED_CHARMS,
    MAX_CHARM_STACK,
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
  let selectedDifficultyId = 'normal';
  let currentShopTab = 'hammers';
  let selectedShopHammerId = HAMMERS[0].id;
  let selectedShopSeasonId = SEASONS[0].id;
  let selectedShopCharmId = (CHARMS && CHARMS[0] && CHARMS[0].id) || 'shield';
  let currentQuickPickerType = null;
  let activeLegendCritterId = 'mole';
  let previewSkins = {
    bubble: 'aqua',
    frost: 'glacier',
    diamond: 'sapphire',
    rainbow: 'prism',
    thunder: 'storm',
    phoenix: 'crimson',
    cosmic: 'indigo',
    magma: 'molten',
  };
  let activeSeasonId = 'summer';
  let isPlaying = false;
  let timeLeftSec = ROUND_DURATION_SEC;
  let roundInitialDurationSec = ROUND_DURATION_SEC;
  let elapsedSec = 0;
  let survivalLives = 3;
  let roundMaxLives = 3;
  let survivalBossWaveCount = 0;
  let survivalSpeedMilestone = 0;
  let currentPopDurationMs = 240;
  let bossSpawned = false;
  let bossWarned = false;
  let bossDuel = null;
  let bossRush = null;
  let activeCharms = {
    shieldLeft: 0,
    magnetActive: false,
    magnetBonusSecLeft: 0,
    hourglassApplied: false,
    bombReady: false,
    bombIsFree: false,
    bombUsed: false,
  };
  let blitzRushActive = false;
  let survivalCycleIndex = 0;
  let activeMapEvent = null;
  let mapEventTimeoutId = null;
  let mapEventWarnTimeoutId = null;
  let activeChallenge = null;
  let challengeWarnTimeoutId = null;
  let challengeCountThisRound = 0;
  let reversalState = null; // null | 'warning' | 'active'
  let reversalTargetType = null; // 'bear' | 'sparrow' | 'hedgehog' | 'bee'
  let reversalCycleIndex = 0;
  let reversalWarnTimeoutId = null;
  let reversalTimeoutId = null;
  let reversalTimerAnim = null;
  let scheduledEvents = { map1: false, map2: false, puzzle1: false };
  let envComboShieldsLeft = 0;
  let comboRemainingMs = 0;
  let comboDurationMs = 3500;
  let comboLastTickTs = 0;
  let lastComboDashOffset = -1;
  let comboRafId = null;
  let skillMissStreak = 0;
  let skillBonusTimeAdded = 0;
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
    bossesDefeatedCount: 0,
    bossRushCleared: 0,
    bossRushVictory: false,
    bossRushChestGold: 0,
    puzzlesSolved: 0,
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
    skySceneLayer: document.getElementById('sky-scene-layer'),
    boardSceneLayer: document.getElementById('board-scene-layer'),
    boardNightLayer: document.getElementById('board-night-layer'),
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
    hubHammerCount: document.getElementById('hub-hammer-count'),
    btnPrevHammer: document.getElementById('btn-prev-hammer'),
    btnNextHammer: document.getElementById('btn-next-hammer'),
    btnOpenHammerPicker: document.getElementById('btn-open-hammer-picker'),
    hubCosmicSkinRow: document.getElementById('hub-cosmic-skin-row'),
    hubEnvCount: document.getElementById('hub-env-count'),
    btnPrevEnv: document.getElementById('btn-prev-env'),
    btnNextEnv: document.getElementById('btn-next-env'),
    btnOpenEnvPicker: document.getElementById('btn-open-env-picker'),
    hubEnvBanner: document.getElementById('hub-env-banner'),
    hubEnvName: document.getElementById('hub-env-name'),
    hubEnvEffect: document.getElementById('hub-env-effect'),
    hubEnvAddonsRow: document.getElementById('hub-env-addons-row'),
    hubCharmsStrip: document.getElementById('hub-charms-strip'),
    critterLegend: document.getElementById('critter-legend'),
    critterDetailBar: document.getElementById('critter-detail-bar'),
    modePickerGrid: document.getElementById('mode-picker-grid'),
    difficultyPickerGrid: document.getElementById('difficulty-picker-grid'),
    modeDescText: document.getElementById('mode-desc-text'),
    shopAffordDot: document.getElementById('shop-afford-dot'),
    btnHubSound: document.getElementById('btn-hub-sound'),
    btnProfilesSound: document.getElementById('btn-profiles-sound'),
    btnProfilesHelp: document.getElementById('btn-profiles-help'),
    btnHubHelp: document.getElementById('btn-hub-help'),
    btnHubNewPlayer: document.getElementById('btn-hub-new-player'),
    modalHelp: document.getElementById('modal-help'),
    btnCloseHelp: document.getElementById('btn-close-help'),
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
    gameEnvChip: document.getElementById('game-env-chip'),
    gameTimerPill: document.getElementById('game-timer-pill'),
    gameTimer: document.getElementById('game-timer'),
    gameLivesPill: document.getElementById('game-lives-pill'),
    gameHammerMini: document.getElementById('game-hammer-mini'),
    gameHammerLabel: document.getElementById('game-hammer-label'),
    btnGameSound: document.getElementById('btn-game-sound'),
    btnQuitGame: document.getElementById('btn-quit-game'),
    meadowBoard: document.getElementById('meadow-board'),
    envEventLayer: document.getElementById('env-event-layer'),
    bossRushBar: document.getElementById('boss-rush-bar'),
    activeCharmsBar: document.getElementById('active-charms-bar'),
    btnOverdrive: document.getElementById('btn-overdrive'),
    odFill: document.getElementById('od-fill'),
    odLabel: document.getElementById('od-label'),
    btnUseBomb: document.getElementById('btn-use-bomb'),
    reversalBanner: document.getElementById('reversal-banner'),
    reversalBannerText: document.getElementById('reversal-banner-text'),
    reversalTimerFill: document.getElementById('reversal-timer-fill'),
    challengeBanner: document.getElementById('challenge-banner'),
    challengeBannerText: document.getElementById('challenge-banner-text'),
    challengeTimerFill: document.getElementById('challenge-timer-fill'),
    bushGrid: document.getElementById('bush-grid'),
    comboBadge: document.getElementById('combo-badge'),
    comboRingSvg: document.getElementById('combo-ring-svg'),
    comboRingTrack: document.getElementById('combo-ring-track'),
    comboRingBar: document.getElementById('combo-ring-bar'),
    comboText: document.getElementById('combo-text'),
    modeEventBadge: document.getElementById('mode-event-badge'),
    stunBadge: document.getElementById('stun-badge'),
    splatLayer: document.getElementById('splat-layer'),

    // Modals
    modalShop: document.getElementById('modal-shop'),
    shopGold: document.getElementById('shop-gold'),
    shopBodyScroll: document.getElementById('shop-body-scroll'),
    shopGrid: document.getElementById('shop-grid'),
    shopInspector: document.getElementById('shop-inspector'),
    shopSkinSheet: document.getElementById('shop-skin-sheet'),
    tabShopHammers: document.getElementById('tab-shop-hammers'),
    tabShopSeasons: document.getElementById('tab-shop-seasons'),
    tabShopCharms: document.getElementById('tab-shop-charms'),
    btnCloseShop: document.getElementById('btn-close-shop'),

    modalStats: document.getElementById('modal-stats'),
    statsPlayerSubtitle: document.getElementById('stats-player-subtitle'),
    statsNumbersGrid: document.getElementById('stats-numbers-grid'),
    achCountPill: document.getElementById('ach-count-pill'),
    achievementsGrid: document.getElementById('achievements-grid'),
    btnCloseStats: document.getElementById('btn-close-stats'),

    modalQuickPicker: document.getElementById('modal-quick-picker'),
    quickPickerTitle: document.getElementById('quick-picker-title'),
    quickPickerCount: document.getElementById('quick-picker-count'),
    quickPickerBody: document.getElementById('quick-picker-body'),
    quickPickerGrid: document.getElementById('quick-picker-grid'),
    quickPickerExtra: document.getElementById('quick-picker-extra'),
    btnCloseQuickPicker: document.getElementById('btn-close-quick-picker'),
    btnQuickPickerShop: document.getElementById('btn-quick-picker-shop'),

    modalSummary: document.getElementById('modal-summary'),
    summaryModeTag: document.getElementById('summary-mode-tag'),
    summaryTitle: document.getElementById('summary-title'),
    summaryRankPill: document.getElementById('summary-rank-pill'),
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

    modalBossBlessing: document.getElementById('modal-boss-blessing'),
    blessingStagePill: document.getElementById('blessing-stage-pill'),
    blessingNextPreview: document.getElementById('blessing-next-preview'),
    blessingCardsGrid: document.getElementById('blessing-cards-grid'),
    blessingOwnedBar: document.getElementById('blessing-owned-bar'),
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
    const h = getHammer(hammerId);
    if (!h || !Array.isArray(h.variants) || h.variants.length === 0) return null;
    const styleKey = `${hammerId}Style`;
    const saved = currentProfile?.[styleKey];
    return h.variants.some((v) => v.id === saved) ? saved : h.variants[0].id;
  }

  function getOwnedHammerSkins(hammerId) {
    if (!currentProfile) return [];
    const ownedKey = `owned${hammerId.charAt(0).toUpperCase()}${hammerId.slice(1)}Skins`;
    return Array.isArray(currentProfile[ownedKey]) ? currentProfile[ownedKey] : [];
  }

  function applyHammerStyleFX(hammerId, styleId) {
    if (hammerId === 'bubble' && window.FXEngine.setBubbleStyle) window.FXEngine.setBubbleStyle(styleId);
    if (hammerId === 'frost' && window.FXEngine.setFrostStyle) window.FXEngine.setFrostStyle(styleId);
    if (hammerId === 'diamond' && window.FXEngine.setDiamondStyle) window.FXEngine.setDiamondStyle(styleId);
    if (hammerId === 'rainbow') window.FXEngine.setRainbowStyle(styleId);
    if (hammerId === 'thunder') window.FXEngine.setThunderStyle(styleId);
    if (hammerId === 'phoenix') window.FXEngine.setPhoenixStyle(styleId);
    if (hammerId === 'cosmic') window.FXEngine.setCosmicStyle(styleId);
    if (hammerId === 'magma' && window.FXEngine.setMagmaStyle) window.FXEngine.setMagmaStyle(styleId);
  }

  function syncAllHammerStyleFX() {
    if (!currentProfile) return;
    applyHammerStyleFX('bubble', currentProfile.bubbleStyle || 'aqua');
    applyHammerStyleFX('frost', currentProfile.frostStyle || 'glacier');
    applyHammerStyleFX('diamond', currentProfile.diamondStyle || 'sapphire');
    applyHammerStyleFX('rainbow', currentProfile.rainbowStyle || 'prism');
    applyHammerStyleFX('thunder', currentProfile.thunderStyle || 'storm');
    applyHammerStyleFX('phoenix', currentProfile.phoenixStyle || 'crimson');
    applyHammerStyleFX('cosmic', currentProfile.cosmicStyle || 'indigo');
    applyHammerStyleFX('magma', currentProfile.magmaStyle || 'molten');
  }

  function getHammerSkills(hammerId) {
    const h = getHammer(hammerId);
    return Array.isArray(h?.skills) ? h.skills : [];
  }

  function getUnlockedHammerSkillIds(hammerId) {
    const allSkills = getHammerSkills(hammerId);
    if (!currentProfile || allSkills.length === 0) return [];
    if (!currentProfile.ownedHammers.includes(hammerId)) return [];
    const saved = Array.isArray(currentProfile.ownedHammerSkills?.[hammerId])
      ? currentProfile.ownedHammerSkills[hammerId]
      : [];
    const freeIds = allSkills.filter((s) => !s.price).map((s) => s.id);
    return Array.from(new Set([...freeIds, ...saved]));
  }

  function getUnlockedHammerSkills(hammerId) {
    const unlockedSet = new Set(getUnlockedHammerSkillIds(hammerId));
    return getHammerSkills(hammerId).filter((s) => unlockedSet.has(s.id));
  }

  function getUnlockedVisualKeys(hammerId) {
    const keys = getUnlockedHammerSkills(hammerId)
      .map((s) => s.visualKey)
      .filter(Boolean);
    return keys.length > 0 ? keys : null;
  }

  function getSeason(seasonId) {
    return SEASONS.find((s) => s.id === seasonId) || SEASONS[0];
  }

  function getMode(modeId) {
    return GAME_MODES.find((m) => m.id === modeId) || GAME_MODES[0];
  }

  function getCharm(charmId) {
    return (CHARMS || []).find((c) => c.id === charmId) || (CHARMS && CHARMS[0]) || null;
  }

  function getEquippedCharms() {
    if (!currentProfile || !Array.isArray(currentProfile.equippedCharms)) return [];
    return currentProfile.equippedCharms.filter(
      (id) => (Number(currentProfile.charmInventory?.[id]) || 0) > 0
    );
  }

  function getBossRushStage(idx = null) {
    const stages = Array.isArray(BOSS_RUSH_STAGES) ? BOSS_RUSH_STAGES : [];
    const targetIdx = idx !== null ? idx : (bossRush ? bossRush.stageIdx : 0);
    return stages[targetIdx] || stages[0] || null;
  }

  function getActiveCritterPack(seasonId = null) {
    if (!seasonId && isPlaying && selectedModeId === 'boss_rush' && bossRush) {
      const stage = getBossRushStage();
      if (stage && stage.packId) return stage.packId;
    }
    const sId = seasonId || currentProfile?.equippedSeason || activeSeasonId;
    const season = getSeason(sId);
    if (!season || !season.critterPack || !currentProfile) return null;
    const owned = Array.isArray(currentProfile.ownedMapCritterPacks) && currentProfile.ownedMapCritterPacks.includes(sId);
    if (!owned) return null;
    const active = currentProfile.activeMapCritterPacks?.[sId] !== false;
    return active ? season.critterPack.id : null;
  }

  function getCritterDisplayMeta(critterId, seasonId = null) {
    const base = CRITTERS[critterId] || CRITTERS.mole;
    const defaultIcons = {
      mole: '🐹',
      special_mole: '👑',
      king_mole: '👑',
      bear: '🐻',
      sparrow: '🐦',
      hedgehog: '🦔',
      bee: '🐝',
    };
    const defaultShort = {
      mole: 'Chuột',
      special_mole: 'Hoàng Kim',
      king_mole: 'Chuột Vua',
      bear: 'Gấu Nâu',
      sparrow: 'Chim Sẻ',
      hedgehog: 'Nhím Nâu',
      bee: 'Ong Vàng',
    };
    const defaultShortTag = {
      mole: 'Đập!',
      special_mole: 'Hiếm 2s',
      king_mole: 'Trùm',
      bear: 'Cào 1s',
      sparrow: 'Phân 2s',
      hedgehog: 'Choáng',
      bee: '-2s giờ',
    };
    const packId = getActiveCritterPack(seasonId);
    if (packId) {
      const season = getSeason(packId);
      const custom = season?.critterPack?.names?.[critterId];
      if (custom) {
        return {
          name: custom.name,
          shortName: custom.shortName || custom.name,
          shortTag: custom.shortTag || defaultShortTag[critterId] || '',
          icon: custom.icon || defaultIcons[critterId] || '🐾',
          subText: custom.subText || base.subText,
          desc: custom.desc || null,
        };
      }
    }
    return {
      name: base.name,
      shortName: defaultShort[critterId] || base.name,
      shortTag: defaultShortTag[critterId] || '',
      icon: defaultIcons[critterId] || '🐾',
      subText: base.subText,
      desc: null,
    };
  }

  function getMapSkinStyle(seasonId = null) {
    const sId = seasonId || currentProfile?.equippedSeason || activeSeasonId;
    const season = getSeason(sId);
    if (!season || !Array.isArray(season.sceneSkins)) return 'day';
    const pref = currentProfile?.mapSkinStyles?.[sId];
    return pref === 'night' ? 'night' : 'day';
  }

  function applySeasonTheme(seasonId, overrideSkinId = null) {
    const season = getSeason(seasonId);
    const skinId = overrideSkinId || getMapSkinStyle(season.id);
    const isNight = skinId === 'night' && Array.isArray(season.sceneSkins) && season.sceneSkins.some((sk) => sk.id === 'night');
    const alreadyRendered =
      activeSeasonId === season.id &&
      document.body.classList.contains(`season-${season.id}`) &&
      document.body.classList.contains('map-skin-night') === isNight &&
      (!els.skySceneLayer || els.skySceneLayer.childElementCount > 0) &&
      (!els.boardSceneLayer || els.boardSceneLayer.childElementCount > 0);

    document.body.classList.toggle('map-skin-night', isNight);
    if (els.boardNightLayer && window.GameEnvironments) {
      els.boardNightLayer.innerHTML = isNight
        ? window.GameEnvironments.getNightBoardOverlaySVG(season.id)
        : '';
    }

    if (alreadyRendered) return;

    activeSeasonId = season.id;
    SEASONS.forEach((s) => document.body.classList.remove(`season-${s.id}`));
    document.body.classList.add(`season-${season.id}`);
    window.FXEngine.setSeason(season.id);

    if (els.skySceneLayer && window.GameEnvironments) {
      els.skySceneLayer.innerHTML = window.GameEnvironments.getSkyBackdropSVG(season.id);
    }
    if (els.boardSceneLayer && window.GameEnvironments) {
      els.boardSceneLayer.innerHTML = window.GameEnvironments.getBoardBackgroundSVG(season.id);
    }

    bushStates.forEach((bush, idx) => {
      const back = bush.slotEl.querySelector('.bush-back-wrap');
      if (back) {
        back.innerHTML = window.GameSprites.getBushBackSVG(idx, season.id);
      }
      const front = bush.slotEl.querySelector('.bush-front');
      if (front) {
        front.innerHTML = window.GameSprites.getBushFrontSVG(idx, season.id);
      }
    });
  }

  function getActiveEnvEffect() {
    if (isPlaying && selectedModeId === 'boss_rush') {
      return {};
    }
    const env = getSeason(currentProfile?.equippedSeason || activeSeasonId);
    return env.effect || {};
  }

  function renderEnvEffectHTML(env) {
    const eff = env.effect || {};
    return `
      <div class="env-effect-title">${eff.title || 'Cân Bằng Chuẩn'}</div>
      <div class="env-buff-line">+ ${withGoldCoin(eff.buffText || 'Tốc độ & điểm số nguyên bản')}</div>
      ${eff.tradeoffText ? `<div class="env-tradeoff-line">- ${withGoldCoin(eff.tradeoffText)}</div>` : ''}
    `;
  }

  function getDifficulty(diffId = selectedDifficultyId) {
    return (DIFFICULTY_LEVELS || []).find((d) => d.id === diffId) || (DIFFICULTY_LEVELS && DIFFICULTY_LEVELS[1]) || {
      id: 'normal',
      name: 'Vừa',
      icon: '⚡',
      goldMult: 1.15,
      goldBadge: 'x1.15',
      shortDesc: '',
    };
  }

  function getSurvivalSpeedMultiplier() {
    if (selectedDifficultyId === 'easy') {
      return Math.min(1.75, 0.85 + elapsedSec * 0.0065);
    }
    if (selectedDifficultyId === 'hard') {
      return Math.min(3.1, 1.12 + elapsedSec * 0.016 + Math.pow(elapsedSec / 70, 1.45) * 0.38);
    }
    // Normal: smooth, fair progression without sudden crazy spikes
    return Math.min(2.35, 1.0 + elapsedSec * 0.01 + Math.pow(elapsedSec / 95, 1.4) * 0.25);
  }

  function getBasePhase() {
    if (selectedModeId === 'blitz') {
      const rushMult = blitzRushActive ? 0.82 : 1;
      if (selectedDifficultyId === 'easy') {
        return {
          popMs: blitzRushActive ? 120 : 150,
          spawnDelayMin: Math.round(230 * rushMult),
          spawnDelayMax: Math.round(380 * rushMult),
          maxSimultaneous: blitzRushActive ? 6 : 5,
          stayMinMs: Math.round(1150 * rushMult),
          stayMaxMs: Math.round(1550 * rushMult),
          specialStayMs: Math.round(980 * rushMult),
          weights: { mole: 42, special_mole: 9, bear: 13, sparrow: 14, hedgehog: 11, bee: 11 },
        };
      }
      if (selectedDifficultyId === 'hard') {
        return {
          popMs: blitzRushActive ? 85 : 105,
          spawnDelayMin: Math.round(145 * rushMult),
          spawnDelayMax: Math.round(255 * rushMult),
          maxSimultaneous: blitzRushActive ? 7 : 6,
          stayMinMs: Math.round(680 * rushMult),
          stayMaxMs: Math.round(1020 * rushMult),
          specialStayMs: Math.round(640 * rushMult),
          weights: { mole: 32, special_mole: 8, bear: 15, sparrow: 15, hedgehog: 15, bee: 15 },
        };
      }
      // Normal Blitz: super snappy pop & retreat + 10s final Blitz Rush!
      return {
        popMs: blitzRushActive ? 100 : 125,
        spawnDelayMin: Math.round(180 * rushMult),
        spawnDelayMax: Math.round(320 * rushMult),
        maxSimultaneous: blitzRushActive ? 6 : 5,
        stayMinMs: Math.round(880 * rushMult),
        stayMaxMs: Math.round(1260 * rushMult),
        specialStayMs: Math.round(780 * rushMult),
        weights: { mole: 36, special_mole: 8, bear: 14, sparrow: 14, hedgehog: 14, bee: 14 },
      };
    }

    if (selectedModeId === 'survival') {
      const speedMult = getSurvivalSpeedMultiplier();
      const popMs = Math.max(115, Math.round(240 / Math.sqrt(Math.max(0.85, speedMult))));
      const maxSimCap = selectedDifficultyId === 'easy' ? 5 : selectedDifficultyId === 'hard' ? 7 : 6;
      const simStepSec = selectedDifficultyId === 'easy' ? 32 : selectedDifficultyId === 'hard' ? 20 : 26;
      const weights =
        selectedDifficultyId === 'easy'
          ? elapsedSec < 25
            ? { mole: 54, special_mole: 10, bear: 14, sparrow: 14, hedgehog: 4, bee: 4 }
            : { mole: 44, special_mole: 10, bear: 13, sparrow: 13, hedgehog: 10, bee: 10 }
          : elapsedSec < 18
          ? { mole: 48, special_mole: 9, bear: 17, sparrow: 16, hedgehog: 5, bee: 5 }
          : elapsedSec < 45
          ? { mole: 39, special_mole: 9, bear: 14, sparrow: 14, hedgehog: 12, bee: 12 }
          : { mole: 33, special_mole: 8, bear: 15, sparrow: 15, hedgehog: 15, bee: 14 };
      return {
        speedMult,
        popMs,
        spawnDelayMin: Math.max(155, Math.round(520 / speedMult)),
        spawnDelayMax: Math.max(255, Math.round(840 / speedMult)),
        maxSimultaneous: Math.min(maxSimCap, 3 + Math.floor(elapsedSec / simStepSec)),
        stayMinMs: Math.max(760, Math.round(2600 / speedMult)),
        stayMaxMs: Math.max(1040, Math.round(3400 / speedMult)),
        specialStayMs: Math.max(660, Math.round(1900 / speedMult)),
        weights,
      };
    }

    if (selectedModeId === 'boss_rush') {
      const stageIdx = bossRush ? bossRush.stageIdx : 0;
      const diffMult = selectedDifficultyId === 'easy' ? 1.15 : selectedDifficultyId === 'hard' ? 0.85 : 1;
      const stageFactor = Math.max(0.74, 1 - stageIdx * 0.06);
      return {
        popMs: Math.max(150, Math.round((215 - stageIdx * 10) * (selectedDifficultyId === 'hard' ? 0.9 : 1))),
        spawnDelayMin: Math.round(620 * diffMult * stageFactor),
        spawnDelayMax: Math.round(980 * diffMult * stageFactor),
        maxSimultaneous: Math.min(5, 3 + (stageIdx >= 3 ? 1 : 0)),
        stayMinMs: Math.round(2100 * diffMult * stageFactor),
        stayMaxMs: Math.round(2900 * diffMult * stageFactor),
        specialStayMs: Math.round(1650 * diffMult * stageFactor),
        weights: {
          mole: 36,
          special_mole: 12,
          bear: 14,
          sparrow: 13,
          hedgehog: 13,
          bee: 12,
        },
      };
    }

    // Boss (60s) base progressive phases scaled by Difficulty
    let activePhase = DIFFICULTY_PHASES[0];
    for (const phase of DIFFICULTY_PHASES) {
      if (elapsedSec >= phase.startSec) {
        activePhase = phase;
      }
    }
    const diffSpawnMult = selectedDifficultyId === 'easy' ? 1.18 : selectedDifficultyId === 'hard' ? 0.84 : 1;
    const diffStayMult = selectedDifficultyId === 'easy' ? 1.16 : selectedDifficultyId === 'hard' ? 0.84 : 1;
    const diffPopMs = selectedDifficultyId === 'easy' ? 250 : selectedDifficultyId === 'hard' ? 190 : 225;
    return {
      ...activePhase,
      popMs: diffPopMs,
      spawnDelayMin: Math.round(activePhase.spawnDelayMin * diffSpawnMult),
      spawnDelayMax: Math.round(activePhase.spawnDelayMax * diffSpawnMult),
      maxSimultaneous: Math.min(6, activePhase.maxSimultaneous + (selectedDifficultyId === 'hard' ? 1 : 0)),
      stayMinMs: Math.round(STAY_DURATION_MIN_MS * diffStayMult),
      stayMaxMs: Math.round(STAY_DURATION_MAX_MS * diffStayMult),
      specialStayMs: Math.round(SPECIAL_MOLE_STAY_MS * diffStayMult),
    };
  }

  function isCurrentTargetCritter(type) {
    if (!type) return false;
    if (type === 'king_mole' || type === 'special_mole') return true;
    if (reversalState === 'active' && reversalTargetType) {
      return type === reversalTargetType;
    }
    return Boolean(CRITTERS[type]?.isTarget);
  }

  function getCurrentPhase() {
    const base = getBasePhase();
    const env = getActiveEnvEffect();
    let weights = { ...base.weights };

    // Survival Rule Reversal (Type A): boost swapped target critter to ~46%, normal mole becomes forbidden decoy!
    if (reversalState === 'active' && reversalTargetType) {
      const others = ['bear', 'sparrow', 'hedgehog', 'bee'].filter((id) => id !== reversalTargetType);
      weights = {
        mole: 26,
        special_mole: 8,
        bear: 0,
        sparrow: 0,
        hedgehog: 0,
        bee: 0,
      };
      weights[reversalTargetType] = 46;
      others.forEach((id) => {
        weights[id] = 7;
      });
    } else if (activeMapEvent === 'golden_swarm') {
      // Mù Cang Chải periodic event: Golden Swarm (pure visual focus!)
      weights = {
        mole: 0,
        special_mole: 46,
        bear: 0,
        sparrow: 28,
        hedgehog: 0,
        bee: 26,
      };
    } else if (env.goldenRateBoost && weights.special_mole > 0 && weights.mole > 0) {
      // Mù Cang Chải passive: boost Golden Mole share (+40% from normal mole)
      const extra = Math.min(
        Math.floor(weights.mole * 0.5),
        Math.round(weights.special_mole * env.goldenRateBoost)
      );
      weights.special_mole += extra;
      weights.mole -= extra;
    }

    // Golden Magnet Charm: +60% Golden Mole spawn share across the entire round!
    if (activeCharms.magnetActive && activeMapEvent !== 'golden_swarm' && weights.special_mole > 0 && weights.mole > 0) {
      const extraMagnet = Math.min(
        Math.floor(weights.mole * 0.55),
        Math.max(4, Math.round(weights.special_mole * 0.6))
      );
      weights.special_mole += extraMagnet;
      weights.mole -= extraMagnet;
    }

    let spawnDelayMult = env.spawnDelayMult || 1;
    if (activeMapEvent === 'heat_rush') spawnDelayMult *= 0.78;
    if (activeMapEvent === 'lava_eruption') spawnDelayMult *= 0.74;
    if (activeMapEvent === 'petal_gust') spawnDelayMult *= 0.86;
    if (activeMapEvent === 'golden_swarm') spawnDelayMult *= 0.82;
    if (bossDuel && !bossDuel.isSurvivalWave && selectedModeId !== 'boss_rush') spawnDelayMult *= 1.38;

    const stayMult = env.stayMult || 1;
    const specialStayMult = env.specialStayMult || 1;

    const baseStayMin = base.stayMinMs || STAY_DURATION_MIN_MS;
    const baseStayMax = base.stayMaxMs || STAY_DURATION_MAX_MS;
    const baseSpecialStay = base.specialStayMs || SPECIAL_MOLE_STAY_MS;

    return {
      ...base,
      weights,
      spawnDelayMin: Math.max(115, Math.round(base.spawnDelayMin * spawnDelayMult)),
      spawnDelayMax: Math.max(195, Math.round(base.spawnDelayMax * spawnDelayMult)),
      maxSimultaneous: Math.min(BUSH_COUNT - 1, base.maxSimultaneous + (env.maxSimDelta || 0) + (activeMapEvent === 'golden_swarm' ? 1 : 0)),
      stayMinMs: Math.max(460, Math.round(baseStayMin * stayMult)),
      stayMaxMs: Math.max(660, Math.round(baseStayMax * stayMult)),
      specialStayMs: Math.max(450, Math.round(baseSpecialStay * stayMult * specialStayMult)),
    };
  }

  function showModeEventBadge(text, variantClass = '', durationMs = 2200) {
    if (!els.modeEventBadge) return;
    els.modeEventBadge.innerHTML = withGoldCoin(text);
    els.modeEventBadge.classList.remove('hidden', 'event-boss', 'event-fever', 'event-warn', 'event-map', 'event-puzzle');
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
      els.modeEventBadge.classList.remove('event-boss', 'event-fever', 'event-warn', 'event-map', 'event-puzzle');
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
    document.body.classList.toggle('in-gameplay', name === 'game');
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
    if (els.btnHubSound) els.btnHubSound.textContent = icon;
    if (els.btnProfilesSound) els.btnProfilesSound.textContent = icon;
    if (els.btnGameSound) els.btnGameSound.textContent = icon;
  }

  // ==================== INIT ====================
  const CRITTER_LEGEND_INFO = {
    mole: {
      name: 'Chuột Chũi',
      tag: '+1 🪙',
      tone: 'good',
      desc: 'Ở lại 3–4s • Đập liên tiếp để tích Combo thưởng thêm vàng.',
    },
    special_mole: {
      name: 'Chuột Hoàng Kim',
      tag: '+3 🪙',
      tone: 'special',
      desc: 'Siêu hiếm • Chỉ lộ mặt 2 giây, nhanh tay hốt thưởng lớn!',
    },
    bear: {
      name: 'Gấu Nâu',
      tag: '-2 🪙',
      tone: 'bad',
      desc: 'Rất dữ! Đập nhầm bị cào 3 vuốt che giữa màn hình (1s).',
    },
    sparrow: {
      name: 'Chim Sẻ Vàng',
      tag: '-1 🪙',
      tone: 'bad',
      desc: 'Đập nhầm bị phịch phân to che giữa màn hình (2s).',
    },
    hedgehog: {
      name: 'Nhím Nâu',
      tag: '-1 🪙',
      tone: 'tricky',
      desc: 'Đập nhầm dính gai làm choáng búa 1.5 giây!',
    },
    bee: {
      name: 'Ong Vàng',
      tag: '-1 🪙',
      tone: 'tricky',
      desc: 'Đập nhầm bị ong đốt trừ ngay 2 giây thời gian!',
    },
  };

  function init() {
    window.FXEngine.init(els.fxCanvas);
    upgradeStaticCoins();
    populateLegendSprites();
    initCritterLegend();
    buildAvatarPicker();
    buildModePicker();
    buildMeadowBushes();
    applySeasonTheme('summer');
    bindEvents();

    // Auto-enter Hub directly with the most recently played profile (auto-create starter if none exists)
    let profiles = window.ProfileStorage.loadAll();
    if (profiles.length === 0) {
      const created = window.ProfileStorage.createProfile('Người chơi 1', AVATARS[0].id);
      if (created.ok && created.profile) {
        profiles = [created.profile];
      }
    }
    if (profiles.length > 0) {
      const sorted = [...profiles].sort((a, b) => (b.lastPlayedAt || 0) - (a.lastPlayedAt || 0));
      selectProfile(sorted[0].id, false);
    } else {
      renderProfilesScreen();
    }
  }

  function initCritterLegend() {
    if (!els.critterLegend) return;
    els.critterLegend.querySelectorAll('.legend-item[data-critter]').forEach((item) => {
      item.addEventListener('click', () => {
        window.SoundFX.playClick();
        selectLegendCritter(item.dataset.critter);
      });
    });
    selectLegendCritter(activeLegendCritterId);
  }

  function selectLegendCritter(critterId) {
    const info = CRITTER_LEGEND_INFO[critterId] || CRITTER_LEGEND_INFO.mole;
    activeLegendCritterId = critterId in CRITTER_LEGEND_INFO ? critterId : 'mole';
    const meta = getCritterDisplayMeta(activeLegendCritterId);
    if (els.critterLegend) {
      els.critterLegend.querySelectorAll('.legend-item[data-critter]').forEach((item) => {
        const isActive = item.dataset.critter === activeLegendCritterId;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-selected', String(isActive));
      });
    }
    if (els.critterDetailBar) {
      const descText = meta.desc || info.desc;
      els.critterDetailBar.className = `critter-detail-bar tone-${info.tone}`;
      els.critterDetailBar.innerHTML = `
        <strong class="detail-name">${meta.icon} ${meta.name}</strong>
        <span class="detail-badge">${withGoldCoin(info.tag)}</span>
        <span class="detail-sep">•</span>
        <span class="detail-text">${withGoldCoin(descText)}</span>
      `;
    }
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
    buildDifficultyPicker();
    syncModePickerUI();
  }

  function buildDifficultyPicker() {
    if (!els.difficultyPickerGrid || !Array.isArray(DIFFICULTY_LEVELS)) return;
    els.difficultyPickerGrid.innerHTML = '';
    DIFFICULTY_LEVELS.forEach((diff) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'diff-pill' + (diff.id === selectedDifficultyId ? ' active' : '');
      btn.dataset.diff = diff.id;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(diff.id === selectedDifficultyId));
      btn.title = diff.shortDesc || '';
      btn.innerHTML = `<span>${diff.icon} ${diff.name}</span><span class="diff-pill-mult">${diff.goldBadge}</span>`;
      btn.addEventListener('click', () => {
        window.SoundFX.playClick();
        selectedDifficultyId = diff.id;
        if (currentProfile && window.ProfileStorage.setDifficulty) {
          const res = window.ProfileStorage.setDifficulty(currentProfile.id, diff.id);
          if (res.ok) currentProfile = res.profile;
        }
        syncModePickerUI();
      });
      els.difficultyPickerGrid.appendChild(btn);
    });
  }

  function syncModePickerUI() {
    const mode = getMode(selectedModeId);
    const diff = getDifficulty(selectedDifficultyId);
    if (els.modePickerGrid) {
      els.modePickerGrid.querySelectorAll('.mode-btn').forEach((btn) => {
        const isActive = btn.dataset.modeId === mode.id;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-checked', String(isActive));
      });
    }
    if (els.difficultyPickerGrid) {
      els.difficultyPickerGrid.querySelectorAll('.diff-pill').forEach((btn) => {
        const isActive = btn.dataset.diff === diff.id;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-checked', String(isActive));
      });
    }
    if (els.modeDescText) {
      const modeDescByDiff = {
        boss: {
          easy: '<strong>60s • x1 vàng</strong> — 15s cuối đấu Trùm đổi hố &amp; gồng chiêu.<br>Đập ngay khi Trùm gồng để phá chiêu (chưa có Khiên Gai).',
          normal: '<strong>60s • x1.15 vàng</strong> — 15s cuối đấu Trùm đổi hố &amp; phá chiêu.<br>Trùm có <strong>Khiên Gai</strong> (đừng đập lúc khiên bật!) &amp; đố nhanh.',
          hard: '<strong>60s • x1.35 vàng</strong> — Trùm đổi hố nhanh, 2 Khiên Gai &amp; phản công -2s.<br>Mở đầy đủ đố nhanh và sự kiện bản đồ.',
        },
        boss_rush: {
          easy: '<strong>68s · 4 ❤️ • Rương +120 🪙</strong> — Hạ lần lượt 6 Trùm (cuối: Hỏa Long Vương).<br>Có Phản đòn đúng nhịp, Hộ Vệ hồi máu, gỡ Bom, Phá Ấn ①→③ &amp; Thanh Nộ.',
          normal: '<strong>62s · 4 ❤️ • Rương +180 🪙 (x1.15)</strong> — 6 Trùm + chọn Thẻ Giao Kèo rủi ro.<br>Dùng Phản đòn đúng nhịp, gỡ Bom, Phá Ấn ①→③ &amp; Thanh Nộ ×2 sát thương.',
          hard: '<strong>56s · 3 ❤️ • Rương +250 🪙 (x1.35)</strong> — 6 Trùm cuồng nộ + Giao Kèo rủi ro.<br>Phản đòn chuẩn, gỡ Bom &amp; Phá Ấn ①→③ để đạt Hạng S+ (+75 🪙).',
        },
        survival: {
          easy: '<strong>Vô tận · 3 ❤️ • x1 vàng</strong> — Tốc độ tăng êm (tối đa x1.7).<br>Mất tim khi đập nhầm thú bạn hoặc để lỡ chuột; có Mini-Boss &amp; Sự kiện bản đồ.',
          normal: '<strong>Vô tận · 3 ❤️ • x1.15 vàng</strong> — Tốc độ cân bằng (tối đa x2.3).<br>Xen kẽ thử thách <strong>Đố nhanh</strong> &amp; <strong>Đảo Luật</strong> để giữ nhịp phản xạ.',
          hard: '<strong>Vô tận · 3 ❤️ • x1.35 vàng</strong> — Tốc độ cao (tối đa x3.1).<br>Liên tục xuất hiện Đố nhanh, Đảo Luật và thú bạn dày đặc hơn.',
        },
        blitz: {
          easy: '<strong>30s • x1 vàng</strong> — Thú trồi thụt nhanh gọn, không đố popup.<br><strong>10s cuối Siêu Xung:</strong> tất cả vàng thưởng ×2!',
          normal: '<strong>30s • x1.15 vàng</strong> — Tốc độ chớp nhoáng kèm Sự kiện bản đồ.<br><strong>10s cuối Siêu Xung:</strong> gom chuỗi Combo để ăn ×2 vàng!',
          hard: '<strong>30s • x1.35 vàng</strong> — Cực tốc, mở thêm Đố nhanh giữ nhịp.<br><strong>10s cuối Siêu Xung:</strong> phản xạ cực nhanh để nhân đôi vàng!',
        },
      };
      const line = (modeDescByDiff[mode.id] && modeDescByDiff[mode.id][diff.id]) || mode.glanceDesc || mode.shortDesc;
      els.modeDescText.innerHTML = withGoldCoin(line);
      els.modeDescText.title = `${mode.shortDesc} | ${diff.shortDesc}`;
    }
    if (els.btnStartGame) {
      els.btnStartGame.innerHTML = '<span>▶️</span> Bắt Đầu';
    }
  }

  function populateLegendSprites() {
    const themePack = getActiveCritterPack();
    document.querySelectorAll('[data-sprite]').forEach((node) => {
      const cId = node.dataset.sprite;
      const meta = getCritterDisplayMeta(cId);
      node.innerHTML = window.GameSprites.getCritterSVG(cId, false, themePack ? { themePack } : null);
      const itemBtn = node.closest('.legend-item[data-critter]');
      if (itemBtn) {
        const nameEl = itemBtn.querySelector('.legend-short-name');
        if (nameEl) nameEl.textContent = meta.shortName;
        const tagEl = itemBtn.querySelector('.legend-short-tag');
        if (tagEl && meta.shortTag) tagEl.textContent = meta.shortTag;
      }
    });
    selectLegendCritter(activeLegendCritterId);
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
        <div class="boss-state-tag hidden"></div>
        <div class="boss-hp-bar hidden">
          <div class="boss-hp-fill"></div>
          <div class="boss-hp-gate-notch hidden"></div>
          <span class="boss-hp-text"></span>
        </div>
        <div class="bush-back-wrap">${window.GameSprites.getBushBackSVG(i, activeSeasonId)}</div>
        <div class="critter-stage">
          <div class="critter-wrap"></div>
        </div>
        <div class="bush-front">${window.GameSprites.getBushFrontSVG(i, activeSeasonId)}</div>
        <div class="bush-timer-track"><div class="bush-timer-fill"></div></div>
      `;

      const critterWrap = slot.querySelector('.critter-wrap');
      const timerFill = slot.querySelector('.bush-timer-fill');
      const bossHpBar = slot.querySelector('.boss-hp-bar');
      const bossHpFill = slot.querySelector('.boss-hp-fill');
      const bossHpGateNotch = slot.querySelector('.boss-hp-gate-notch');
      const bossHpText = slot.querySelector('.boss-hp-text');
      const bossStateTag = slot.querySelector('.boss-state-tag');

      const state = {
        index: i,
        slotEl: slot,
        critterEl: critterWrap,
        timerFillEl: timerFill,
        bossHpBarEl: bossHpBar,
        bossHpFillEl: bossHpFill,
        bossHpGateNotchEl: bossHpGateNotch,
        bossHpTextEl: bossHpText,
        bossStateTagEl: bossStateTag,
        active: false,
        whacked: false,
        critterType: null,
        hp: 1,
        maxHp: 1,
        frozenArmor: 0,
        wasFrozenMole: false,
        puzzleRole: null,
        puzzleLabel: null,
        arenaRole: null,
        arenaSealNum: 0,
        arenaTickId: null,
        arenaTimeoutId: null,
        lavaHazardUntil: 0,
        lavaTimeoutId: null,
        expiresAt: 0,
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
    const minY = isNarrow ? 21 : 22;
    const maxY = isNarrow ? 89 : 85;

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

  // ==================== INLINE PROFILES SWITCHER (RIGHT PANEL) ====================
  function renderProfilesScreen() {
    const profiles = window.ProfileStorage.loadAll();
    if (els.profileCountBadge) {
      els.profileCountBadge.textContent = `${profiles.length}/${MAX_PLAYERS}`;
    }
    if (els.btnHubNewPlayer) {
      els.btnHubNewPlayer.classList.toggle('hidden', profiles.length >= MAX_PLAYERS);
    }
    if (!els.profilesGrid) return;
    els.profilesGrid.innerHTML = '';

    const sorted = [...profiles].sort((a, b) => (b.lastPlayedAt || 0) - (a.lastPlayedAt || 0));
    sorted.forEach((p) => {
      const av = getAvatar(p.avatarId);
      const isCurrent = Boolean(currentProfile && currentProfile.id === p.id);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `hub-profile-chip${isCurrent ? ' active' : ''}`;
      card.innerHTML = `
        <span class="hub-prof-av" style="background:${av.bg}">${av.emoji}</span>
        <span class="hub-prof-info">
          <strong class="hub-prof-name"></strong>
          <span class="hub-prof-gold">${goldCoinHTML()} ${p.gold}</span>
        </span>
        ${sorted.length > 1 ? '<span class="hub-prof-del" role="button" tabindex="0" title="Xóa nhân vật" aria-label="Xóa nhân vật">✕</span>' : ''}
      `;
      card.querySelector('.hub-prof-name').textContent = p.name;

      card.addEventListener('click', (e) => {
        if (e.target.closest('.hub-prof-del')) return;
        if (currentProfile && currentProfile.id === p.id) return;
        window.SoundFX.playClick();
        selectProfile(p.id, true);
        showToast(`Đã chuyển sang ${p.name}!`);
      });

      const delEl = card.querySelector('.hub-prof-del');
      if (delEl) {
        delEl.addEventListener('click', (e) => {
          e.stopPropagation();
          const confirmed = window.confirm(`Bạn có chắc muốn xóa nhân vật "${p.name}" cùng toàn bộ vàng và thành tích?`);
          if (confirmed) {
            window.SoundFX.playClick();
            const deletingCurrent = currentProfile && currentProfile.id === p.id;
            window.ProfileStorage.deleteProfile(p.id);
            showToast(`Đã xóa nhân vật "${p.name}".`);
            let remaining = window.ProfileStorage.loadAll();
            if (remaining.length === 0) {
              const created = window.ProfileStorage.createProfile('Người chơi 1', AVATARS[0].id);
              if (created.ok && created.profile) remaining = [created.profile];
            }
            if (deletingCurrent && remaining.length > 0) {
              const nextSorted = [...remaining].sort((a, b) => (b.lastPlayedAt || 0) - (a.lastPlayedAt || 0));
              selectProfile(nextSorted[0].id, false);
            } else {
              renderProfilesScreen();
            }
          }
        });
      }

      els.profilesGrid.appendChild(card);
    });
  }

  function openCreateForm() {
    if (!els.createBox) return;
    els.createBox.classList.remove('hidden');
    if (els.createError) els.createError.classList.add('hidden');
    if (els.inputPlayerName) {
      els.inputPlayerName.value = '';
      els.inputPlayerName.focus();
    }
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
    selectProfile(res.profile.id, true);
  }

  function selectProfile(profileId, touchTimestamp = true) {
    currentProfile = window.ProfileStorage.getProfile(profileId);
    if (!currentProfile) return;
    if (touchTimestamp) {
      currentProfile = window.ProfileStorage.updateProfile(currentProfile) || currentProfile;
    }
    selectedModeId = GAME_MODES[0].id;
    selectedDifficultyId = currentProfile.selectedDifficulty || 'normal';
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
    syncAllHammerStyleFX();

    if (els.hubAvatar) {
      els.hubAvatar.textContent = av.emoji;
      els.hubAvatar.style.background = av.bg;
    }
    if (els.hubPlayerName) els.hubPlayerName.textContent = currentProfile.name;
    if (els.hubPlayerBest) {
      els.hubPlayerBest.textContent = `🏆 ${currentProfile.stats.bestRoundGold} • ${currentProfile.stats.gamesPlayed} màn`;
    }
    if (els.hubGold) els.hubGold.textContent = currentProfile.gold;
    renderProfilesScreen();

    els.hubHammerIcon.innerHTML = window.GameSprites.getHammerSVG(hammer.id, '', getHammerVariant(hammer.id));
    els.hubHammerName.textContent = hammer.shortName;
    els.hubHammerName.title = hammer.name;
    const allHammerSkills = getHammerSkills(hammer.id);
    if (allHammerSkills.length > 0) {
      const unlockedSkills = getUnlockedHammerSkills(hammer.id);
      els.hubHammerFx.textContent = `⚔️ ${unlockedSkills.length}/${allHammerSkills.length} kỹ năng`;
      els.hubHammerFx.title = unlockedSkills.map((s) => s.name).join(' • ');
    } else {
      els.hubHammerFx.textContent = hammer.effectLabel;
      els.hubHammerFx.title = hammer.effectLabel;
    }
    renderHubQuickLoadout(hammer, season);

    const canAffordHammer = HAMMERS.some(
      (h) => !currentProfile.ownedHammers.includes(h.id) && currentProfile.gold >= h.price
    );
    const canAffordSeason = SEASONS.some(
      (s) => !currentProfile.ownedSeasons.includes(s.id) && currentProfile.gold >= s.price
    );
    const canAffordExtraHammerSkin = HAMMERS.some((h) => {
      if (!h.variants || !currentProfile.ownedHammers.includes(h.id)) return false;
      const ownedSkins = getOwnedHammerSkins(h.id);
      return ownedSkins.length < h.variants.length && currentProfile.gold >= (h.extraSkinPrice || 800);
    });
    const canAffordHammerSkill = currentProfile.ownedHammers.some((hId) => {
      const unlocked = new Set(getUnlockedHammerSkillIds(hId));
      return getHammerSkills(hId).some(
        (sk) => sk.price > 0 && !unlocked.has(sk.id) && currentProfile.gold >= sk.price
      );
    });
    const canAffordMapAddon = SEASONS.some((s) => {
      if (!currentProfile.ownedSeasons.includes(s.id)) return false;
      if (
        s.critterPack &&
        !(currentProfile.ownedMapCritterPacks || []).includes(s.id) &&
        currentProfile.gold >= s.critterPack.price
      ) {
        return true;
      }
      if (
        Array.isArray(s.sceneSkins) &&
        s.sceneSkins.length > 1 &&
        !((currentProfile.ownedMapSkins?.[s.id] || []).includes('night')) &&
        currentProfile.gold >= (s.extraScenePrice || 1500)
      ) {
        return true;
      }
      return false;
    });
    els.shopAffordDot.classList.toggle(
      'hidden',
      !(canAffordHammer || canAffordSeason || canAffordExtraHammerSkin || canAffordHammerSkill || canAffordMapAddon)
    );
    syncModePickerUI();
  }

  function renderHubQuickLoadout(equippedHammer, equippedEnv) {
    if (!currentProfile) return;

    // 1. Owned Hammers Quick Switcher
    const ownedHammers = HAMMERS.filter((h) => currentProfile.ownedHammers.includes(h.id));
    if (els.hubHammerCount) {
      els.hubHammerCount.textContent = `${ownedHammers.length}/${HAMMERS.length}`;
    }
    if (els.btnPrevHammer) els.btnPrevHammer.disabled = ownedHammers.length <= 1;
    if (els.btnNextHammer) els.btnNextHammer.disabled = ownedHammers.length <= 1;

    // Compact inline skin switcher when equipped hammer owns 2+ skins
    if (els.hubCosmicSkinRow) {
      const ownedSkins = getOwnedHammerSkins(equippedHammer.id);
      const activeSkin = getHammerVariant(equippedHammer.id);
      if (equippedHammer.variants && ownedSkins.length > 1) {
        const ownedVariants = equippedHammer.variants.filter((v) => ownedSkins.includes(v.id));
        const activeIdx = Math.max(0, ownedVariants.findIndex((v) => v.id === activeSkin));
        const activeVar = ownedVariants[activeIdx] || ownedVariants[0];
        els.hubCosmicSkinRow.classList.remove('hidden');
        els.hubCosmicSkinRow.innerHTML = `<button type="button" class="skin-mini-pill active" data-cycle-skin="1" title="Chạm đổi nhanh skin ${equippedHammer.shortName}">${activeVar.label} (${activeIdx + 1}/${ownedVariants.length}) ↻</button>`;
        const cycleBtn = els.hubCosmicSkinRow.querySelector('[data-cycle-skin]');
        if (cycleBtn) {
          cycleBtn.addEventListener('click', () => {
            const nextVar = ownedVariants[(activeIdx + 1) % ownedVariants.length];
            equipHammerSkinQuick(equippedHammer, nextVar.id);
          });
        }
      } else {
        els.hubCosmicSkinRow.classList.add('hidden');
        els.hubCosmicSkinRow.innerHTML = '';
      }
    }

    // 2. Owned Environments Quick Switcher
    const ownedEnvs = SEASONS.filter((s) => currentProfile.ownedSeasons.includes(s.id));
    if (els.hubEnvCount) {
      els.hubEnvCount.textContent = `${ownedEnvs.length}/${SEASONS.length}`;
    }
    if (els.btnPrevEnv) els.btnPrevEnv.disabled = ownedEnvs.length <= 1;
    if (els.btnNextEnv) els.btnNextEnv.disabled = ownedEnvs.length <= 1;
    if (els.hubEnvBanner) {
      els.hubEnvBanner.style.background = equippedEnv.previewBg;
      els.hubEnvBanner.innerHTML = window.GameEnvironments
        ? window.GameEnvironments.getShopBannerSVG(equippedEnv.id)
        : '';
    }
    if (els.hubEnvName) {
      els.hubEnvName.textContent = equippedEnv.shortName;
      els.hubEnvName.title = equippedEnv.name;
    }
    if (els.hubEnvEffect) {
      const eff = equippedEnv.effect || {};
      const badge = eff.badge || 'Chuẩn';
      els.hubEnvEffect.innerHTML = withGoldCoin(badge);
      els.hubEnvEffect.title = `${eff.title || ''}: ${eff.buffText || ''}${eff.tradeoffText ? ' | ' + eff.tradeoffText : ''}`;
    }

    // Quick Map Add-on Pills (Critter Pack toggle & Day/Night Scene Skin)
    if (els.hubEnvAddonsRow) {
      const pills = [];
      const hasPack =
        equippedEnv.critterPack &&
        Array.isArray(currentProfile.ownedMapCritterPacks) &&
        currentProfile.ownedMapCritterPacks.includes(equippedEnv.id);
      if (hasPack) {
        const packOn = currentProfile.activeMapCritterPacks?.[equippedEnv.id] !== false;
        const shortPack = equippedEnv.critterPack.shortLabel || '🐾 Thú';
        pills.push(
          `<button type="button" class="skin-mini-pill ${packOn ? 'active' : ''}" data-hub-toggle-pack="${equippedEnv.id}" title="Bật/tắt ${equippedEnv.critterPack.name}">${shortPack}: ${packOn ? 'Bật' : 'Tắt'}</button>`
        );
      }
      const ownedSkins = Array.isArray(currentProfile.ownedMapSkins?.[equippedEnv.id])
        ? currentProfile.ownedMapSkins[equippedEnv.id]
        : [];
      if (equippedEnv.sceneSkins && ownedSkins.length > 1) {
        const curSkin = getMapSkinStyle(equippedEnv.id);
        const nextSkin = curSkin === 'night' ? 'day' : 'night';
        const isNightNow = curSkin === 'night';
        const curObj = equippedEnv.sceneSkins.find((sk) => sk.id === curSkin);
        const shortSkinLabel = isNightNow ? '🌌 Đêm' : '☀️ Ngày';
        pills.push(
          `<button type="button" class="skin-mini-pill ${isNightNow ? 'active' : ''}" data-hub-map-skin="${nextSkin}" title="Đang dùng: ${curObj ? curObj.label : shortSkinLabel} (chạm để đổi Ngày/Đêm)">${shortSkinLabel}</button>`
        );
      }
      if (pills.length > 0) {
        els.hubEnvAddonsRow.innerHTML = pills.join('');
        els.hubEnvAddonsRow.classList.remove('hidden');
        const packBtn = els.hubEnvAddonsRow.querySelector('[data-hub-toggle-pack]');
        if (packBtn) {
          packBtn.addEventListener('click', () => {
            const res = window.ProfileStorage.toggleMapCritterPack(currentProfile.id, equippedEnv.id);
            if (res.ok) {
              currentProfile = res.profile;
              window.SoundFX.playClick();
              renderHubScreen();
            }
          });
        }
        els.hubEnvAddonsRow.querySelectorAll('[data-hub-map-skin]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const nextSkin = btn.dataset.hubMapSkin;
            const res = window.ProfileStorage.equipMapSkin(currentProfile.id, equippedEnv.id, nextSkin);
            if (res.ok) {
              currentProfile = res.profile;
              window.SoundFX.playClick();
              applySeasonTheme(equippedEnv.id, nextSkin);
              renderHubScreen();
            }
          });
        });
      } else {
        els.hubEnvAddonsRow.classList.add('hidden');
        els.hubEnvAddonsRow.innerHTML = '';
      }
    }

    populateLegendSprites();
    renderHubCharmsStrip();
  }

  function renderHubCharmsStrip() {
    if (!els.hubCharmsStrip || !currentProfile || !Array.isArray(CHARMS)) return;
    const inv = currentProfile.charmInventory || {};
    const equipped = getEquippedCharms();
    const maxEq = MAX_EQUIPPED_CHARMS || 2;
    const ownedCharms = CHARMS.filter((c) => (Number(inv[c.id]) || 0) > 0);

    const pillsHTML =
      ownedCharms.length > 0
        ? ownedCharms
            .map((c) => {
              const qty = Number(inv[c.id]) || 0;
              const isEq = equipped.includes(c.id);
              return `<button type="button" class="hub-charm-pill ${isEq ? 'equipped' : ''}" data-hub-charm="${c.id}" style="--charm-accent:${c.accent}" title="${c.name}: ${c.effectSummary}"><span>${c.icon}</span><span class="hub-charm-name">${c.shortName}</span><span class="hub-charm-qty">×${qty}</span>${isEq ? '<span class="hub-charm-check">✓</span>' : ''}</button>`;
            })
            .join('')
        : `<span class="hub-charm-empty">Chưa có bùa • Mang tối đa ${maxEq} bùa hỗ trợ</span>`;

    els.hubCharmsStrip.innerHTML = `
      <div class="hub-charms-head">
        <span class="hub-charms-label">🎒 Bùa (${equipped.length}/${maxEq})</span>
      </div>
      <div class="hub-charms-list">
        ${pillsHTML}
      </div>
      <button type="button" class="hub-charm-shop-btn" data-open-charm-shop="1" title="Mua thêm Bùa Bổ Trợ">+ Bùa</button>
    `;

    els.hubCharmsStrip.querySelectorAll('[data-hub-charm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const charmId = btn.dataset.hubCharm;
        const res = window.ProfileStorage.toggleEquipCharm(currentProfile.id, charmId);
        if (res.ok) {
          currentProfile = res.profile;
          window.SoundFX.playClick();
          renderHubCharmsStrip();
          syncModePickerUI();
        }
      });
    });

    const shopBtn = els.hubCharmsStrip.querySelector('[data-open-charm-shop]');
    if (shopBtn) {
      shopBtn.addEventListener('click', () => {
        window.SoundFX.playClick();
        openShop('charms');
      });
    }
  }

  function equipHammerSkinQuick(hammer, skinId) {
    if (!currentProfile) return;
    const res = window.ProfileStorage.equipHammerSkin(currentProfile.id, hammer.id, skinId);
    if (!res.ok) return;
    currentProfile = res.profile;
    applyHammerStyleFX(hammer.id, skinId);
    window.SoundFX.playHitMole(hammer.id);
    const anchor = els.hubHammerIcon ? els.hubHammerIcon.getBoundingClientRect() : null;
    const fxX = anchor && anchor.width ? anchor.left + anchor.width / 2 : window.innerWidth / 2;
    const fxY = anchor && anchor.height ? anchor.top + anchor.height / 2 : window.innerHeight * 0.45;
    window.FXEngine.spawnHammerEffect(
      hammer.id,
      fxX,
      fxY,
      1.05,
      skinId,
      getUnlockedVisualKeys(hammer.id)
    );
    renderHubScreen();
    if (currentQuickPickerType === 'hammers' && !els.modalQuickPicker.classList.contains('hidden')) {
      renderQuickPicker();
    }
  }

  function openQuickPicker(type) {
    if (!currentProfile) return;
    currentProfile = window.ProfileStorage.getProfile(currentProfile.id) || currentProfile;
    currentQuickPickerType = type;
    renderQuickPicker();
    if (els.quickPickerBody) els.quickPickerBody.scrollTop = 0;
    els.modalQuickPicker.classList.remove('hidden');
  }

  function closeQuickPicker() {
    els.modalQuickPicker.classList.add('hidden');
    currentQuickPickerType = null;
  }

  function renderQuickPicker() {
    if (!currentProfile || !currentQuickPickerType) return;
    els.quickPickerGrid.innerHTML = '';
    els.quickPickerExtra.classList.add('hidden');
    els.quickPickerExtra.innerHTML = '';

    if (currentQuickPickerType === 'hammers') {
      const owned = HAMMERS.filter((h) => currentProfile.ownedHammers.includes(h.id));
      const remaining = HAMMERS.length - owned.length;
      els.quickPickerTitle.textContent = '🔨 Đổi Búa Nhanh';
      els.quickPickerCount.textContent = `${owned.length}/${HAMMERS.length}`;
      els.quickPickerGrid.className = 'quick-picker-grid picker-grid-hammers';

      owned.forEach((h) => {
        const isEquipped = currentProfile.equippedHammer === h.id;
        const variantId = getHammerVariant(h.id);
        const allSkills = getHammerSkills(h.id);
        const unlockedSkills = getUnlockedHammerSkills(h.id);
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'picker-tile picker-hammer-tile' + (isEquipped ? ' active' : '');
        card.innerHTML = `
          ${isEquipped ? '<span class="picker-check">✓</span>' : ''}
          <div class="picker-hammer-art" style="background:${h.badgeBg}">
            ${window.GameSprites.getHammerSVG(h.id, '', variantId)}
          </div>
          <strong class="picker-tile-name">${h.shortName}</strong>
          <span class="picker-tile-sub">${allSkills.length > 0 ? `⚔️ ${unlockedSkills.length}/${allSkills.length}` : 'Cơ bản'}</span>
        `;
        card.addEventListener('click', () => {
          if (h.id !== currentProfile.equippedHammer) {
            quickEquipHammer(h.id);
          } else {
            window.SoundFX.playClick();
          }
          closeQuickPicker();
        });
        els.quickPickerGrid.appendChild(card);
      });

      // Show skin switcher inside picker if equipped hammer has 2+ owned skins
      const eqHammer = getHammer(currentProfile.equippedHammer);
      const ownedSkins = getOwnedHammerSkins(eqHammer.id);
      if (eqHammer.variants && ownedSkins.length > 1) {
        const activeSkin = getHammerVariant(eqHammer.id);
        els.quickPickerExtra.classList.remove('hidden');
        els.quickPickerExtra.innerHTML = `
          <div class="picker-extra-label">Đổi skin ${eqHammer.shortName}</div>
          <div class="picker-skin-pills">
            ${eqHammer.variants
              .filter((v) => ownedSkins.includes(v.id))
              .map(
                (v) =>
                  `<button type="button" class="quick-pill ${activeSkin === v.id ? 'active' : ''}" data-picker-skin="${v.id}">${v.label}</button>`
              )
              .join('')}
          </div>
        `;
        els.quickPickerExtra.querySelectorAll('[data-picker-skin]').forEach((btn) => {
          btn.addEventListener('click', () => {
            equipHammerSkinQuick(eqHammer, btn.dataset.pickerSkin);
          });
        });
      }

      els.btnQuickPickerShop.textContent =
        remaining > 0 ? `🛍️ Mua thêm búa (Còn ${remaining})` : '🛍️ Nâng cấp kỹ năng & skin';
      return;
    }

    // Maps Quick Picker
    const ownedEnvs = SEASONS.filter((s) => currentProfile.ownedSeasons.includes(s.id));
    const remainingEnvs = SEASONS.length - ownedEnvs.length;
    els.quickPickerTitle.textContent = '🌍 Đổi Bản Đồ';
    els.quickPickerCount.textContent = `${ownedEnvs.length}/${SEASONS.length}`;
    els.quickPickerGrid.className = 'quick-picker-grid picker-grid-envs';

    ownedEnvs.forEach((env) => {
      const isEquipped = currentProfile.equippedSeason === env.id;
      const eff = env.effect || {};
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'picker-tile picker-env-tile' + (isEquipped ? ' active' : '');
      card.innerHTML = `
        ${isEquipped ? '<span class="picker-check">✓</span>' : ''}
        <div class="picker-env-banner" style="background:${env.previewBg}">
          ${window.GameEnvironments ? window.GameEnvironments.getShopBannerSVG(env.id) : ''}
        </div>
        <div class="picker-env-info">
          <strong class="picker-tile-name">${env.shortName}</strong>
          <span class="picker-env-badge">${withGoldCoin(eff.badge || 'Chuẩn')}</span>
          <span class="picker-env-buff">+ ${withGoldCoin(eff.buffText || 'Tốc độ & điểm nguyên bản')}</span>
          ${eff.tradeoffText ? `<span class="picker-env-tradeoff">- ${withGoldCoin(eff.tradeoffText)}</span>` : ''}
        </div>
      `;
      card.addEventListener('click', () => {
        if (env.id !== currentProfile.equippedSeason) {
          quickEquipEnv(env.id);
        } else {
          window.SoundFX.playClick();
        }
        closeQuickPicker();
      });
      els.quickPickerGrid.appendChild(card);
    });

    els.btnQuickPickerShop.textContent =
      remainingEnvs > 0 ? `🛍️ Mở thêm bản đồ (Còn ${remainingEnvs})` : '🛍️ Xem chi tiết Cửa Hàng';
  }

  function quickEquipHammer(hammerId) {
    if (!currentProfile) return;
    const res = window.ProfileStorage.equipHammer(currentProfile.id, hammerId);
    if (!res.ok) return;
    currentProfile = res.profile;
    const h = getHammer(hammerId);
    window.SoundFX.playHitMole(hammerId);
    const rect = els.hubHammerIcon.getBoundingClientRect();
    window.FXEngine.spawnHammerEffect(
      hammerId,
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      1.05,
      getHammerVariant(hammerId),
      getUnlockedVisualKeys(hammerId)
    );
    renderHubScreen();
  }

  function cycleOwnedHammer(delta) {
    if (!currentProfile) return;
    const owned = HAMMERS.filter((h) => currentProfile.ownedHammers.includes(h.id));
    if (owned.length <= 1) return;
    const idx = owned.findIndex((h) => h.id === currentProfile.equippedHammer);
    const next = owned[(idx + delta + owned.length) % owned.length];
    quickEquipHammer(next.id);
  }

  function quickEquipEnv(envId) {
    if (!currentProfile) return;
    const res = window.ProfileStorage.equipSeason(currentProfile.id, envId);
    if (!res.ok) return;
    currentProfile = res.profile;
    const env = getSeason(envId);
    window.SoundFX.playClick();
    applySeasonTheme(env.id);
    renderHubScreen();
  }

  function cycleOwnedEnv(delta) {
    if (!currentProfile) return;
    const owned = SEASONS.filter((s) => currentProfile.ownedSeasons.includes(s.id));
    if (owned.length <= 1) return;
    const idx = owned.findIndex((s) => s.id === currentProfile.equippedSeason);
    const next = owned[(idx + delta + owned.length) % owned.length];
    quickEquipEnv(next.id);
  }

  // ==================== ACTIVE CHARMS & BOSS RUSH HELPERS ====================
  function renderActiveCharmsHUD() {
    if (!els.activeCharmsBar) return;
    if (!isPlaying) {
      els.activeCharmsBar.classList.add('hidden');
      els.activeCharmsBar.innerHTML = '';
      if (els.btnUseBomb) els.btnUseBomb.classList.add('hidden');
      return;
    }

    const pills = [];
    if (activeCharms.shieldLeft > 0) {
      const shQty = activeCharms.shieldLeft > 1 ? ` ×${activeCharms.shieldLeft}` : '';
      pills.push(`<span class="active-charm-pill charm-shield">🛡️ Hộ Mệnh${shQty}</span>`);
    }
    if (activeCharms.magnetActive) {
      const bonusTxt = activeCharms.magnetBonusSecLeft > 0 ? ` +1🪙 (${activeCharms.magnetBonusSecLeft}s)` : ' +60% Vàng';
      pills.push(`<span class="active-charm-pill charm-magnet">🧲${bonusTxt}</span>`);
    }
    if (activeCharms.hourglassApplied) {
      const hTxt = selectedModeId === 'survival' ? '+1 ❤️' : '+10s';
      pills.push(`<span class="active-charm-pill charm-hourglass">⏳ ${hTxt}</span>`);
    }

    if (pills.length > 0) {
      els.activeCharmsBar.innerHTML = pills.join('');
      els.activeCharmsBar.classList.remove('hidden');
    } else {
      els.activeCharmsBar.classList.add('hidden');
      els.activeCharmsBar.innerHTML = '';
    }

    if (els.btnUseBomb) {
      els.btnUseBomb.classList.toggle('hidden', !activeCharms.bombReady);
    }
  }

  function hasBossBlessing(id) {
    return Boolean(
      bossRush &&
        ((Array.isArray(bossRush.blessings) && bossRush.blessings.includes(id)) ||
          (Array.isArray(bossRush.pacts) && bossRush.pacts.includes(id)))
    );
  }

  function getBossBlessingCfg(id) {
    return (
      (BOSS_RUSH_BLESSINGS || []).find((b) => b.id === id) ||
      (BOSS_RUSH_PACTS || []).find((p) => p.id === id) ||
      null
    );
  }

  function isBossRushOverdrive() {
    return Boolean(bossRush && bossRush.overdriveActive);
  }

  function renderOverdriveHUD() {
    if (!els.btnOverdrive) return;
    if (!isPlaying || selectedModeId !== 'boss_rush' || !bossRush) {
      els.btnOverdrive.classList.add('hidden');
      els.btnOverdrive.classList.remove('ready', 'active');
      return;
    }
    els.btnOverdrive.classList.remove('hidden');
    if (bossRush.overdriveActive) {
      const remMs = Math.max(0, (bossRush.overdriveEndAt || 0) - Date.now());
      const durMs = bossRush.overdriveDurMs || 4500;
      const pct = Math.max(0, Math.min(100, (remMs / durMs) * 100));
      els.btnOverdrive.classList.remove('ready');
      els.btnOverdrive.classList.add('active');
      if (els.odFill) els.odFill.style.width = `${pct}%`;
      if (els.odLabel) els.odLabel.textContent = `⚡ ${(remMs / 1000).toFixed(1)}s`;
    } else {
      const pct = Math.max(0, Math.min(100, Math.round(bossRush.fury || 0)));
      const ready = pct >= 100;
      els.btnOverdrive.classList.remove('active');
      els.btnOverdrive.classList.toggle('ready', ready);
      if (els.odFill) els.odFill.style.width = `${pct}%`;
      if (els.odLabel) els.odLabel.textContent = ready ? 'BẬT NỘ! ×2' : `NỘ ${pct}%`;
    }
  }

  function addBossRushFury(amount) {
    if (!isPlaying || selectedModeId !== 'boss_rush' || !bossRush || bossRush.overdriveActive) return;
    const mult = hasBossBlessing('pact_frenzy_arena') ? 1.5 : 1;
    const prev = bossRush.fury || 0;
    bossRush.fury = Math.min(100, prev + Math.round(amount * mult));
    if (prev < 100 && bossRush.fury >= 100) {
      window.SoundFX.playFeverStart();
      showModeEventBadge('🔥 THANH NỘ ĐẦY 100%! Bấm 🔥 BẬT NỘ (hoặc phím E) để làm chậm & ×2 sát thương!', 'event-fever', 2600);
    }
    renderOverdriveHUD();
  }

  function stopBossRushOverdrive() {
    if (bossRush) {
      clearTimeout(bossRush.overdriveTimeoutId);
      clearInterval(bossRush.overdriveTickId);
      bossRush.overdriveTimeoutId = null;
      bossRush.overdriveTickId = null;
      bossRush.overdriveActive = false;
      bossRush.overdriveEndAt = 0;
    }
    if (els.meadowBoard) {
      els.meadowBoard.classList.remove('overdrive-active');
    }
    renderOverdriveHUD();
  }

  function activateBossRushOverdrive() {
    if (!isPlaying || selectedModeId !== 'boss_rush' || !bossRush) return;
    if (bossRush.overdriveActive || (bossRush.fury || 0) < 100 || bossRush.drafting || bossRush.victory) return;

    const durMs = hasBossBlessing('pact_dragon_soul') ? 6500 : (BOSS_RUSH_CONFIG?.overdriveDurationMs || 4500);
    bossRush.fury = 0;
    bossRush.overdriveActive = true;
    bossRush.overdriveDurMs = durMs;
    bossRush.overdriveEndAt = Date.now() + durMs;
    if (els.meadowBoard) els.meadowBoard.classList.add('overdrive-active');

    window.SoundFX.playOverdriveActivate();
    const rect = els.meadowBoard.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    window.FXEngine.spawnSkillBurst(cx, cy, '#facc15', 'gold');
    window.FXEngine.spawnFloatingText(cx, cy - 36, '🔥 THANH NỘ KÍCH HOẠT!', `Đóng băng giờ ${(durMs / 1000).toFixed(1)}s · Búa ×2 HP!`, '#fef08a');
    showModeEventBadge(`🔥 OVERDRIVE! Làm chậm Trùm & Bom · Mọi đòn đập ×2 HP (${(durMs / 1000).toFixed(1)}s)!`, 'event-fever', Math.min(durMs, 2600));

    renderOverdriveHUD();
    clearInterval(bossRush.overdriveTickId);
    bossRush.overdriveTickId = setInterval(() => {
      if (!isPlaying || !bossRush || !bossRush.overdriveActive) {
        stopBossRushOverdrive();
        return;
      }
      renderOverdriveHUD();
    }, 100);

    clearTimeout(bossRush.overdriveTimeoutId);
    bossRush.overdriveTimeoutId = setTimeout(() => {
      stopBossRushOverdrive();
    }, durMs);
  }

  function damageBossRushHunter(amount, reasonText, clientX, clientY) {
    if (!isPlaying || selectedModeId !== 'boss_rush' || !bossRush || bossRush.victory) return false;
    const cx = typeof clientX === 'number' ? clientX : window.innerWidth / 2;
    const cy = typeof clientY === 'number' ? clientY : window.innerHeight * 0.45;

    if (activeCharms.shieldLeft > 0) {
      activeCharms.shieldLeft -= 1;
      renderActiveCharmsHUD();
      window.SoundFX.playShieldBlock();
      window.FXEngine.spawnSkillBurst(cx, cy, '#38bdf8', 'freeze');
      window.FXEngine.spawnFloatingText(cx, cy - 30, '🛡️ ĐỠ ĐÒN!', 'Bùa Hộ Mệnh cứu 1 ❤️!', '#7dd3fc');
      showModeEventBadge('🛡️ Bùa Hộ Mệnh đã đỡ trọn đòn chí mạng!', 'event-fever', 1800);
      return false;
    }

    bossRush.lives = Math.max(0, (bossRush.lives || 0) - amount);
    roundStats.wrongHit += 1;
    roundStats.combo = 0;
    stopComboCountdown();
    updateComboBadge();

    let extraTimeNote = '';
    if (hasBossBlessing('pact_glass_cannon') && timeLeftSec > 3) {
      timeLeftSec = Math.max(1, timeLeftSec - 3);
      extraTimeNote = ' · -3s 💀';
    }

    window.SoundFX.playHeartLost();
    if (els.gameLivesPill) {
      els.gameLivesPill.classList.remove('heart-hit');
      void els.gameLivesPill.offsetWidth;
      els.gameLivesPill.classList.add('heart-hit');
    }
    if (els.meadowBoard) {
      els.meadowBoard.classList.remove('boss-counter-hit');
      void els.meadowBoard.offsetWidth;
      els.meadowBoard.classList.add('boss-counter-hit');
      setTimeout(() => els.meadowBoard.classList.remove('boss-counter-hit'), 420);
    }

    window.FXEngine.spawnWrongHitEffect(cx, cy);
    window.FXEngine.spawnFloatingText(cx, cy - 28, `-${amount} ❤️${extraTimeNote}`, reasonText || 'Bị Trùm đánh trúng!', '#f87171');
    updateGameHUD();

    if (bossRush.lives <= 0) {
      bossRush.defeatedByHearts = true;
      roundStats.bossRushDefeatedByHearts = true;
      showModeEventBadge(`💔 Hết tim ở Ải ${bossRush.stageIdx + 1}/${bossRush.totalStages}!`, 'event-boss', 1800);
      finishRound(true);
    }
    return true;
  }

  function getArenaEntitySVG(role, label = '') {
    if (role === 'healer') {
      return `
        <svg viewBox="0 0 120 116" class="critter-svg" aria-hidden="true">
          <ellipse cx="60" cy="100" rx="34" ry="12" fill="rgba(16,185,129,0.35)"/>
          <path d="M28 96 Q28 46 60 44 Q92 46 92 96 Z" fill="#065f46" stroke="#a7f3d0" stroke-width="3.5"/>
          <path d="M36 94 Q40 62 60 60 Q80 62 84 94 Z" fill="#10b981"/>
          <circle cx="60" cy="48" r="22" fill="#d1fae5" stroke="#047857" stroke-width="3"/>
          <circle cx="52" cy="46" r="3.4" fill="#064e3b"/>
          <circle cx="68" cy="46" r="3.4" fill="#064e3b"/>
          <path d="M54 55 Q60 60 66 55" fill="none" stroke="#065f46" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M36 36 L60 10 L84 36 Z" fill="#059669" stroke="#fef08a" stroke-width="2.8" stroke-linejoin="round"/>
          <line x1="94" y1="92" x2="94" y2="28" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
          <circle cx="94" cy="24" r="11" fill="#34d399" stroke="#ffffff" stroke-width="2.6"/>
          <path d="M94 18 V30 M88 24 H100" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        </svg>`;
    }
    if (role === 'bomb') {
      return `
        <svg viewBox="0 0 120 116" class="critter-svg" aria-hidden="true">
          <ellipse cx="60" cy="102" rx="34" ry="10" fill="rgba(239,68,68,0.42)"/>
          <path d="M64 30 Q74 14 88 18" fill="none" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
          <circle cx="91" cy="18" r="9" fill="#fef08a" stroke="#ef4444" stroke-width="2.5"/>
          <circle cx="91" cy="18" r="4" fill="#ffffff"/>
          <rect x="50" y="26" width="20" height="12" rx="4" fill="#475569" stroke="#0f172a" stroke-width="2.5"/>
          <circle cx="60" cy="68" r="34" fill="#1e293b" stroke="#ef4444" stroke-width="4"/>
          <circle cx="48" cy="54" r="9" fill="rgba(255,255,255,0.2)"/>
          <circle cx="60" cy="68" r="21" fill="#b91c1c" stroke="#fef08a" stroke-width="2.2"/>
          <text x="60" y="77" text-anchor="middle" font-size="27" font-weight="900" fill="#ffffff" font-family="system-ui, sans-serif">${label || '3'}</text>
        </svg>`;
    }
    // Weak-Point Seal Orb (1 -> 2 -> 3 -> 4)
    return `
      <svg viewBox="0 0 120 116" class="critter-svg" aria-hidden="true">
        <circle cx="60" cy="62" r="40" fill="rgba(56,189,248,0.22)" stroke="#7dd3fc" stroke-width="3" stroke-dasharray="7 5"/>
        <polygon points="60,16 96,42 84,92 36,92 24,42" fill="#0369a1" stroke="#fef08a" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="60" cy="60" r="24" fill="#0ea5e9" stroke="#ffffff" stroke-width="2.6"/>
        <text x="60" y="71" text-anchor="middle" font-size="34" font-weight="900" fill="#fef08a" stroke="#0f172a" stroke-width="1.5" font-family="system-ui, sans-serif">${label || '1'}</text>
      </svg>`;
  }

  function clearArenaEntityBush(bush) {
    if (!bush) return;
    if (bush.arenaTickId) {
      clearInterval(bush.arenaTickId);
      bush.arenaTickId = null;
    }
    if (bush.arenaTimeoutId) {
      clearTimeout(bush.arenaTimeoutId);
      bush.arenaTimeoutId = null;
    }
    if (bush.lavaTimeoutId) {
      clearTimeout(bush.lavaTimeoutId);
      bush.lavaTimeoutId = null;
    }
    bush.arenaRole = null;
    bush.arenaSealNum = 0;
    bush.lavaHazardUntil = 0;
    bush.slotEl.classList.remove('arena-healer', 'arena-bomb', 'arena-seal', 'seal-next', 'bush-lava-hazard');
    if (bush.bossStateTagEl) {
      bush.bossStateTagEl.classList.remove('tag-healer', 'tag-bomb', 'tag-seal', 'tag-seal-next', 'tag-parry', 'tag-lava');
    }
  }

  function clearBossSealSequence(duel) {
    if (!duel || !duel.sealSeq) return;
    clearTimeout(duel.sealSeq.timeoutId);
    if (duel.sealSeq.timerAnim) duel.sealSeq.timerAnim.cancel();
    (duel.sealSeq.bushes || []).forEach((b) => {
      clearArenaEntityBush(b);
      if (b.active && b.critterType === 'arena_entity') hideBush(b);
    });
    duel.sealSeq = null;
    if (els.challengeBanner && !activeChallenge) {
      els.challengeBanner.classList.add('hidden');
    }
    if (duel.bush && duel.phaseState === 'sealed') {
      duel.phaseState = 'normal';
      duel.phaseTag = '';
      setBossVisualState(duel.bush, 'normal');
    }
  }

  function clearAllArenaEntities() {
    if (bossRush && bossRush.arenaIntervalId) {
      clearInterval(bossRush.arenaIntervalId);
      bossRush.arenaIntervalId = null;
    }
    if (bossDuel) {
      clearBossSealSequence(bossDuel);
    }
    bushStates.forEach((b) => {
      const wasEntity = Boolean(b.arenaRole);
      const wasLava = b.lavaHazardUntil > 0;
      clearArenaEntityBush(b);
      if (wasEntity && b.active && b.critterType === 'arena_entity') {
        hideBush(b);
      } else if (wasLava && b.bossStateTagEl && !b.active) {
        b.bossStateTagEl.classList.add('hidden');
        b.bossStateTagEl.textContent = '';
      }
    });
  }

  function spawnArenaHealer(duel) {
    if (!duel || bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
    if (duel.phaseState === 'cursed' || duel.phaseState === 'mirage' || duel.phaseState === 'sealed') return;
    const existingHealers = bushStates.filter((b) => b.active && b.arenaRole === 'healer').length;
    if (existingHealers >= (duel.difficultyId === 'hard' ? 2 : 1)) return;

    const free = bushStates.filter((b) => !b.active && b !== duel.bush && b.lavaHazardUntil <= Date.now());
    if (free.length === 0) return;
    const bush = free[Math.floor(Math.random() * free.length)];

    clearBushTimers(bush);
    clearArenaEntityBush(bush);
    bush.active = true;
    bush.whacked = false;
    bush.critterType = 'arena_entity';
    bush.arenaRole = 'healer';
    bush.critterEl.innerHTML = getArenaEntitySVG('healer');
    bush.critterEl.classList.add('idle-bob');
    bush.slotEl.classList.remove('whacked', 'boss-slot');
    bush.slotEl.classList.add('active', 'rustle', 'arena-healer');
    setTimeout(() => bush.slotEl.classList.remove('rustle'), 240);
    if (bush.bossStateTagEl) {
      bush.bossStateTagEl.textContent = '💚 HỒI MÁU!';
      bush.bossStateTagEl.className = 'boss-state-tag tag-healer';
    }
    window.SoundFX.playPopUp();

    const healTickMs = hasBossBlessing('pact_frenzy_arena') ? 1900 : 2300;
    let tickAcc = 0;
    bush.arenaTickId = setInterval(() => {
      if (!isPlaying || bossDuel !== duel || !bush.active || bush.arenaRole !== 'healer' || duel.hp <= 0) {
        clearArenaEntityBush(bush);
        return;
      }
      tickAcc += isBossRushOverdrive() ? 150 : 300;
      if (tickAcc >= healTickMs) {
        tickAcc = 0;
        if (duel.bush && duel.hp < duel.maxHp) {
          duel.hp = Math.min(duel.maxHp, duel.hp + 1);
          duel.bush.hp = duel.hp;
          updateBossHpUI(duel.bush);
          const p1 = getBushCenter(bush);
          const p2 = getBushCenter(duel.bush);
          window.FXEngine.spawnSkillLinkBeam(p1.x, p1.y, p2.x, p2.y, '#10b981', 'transmute');
          window.FXEngine.spawnFloatingText(p2.x, p2.y - 26, '💚 +1 HP', 'Hộ Vệ hồi máu Trùm!', '#6ee7b7');
          window.SoundFX.playHealHeart();
        }
      }
    }, 300);

    // Stay up to 9s unless whacked
    bush.arenaTimeoutId = setTimeout(() => {
      if (bush.active && bush.arenaRole === 'healer') {
        clearArenaEntityBush(bush);
        hideBush(bush);
      }
    }, 9000);
  }

  function spawnArenaBomb(duel) {
    if (!duel || bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
    if (duel.phaseState === 'cursed' || duel.phaseState === 'mirage' || duel.phaseState === 'sealed') return;
    const existingBombs = bushStates.filter((b) => b.active && b.arenaRole === 'bomb').length;
    if (existingBombs >= (duel.difficultyId === 'hard' ? 2 : 1)) return;

    const free = bushStates.filter((b) => !b.active && b !== duel.bush && b.lavaHazardUntil <= Date.now());
    if (free.length === 0) return;
    const bush = free[Math.floor(Math.random() * free.length)];

    const baseFuseMs = duel.difficultyId === 'easy' ? 3500 : duel.difficultyId === 'hard' ? 2600 : 3000;
    const fuseMs = hasBossBlessing('pact_frenzy_arena') ? Math.round(baseFuseMs * 0.8) : baseFuseMs;
    let remMs = fuseMs;

    clearBushTimers(bush);
    clearArenaEntityBush(bush);
    bush.active = true;
    bush.whacked = false;
    bush.critterType = 'arena_entity';
    bush.arenaRole = 'bomb';
    bush.critterEl.innerHTML = getArenaEntitySVG('bomb', String(Math.ceil(remMs / 1000)));
    bush.slotEl.classList.remove('whacked', 'boss-slot');
    bush.slotEl.classList.add('active', 'rustle', 'arena-bomb');
    setTimeout(() => bush.slotEl.classList.remove('rustle'), 240);
    if (bush.bossStateTagEl) {
      bush.bossStateTagEl.textContent = `💣 GỠ BOM! ${Math.ceil(remMs / 1000)}s`;
      bush.bossStateTagEl.className = 'boss-state-tag tag-bomb';
    }
    window.SoundFX.playEventWarn();

    let lastSecShown = Math.ceil(remMs / 1000);
    bush.arenaTickId = setInterval(() => {
      if (!isPlaying || bossDuel !== duel || !bush.active || bush.arenaRole !== 'bomb' || duel.hp <= 0) {
        clearArenaEntityBush(bush);
        return;
      }
      remMs -= isBossRushOverdrive() ? 75 : 150;
      const secNow = Math.max(1, Math.ceil(remMs / 1000));
      if (secNow !== lastSecShown) {
        lastSecShown = secNow;
        bush.critterEl.innerHTML = getArenaEntitySVG('bomb', String(secNow));
        if (bush.bossStateTagEl) bush.bossStateTagEl.textContent = `💣 GỠ BOM! ${secNow}s`;
      }
      if (remMs <= 0) {
        const pt = getBushCenter(bush);
        clearArenaEntityBush(bush);
        hideBush(bush);
        window.FXEngine.spawnHammerEffect('magma', pt.x, pt.y, 0.9, 'molten', 'fissure');
        damageBossRushHunter(1, '💥 BOM HẸN GIỜ NỔ!', pt.x, pt.y);
      }
    }, 150);
  }

  function igniteLavaHazardTiles(duel) {
    if (!duel || bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
    if (duel.phaseState === 'sealed') return;
    const count = duel.difficultyId === 'hard' ? 3 : 2;
    const free = bushStates.filter((b) => !b.active && b !== duel.bush && b.lavaHazardUntil <= Date.now());
    const chosen = free.sort(() => Math.random() - 0.5).slice(0, count);
    if (chosen.length === 0) return;

    const durMs = 4800;
    const until = Date.now() + durMs;
    window.SoundFX.playLavaBurn();
    chosen.forEach((b) => {
      b.lavaHazardUntil = until;
      b.slotEl.classList.add('bush-lava-hazard');
      if (b.bossStateTagEl && !b.active) {
        b.bossStateTagEl.textContent = '🔥 CẤM ĐẬP!';
        b.bossStateTagEl.className = 'boss-state-tag tag-lava';
      }
      clearTimeout(b.lavaTimeoutId);
      b.lavaTimeoutId = setTimeout(() => {
        b.lavaHazardUntil = 0;
        b.slotEl.classList.remove('bush-lava-hazard');
        if (!b.active && b.bossStateTagEl) {
          b.bossStateTagEl.classList.add('hidden');
          b.bossStateTagEl.textContent = '';
          b.bossStateTagEl.classList.remove('tag-lava');
        }
      }, durMs);
    });
    showModeEventBadge('🔥 HỎA LONG VƯƠNG ĐỐT CHÁY Ô SÀN! Tránh đập vào ô dung nham (-1 ❤️)!', 'event-boss', 2200);
  }

  function activateBossSealSequence(duel) {
    if (!duel || bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
    clearTimeout(duel.stateTimeoutId);
    clearTimeout(duel.actionTimeoutId);
    if (duel.bush) clearParryRing(duel.bush);
    clearBossMirages(duel);
    clearBossSealSequence(duel);

    const stageCfg = duel.bossRushStage;
    const baseCount = (stageCfg && stageCfg.phase2Seals) || 3;
    const total = stageCfg && stageCfg.stage === 6 && duel.difficultyId === 'hard' ? 4 : baseCount;

    // Clear non-boss active critters so player has clean space for Seals
    bushStates.forEach((b) => {
      if (b !== duel.bush && b.active) {
        clearArenaEntityBush(b);
        hideBush(b);
      }
    });

    const free = bushStates.filter((b) => b !== duel.bush && b.lavaHazardUntil <= Date.now());
    const picked = free.sort(() => Math.random() - 0.5).slice(0, total);
    if (picked.length < total) return;

    duel.phaseState = 'sealed';
    duel.phaseTag = `🛡️ PHÁ ẤN 1→${total}`;
    if (duel.bush) setBossVisualState(duel.bush, 'cursed', duel.phaseTag);

    const timeMs = duel.difficultyId === 'easy' ? 6200 : duel.difficultyId === 'hard' ? 4900 : 5500;
    const seq = {
      active: true,
      total,
      nextNum: 1,
      bushes: picked,
      timeoutId: null,
      timerAnim: null,
    };
    duel.sealSeq = seq;

    picked.forEach((b, idx) => {
      const num = idx + 1;
      clearBushTimers(b);
      clearArenaEntityBush(b);
      b.active = true;
      b.whacked = false;
      b.critterType = 'arena_entity';
      b.arenaRole = 'seal';
      b.arenaSealNum = num;
      b.critterEl.innerHTML = getArenaEntitySVG('seal', String(num));
      b.slotEl.classList.remove('whacked', 'boss-slot');
      b.slotEl.classList.add('active', 'rustle', 'arena-seal');
      b.slotEl.classList.toggle('seal-next', num === 1);
      if (b.bossStateTagEl) {
        b.bossStateTagEl.textContent = num === 1 ? `👉 ĐẬP #${num}` : `Ấn #${num}`;
        b.bossStateTagEl.className = `boss-state-tag ${num === 1 ? 'tag-seal-next' : 'tag-seal'}`;
      }
    });

    if (els.challengeBanner && els.challengeBannerText && els.challengeTimerFill) {
      hideModeEventBadge();
      els.challengeBannerText.innerHTML = `🔢 PHA 2 BẤT TỬ! Đập đúng thứ tự <strong>① → ② → ③${total === 4 ? ' → ④' : ''}</strong> để PHÁ GIÁP!`;
      els.challengeBanner.classList.remove('hidden');
      els.challengeTimerFill.style.background = 'linear-gradient(90deg, #38bdf8, #facc15)';
      seq.timerAnim = els.challengeTimerFill.animate(
        [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
        { duration: timeMs, easing: 'linear', fill: 'forwards' }
      );
    }

    window.SoundFX.playEventWarn();
    seq.timeoutId = setTimeout(() => {
      if (bossDuel !== duel || !duel.sealSeq || duel.sealSeq !== seq) return;
      clearBossSealSequence(duel);
      const pt = duel.bush ? getBushCenter(duel.bush) : { x: window.innerWidth / 2, y: window.innerHeight * 0.45 };
      damageBossRushHunter(1, '💥 HẾT GIỜ PHÁ ẤN!', pt.x, pt.y);
      if (isPlaying && duel.hp > 0) {
        scheduleNextBossAction(duel, duel.chargeIntervalMs);
      }
    }, timeMs);
  }

  function handleArenaEntityWhack(bush, clientX, clientY, hammerId) {
    const duel = bossDuel;
    const role = bush.arenaRole;

    if (role === 'healer') {
      clearArenaEntityBush(bush);
      bush.whacked = true;
      hideBush(bush);
      window.SoundFX.playHitSpecial(hammerId);
      window.FXEngine.spawnSkillBurst(clientX, clientY, '#10b981', 'gold');

      const gain = 5;
      currentProfile.gold += gain;
      roundStats.goldDelta += gain;
      roundStats.molesHit += 1;
      if (bossRush) {
        bossRush.healersKilled = (bossRush.healersKilled || 0) + 1;
        bossRush.mechanicsBroken += 1;
      }
      addBossRushFury(20);
      let timeTxt = '';
      if (hasBossBlessing('chrono_gold')) {
        timeLeftSec += 1;
        timeTxt = ' · +1s ⏱️';
      }

      // Shock backlash onto Boss (-1 HP, respecting Phase Gate!)
      if (duel && duel.bush && duel.hp > 1 && duel.phaseState !== 'cursed' && duel.phaseState !== 'sealed') {
        const bp = getBushCenter(duel.bush);
        window.FXEngine.spawnSkillLinkBeam(clientX, clientY, bp.x, bp.y, '#10b981', 'lightning');
        duel.hp = Math.max(1, duel.hp - 1);
        duel.bush.hp = duel.hp;
        updateBossHpUI(duel.bush);
        window.FXEngine.spawnFloatingText(clientX, clientY - 28, `+${gain} 🪙 · +20% 🔥`, `🧙‍♂️ Diệt Hộ Vệ! Trùm -1 HP${timeTxt}`, '#6ee7b7');
      } else {
        window.FXEngine.spawnFloatingText(clientX, clientY - 28, `+${gain} 🪙 · +20% 🔥`, `🧙‍♂️ Diệt Hộ Vệ!${timeTxt}`, '#6ee7b7');
      }
      updateGameHUD();
      bumpGoldHUD();
      return;
    }

    if (role === 'bomb') {
      clearArenaEntityBush(bush);
      bush.whacked = true;
      hideBush(bush);
      window.SoundFX.playBombDefuse();
      window.FXEngine.spawnSkillBurst(clientX, clientY, '#facc15', 'spark');

      const extraBreakGold = hasBossBlessing('breaker_wrath') ? 6 : 0;
      const gain = 4 + extraBreakGold;
      currentProfile.gold += gain;
      roundStats.goldDelta += gain;
      if (bossRush) {
        bossRush.bombsDefused = (bossRush.bombsDefused || 0) + 1;
        bossRush.mechanicsBroken += 1;
      }
      addBossRushFury(25);

      // Kick defused bomb right back into the Boss!
      const baseKickDmg = 2 + (hasBossBlessing('breaker_wrath') ? 2 : 0);
      const kickDmg = hasBossBlessing('pact_glass_cannon') ? baseKickDmg * 2 : baseKickDmg;
      if (duel && duel.bush && duel.hp > 0 && duel.phaseState !== 'cursed' && duel.phaseState !== 'sealed') {
        const bp = getBushCenter(duel.bush);
        window.FXEngine.spawnSkillLinkBeam(clientX, clientY, bp.x, bp.y, '#f97316', 'meteor');
        const gateHp = !duel.phaseGateBroken ? duel.phaseGateHp : 0;
        const newHp = gateHp > 0 && duel.hp > gateHp ? Math.max(gateHp, duel.hp - kickDmg) : Math.max(0, duel.hp - kickDmg);
        duel.hp = newHp;
        duel.bush.hp = newHp;
        updateBossHpUI(duel.bush);
        window.FXEngine.spawnFloatingText(clientX, clientY - 28, `✂️ GỠ BOM! +${gain} 🪙`, `Đá ngược Trùm -${kickDmg} HP · +25% 🔥`, '#fde047');
        if (newHp <= 0) {
          handleBossDefeated(duel.bush, bp.x, bp.y, hammerId, { triggered: false, candidate: null, visualKey: null });
        } else if (!duel.phaseGateBroken && newHp <= gateHp && gateHp > 0) {
          triggerBossPhase2Gate(duel, bp.x, bp.y);
        }
      } else {
        window.FXEngine.spawnFloatingText(clientX, clientY - 28, `✂️ GỠ BOM! +${gain} 🪙`, '+25% 🔥 Nộ Khí!', '#fde047');
      }
      updateGameHUD();
      bumpGoldHUD();
      return;
    }

    if (role === 'seal' && duel && duel.sealSeq && duel.sealSeq.active) {
      const seq = duel.sealSeq;
      if (bush.arenaSealNum === seq.nextNum) {
        const stepIdx = seq.nextNum - 1;
        clearArenaEntityBush(bush);
        bush.whacked = true;
        hideBush(bush);
        window.SoundFX.playSealStep(stepIdx);
        window.FXEngine.spawnSkillBurst(clientX, clientY, '#38bdf8', 'gold');

        seq.nextNum += 1;
        if (seq.nextNum > seq.total) {
          // ALL SEALS SHATTERED -> Huge armor break damage + stun + fury!
          clearBossSealSequence(duel);
          const extraBreakDmg = hasBossBlessing('breaker_wrath') ? 2 : 0;
          const extraBreakGold = hasBossBlessing('breaker_wrath') ? 6 : 0;
          const rawDmg = 3 + extraBreakDmg;
          const breakDmg = hasBossBlessing('pact_glass_cannon') ? rawDmg * 2 : rawDmg;
          const gain = 10 + extraBreakGold;
          currentProfile.gold += gain;
          roundStats.goldDelta += gain;
          if (bossRush) bossRush.mechanicsBroken += 1;
          addBossRushFury(35);

          window.SoundFX.playParryClang();
          if (duel.bush) {
            const bp = getBushCenter(duel.bush);
            window.FXEngine.spawnSkillLinkBeam(clientX, clientY, bp.x, bp.y, '#facc15', 'lightning');
            duel.hp = Math.max(0, duel.hp - breakDmg);
            duel.bush.hp = duel.hp;
            updateBossHpUI(duel.bush);
            window.FXEngine.spawnFloatingText(bp.x, bp.y - 32, `💥 PHÁ ẤN! -${breakDmg} HP`, `+${gain} 🪙 · Trùm Choáng & ×2 Sát Thương!`, '#fef08a');
            if (duel.hp <= 0) {
              handleBossDefeated(duel.bush, bp.x, bp.y, hammerId, { triggered: false, candidate: null, visualKey: null });
            } else {
              duel.phaseState = 'stunned';
              duel.phaseTag = '💥 VỠ GIÁP! ×2!';
              duel.vulnerableUntil = Date.now() + 2400 + (hasBossBlessing('frost_shock') ? 900 : 0);
              setBossVisualState(duel.bush, 'stunned', '💥 VỠ GIÁP! ×2!');
              const stunMs = 2200 + (hasBossBlessing('frost_shock') ? 900 : 0);
              clearTimeout(duel.stateTimeoutId);
              duel.stateTimeoutId = setTimeout(() => {
                if (bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
                duel.phaseState = 'normal';
                duel.phaseTag = '';
                if (duel.bush) setBossVisualState(duel.bush, 'normal');
                scheduleNextBossAction(duel, duel.chargeIntervalMs);
              }, stunMs);
            }
          }
          updateGameHUD();
          bumpGoldHUD();
        } else {
          // Highlight next seal in sequence!
          const nextBush = seq.bushes.find((b) => b.active && b.arenaRole === 'seal' && b.arenaSealNum === seq.nextNum);
          if (nextBush) {
            nextBush.slotEl.classList.add('seal-next');
            if (nextBush.bossStateTagEl) {
              nextBush.bossStateTagEl.textContent = `👉 ĐẬP #${seq.nextNum}`;
              nextBush.bossStateTagEl.className = 'boss-state-tag tag-seal-next';
            }
            const np = getBushCenter(nextBush);
            window.FXEngine.spawnSkillLinkBeam(clientX, clientY, np.x, np.y, '#facc15', 'lightning');
          }
          window.FXEngine.spawnFloatingText(clientX, clientY - 24, `✓ ẤN #${seq.nextNum - 1}!`, `Tiếp theo: #${seq.nextNum}!`, '#7dd3fc');
        }
      } else {
        window.SoundFX.playPuzzleFail();
        bush.slotEl.classList.remove('boss-hit-bounce');
        void bush.slotEl.offsetWidth;
        bush.slotEl.classList.add('boss-hit-bounce');
        window.FXEngine.spawnFloatingText(clientX, clientY - 26, `❌ SAI THỨ TỰ!`, `Đập Ấn #${seq.nextNum} trước!`, '#f87171');
      }
    }
  }

  function startBossRushArenaLoop(duel) {
    if (!bossRush || !duel || !duel.isBossRush) return;
    clearInterval(bossRush.arenaIntervalId);
    const tools = (duel.bossRushStage && duel.bossRushStage.arenaTools) || ['healer'];
    let tickCount = 0;

    bossRush.arenaIntervalId = setInterval(() => {
      if (!isPlaying || !bossRush || bossRush.drafting || bossRush.victory || bossRush.transitioning || bossDuel !== duel || duel.hp <= 0) {
        return;
      }
      if (duel.phaseState === 'cursed' || duel.phaseState === 'mirage' || duel.phaseState === 'sealed') return;
      tickCount += 1;

      const pace = duel.difficultyId === 'hard' ? 4 : duel.difficultyId === 'easy' ? 6 : 5;
      if (tickCount % pace === 2) {
        const pick = tools[Math.floor(Math.random() * tools.length)];
        if (pick === 'healer') spawnArenaHealer(duel);
        else if (pick === 'bomb') spawnArenaBomb(duel);
        else if (pick === 'lava') igniteLavaHazardTiles(duel);
      }
    }, 950);
  }

  function clearParryRing(bush) {
    if (!bush || !bush.slotEl) return;
    bush.slotEl.querySelectorAll('.boss-parry-ring, .boss-parry-target').forEach((el) => el.remove());
  }

  function showParryRing(bush, durationMs) {
    if (!bush || !bush.slotEl) return;
    clearParryRing(bush);
    const target = document.createElement('div');
    target.className = 'boss-parry-target';
    const ring = document.createElement('div');
    ring.className = 'boss-parry-ring';
    ring.style.setProperty('--parry-ms', `${durationMs}ms`);
    bush.slotEl.appendChild(target);
    bush.slotEl.appendChild(ring);
  }

  function triggerBossPhase2Gate(duel, fxX, fxY) {
    if (!duel || duel.phaseGateBroken) return;
    duel.phaseGateBroken = true;
    if (duel.bush && duel.bush.bossHpGateNotchEl) {
      duel.bush.bossHpGateNotchEl.classList.add('broken');
    }
    window.SoundFX.playFeverStart();
    window.FXEngine.spawnSkillBurst(fxX, fxY, '#facc15', 'gold');
    window.FXEngine.spawnFloatingText(fxX, fxY - 40, '⚡ CHUYỂN PHA 2!', 'Khóa máu 50% — Chuẩn bị phá chiêu!', '#fef08a');

    if (duel.signature === 'blood_eclipse' && !duel.phase2Triggered) {
      activateBossBloodEclipse(duel);
    }
    if (duel.signature === 'lava_inferno') {
      igniteLavaHazardTiles(duel);
    }
    if (duel.bossRushStage && duel.bossRushStage.phase2Seals > 0) {
      setTimeout(() => {
        if (bossDuel === duel && isPlaying && duel.hp > 0) {
          activateBossSealSequence(duel);
        }
      }, 260);
    }
  }

  function renderBossRushBar() {
    if (!els.bossRushBar) return;
    if (!isPlaying || selectedModeId !== 'boss_rush' || !bossRush || !Array.isArray(BOSS_RUSH_STAGES)) {
      els.bossRushBar.classList.add('hidden');
      els.bossRushBar.innerHTML = '';
      return;
    }
    const curStage = getBossRushStage(bossRush.stageIdx);
    const total = bossRush.totalStages || BOSS_RUSH_STAGES.length || 6;
    const nodesHTML = BOSS_RUSH_STAGES.map((st, idx) => {
      const isCleared = idx < bossRush.clearedCount;
      const isCurrent = idx === bossRush.stageIdx && !bossRush.victory;
      return `
        <div class="br-node ${isCleared ? 'cleared' : isCurrent ? 'current' : 'upcoming'}" title="Ải ${st.stage}/${total}: ${st.bossName} (${st.sigName || ''})">
          <span class="br-node-icon">${isCleared ? '✓' : st.icon}</span>
        </div>
      `;
    }).join('<span class="br-connector"></span>');

    const titleText = bossRush.victory
      ? `🏆 PHÁ ĐẢO ${total}/${total} TRÙM!`
      : `Ải ${curStage.stage}/${total} · ${curStage.bossName}`;

    const allCards = [...(bossRush.blessings || []), ...(bossRush.pacts || [])];
    const blessIconsHTML =
      allCards.length > 0
        ? `<div class="br-blessings-mini">${allCards
            .map((bId) => {
              const cfg = getBossBlessingCfg(bId);
              return cfg ? `<span class="br-bless-chip" title="${cfg.name}: ${cfg.desc}">${cfg.icon}</span>` : '';
            })
            .join('')}</div>`
        : '';

    els.bossRushBar.innerHTML = `
      <div class="br-track">${nodesHTML}</div>
      <div class="br-stage-label">${titleText}</div>
      ${blessIconsHTML}
    `;
    els.bossRushBar.classList.remove('hidden');
  }

  function openBossRushBlessingDraft(clearedStageNum, bonusSec) {
    if (!isPlaying || !bossRush || !els.modalBossBlessing || !Array.isArray(BOSS_RUSH_BLESSINGS)) return;
    bossRush.drafting = true;
    bossRush.transitioning = false;
    stopBossRushOverdrive();
    clearAllArenaEntities();
    resetAllBushes();
    clearSplats();
    clearHammerStun();
    hideModeEventBadge();

    const total = bossRush.totalStages || 6;
    const nextStage = getBossRushStage(bossRush.stageIdx + 1);
    const ownedSet = new Set([...(bossRush.blessings || []), ...(bossRush.pacts || [])]);
    const blessingPool = BOSS_RUSH_BLESSINGS.filter((b) => b.repeatable || !ownedSet.has(b.id));
    const pactPool = (BOSS_RUSH_PACTS || []).filter(
      (p) => !ownedSet.has(p.id) && (!p.minLives || (bossRush.lives || 0) >= p.minLives)
    );

    const shuffledBlessings = [...blessingPool].sort(() => Math.random() - 0.5);
    const shuffledPacts = [...pactPool].sort(() => Math.random() - 0.5);
    const picks =
      shuffledPacts.length > 0
        ? [...shuffledBlessings.slice(0, 2), shuffledPacts[0]]
        : shuffledBlessings.slice(0, 3);

    if (els.blessingStagePill) {
      els.blessingStagePill.textContent = `✅ HẠ ẢI ${clearedStageNum}/${total}! +${bonusSec}s ⏱️ · ❤️ ${bossRush.lives}/${bossRush.maxLives} · Đồng hồ tạm dừng`;
    }
    if (els.blessingNextPreview && nextStage) {
      els.blessingNextPreview.innerHTML = `Ải ${nextStage.stage}/${total}: <strong>${nextStage.icon} ${nextStage.bossName}</strong> · ${nextStage.sigName}`;
    }

    if (els.blessingCardsGrid) {
      els.blessingCardsGrid.innerHTML = picks
        .map(
          (b) => `
          <button type="button" class="blessing-card${b.isPact ? ' is-pact' : ''}" data-bless-id="${b.id}" style="--bless-accent:${b.accent}">
            <div class="blessing-card-icon">${b.icon}</div>
            <span class="blessing-card-tag">${b.tag}</span>
            <strong class="blessing-card-name">${b.name}</strong>
            <span class="blessing-card-desc">${withGoldCoin(b.desc)}</span>
            <span class="blessing-card-cta">${b.isPact ? 'Ký Giao Kèo' : 'Chọn'}</span>
          </button>
        `
        )
        .join('');

      els.blessingCardsGrid.querySelectorAll('[data-bless-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          applyBossRushBlessingAndContinue(btn.dataset.blessId);
        });
      });
    }

    const allOwned = [...(bossRush.blessings || []), ...(bossRush.pacts || [])];
    if (els.blessingOwnedBar) {
      if (allOwned.length > 0) {
        const ownedChips = allOwned
          .map((id) => {
            const c = getBossBlessingCfg(id);
            return c ? `<span class="blessing-owned-pill">${c.icon} ${c.name}</span>` : '';
          })
          .join('');
        els.blessingOwnedBar.innerHTML = `<span>Đang mang:</span>${ownedChips}`;
        els.blessingOwnedBar.classList.remove('hidden');
      } else {
        els.blessingOwnedBar.classList.add('hidden');
        els.blessingOwnedBar.innerHTML = '';
      }
    }

    els.modalBossBlessing.classList.remove('hidden');
  }

  function applyBossRushBlessingAndContinue(blessingId) {
    if (!isPlaying || !bossRush) return;
    const cfg = getBossBlessingCfg(blessingId);
    if (els.modalBossBlessing) els.modalBossBlessing.classList.add('hidden');

    if (cfg) {
      if (cfg.isPact) {
        bossRush.pacts.push(cfg.id);
        bossRush.pactGoldBonusPct = (bossRush.pactGoldBonusPct || 0) + (cfg.goldBonusPct || 0);
        if (cfg.id === 'pact_blood_oath') {
          bossRush.lives = Math.max(1, (bossRush.lives || 2) - 1);
        } else if (cfg.id === 'pact_frenzy_arena') {
          timeLeftSec += 12;
          els.gameTimerPill.classList.remove('urgent');
        } else if (cfg.id === 'pact_dragon_soul') {
          timeLeftSec = Math.max(8, timeLeftSec - 6);
          bossRush.fury = 100;
        }
      } else {
        bossRush.blessings.push(cfg.id);
        if (cfg.id === 'golden_aegis') {
          if (bossRush.lives < bossRush.maxLives) bossRush.lives += 1;
          activeCharms.shieldLeft += 1;
        } else if (cfg.id === 'chrono_gold') {
          timeLeftSec += 10;
          els.gameTimerPill.classList.remove('urgent');
        } else if (cfg.id === 'thunder_reload') {
          if (!activeCharms.bombReady) {
            activeCharms.bombReady = true;
            activeCharms.bombIsFree = true;
          } else {
            bossRush.bombBoostedDmg = (bossRush.bombBoostedDmg || 0) + 2;
          }
          addBossRushFury(35);
        }
      }
      renderActiveCharmsHUD();
      renderOverdriveHUD();
      updateGameHUD();
      window.SoundFX.playBuySuccess();
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight * 0.4;
      window.FXEngine.spawnSkillBurst(cx, cy, cfg.accent, 'gold');
    }

    bossRush.drafting = false;
    startBossRushStage(bossRush.stageIdx + 1);
  }

  function clearBossRushState() {
    if (bossRush && bossRush.transitionTimeoutId) {
      clearTimeout(bossRush.transitionTimeoutId);
    }
    stopBossRushOverdrive();
    clearAllArenaEntities();
    bossRush = null;
    if (els.modalBossBlessing) {
      els.modalBossBlessing.classList.add('hidden');
    }
    if (els.bossRushBar) {
      els.bossRushBar.classList.add('hidden');
      els.bossRushBar.innerHTML = '';
    }
    if (els.btnOverdrive) {
      els.btnOverdrive.classList.add('hidden');
      els.btnOverdrive.classList.remove('ready', 'active');
    }
    if (els.meadowBoard) {
      els.meadowBoard.classList.remove('boss-rush-mode', 'boss-rush-transition', 'boss-phase2-frenzy', 'overdrive-active');
    }
  }

  function startBossRushStage(stageIdx) {
    if (!isPlaying || selectedModeId !== 'boss_rush' || !bossRush) return;
    const stage = getBossRushStage(stageIdx);
    if (!stage) return;

    bossRush.stageIdx = stageIdx;
    bossRush.transitioning = false;
    clearAllArenaEntities();
    clearBossDuel();
    clearHammerStun();
    clearSplats();
    resetAllBushes();

    applySeasonTheme(stage.seasonId, stage.skinId);
    randomizeBushLayout();

    const phase = getCurrentPhase();
    currentPopDurationMs = phase.popMs || 200;
    els.meadowBoard.style.setProperty('--critter-pop-ms', `${currentPopDurationMs}ms`);
    els.meadowBoard.classList.remove('boss-rush-transition');
    void els.meadowBoard.offsetWidth;
    els.meadowBoard.classList.add('boss-rush-transition');
    setTimeout(() => els.meadowBoard.classList.remove('boss-rush-transition'), 520);

    const total = bossRush.totalStages || 6;
    if (els.gameEnvChip) {
      els.gameEnvChip.innerHTML = `${stage.icon} Ải ${stage.stage}/${total} · ${stage.shortName}`;
      els.gameEnvChip.classList.remove('env-standard');
      els.gameEnvChip.title = `Liên Đấu ${total} Trùm — ${stage.bossName}`;
    }

    renderBossRushBar();
    renderOverdriveHUD();
    updateGameHUD();

    spawnBossKingMole({
      isBossRush: true,
      bossRushStage: stage,
    });
  }

  function triggerThunderBomb() {
    if (!isPlaying || !activeCharms.bombReady || !currentProfile) return;
    if (!activeCharms.bombIsFree) {
      const res = window.ProfileStorage.consumeCharm(currentProfile.id, 'bomb');
      if (res.ok) currentProfile = res.profile;
    }
    activeCharms.bombReady = false;
    activeCharms.bombIsFree = false;
    activeCharms.bombUsed = true;
    renderActiveCharmsHUD();

    window.SoundFX.playBombBlast();
    clearHammerStun();
    clearSplats();

    const boardRect = els.meadowBoard.getBoundingClientRect();
    const cx = boardRect.left + boardRect.width / 2;
    const cy = boardRect.top + boardRect.height / 2;
    window.FXEngine.spawnHammerEffect('thunder', cx, cy, 1.85, 'storm', ['strike', 'storm_vortex']);
    window.FXEngine.spawnFloatingText(cx, cy - 36, '💥 BOM SẤM SÉT!', 'Quét sạch mục tiêu!', '#fef08a');

    els.meadowBoard.classList.remove('shake-bad', 'shake-heavy');
    void els.meadowBoard.offsetWidth;
    els.meadowBoard.classList.add('shake-bad');

    const hammerId = currentProfile.equippedHammer;
    const bombCfg = getCharm('bomb');
    const extraBombDmg = (bossRush && bossRush.bombBoostedDmg) || 0;
    const bombBossDmg = ((bombCfg && bombCfg.bossDmg) || 3) + extraBombDmg;
    let clearedCount = 0;

    // Shatter any Mirage Clones, Sand Curse, Seal Sequence, Healers, Bombs & Lava Tiles on the board first!
    if (bossDuel) {
      if (bossDuel.phaseState === 'mirage') clearBossMirages(bossDuel);
      if (bossDuel.curseActive) clearBossSandCurse(bossDuel);
      if (bossDuel.sealSeq) clearBossSealSequence(bossDuel);
    }
    if (selectedModeId === 'boss_rush' && bossRush) {
      bushStates.forEach((b) => {
        if (b.arenaRole === 'healer' || b.arenaRole === 'bomb') {
          const bpt = getBushCenter(b);
          clearArenaEntityBush(b);
          hideBush(b);
          window.FXEngine.spawnSkillLinkBeam(cx, cy, bpt.x, bpt.y, '#facc15', 'lightning');
          addBossRushFury(15);
          clearedCount += 1;
        } else if (b.lavaHazardUntil > 0) {
          clearArenaEntityBush(b);
          if (!b.active && b.bossStateTagEl) {
            b.bossStateTagEl.classList.add('hidden');
            b.bossStateTagEl.textContent = '';
          }
        }
      });
    }

    bushStates.forEach((b) => {
      if (!b.active || b.whacked || !b.critterType) return;
      if (b.puzzleRole || b.bossCurseRole || b.isBossMirage || b.arenaRole) return;
      const pt = getBushCenter(b);

      if (b.critterType === 'king_mole') {
        const duel = bossDuel && bossDuel.bush === b ? bossDuel : null;
        if (duel) {
          clearTimeout(duel.stateTimeoutId);
          clearTimeout(duel.actionTimeoutId);
          clearTimeout(duel.parrySweetTimeoutId);
          clearParryRing(b);
          duel.iceArmor = 0;
          b.slotEl.classList.remove('boss-ice-armor', 'boss-mirage-real', 'boss-cursed');
          duel.phaseState = 'stunned';
          duel.phaseTag = '💥 CHOÁNG BOM!';
          setBossVisualState(b, 'stunned', '💥 CHOÁNG BOM!');
        }
        const gateHp = duel && duel.isBossRush && !duel.phaseGateBroken ? duel.phaseGateHp : 0;
        const clampedHp = gateHp > 0 && b.hp > gateHp ? Math.max(gateHp, b.hp - bombBossDmg) : Math.max(0, b.hp - bombBossDmg);
        b.hp = clampedHp;
        if (duel) duel.hp = b.hp;
        roundStats.combo += 1;
        if (roundStats.combo > roundStats.bestCombo) roundStats.bestCombo = roundStats.combo;
        startComboCountdown();
        updateComboBadge();

        if (b.hp <= 0) {
          handleBossDefeated(b, pt.x, pt.y, hammerId, { triggered: false, candidate: null, visualKey: 'strike' });
        } else {
          const envEff = getActiveEnvEffect();
          let hitGain = (envEff.baseGoldMult || 1) * bombBossDmg + 4;
          if (envEff.totalGoldMult) hitGain = Math.ceil(hitGain * envEff.totalGoldMult);
          currentProfile.gold += hitGain;
          roundStats.goldDelta += hitGain;
          updateBossHpUI(b);
          b.slotEl.classList.remove('boss-hit-bounce', 'rustle');
          void b.slotEl.offsetWidth;
          b.slotEl.classList.add('boss-hit-bounce', 'rustle');
          window.FXEngine.spawnSkillLinkBeam(cx, cy, pt.x, pt.y, '#facc15', 'lightning');
          window.FXEngine.spawnFloatingText(pt.x, pt.y - 28, `-${bombBossDmg} HP · +${hitGain} 🪙`, '💥 PHÁ KHIÊN & CHOÁNG!', '#fef08a');
          if (duel) {
            if (duel.isBossRush && !duel.phaseGateBroken && duel.hp <= duel.phaseGateHp) {
              triggerBossPhase2Gate(duel, pt.x, pt.y);
            } else {
              const stunMs = 1400 + (hasBossBlessing('frost_shock') ? 900 : 0);
              duel.stateTimeoutId = setTimeout(() => {
                if (bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
                duel.phaseState = 'normal';
                duel.phaseTag = '';
                if (duel.bush) setBossVisualState(duel.bush, 'normal');
                scheduleNextBossAction(duel, duel.chargeIntervalMs);
              }, stunMs);
            }
          }
        }
        clearedCount += 1;
        return;
      }

      if (isCurrentTargetCritter(b.critterType)) {
        if (b.frozenArmor > 0) b.frozenArmor = 0;
        chainWhackMoleBush(b, cx, cy, 1, '#facc15', 'lightning');
        clearedCount += 1;
      }
    });

    if (clearedCount === 0) {
      showModeEventBadge('💥 Bom Sấm Sét đã giải sạch phạt & choáng!', 'event-fever', 1800);
    }
    updateGameHUD();
    bumpGoldHUD();
  }

  // ==================== GAMEPLAY ====================
  function startRound() {
    if (!currentProfile) return;
    window.SoundFX.playClick();
    closeAllModals();

    const mode = getMode(selectedModeId);
    const diff = getDifficulty(selectedDifficultyId);
    const isBossRush = mode.id === 'boss_rush';
    const env = getSeason(currentProfile.equippedSeason || 'summer');
    const envEff = isBossRush ? {} : (env.effect || {});

    // Activate equipped Tactical Charms (consume passive charms now; Thunder Bomb consumes only when triggered!)
    activeCharms = {
      shieldLeft: 0,
      magnetActive: false,
      magnetBonusSecLeft: 0,
      hourglassApplied: false,
      bombReady: false,
      bombIsFree: false,
      bombUsed: false,
    };
    const equippedCharms = getEquippedCharms();
    equippedCharms.forEach((cId) => {
      if (cId === 'bomb') {
        activeCharms.bombReady = true;
        return;
      }
      const res = window.ProfileStorage.consumeCharm(currentProfile.id, cId);
      if (!res.ok) return;
      currentProfile = res.profile;
      if (cId === 'shield') {
        activeCharms.shieldLeft = 1;
      } else if (cId === 'magnet') {
        const magCfg = getCharm('magnet');
        activeCharms.magnetActive = true;
        activeCharms.magnetBonusSecLeft = (magCfg && magCfg.durationSec) || 20;
      } else if (cId === 'hourglass') {
        activeCharms.hourglassApplied = true;
      }
    });

    const hourglassCfg = getCharm('hourglass');
    const charmBonusSec = activeCharms.hourglassApplied ? ((hourglassCfg && hourglassCfg.bonusSec) || 10) : 0;
    const charmBonusLives = activeCharms.hourglassApplied ? ((hourglassCfg && hourglassCfg.bonusLives) || 1) : 0;

    isPlaying = true;
    elapsedSec = 0;
    const baseDurationSec = isBossRush
      ? (BOSS_RUSH_CONFIG?.startSecByDiff?.[diff.id] || 75)
      : mode.durationSec;
    roundInitialDurationSec = baseDurationSec > 0 ? baseDurationSec + (envEff.bonusRoundSec || 0) + charmBonusSec : 0;
    timeLeftSec = roundInitialDurationSec;
    roundMaxLives = (mode.maxLives || 3) + (envEff.bonusLives || 0) + charmBonusLives;
    survivalLives = roundMaxLives;
    survivalBossWaveCount = 0;
    survivalSpeedMilestone = 0;
    survivalCycleIndex = 0;
    blitzRushActive = false;
    bossSpawned = false;
    bossWarned = false;
    clearBossDuel();
    clearBossRushState();
    if (isBossRush) {
      const rushLives = (BOSS_RUSH_CONFIG?.livesByDiff?.[diff.id] || 4) + charmBonusLives;
      bossRush = {
        stageIdx: 0,
        clearedCount: 0,
        totalStages: (BOSS_RUSH_STAGES || []).length || 6,
        lives: rushLives,
        maxLives: rushLives,
        fury: 0,
        overdriveActive: false,
        overdriveEndAt: 0,
        overdriveDurMs: BOSS_RUSH_CONFIG?.overdriveDurationMs || 4500,
        overdriveTimeoutId: null,
        overdriveTickId: null,
        arenaIntervalId: null,
        transitioning: false,
        drafting: false,
        transitionTimeoutId: null,
        victory: false,
        defeatedByHearts: false,
        chestReward: 0,
        speedBonus: 0,
        rankBonus: 0,
        pactBonus: 0,
        rankGrade: null,
        blessings: [],
        pacts: [],
        pactGoldBonusPct: 0,
        bossHitCounter: 0,
        bombBoostedDmg: 0,
        mechanicsBroken: 0,
        parryCount: 0,
        bombsDefused: 0,
        healersKilled: 0,
      };
    }
    challengeCountThisRound = Math.random() < 0.5 ? 0 : 1;
    reversalCycleIndex = 0;
    scheduledEvents = { map1: false, map2: false, puzzle1: false };
    envComboShieldsLeft = envEff.comboShieldCount || 0;
    skillMissStreak = 0;
    skillBonusTimeAdded = 0;
    clearMapEvent();
    clearReflexChallenge();
    clearSurvivalRuleReversal();
    clearHammerStun();
    clearSplats();
    hideModeEventBadge();
    stopComboCountdown();

    const initPhase = getCurrentPhase();
    currentPopDurationMs = initPhase.popMs || 240;
    els.meadowBoard.style.setProperty('--critter-pop-ms', `${currentPopDurationMs}ms`);
    els.meadowBoard.classList.remove('chaos-fever', 'chaos-shuffling', 'blitz-rush', 'boss-counter-hit', 'boss-rush-transition');
    els.meadowBoard.classList.toggle('blitz-mode', mode.id === 'blitz');
    els.meadowBoard.classList.toggle('boss-rush-mode', isBossRush);

    roundStats = {
      goldDelta: 0,
      molesHit: 0,
      specialHit: 0,
      bossDefeated: false,
      bossesDefeatedCount: 0,
      bossRushCleared: 0,
      bossRushVictory: false,
      bossRushChestGold: 0,
      puzzlesSolved: 0,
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
    els.gameModeChip.textContent = `${mode.icon} ${mode.name} · ${diff.icon} ${diff.name}`;
    if (els.gameEnvChip) {
      if (isBossRush) {
        const st0 = getBossRushStage(0);
        const total = (bossRush && bossRush.totalStages) || 6;
        els.gameEnvChip.innerHTML = `${st0 ? st0.icon : '⚔️'} Ải 1/${total} · ${st0 ? st0.shortName : 'Bắc Cực'}`;
        els.gameEnvChip.classList.remove('env-standard');
      } else {
        let hudEnvBadge = envEff.badge || `${env.icon} ${env.shortName}`;
        if (env.id === 'moon') {
          hudEnvBadge = mode.id === 'survival' ? 'x1.5 Vàng · +1 mạng' : 'x1.5 Vàng · +5s';
        }
        els.gameEnvChip.innerHTML = withGoldCoin(hudEnvBadge);
        els.gameEnvChip.classList.toggle('env-standard', env.id === 'summer');
        els.gameEnvChip.title = `${env.shortName} — ${envEff.title || ''}: ${envEff.buffText || ''}${envEff.tradeoffText ? ' | ' + envEff.tradeoffText : ''}`;
      }
    }
    const gameHudEl = document.querySelector('#screen-game .game-hud');
    if (gameHudEl) {
      gameHudEl.classList.toggle('hud-survival', mode.id === 'survival' || isBossRush);
    }
    els.gameLivesPill.classList.toggle('hidden', mode.id !== 'survival' && !isBossRush);
    els.gameHammerMini.innerHTML = window.GameSprites.getHammerSVG(hammer.id, '', getHammerVariant(hammer.id));
    els.gameHammerLabel.textContent = hammer.shortName;
    els.hammerCursorInner.innerHTML = window.GameSprites.getHammerSVG(hammer.id, '', getHammerVariant(hammer.id));

    updateGameHUD();
    updateComboBadge();
    renderActiveCharmsHUD();
    renderBossRushBar();
    els.gameTimerPill.classList.remove('urgent');

    switchScreen('game');
    if (isBossRush) {
      startBossRushStage(0);
    } else {
      // Randomize bush layout AFTER game screen is visible so clientWidth reflects mobile/desktop accurately
      randomizeBushLayout();
    }

    clearInterval(timerIntervalId);
    timerIntervalId = setInterval(() => {
      if (!isPlaying) return;
      if (bossRush && (bossRush.drafting || bossRush.victory || bossRush.overdriveActive)) return;
      elapsedSec += 1;

      if (activeCharms.magnetBonusSecLeft > 0) {
        activeCharms.magnetBonusSecLeft = Math.max(0, activeCharms.magnetBonusSecLeft - 1);
        renderActiveCharmsHUD();
      }

      if (mode.id === 'survival') {
        const phase = getCurrentPhase();
        currentPopDurationMs = phase.popMs || 240;
        els.meadowBoard.style.setProperty('--critter-pop-ms', `${currentPopDurationMs}ms`);
        checkSurvivalSpeedMilestone(phase.speedMult);

        const bossMeta = getCritterDisplayMeta('king_mole');
        const bossLabel = bossMeta.name || 'Chuột Vua';

        if (selectedDifficultyId === 'easy') {
          // Easy Survival (90s gentle cycle): Map Event (22s) -> Mini-Boss Wave (75s), no hectic puzzles/reversals
          const cycleTick = elapsedSec % 90;
          if (cycleTick === 22 && !activeMapEvent && !bossDuel) {
            scheduleMapEventWithWarning();
          } else if (cycleTick === 72) {
            window.SoundFX.playEventWarn();
            showModeEventBadge(`⚠️ ${bossLabel} Mini-Boss #${survivalBossWaveCount + 1} sắp xuất hiện! Hạ để hồi +1 ❤️!`, 'event-boss', 2600);
          } else if (cycleTick === 75) {
            survivalBossWaveCount += 1;
            spawnBossKingMole({
              isSurvivalWave: true,
              waveNum: survivalBossWaveCount,
              maxHp: Math.min(8, 5 + survivalBossWaveCount),
              stayMs: 8800,
              rewardGold: 22 + survivalBossWaveCount * 4,
            });
          }
        } else if (selectedDifficultyId === 'normal') {
          // Normal Survival (84s spaced cycle with breathing room): Map Event (15s) -> Alternates Puzzle / Rule Reversal (40s) -> Mini-Boss (72s)
          const cycleTick = elapsedSec % 84;
          if (cycleTick === 1 && elapsedSec > 1) survivalCycleIndex += 1;
          if (cycleTick === 15 && !activeChallenge && !activeMapEvent && !reversalState && !bossDuel) {
            scheduleMapEventWithWarning();
          } else if (cycleTick === 40 && !activeChallenge && !reversalState && !bossDuel) {
            if (survivalCycleIndex % 2 === 0) {
              scheduleReflexChallenge();
            } else {
              scheduleSurvivalRuleReversal();
            }
          } else if (cycleTick === 69) {
            window.SoundFX.playEventWarn();
            showModeEventBadge(`⚠️ ${bossLabel} Mini-Boss #${survivalBossWaveCount + 1} sắp xuất hiện! Hạ để hồi +1 ❤️!`, 'event-boss', 2600);
          } else if (cycleTick === 72) {
            survivalBossWaveCount += 1;
            spawnBossKingMole({
              isSurvivalWave: true,
              waveNum: survivalBossWaveCount,
              maxHp: Math.min(9, 6 + survivalBossWaveCount),
              stayMs: 8200,
              rewardGold: 26 + survivalBossWaveCount * 5,
            });
          }
        } else {
          // Hard Survival (68s intense cycle): Map Event (12s) -> Hard Puzzle (28s) -> Rule Reversal (44s) -> Mini-Boss (64s)
          const cycleTick = elapsedSec % 68;
          if (cycleTick === 12 && !activeChallenge && !activeMapEvent && !reversalState && !bossDuel) {
            scheduleMapEventWithWarning();
          } else if (cycleTick === 28 && !activeChallenge && !reversalState && !bossDuel) {
            scheduleReflexChallenge();
          } else if (cycleTick === 44 && !activeChallenge && !reversalState && !bossDuel) {
            scheduleSurvivalRuleReversal();
          } else if (cycleTick === 61) {
            window.SoundFX.playEventWarn();
            showModeEventBadge(`⚠️ ${bossLabel} Mini-Boss #${survivalBossWaveCount + 1} sắp xuất hiện! Hạ để hồi +1 ❤️!`, 'event-boss', 2600);
          } else if (cycleTick === 64) {
            survivalBossWaveCount += 1;
            spawnBossKingMole({
              isSurvivalWave: true,
              waveNum: survivalBossWaveCount,
              maxHp: Math.min(11, 7 + survivalBossWaveCount),
              stayMs: 7800,
              rewardGold: 30 + survivalBossWaveCount * 6,
            });
          }
        }

        updateGameHUD();
        return;
      }

      timeLeftSec -= 1;
      updateGameHUD();

      // Boss (60s) timeline scaled by difficulty -> 15s final Interactive Boss Duel!
      if (mode.id === 'boss') {
        if (selectedDifficultyId === 'easy') {
          if (elapsedSec >= 18 && !scheduledEvents.map1 && timeLeftSec > 24) {
            scheduledEvents.map1 = true;
            scheduleMapEventWithWarning();
          }
        } else if (selectedDifficultyId === 'normal') {
          if (elapsedSec >= 14 && !scheduledEvents.map1 && timeLeftSec > 25) {
            scheduledEvents.map1 = true;
            scheduleMapEventWithWarning();
          }
          if (elapsedSec >= 29 && !scheduledEvents.puzzle1 && timeLeftSec > 22) {
            scheduledEvents.puzzle1 = true;
            scheduleReflexChallenge();
          }
        } else {
          if (elapsedSec >= 11 && !scheduledEvents.map1 && timeLeftSec > 26) {
            scheduledEvents.map1 = true;
            scheduleMapEventWithWarning();
          }
          if (elapsedSec >= 23 && !scheduledEvents.puzzle1 && timeLeftSec > 23) {
            scheduledEvents.puzzle1 = true;
            scheduleReflexChallenge();
          }
          if (elapsedSec >= 35 && !scheduledEvents.map2 && timeLeftSec > 20 && !activeChallenge) {
            scheduledEvents.map2 = true;
            scheduleMapEventWithWarning();
          }
        }
      }

      // Blitz (30s) timeline: snappy lightning reflexes + 10s final Blitz Rush (x2 gold!)
      if (mode.id === 'blitz') {
        if (selectedDifficultyId !== 'easy' && elapsedSec >= 7 && !scheduledEvents.map1 && timeLeftSec > 14) {
          scheduledEvents.map1 = true;
          scheduleMapEventWithWarning();
        }
        if (selectedDifficultyId === 'hard' && elapsedSec >= 14 && !scheduledEvents.puzzle1 && timeLeftSec > 11) {
          scheduledEvents.puzzle1 = true;
          scheduleReflexChallenge();
        }
        if (!blitzRushActive && timeLeftSec <= 10 && timeLeftSec > 0) {
          blitzRushActive = true;
          const rushPhase = getCurrentPhase();
          currentPopDurationMs = rushPhase.popMs || 100;
          els.meadowBoard.style.setProperty('--critter-pop-ms', `${currentPopDurationMs}ms`);
          els.meadowBoard.classList.add('blitz-rush');
          window.SoundFX.playEventWarn();
          showModeEventBadge('⚡ 10s SIÊU XUNG! Tốc độ tối đa & x2 VÀNG!', 'event-fever', 2600);
        }
      }

      // Boss mode: warn & launch interactive Boss Duel in the final 15 seconds!
      checkBossTriggers(mode);

      if (timeLeftSec <= 10 && timeLeftSec > 0) {
        els.gameTimerPill.classList.add('urgent');
        window.SoundFX.playTick();
      } else if (timeLeftSec > 10) {
        els.gameTimerPill.classList.remove('urgent');
      }
      if (timeLeftSec <= 0 && !(bossRush && bossRush.victory)) {
        finishRound(true);
      }
    }, 1000);

    // Pop up initial critters right away (Boss Rush spawns stage 1 Boss directly + light ambient after)
    if (!isBossRush) {
      spawnOneCritter();
      setTimeout(() => {
        if (isPlaying) spawnOneCritter();
      }, 450);
    }

    scheduleNextSpawn();
  }

  // ==================== PERIODIC MAP EVENTS (FOCUS & REFLEX) ====================
  function getActiveMapEventConfig() {
    const season = getSeason(currentProfile?.equippedSeason || activeSeasonId);
    return season?.event || null;
  }

  function updateEclipseSpotlight(clientX, clientY) {
    if (activeMapEvent !== 'lunar_eclipse' || !els.envEventLayer || !els.meadowBoard) return;
    const rect = els.meadowBoard.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const xPct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    els.envEventLayer.style.setProperty('--spot-x', `${xPct.toFixed(1)}%`);
    els.envEventLayer.style.setProperty('--spot-y', `${yPct.toFixed(1)}%`);
  }

  function scheduleMapEventWithWarning() {
    if (!isPlaying) return;
    const ev = getActiveMapEventConfig();
    if (!ev) return;
    clearTimeout(mapEventWarnTimeoutId);
    window.SoundFX.playEventWarn();
    showModeEventBadge(ev.warnText, 'event-warn', 1750);
    mapEventWarnTimeoutId = setTimeout(() => {
      if (!isPlaying) return;
      startMapEvent(ev);
    }, 1750);
  }

  function startMapEvent(ev) {
    if (!isPlaying || !ev) return;
    clearTimeout(mapEventTimeoutId);
    activeMapEvent = ev.id;

    if (els.meadowBoard) {
      els.meadowBoard.dataset.mapEvent = ev.id;
    }
    if (els.envEventLayer) {
      els.envEventLayer.className = `env-event-layer active event-${ev.id}`;
      els.envEventLayer.style.setProperty('--spot-x', '50%');
      els.envEventLayer.style.setProperty('--spot-y', '52%');
      if (ev.id === 'sandstorm') {
        els.envEventLayer.innerHTML = `<div class="storm-veil"></div><div class="storm-streak s1"></div><div class="storm-streak s2"></div><div class="storm-streak s3"></div>`;
      } else if (ev.id === 'lunar_eclipse') {
        els.envEventLayer.innerHTML = `<div class="eclipse-veil"></div>`;
      } else if (ev.id === 'frost_snap') {
        els.envEventLayer.innerHTML = `<div class="frost-veil"></div><div class="frost-flurry"></div>`;
      } else if (ev.id === 'leaf_vortex') {
        els.envEventLayer.innerHTML = `<div class="leaf-veil"></div><div class="leaf-gust g1">🍁</div><div class="leaf-gust g2">🍂</div><div class="leaf-gust g3">🍁</div><div class="leaf-gust g4">🍂</div>`;
      } else if (ev.id === 'petal_gust') {
        els.envEventLayer.innerHTML = `<div class="petal-veil"></div><div class="petal-gust p1">🌸</div><div class="petal-gust p2">🌸</div><div class="petal-gust p3">🌸</div><div class="petal-gust p4">🌸</div>`;
      } else if (ev.id === 'tidal_surge') {
        els.envEventLayer.innerHTML = `<div class="tidal-veil"></div>`;
        triggerOceanWaveShuffle();
      } else if (ev.id === 'lava_eruption') {
        els.envEventLayer.innerHTML = `<div class="lava-veil"></div>`;
        window.SoundFX.playFeverStart();
      } else if (ev.id === 'golden_swarm') {
        els.envEventLayer.innerHTML = `<div class="golden-veil"></div>`;
        window.SoundFX.playFeverStart();
      } else {
        els.envEventLayer.innerHTML = `<div class="heat-veil"></div>`;
      }
    }

    showModeEventBadge(ev.name, ev.id === 'golden_swarm' ? 'event-fever' : 'event-map', ev.durationMs);

    mapEventTimeoutId = setTimeout(() => {
      clearMapEvent();
    }, ev.durationMs);
  }

  function clearMapEvent() {
    clearTimeout(mapEventWarnTimeoutId);
    clearTimeout(mapEventTimeoutId);
    mapEventWarnTimeoutId = null;
    mapEventTimeoutId = null;
    activeMapEvent = null;
    if (els.meadowBoard) {
      delete els.meadowBoard.dataset.mapEvent;
    }
    if (els.envEventLayer) {
      els.envEventLayer.className = 'env-event-layer';
      els.envEventLayer.innerHTML = '';
    }
  }

  // ==================== IN-BOARD REFLEX PUZZLE CHALLENGES ====================
  const HAT_DEFS = [
    { id: 'red', name: 'MŨ ĐỎ', dot: '🔴', cls: 'hat-red' },
    { id: 'blue', name: 'MŨ XANH DƯƠNG', dot: '🔵', cls: 'hat-blue' },
    { id: 'yellow', name: 'MŨ VÀNG', dot: '🟡', cls: 'hat-yellow' },
    { id: 'green', name: 'MŨ XANH LÁ', dot: '🟢', cls: 'hat-green' },
  ];

  function scheduleReflexChallenge() {
    if (!isPlaying || activeChallenge) return;
    clearTimeout(challengeWarnTimeoutId);
    const kind = challengeCountThisRound % 2 === 0 ? 'math' : 'hat';
    challengeCountThisRound += 1;

    window.SoundFX.playEventWarn();
    showModeEventBadge(
      kind === 'math' ? '🧠 Sắp có Thử Thách Toán Siêu Tốc!' : '🎯 Sắp có Thử Thách Chọn Đúng Mũ Màu!',
      'event-puzzle',
      1350
    );

    challengeWarnTimeoutId = setTimeout(() => {
      if (!isPlaying) return;
      startReflexChallenge(kind);
    }, 1350);
  }

  function buildMathPuzzleSpec() {
    const hard = selectedDifficultyId === 'hard' || (selectedDifficultyId === 'normal' && elapsedSec >= 35);
    const roll = Math.random();
    let prompt = '';
    let answer = 0;

    if (hard && roll < 0.34) {
      const a = 2 + Math.floor(Math.random() * 5); // 2..6
      const b = 2 + Math.floor(Math.random() * 5); // 2..6
      prompt = `${a} × ${b}`;
      answer = a * b;
    } else if (roll < 0.68) {
      const a = 3 + Math.floor(Math.random() * (hard ? 10 : 7));
      const b = 2 + Math.floor(Math.random() * (hard ? 9 : 7));
      prompt = `${a} + ${b}`;
      answer = a + b;
    } else {
      const b = 2 + Math.floor(Math.random() * (hard ? 8 : 6));
      const ans = 2 + Math.floor(Math.random() * (hard ? 10 : 8));
      const a = b + ans;
      prompt = `${a} − ${b}`;
      answer = ans;
    }

    const distractors = new Set();
    const offsets = [-3, -2, -1, 1, 2, 3, 4];
    while (distractors.size < 2) {
      const off = offsets[Math.floor(Math.random() * offsets.length)];
      const cand = answer + off;
      if (cand > 0 && cand !== answer) distractors.add(cand);
    }

    const choices = [
      { label: String(answer), isCorrect: true },
      ...Array.from(distractors).map((v) => ({ label: String(v), isCorrect: false })),
    ];
    for (let i = choices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [choices[i], choices[j]] = [choices[j], choices[i]];
    }
    return { prompt, answerText: String(answer), choices };
  }

  function buildHatPuzzleSpec() {
    const pool = [...HAT_DEFS];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const count = elapsedSec >= 30 ? 4 : 3;
    const picked = pool.slice(0, count);
    const target = picked[0];
    const choices = picked.map((h) => ({
      hat: h,
      isCorrect: h.id === target.id,
    }));
    for (let i = choices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [choices[i], choices[j]] = [choices[j], choices[i]];
    }
    return { target, answerText: `${target.dot} ${target.name}`, choices };
  }

  function startReflexChallenge(kind) {
    if (!isPlaying) return;
    clearReflexChallenge();

    const durationMs =
      kind === 'math'
        ? selectedModeId === 'blitz' ? 4400 : 5000
        : selectedModeId === 'blitz' ? 4000 : 4600;

    // Pick free bushes first; never overwrite an active Boss King Mole
    const nonBossBushes = bushStates.filter((b) => !(b.active && b.critterType === 'king_mole'));
    const freeFirst = [
      ...nonBossBushes.filter((b) => !b.active),
      ...nonBossBushes.filter((b) => b.active),
    ];
    // Shuffle the free pool for organic placement
    const freeCount = nonBossBushes.filter((b) => !b.active).length;
    const freeSlice = freeFirst.slice(0, freeCount);
    for (let i = freeSlice.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [freeSlice[i], freeSlice[j]] = [freeSlice[j], freeSlice[i]];
    }
    const orderedCandidates = [...freeSlice, ...freeFirst.slice(freeCount)];

    const spec = kind === 'math' ? buildMathPuzzleSpec() : buildHatPuzzleSpec();
    const chosenBushes = orderedCandidates.slice(0, spec.choices.length);
    if (chosenBushes.length < 3) return;

    // Clear any leftover non-boss critters on the board so the focus puzzle reads super cleanly
    bushStates.forEach((b) => {
      if (b.active && b.critterType !== 'king_mole' && !chosenBushes.includes(b)) {
        clearBushTimers(b);
        hideBush(b);
      }
    });

    chosenBushes.forEach((bush, idx) => {
      const choice = spec.choices[idx];
      clearBushTimers(bush);
      bush.active = true;
      bush.whacked = false;
      bush.critterType = 'mole';
      bush.hp = 1;
      bush.maxHp = 1;
      bush.frozenArmor = 0;
      bush.wasFrozenMole = false;
      bush.puzzleRole = choice.isCorrect ? 'correct' : 'wrong';
      bush.puzzleLabel = kind === 'math' ? choice.label : choice.hat.name;
      bush.expiresAt = Date.now() + durationMs;

      if (bush.bossHpBarEl) bush.bossHpBarEl.classList.add('hidden');
    if (bush.bossStateTagEl) {
      bush.bossStateTagEl.classList.add('hidden');
      bush.bossStateTagEl.textContent = '';
      bush.bossStateTagEl.classList.remove('tag-charge', 'tag-shield', 'tag-stun');
    }
      bush.slotEl.classList.remove('whacked', 'boss-slot', 'boss-hit-bounce', 'bush-frozen', 'bush-transmuted', 'bush-ice-armor');
      bush.slotEl.classList.add('active', 'rustle', 'bush-puzzle');
      setTimeout(() => bush.slotEl.classList.remove('rustle'), 260);

      const themePack = getActiveCritterPack();
      const extra = kind === 'math' ? { mathLabel: choice.label } : { hatColor: choice.hat.id };
      if (themePack) extra.themePack = themePack;
      bush.critterEl.innerHTML = window.GameSprites.getCritterSVG('mole', false, extra);
      bush.critterEl.classList.add('idle-bob');

      if (bush.timerAnim) bush.timerAnim.cancel();
      bush.timerFillEl.style.background = '#8b5cf6';
      bush.timerAnim = bush.timerFillEl.animate(
        [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
        { duration: durationMs, easing: 'linear', fill: 'forwards' }
      );
    });

    window.SoundFX.playPopUp();

    if (els.challengeBanner && els.challengeBannerText && els.challengeTimerFill) {
      if (kind === 'math') {
        els.challengeBannerText.innerHTML = `🧠 ĐẬP ĐÚNG: <span class="challenge-math-eq">${spec.prompt} = ?</span>`;
      } else {
        els.challengeBannerText.innerHTML = `🎯 CHỈ ĐẬP <span class="challenge-hat-pill ${spec.target.cls}">${spec.target.dot} ${spec.target.name}</span>!`;
      }
      els.challengeBanner.classList.remove('hidden', 'challenge-win', 'challenge-fail');
      if (activeChallenge?.timerAnim) activeChallenge.timerAnim.cancel();
      const bannerAnim = els.challengeTimerFill.animate(
        [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
        { duration: durationMs, easing: 'linear', fill: 'forwards' }
      );

      const timeoutId = setTimeout(() => {
        if (!activeChallenge) return;
        clearReflexChallenge();
        showModeEventBadge(`⏱️ Hết giờ đố! Đáp án: ${spec.answerText}`, '', 1700);
      }, durationMs);

      activeChallenge = {
        kind,
        answerText: spec.answerText,
        bushes: chosenBushes,
        timerAnim: bannerAnim,
        timeoutId,
      };
    }
  }

  function clearReflexChallenge() {
    clearTimeout(challengeWarnTimeoutId);
    challengeWarnTimeoutId = null;
    if (activeChallenge) {
      clearTimeout(activeChallenge.timeoutId);
      if (activeChallenge.timerAnim) activeChallenge.timerAnim.cancel();
      activeChallenge.bushes.forEach((b) => {
        if (b.puzzleRole) {
          b.puzzleRole = null;
          b.puzzleLabel = null;
          if (b.active && !b.whacked) {
            clearBushTimers(b);
            hideBush(b);
          }
        }
      });
      activeChallenge = null;
    }
    if (els.challengeBanner) {
      els.challengeBanner.classList.add('hidden');
      els.challengeBanner.classList.remove('challenge-win', 'challenge-fail');
    }
  }

  function handlePuzzleWhack(bushState, clientX, clientY, hammerId) {
    if (!activeChallenge || !bushState.puzzleRole) return;
    const isCorrect = bushState.puzzleRole === 'correct';
    const answerText = activeChallenge.answerText;
    const envEff = getActiveEnvEffect();

    bushState.whacked = true;
    clearBushTimers(bushState);
    const themePack = getActiveCritterPack();
    bushState.critterEl.classList.remove('idle-bob');
    bushState.critterEl.innerHTML = window.GameSprites.getCritterSVG(
      'mole',
      true,
      themePack ? { themePack } : null
    );
    bushState.slotEl.classList.add('whacked', 'rustle');
    setTimeout(() => bushState.slotEl.classList.remove('rustle'), 240);

    // Clear sibling challenge bushes immediately
    const siblings = activeChallenge.bushes.filter((b) => b !== bushState);
    clearTimeout(activeChallenge.timeoutId);
    if (activeChallenge.timerAnim) activeChallenge.timerAnim.cancel();
    activeChallenge = null;
    if (els.challengeBanner) els.challengeBanner.classList.add('hidden');

    siblings.forEach((b) => {
      b.puzzleRole = null;
      b.puzzleLabel = null;
      clearBushTimers(b);
      hideBush(b);
    });
    bushState.puzzleRole = null;
    bushState.puzzleLabel = null;

    if (isCorrect) {
      roundStats.puzzlesSolved += 1;
      roundStats.molesHit += 1;
      roundStats.combo += 2;
      if (roundStats.combo > roundStats.bestCombo) {
        roundStats.bestCombo = roundStats.combo;
      }
      let reward = Math.round(10 * (envEff.baseGoldMult || 1));
      if (envEff.totalGoldMult) reward = Math.ceil(reward * envEff.totalGoldMult);
      currentProfile.gold = Math.max(0, currentProfile.gold + reward);
      roundStats.goldDelta += reward;

      let healMsg = '';
      if (selectedModeId === 'survival' && survivalLives < roundMaxLives) {
        survivalLives += 1;
        healMsg = ' · Hồi +1 ❤️';
        window.SoundFX.playHealHeart();
      }

      window.SoundFX.playPuzzleSuccess();
      window.FXEngine.spawnHammerEffect(
        hammerId,
        clientX,
        clientY,
        1.35,
        getHammerVariant(hammerId),
        getUnlockedVisualKeys(hammerId)
      );
      window.FXEngine.spawnFloatingText(
        clientX,
        clientY - 30,
        `+${reward} 🪙`,
        `🧠 Siêu phản xạ!${healMsg}`,
        '#fef08a',
        true
      );
      showModeEventBadge(`🧠 Chuẩn xác! +${reward} 🪙${healMsg}`, 'event-puzzle', 2100);
      startComboCountdown();
      updateComboBadge();
    } else {
      const penalty = -2 - (envEff.wrongGoldExtra || 0);
      currentProfile.gold = Math.max(0, currentProfile.gold + penalty);
      roundStats.goldDelta += penalty;
      roundStats.wrongHit += 1;
      roundStats.wrongGoldLost += Math.abs(penalty);

      if (roundStats.combo > 0 && envComboShieldsLeft > 0) {
        envComboShieldsLeft -= 1;
        showModeEventBadge('🌸 Khiên Anh Đào đã giữ lại Combo!', '', 1800);
      } else {
        roundStats.combo = 0;
        stopComboCountdown();
      }
      updateComboBadge();

      window.SoundFX.playPuzzleFail();
      window.FXEngine.spawnWrongHitEffect(clientX, clientY);

      let mainFloat = `${penalty} 🪙`;
      if (selectedModeId === 'survival') {
        survivalLives = Math.max(0, survivalLives - 1);
        mainFloat = `${penalty} 🪙  -1 ❤️`;
        window.SoundFX.playHeartLost();
        els.gameLivesPill.classList.remove('heart-hit');
        void els.gameLivesPill.offsetWidth;
        els.gameLivesPill.classList.add('heart-hit');
      }

      window.FXEngine.spawnFloatingText(
        clientX,
        clientY - 28,
        mainFloat,
        `❌ Sai! Đáp án: ${answerText}`,
        '#f87171',
        true
      );
      showModeEventBadge(`❌ Sai rồi! Đáp án đúng: ${answerText}`, 'event-boss', 2000);
      els.meadowBoard.classList.remove('shake-bad', 'shake-heavy');
      void els.meadowBoard.offsetWidth;
      els.meadowBoard.classList.add('shake-bad');

      if (selectedModeId === 'survival' && survivalLives <= 0) {
        updateGameHUD();
        finishRound(true);
        return;
      }
    }

    updateGameHUD();
    bumpGoldHUD();
    bushState.hideTimeout = setTimeout(() => hideBush(bushState), 360);
  }

  // ==================== SURVIVAL RULE REVERSAL (TYPE A: 15s TARGET SWAP) ====================
  const REVERSAL_ROTATION = ['bear', 'sparrow', 'hedgehog', 'bee'];

  function scheduleSurvivalRuleReversal() {
    if (!isPlaying || selectedModeId !== 'survival' || reversalState) return;
    clearSurvivalRuleReversal();

    const targetType = REVERSAL_ROTATION[reversalCycleIndex % REVERSAL_ROTATION.length];
    reversalCycleIndex += 1;
    reversalState = 'warning';
    reversalTargetType = targetType;

    // Clear existing non-boss critters smoothly so players never suffer unfair mid-swing hits!
    bushStates.forEach((b) => {
      if (b.active && b.critterType !== 'king_mole') {
        clearBushTimers(b);
        hideBush(b);
      }
    });

    const targetMeta = getCritterDisplayMeta(targetType);
    const moleMeta = getCritterDisplayMeta('mole');
    window.SoundFX.playEventWarn();
    showModeEventBadge(
      `🔄 SẮP ĐẢO LUẬT! Chuẩn bị đập ${targetMeta.icon} ${targetMeta.shortName} — NÉ ${moleMeta.icon} ${moleMeta.shortName}!`,
      'event-puzzle',
      2400
    );

    reversalWarnTimeoutId = setTimeout(() => {
      if (!isPlaying || selectedModeId !== 'survival') return;
      startSurvivalRuleReversal(targetType);
    }, 2400);
  }

  function startSurvivalRuleReversal(targetType) {
    if (!isPlaying) return;
    const durationMs = 15000;
    reversalState = 'active';
    reversalTargetType = targetType;

    const targetMeta = getCritterDisplayMeta(targetType);
    const moleMeta = getCritterDisplayMeta('mole');
    window.SoundFX.playFeverStart();

    if (els.reversalBanner && els.reversalBannerText && els.reversalTimerFill) {
      els.reversalBannerText.innerHTML = withGoldCoin(
        `🔄 ĐẢO LUẬT: <span class="rev-chip rev-hit">ĐẬP ${targetMeta.icon} ${targetMeta.shortName} (+3 🪙)</span> <span class="rev-chip rev-dodge">NÉ ${moleMeta.icon} ${moleMeta.shortName}</span>`
      );
      els.reversalBanner.classList.remove('hidden');
      if (reversalTimerAnim) reversalTimerAnim.cancel();
      reversalTimerAnim = els.reversalTimerFill.animate(
        [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
        { duration: durationMs, easing: 'linear', fill: 'forwards' }
      );
    }

    // Pop 2 immediate critters right away so gameplay feels brisk
    spawnOneCritter();
    setTimeout(() => {
      if (isPlaying && reversalState === 'active') spawnOneCritter();
    }, 320);

    reversalTimeoutId = setTimeout(() => {
      if (!isPlaying) return;
      // Clear reversal board cleanly on transition back so players aren't penalized on leftover Bears!
      bushStates.forEach((b) => {
        if (b.active && b.critterType !== 'king_mole') {
          clearBushTimers(b);
          hideBush(b);
        }
      });
      clearSurvivalRuleReversal();
      const normalMole = getCritterDisplayMeta('mole');
      showModeEventBadge(`✅ Trở lại bình thường! Đập ${normalMole.icon} ${normalMole.shortName}!`, '', 2000);
    }, durationMs);
  }

  function clearSurvivalRuleReversal() {
    clearTimeout(reversalWarnTimeoutId);
    clearTimeout(reversalTimeoutId);
    reversalWarnTimeoutId = null;
    reversalTimeoutId = null;
    reversalState = null;
    reversalTargetType = null;
    if (reversalTimerAnim) {
      reversalTimerAnim.cancel();
      reversalTimerAnim = null;
    }
    if (els.reversalBanner) {
      els.reversalBanner.classList.add('hidden');
    }
  }

  function triggerOceanWaveShuffle() {
    window.SoundFX.playShuffle();
    els.meadowBoard.classList.add('chaos-shuffling');
    randomizeBushLayout();
    setTimeout(() => {
      els.meadowBoard.classList.remove('chaos-shuffling');
    }, 580);
  }

  function checkSurvivalSpeedMilestone(speedMult) {
    const milestones = [
      { mult: 1.5, msg: '⚡ Tốc độ x1.5! Chuột nhanh hơn!' },
      { mult: 2.0, msg: '🔥 Tốc độ x2.0! Phản xạ cực nhanh!' },
      { mult: 2.5, msg: '💥 Tốc độ x2.5! Xuất hiện dày đặc!' },
      { mult: 3.0, msg: '🌪️ Tốc độ x3.0! Siêu tốc độ!' },
      { mult: 3.5, msg: '👑 TỐC ĐỘ TỐI ĐA x3.5!' },
    ];
    for (const m of milestones) {
      if (speedMult >= m.mult && survivalSpeedMilestone < m.mult) {
        survivalSpeedMilestone = m.mult;
        showModeEventBadge(m.msg, m.mult >= 2.5 ? 'event-fever' : '', 1900);
      }
    }
  }

  function clearBossMirages(duel) {
    if (!duel) return;
    if (Array.isArray(duel.mirageBushes)) {
      duel.mirageBushes.forEach((b) => {
        if (!b) return;
        b.isBossMirage = false;
        b.slotEl.classList.remove('bush-boss-mirage');
        if (b.active && b !== duel.bush) {
          clearBushTimers(b);
          hideBush(b);
        }
      });
    }
    duel.mirageBushes = [];
    if (duel.bush) {
      duel.bush.slotEl.classList.remove('boss-mirage-real');
    }
    if (duel.phaseState === 'mirage') {
      duel.phaseState = 'normal';
      duel.phaseTag = '';
      if (duel.bush) setBossVisualState(duel.bush, 'normal');
    }
  }

  function clearBossSandCurse(duel) {
    if (!duel) return;
    if (Array.isArray(duel.curseBushes)) {
      duel.curseBushes.forEach((b) => {
        if (!b) return;
        b.bossCurseRole = null;
        b.puzzleLabel = null;
        b.slotEl.classList.remove('bush-puzzle');
        if (b.active && b !== duel.bush) {
          clearBushTimers(b);
          hideBush(b);
        }
      });
    }
    duel.curseBushes = [];
    duel.curseActive = false;
    duel.curseAnswerText = '';
    if (duel.curseTimerAnim) {
      duel.curseTimerAnim.cancel();
      duel.curseTimerAnim = null;
    }
    if (els.challengeBanner && !activeChallenge) {
      els.challengeBanner.classList.add('hidden');
    }
    if (duel.signatureMapEvent && activeMapEvent === 'sandstorm') {
      clearMapEvent();
    }
    if (duel.bush) {
      duel.bush.slotEl.classList.remove('boss-cursed');
    }
    if (duel.phaseState === 'cursed') {
      duel.phaseState = 'normal';
      duel.phaseTag = '';
      if (duel.bush) setBossVisualState(duel.bush, 'normal');
    }
  }

  function clearBossDuel() {
    if (!bossDuel) return;
    clearTimeout(bossDuel.actionTimeoutId);
    clearTimeout(bossDuel.stateTimeoutId);
    clearTimeout(bossDuel.escapeTimeoutId);
    clearTimeout(bossDuel.teleportTimeoutId);
    clearTimeout(bossDuel.parrySweetTimeoutId);
    clearBossMirages(bossDuel);
    clearBossSandCurse(bossDuel);
    clearBossSealSequence(bossDuel);
    clearAllArenaEntities();
    if (bossDuel.signatureMapEvent) {
      clearMapEvent();
    }
    if (els.meadowBoard) {
      els.meadowBoard.classList.remove('boss-phase2-frenzy');
    }
    if (bossDuel.bush) {
      clearParryRing(bossDuel.bush);
      bossDuel.bush.slotEl.classList.remove('boss-ice-armor', 'boss-mirage-real', 'boss-cursed');
      if (bossDuel.bush.bossHpGateNotchEl) bossDuel.bush.bossHpGateNotchEl.classList.add('hidden');
      setBossVisualState(bossDuel.bush, 'normal');
    }
    bossDuel = null;
  }

  function setBossVisualState(bush, phaseState, tagText = '') {
    if (!bush || !bush.slotEl) return;
    bush.slotEl.classList.remove('boss-charging', 'boss-shielded', 'boss-stunned', 'boss-mirage-real', 'boss-cursed');
    if (bush.bossStateTagEl) {
      bush.bossStateTagEl.classList.remove('tag-charge', 'tag-shield', 'tag-stun', 'tag-ice', 'tag-mirage', 'tag-real', 'tag-curse');
      if (phaseState === 'normal' || !tagText) {
        bush.bossStateTagEl.classList.add('hidden');
        bush.bossStateTagEl.textContent = '';
      } else {
        bush.bossStateTagEl.textContent = tagText;
        bush.bossStateTagEl.classList.remove('hidden');
        if (phaseState === 'charging') bush.bossStateTagEl.classList.add('tag-charge');
        if (phaseState === 'shielded') bush.bossStateTagEl.classList.add('tag-shield');
        if (phaseState === 'stunned') bush.bossStateTagEl.classList.add('tag-stun');
        if (phaseState === 'ice') bush.bossStateTagEl.classList.add('tag-ice');
        if (phaseState === 'mirage') bush.bossStateTagEl.classList.add('tag-real');
        if (phaseState === 'mirage_fake') bush.bossStateTagEl.classList.add('tag-mirage');
        if (phaseState === 'cursed') bush.bossStateTagEl.classList.add('tag-curse');
      }
    }
    if (phaseState === 'charging') bush.slotEl.classList.add('boss-charging');
    if (phaseState === 'shielded') bush.slotEl.classList.add('boss-shielded');
    if (phaseState === 'stunned') bush.slotEl.classList.add('boss-stunned');
    if (phaseState === 'mirage') bush.slotEl.classList.add('boss-mirage-real');
    if (phaseState === 'cursed') bush.slotEl.classList.add('boss-cursed');
  }

  function checkBossTriggers(mode) {
    if (!mode || mode.id !== 'boss' || !isPlaying || timeLeftSec <= 0) return;
    const triggerSec = selectedDifficultyId === 'hard' ? 16 : selectedDifficultyId === 'easy' ? 14 : (mode.bossTriggerLeftSec || 15);
    const warnSec = triggerSec + 3;
    const bossMeta = getCritterDisplayMeta('king_mole');
    const bossName = bossMeta.name || 'Chuột Vua';
    if (!bossWarned && !bossSpawned && timeLeftSec <= warnSec && timeLeftSec > triggerSec) {
      bossWarned = true;
      window.SoundFX.playEventWarn();
      showModeEventBadge(`⚠️ ${bossName} sắp xuất hiện ở ${triggerSec}s cuối!`, 'event-boss', 2600);
    }
    if (!bossSpawned && timeLeftSec <= triggerSec) {
      bossWarned = true;
      spawnBossKingMole();
    }
  }

  function mountBossIntoBush(bush, duel, remainingMs) {
    clearBushTimers(bush);
    bush.active = true;
    bush.whacked = false;
    bush.critterType = 'king_mole';
    bush.hp = duel.hp;
    bush.maxHp = duel.maxHp;
    bush.bossRewardGold = duel.rewardGold;
    bush.isSurvivalBoss = duel.isSurvivalWave;
    bush.frozenArmor = 0;
    bush.wasFrozenMole = false;
    bush.puzzleRole = null;
    bush.puzzleLabel = null;
    bush.isBossMirage = false;
    bush.bossCurseRole = null;

    bush.critterEl.innerHTML = window.GameSprites.getCritterSVG(
      'king_mole',
      false,
      duel.themePack ? { themePack: duel.themePack } : null
    );
    bush.critterEl.classList.add('idle-bob');
    bush.slotEl.classList.remove('whacked', 'boss-hit-bounce', 'bush-puzzle', 'bush-ice-armor', 'bush-boss-mirage');
    bush.slotEl.classList.add('active', 'rustle', 'boss-slot');
    bush.slotEl.classList.toggle('boss-ice-armor', (duel.iceArmor || 0) > 0);
    setTimeout(() => bush.slotEl.classList.remove('rustle'), 280);

    duel.bush = bush;
    updateBossHpUI(bush);
    if (bush.bossHpGateNotchEl) {
      const showGate = Boolean(duel.isBossRush && !duel.phaseGateBroken);
      bush.bossHpGateNotchEl.classList.toggle('hidden', !showGate);
      bush.bossHpGateNotchEl.classList.toggle('broken', !showGate);
    }
    if ((duel.iceArmor || 0) > 0 && duel.phaseState === 'normal') {
      setBossVisualState(bush, 'ice', `❄️ GIÁP BĂNG (${duel.iceArmor})`);
    } else {
      setBossVisualState(bush, duel.phaseState, duel.phaseTag || '');
    }

    if (bush.timerAnim) bush.timerAnim.cancel();
    if (duel.isBossRush) {
      bush.timerFillEl.style.background = 'linear-gradient(90deg, #f59e0b, #ef4444)';
      bush.timerFillEl.style.transform = 'scaleX(1)';
      bush.timerAnim = null;
    } else {
      bush.timerFillEl.style.background = '#f97316';
      bush.timerAnim = bush.timerFillEl.animate(
        [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
        { duration: Math.max(400, remainingMs), easing: 'linear', fill: 'forwards' }
      );
    }
  }

  function spawnBossKingMole(opts = null) {
    const isSurvivalWave = Boolean(opts && opts.isSurvivalWave);
    const isBossRush = Boolean(opts && opts.isBossRush && opts.bossRushStage);
    if (!isSurvivalWave && !isBossRush && bossSpawned) return;
    if (!isPlaying) return;
    if (!isSurvivalWave && !isBossRush) bossSpawned = true;

    clearBossDuel();
    const mode = getMode('boss');
    const rushStage = isBossRush ? opts.bossRushStage : null;
    const themePack = isBossRush ? rushStage.packId : getActiveCritterPack();
    const bossMeta = getCritterDisplayMeta('king_mole', isBossRush ? rushStage.seasonId : null);
    const bossName = (rushStage && rushStage.bossName) || bossMeta.name || 'Chuột Vua';

    let maxHp = (opts && opts.maxHp) || mode.bossMaxHp || 12;
    let rewardGold = (opts && opts.rewardGold) || mode.bossRewardGold || 35;
    let hitsPerMove = 3;
    let shieldRemaining = 0;
    let chargeWarnMs = 1500;
    let chargeIntervalMs = 3600;

    if (isBossRush && rushStage) {
      maxHp = rushStage.hpByDiff?.[selectedDifficultyId] || 16;
      rewardGold = rushStage.rewardGold || 40;
      hitsPerMove = (rushStage.hitsPerMoveByDiff?.[selectedDifficultyId] || 2) + (hasBossBlessing('frost_shock') ? 1 : 0);
      shieldRemaining = rushStage.shieldsByDiff?.[selectedDifficultyId] || 0;
      const frenzyMult = hasBossBlessing('pact_frenzy_arena') ? 0.78 : 1;
      chargeWarnMs = Math.round((rushStage.chargeWarnMs || 1500) * frenzyMult);
      chargeIntervalMs = Math.round((rushStage.chargeIntervalMs || 3400) * frenzyMult);
    } else if (!isSurvivalWave) {
      if (selectedDifficultyId === 'easy') {
        maxHp = 10;
        rewardGold = 30;
        hitsPerMove = 3;
        shieldRemaining = 0;
        chargeWarnMs = 1750;
        chargeIntervalMs = 4300;
      } else if (selectedDifficultyId === 'hard') {
        maxHp = 15;
        rewardGold = 48;
        hitsPerMove = 2;
        shieldRemaining = 2;
        chargeWarnMs = 1150;
        chargeIntervalMs = 2900;
      } else {
        maxHp = 12;
        rewardGold = 38;
        hitsPerMove = 3;
        shieldRemaining = 1;
        chargeWarnMs = 1400;
        chargeIntervalMs = 3500;
      }
    } else {
      // Survival Mini-Boss: lighter, teleports after 3 hits, no thorny shield or harsh counter-attack
      hitsPerMove = 3;
      shieldRemaining = 0;
    }

    const stayDuration = isBossRush
      ? 600000
      : isSurvivalWave
      ? (opts.stayMs || 8200)
      : Math.max(2500, Math.min(mode.bossStayMs || 15500, timeLeftSec * 1000 + 300));

    // Pick a free bush closest to center, or force-clear the closest-to-center non-boss bush
    const sorted = [...bushStates].sort((a, b) => {
      const ax = parseFloat(a.slotEl.style.left) || 50;
      const ay = parseFloat(a.slotEl.style.top) || 50;
      const bx = parseFloat(b.slotEl.style.left) || 50;
      const by = parseFloat(b.slotEl.style.top) || 50;
      return Math.hypot(ax - 50, ay - 52) - Math.hypot(bx - 50, by - 52);
    });
    const bush = sorted.find((b) => !b.active) || sorted.find((b) => b.critterType !== 'king_mole') || sorted[0];

    const signature = isBossRush && rushStage ? rushStage.signature : null;
    const duel = {
      bush,
      isSurvivalWave,
      isBossRush,
      bossRushStage: rushStage,
      signature,
      difficultyId: selectedDifficultyId,
      bossName,
      themePack,
      hp: maxHp,
      maxHp,
      rewardGold,
      hitsSinceMove: 0,
      hitsPerMove,
      shieldRemaining,
      nextShieldPct: shieldRemaining >= 2 ? 0.68 : 0.52,
      chargeWarnMs,
      chargeIntervalMs,
      chargeCount: 0,
      phaseState: 'normal',
      phaseTag: '',
      // Signature Boss Mechanics state (Boss Rush)
      iceArmor: 0,
      iceTriggersLeft: signature === 'ice_armor' ? (selectedDifficultyId === 'easy' ? 1 : 2) : 0,
      nextIcePct: selectedDifficultyId === 'easy' ? 0.55 : 0.72,
      mirageTriggersLeft: signature === 'mirage_clones' ? (selectedDifficultyId === 'easy' ? 1 : 2) : 0,
      nextMiragePct: selectedDifficultyId === 'easy' ? 0.58 : 0.74,
      mirageBushes: [],
      curseTriggersLeft: signature === 'sand_curse' ? (selectedDifficultyId === 'easy' ? 1 : 2) : 0,
      nextCursePct: selectedDifficultyId === 'easy' ? 0.6 : 0.72,
      curseActive: false,
      curseBushes: [],
      curseAnswerText: '',
      curseTimerAnim: null,
      surgeTriggersLeft: signature === 'kraken_surge' ? 2 : 0,
      nextSurgePct: 0.72,
      phase2Triggered: false,
      phaseGateHp: isBossRush ? Math.ceil(maxHp * 0.5) : 0,
      phaseGateBroken: !isBossRush,
      vulnerableUntil: 0,
      sealSeq: null,
      chargeStartAt: 0,
      activeWarnMs: chargeWarnMs,
      parrySweetTimeoutId: null,
      signatureMapEvent: false,
      endsAt: Date.now() + stayDuration,
      actionTimeoutId: null,
      stateTimeoutId: null,
      escapeTimeoutId: null,
      teleportTimeoutId: null,
    };
    bossDuel = duel;

    mountBossIntoBush(bush, duel, stayDuration);
    window.SoundFX.playBossAppear();
    let bossIntroMsg = `👑 ${bossName.toUpperCase()} MINI-BOSS #${opts?.waveNum || 1}! Đập ${maxHp} nhát hồi +1 ❤️!`;
    if (isBossRush && rushStage) {
      const totalSt = (bossRush && bossRush.totalStages) || 6;
      bossIntroMsg = `⚔️ ẢI ${rushStage.stage}/${totalSt} · ${rushStage.bossName.toUpperCase()} — ${rushStage.sigName}!`;
    } else if (!isSurvivalWave) {
      if (selectedDifficultyId === 'easy') {
        bossIntroMsg = `👑 ${bossName.toUpperCase()} XUẤT TRẬN! Khi thấy "⚡ ĐẬP NGAY!" hãy đập Trùm để phá chiêu!`;
      } else if (selectedDifficultyId === 'normal') {
        bossIntroMsg = `👑 ${bossName.toUpperCase()}! Đập khi "⚡ ĐẬP NGAY!" & DỪNG TAY khi bật 🛡️ Khiên Gai!`;
      } else {
        bossIntroMsg = `👑 ${bossName.toUpperCase()} XUẤT TRẬN! Phá chiêu khi rung đỏ & né 2 đợt 🛡️ Khiên Gai!`;
      }
    }
    showModeEventBadge(bossIntroMsg, 'event-boss', isBossRush ? 2400 : 3200);

    if (!isBossRush) {
      duel.escapeTimeoutId = setTimeout(() => {
        if (bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
        const activeBush = duel.bush;
        clearBossDuel();
        showModeEventBadge(`👑 ${duel.bossName} đã trốn mất!`, '', 1600);
        if (activeBush && activeBush.active && activeBush.critterType === 'king_mole') {
          hideBush(activeBush);
        }
      }, stayDuration);
    }

    if (!isSurvivalWave) {
      scheduleNextBossAction(duel, Math.round(chargeIntervalMs * 0.72));
    }
    if (isBossRush) {
      startBossRushArenaLoop(duel);
    }
  }

  function teleportBossToNewBush(duel) {
    if (!duel || bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
    const oldBush = duel.bush;
    const now = Date.now();
    const candidates = bushStates.filter((b) => b !== oldBush && !b.active && b.lavaHazardUntil <= now);
    const fallback = bushStates.filter((b) => b !== oldBush && b.lavaHazardUntil <= now);
    const pool = candidates.length > 0 ? candidates : fallback.length > 0 ? fallback : bushStates.filter((b) => b !== oldBush);
    if (pool.length === 0) return;
    const nextBush = pool[Math.floor(Math.random() * pool.length)];

    if (oldBush) {
      clearParryRing(oldBush);
      setBossVisualState(oldBush, 'normal');
      hideBush(oldBush);
    }
    duel.bush = null;

    duel.teleportTimeoutId = setTimeout(() => {
      if (bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
      const remMs = duel.endsAt - Date.now();
      if (remMs <= 250) return;
      mountBossIntoBush(nextBush, duel, remMs);
      if (duel.phase2Triggered && activeMapEvent === 'lunar_eclipse') {
        const pt = getBushCenter(nextBush);
        updateEclipseSpotlight(pt.x, pt.y);
      }
      window.SoundFX.playClick();
    }, 170);
  }

  function scheduleNextBossAction(duel, delayMs) {
    if (!duel || bossDuel !== duel || duel.isSurvivalWave || !isPlaying || duel.hp <= 0) return;
    clearTimeout(duel.actionTimeoutId);
    duel.actionTimeoutId = setTimeout(() => {
      if (bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
      if (!duel.bush || duel.phaseState !== 'normal') {
        scheduleNextBossAction(duel, 900);
        return;
      }
      triggerBossCharge(duel);
    }, delayMs || duel.chargeIntervalMs);
  }

  function triggerBossCharge(duel) {
    if (!duel || bossDuel !== duel || !duel.bush || !isPlaying || duel.hp <= 0) return;
    duel.chargeCount = (duel.chargeCount || 0) + 1;
    duel.phaseState = 'charging';
    const effWarnMs = duel.isBossRush && isBossRushOverdrive() ? Math.round(duel.chargeWarnMs * 1.55) : duel.chargeWarnMs;
    duel.activeWarnMs = effWarnMs;
    duel.chargeStartAt = Date.now();

    if (duel.isBossRush) {
      duel.phaseTag = '⏳ CANH NHỊP...';
      setBossVisualState(duel.bush, 'charging', '⏳ CANH NHỊP...');
      showParryRing(duel.bush, effWarnMs);
      clearTimeout(duel.parrySweetTimeoutId);
      duel.parrySweetTimeoutId = setTimeout(() => {
        if (bossDuel !== duel || !isPlaying || duel.hp <= 0 || duel.phaseState !== 'charging' || !duel.bush) return;
        duel.phaseTag = '⚡ PARRY NGAY!';
        if (duel.bush.bossStateTagEl) {
          duel.bush.bossStateTagEl.textContent = '⚡ PARRY NGAY!';
          duel.bush.bossStateTagEl.classList.add('tag-parry');
        }
        const ring = duel.bush.slotEl.querySelector('.boss-parry-ring');
        if (ring) ring.classList.add('parry-sweet');
      }, Math.round(effWarnMs * 0.5));
    } else {
      duel.phaseTag = '⚡ ĐẬP NGAY!';
      setBossVisualState(duel.bush, 'charging', '⚡ ĐẬP NGAY!');
    }
    window.SoundFX.playEventWarn();

    if (duel.isBossRush) {
      showModeEventBadge('⚡ VÒNG VÀNG KHÉP VÀO → ĐẬP ĐÚNG NHỊP ĐỂ PARRY (+3 HP · +35% 🔥)!', 'event-boss', effWarnMs);
    } else if (duel.difficultyId === 'easy') {
      showModeEventBadge('⚡ Trùm đang gồng chiêu! ĐẬP NGAY vào Trùm để phá chiêu (+4 🪙)!', 'event-boss', effWarnMs);
    } else if (duel.difficultyId === 'normal') {
      showModeEventBadge(
        duel.chargeCount === 1
          ? '⚡ Trùm sắp phản công! ĐẬP NGAY vào Trùm để phá chiêu (+4 🪙)!'
          : '⚡ ĐẬP NGAY vào Trùm để phá chiêu!',
        'event-boss',
        effWarnMs
      );
    } else {
      showModeEventBadge('⚡ Trùm gồng chiêu (-2s)! ĐẬP NGAY để phá!', 'event-boss', effWarnMs);
    }

    clearTimeout(duel.stateTimeoutId);
    duel.stateTimeoutId = setTimeout(() => {
      if (bossDuel !== duel || !isPlaying || duel.hp <= 0 || duel.phaseState !== 'charging') return;
      executeBossCounterAttack(duel);
    }, effWarnMs);
  }

  function executeBossCounterAttack(duel) {
    if (!duel || bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
    clearTimeout(duel.parrySweetTimeoutId);
    duel.phaseState = 'normal';
    duel.phaseTag = '';
    if (duel.bush) {
      clearParryRing(duel.bush);
      setBossVisualState(duel.bush, 'normal');
    }

    if (duel.isBossRush && bossRush) {
      const pt = duel.bush ? getBushCenter(duel.bush) : { x: window.innerWidth / 2, y: window.innerHeight * 0.45 };
      if (duel.signature === 'kraken_surge') spawnBirdSplat(0.85);
      else if (duel.signature === 'blood_eclipse' && duel.phase2Triggered && timeLeftSec > 3) {
        timeLeftSec = Math.max(2, timeLeftSec - 2);
      }
      const tookHit = damageBossRushHunter(1, `💢 ${duel.bossName} phản công!`, pt.x, pt.y);
      if (tookHit && isPlaying && bossDuel === duel && duel.hp > 0) {
        if (duel.signature === 'lava_inferno') igniteLavaHazardTiles(duel);
        scheduleNextBossAction(duel, duel.chargeIntervalMs);
      } else if (isPlaying && bossDuel === duel && duel.hp > 0) {
        scheduleNextBossAction(duel, duel.chargeIntervalMs);
      }
      return;
    }

    window.SoundFX.playHitBear();
    els.meadowBoard.classList.remove('boss-counter-hit');
    void els.meadowBoard.offsetWidth;
    els.meadowBoard.classList.add('boss-counter-hit');
    setTimeout(() => els.meadowBoard.classList.remove('boss-counter-hit'), 450);

    // Summon 2-3 decoy friendly critters around the board to disrupt focus!
    const decoyCount = duel.difficultyId === 'hard' ? 3 : 2;
    const decoyPool = ['bear', 'sparrow', 'hedgehog', 'bee'];
    for (let k = 0; k < decoyCount; k++) {
      const decoy = decoyPool[Math.floor(Math.random() * decoyPool.length)];
      spawnOneCritter(decoy);
    }

    if (duel.difficultyId !== 'easy') {
      if (duel.signature === 'kraken_surge') {
        spawnBirdSplat(0.95);
      } else {
        spawnBearClaw(0.95 * (getActiveEnvEffect().clawDurationMult || 1));
      }
    }
    let counterMsg = `💢 ${duel.bossName} phản công triệu hồi thú cản đường!`;
    if (duel.signature === 'blood_eclipse' && duel.phase2Triggered && timeLeftSec > 3) {
      const laserPen = duel.difficultyId === 'hard' ? 3 : 2;
      timeLeftSec = Math.max(2, timeLeftSec - laserPen);
      updateGameHUD();
      counterMsg = `🩸 Đại Đế bắn Tia Laser -${laserPen}s!`;
    } else if (duel.difficultyId === 'hard' && timeLeftSec > 3) {
      timeLeftSec = Math.max(2, timeLeftSec - 2);
      updateGameHUD();
      counterMsg = `💢 ${duel.bossName} phản công! -2s & gọi thú cản đường!`;
    }
    showModeEventBadge(counterMsg, 'event-boss', 1800);
    scheduleNextBossAction(duel, duel.chargeIntervalMs);
  }

  function activateBossShield(duel) {
    if (!duel || bossDuel !== duel || !duel.bush || !isPlaying || duel.hp <= 0) return;
    clearTimeout(duel.stateTimeoutId);
    clearTimeout(duel.actionTimeoutId);
    duel.shieldRemaining = Math.max(0, duel.shieldRemaining - 1);
    duel.nextShieldPct = duel.difficultyId === 'hard' ? 0.32 : 0;
    duel.phaseState = 'shielded';
    duel.phaseTag = '🛑 ĐỪNG ĐẬP!';
    setBossVisualState(duel.bush, 'shielded', '🛑 ĐỪNG ĐẬP!');
    window.SoundFX.playEventWarn();
    showModeEventBadge(
      duel.difficultyId === 'normal'
        ? '🛑 KHIÊN GAI ĐANG BẬT — ĐỪNG ĐẬP! Chờ 1.4s khiên tắt rồi đập tiếp!'
        : '🛑 KHIÊN GAI — ĐỪNG ĐẬP! (1.4s)',
      'event-boss',
      1500
    );

    duel.stateTimeoutId = setTimeout(() => {
      if (bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
      duel.phaseState = 'normal';
      duel.phaseTag = '';
      if (duel.bush) setBossVisualState(duel.bush, 'normal');
      teleportBossToNewBush(duel);
      scheduleNextBossAction(duel, Math.round(duel.chargeIntervalMs * 0.85));
    }, 1400);
  }

  // ==================== 5 SIGNATURE BOSS MECHANICS (BOSS RUSH) ====================
  // Stage 1: Vua Hải Cẩu Băng Giáp — 2-layer Ice Armor
  function activateBossIceArmor(duel) {
    if (!duel || bossDuel !== duel || !duel.bush || !isPlaying || duel.hp <= 0) return;
    duel.iceTriggersLeft = Math.max(0, duel.iceTriggersLeft - 1);
    duel.nextIcePct = 0.3;
    duel.iceArmor = 2;
    duel.bush.slotEl.classList.add('boss-ice-armor');
    setBossVisualState(duel.bush, 'ice', '❄️ GIÁP BĂNG (2)');
    window.SoundFX.playIceCrack();
    const pt = getBushCenter(duel.bush);
    window.FXEngine.spawnSkillBurst(pt.x, pt.y, '#38bdf8', 'freeze');
    showModeEventBadge('❄️ VUA BĂNG DỰNG GIÁP BĂNG 2 LỚP! Đập vỡ băng trước!', 'event-map', 2200);
  }

  // Stage 2: Vua Cá Chép Hóa Rồng — Mirage Clones (1 Golden Real + 2 Purple Clones)
  function activateBossMirageClones(duel) {
    if (!duel || bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
    clearTimeout(duel.stateTimeoutId);
    clearTimeout(duel.actionTimeoutId);
    clearBossMirages(duel);

    duel.mirageTriggersLeft = Math.max(0, duel.mirageTriggersLeft - 1);
    duel.nextMiragePct = 0.3;
    duel.phaseState = 'mirage';
    duel.phaseTag = '✨ BẢN THỂ THẬT';

    // Pick 3 distinct bushes: 1 for real boss, 2 for mirage clones
    const shuffled = [...bushStates].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, 3);
    if (chosen.length < 3) return;

    // Clear old boss bush & chosen slots cleanly
    if (duel.bush && !chosen.includes(duel.bush)) {
      setBossVisualState(duel.bush, 'normal');
      hideBush(duel.bush);
    }
    chosen.forEach((b) => {
      clearBushTimers(b);
      if (b.active) hideBush(b);
    });

    const realBush = chosen[0];
    const cloneBushes = chosen.slice(1);
    const remMs = Math.max(4000, duel.endsAt - Date.now());
    mountBossIntoBush(realBush, duel, remMs);
    setBossVisualState(realBush, 'mirage', '✨ BẢN THỂ THẬT');

    duel.mirageBushes = [];
    cloneBushes.forEach((b) => {
      clearBushTimers(b);
      b.active = true;
      b.whacked = false;
      b.critterType = 'king_mole';
      b.isBossMirage = true;
      b.hp = 1;
      b.maxHp = 1;
      b.critterEl.innerHTML = window.GameSprites.getCritterSVG(
        'king_mole',
        false,
        duel.themePack ? { themePack: duel.themePack } : null
      );
      b.critterEl.classList.add('idle-bob');
      b.slotEl.classList.remove('whacked', 'boss-hit-bounce', 'bush-puzzle', 'bush-ice-armor', 'boss-mirage-real');
      b.slotEl.classList.add('active', 'rustle', 'boss-slot', 'bush-boss-mirage');
      if (b.bossHpBarEl) b.bossHpBarEl.classList.add('hidden');
      setBossVisualState(b, 'mirage_fake', '👻 ẢO ẢNH');
      b.timerFillEl.style.background = '#a855f7';
      if (b.timerAnim) b.timerAnim.cancel();
      b.timerAnim = b.timerFillEl.animate(
        [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
        { duration: 4800, easing: 'linear', fill: 'forwards' }
      );
      duel.mirageBushes.push(b);
    });

    window.SoundFX.playShuffle();
    showModeEventBadge('🌾 PHÂN THÂN ẢO ẢNH! Đập đúng ✨ BẢN THỂ PHÁT SÁNG VÀNG!', 'event-boss', 2800);

    duel.stateTimeoutId = setTimeout(() => {
      if (bossDuel !== duel || !isPlaying || duel.hp <= 0 || duel.phaseState !== 'mirage') return;
      clearBossMirages(duel);
      scheduleNextBossAction(duel, Math.round(duel.chargeIntervalMs * 0.75));
    }, 4800);
  }

  // Stage 3: Pharaoh Bọ Hung — Sandstorm Immortal Curse + 3 Rune Seals
  function activateBossSandCurse(duel) {
    if (!duel || bossDuel !== duel || !duel.bush || !isPlaying || duel.hp <= 0) return;
    clearTimeout(duel.stateTimeoutId);
    clearTimeout(duel.actionTimeoutId);
    clearBossSandCurse(duel);

    duel.curseTriggersLeft = Math.max(0, duel.curseTriggersLeft - 1);
    duel.nextCursePct = 0.28;
    duel.phaseState = 'cursed';
    duel.phaseTag = '🏜️ BẤT TỬ · GIẢI ẤN!';
    duel.curseActive = true;
    duel.signatureMapEvent = true;
    setBossVisualState(duel.bush, 'cursed', '🏜️ BẤT TỬ · GIẢI ẤN!');

    // Visual Sandstorm atmosphere (matching startMapEvent)
    activeMapEvent = 'sandstorm';
    if (els.meadowBoard) els.meadowBoard.dataset.mapEvent = 'sandstorm';
    if (els.envEventLayer) {
      els.envEventLayer.className = 'env-event-layer active event-sandstorm';
      els.envEventLayer.innerHTML = `<div class="storm-veil"></div><div class="storm-streak s1"></div><div class="storm-streak s2"></div><div class="storm-streak s3"></div>`;
    }

    // Clear non-boss bushes & spawn 3-4 Rune Seal Moles (Hat color on Easy/Normal, Quick Math on Hard)
    const kind = duel.difficultyId === 'hard' ? 'math' : 'hat';
    const spec = kind === 'math' ? buildMathPuzzleSpec() : buildHatPuzzleSpec();
    const durationMs = duel.difficultyId === 'hard' ? 6200 : 7200;
    duel.curseAnswerText = spec.answerText;

    const freeBushes = bushStates.filter((b) => b !== duel.bush);
    freeBushes.forEach((b) => {
      if (b.active) {
        clearBushTimers(b);
        hideBush(b);
      }
    });
    const slots = [...freeBushes].sort(() => Math.random() - 0.5).slice(0, spec.choices.length);
    duel.curseBushes = [];

    slots.forEach((bush, i) => {
      const choice = spec.choices[i];
      if (!choice) return;
      clearBushTimers(bush);
      bush.active = true;
      bush.whacked = false;
      bush.critterType = 'mole';
      bush.hp = 1;
      bush.maxHp = 1;
      bush.bossCurseRole = choice.isCorrect ? 'correct' : 'wrong';
      bush.puzzleLabel = kind === 'math' ? choice.label : choice.hat.name;
      const extra = kind === 'math' ? { mathLabel: choice.label } : { hatColor: choice.hat.id };
      if (duel.themePack) extra.themePack = duel.themePack;
      bush.critterEl.innerHTML = window.GameSprites.getCritterSVG('mole', false, extra);
      bush.critterEl.classList.add('idle-bob');
      bush.slotEl.classList.remove('whacked', 'boss-slot', 'boss-hit-bounce', 'bush-ice-armor');
      bush.slotEl.classList.add('active', 'rustle', 'bush-puzzle');
      if (bush.timerAnim) bush.timerAnim.cancel();
      bush.timerFillEl.style.background = '#f59e0b';
      bush.timerAnim = bush.timerFillEl.animate(
        [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
        { duration: durationMs, easing: 'linear', fill: 'forwards' }
      );
      duel.curseBushes.push(bush);
    });

    if (els.challengeBanner && els.challengeBannerText && els.challengeTimerFill) {
      els.challengeBannerText.innerHTML =
        kind === 'math'
          ? `🏜️ PHÁ LỜI NGUYỀN! <span class="challenge-math-eq">${spec.prompt} = ?</span>`
          : `🏜️ PHÁ LỜI NGUYỀN! Đập <span class="challenge-hat-pill ${spec.target.cls}">${spec.target.dot} ${spec.target.name}</span>`;
      els.challengeBanner.classList.remove('hidden');
      if (duel.curseTimerAnim) duel.curseTimerAnim.cancel();
      duel.curseTimerAnim = els.challengeTimerFill.animate(
        [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
        { duration: durationMs, easing: 'linear', fill: 'forwards' }
      );
    }

    window.SoundFX.playEventWarn();
    hideModeEventBadge();

    duel.stateTimeoutId = setTimeout(() => {
      if (bossDuel !== duel || !isPlaying || duel.hp <= 0 || !duel.curseActive) return;
      clearBossSandCurse(duel);
      showModeEventBadge('🏜️ Bão cát tan — Tiếp tục tấn công Pharaoh!', '', 1500);
      scheduleNextBossAction(duel, Math.round(duel.chargeIntervalMs * 0.7));
    }, durationMs);
  }

  function handleBossCurseSealWhack(bushState, clientX, clientY, hammerId) {
    const duel = bossDuel;
    if (!duel || !duel.curseActive) {
      hideBush(bushState);
      return;
    }
    const isCorrect = bushState.bossCurseRole === 'correct';
    if (isCorrect) {
      clearTimeout(duel.stateTimeoutId);
      clearBossSandCurse(duel);

      const extraDmg = hasBossBlessing('breaker_wrath') ? 2 : 0;
      const extraGold = hasBossBlessing('breaker_wrath') ? 6 : 0;
      const curseDmg = 3 + extraDmg;
      const rewardGold = 10 + extraGold;
      if (bossRush) bossRush.mechanicsBroken += 1;

      currentProfile.gold += rewardGold;
      roundStats.goldDelta += rewardGold;
      roundStats.puzzlesSolved += 1;
      roundStats.combo += 2;
      if (roundStats.combo > roundStats.bestCombo) roundStats.bestCombo = roundStats.combo;
      startComboCountdown();
      updateComboBadge();

      window.SoundFX.playPuzzleSuccess();
      window.FXEngine.spawnHammerEffect(hammerId, clientX, clientY, 1.35, getHammerVariant(hammerId), getUnlockedVisualKeys(hammerId));

      if (duel.bush) {
        const bPt = getBushCenter(duel.bush);
        window.FXEngine.spawnSkillLinkBeam(clientX, clientY, bPt.x, bPt.y, '#f59e0b', 'lightning');
        duel.hp = Math.max(0, duel.hp - curseDmg);
        duel.bush.hp = duel.hp;
        if (duel.hp <= 0) {
          window.FXEngine.spawnFloatingText(clientX, clientY - 28, `💥 PHÁ ẤN! +${rewardGold} 🪙`, `-${curseDmg} HP kết liễu Pharaoh!`, '#fef08a', true);
          handleBossDefeated(duel.bush, bPt.x, bPt.y, hammerId, { triggered: false, candidate: null, visualKey: null });
          return;
        }
        updateBossHpUI(duel.bush);
        duel.phaseState = 'stunned';
        duel.phaseTag = '💥 PHÁ ẤN! CHOÁNG!';
        setBossVisualState(duel.bush, 'stunned', '💥 PHÁ ẤN! CHOÁNG!');
        const stunMs = 1500 + (hasBossBlessing('frost_shock') ? 800 : 0);
        duel.stateTimeoutId = setTimeout(() => {
          if (bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
          duel.phaseState = 'normal';
          duel.phaseTag = '';
          if (duel.bush) setBossVisualState(duel.bush, 'normal');
          scheduleNextBossAction(duel, duel.chargeIntervalMs);
        }, stunMs);
      }

      window.FXEngine.spawnFloatingText(clientX, clientY - 28, `💥 PHÁ LỜI NGUYỀN! +${rewardGold} 🪙`, `-${curseDmg} HP lên Pharaoh!`, '#fef08a', true);
      showModeEventBadge(`💥 PHÁ LỜI NGUYỀN! Pharaoh nhận -${curseDmg} HP & bị choáng!`, 'event-fever', 2100);
      updateGameHUD();
      bumpGoldHUD();
    } else {
      // Wrong Rune Seal
      if (activeCharms.shieldLeft > 0) {
        activeCharms.shieldLeft -= 1;
        renderActiveCharmsHUD();
        window.SoundFX.playShieldBlock();
        window.FXEngine.spawnSkillBurst(clientX, clientY, '#38bdf8', 'freeze');
        window.FXEngine.spawnFloatingText(clientX, clientY - 26, '🛡️ ĐỠ ẤN SAI!', 'Bùa Hộ Mệnh bảo vệ!', '#7dd3fc');
        hideBush(bushState);
        return;
      }
      bushState.bossCurseRole = null;
      hideBush(bushState);
      timeLeftSec = Math.max(1, timeLeftSec - 2);
      roundStats.wrongHit += 1;
      roundStats.combo = 0;
      stopComboCountdown();
      updateComboBadge();
      window.SoundFX.playPuzzleFail();
      window.FXEngine.spawnWrongHitEffect(clientX, clientY);
      window.FXEngine.spawnFloatingText(clientX, clientY - 26, '❌ ẤN SAI! -2s', 'Nhìn kỹ Cổ Ngữ đúng!', '#f87171', true);
      updateGameHUD();
    }
  }

  // Stage 4: Vua Bạch Tuộc Kraken — Tidal Reef Shuffle + Shield
  function activateBossKrakenSurge(duel) {
    if (!duel || bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
    duel.surgeTriggersLeft = Math.max(0, duel.surgeTriggersLeft - 1);
    duel.nextSurgePct = 0.34;
    triggerOceanWaveShuffle();
    showModeEventBadge('🌊 KRAKEN CUỘN SÓNG XÁO TRỘN 10 RẠN SAN HÔ!', 'event-map', 2200);
  }

  // Stage 5: Đại Đế UFO Vũ Trụ — Phase 2 Blood Eclipse Frenzy
  function activateBossBloodEclipse(duel) {
    if (!duel || bossDuel !== duel || duel.phase2Triggered || !isPlaying || duel.hp <= 0) return;
    duel.phase2Triggered = true;
    duel.signatureMapEvent = true;
    duel.chargeIntervalMs = Math.max(2100, Math.round(duel.chargeIntervalMs * 0.8));

    activeMapEvent = 'lunar_eclipse';
    if (els.meadowBoard) {
      els.meadowBoard.dataset.mapEvent = 'lunar_eclipse';
      els.meadowBoard.classList.add('boss-phase2-frenzy');
    }
    if (els.envEventLayer) {
      els.envEventLayer.className = 'env-event-layer active event-lunar_eclipse';
      els.envEventLayer.style.setProperty('--spot-x', '50%');
      els.envEventLayer.style.setProperty('--spot-y', '52%');
      els.envEventLayer.innerHTML = `<div class="eclipse-veil"></div>`;
    }
    if (duel.bush) {
      const pt = getBushCenter(duel.bush);
      updateEclipseSpotlight(pt.x, pt.y);
    }

    window.SoundFX.playFeverStart();
    showModeEventBadge('🩸 PHA 2: NHẬT THỰC TRĂNG MÁU! Soi sáng & phá Tia Laser (-3s)!', 'event-boss', 3000);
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
    const diff = getDifficulty(selectedDifficultyId);
    els.gameTotalGold.textContent = currentProfile.gold;
    const sign = roundStats.goldDelta >= 0 ? '+' : '';
    els.gameRoundGold.textContent = `Màn này: ${sign}${roundStats.goldDelta}`;
    els.gameRoundGold.classList.toggle('negative', roundStats.goldDelta < 0);

    if (mode.id === 'survival') {
      const speedMult = getSurvivalSpeedMultiplier();
      els.gameModeChip.textContent = `${mode.icon} ${diff.icon} ${diff.name} • x${speedMult.toFixed(1)}`;
      els.gameTimer.textContent = formatTime(elapsedSec);
      const maxLives = roundMaxLives || mode.maxLives || 3;
      const alive = Math.max(0, survivalLives);
      els.gameLivesPill.innerHTML = `<span class="lives-hearts">${'❤️'.repeat(alive)}${'🖤'.repeat(maxLives - alive)}</span><span class="lives-compact">❤️ ${alive}</span>`;
    } else if (mode.id === 'boss_rush' && bossRush) {
      els.gameModeChip.textContent = `⚔️ Liên Đấu ${Math.min(bossRush.stageIdx + 1, bossRush.totalStages)}/${bossRush.totalStages} · ${diff.icon}`;
      els.gameTimer.textContent = formatTime(Math.max(0, timeLeftSec));
      const maxL = bossRush.maxLives || 4;
      const aliveL = Math.max(0, bossRush.lives || 0);
      els.gameLivesPill.innerHTML = `<span class="lives-hearts">${'❤️'.repeat(aliveL)}${'🖤'.repeat(Math.max(0, maxL - aliveL))}</span><span class="lives-compact">❤️ ${aliveL}</span>`;
    } else if (mode.id === 'blitz' && blitzRushActive) {
      els.gameModeChip.textContent = `⚡ SIÊU XUNG x2 🪙`;
      els.gameTimer.textContent = formatTime(Math.max(0, timeLeftSec));
    } else {
      els.gameModeChip.textContent = `${mode.icon} ${mode.name} · ${diff.icon} ${diff.name}`;
      els.gameTimer.textContent = formatTime(Math.max(0, timeLeftSec));
    }
  }

  function getComboTimeoutMs() {
    let baseMs = selectedModeId === 'blitz' ? 2800 : 3500;
    const envEff = getActiveEnvEffect();
    if (envEff.spawnDelayMult && envEff.spawnDelayMult > 1) {
      baseMs += 700;
    }
    return baseMs;
  }

  function syncComboRingGeometry() {
    if (!els.comboBadge || !els.comboRingSvg || !els.comboRingTrack || !els.comboRingBar) return;
    const w = els.comboBadge.offsetWidth;
    const h = els.comboBadge.offsetHeight;
    if (!w || !h) return;
    const pad = 2;
    const rw = Math.max(4, w - pad * 2);
    const rh = Math.max(4, h - pad * 2);
    const rad = rh / 2;

    els.comboRingSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    [els.comboRingTrack, els.comboRingBar].forEach((rect) => {
      rect.setAttribute('x', String(pad));
      rect.setAttribute('y', String(pad));
      rect.setAttribute('width', String(rw));
      rect.setAttribute('height', String(rh));
      rect.setAttribute('rx', String(rad));
      rect.setAttribute('ry', String(rad));
    });
  }

  function updateComboRingVisual() {
    if (!els.comboRingBar || !els.comboBadge) return;
    const ratio = comboDurationMs > 0 ? Math.max(0, Math.min(1, comboRemainingMs / comboDurationMs)) : 0;
    const nextOffset = (1 - ratio) * 100;
    if (nextOffset === 0 || nextOffset >= 99.5 || Math.abs(nextOffset - lastComboDashOffset) >= 0.6) {
      lastComboDashOffset = nextOffset;
      els.comboRingBar.style.strokeDashoffset = nextOffset.toFixed(1);
    }
    els.comboBadge.classList.toggle('combo-urgent', roundStats.combo >= 2 && comboRemainingMs > 0 && comboRemainingMs <= 1000);
  }

  function stopComboCountdown() {
    if (comboRafId) {
      cancelAnimationFrame(comboRafId);
      comboRafId = null;
    }
    comboRemainingMs = 0;
    lastComboDashOffset = -1;
    if (els.comboBadge) {
      els.comboBadge.classList.remove('combo-urgent');
    }
    if (els.comboRingBar) {
      els.comboRingBar.style.strokeDashoffset = '0';
    }
  }

  function startComboCountdown() {
    comboDurationMs = getComboTimeoutMs();
    comboRemainingMs = comboDurationMs;
    comboLastTickTs = performance.now();
    updateComboRingVisual();
    if (!comboRafId) {
      comboRafId = requestAnimationFrame(tickComboCountdown);
    }
  }

  function tickComboCountdown(now) {
    if (!isPlaying || roundStats.combo <= 0) {
      comboRafId = null;
      return;
    }
    const dt = Math.min(100, Math.max(0, now - comboLastTickTs));
    comboLastTickTs = now;

    // Hold countdown steady while hammer is stunned (protects Spring Combo Shield during Hedgehog stun)
    if (Date.now() >= stunnedUntil) {
      comboRemainingMs = Math.max(0, comboRemainingMs - dt);
    }

    if (comboRemainingMs <= 0) {
      roundStats.combo = 0;
      comboRafId = null;
      updateComboBadge();
      return;
    }

    if (roundStats.combo >= 2) {
      updateComboRingVisual();
    }
    comboRafId = requestAnimationFrame(tickComboCountdown);
  }

  function updateComboBadge() {
    const combo = roundStats.combo;
    els.comboBadge.classList.remove('tier-0', 'tier-1', 'tier-2', 'tier-3', 'tier-4', 'combo-pop');
    if (combo < 2) {
      els.comboBadge.classList.add('hidden');
      els.comboBadge.classList.remove('combo-urgent');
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
    syncComboRingGeometry();
    updateComboRingVisual();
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
      const rushPaused = Boolean(
        (bossRush && (bossRush.transitioning || bossRush.drafting || bossRush.victory)) ||
          (bossDuel && (bossDuel.curseActive || bossDuel.phaseState === 'mirage' || bossDuel.phaseState === 'sealed'))
      );
      if (!activeChallenge && reversalState !== 'warning' && !rushPaused) {
        const activeCount = bushStates.filter((b) => b.active).length;

        if (activeCount < phase.maxSimultaneous) {
          spawnOneCritter();
          const burstThreshold = selectedModeId === 'survival' && elapsedSec >= 35 ? 2 : 1;
          const burstChance = selectedModeId === 'survival' && elapsedSec >= 35 ? 0.45 : selectedModeId === 'boss_rush' ? 0.16 : 0.32;
          const burstDelay = selectedModeId === 'survival' ? Math.max(95, Math.round(210 / (phase.speedMult || 1))) : 230;
          if (activeCount <= burstThreshold && Math.random() < burstChance) {
            setTimeout(() => {
              const stillPaused = Boolean(
                (bossRush && (bossRush.transitioning || bossRush.drafting || bossRush.victory)) ||
                  (bossDuel && (bossDuel.curseActive || bossDuel.phaseState === 'mirage' || bossDuel.phaseState === 'sealed'))
              );
              if (isPlaying && !activeChallenge && reversalState !== 'warning' && !stillPaused) spawnOneCritter();
            }, burstDelay);
          }
        }
      }
      scheduleNextSpawn();
    }, delay);
  }

  function pickRandomCritterType() {
    const phase = getCurrentPhase();
    const entries = Object.entries(phase.weights).filter(([, w]) => w > 0);
    const totalWeight = entries.reduce((sum, [, w]) => sum + w, 0);
    let r = Math.random() * totalWeight;
    let chosen = entries[0] ? entries[0][0] : 'mole';
    for (const [id, weight] of entries) {
      r -= weight;
      if (r <= 0) {
        chosen = id;
        break;
      }
    }
    return chosen;
  }

  function spawnOneCritter(forcedType = null) {
    if (
      !forcedType &&
      (activeChallenge ||
        reversalState === 'warning' ||
        (bossRush && (bossRush.transitioning || bossRush.drafting || bossRush.victory)) ||
        (bossDuel && (bossDuel.curseActive || bossDuel.phaseState === 'mirage' || bossDuel.phaseState === 'sealed')))
    )
      return;
    const nowLava = Date.now();
    const freeBushes = bushStates.filter((b) => !b.active && b.lavaHazardUntil <= nowLava);
    if (freeBushes.length === 0) return;

    const bush = freeBushes[Math.floor(Math.random() * freeBushes.length)];
    const phase = getCurrentPhase();
    const type = forcedType || pickRandomCritterType();
    const isEffectiveTarget = isCurrentTargetCritter(type);
    const themePack = getActiveCritterPack();

    // Mode-aware stay durations (Blitz/Survival tighten stay duration!)
    const minStay = phase.stayMinMs || STAY_DURATION_MIN_MS;
    const maxStay = phase.stayMaxMs || STAY_DURATION_MAX_MS;
    const specialStay = phase.specialStayMs || SPECIAL_MOLE_STAY_MS;
    const isFrozenMole = activeMapEvent === 'frost_snap' && type === 'mole' && isEffectiveTarget;
    const stayDuration =
      type === 'special_mole'
        ? specialStay
        : (minStay + Math.random() * (maxStay - minStay)) + (isFrozenMole ? 450 : 0);

    clearBushTimers(bush);
    bush.active = true;
    bush.whacked = false;
    bush.critterType = type;
    bush.hp = isFrozenMole ? 2 : 1;
    bush.maxHp = isFrozenMole ? 2 : 1;
    bush.frozenArmor = isFrozenMole ? 1 : 0;
    bush.wasFrozenMole = isFrozenMole;
    bush.puzzleRole = null;
    bush.puzzleLabel = null;
    bush.expiresAt = Date.now() + stayDuration;
    if (bush.bossHpBarEl) bush.bossHpBarEl.classList.add('hidden');
    if (bush.bossStateTagEl) {
      bush.bossStateTagEl.classList.add('hidden');
      bush.bossStateTagEl.textContent = '';
      bush.bossStateTagEl.classList.remove('tag-charge', 'tag-shield', 'tag-stun');
    }
    bush.slotEl.classList.remove(
      'boss-slot',
      'boss-hit-bounce',
      'boss-charging',
      'boss-shielded',
      'boss-stunned',
      'boss-ice-armor',
      'boss-mirage-real',
      'bush-boss-mirage',
      'boss-cursed',
      'bush-frozen',
      'bush-transmuted',
      'bush-puzzle',
      'bush-ice-armor',
      'bush-reversal-target',
      'bush-reversal-forbidden'
    );

    const spriteExtra = {};
    if (themePack) spriteExtra.themePack = themePack;
    if (isFrozenMole) spriteExtra.frozenArmor = 1;
    bush.critterEl.innerHTML = window.GameSprites.getCritterSVG(
      type,
      false,
      Object.keys(spriteExtra).length > 0 ? spriteExtra : null
    );
    bush.critterEl.classList.add('idle-bob');
    bush.slotEl.classList.remove('whacked');
    bush.slotEl.classList.add('active', 'rustle');
    if (isFrozenMole) bush.slotEl.classList.add('bush-ice-armor');
    if (reversalState === 'active') {
      if (type === reversalTargetType) bush.slotEl.classList.add('bush-reversal-target');
      else if (type === 'mole') bush.slotEl.classList.add('bush-reversal-forbidden');
    }
    setTimeout(() => bush.slotEl.classList.remove('rustle'), 260);

    if (bush.timerAnim) bush.timerAnim.cancel();
    bush.timerFillEl.style.background = isFrozenMole
      ? '#38bdf8'
      : type === 'special_mole'
      ? '#f59e0b'
      : isEffectiveTarget
      ? '#4ade80'
      : reversalState === 'active' && type === 'mole'
      ? '#ef4444'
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
    bush.slotEl.classList.remove(
      'active',
      'whacked',
      'boss-slot',
      'boss-hit-bounce',
      'boss-charging',
      'boss-shielded',
      'boss-stunned',
      'boss-ice-armor',
      'boss-mirage-real',
      'bush-boss-mirage',
      'boss-cursed',
      'bush-frozen',
      'bush-transmuted',
      'bush-puzzle',
      'bush-ice-armor',
      'bush-reversal-target',
      'bush-reversal-forbidden'
    );
    bush.critterEl.classList.remove('idle-bob');
    if (bush.bossHpBarEl) bush.bossHpBarEl.classList.add('hidden');
    if (bush.bossStateTagEl) {
      bush.bossStateTagEl.classList.add('hidden');
      bush.bossStateTagEl.textContent = '';
      bush.bossStateTagEl.classList.remove(
        'tag-charge', 'tag-shield', 'tag-stun', 'tag-ice', 'tag-mirage', 'tag-real', 'tag-curse',
        'tag-healer', 'tag-bomb', 'tag-seal', 'tag-seal-next', 'tag-parry', 'tag-lava'
      );
    }
    clearParryRing(bush);
    if (bush.arenaRole) clearArenaEntityBush(bush);
    if (bush.timerAnim) bush.timerAnim.cancel();
    bush.expiresAt = 0;

    bush.clearTimeout = setTimeout(() => {
      bush.active = false;
      bush.whacked = false;
      bush.critterType = null;
      bush.hp = 1;
      bush.maxHp = 1;
      bush.frozenArmor = 0;
      bush.wasFrozenMole = false;
      bush.puzzleRole = null;
      bush.puzzleLabel = null;
      bush.isBossMirage = false;
      bush.bossCurseRole = null;
      bush.critterEl.innerHTML = '';
    }, Math.max(100, currentPopDurationMs));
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
      clearArenaEntityBush(b);
      clearParryRing(b);
      b.active = false;
      b.whacked = false;
      b.critterType = null;
      b.hp = 1;
      b.maxHp = 1;
      b.frozenArmor = 0;
      b.wasFrozenMole = false;
      b.puzzleRole = null;
      b.puzzleLabel = null;
      b.isBossMirage = false;
      b.bossCurseRole = null;
      b.expiresAt = 0;
      b.slotEl.classList.remove(
        'active',
        'whacked',
        'rustle',
        'boss-slot',
        'boss-hit-bounce',
        'boss-charging',
        'boss-shielded',
        'boss-stunned',
        'boss-ice-armor',
        'boss-mirage-real',
        'bush-boss-mirage',
        'boss-cursed',
        'bush-frozen',
        'bush-transmuted',
        'bush-puzzle',
        'bush-ice-armor',
        'bush-reversal-target',
        'bush-reversal-forbidden'
      );
      if (b.bossHpBarEl) b.bossHpBarEl.classList.add('hidden');
      if (b.bossStateTagEl) {
        b.bossStateTagEl.classList.add('hidden');
        b.bossStateTagEl.textContent = '';
        b.bossStateTagEl.classList.remove('tag-charge', 'tag-shield', 'tag-stun', 'tag-ice', 'tag-mirage', 'tag-real', 'tag-curse');
      }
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

  function spawnBirdSplat(durationMult = 1) {
    // Center of meadow playfield, 2x larger than before (default 2s, halved in Winter/Ocean)
    const offsetX = (Math.random() - 0.5) * 6;
    const offsetY = (Math.random() - 0.5) * 6;
    const dur = Math.max(450, Math.round((SPARROW_SPLAT_DURATION_MS || 2000) * durationMult));

    const splatEl = document.createElement('div');
    splatEl.className = 'bird-splat';
    splatEl.style.left = `${(50 + offsetX).toFixed(1)}%`;
    splatEl.style.top = `${(50 + offsetY).toFixed(1)}%`;
    splatEl.style.animationDuration = `${dur}ms`;
    splatEl.style.setProperty('--splat-rot', `${Math.round((Math.random() - 0.5) * 26)}deg`);
    splatEl.innerHTML = window.GameSprites.getBirdSplatSVG();
    els.splatLayer.appendChild(splatEl);

    setTimeout(() => {
      splatEl.remove();
    }, dur + 60);
  }

  function spawnBearClaw(durationMult = 1) {
    // Center of meadow playfield: dramatic 3-claw bear slash mark (default 1s, halved in Ocean)
    const dur = Math.max(380, Math.round((BEAR_CLAW_DURATION_MS || 1000) * durationMult));
    const clawEl = document.createElement('div');
    clawEl.className = 'bear-claw';
    clawEl.style.left = '50%';
    clawEl.style.top = '50%';
    clawEl.style.animationDuration = `${dur}ms`;
    clawEl.style.setProperty('--claw-rot', `${Math.round((Math.random() - 0.5) * 16)}deg`);
    clawEl.innerHTML = window.GameSprites.getBearClawSVG();
    els.splatLayer.appendChild(clawEl);

    setTimeout(() => {
      clawEl.remove();
    }, dur + 60);
  }

  function clearSplats() {
    if (els.splatLayer) {
      els.splatLayer.innerHTML = '';
    }
  }

  // ==================== HAMMER COMBAT SKILLS ====================
  function getBushCenter(bush) {
    const rect = bush.slotEl.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height * 0.46,
    };
  }

  function extendActiveMolesStay(extraMs, isFreeze = false, excludeBush = null) {
    let affected = 0;
    const now = Date.now();
    bushStates.forEach((b) => {
      if (!b.active || b.whacked || b === excludeBush || b.puzzleRole) return;
      const cfg = CRITTERS[b.critterType];
      if (!cfg || !isCurrentTargetCritter(b.critterType) || cfg.isBoss) return;

      const remaining = Math.max(250, (b.expiresAt || now + 500) - now) + extraMs;
      if (b.hideTimeout) clearTimeout(b.hideTimeout);
      if (b.timerAnim) b.timerAnim.cancel();

      b.expiresAt = now + remaining;
      b.timerFillEl.style.background = isFreeze
        ? '#38bdf8'
        : b.critterType === 'special_mole'
        ? '#f59e0b'
        : '#4ade80';
      b.timerAnim = b.timerFillEl.animate(
        [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
        { duration: remaining, easing: 'linear', fill: 'forwards' }
      );
      b.hideTimeout = setTimeout(() => hideBush(b), remaining);

      if (isFreeze) {
        b.slotEl.classList.add('bush-frozen');
        const pos = getBushCenter(b);
        window.FXEngine.spawnSkillBurst(pos.x, pos.y, '#38bdf8', 'freeze');
      }
      affected += 1;
    });
    return affected;
  }

  function chainWhackMoleBush(targetBush, sourceX, sourceY, extraGold = 0, beamColor = '#facc15', beamStyle = 'lightning') {
    if (!targetBush || !targetBush.active || targetBush.whacked || targetBush.puzzleRole) return 0;
    const critter = CRITTERS[targetBush.critterType];
    if (!critter || !isCurrentTargetCritter(targetBush.critterType) || critter.isBoss) return 0;

    const envEff = getActiveEnvEffect();
    const themePack = getActiveCritterPack();
    targetBush.whacked = true;
    clearBushTimers(targetBush);
    targetBush.expiresAt = 0;
    targetBush.critterEl.classList.remove('idle-bob');
    targetBush.critterEl.innerHTML = window.GameSprites.getCritterSVG(
      critter.id,
      true,
      themePack ? { themePack } : null
    );
    targetBush.slotEl.classList.remove('bush-frozen', 'bush-transmuted');
    targetBush.slotEl.classList.add('whacked', 'rustle');
    setTimeout(() => targetBush.slotEl.classList.remove('rustle'), 240);

    roundStats.combo += 1;
    if (roundStats.combo > roundStats.bestCombo) {
      roundStats.bestCombo = roundStats.combo;
    }
    const comboTier = getComboTier(roundStats.combo);
    const comboBonus = comboTier ? comboTier.bonusGold + (envEff.comboBonusDelta || 0) : 0;
    const rawCritterGold = reversalState === 'active' && critter.id === reversalTargetType ? 3 : critter.goldDelta;
    const baseGold = Math.round(Math.max(1, rawCritterGold) * (envEff.baseGoldMult || 1));
    const rawGain = baseGold + comboBonus + extraGold;
    const totalGain = envEff.totalGoldMult ? Math.ceil(rawGain * envEff.totalGoldMult) : rawGain;

    currentProfile.gold = Math.max(0, currentProfile.gold + totalGain);
    roundStats.goldDelta += totalGain;
    roundStats.comboBonusGold += comboBonus;
    if (critter.id === 'special_mole') {
      roundStats.specialHit += 1;
    } else {
      roundStats.molesHit += 1;
    }

    const pos = getBushCenter(targetBush);
    window.FXEngine.spawnSkillLinkBeam(sourceX, sourceY, pos.x, pos.y, beamColor, beamStyle);
    window.FXEngine.spawnFloatingText(pos.x, pos.y - 22, `+${totalGain} 🪙`, null, '#fef08a', true);

    startComboCountdown();
    updateComboBadge();
    targetBush.hideTimeout = setTimeout(() => hideBush(targetBush), 320);
    return totalGain;
  }

  function transmuteOneNormalMoleToGolden(sourceX, sourceY, beamColor = '#fde047', excludeBush = null) {
    const candidates = bushStates.filter(
      (b) => b.active && !b.whacked && b !== excludeBush && b.critterType === 'mole' && !b.puzzleRole && !b.frozenArmor
    );
    if (candidates.length === 0) return false;

    const target = candidates[Math.floor(Math.random() * candidates.length)];
    const now = Date.now();
    const remaining = Math.max(1900, (target.expiresAt || now + 1000) - now);
    if (target.hideTimeout) clearTimeout(target.hideTimeout);
    if (target.timerAnim) target.timerAnim.cancel();

    const themePack = getActiveCritterPack();
    target.critterType = 'special_mole';
    target.expiresAt = now + remaining;
    target.critterEl.innerHTML = window.GameSprites.getCritterSVG(
      'special_mole',
      false,
      themePack ? { themePack } : null
    );
    target.slotEl.classList.add('bush-transmuted', 'rustle');
    setTimeout(() => target.slotEl.classList.remove('rustle'), 280);

    target.timerFillEl.style.background = '#f59e0b';
    target.timerAnim = target.timerFillEl.animate(
      [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
      { duration: remaining, easing: 'linear', fill: 'forwards' }
    );
    target.hideTimeout = setTimeout(() => hideBush(target), remaining);

    const pos = getBushCenter(target);
    window.FXEngine.spawnSkillLinkBeam(sourceX, sourceY, pos.x, pos.y, beamColor, 'transmute');
    window.FXEngine.spawnFloatingText(pos.x, pos.y - 22, '✨ Vàng', null, '#fde047', true);
    return true;
  }

  function banishDecoyBushes(maxCount, sourceX, sourceY, beamColor = '#c084fc') {
    const decoys = bushStates.filter(
      (b) => b.active && !b.whacked && !b.puzzleRole && !b.bossCurseRole && !b.isBossMirage && b.critterType && !isCurrentTargetCritter(b.critterType)
    );
    if (decoys.length === 0) return 0;

    for (let i = decoys.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [decoys[i], decoys[j]] = [decoys[j], decoys[i]];
    }
    const targets = decoys.slice(0, maxCount);
    targets.forEach((b) => {
      b.whacked = true;
      clearBushTimers(b);
      const pos = getBushCenter(b);
      window.FXEngine.spawnSkillLinkBeam(sourceX, sourceY, pos.x, pos.y, beamColor, 'banish');
      hideBush(b);
    });
    return targets.length;
  }

  function addSkillTimeBonus(sec, excludeBush = null) {
    if (selectedModeId === 'survival') {
      extendActiveMolesStay(1500, false, excludeBush);
      return '+1.5s chuột';
    }
    if (skillBonusTimeAdded >= 6) return '';
    const add = Math.min(sec, 6 - skillBonusTimeAdded);
    skillBonusTimeAdded += add;
    timeLeftSec += add;
    return `+${add}s ⏱️`;
  }

  function rollHammerSkillContext(hammerId) {
    const unlocked = getUnlockedHammerSkills(hammerId);
    const procSkills = unlocked.filter((s) => s.chance > 0);
    if (procSkills.length === 0) {
      return { candidate: null, visualKey: null, triggered: false, unlocked };
    }
    const candidate = procSkills[Math.floor(Math.random() * procSkills.length)];
    const visualKey = candidate.visualKey || null;
    const effectiveChance =
      procSkills.length > 1 && !visualKey ? Math.min(0.42, candidate.chance + 0.06) : candidate.chance;
    const triggered = skillMissStreak >= 4 || Math.random() < effectiveChance;
    if (triggered) {
      skillMissStreak = 0;
    } else {
      skillMissStreak += 1;
    }
    return { candidate, visualKey, triggered, unlocked };
  }

  function executeHammerSkillEffect({ skillCtx, hammerId, clientX, clientY, hitBush, hitGain }) {
    let bonusGold = 0;
    let callout = '';

    if (skillCtx.triggered && skillCtx.candidate) {
      const sk = skillCtx.candidate;
      const unlockedIds = new Set(skillCtx.unlocked.map((s) => s.id));
      const otherMoles = bushStates.filter(
        (b) =>
          b.active &&
          !b.whacked &&
          b !== hitBush &&
          !b.puzzleRole &&
          !b.bossCurseRole &&
          !b.isBossMirage &&
          b.critterType &&
          isCurrentTargetCritter(b.critterType) &&
          !CRITTERS[b.critterType]?.isBoss
      );

      switch (sk.id) {
        case 'bubble_cleanse': {
          const hadSplat = els.splatLayer && els.splatLayer.children.length > 0;
          if (hadSplat) clearSplats();
          extendActiveMolesStay(500, false, hitBush);
          callout = hadSplat ? '🫧 Thanh Tẩy' : '🫧 +0.5s';
          break;
        }
        case 'frost_freeze': {
          const frozenCount = extendActiveMolesStay(1200, true, hitBush);
          callout = frozenCount > 0 ? '❄️ +1.2s' : '❄️ Băng Giá';
          break;
        }
        case 'diamond_crit': {
          bonusGold += 2;
          callout = '💎 +2 🪙';
          break;
        }
        case 'thunder_chain': {
          const bonusChain = unlockedIds.has('thunder_charge') ? 1 : 0;
          const tStyle = getHammerVariant('thunder');
          const boltCol = tStyle === 'violet' ? '#e879f9' : tStyle === 'crimson' ? '#ff4d6d' : '#facc15';
          if (otherMoles.length > 0) {
            const target = otherMoles[Math.floor(Math.random() * otherMoles.length)];
            chainWhackMoleBush(target, clientX, clientY, bonusChain, boltCol, 'lightning');
            callout = '⚡ Sét Lan';
          } else {
            bonusGold += 1 + bonusChain;
            callout = `⚡ +${1 + bonusChain} 🪙`;
          }
          break;
        }
        case 'thunder_charge': {
          comboRemainingMs = Math.min(comboDurationMs + 1000, comboRemainingMs + 1000);
          updateComboRingVisual();
          const tStyle = getHammerVariant('thunder');
          const boltCol = tStyle === 'violet' ? '#e879f9' : tStyle === 'crimson' ? '#ff4d6d' : '#38bdf8';
          if (otherMoles.length > 0) {
            const target = otherMoles[Math.floor(Math.random() * otherMoles.length)];
            chainWhackMoleBush(target, clientX, clientY, 1, boltCol, 'lightning');
            callout = '🌩️ +1s Combo';
          } else {
            bonusGold += 1;
            callout = '🌩️ +1s · +1 🪙';
          }
          break;
        }
        case 'rainbow_transmute': {
          const rStyle = getHammerVariant('rainbow');
          const isAurora = rStyle === 'aurora';
          const isSunset = rStyle === 'sunset';
          const rCol = isAurora ? '#2dd4bf' : isSunset ? '#fb923c' : '#fde047';
          const ok = transmuteOneNormalMoleToGolden(clientX, clientY, rCol, hitBush);
          if (ok) {
            callout = isAurora ? '🌌 Hóa Vàng' : isSunset ? '🌅 Hóa Vàng' : '🌈 Hóa Vàng';
          } else {
            bonusGold += 2;
            callout = isAurora ? '🌌 +2 🪙' : isSunset ? '🌅 +2 🪙' : '🌈 +2 🪙';
          }
          break;
        }
        case 'rainbow_banish': {
          const rStyle = getHammerVariant('rainbow');
          const isAurora = rStyle === 'aurora';
          const isSunset = rStyle === 'sunset';
          const rCol = isAurora ? '#2dd4bf' : isSunset ? '#f43f5e' : '#c084fc';
          const banished = banishDecoyBushes(1, clientX, clientY, rCol);
          bonusGold += 2;
          callout = banished > 0 ? '✨ Xua +2 🪙' : '✨ +2 🪙';
          break;
        }
        case 'phoenix_meteors': {
          const targets = otherMoles.slice(0, 2);
          const pStyle = getHammerVariant('phoenix');
          const meteorBeamColor = pStyle === 'azure' ? '#38bdf8' : pStyle === 'jade' ? '#34d399' : '#f97316';
          if (targets.length > 0) {
            targets.forEach((t, idx) => {
              const pos = getBushCenter(t);
              setTimeout(() => {
                window.FXEngine.spawnPhoenixSpreadMeteor(pos.x, pos.y, 0.92, pStyle);
              }, idx * 70);
              chainWhackMoleBush(t, clientX, clientY, 0, meteorBeamColor, 'meteor');
            });
            callout = `☄️ Lan x${targets.length}`;
          } else {
            bonusGold += 2;
            callout = '☄️ +2 🪙';
          }
          break;
        }
        case 'phoenix_rebirth': {
          clearSplats();
          clearHammerStun();
          bonusGold += 3;
          if (roundStats.combo > 0) {
            startComboCountdown();
          }
          let timeNote = '';
          if (selectedModeId === 'survival') {
            extendActiveMolesStay(2000, false, hitBush);
            timeNote = '+2s';
          } else {
            extendActiveMolesStay(1200, false, hitBush);
            timeNote = addSkillTimeBonus(1, hitBush);
          }
          callout = timeNote ? `🔥 +3 🪙 · ${timeNote}` : '🔥 +3 🪙';
          break;
        }
        case 'cosmic_galaxy': {
          extendActiveMolesStay(1800, false, hitBush);
          const transmuted = transmuteOneNormalMoleToGolden(clientX, clientY, '#fde047', hitBush);
          bonusGold += 3;
          callout = transmuted ? '🪐 +3 🪙 · Vàng' : '🪐 +3 🪙 · +1.8s';
          break;
        }
        case 'cosmic_blackhole': {
          const isSolar = getHammerVariant('cosmic') === 'solar';
          if (otherMoles.length > 0) {
            otherMoles.forEach((t) => chainWhackMoleBush(t, clientX, clientY, 0, '#fbbf24', 'blackhole'));
            callout = `${isSolar ? '☀️' : '🕳️'} Hút x${otherMoles.length}`;
          } else {
            bonusGold += 3;
            callout = `${isSolar ? '☀️' : '🕳️'} +3 🪙`;
          }
          break;
        }
        case 'cosmic_supernova': {
          bonusGold += Math.max(2, hitGain);
          banishDecoyBushes(99, clientX, clientY, '#fde047');
          const timeNote = addSkillTimeBonus(1, hitBush);
          callout = timeNote ? `💥 x2 · ${timeNote}` : '💥 x2 🪙';
          break;
        }
        case 'magma_fissure': {
          const mStyle = getHammerVariant('magma');
          const mCol = mStyle === 'abyss' ? '#22d3ee' : mStyle === 'amethyst' ? '#e879f9' : '#f97316';
          const targets = otherMoles.slice(0, 2);
          bonusGold += 3;
          if (targets.length > 0) {
            targets.forEach((t) => chainWhackMoleBush(t, clientX, clientY, 0, mCol, 'meteor'));
            callout = `🌋 +3 🪙 · Lan x${targets.length}`;
          } else {
            callout = '🌋 +3 🪙';
          }
          break;
        }
        case 'magma_cataclysm': {
          const mStyle = getHammerVariant('magma');
          const mCol = mStyle === 'abyss' ? '#22d3ee' : mStyle === 'amethyst' ? '#e879f9' : '#ef4444';
          clearSplats();
          clearHammerStun();
          const targets = otherMoles.slice(0, 3);
          if (targets.length > 0) {
            targets.forEach((t) => chainWhackMoleBush(t, clientX, clientY, 1, mCol, 'meteor'));
            callout = `☄️ Lan x${targets.length}`;
          } else {
            bonusGold += 3;
            callout = '☄️ +3 🪙';
          }
          break;
        }
        case 'magma_breath': {
          const mStyle = getHammerVariant('magma');
          const mCol = mStyle === 'abyss' ? '#38bdf8' : mStyle === 'amethyst' ? '#d946ef' : '#fb923c';
          clearSplats();
          clearHammerStun();
          const banished = banishDecoyBushes(99, clientX, clientY, mCol);
          if (otherMoles.length > 0) {
            otherMoles.forEach((t) => chainWhackMoleBush(t, clientX, clientY, 1, mCol, 'meteor'));
          }
          const transmuted = transmuteOneNormalMoleToGolden(clientX, clientY, mCol, hitBush);
          if (roundStats.combo > 0) startComboCountdown();
          bonusGold += Math.max(3, hitGain);
          if (selectedModeId === 'boss_rush' && bossRush) addBossRushFury(12);
          const timeNote = addSkillTimeBonus(1, hitBush);
          callout = otherMoles.length > 0
            ? `🐉 Long Giáng ×2 · Diệt x${otherMoles.length}${timeNote ? ` · ${timeNote}` : ''}`
            : transmuted
            ? `🐉 Long Giáng ×2 · Vàng${timeNote ? ` · ${timeNote}` : ''}`
            : banished > 0
            ? `🐉 Long Giáng ×2 · Quét x${banished}${timeNote ? ` · ${timeNote}` : ''}`
            : `🐉 Long Giáng ×2 🪙${timeNote ? ` · ${timeNote}` : ''}`;
          break;
        }
        default:
          break;
      }
    }

    // Independent Combo Milestone Skill: Diamond Royal Rain (every Combo x5, x10, x15...)
    if (
      hammerId === 'diamond' &&
      roundStats.combo > 0 &&
      roundStats.combo % 5 === 0 &&
      skillCtx.unlocked.some((s) => s.id === 'diamond_rain')
    ) {
      bonusGold += 4;
      window.FXEngine.spawnSkillBurst(clientX, clientY - 12, '#38bdf8', 'spark');
      callout = callout ? `${callout} · 👑 +4 🪙` : '👑 +4 🪙';
    }

    if (bonusGold > 0) {
      currentProfile.gold = Math.max(0, currentProfile.gold + bonusGold);
      roundStats.goldDelta += bonusGold;
    }

    if (callout) {
      window.FXEngine.spawnFloatingText(clientX, clientY - 46, callout, null, '#fef08a', true);
    }

    return { bonusGold, callout };
  }

  function handleBossDefeated(bushState, clientX, clientY, hammerId, skillCtx) {
    const duel = bossDuel && bossDuel.bush === bushState ? bossDuel : bossDuel;
    const bossThemePack = (duel && duel.themePack) || getActiveCritterPack();
    const bossDisplayName = (duel && duel.bossName) || getCritterDisplayMeta('king_mole').name || 'Chuột Vua';
    const isBossRushDuel = Boolean(duel && duel.isBossRush);
    const critter = CRITTERS.king_mole;
    const envEff = getActiveEnvEffect();

    clearBossDuel();
    bushState.whacked = true;
    clearBushTimers(bushState);
    if (bushState.bossHpBarEl) bushState.bossHpBarEl.classList.add('hidden');
    setBossVisualState(bushState, 'normal');
    bushState.critterEl.classList.remove('idle-bob');
    bushState.critterEl.innerHTML = window.GameSprites.getCritterSVG(
      'king_mole',
      true,
      bossThemePack ? { themePack: bossThemePack } : null
    );
    bushState.slotEl.classList.add('whacked', 'rustle');

    let reward = Math.round((bushState.bossRewardGold || critter.goldDelta || 35) * (envEff.baseGoldMult || 1));
    if (envEff.totalGoldMult) reward = Math.ceil(reward * envEff.totalGoldMult);
    currentProfile.gold += reward;
    roundStats.goldDelta += reward;
    roundStats.specialHit += 1;
    roundStats.bossDefeated = true;
    roundStats.bossesDefeatedCount = (roundStats.bossesDefeatedCount || 0) + 1;

    let healNote = '';
    if (selectedModeId === 'survival' && survivalLives < roundMaxLives) {
      survivalLives += 1;
      healNote = ' · Hồi +1 ❤️';
      window.SoundFX.playHealHeart();
    }

    const bossVisual = (skillCtx && skillCtx.visualKey) || getUnlockedVisualKeys(hammerId);
    window.FXEngine.spawnHammerEffect(hammerId, clientX, clientY, 1.45, getHammerVariant(hammerId), bossVisual);
    setTimeout(() => {
      window.FXEngine.spawnHammerEffect(hammerId, clientX - 50, clientY - 30, 1.15, getHammerVariant(hammerId), bossVisual);
      window.FXEngine.spawnHammerEffect(hammerId, clientX + 50, clientY - 30, 1.15, getHammerVariant(hammerId), bossVisual);
    }, 120);
    if (skillCtx && skillCtx.triggered) {
      executeHammerSkillEffect({ skillCtx, hammerId, clientX, clientY, hitBush: bushState, hitGain: reward });
    }

    // Boss Rush 6-Stage Progression, Roguelite Blessing/Pact Draft & Ranked Champion Chest!
    if (isBossRushDuel && selectedModeId === 'boss_rush' && bossRush) {
      clearAllArenaEntities();
      clearParryRing(bushState);
      bossRush.clearedCount += 1;
      roundStats.bossRushCleared = bossRush.clearedCount;
      addBossRushFury(15);
      renderBossRushBar();

      const totalSt = bossRush.totalStages || 6;
      if (bossRush.clearedCount >= totalSt) {
        stopBossRushOverdrive();
        bossRush.victory = true;
        roundStats.bossRushVictory = true;
        const chest = BOSS_RUSH_CONFIG?.championChestByDiff?.[selectedDifficultyId] || 180;
        const speedBonus = Math.max(0, timeLeftSec) * (BOSS_RUSH_CONFIG?.speedBonusPerSec || 2);

        let rankGrade = 'A';
        if (roundStats.wrongHit <= 1 && (bossRush.lives >= 3 || bossRush.parryCount >= 2 || bossRush.mechanicsBroken >= 5)) {
          rankGrade = 'S+';
        } else if (roundStats.wrongHit <= 3 && (bossRush.lives >= 2 || bossRush.mechanicsBroken >= 3)) {
          rankGrade = 'S';
        }
        const rankBonus = BOSS_RUSH_CONFIG?.rankBonusGold?.[rankGrade] || 0;
        const baseBonus = chest + speedBonus + rankBonus;
        const pactPct = bossRush.pactGoldBonusPct || 0;
        const pactBonus = pactPct > 0 ? Math.round((baseBonus * pactPct) / 100) : 0;
        const totalBonus = baseBonus + pactBonus;

        bossRush.chestReward = chest;
        bossRush.speedBonus = speedBonus;
        bossRush.rankGrade = rankGrade;
        bossRush.rankBonus = rankBonus;
        bossRush.pactBonus = pactBonus;
        roundStats.bossRushChestGold = totalBonus;
        roundStats.bossRushRank = rankGrade;
        roundStats.bossRushRankBonus = rankBonus;
        currentProfile.gold += totalBonus;
        roundStats.goldDelta += totalBonus;

        window.SoundFX.playBossDefeat();
        window.FXEngine.spawnFloatingText(
          clientX,
          clientY - 34,
          `+${reward + totalBonus} 🪙`,
          `🏆 HẠNG ${rankGrade}! Rương +${chest} · Tốc +${speedBonus}${rankBonus > 0 ? ` · Hạng +${rankBonus}` : ''}${pactBonus > 0 ? ` · Giao Kèo +${pactBonus}` : ''}`,
          '#fef08a'
        );
        showModeEventBadge(`🏆 PHÁ ĐẢO ${totalSt} TRÙM — HẠNG ${rankGrade}! Tổng thưởng +${totalBonus} 🪙!`, 'event-boss', 2600);
        updateGameHUD();
        bumpGoldHUD();
        bushState.hideTimeout = setTimeout(() => hideBush(bushState), 420);

        bossRush.transitionTimeoutId = setTimeout(() => {
          if (isPlaying) finishRound(true);
        }, 1250);
        return;
      }

      const bonusSec = BOSS_RUSH_CONFIG?.clearBonusSecByDiff?.[selectedDifficultyId] || 9;
      timeLeftSec += bonusSec;
      els.gameTimerPill.classList.remove('urgent');
      window.SoundFX.playStageClear();
      window.FXEngine.spawnFloatingText(
        clientX,
        clientY - 32,
        `+${reward} 🪙  +${bonusSec}s ⏱️`,
        `✅ HẠ ẢI ${bossRush.clearedCount}/${totalSt} · Chọn Cường Hóa / Giao Kèo!`,
        '#fef08a'
      );
      bossRush.transitioning = true;
      updateGameHUD();
      bumpGoldHUD();
      bushState.hideTimeout = setTimeout(() => hideBush(bushState), 360);

      const clearedNow = bossRush.clearedCount;
      bossRush.transitionTimeoutId = setTimeout(() => {
        if (!isPlaying || !bossRush) return;
        openBossRushBlessingDraft(clearedNow, bonusSec);
      }, 950);
      return;
    }

    window.SoundFX.playBossDefeat();
    window.FXEngine.spawnFloatingText(
      clientX,
      clientY - 32,
      `+${reward} 🪙`,
      `👑 HẠ ${bossDisplayName.toUpperCase()}!${healNote}`,
      '#fef08a'
    );
    showModeEventBadge(`👑 HẠ GỤC ${bossDisplayName.toUpperCase()}! +${reward} 🪙${healNote}`, 'event-boss', 2600);

    updateGameHUD();
    bumpGoldHUD();
    bushState.hideTimeout = setTimeout(() => hideBush(bushState), 420);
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
    updateEclipseSpotlight(clientX, clientY);
    triggerHammerSwing(clientX, clientY, isTouch);

    if (bushState && !bushState.active && bushState.lavaHazardUntil > Date.now() && selectedModeId === 'boss_rush') {
      window.SoundFX.playLavaBurn();
      applyHammerStun(550);
      damageBossRushHunter(1, '🔥 BỎNG Ô DUNG NHAM!', clientX, clientY);
      return;
    }

    if (bushState && bushState.active && !bushState.whacked && bushState.critterType) {
      // Boss Rush Interactive Arena Entities: Healer, Time Bomb, Numbered Weak-Point Seal
      if (bushState.arenaRole) {
        handleArenaEntityWhack(bushState, clientX, clientY, hammerId);
        return;
      }

      // Pharaoh Sand Curse Rune Seal handling (Stage 3 Boss Rush!)
      if (bushState.bossCurseRole) {
        handleBossCurseSealWhack(bushState, clientX, clientY, hammerId);
        return;
      }

      // Stage 2 Boss Rush Mirage Clone whack (fake purple clone!)
      if (bushState.isBossMirage) {
        const duel = bossDuel;
        bushState.isBossMirage = false;
        bushState.slotEl.classList.remove('bush-boss-mirage');
        hideBush(bushState);
        if (duel && duel.phaseState === 'mirage') {
          clearBossMirages(duel);
          teleportBossToNewBush(duel);
          scheduleNextBossAction(duel, duel.chargeIntervalMs);
        }
        damageBossRushHunter(1, '👻 Đập nhầm Bóng Ảo! Tìm Bản Thể vàng!', clientX, clientY);
        return;
      }

      // In-Board Reflex Puzzle Mole handling (Quick Math / Color Hat)
      if (bushState.puzzleRole) {
        handlePuzzleWhack(bushState, clientX, clientY, hammerId);
        return;
      }

      // Winter Frost-Snap Ice-Encased Mole (1st hit cracks ice, 2nd hit whacks for +1 bonus!)
      if (bushState.frozenArmor > 0) {
        bushState.frozenArmor = 0;
        bushState.hp = 1;
        bushState.slotEl.classList.remove('bush-ice-armor', 'boss-hit-bounce', 'rustle');
        void bushState.slotEl.offsetWidth;
        bushState.slotEl.classList.add('boss-hit-bounce', 'rustle');
        const themePack = getActiveCritterPack();
        bushState.critterEl.innerHTML = window.GameSprites.getCritterSVG(
          bushState.critterType,
          false,
          themePack ? { themePack } : null
        );
        window.SoundFX.playIceCrack();
        window.FXEngine.spawnSkillBurst(clientX, clientY, '#38bdf8', 'freeze');
        window.FXEngine.spawnFloatingText(clientX, clientY - 24, '❄️ Vỡ băng!', 'Đập thêm phát nữa!', '#bae6fd');

        // Give a crisp +750ms window so the player can land the follow-up whack
        const now = Date.now();
        const remaining = Math.max(750, (bushState.expiresAt || now) - now + 750);
        if (bushState.hideTimeout) clearTimeout(bushState.hideTimeout);
        if (bushState.timerAnim) bushState.timerAnim.cancel();
        bushState.expiresAt = now + remaining;
        bushState.timerFillEl.style.background = '#4ade80';
        bushState.timerAnim = bushState.timerFillEl.animate(
          [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }],
          { duration: remaining, easing: 'linear', fill: 'forwards' }
        );
        bushState.hideTimeout = setTimeout(() => {
          hideBush(bushState);
        }, remaining);
        return;
      }

      const critter = CRITTERS[bushState.critterType];
      const envEff = getActiveEnvEffect();

      // Multi-hit Interactive Boss Duel handling (Pack Boss, Signature Mechanics, Shield Reflect, Charge Interrupt & Teleport!)
      if (critter.isBoss) {
        const duel = bossDuel && bossDuel.bush === bushState ? bossDuel : null;
        const bossThemePack = duel ? duel.themePack : getActiveCritterPack();
        const bossDisplayName = (duel && duel.bossName) || getCritterDisplayMeta('king_mole').name || 'Chuột Vua';

        // 0a. Immortal state (Stage 3 Pharaoh Sand Curse OR Phase-2 Weak-Point Seal Sequence!)
        if (duel && (duel.phaseState === 'cursed' || duel.phaseState === 'sealed')) {
          window.SoundFX.playStunBlocked();
          bushState.slotEl.classList.remove('boss-hit-bounce');
          void bushState.slotEl.offsetWidth;
          bushState.slotEl.classList.add('boss-hit-bounce');
          const immortalSub =
            duel.phaseState === 'sealed'
              ? `Đập đúng thứ tự Ấn #${(duel.sealSeq && duel.sealSeq.nextNum) || 1} trước!`
              : 'Đập đúng Cổ Ngữ để phá ấn!';
          window.FXEngine.spawnFloatingText(clientX, clientY - 30, '🛡️ BẤT TỬ!', immortalSub, '#fbbf24');
          return;
        }

        // 0b. Stage 1 Vua Băng Ice Armor -> crack 2 ice layers before damaging Boss HP!
        if (duel && (duel.iceArmor || 0) > 0) {
          duel.iceArmor -= 1;
          bushState.slotEl.classList.remove('boss-hit-bounce', 'rustle');
          void bushState.slotEl.offsetWidth;
          bushState.slotEl.classList.add('boss-hit-bounce', 'rustle');
          window.SoundFX.playIceCrack();
          window.FXEngine.spawnSkillBurst(clientX, clientY, '#38bdf8', 'freeze');
          if (duel.iceArmor > 0) {
            setBossVisualState(bushState, 'ice', `❄️ GIÁP BĂNG (${duel.iceArmor})`);
            window.FXEngine.spawnFloatingText(clientX, clientY - 28, '❄️ NỨT BĂNG!', `Còn ${duel.iceArmor} lớp băng!`, '#bae6fd');
          } else {
            bushState.slotEl.classList.remove('boss-ice-armor');
            const shatterGold = 4 + (hasBossBlessing('breaker_wrath') ? 6 : 0);
            currentProfile.gold += shatterGold;
            roundStats.goldDelta += shatterGold;
            if (bossRush) bossRush.mechanicsBroken += 1;
            duel.phaseState = 'stunned';
            duel.phaseTag = '💥 VỠ BĂNG!';
            setBossVisualState(bushState, 'stunned', '💥 VỠ BĂNG!');
            window.FXEngine.spawnFloatingText(clientX, clientY - 28, `💥 VỠ GIÁP BĂNG! +${shatterGold} 🪙`, 'Đập dồn ngay!', '#67e8f9');
            const stunMs = 950 + (hasBossBlessing('frost_shock') ? 800 : 0);
            clearTimeout(duel.stateTimeoutId);
            duel.stateTimeoutId = setTimeout(() => {
              if (bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
              duel.phaseState = 'normal';
              duel.phaseTag = '';
              if (duel.bush) setBossVisualState(duel.bush, 'normal');
            }, stunMs);
            updateGameHUD();
            bumpGoldHUD();
          }
          return;
        }

        // 1. Thorny Reflect Shield active -> bounce hit & stun hammer briefly (or -1 ❤️ in Boss Rush!)
        if (duel && duel.phaseState === 'shielded') {
          if (duel.isBossRush && bossRush) {
            applyHammerStun(550);
            damageBossRushHunter(1, '🛡️ DỘI KHIÊN GAI! Chờ khiên tắt!', clientX, clientY);
            return;
          }
          if (activeCharms.shieldLeft > 0) {
            activeCharms.shieldLeft -= 1;
            renderActiveCharmsHUD();
            window.SoundFX.playShieldBlock();
            window.FXEngine.spawnSkillBurst(clientX, clientY, '#38bdf8', 'freeze');
            window.FXEngine.spawnFloatingText(clientX, clientY - 30, '🛡️ ĐỠ KHIÊN!', 'Bùa Hộ Mệnh đỡ choáng!', '#7dd3fc');
            showModeEventBadge('🛡️ Bùa Hộ Mệnh đã đỡ choáng Khiên Gai!', 'event-fever', 1800);
            return;
          }
          window.SoundFX.playHitHedgehog();
          applyHammerStun(750);
          bushState.slotEl.classList.remove('boss-hit-bounce');
          void bushState.slotEl.offsetWidth;
          bushState.slotEl.classList.add('boss-hit-bounce');
          window.FXEngine.spawnFloatingText(clientX, clientY - 30, '🛡️ DỘI KHIÊN!', 'Chờ khiên tắt!', '#f87171');
          return;
        }

        const skillCtx = rollHammerSkillContext(hammerId);
        let bossDmg = 1;
        let blessingTag = '';
        if (skillCtx.triggered && skillCtx.candidate) {
          if (
            skillCtx.candidate.id === 'diamond_crit' ||
            skillCtx.candidate.id === 'thunder_chain' ||
            skillCtx.candidate.id === 'phoenix_meteors' ||
            skillCtx.candidate.id === 'magma_fissure' ||
            skillCtx.candidate.id === 'magma_cataclysm'
          ) {
            bossDmg = 2;
          } else if (
            skillCtx.candidate.id === 'cosmic_supernova' ||
            skillCtx.candidate.id === 'magma_breath'
          ) {
            bossDmg = 3;
          }
        }

        // Apply active Boss Rush Roguelite Blessings, Pacts, Vulnerability & Overdrive!
        if (duel && duel.isBossRush && bossRush) {
          bossRush.bossHitCounter = (bossRush.bossHitCounter || 0) + 1;
          addBossRushFury(6);
          if (hasBossBlessing('pact_blood_oath')) {
            bossDmg += 1;
            blessingTag = '🩸 HUYẾT TẾ';
          }
          if (hasBossBlessing('fury_strike') && bossRush.bossHitCounter % 3 === 0) {
            bossDmg += 1;
            addBossRushFury(8);
            blessingTag = blessingTag ? `${blessingTag} · ⚔️ CUỒNG NỘ` : '⚔️ CUỒNG NỘ';
          }
          if (hasBossBlessing('combo_crit') && roundStats.combo >= 5 && Math.random() < 0.35) {
            bossDmg += 1;
            addBossRushFury(6);
            blessingTag = blessingTag ? `${blessingTag} · ⚡ CHÍ MẠNG` : '⚡ CHÍ MẠNG';
          }
          if (duel.vulnerableUntil && Date.now() < duel.vulnerableUntil) {
            bossDmg *= 2;
            blessingTag = '💥 VỠ GIÁP ×2';
          } else if (isBossRushOverdrive()) {
            bossDmg *= 2;
            blessingTag = '🔥 NỘ KHÍ ×2';
          }
        }

        // 2a. Breaking Stage 2 Mirage Clones by hitting REAL golden Boss!
        let brokeMirage = false;
        let chargeBonusGold = 0;
        if (duel && duel.phaseState === 'mirage') {
          brokeMirage = true;
          clearTimeout(duel.stateTimeoutId);
          clearBossMirages(duel);
          const extraBreakDmg = hasBossBlessing('breaker_wrath') ? 2 : 0;
          const extraBreakGold = hasBossBlessing('breaker_wrath') ? 6 : 0;
          const mirageDmg = (1 + extraBreakDmg) * (hasBossBlessing('pact_glass_cannon') ? 2 : 1);
          bossDmg += mirageDmg;
          chargeBonusGold += 6 + extraBreakGold;
          if (bossRush) {
            bossRush.mechanicsBroken += 1;
            addBossRushFury(25);
          }
          duel.phaseState = 'stunned';
          duel.phaseTag = '💥 PHÁ ẢO ẢNH!';
          setBossVisualState(bushState, 'stunned', '💥 PHÁ ẢO ẢNH!');
          const stunMs = 1150 + (hasBossBlessing('frost_shock') ? 900 : 0);
          duel.stateTimeoutId = setTimeout(() => {
            if (bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
            duel.phaseState = 'normal';
            duel.phaseTag = '';
            if (duel.bush) setBossVisualState(duel.bush, 'normal');
            scheduleNextBossAction(duel, duel.chargeIntervalMs);
          }, stunMs);
        }

        // 2b. Breaking Boss Counter-Attack Charge -> PERFECT PARRY (48%+ window) or early interrupt!
        let brokeCharge = false;
        let perfectParry = false;
        if (duel && duel.phaseState === 'charging') {
          brokeCharge = true;
          clearTimeout(duel.stateTimeoutId);
          clearTimeout(duel.parrySweetTimeoutId);
          clearParryRing(bushState);
          const chargeRatio = duel.activeWarnMs > 0 ? (Date.now() - (duel.chargeStartAt || 0)) / duel.activeWarnMs : 0;
          perfectParry = Boolean(duel.isBossRush && chargeRatio >= 0.48);

          const extraBreakDmg = hasBossBlessing('breaker_wrath') ? 2 : 0;
          const extraBreakGold = hasBossBlessing('breaker_wrath') ? 6 : 0;
          if (perfectParry) {
            const parryBase = 3 + extraBreakDmg;
            bossDmg += hasBossBlessing('pact_glass_cannon') ? parryBase * 2 : parryBase;
            chargeBonusGold += 8 + extraBreakGold;
            if (bossRush) {
              bossRush.parryCount = (bossRush.parryCount || 0) + 1;
              bossRush.mechanicsBroken += 1;
              addBossRushFury(35);
            }
            duel.phaseState = 'stunned';
            duel.phaseTag = '⚡ PARRY! CHOÁNG!';
            setBossVisualState(bushState, 'stunned', '⚡ PARRY! CHOÁNG!');
            window.FXEngine.spawnSkillBurst(clientX, clientY, '#facc15', 'gold');
          } else {
            const earlyBase = extraBreakDmg;
            bossDmg += hasBossBlessing('pact_glass_cannon') ? earlyBase * 2 : earlyBase;
            chargeBonusGold += 4 + extraBreakGold;
            if (bossRush) {
              bossRush.mechanicsBroken += 1;
              addBossRushFury(15);
            }
            duel.phaseState = 'stunned';
            duel.phaseTag = '💥 CHOÁNG! ĐẬP!';
            setBossVisualState(bushState, 'stunned', '💥 CHOÁNG! ĐẬP!');
          }
          const stunMs = (perfectParry ? 2000 : 1150) + (hasBossBlessing('frost_shock') ? 900 : 0);
          duel.stateTimeoutId = setTimeout(() => {
            if (bossDuel !== duel || !isPlaying || duel.hp <= 0) return;
            duel.phaseState = 'normal';
            duel.phaseTag = '';
            if (duel.bush) setBossVisualState(duel.bush, 'normal');
            scheduleNextBossAction(duel, duel.chargeIntervalMs);
          }, stunMs);
        }

        const prevBossHp = bushState.hp;
        let hitPhaseGateNow = false;
        let nextHp = Math.max(0, bushState.hp - bossDmg);
        if (duel && duel.isBossRush && !duel.phaseGateBroken && prevBossHp > duel.phaseGateHp && nextHp <= duel.phaseGateHp) {
          nextHp = duel.phaseGateHp;
          hitPhaseGateNow = true;
        }
        bushState.hp = nextHp;
        if (duel) {
          duel.hp = bushState.hp;
          duel.hitsSinceMove += 1;
        }
        roundStats.combo += 1;
        if (roundStats.combo > roundStats.bestCombo) {
          roundStats.bestCombo = roundStats.combo;
        }
        startComboCountdown();
        updateComboBadge();

        if (bushState.hp > 0) {
          let hitGain = (envEff.baseGoldMult || 1) * bossDmg + chargeBonusGold;
          if (envEff.totalGoldMult) hitGain = Math.ceil(hitGain * envEff.totalGoldMult);
          currentProfile.gold += hitGain;
          roundStats.goldDelta += hitGain;
          updateBossHpUI(bushState);
          bushState.slotEl.classList.remove('boss-hit-bounce', 'rustle');
          void bushState.slotEl.offsetWidth;
          bushState.slotEl.classList.add('boss-hit-bounce', 'rustle');
          if (perfectParry) {
            window.SoundFX.playParryClang();
          } else if (brokeCharge || brokeMirage) {
            window.SoundFX.playHitSpecial(hammerId);
          } else {
            window.SoundFX.playBossHit(hammerId, bushState.hp / bushState.maxHp);
          }
          window.FXEngine.spawnHammerEffect(
            hammerId,
            clientX,
            clientY,
            perfectParry ? 1.45 : brokeCharge || brokeMirage ? 1.25 : 1.05,
            getHammerVariant(hammerId),
            skillCtx.visualKey || getUnlockedVisualKeys(hammerId)
          );
          executeHammerSkillEffect({ skillCtx, hammerId, clientX, clientY, hitBush: bushState, hitGain });
          window.FXEngine.spawnFloatingText(
            clientX,
            clientY - 28,
            perfectParry ? `⚡ PERFECT PARRY! -${bossDmg} HP` : `+${hitGain} 🪙`,
            perfectParry
              ? `+${hitGain} 🪙 · +35% 🔥 Nộ · Choáng 2s!`
              : brokeMirage
              ? `💥 PHÁ PHÂN THÂN (-${bossDmg} HP)!`
              : brokeCharge
              ? `💥 CẮT CHIÊU! Còn ${bushState.hp} HP!`
              : blessingTag
              ? `${blessingTag} (-${bossDmg} HP)`
              : bossDmg > 1
              ? `👑 -${bossDmg} HP · Còn ${bushState.hp} HP!`
              : `👑 Còn ${bushState.hp} HP!`,
            perfectParry ? '#fef08a' : brokeCharge || brokeMirage ? '#67e8f9' : '#fde047'
          );
          updateGameHUD();
          bumpGoldHUD();

          // 3. Check 50% Phase Gate -> Signature Mechanics -> Thorny Shield -> Burrow Teleport!
          if (duel) {
            const hpPct = duel.hp / duel.maxHp;
            if (hitPhaseGateNow) {
              duel.hitsSinceMove = 0;
              triggerBossPhase2Gate(duel, clientX, clientY);
              return;
            }
            if (duel.signature === 'blood_eclipse' && !duel.phase2Triggered && hpPct <= 0.52) {
              activateBossBloodEclipse(duel);
            }
            if (duel.phaseState === 'normal') {
              if (duel.signature === 'ice_armor' && duel.iceTriggersLeft > 0 && hpPct <= duel.nextIcePct) {
                duel.hitsSinceMove = 0;
                activateBossIceArmor(duel);
              } else if (duel.signature === 'mirage_clones' && duel.mirageTriggersLeft > 0 && hpPct <= duel.nextMiragePct) {
                duel.hitsSinceMove = 0;
                activateBossMirageClones(duel);
              } else if (duel.signature === 'sand_curse' && duel.curseTriggersLeft > 0 && hpPct <= duel.nextCursePct) {
                duel.hitsSinceMove = 0;
                activateBossSandCurse(duel);
              } else if (duel.signature === 'kraken_surge' && duel.surgeTriggersLeft > 0 && hpPct <= duel.nextSurgePct) {
                duel.hitsSinceMove = 0;
                activateBossKrakenSurge(duel);
                if (duel.shieldRemaining > 0) activateBossShield(duel);
              } else if (!duel.isSurvivalWave && duel.shieldRemaining > 0 && hpPct <= duel.nextShieldPct) {
                duel.hitsSinceMove = 0;
                activateBossShield(duel);
              } else if (duel.hitsSinceMove >= duel.hitsPerMove) {
                duel.hitsSinceMove = 0;
                teleportBossToNewBush(duel);
              }
            }
          }
          return;
        }

        // Boss defeated — delegate to shared handler (supports Classic Boss, Survival Mini-Boss & Boss Rush!)
        handleBossDefeated(bushState, clientX, clientY, hammerId, skillCtx);
        return;
      }

      bushState.whacked = true;
      clearBushTimers(bushState);

      const themePack = getActiveCritterPack();
      const critterMeta = getCritterDisplayMeta(critter.id);
      const isValidTargetNow = isCurrentTargetCritter(critter.id);
      const isSwappedTarget = reversalState === 'active' && critter.id === reversalTargetType;
      const isForbiddenMole = reversalState === 'active' && critter.id === 'mole';

      bushState.critterEl.classList.remove('idle-bob');
      bushState.critterEl.innerHTML = window.GameSprites.getCritterSVG(
        critter.id,
        true,
        themePack ? { themePack } : null
      );
      bushState.slotEl.classList.add('whacked', 'rustle');
      setTimeout(() => bushState.slotEl.classList.remove('rustle'), 240);

      if (isValidTargetNow) {
        roundStats.combo += 1;
        if (roundStats.combo > roundStats.bestCombo) {
          roundStats.bestCombo = roundStats.combo;
        }
        const comboTier = getComboTier(roundStats.combo);
        const comboBonus = comboTier ? comboTier.bonusGold + (envEff.comboBonusDelta || 0) : 0;
        const iceBonus = bushState.wasFrozenMole ? 1 : 0;
        const lavaBonus = activeMapEvent === 'lava_eruption' ? 1 : 0;
        const magnetBonus = activeCharms.magnetBonusSecLeft > 0 ? 1 : 0;
        const baseRaw = isSwappedTarget ? 3 : critter.goldDelta;
        const baseGold = Math.round(baseRaw * (envEff.baseGoldMult || 1));
        const rushMult = selectedModeId === 'blitz' && blitzRushActive ? 2 : 1;
        const rawGain = (baseGold + comboBonus + iceBonus + lavaBonus + magnetBonus) * rushMult;
        const totalGain = envEff.totalGoldMult ? Math.ceil(rawGain * envEff.totalGoldMult) : rawGain;

        currentProfile.gold = Math.max(0, currentProfile.gold + totalGain);
        roundStats.goldDelta += totalGain;
        roundStats.comboBonusGold += comboBonus;

        const fxScale = (critter.id === 'special_mole' || isSwappedTarget ? 1.15 : 0.95) + Math.min(0.18, comboBonus * 0.05);
        let chronoNote = '';
        if (critter.id === 'special_mole') {
          roundStats.specialHit += 1;
          if (hasBossBlessing('chrono_gold')) {
            timeLeftSec += 1;
            chronoNote = ' · +1s ⏱️';
          }
          window.SoundFX.playHitSpecial(hammerId);
        } else {
          roundStats.molesHit += 1;
          window.SoundFX.playHitMole(hammerId);
        }
        const skillCtx = rollHammerSkillContext(hammerId);
        window.FXEngine.spawnHammerEffect(
          hammerId,
          clientX,
          clientY,
          fxScale,
          getHammerVariant(hammerId),
          skillCtx.visualKey || getUnlockedVisualKeys(hammerId)
        );

        const subLabel = isSwappedTarget
          ? `🔄 Đảo Luật! ${critterMeta.shortName}`
          : comboBonus > 0
          ? `${comboTier.icon} Combo x${roundStats.combo}${chronoNote}`
          : `${critterMeta.subText}${chronoNote}`;

        window.FXEngine.spawnFloatingText(
          clientX,
          clientY - 26,
          `+${totalGain} 🪙`,
          subLabel,
          isSwappedTarget || comboBonus >= 2 ? '#fef08a' : critter.textColor
        );
        startComboCountdown();
        updateComboBadge();
        executeHammerSkillEffect({ skillCtx, hammerId, clientX, clientY, hitBush: bushState, hitGain: totalGain });
      } else {
        // Shield Charm completely blocks the first wrong hit (0 gold/life/time/combo loss, no splat/claw/stun!)
        if (activeCharms.shieldLeft > 0) {
          activeCharms.shieldLeft -= 1;
          renderActiveCharmsHUD();
          window.SoundFX.playShieldBlock();
          window.FXEngine.spawnSkillBurst(clientX, clientY, '#38bdf8', 'freeze');
          window.FXEngine.spawnFloatingText(clientX, clientY - 26, '🛡️ ĐỠ ĐÒN!', 'Bùa Hộ Mệnh bảo vệ!', '#7dd3fc');
          showModeEventBadge('🛡️ Bùa Hộ Mệnh đã chặn hoàn toàn lỗi đập nhầm!', 'event-fever', 1900);
          bushState.hideTimeout = setTimeout(() => {
            hideBush(bushState);
          }, 300);
          return;
        }

        // Wrong animal penalties (modified by active environment & Rule Reversal!)
        const rawPenalty = isForbiddenMole ? -1 : critter.goldDelta;
        const effectiveGoldDelta = rawPenalty - (envEff.wrongGoldExtra || 0);
        currentProfile.gold = Math.max(0, currentProfile.gold + effectiveGoldDelta);
        roundStats.goldDelta += effectiveGoldDelta;
        roundStats.wrongHit += 1;
        roundStats.wrongGoldLost += Math.abs(effectiveGoldDelta);

        let shieldSavedCombo = false;
        if (roundStats.combo > 0 && envComboShieldsLeft > 0) {
          envComboShieldsLeft -= 1;
          shieldSavedCombo = true;
          showModeEventBadge('🌸 Khiên Anh Đào đã giữ lại Combo!', '', 1900);
        } else {
          roundStats.combo = 0;
          stopComboCountdown();
        }
        updateComboBadge();

        window.SoundFX.playHitWrong(isForbiddenMole ? 'sparrow' : critter.id);
        window.FXEngine.spawnWrongHitEffect(clientX, clientY);

        let mainFloat = `${effectiveGoldDelta} 🪙`;
        let penaltySubText = isForbiddenMole
          ? `🔄 Đang đảo luật! Né ${critterMeta.shortName}!`
          : critterMeta.subText;
        if (selectedModeId === 'survival') {
          const lifeLoss = !isForbiddenMole && critter.id === 'bear' ? 2 : 1;
          survivalLives = Math.max(0, survivalLives - lifeLoss);
          mainFloat = `${effectiveGoldDelta} 🪙  -${lifeLoss} ❤️`;
          window.SoundFX.playHeartLost();
          els.gameLivesPill.classList.remove('heart-hit');
          void els.gameLivesPill.offsetWidth;
          els.gameLivesPill.classList.add('heart-hit');
        } else if (selectedModeId === 'boss_rush' && bossRush) {
          bossRush.lives = Math.max(0, (bossRush.lives || 0) - 1);
          mainFloat = `${effectiveGoldDelta} 🪙  -1 ❤️`;
          window.SoundFX.playHeartLost();
          els.gameLivesPill.classList.remove('heart-hit');
          void els.gameLivesPill.offsetWidth;
          els.gameLivesPill.classList.add('heart-hit');
          if (hasBossBlessing('pact_glass_cannon') && timeLeftSec > 3) {
            timeLeftSec = Math.max(1, timeLeftSec - 3);
            mainFloat += '  -3s';
          }
          if (bossRush.lives <= 0) {
            bossRush.defeatedByHearts = true;
            roundStats.bossRushDefeatedByHearts = true;
          }
        } else if (!isForbiddenMole && critter.timePenaltySec) {
          const beePenalty = critter.timePenaltySec + (envEff.beePenaltyExtraSec || 0);
          timeLeftSec = Math.max(0, timeLeftSec - beePenalty);
          mainFloat = `${effectiveGoldDelta} 🪙  -${beePenalty}s ⏱️`;
          if (envEff.beePenaltyExtraSec) {
            penaltySubText = `Vo ve!! Ong sa mạc đốt -${beePenalty}s!`;
          }
          els.gameTimerPill.classList.remove('time-hit');
          void els.gameTimerPill.offsetWidth;
          els.gameTimerPill.classList.add('time-hit');
          setTimeout(() => els.gameTimerPill.classList.remove('time-hit'), 380);
          if (timeLeftSec <= 10 && timeLeftSec > 0) {
            els.gameTimerPill.classList.add('urgent');
          }
          checkBossTriggers(getMode(selectedModeId));
        }

        if (!isForbiddenMole && critter.triggersSplat) {
          spawnBirdSplat(envEff.splatDurationMult || 1);
        }

        if (!isForbiddenMole && critter.triggersClaw) {
          spawnBearClaw(envEff.clawDurationMult || 1);
        }

        if (!isForbiddenMole && critter.stunMs) {
          const hasThunderStunResist =
            hammerId === 'thunder' && getUnlockedHammerSkillIds('thunder').includes('thunder_charge');
          const stunMult = (envEff.stunDurationMult || 1) * (hasThunderStunResist ? 0.5 : 1);
          const effectiveStunMs = Math.round(critter.stunMs * stunMult);
          applyHammerStun(effectiveStunMs);
          if (stunMult !== 1) {
            penaltySubText = `Ái!! Gai đâm choáng ${(effectiveStunMs / 1000).toFixed(1)}s!`;
          }
        }

        if (shieldSavedCombo) {
          penaltySubText = '🌸 Khiên Anh Đào giữ Combo!';
        }

        window.FXEngine.spawnFloatingText(
          clientX,
          clientY - 26,
          mainFloat,
          penaltySubText,
          critter.textColor
        );

        const shakeClass = critter.heavyShake ? 'shake-heavy' : 'shake-bad';
        els.meadowBoard.classList.remove('shake-bad', 'shake-heavy');
        void els.meadowBoard.offsetWidth;
        els.meadowBoard.classList.add(shakeClass);

        if (
          (selectedModeId === 'survival' && survivalLives <= 0) ||
          (selectedModeId === 'boss_rush' && bossRush && bossRush.lives <= 0) ||
          (selectedModeId !== 'survival' && timeLeftSec <= 0)
        ) {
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
      window.FXEngine.spawnHammerEffect(
        hammerId,
        clientX,
        clientY,
        0.72,
        getHammerVariant(hammerId),
        getUnlockedVisualKeys(hammerId)
      );
    }
  }

  function finishRound(completedFullRound) {
    if (!isPlaying) return;
    isPlaying = false;
    clearInterval(timerIntervalId);
    clearTimeout(spawnerTimeoutId);
    clearTimeout(touchHammerHideId);
    resetAllBushes();
    clearMapEvent();
    clearReflexChallenge();
    clearSurvivalRuleReversal();
    clearBossDuel();
    clearBossRushState();
    clearHammerStun();
    clearSplats();
    hideModeEventBadge();
    stopComboCountdown();
    activeCharms = {
      shieldLeft: 0,
      magnetActive: false,
      magnetBonusSecLeft: 0,
      hourglassApplied: false,
      bombReady: false,
      bombIsFree: false,
      bombUsed: false,
    };
    renderActiveCharmsHUD();
    blitzRushActive = false;
    currentPopDurationMs = 240;
    els.meadowBoard.style.removeProperty('--critter-pop-ms');
    els.meadowBoard.classList.remove('chaos-fever', 'chaos-shuffling', 'blitz-mode', 'blitz-rush', 'boss-counter-hit', 'boss-rush-mode', 'boss-rush-transition');
    els.hammerCursor.classList.add('hidden');

    if (currentProfile) {
      applySeasonTheme(currentProfile.equippedSeason || 'summer');
    }

    if (!completedFullRound) {
      currentProfile = window.ProfileStorage.updateProfile(currentProfile);
      renderHubScreen();
      switchScreen('hub');
      return;
    }

    window.SoundFX.playRoundEnd();

    const mode = getMode(selectedModeId);
    const diff = getDifficulty(selectedDifficultyId);
    const previouslyUnlocked = new Set(
      ACHIEVEMENTS.filter((a) => a.check(currentProfile)).map((a) => a.id)
    );

    // Apply Difficulty Gold Multiplier cleanly as an end-of-round bonus (x1 / x1.15 / x1.35)
    let diffBonusGold = 0;
    if (diff.goldMult > 1 && roundStats.goldDelta > 0) {
      diffBonusGold = Math.round(roundStats.goldDelta * (diff.goldMult - 1));
      if (diffBonusGold > 0) {
        currentProfile.gold += diffBonusGold;
        roundStats.goldDelta += diffBonusGold;
      }
    }

    const netRoundGold = Math.max(0, roundStats.goldDelta);
    const isNewGoldRecord = netRoundGold > currentProfile.stats.bestRoundGold && netRoundGold > 0;
    const isNewSurvivalRecord =
      mode.id === 'survival' && elapsedSec > (currentProfile.stats.bestSurvivalSec || 0) && elapsedSec >= 10;
    const isNewBossRushRecord =
      mode.id === 'boss_rush' &&
      (roundStats.bossRushCleared > (currentProfile.stats.bestBossRushCleared || 0) ||
        (roundStats.bossRushVictory &&
          (!currentProfile.stats.bestBossRushTimeSec || elapsedSec < currentProfile.stats.bestBossRushTimeSec)));
    const isNewRecord = isNewGoldRecord || isNewSurvivalRecord || isNewBossRushRecord;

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
    if (roundStats.puzzlesSolved > 0) {
      currentProfile.stats.puzzlesSolved = (currentProfile.stats.puzzlesSolved || 0) + roundStats.puzzlesSolved;
    }
    const bossesAdded = Math.max(roundStats.bossesDefeatedCount || 0, roundStats.bossDefeated ? 1 : 0);
    if (bossesAdded > 0) {
      currentProfile.stats.bossesDefeated = (currentProfile.stats.bossesDefeated || 0) + bossesAdded;
    }
    if (mode.id === 'boss_rush') {
      if (roundStats.bossRushCleared > (currentProfile.stats.bestBossRushCleared || 0)) {
        currentProfile.stats.bestBossRushCleared = roundStats.bossRushCleared;
      }
      if (roundStats.bossRushVictory) {
        currentProfile.stats.bossRushClears = (currentProfile.stats.bossRushClears || 0) + 1;
        if (!currentProfile.stats.bestBossRushTimeSec || elapsedSec < currentProfile.stats.bestBossRushTimeSec) {
          currentProfile.stats.bestBossRushTimeSec = elapsedSec;
        }
      }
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
    els.summaryModeTag.textContent = `${mode.icon} ${mode.name} · ${diff.icon} ${diff.name} (${diff.goldBadge})`;
    const totalBossStages = (BOSS_RUSH_STAGES && BOSS_RUSH_STAGES.length) || 6;
    els.summaryTitle.textContent =
      mode.id === 'boss_rush'
        ? roundStats.bossRushVictory
          ? `🏆 Phá Đảo ${totalBossStages} Trùm!`
          : roundStats.bossRushDefeatedByHearts
          ? `💔 Gục Ngã Ải ${Math.min(roundStats.bossRushCleared + 1, totalBossStages)}/${totalBossStages}!`
          : `⚔️ Hạ ${roundStats.bossRushCleared}/${totalBossStages} Trùm!`
        : mode.id === 'survival'
        ? '💔 Hết Mạng!'
        : '🎉 Hết Giờ!';
    els.summaryRoundGold.innerHTML = `${sign}${roundStats.goldDelta} ${goldCoinHTML()}${diffBonusGold > 0 ? ` <small style="font-size:0.72em;opacity:0.85">(+${diffBonusGold} thưởng ${diff.name})</small>` : ''}`;
    els.summaryTotalGold.innerHTML = `Tổng vàng: ${currentProfile.gold} ${goldCoinHTML()}`;
    els.sumMoles.textContent = `${totalMoles}`;
    els.sumBestCombo.textContent = `x${roundStats.bestCombo}`;
    if (mode.id === 'boss_rush') {
      if (roundStats.bossRushVictory) {
        els.sumStat3Label.textContent = '⏱️ Phá đảo';
        els.sumWrong.textContent = formatTime(elapsedSec);
      } else {
        els.sumStat3Label.textContent = '👑 Trùm hạ';
        els.sumWrong.textContent = `${roundStats.bossRushCleared}/${totalBossStages}`;
      }
    } else if (mode.id === 'survival') {
      els.sumStat3Label.textContent = '⏱️ Sống sót';
      els.sumWrong.textContent = formatTime(elapsedSec);
    } else {
      els.sumStat3Label.textContent = '🐾 Nhầm';
      els.sumWrong.textContent = `${roundStats.wrongHit}`;
    }
    if (els.summaryRankPill) {
      if (mode.id === 'boss_rush') {
        const grade = roundStats.bossRushVictory
          ? roundStats.bossRushRank || 'A'
          : roundStats.bossRushCleared >= 3
          ? 'B'
          : 'C';
        const rBonus = roundStats.bossRushRankBonus || 0;
        const rankClass =
          grade === 'S+' ? 'rank-sp' : grade === 'S' ? 'rank-s' : grade === 'A' ? 'rank-a' : 'rank-b';
        const rankIcon = grade === 'S+' ? '🏆' : grade === 'S' ? '🌟' : grade === 'A' ? '🎖️' : '⚔️';
        els.summaryRankPill.className = `summary-rank-pill ${rankClass}`;
        els.summaryRankPill.innerHTML = `${rankIcon} Hạng ${grade}${rBonus > 0 ? ` (+${rBonus} ${goldCoinHTML()})` : ''}`;
      } else {
        els.summaryRankPill.className = 'summary-rank-pill hidden';
        els.summaryRankPill.innerHTML = '';
      }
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
    window.FXEngine.spawnHammerEffect(
      currentProfile.equippedHammer,
      cx,
      cy,
      1.5,
      getHammerVariant(currentProfile.equippedHammer),
      getUnlockedVisualKeys(currentProfile.equippedHammer)
    );

    els.modalSummary.classList.remove('hidden');
    renderHubScreen();
  }

  // ==================== SHOP MODAL (HAMMERS + ENVIRONMENTS) ====================
  function getShopPreviewStagePoint() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const isNarrow = w < 520;
    return {
      cx: w * 0.5,
      cy: h * 0.46,
      scale: isNarrow ? 1.08 : 1.38,
      spreadX: Math.min(84, Math.round(w * 0.22)),
    };
  }

  function previewHammerSkillFX(hammer, skill, variantId) {
    const { cx, cy, scale, spreadX } = getShopPreviewStagePoint();
    window.SoundFX.playHitMole(hammer.id);
    const isAzurePhoenix = hammer.id === 'phoenix' && variantId === 'azure';
    const isJadePhoenix = hammer.id === 'phoenix' && variantId === 'jade';
    const phoenixTextColor = isAzurePhoenix ? '#bae6fd' : isJadePhoenix ? '#a7f3d0' : '#fef08a';

    switch (skill.id) {
      case 'bubble_cleanse':
        window.FXEngine.spawnHammerEffect('bubble', cx, cy, scale, variantId);
        window.FXEngine.spawnSkillBurst(cx, cy, variantId === 'coral' ? '#fb7185' : '#38bdf8', 'spark');
        window.FXEngine.spawnFloatingText(cx, cy - 42, '🫧 Thanh Tẩy +0.5s!', null, variantId === 'coral' ? '#fecdd3' : '#bae6fd');
        break;
      case 'frost_freeze': {
        const fCol = variantId === 'amethyst' ? '#c084fc' : variantId === 'sakura_ice' ? '#f472b6' : '#38bdf8';
        window.FXEngine.spawnHammerEffect('frost', cx, cy, scale, variantId);
        window.FXEngine.spawnSkillBurst(cx - spreadX * 0.78, cy + 6, fCol, 'freeze');
        window.FXEngine.spawnSkillBurst(cx + spreadX * 0.78, cy + 6, fCol, 'freeze');
        window.FXEngine.spawnFloatingText(cx, cy - 42, '❄️ Đóng Băng +1.2s!', null, fCol);
        break;
      }
      case 'diamond_crit':
        window.FXEngine.spawnHammerEffect('diamond', cx, cy, scale, variantId);
        window.FXEngine.spawnSkillBurst(cx, cy, variantId === 'ruby' ? '#f43f5e' : '#fde047', 'spark');
        window.FXEngine.spawnFloatingText(cx, cy - 42, '💎 Chí Mạng +2 🪙!', null, '#fef08a');
        break;
      case 'diamond_rain': {
        const dCol = variantId === 'ruby' ? '#fb7185' : variantId === 'obsidian' ? '#facc15' : '#38bdf8';
        window.FXEngine.spawnHammerEffect('diamond', cx, cy, scale, variantId);
        window.FXEngine.spawnSkillBurst(cx - spreadX * 0.8, cy - 12, dCol, 'spark');
        setTimeout(() => window.FXEngine.spawnSkillBurst(cx + spreadX * 0.8, cy - 12, '#fde047', 'spark'), 90);
        setTimeout(() => window.FXEngine.spawnSkillBurst(cx, cy + 20, dCol, 'spark'), 170);
        window.FXEngine.spawnFloatingText(cx, cy - 44, '👑 Mưa Ngọc +4 🪙!', 'Combo x5 / x10 / x15...', '#fef08a');
        break;
      }
      case 'thunder_chain': {
        const boltCol = variantId === 'violet' ? '#e879f9' : variantId === 'crimson' ? '#ff4d6d' : '#facc15';
        const txtCol = variantId === 'violet' ? '#f5d0fe' : variantId === 'crimson' ? '#fecdd3' : '#fde047';
        window.FXEngine.spawnHammerEffect('thunder', cx, cy, scale, variantId, 'strike');
        window.FXEngine.spawnSkillLinkBeam(cx, cy, cx - spreadX, cy + 16, boltCol, 'lightning');
        setTimeout(() => window.FXEngine.spawnSkillLinkBeam(cx, cy, cx + spreadX, cy - 14, boltCol, 'lightning'), 80);
        window.FXEngine.spawnFloatingText(cx, cy - 46, '⚡ Thiên Lôi Lan Truyền!', 'Đập lan + 2 HP Trùm', txtCol);
        break;
      }
      case 'thunder_charge': {
        const txtCol = variantId === 'violet' ? '#f5d0fe' : variantId === 'crimson' ? '#fecdd3' : '#bae6fd';
        window.FXEngine.spawnHammerEffect('thunder', cx, cy, scale * 1.04, variantId, 'storm_vortex');
        window.FXEngine.spawnFloatingText(cx, cy - 46, '🌩️ Bão Điện Quang +1.0s!', 'Xoáy điện từ · Giảm ½ choáng', txtCol);
        break;
      }
      case 'rainbow_transmute': {
        const isAurora = variantId === 'aurora';
        const isSunset = variantId === 'sunset';
        window.FXEngine.spawnHammerEffect('rainbow', cx, cy, scale, variantId, 'prism');
        window.FXEngine.spawnSkillLinkBeam(cx, cy, cx + spreadX, cy, isAurora ? '#2dd4bf' : isSunset ? '#fb923c' : '#fde047', 'transmute');
        window.FXEngine.spawnFloatingText(
          cx,
          cy - 44,
          isAurora ? '🌌 Cực Quang Biến Hóa!' : isSunset ? '🌅 Hoàng Hôn Biến Hóa!' : '🌈 Lăng Kính Biến Hóa!',
          'Biến chuột thành Hoàng Kim (+3 🪙)',
          isAurora ? '#99f6e4' : isSunset ? '#fed7aa' : '#fde047'
        );
        break;
      }
      case 'rainbow_banish': {
        const isAurora = variantId === 'aurora';
        const isSunset = variantId === 'sunset';
        window.FXEngine.spawnHammerEffect('rainbow', cx, cy, scale * 1.04, variantId, 'halo');
        window.FXEngine.spawnFloatingText(
          cx,
          cy - 46,
          isAurora ? '🌌 Hào Quang Cực Quang!' : isSunset ? '🌅 Hào Quang Hoàng Hôn!' : '✨ Hào Quang Xua Đuổi!',
          'Xua thú bạn · +2 🪙',
          isAurora ? '#99f6e4' : isSunset ? '#fed7aa' : '#fef08a'
        );
        break;
      }
      case 'phoenix_meteors':
        window.FXEngine.spawnHammerEffect('phoenix', cx, cy, scale, variantId, 'meteors');
        setTimeout(() => {
          window.FXEngine.spawnPhoenixSpreadMeteor(cx - spreadX, cy + 16, scale * 0.72, variantId);
        }, 100);
        setTimeout(() => {
          window.FXEngine.spawnPhoenixSpreadMeteor(cx + spreadX, cy + 12, scale * 0.72, variantId);
        }, 185);
        window.FXEngine.spawnFloatingText(cx, cy - 48, '☄️ Lưu Tinh Vũ!', 'Thiên thạch đập lan 2 chuột · 2 HP Trùm', phoenixTextColor);
        break;
      case 'phoenix_rebirth':
        window.FXEngine.spawnHammerEffect('phoenix', cx, cy, scale * 1.05, variantId, 'rebirth');
        window.FXEngine.spawnFloatingText(cx, cy - 52, '🔥 Phượng Hoàng Niết Bàn!', '+3 🪙 · Đầy Combo · +1s · Xóa phạt', phoenixTextColor);
        break;
      case 'cosmic_galaxy':
        window.FXEngine.spawnHammerEffect('cosmic', cx, cy, scale, variantId, 'galaxy');
        window.FXEngine.spawnSkillBurst(cx + spreadX * 0.9, cy, '#fde047', 'transmute');
        window.FXEngine.spawnFloatingText(cx, cy - 52, '🪐 Thiên Hà Quỹ Đạo!', '+3 🪙 · +1.8s · Hóa Vàng', variantId === 'solar' ? '#ffffff' : '#fef08a');
        break;
      case 'cosmic_blackhole': {
        const isObsCosmic = variantId === 'obsidian';
        const isSolarCosmic = variantId === 'solar';
        window.FXEngine.spawnHammerEffect('cosmic', cx, cy, scale, variantId, 'blackhole');
        setTimeout(() => {
          const pullR = Math.round(spreadX * 0.96);
          window.FXEngine.spawnSkillLinkBeam(cx - pullR, cy - 26, cx, cy, '#fbbf24', 'blackhole');
          window.FXEngine.spawnSkillLinkBeam(cx + pullR, cy + 20, cx, cy, isSolarCosmic ? '#38bdf8' : isObsCosmic ? '#f97316' : '#38bdf8', 'blackhole');
          window.FXEngine.spawnSkillLinkBeam(cx - 20, cy + Math.round(pullR * 0.74), cx, cy, isSolarCosmic ? '#ffffff' : isObsCosmic ? '#fde047' : '#c084fc', 'blackhole');
          window.FXEngine.spawnSkillLinkBeam(cx + 26, cy - Math.round(pullR * 0.7), cx, cy, '#fbbf24', 'blackhole');
        }, 85);
        window.FXEngine.spawnFloatingText(cx, cy - 52, isSolarCosmic ? '☀️ Nhật Thực Hút Sạch!' : '🕳️ Hố Đen Gargantua!', 'Hút sạch chuột trên sân!', isSolarCosmic ? '#ffffff' : '#fef08a');
        break;
      }
      case 'cosmic_supernova':
        window.FXEngine.spawnHammerEffect('cosmic', cx, cy, scale * 1.05, variantId, 'supernova');
        window.FXEngine.spawnFloatingText(cx, cy - 48, '💥 Siêu Tân Tinh x2!', '3 HP Trùm · Xua thú · +1s', '#fef08a');
        break;
      case 'magma_fissure': {
        const mCol = variantId === 'abyss' ? '#22d3ee' : variantId === 'amethyst' ? '#e879f9' : '#f97316';
        window.FXEngine.spawnHammerEffect('magma', cx, cy, scale, variantId, 'fissure');
        window.FXEngine.spawnSkillLinkBeam(cx, cy, cx - spreadX, cy + 16, mCol, 'meteor');
        setTimeout(() => window.FXEngine.spawnSkillLinkBeam(cx, cy, cx + spreadX, cy - 14, mCol, 'meteor'), 80);
        window.FXEngine.spawnFloatingText(cx, cy - 46, '🌋 Địa Chấn +3 🪙!', 'Đập lan 2 chuột · 2 HP Trùm', '#fef08a');
        break;
      }
      case 'magma_cataclysm': {
        const mCol = variantId === 'abyss' ? '#22d3ee' : variantId === 'amethyst' ? '#e879f9' : '#ef4444';
        window.FXEngine.spawnHammerEffect('magma', cx, cy, scale * 1.06, variantId, 'cataclysm');
        window.FXEngine.spawnSkillLinkBeam(cx, cy, cx - spreadX * 0.9, cy - 22, mCol, 'meteor');
        window.FXEngine.spawnSkillLinkBeam(cx, cy, cx + spreadX * 0.9, cy + 20, mCol, 'meteor');
        window.FXEngine.spawnFloatingText(cx, cy - 48, '☄️ Thiên Thạch Hỏa Long!', '2 HP Trùm · Lan 3 chuột · Giải phạt', '#fef08a');
        break;
      }
      case 'magma_breath': {
        const mCol = variantId === 'abyss' ? '#38bdf8' : variantId === 'amethyst' ? '#d946ef' : '#fb923c';
        window.FXEngine.spawnHammerEffect('magma', cx, cy - 6, scale * 1.12, variantId, 'breath');
        window.FXEngine.spawnSkillBurst(cx, cy + 32, mCol, 'gold');
        window.FXEngine.spawnFloatingText(cx, cy + 84, '🐉 Hỏa Long Giáng Thế ×2!', '3 HP Trùm · Diệt sạch chuột & thú · +1s', '#fef08a');
        break;
      }
      default:
        window.FXEngine.spawnHammerEffect(hammer.id, cx, cy, scale, variantId, skill.visualKey || null);
        break;
    }
  }

  function openShop(initialTab = 'hammers') {
    if (!currentProfile) return;
    currentProfile = window.ProfileStorage.getProfile(currentProfile.id) || currentProfile;
    currentShopTab = initialTab;
    selectedShopHammerId = currentProfile.equippedHammer || HAMMERS[0].id;
    selectedShopSeasonId = currentProfile.equippedSeason || SEASONS[0].id;
    previewSkins = {
      bubble: currentProfile.bubbleStyle || 'aqua',
      frost: currentProfile.frostStyle || 'glacier',
      diamond: currentProfile.diamondStyle || 'sapphire',
      rainbow: currentProfile.rainbowStyle || 'prism',
      thunder: currentProfile.thunderStyle || 'storm',
      phoenix: currentProfile.phoenixStyle || 'crimson',
      cosmic: currentProfile.cosmicStyle || 'indigo',
      magma: currentProfile.magmaStyle || 'molten',
    };
    syncShopTabs();
    renderShopContent();
    if (els.shopBodyScroll) els.shopBodyScroll.scrollTop = 0;
    clearTimeout(toastTimeoutId);
    if (els.toast) els.toast.classList.add('hidden');
    els.modalShop.classList.remove('hidden');
  }

  function closeShop() {
    closeShopSkinSheet();
    els.modalShop.classList.add('hidden');
    if (currentProfile) {
      applySeasonTheme(currentProfile.equippedSeason || 'summer');
      syncAllHammerStyleFX();
    }
  }

  function closeShopSkinSheet() {
    if (!els.shopSkinSheet) return;
    els.shopSkinSheet.classList.add('hidden');
    els.shopSkinSheet.innerHTML = '';
  }

  function openShopSkinSheet(h) {
    if (!els.shopSkinSheet || !h || !h.variants || !currentProfile) return;
    const owned = currentProfile.ownedHammers.includes(h.id);
    const ownedSkins = getOwnedHammerSkins(h.id);
    const activeVariantId = previewSkins[h.id] || h.variants[0].id;
    const activeVariant =
      h.variants.find((v) => v.id === activeVariantId) || h.variants[0];
    const extraSkinPrice = h.extraSkinPrice || 800;
    const isViewingLockedSkin = owned && !ownedSkins.includes(activeVariant.id);
    const canAffordExtraSkin = currentProfile.gold >= extraSkinPrice;
    const hammerSkills = Array.isArray(h.skills) ? h.skills : [];

    const defaultVariantId = h.variants[0].id;
    const gridColsClass = h.variants.length >= 3 ? 'cols-3' : 'cols-2';
    const cardsHTML = h.variants
      .map((v) => {
        const isDefault = v.id === defaultVariantId;
        const skinOwned = owned && ownedSkins.includes(v.id);
        const skinLocked = owned ? !skinOwned : !isDefault;
        const isSelected = v.id === activeVariant.id;
        let badgeHTML = '';
        if (skinOwned && isSelected) {
          badgeHTML = `<span class="mini-status status-equipped">✓ Đang chọn</span>`;
        } else if (skinOwned) {
          badgeHTML = `<span class="mini-status status-owned">Đã có</span>`;
        } else if (!owned) {
          badgeHTML = isDefault
            ? `<span class="mini-status status-owned">Mặc định</span>`
            : `<span class="mini-status status-locked">🔒 ${goldCoinHTML()} ${extraSkinPrice}</span>`;
        } else {
          badgeHTML = `<span class="mini-status ${canAffordExtraSkin ? 'status-afford' : 'status-locked'}">🔒 ${goldCoinHTML()} ${extraSkinPrice}</span>`;
        }
        return `
          <button type="button" class="skin-sheet-card ${isSelected ? 'selected' : ''} ${skinLocked ? 'locked' : ''}" data-sheet-variant="${v.id}">
            <div class="skin-sheet-art" style="background:${v.badgeBg}">
              ${window.GameSprites.getHammerSVG(h.id, '', v.id)}
            </div>
            <strong class="skin-sheet-name">${v.label}</strong>
            ${badgeHTML}
          </button>
        `;
      })
      .join('');

    let footerHTML = '';
    if (isViewingLockedSkin) {
      footerHTML = `
        <div class="skin-sheet-footer">
          <button type="button" class="btn ${canAffordExtraSkin ? 'btn-gold' : 'btn-soft'} btn-sheet-buy-skin btn-sheet-buy-stacked" data-skin="${activeVariant.id}" ${canAffordExtraSkin ? '' : 'disabled'}>
            <span class="sheet-buy-label">Mở khóa ${activeVariant.label}</span>
            <span class="sheet-buy-price">${goldCoinHTML()} ${extraSkinPrice}</span>
          </button>
        </div>
      `;
    } else if (!owned) {
      footerHTML = `<div class="skin-sheet-hint">Mở khóa búa ${h.shortName} trước để nhận skin mặc định • Skin khác: ${extraSkinPrice} vàng</div>`;
    }

    els.shopSkinSheet.innerHTML = `
      <div class="skin-sheet-backdrop" data-close-skin-sheet="1"></div>
      <div class="skin-sheet-panel">
        <div class="skin-sheet-header">
          <div class="sheet-title-wrap">
            <h3>Skin ${h.shortName}</h3>
            <span class="pill-badge">${owned ? ownedSkins.length : 0}/${h.variants.length}</span>
          </div>
          <button type="button" class="btn-icon-close" data-close-skin-sheet="1" aria-label="Đóng danh sách skin">✕</button>
        </div>
        <div class="skin-sheet-grid ${gridColsClass}">
          ${cardsHTML}
        </div>
        ${footerHTML}
      </div>
    `;

    els.shopSkinSheet.classList.remove('hidden');

    els.shopSkinSheet.querySelectorAll('[data-close-skin-sheet]').forEach((el) => {
      el.addEventListener('click', () => {
        window.SoundFX.playClick();
        closeShopSkinSheet();
      });
    });

    els.shopSkinSheet.querySelectorAll('[data-sheet-variant]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextStyle = btn.dataset.sheetVariant;
        previewSkins[h.id] = nextStyle;
        const ownsNext = owned && ownedSkins.includes(nextStyle);
        if (ownsNext) {
          const res = window.ProfileStorage.equipHammerSkin(currentProfile.id, h.id, nextStyle);
          if (res.ok) {
            currentProfile = res.profile;
            applyHammerStyleFX(h.id, nextStyle);
          }
        }
        window.SoundFX.playHitMole(h.id);
        const { cx, cy, scale } = getShopPreviewStagePoint();
        const previewKeys = owned ? getUnlockedVisualKeys(h.id) : (hammerSkills[0]?.visualKey || null);
        renderShopContent();
        renderHubScreen();
        openShopSkinSheet(h);
        window.FXEngine.spawnHammerEffect(h.id, cx, cy, scale, nextStyle, previewKeys);
      });
    });

    const buySkinBtn = els.shopSkinSheet.querySelector('.btn-sheet-buy-skin');
    if (buySkinBtn) {
      buySkinBtn.addEventListener('click', (e) => {
        const targetSkin = buySkinBtn.dataset.skin;
        const res = window.ProfileStorage.buyHammerSkin(currentProfile.id, h.id, targetSkin);
        if (!res.ok) return;
        currentProfile = res.profile;
        previewSkins[h.id] = targetSkin;
        applyHammerStyleFX(h.id, targetSkin);
        window.SoundFX.playBuySuccess();
        const rect = e.currentTarget.getBoundingClientRect();
        window.FXEngine.spawnHammerEffect(
          h.id,
          rect.left + rect.width / 2,
          rect.top,
          1.35,
          targetSkin,
          getUnlockedVisualKeys(h.id)
        );
        renderShopContent();
        renderHubScreen();
        openShopSkinSheet(h);
      });
    }
  }

  function syncShopTabs() {
    const isHammers = currentShopTab === 'hammers';
    const isSeasons = currentShopTab === 'seasons';
    const isCharms = currentShopTab === 'charms';
    els.tabShopHammers.classList.toggle('active', isHammers);
    els.tabShopHammers.setAttribute('aria-selected', String(isHammers));
    els.tabShopSeasons.classList.toggle('active', isSeasons);
    els.tabShopSeasons.setAttribute('aria-selected', String(isSeasons));
    if (els.tabShopCharms) {
      els.tabShopCharms.classList.toggle('active', isCharms);
      els.tabShopCharms.setAttribute('aria-selected', String(isCharms));
    }
  }

  function hammerHasAffordableAction(h) {
    if (!currentProfile) return false;
    const owned = currentProfile.ownedHammers.includes(h.id);
    if (!owned) return currentProfile.gold >= h.price;
    if (h.variants) {
      const ownedSkins = getOwnedHammerSkins(h.id);
      if (ownedSkins.length < h.variants.length && currentProfile.gold >= (h.extraSkinPrice || 800)) {
        return true;
      }
    }
    const unlocked = new Set(getUnlockedHammerSkillIds(h.id));
    return getHammerSkills(h.id).some(
      (sk) => sk.price > 0 && !unlocked.has(sk.id) && currentProfile.gold >= sk.price
    );
  }

  function renderShopContent() {
    els.shopGold.textContent = currentProfile.gold;
    els.shopGrid.innerHTML = '';

    if (currentShopTab === 'seasons') {
      renderSeasonShopItems();
      return;
    }
    if (currentShopTab === 'charms') {
      renderCharmShopItems();
      return;
    }

    els.shopGrid.className = 'shop-grid shop-grid-hammers';
    if (!HAMMERS.some((h) => h.id === selectedShopHammerId)) {
      selectedShopHammerId = currentProfile.equippedHammer || HAMMERS[0].id;
    }

    HAMMERS.forEach((h) => {
      const owned = currentProfile.ownedHammers.includes(h.id);
      const equipped = currentProfile.equippedHammer === h.id;
      const isSelected = selectedShopHammerId === h.id;
      const canAfford = currentProfile.gold >= h.price;
      const hasActionDot = hammerHasAffordableAction(h);

      const activeVariantId = h.variants ? (previewSkins[h.id] || h.variants[0].id) : null;
      const activeVariant = h.variants
        ? h.variants.find((v) => v.id === activeVariantId) || h.variants[0]
        : null;
      const stageBg = activeVariant ? activeVariant.badgeBg : h.badgeBg;
      const hammerSkills = Array.isArray(h.skills) ? h.skills : [];
      const unlockedCount = owned ? getUnlockedHammerSkillIds(h.id).length : 0;

      let statusHTML = '';
      if (equipped) {
        statusHTML = `<span class="mini-status status-equipped">✓ Dùng</span>`;
      } else if (owned) {
        statusHTML = `<span class="mini-status status-owned">Đã có</span>`;
      } else {
        statusHTML = `<span class="mini-status ${canAfford ? 'status-afford' : 'status-locked'}">${goldCoinHTML()} ${h.price}</span>`;
      }

      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className =
        'shop-mini-card shop-mini-hammer' +
        (equipped ? ' equipped' : '') +
        (isSelected ? ' selected' : '') +
        (!owned ? ' unowned' : '');
      tile.dataset.id = h.id;
      tile.innerHTML = `
        ${hasActionDot ? '<span class="mini-afford-dot" title="Đủ vàng mua / nâng cấp!"></span>' : ''}
        ${hammerSkills.length > 0 ? `<span class="mini-skill-chip">⚔️${owned ? `${unlockedCount}/${hammerSkills.length}` : hammerSkills.length}</span>` : ''}
        <div class="mini-hammer-art" style="background:${stageBg}">
          ${window.GameSprites.getHammerSVG(h.id, '', activeVariantId)}
        </div>
        <strong class="mini-card-name">${h.shortName}</strong>
        ${statusHTML}
      `;

      tile.addEventListener('click', () => {
        window.SoundFX.playClick();
        closeShopSkinSheet();
        selectedShopHammerId = h.id;
        els.shopGrid.querySelectorAll('.shop-mini-card').forEach((el) => {
          el.classList.toggle('selected', el.dataset.id === h.id);
        });
        renderShopHammerInspector(h);
      });

      els.shopGrid.appendChild(tile);
    });

    const activeHammer = getHammer(selectedShopHammerId);
    renderShopHammerInspector(activeHammer);
  }

  function renderShopHammerInspector(h) {
    if (!els.shopInspector || !h || !currentProfile) return;
    const owned = currentProfile.ownedHammers.includes(h.id);
    const equipped = currentProfile.equippedHammer === h.id;
    const canAfford = currentProfile.gold >= h.price;

    const ownedSkins = h.variants ? getOwnedHammerSkins(h.id) : [];
    const activeVariantId = h.variants ? (previewSkins[h.id] || h.variants[0].id) : null;
    const activeVariant = h.variants
      ? h.variants.find((v) => v.id === activeVariantId) || h.variants[0]
      : null;
    const stageBg = activeVariant ? activeVariant.badgeBg : h.badgeBg;
    const extraSkinPrice = h.extraSkinPrice || 800;
    const isViewingLockedSkin =
      Boolean(h.variants) && owned && !ownedSkins.includes(activeVariant.id);
    const canAffordExtraSkin = currentProfile.gold >= extraSkinPrice;

    let actionBtnHTML = '';
    if (isViewingLockedSkin) {
      actionBtnHTML = `<button class="btn ${canAffordExtraSkin ? 'btn-gold' : 'btn-soft'} btn-buy-skin" data-skin="${activeVariant.id}" ${canAffordExtraSkin ? '' : 'disabled'}>${goldCoinHTML()} Mua skin (${extraSkinPrice})</button>`;
    } else if (equipped) {
      actionBtnHTML = `<button class="btn btn-play" disabled>✅ Đang dùng</button>`;
    } else if (owned) {
      actionBtnHTML = `<button class="btn btn-primary btn-equip" data-id="${h.id}">Trang bị</button>`;
    } else {
      actionBtnHTML = `<button class="btn ${canAfford ? 'btn-gold' : 'btn-soft'} btn-buy" data-id="${h.id}" ${canAfford ? '' : 'disabled'}>${goldCoinHTML()} Mua (${h.price})</button>`;
    }

    const hasAffordableSkin =
      Boolean(h.variants) &&
      owned &&
      ownedSkins.length < h.variants.length &&
      canAffordExtraSkin;

    const skinIconTriggerHTML = h.variants
      ? `<button type="button" class="btn-skin-trigger" title="Đổi skin ${h.shortName}" aria-label="Mở danh sách skin ${h.shortName}">
          ${hasAffordableSkin ? '<span class="skin-trigger-dot" title="Đủ vàng mở skin mới!"></span>' : ''}
          <span class="skin-trigger-info">
            <span class="skin-trigger-label">${activeVariant.label}</span>
            <span class="skin-trigger-count">${owned ? ownedSkins.length : 0}/${h.variants.length} ▾</span>
          </span>
        </button>`
      : '';

    const hammerSkills = Array.isArray(h.skills) ? h.skills : [];
    const unlockedSkillIds = new Set(getUnlockedHammerSkillIds(h.id));
    const skillsHTML =
      hammerSkills.length > 0
        ? `<div class="inspector-skills-list">
            ${hammerSkills
              .map((sk) => {
                const isUnlocked = owned && unlockedSkillIds.has(sk.id);
                const canAffordSkill = owned && !isUnlocked && currentProfile.gold >= sk.price;
                let rightHTML = '';
                if (!owned) {
                  rightHTML =
                    sk.price === 0
                      ? `<span class="skill-pill skill-pill-free">🎁 Kèm</span>`
                      : `<span class="skill-pill skill-pill-locked">🔒 +${sk.price} 🪙</span>`;
                } else if (isUnlocked) {
                  rightHTML = `<span class="skill-pill skill-pill-owned">✓ Đã mở</span>`;
                } else {
                  rightHTML = `<button type="button" class="btn-buy-skill ${canAffordSkill ? 'affordable' : ''}" data-hammer="${h.id}" data-skill="${sk.id}" ${canAffordSkill ? '' : 'disabled'}>${goldCoinHTML()} ${sk.price}</button>`;
                }
                const previewSkillBtn = `<button type="button" class="btn-preview-skill" data-hammer="${h.id}" data-skill-id="${sk.id}" title="Xem thử hiệu ứng ${sk.name}">✨</button>`;
                return `
                  <div class="skill-row ${isUnlocked ? 'unlocked' : ''}">
                    <div class="skill-row-top">
                      <strong class="skill-name">${sk.name}</strong>
                      <div class="skill-row-actions">
                        ${previewSkillBtn}
                        ${withGoldCoin(rightHTML)}
                      </div>
                    </div>
                    <div class="skill-desc">${withGoldCoin(sk.shortDesc)}</div>
                  </div>
                `;
              })
              .join('')}
          </div>`
        : `<p class="inspector-desc-line">✨ ${h.effectLabel} • ${h.description}</p>`;

    els.shopInspector.innerHTML = `
      <div class="inspector-top">
        <div class="inspector-art-mini" style="background:${stageBg}">
          ${window.GameSprites.getHammerSVG(h.id, '', activeVariantId)}
        </div>
        <div class="inspector-meta">
          <div class="inspector-title">${h.name}</div>
          <div class="inspector-sub-price" style="color:${owned ? '#16a34a' : '#b45309'}">
            ${owned ? 'Đã sở hữu' : h.price === 0 ? 'Miễn phí' : `${goldCoinHTML()} ${h.price} vàng`}
          </div>
        </div>
        ${skinIconTriggerHTML}
      </div>
      <div class="inspector-body-scroll">
        ${skillsHTML}
      </div>
      <div class="inspector-footer-actions">
        <button type="button" class="btn btn-preview-fx" data-preview="${h.id}" title="Xem thử hiệu ứng đập">Thử ✨</button>
        ${actionBtnHTML}
      </div>
    `;

    const skinTriggerBtn = els.shopInspector.querySelector('.btn-skin-trigger');
    if (skinTriggerBtn) {
      skinTriggerBtn.addEventListener('click', () => {
        window.SoundFX.playClick();
        openShopSkinSheet(h);
      });
    }

    els.shopInspector.querySelectorAll('.btn-buy-skill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetHammerId = btn.dataset.hammer;
        const targetSkillId = btn.dataset.skill;
        const res = window.ProfileStorage.buyHammerSkill(currentProfile.id, targetHammerId, targetSkillId);
        if (!res.ok) return;
        currentProfile = res.profile;
        const boughtSkill = hammerSkills.find((s) => s.id === targetSkillId);
        window.SoundFX.playBuySuccess();
        if (boughtSkill) {
          previewHammerSkillFX(h, boughtSkill, activeVariantId);
        }
        renderShopContent();
        renderHubScreen();
      });
    });

    els.shopInspector.querySelectorAll('.btn-preview-skill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sk = hammerSkills.find((s) => s.id === btn.dataset.skillId);
        if (!sk) return;
        previewHammerSkillFX(h, sk, activeVariantId);
      });
    });

    if (h.variants) {
      els.shopInspector.querySelectorAll('.variant-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          const nextStyle = pill.dataset.variant;
          previewSkins[h.id] = nextStyle;
          const ownsNext = owned && ownedSkins.includes(nextStyle);
          if (ownsNext) {
            const res = window.ProfileStorage.equipHammerSkin(currentProfile.id, h.id, nextStyle);
            if (res.ok) {
              currentProfile = res.profile;
              applyHammerStyleFX(h.id, nextStyle);
            }
          }
          window.SoundFX.playHitMole(h.id);
          const { cx, cy, scale } = getShopPreviewStagePoint();
          const previewKeys = owned ? getUnlockedVisualKeys(h.id) : (hammerSkills[0]?.visualKey || null);
          renderShopContent();
          renderHubScreen();
          window.FXEngine.spawnHammerEffect(h.id, cx, cy, scale, nextStyle, previewKeys);
        });
      });
    }

    const buySkinBtn = els.shopInspector.querySelector('.btn-buy-skin');
    if (buySkinBtn) {
      buySkinBtn.addEventListener('click', (e) => {
        const targetSkin = buySkinBtn.dataset.skin;
        const res = window.ProfileStorage.buyHammerSkin(currentProfile.id, h.id, targetSkin);
        if (!res.ok) return;
        currentProfile = res.profile;
        previewSkins[h.id] = targetSkin;
        applyHammerStyleFX(h.id, targetSkin);
        window.SoundFX.playBuySuccess();
        const rect = e.currentTarget.getBoundingClientRect();
        window.FXEngine.spawnHammerEffect(
          h.id,
          rect.left + rect.width / 2,
          rect.top,
          1.35,
          targetSkin,
          getUnlockedVisualKeys(h.id)
        );
        renderShopContent();
        renderHubScreen();
      });
    }

    const buyBtn = els.shopInspector.querySelector('.btn-buy');
    if (buyBtn) {
      buyBtn.addEventListener('click', (e) => {
        const initialSkin = h.variants ? h.variants[0].id : null;
        const res = window.ProfileStorage.buyHammer(currentProfile.id, h.id, initialSkin);
        if (!res.ok) return;
        currentProfile = res.profile;
        const activeSkin = getHammerVariant(h.id);
        if (h.variants && activeSkin) {
          previewSkins[h.id] = activeSkin;
          applyHammerStyleFX(h.id, activeSkin);
        }
        window.SoundFX.playBuySuccess();
        const rect = e.currentTarget.getBoundingClientRect();
        window.FXEngine.spawnHammerEffect(
          h.id,
          rect.left + rect.width / 2,
          rect.top,
          1.35,
          activeSkin,
          getUnlockedVisualKeys(h.id)
        );
        renderShopContent();
        renderHubScreen();
      });
    }

    const equipBtn = els.shopInspector.querySelector('.btn-equip');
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
            getHammerVariant(h.id),
            getUnlockedVisualKeys(h.id)
          );
          renderShopContent();
          renderHubScreen();
        }
      });
    }

    els.shopInspector.querySelector('.btn-preview-fx').addEventListener('click', () => {
      const { cx, cy, scale } = getShopPreviewStagePoint();
      window.SoundFX.playHitMole(h.id);
      const previewKeys = owned ? getUnlockedVisualKeys(h.id) : (hammerSkills[0]?.visualKey || null);
      window.FXEngine.spawnHammerEffect(h.id, cx, cy, scale, activeVariantId, previewKeys);
    });
  }

  function renderSeasonShopItems() {
    els.shopGrid.className = 'shop-grid shop-grid-seasons';
    if (!SEASONS.some((s) => s.id === selectedShopSeasonId)) {
      selectedShopSeasonId = currentProfile.equippedSeason || SEASONS[0].id;
    }

    SEASONS.forEach((s) => {
      const owned = currentProfile.ownedSeasons.includes(s.id);
      const equipped = currentProfile.equippedSeason === s.id;
      const isSelected = selectedShopSeasonId === s.id;
      const canAfford = currentProfile.gold >= s.price;
      const eff = s.effect || {};

      let statusHTML = '';
      if (equipped) {
        statusHTML = `<span class="mini-status status-equipped">✓ Dùng</span>`;
      } else if (owned) {
        statusHTML = `<span class="mini-status status-owned">Đã có</span>`;
      } else {
        statusHTML = `<span class="mini-status ${canAfford ? 'status-afford' : 'status-locked'}">${goldCoinHTML()} ${s.price}</span>`;
      }

      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className =
        'shop-mini-card shop-mini-season' +
        (equipped ? ' equipped' : '') +
        (isSelected ? ' selected' : '') +
        (!owned ? ' unowned' : '');
      tile.dataset.id = s.id;
      tile.innerHTML = `
        ${!owned && canAfford ? '<span class="mini-afford-dot" title="Đủ vàng mở khóa!"></span>' : ''}
        <div class="mini-season-banner" style="background:${s.previewBg}">
          ${window.GameEnvironments ? window.GameEnvironments.getShopBannerSVG(s.id) : ''}
          ${statusHTML}
        </div>
        <div class="mini-season-meta">
          <strong class="mini-card-name">${s.shortName}</strong>
          <span class="mini-season-badge">${withGoldCoin(eff.badge || 'Chuẩn')}</span>
        </div>
      `;

      tile.addEventListener('click', () => {
        window.SoundFX.playClick();
        selectedShopSeasonId = s.id;
        els.shopGrid.querySelectorAll('.shop-mini-card').forEach((el) => {
          el.classList.toggle('selected', el.dataset.id === s.id);
        });
        renderShopSeasonInspector(s);
      });

      els.shopGrid.appendChild(tile);
    });

    const activeSeason = getSeason(selectedShopSeasonId);
    renderShopSeasonInspector(activeSeason);
  }

  function openShopMapSkinSheet(s, previewSkinId) {
    if (!els.shopSkinSheet || !s || !Array.isArray(s.sceneSkins) || !currentProfile) return;
    const owned = currentProfile.ownedSeasons.includes(s.id);
    const ownedSkins = owned && Array.isArray(currentProfile.ownedMapSkins?.[s.id])
      ? currentProfile.ownedMapSkins[s.id]
      : [];
    const activeSkinId = previewSkinId || getMapSkinStyle(s.id);
    const activeSkinObj = s.sceneSkins.find((sk) => sk.id === activeSkinId) || s.sceneSkins[0];
    const nightPrice = s.extraScenePrice || 1500;
    const canAffordNight = owned && currentProfile.gold >= nightPrice;
    const isViewingLockedSkin = owned && !ownedSkins.includes(activeSkinObj.id);

    const cardsHTML = s.sceneSkins
      .map((sk) => {
        const isOwnedSkin = owned && ownedSkins.includes(sk.id);
        const isSelected = sk.id === activeSkinObj.id;
        let badgeHTML = '';
        if (isOwnedSkin && isSelected) {
          badgeHTML = `<span class="mini-status status-equipped">✓ Đang chọn</span>`;
        } else if (isOwnedSkin) {
          badgeHTML = `<span class="mini-status status-owned">Đã có</span>`;
        } else if (!owned) {
          badgeHTML = `<span class="mini-status status-locked">🔒 Mở bản đồ</span>`;
        } else {
          badgeHTML = `<span class="mini-status ${canAffordNight ? 'status-afford' : 'status-locked'}">🔒 ${goldCoinHTML()} ${nightPrice}</span>`;
        }
        return `
          <button type="button" class="skin-sheet-card ${isSelected ? 'selected' : ''} ${!isOwnedSkin ? 'locked' : ''}" data-map-sheet-skin="${sk.id}">
            <div class="skin-sheet-map-art" style="background:${sk.badgeBg}">
              ${window.GameEnvironments ? window.GameEnvironments.getShopBannerSVG(s.id) : ''}
              ${sk.id === 'night' ? '<span class="skin-sheet-night-tag">✨ Đêm</span>' : ''}
            </div>
            <strong class="skin-sheet-name">${sk.label}</strong>
            ${badgeHTML}
          </button>
        `;
      })
      .join('');

    let footerHTML = '';
    if (isViewingLockedSkin) {
      footerHTML = `
        <div class="skin-sheet-footer">
          <button type="button" class="btn ${canAffordNight ? 'btn-gold' : 'btn-soft'} btn-sheet-buy-map-skin btn-sheet-buy-stacked" data-skin="${activeSkinObj.id}" ${canAffordNight ? '' : 'disabled'}>
            <span class="sheet-buy-label">Mở khóa ${activeSkinObj.label}</span>
            <span class="sheet-buy-price">${goldCoinHTML()} ${nightPrice}</span>
          </button>
        </div>
      `;
    } else if (!owned) {
      footerHTML = `<div class="skin-sheet-hint">Mở khóa bản đồ ${s.shortName} trước để sở hữu khung cảnh Đêm (${nightPrice} vàng)</div>`;
    }

    els.shopSkinSheet.innerHTML = `
      <div class="skin-sheet-backdrop" data-close-skin-sheet="1"></div>
      <div class="skin-sheet-panel">
        <div class="skin-sheet-header">
          <div class="sheet-title-wrap">
            <h3>Khung Cảnh ${s.shortName}</h3>
            <span class="pill-badge">${owned ? ownedSkins.length : 0}/${s.sceneSkins.length}</span>
          </div>
          <button type="button" class="btn-icon-close" data-close-skin-sheet="1" aria-label="Đóng khung cảnh">✕</button>
        </div>
        <div class="skin-sheet-grid cols-2">
          ${cardsHTML}
        </div>
        ${footerHTML}
      </div>
    `;
    els.shopSkinSheet.classList.remove('hidden');

    els.shopSkinSheet.querySelectorAll('[data-close-skin-sheet]').forEach((el) => {
      el.addEventListener('click', () => {
        window.SoundFX.playClick();
        closeShopSkinSheet();
      });
    });

    els.shopSkinSheet.querySelectorAll('[data-map-sheet-skin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const skinId = btn.dataset.mapSheetSkin;
        if (!owned) {
          window.SoundFX.playClick();
          applySeasonTheme(s.id, skinId);
          openShopMapSkinSheet(s, skinId);
          return;
        }
        if (ownedSkins.includes(skinId)) {
          const res = window.ProfileStorage.equipMapSkin(currentProfile.id, s.id, skinId);
          if (res.ok) {
            currentProfile = res.profile;
            window.SoundFX.playClick();
            applySeasonTheme(s.id, skinId);
            renderShopContent();
            renderHubScreen();
            openShopMapSkinSheet(s, skinId);
          }
          return;
        }
        // Locked skin: preview only (never auto-buy on card tap)
        window.SoundFX.playClick();
        applySeasonTheme(s.id, skinId);
        openShopMapSkinSheet(s, skinId);
      });
    });

    const buyMapSkinBtn = els.shopSkinSheet.querySelector('.btn-sheet-buy-map-skin');
    if (buyMapSkinBtn) {
      buyMapSkinBtn.addEventListener('click', () => {
        const targetSkin = buyMapSkinBtn.dataset.skin;
        const res = window.ProfileStorage.buyMapSkin(currentProfile.id, s.id, targetSkin);
        if (!res.ok) return;
        currentProfile = res.profile;
        window.SoundFX.playBuySuccess();
        applySeasonTheme(s.id, targetSkin);
        renderShopContent();
        renderHubScreen();
        openShopMapSkinSheet(s, targetSkin);
      });
    }
  }

  function openMapPreviewSheet(s, initialSkinId = null) {
    if (!els.shopSkinSheet || !s || !currentProfile) return;
    const hasNight = Array.isArray(s.sceneSkins) && s.sceneSkins.some((sk) => sk.id === 'night');
    const hasPack = Boolean(s.critterPack);
    let previewSkin = initialSkinId || getMapSkinStyle(s.id);
    if (!hasNight) previewSkin = 'day';
    let previewUsePack = hasPack;
    let previewEventOn = false;

    function renderPreview() {
      const isNight = previewSkin === 'night' && hasNight;
      const themePack = previewUsePack && hasPack ? s.critterPack.id : null;
      const sampleCritters = ['mole', 'special_mole', 'bear'];
      const slotPositions = [
        { left: '22%', top: '62%' },
        { left: '52%', top: '76%' },
        { left: '79%', top: '58%' },
      ];

      const holesHTML = sampleCritters
        .map((cId, idx) => {
          const pos = slotPositions[idx];
          return `
            <div class="map-preview-slot" style="left:${pos.left};top:${pos.top};">
              <div class="bush-back-wrap">${window.GameSprites.getBushBackSVG(idx, s.id)}</div>
              <div class="critter-stage">
                <div class="critter-wrap">
                  ${window.GameSprites.getCritterSVG(cId, false, themePack ? { themePack } : null)}
                </div>
              </div>
              <div class="bush-front">${window.GameSprites.getBushFrontSVG(idx, s.id)}</div>
            </div>
          `;
        })
        .join('');

      let eventOverlayHTML = '';
      if (previewEventOn && s.event) {
        const evId = s.event.id;
        let inner = '<div class="heat-veil"></div>';
        if (evId === 'sandstorm') {
          inner = '<div class="storm-veil"></div><div class="storm-streak s1"></div><div class="storm-streak s2"></div>';
        } else if (evId === 'lunar_eclipse') {
          inner = '<div class="eclipse-veil"></div>';
        } else if (evId === 'frost_snap') {
          inner = '<div class="frost-veil"></div><div class="frost-flurry"></div>';
        } else if (evId === 'leaf_vortex') {
          inner = '<div class="leaf-veil"></div><div class="leaf-gust g1">🍁</div><div class="leaf-gust g2">🍂</div>';
        } else if (evId === 'petal_gust') {
          inner = '<div class="petal-veil"></div><div class="petal-gust p1">🌸</div><div class="petal-gust p2">🌸</div>';
        } else if (evId === 'tidal_surge') {
          inner = '<div class="tidal-veil"></div>';
        } else if (evId === 'golden_swarm') {
          inner = '<div class="golden-veil"></div>';
        }
        eventOverlayHTML = `<div class="env-event-layer active event-${evId}" style="--spot-x:52%;--spot-y:66%;">${inner}</div>`;
      }

      const controls = [];
      if (hasNight) {
        const dayObj = s.sceneSkins.find((sk) => sk.id === 'day');
        const nightObj = s.sceneSkins.find((sk) => sk.id === 'night');
        controls.push(`
          <button type="button" class="preview-toggle-pill ${!isNight ? 'active' : ''}" data-prev-skin="day">${dayObj ? dayObj.label : '☀️ Ngày'}</button>
          <button type="button" class="preview-toggle-pill ${isNight ? 'active' : ''}" data-prev-skin="night">${nightObj ? nightObj.label : '🌌 Đêm'}</button>
        `);
      }
      if (hasPack) {
        controls.push(`
          <button type="button" class="preview-toggle-pill ${previewUsePack ? 'active' : ''}" data-prev-pack="1">${s.critterPack.name}: ${previewUsePack ? 'Bật' : 'Tắt'}</button>
        `);
      }
      if (s.event) {
        controls.push(`
          <button type="button" class="preview-toggle-pill ${previewEventOn ? 'active' : ''}" data-prev-event="1">⚡ Sự kiện: ${previewEventOn ? 'Đang bật' : 'Xem thử'}</button>
        `);
      }

      els.shopSkinSheet.innerHTML = `
        <div class="skin-sheet-backdrop" data-close-skin-sheet="1"></div>
        <div class="skin-sheet-panel map-preview-panel">
          <div class="skin-sheet-header">
            <div class="sheet-title-wrap">
              <h3>${s.icon} Xem trước: ${s.shortName}</h3>
              <span class="pill-badge">${isNight ? '🌌 Đêm' : '☀️ Ngày'}</span>
            </div>
            <button type="button" class="btn-icon-close" data-close-skin-sheet="1" aria-label="Đóng xem trước">✕</button>
          </div>
          <div class="map-preview-stage ${isNight ? 'is-night' : ''}">
            <div class="board-scene-layer">${window.GameEnvironments ? window.GameEnvironments.getBoardBackgroundSVG(s.id) : ''}</div>
            <div class="board-night-layer">${isNight && window.GameEnvironments ? window.GameEnvironments.getNightBoardOverlaySVG(s.id) : ''}</div>
            ${holesHTML}
            ${eventOverlayHTML}
          </div>
          ${controls.length > 0 ? `<div class="map-preview-controls">${controls.join('')}</div>` : ''}
          <div class="map-preview-caption">${withGoldCoin(s.effect?.buffText || s.description)}</div>
        </div>
      `;

      els.shopSkinSheet.classList.remove('hidden');

      els.shopSkinSheet.querySelectorAll('[data-close-skin-sheet]').forEach((el) => {
        el.addEventListener('click', () => {
          window.SoundFX.playClick();
          closeShopSkinSheet();
        });
      });

      els.shopSkinSheet.querySelectorAll('[data-prev-skin]').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.SoundFX.playClick();
          previewSkin = btn.dataset.prevSkin;
          applySeasonTheme(s.id, previewSkin);
          renderPreview();
        });
      });

      const packToggle = els.shopSkinSheet.querySelector('[data-prev-pack]');
      if (packToggle) {
        packToggle.addEventListener('click', () => {
          window.SoundFX.playClick();
          previewUsePack = !previewUsePack;
          renderPreview();
        });
      }

      const evToggle = els.shopSkinSheet.querySelector('[data-prev-event]');
      if (evToggle) {
        evToggle.addEventListener('click', () => {
          window.SoundFX.playClick();
          previewEventOn = !previewEventOn;
          renderPreview();
        });
      }
    }

    applySeasonTheme(s.id, previewSkin);
    renderPreview();
  }

  function renderShopSeasonInspector(s) {
    if (!els.shopInspector || !s || !currentProfile) return;
    const owned = currentProfile.ownedSeasons.includes(s.id);
    const equipped = currentProfile.equippedSeason === s.id;
    const canAfford = currentProfile.gold >= s.price;

    let actionBtnHTML = '';
    if (equipped) {
      actionBtnHTML = `<button class="btn btn-play" disabled>✅ Đang dùng</button>`;
    } else if (owned) {
      actionBtnHTML = `<button class="btn btn-primary btn-equip-season" data-season="${s.id}">Áp dụng</button>`;
    } else {
      actionBtnHTML = `<button class="btn ${canAfford ? 'btn-gold' : 'btn-soft'} btn-buy-season" data-season="${s.id}" ${canAfford ? '' : 'disabled'}>${goldCoinHTML()} Mua (${s.price})</button>`;
    }

    // Top-right Skin Trigger pill next to Map Title (exact same pattern as Hammer Skins!)
    let mapSkinTriggerHTML = '';
    if (Array.isArray(s.sceneSkins) && s.sceneSkins.length > 1) {
      const ownedSkins = owned && Array.isArray(currentProfile.ownedMapSkins?.[s.id])
        ? currentProfile.ownedMapSkins[s.id]
        : [];
      const curSkinId = getMapSkinStyle(s.id);
      const curSkinObj = s.sceneSkins.find((sk) => sk.id === curSkinId) || s.sceneSkins[0];
      const nightPrice = s.extraScenePrice || 1500;
      const hasAffordableSkin = owned && ownedSkins.length < s.sceneSkins.length && currentProfile.gold >= nightPrice;
      mapSkinTriggerHTML = `
        <button type="button" class="btn-skin-trigger btn-map-skin-trigger" title="Đổi khung cảnh ${s.shortName}" aria-label="Mở khung cảnh ${s.shortName}">
          ${hasAffordableSkin ? '<span class="skin-trigger-dot" title="Đủ vàng mở khung cảnh mới!"></span>' : ''}
          <span class="skin-trigger-info">
            <span class="skin-trigger-label">${curSkinObj.label}</span>
            <span class="skin-trigger-count">${owned ? ownedSkins.length : 0}/${s.sceneSkins.length} ▾</span>
          </span>
        </button>
      `;
    }

    // Compact Native Critter Pack strip (fits cleanly without scrolling!)
    let critterPackHTML = '';
    if (s.critterPack) {
      const packOwned =
        owned &&
        Array.isArray(currentProfile.ownedMapCritterPacks) &&
        currentProfile.ownedMapCritterPacks.includes(s.id);
      const packEnabled = packOwned && currentProfile.activeMapCritterPacks?.[s.id] !== false;
      const canAffordPack = owned && currentProfile.gold >= s.critterPack.price;
      const previewOrder = ['mole', 'special_mole', 'bear', 'sparrow', 'hedgehog', 'bee'];
      const previewStrip = previewOrder
        .map(
          (cId) => `
            <div class="map-pack-preview-item" title="${s.critterPack.names?.[cId]?.name || ''}">
              <div class="map-pack-preview-svg">${window.GameSprites.getCritterSVG(cId, false, { themePack: s.critterPack.id })}</div>
            </div>
          `
        )
        .join('');
      let packBtnHTML = '';
      if (!owned) {
        packBtnHTML = `<button type="button" class="btn btn-soft btn-xs" disabled>🔒 Cần mở map</button>`;
      } else if (packOwned) {
        packBtnHTML = `<button type="button" class="btn ${packEnabled ? 'btn-play' : 'btn-soft'} btn-xs btn-toggle-map-pack">${packEnabled ? '✓ Đang bật' : 'Bật thú'}</button>`;
      } else {
        packBtnHTML = `<button type="button" class="btn ${canAffordPack ? 'btn-gold' : 'btn-soft'} btn-xs btn-buy-map-pack" ${canAffordPack ? '' : 'disabled'}>${goldCoinHTML()} ${s.critterPack.price}</button>`;
      }
      critterPackHTML = `
        <div class="map-addon-card">
          <div class="map-addon-head">
            <span class="map-addon-title">${s.critterPack.name}</span>
            ${packBtnHTML}
          </div>
          <div class="map-pack-preview-strip">${previewStrip}</div>
        </div>
      `;
    }

    els.shopInspector.innerHTML = `
      <div class="inspector-top">
        <div class="inspector-env-thumb" style="background:${s.previewBg}">
          ${window.GameEnvironments ? window.GameEnvironments.getShopBannerSVG(s.id) : ''}
        </div>
        <div class="inspector-meta">
          <div class="inspector-title">${s.shortName}</div>
          <div class="inspector-sub-price" style="color:${owned ? '#16a34a' : '#b45309'}">
            ${owned ? 'Đã sở hữu' : s.price === 0 ? 'Miễn phí' : `${goldCoinHTML()} ${s.price} vàng`} • ${s.ambientLabel}
          </div>
        </div>
        ${mapSkinTriggerHTML}
      </div>
      <div class="inspector-body-scroll">
        <div class="env-effect-box inspector-env-box">${renderEnvEffectHTML(s)}</div>
        ${critterPackHTML}
      </div>
      <div class="inspector-footer-actions">
        <button type="button" class="btn btn-preview-fx btn-preview-season" data-season="${s.id}" title="Xem thử bản đồ này">Thử ✨</button>
        ${actionBtnHTML}
      </div>
    `;

    const mapSkinBtn = els.shopInspector.querySelector('.btn-map-skin-trigger');
    if (mapSkinBtn) {
      mapSkinBtn.addEventListener('click', () => {
        window.SoundFX.playClick();
        openShopMapSkinSheet(s);
      });
    }

    const buyPackBtn = els.shopInspector.querySelector('.btn-buy-map-pack');
    if (buyPackBtn) {
      buyPackBtn.addEventListener('click', () => {
        const res = window.ProfileStorage.buyMapCritterPack(currentProfile.id, s.id);
        if (!res.ok) return;
        currentProfile = res.profile;
        window.SoundFX.playBuySuccess();
        renderShopContent();
        renderHubScreen();
      });
    }

    const togglePackBtn = els.shopInspector.querySelector('.btn-toggle-map-pack');
    if (togglePackBtn) {
      togglePackBtn.addEventListener('click', () => {
        const res = window.ProfileStorage.toggleMapCritterPack(currentProfile.id, s.id);
        if (res.ok) {
          currentProfile = res.profile;
          window.SoundFX.playClick();
          renderShopContent();
          renderHubScreen();
        }
      });
    }

    const buyBtn = els.shopInspector.querySelector('.btn-buy-season');
    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        const res = window.ProfileStorage.buySeason(currentProfile.id, s.id);
        if (!res.ok) return;
        currentProfile = res.profile;
        window.SoundFX.playBuySuccess();
        applySeasonTheme(s.id);
        renderShopContent();
        renderHubScreen();
      });
    }

    const equipBtn = els.shopInspector.querySelector('.btn-equip-season');
    if (equipBtn) {
      equipBtn.addEventListener('click', () => {
        const res = window.ProfileStorage.equipSeason(currentProfile.id, s.id);
        if (res.ok) {
          currentProfile = res.profile;
          window.SoundFX.playClick();
          applySeasonTheme(s.id);
          renderShopContent();
          renderHubScreen();
        }
      });
    }

    els.shopInspector.querySelector('.btn-preview-season').addEventListener('click', () => {
      window.SoundFX.playClick();
      openMapPreviewSheet(s);
    });
  }

  function renderCharmShopItems() {
    if (!Array.isArray(CHARMS) || !currentProfile) return;
    els.shopGrid.className = 'shop-grid shop-grid-charms';
    if (!CHARMS.some((c) => c.id === selectedShopCharmId)) {
      selectedShopCharmId = CHARMS[0].id;
    }

    const inv = currentProfile.charmInventory || {};
    const equipped = getEquippedCharms();
    const maxStack = MAX_CHARM_STACK || 9;

    CHARMS.forEach((c) => {
      const qty = Number(inv[c.id]) || 0;
      const isEquipped = equipped.includes(c.id);
      const isSelected = selectedShopCharmId === c.id;
      const canAfford = currentProfile.gold >= c.price && qty < maxStack;

      const statusHTML = isEquipped
        ? `<span class="mini-status status-equipped">✓ Mang · ×${qty}</span>`
        : qty > 0
        ? `<span class="mini-status status-owned">Túi: ×${qty}</span>`
        : `<span class="mini-status ${canAfford ? 'status-afford' : 'status-locked'}">${goldCoinHTML()} ${c.price}</span>`;

      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className =
        'shop-mini-card shop-mini-charm' +
        (isEquipped ? ' equipped' : '') +
        (isSelected ? ' selected' : '') +
        (qty === 0 ? ' unowned' : '');
      tile.dataset.id = c.id;
      tile.innerHTML = `
        <span class="mini-skill-chip">${c.shortTag}</span>
        <div class="mini-charm-art" style="background:${c.badgeBg}">
          <span class="mini-charm-icon">${c.icon}</span>
        </div>
        <strong class="mini-card-name">${c.shortName}</strong>
        ${statusHTML}
      `;

      tile.addEventListener('click', () => {
        window.SoundFX.playClick();
        selectedShopCharmId = c.id;
        els.shopGrid.querySelectorAll('.shop-mini-card').forEach((el) => {
          el.classList.toggle('selected', el.dataset.id === c.id);
        });
        renderShopCharmInspector(c);
      });

      els.shopGrid.appendChild(tile);
    });

    const activeCharm = getCharm(selectedShopCharmId);
    renderShopCharmInspector(activeCharm);
  }

  function renderShopCharmInspector(c) {
    if (!els.shopInspector || !c || !currentProfile) return;
    const inv = currentProfile.charmInventory || {};
    const qty = Number(inv[c.id]) || 0;
    const maxStack = MAX_CHARM_STACK || 9;
    const maxEq = MAX_EQUIPPED_CHARMS || 2;
    const equipped = getEquippedCharms();
    const isEquipped = equipped.includes(c.id);
    const isFull = qty >= maxStack;
    const canBuy1 = !isFull && currentProfile.gold >= c.price;
    const bundleQty = Math.min(3, maxStack - qty);
    const bundleCost = bundleQty === 3 && c.bundlePrice ? c.bundlePrice : c.price * bundleQty;
    const canBuy3 = bundleQty >= 2 && currentProfile.gold >= bundleCost;

    const equipBtnHTML =
      qty > 0
        ? `<button type="button" class="btn ${isEquipped ? 'btn-play' : 'btn-soft'} btn-toggle-equip-charm">${isEquipped ? '✅ Đang mang vào trận' : `🎒 Mang vào trận (${equipped.length}/${maxEq})`}</button>`
        : `<button type="button" class="btn btn-soft" disabled>🎒 Mua ít nhất 1 để mang</button>`;

    els.shopInspector.innerHTML = `
      <div class="inspector-hero">
        <div class="inspector-art inspector-charm-art" style="background:${c.badgeBg}">
          <span class="inspector-charm-icon">${c.icon}</span>
        </div>
        <div class="inspector-title-wrap">
          <div class="inspector-title-row">
            <h3 class="inspector-title">${c.name}</h3>
            <span class="pill-badge">${c.kindLabel}</span>
          </div>
          <div class="inspector-sub">Trong túi: <strong>${qty} / ${maxStack}</strong> • Mang tối đa ${maxEq} loại/ván</div>
        </div>
      </div>

      <p class="inspector-desc">${withGoldCoin(c.description)}</p>

      <div class="charm-buy-row">
        <button type="button" class="btn ${canBuy1 ? 'btn-gold' : 'btn-soft'} btn-buy-charm-1" ${canBuy1 ? '' : 'disabled'}>
          ${isFull ? '📦 Đã đầy kho' : `${goldCoinHTML()} Mua ×1 (${c.price})`}
        </button>
        ${
          bundleQty >= 2
            ? `<button type="button" class="btn ${canBuy3 ? 'btn-gold' : 'btn-soft'} btn-buy-charm-3" ${canBuy3 ? '' : 'disabled'}>
                ${goldCoinHTML()} Gói ×${bundleQty} (${bundleCost})${bundleQty === 3 ? ' <small>-13%</small>' : ''}
              </button>`
            : ''
        }
      </div>

      <div class="inspector-actions">
        ${equipBtnHTML}
      </div>
    `;

    const buy1Btn = els.shopInspector.querySelector('.btn-buy-charm-1');
    if (buy1Btn) {
      buy1Btn.addEventListener('click', (e) => {
        const res = window.ProfileStorage.buyCharm(currentProfile.id, c.id, 1);
        if (!res.ok) return;
        currentProfile = res.profile;
        window.SoundFX.playBuySuccess();
        const rect = e.currentTarget.getBoundingClientRect();
        window.FXEngine.spawnSkillBurst(rect.left + rect.width / 2, rect.top, c.accent, 'gold');
        renderShopContent();
        renderHubScreen();
      });
    }

    const buy3Btn = els.shopInspector.querySelector('.btn-buy-charm-3');
    if (buy3Btn) {
      buy3Btn.addEventListener('click', (e) => {
        const res = window.ProfileStorage.buyCharm(currentProfile.id, c.id, 3);
        if (!res.ok) return;
        currentProfile = res.profile;
        window.SoundFX.playBuySuccess();
        const rect = e.currentTarget.getBoundingClientRect();
        window.FXEngine.spawnSkillBurst(rect.left + rect.width / 2, rect.top, c.accent, 'gold');
        renderShopContent();
        renderHubScreen();
      });
    }

    const eqBtn = els.shopInspector.querySelector('.btn-toggle-equip-charm');
    if (eqBtn) {
      eqBtn.addEventListener('click', () => {
        const res = window.ProfileStorage.toggleEquipCharm(currentProfile.id, c.id);
        if (!res.ok) return;
        currentProfile = res.profile;
        window.SoundFX.playClick();
        renderShopContent();
        renderHubScreen();
      });
    }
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
      { val: `${s.bossesDefeated || 0} 👑`, label: 'Trùm đã hạ gục' },
      { val: `${s.bestBossRushCleared || 0}/${(BOSS_RUSH_STAGES && BOSS_RUSH_STAGES.length) || 6} ⚔️`, label: 'Liên Đấu 6 Trùm' },
      { val: `${currentProfile.ownedHammers.length}/${HAMMERS.length}`, label: 'Búa đã sưu tầm' },
      { val: `${currentProfile.ownedSeasons.length}/${SEASONS.length}`, label: 'Bản đồ đã mở' },
      { val: `${(s.modesPlayed || []).filter((m) => ['boss', 'boss_rush', 'survival', 'blitz'].includes(m)).length}/${GAME_MODES.length}`, label: 'Chế độ đã chơi' },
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
    if (els.modalBossBlessing) els.modalBossBlessing.classList.add('hidden');
    if (els.modalQuickPicker) closeQuickPicker();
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
    if (els.btnPrevHammer) els.btnPrevHammer.addEventListener('click', () => cycleOwnedHammer(-1));
    if (els.btnNextHammer) els.btnNextHammer.addEventListener('click', () => cycleOwnedHammer(1));
    if (els.btnPrevEnv) els.btnPrevEnv.addEventListener('click', () => cycleOwnedEnv(-1));
    if (els.btnNextEnv) els.btnNextEnv.addEventListener('click', () => cycleOwnedEnv(1));
    if (els.btnOpenHammerPicker) {
      els.btnOpenHammerPicker.addEventListener('click', () => {
        window.SoundFX.playClick();
        openQuickPicker('hammers');
      });
    }
    if (els.btnOpenEnvPicker) {
      els.btnOpenEnvPicker.addEventListener('click', () => {
        window.SoundFX.playClick();
        openQuickPicker('seasons');
      });
    }
    if (els.btnCloseQuickPicker) {
      els.btnCloseQuickPicker.addEventListener('click', () => {
        window.SoundFX.playClick();
        closeQuickPicker();
      });
    }
    if (els.modalQuickPicker) {
      els.modalQuickPicker.addEventListener('click', (e) => {
        if (e.target === els.modalQuickPicker) closeQuickPicker();
      });
    }
    if (els.btnQuickPickerShop) {
      els.btnQuickPickerShop.addEventListener('click', () => {
        const targetTab = currentQuickPickerType === 'seasons' ? 'seasons' : 'hammers';
        window.SoundFX.playClick();
        closeQuickPicker();
        openShop(targetTab);
      });
    }
    if (els.hubHammerIcon) {
      els.hubHammerIcon.addEventListener('click', () => {
        if (!currentProfile) return;
        const hId = currentProfile.equippedHammer;
        window.SoundFX.playHitMole(hId);
        const rect = els.hubHammerIcon.getBoundingClientRect();
        window.FXEngine.spawnHammerEffect(
          hId,
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          1.2,
          getHammerVariant(hId),
          getUnlockedVisualKeys(hId)
        );
      });
    }
    els.btnOpenShop.addEventListener('click', () => {
      window.SoundFX.playClick();
      openShop();
    });
    els.btnOpenStats.addEventListener('click', () => {
      window.SoundFX.playClick();
      openStats();
    });
    if (els.btnHubNewPlayer) {
      els.btnHubNewPlayer.addEventListener('click', () => {
        window.SoundFX.playClick();
        if (els.createBox && !els.createBox.classList.contains('hidden')) {
          els.createBox.classList.add('hidden');
        } else {
          openCreateForm();
        }
      });
    }
    if (els.btnSwitchPlayer) {
      els.btnSwitchPlayer.addEventListener('click', () => {
        window.SoundFX.playClick();
        renderProfilesScreen();
        switchScreen('profiles');
      });
    }

    [els.btnHubSound, els.btnProfilesSound, els.btnGameSound].filter(Boolean).forEach((btn) => {
      btn.addEventListener('click', () => {
        window.SoundFX.toggleMute();
        syncSoundButtons();
        if (!window.SoundFX.isMuted()) window.SoundFX.playClick();
      });
    });

    [els.btnProfilesHelp, els.btnHubHelp].filter(Boolean).forEach((btn) => {
      btn.addEventListener('click', () => {
        window.SoundFX.playClick();
        if (els.modalHelp) els.modalHelp.classList.remove('hidden');
      });
    });
    if (els.btnCloseHelp && els.modalHelp) {
      els.btnCloseHelp.addEventListener('click', () => {
        window.SoundFX.playClick();
        els.modalHelp.classList.add('hidden');
      });
    }
    if (els.modalHelp) {
      els.modalHelp.addEventListener('click', (e) => {
        if (e.target === els.modalHelp) els.modalHelp.classList.add('hidden');
      });
    }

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
      if (!isPlaying) return;
      updateEclipseSpotlight(e.clientX, e.clientY);
      if (e.pointerType === 'touch') return;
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
      closeShopSkinSheet();
      currentShopTab = 'hammers';
      syncShopTabs();
      renderShopContent();
      if (els.shopBodyScroll) els.shopBodyScroll.scrollTop = 0;
    });
    els.tabShopSeasons.addEventListener('click', () => {
      window.SoundFX.playClick();
      closeShopSkinSheet();
      currentShopTab = 'seasons';
      syncShopTabs();
      renderShopContent();
      if (els.shopBodyScroll) els.shopBodyScroll.scrollTop = 0;
    });
    if (els.tabShopCharms) {
      els.tabShopCharms.addEventListener('click', () => {
        window.SoundFX.playClick();
        closeShopSkinSheet();
        currentShopTab = 'charms';
        syncShopTabs();
        renderShopContent();
        if (els.shopBodyScroll) els.shopBodyScroll.scrollTop = 0;
      });
    }
    if (els.btnOverdrive) {
      els.btnOverdrive.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
      });
      els.btnOverdrive.addEventListener('click', (e) => {
        e.stopPropagation();
        activateBossRushOverdrive();
      });
    }
    if (els.btnUseBomb) {
      els.btnUseBomb.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
      });
      els.btnUseBomb.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerThunderBomb();
      });
    }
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
      if ((e.key === 'e' || e.key === 'E' || e.key === 'q' || e.key === 'Q') && isPlaying && selectedModeId === 'boss_rush' && bossRush && (bossRush.fury || 0) >= 100 && !bossRush.overdriveActive) {
        e.preventDefault();
        activateBossRushOverdrive();
        return;
      }
      if ((e.code === 'Space' || e.key === 'b' || e.key === 'B') && isPlaying && activeCharms.bombReady) {
        e.preventDefault();
        triggerThunderBomb();
        return;
      }
      if (e.key === 'Escape') {
        if (els.modalHelp && !els.modalHelp.classList.contains('hidden')) {
          els.modalHelp.classList.add('hidden');
          return;
        }
        if (els.shopSkinSheet && !els.shopSkinSheet.classList.contains('hidden')) {
          closeShopSkinSheet();
          return;
        }
        if (!els.modalShop.classList.contains('hidden')) closeShop();
        if (els.modalQuickPicker && !els.modalQuickPicker.classList.contains('hidden')) closeQuickPicker();
        els.modalStats.classList.add('hidden');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
