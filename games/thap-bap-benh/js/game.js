// Tháp Bập Bênh (Wobbly Stack) — Core Physics Engine, Game Modes, Bot AI & Renderer
(function () {
  const { drawBlockArt, pickRandomBlock, CATALOG } = window.WobblyBlocks;
  const audio = window.WobblyAudio;

  // ===== Constants & Configuration =====
  const DIFF_CONFIG = {
    easy: {
      label: 'Dễ',
      plankHalfW: 165,
      maxTiltDeg: 36,
      craneSpeed: 1.5,
      turnTime: 10,
      windStartFloor: 999,
      botJitter: 40,
      torqueGain: 0.0074,
      kSpring: 4.1,
    },
    normal: {
      label: 'Chuẩn',
      plankHalfW: 142,
      maxTiltDeg: 33,
      craneSpeed: 1.92,
      turnTime: 8,
      windStartFloor: 8,
      botJitter: 17,
      torqueGain: 0.0086,
      kSpring: 3.75,
    },
    chaos: {
      label: 'Hỗn Loạn',
      plankHalfW: 128,
      maxTiltDeg: 30,
      craneSpeed: 2.42,
      turnTime: 6,
      windStartFloor: 3,
      botJitter: 7,
      torqueGain: 0.0096,
      kSpring: 3.45,
    },
  };

  const PLANK_THICKNESS = 18;
  const PLANK_TOP_LY = PLANK_THICKNESS / 2; // +9 above pivot
  const GRAVITY = 1280; // px/s^2 downward

  const PARTY_PROMPTS = [
    'Khen người chiến thắng 1 câu thật kêu trước mọi người! 👏',
    'Làm lại biểu cảm "mắt chữ X" 😵 của khối vừa bị đổ trong 3 giây!',
    'Chia sẻ 1 điều thú vị hoặc một "fun fact" về bản thân hôm nay! ✨',
    'Chọn 1 bài nhạc thật vui để mọi người cùng nghe! 🎵',
    'Đặt biệt danh siêu ngầu cho người chiến thắng trong hôm nay! 👑',
    'Thả một tràn pháo tay + 1 câu chúc siêu tích cực gửi tới mọi người! 🎉',
    'Kể nhanh trong 10 giây món ăn bạn thích nhất trong tuần này! 🍜',
    'Đứng dậy vươn vai cùng mọi người trong 5 giây để nạp lại năng lượng! 🧘',
    'Làm 1 động tác ăn mừng chiến thắng thật sáng tạo trong 3 giây! 🚀',
    'Mời người thắng chọn ngay cặp đấu hoặc chế độ chơi tiếp theo! 🎯',
  ];

  const BOT_QUOTES_START = [
    'Để mình cân lại cho đẹp!',
    'Hmm... căn góc chuẩn nào!',
    'Coi chiêu thả thần sầu nè!',
    'Nhẹ nhàng thôi nha bệ ơi...',
    'Quả này chắc chắn ăn điểm!',
  ];

  const BOT_QUOTES_HEAVY = [
    'Ối Tạ 10T! Phải căn thật kỹ!',
    'Mèo mập xuống đây coi chừng nghiêng!',
    'Đồ nặng tới rồi, né ra nào!',
  ];

  const BOT_QUOTES_PERFECT = [
    'Đỉnh chưa?! Cân như thước luôn! 😎',
    'Chuẩn không cần chỉnh! ✨',
    'Dễ ợt à! Tới lượt bạn đó!',
  ];

  const BOT_QUOTES_WOBBLE = [
    'Ối ối nghiêng quá trời ơi! 😰',
    'Bình tĩnh nào bệ ơi đừng sập!',
    'Hơi lệch nhẹ... bạn cứu nha! 😅',
  ];

  // ===== Records Storage =====
  const STORAGE_KEY = 'thap_bap_benh_records_v1';
  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { soloScore: 0, soloFloor: 0, coopFloor: 0, coopScore: 0 };
  }
  function saveRecords(rec) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rec));
    } catch (_) {}
  }

  // ===== DOM References =====
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const stageWrap = document.getElementById('stageWrap');

  const topBar = document.querySelector('.top-bar');
  const topStats = document.getElementById('topStats');
  const hudFloor = document.getElementById('hudFloor');
  const hudScore = document.getElementById('hudScore');
  const hudHearts = document.getElementById('hudHearts');
  const hudHeartsWrap = document.getElementById('hudHeartsWrap');
  const hudSeries = document.getElementById('hudSeries');
  const hudSeriesWrap = document.getElementById('hudSeriesWrap');
  const hudBest = document.getElementById('hudBest');
  const hudBestWrap = document.getElementById('hudBestWrap');

  const btnSound = document.getElementById('btnSound');
  const soundIcon = document.getElementById('soundIcon');
  const btnHelp = document.getElementById('btnHelp');
  const btnPause = document.getElementById('btnPause');
  const btnMenu = document.getElementById('btnMenu');

  const turnBanner = document.getElementById('turnBanner');
  const turnPill = document.getElementById('turnPill');
  const turnText = document.getElementById('turnText');
  const turnTimerEl = document.getElementById('turnTimer');
  const botBubble = document.getElementById('botBubble');
  const liveHint = document.getElementById('liveHint');
  const liveHintText = document.getElementById('liveHintText');

  const windBadge = document.getElementById('windBadge');
  const windArrow = document.getElementById('windArrow');
  const windText = document.getElementById('windText');
  const zoneBadge = document.getElementById('zoneBadge');
  const zoneText = document.getElementById('zoneText');

  const nextCard = document.getElementById('nextCard');
  const nextEmoji = document.getElementById('nextEmoji');
  const nextName = document.getElementById('nextName');
  const nextWeight = document.getElementById('nextWeight');
  const currName = document.getElementById('currName');
  const currWeight = document.getElementById('currWeight');

  const playControls = document.getElementById('playControls');
  const tiltDegLabel = document.getElementById('tiltDegLabel');
  const tiltNeedle = document.getElementById('tiltNeedle');
  const btnDrop = document.getElementById('btnDrop');
  const dropHint = document.getElementById('dropHint');

  const lobbyModal = document.getElementById('lobbyModal');
  const modeGrid = document.getElementById('modeGrid');
  const diffGroup = document.getElementById('diffGroup');
  const seriesSection = document.getElementById('seriesSection');
  const seriesGroup = document.getElementById('seriesGroup');
  const namesSection = document.getElementById('namesSection');
  const p2InputWrap = document.getElementById('p2InputWrap');
  const inputP1 = document.getElementById('inputP1');
  const inputP2 = document.getElementById('inputP2');
  const partyToggleRow = document.getElementById('partyToggleRow');
  const chkPartyPrompt = document.getElementById('chkPartyPrompt');
  const btnStartGame = document.getElementById('btnStartGame');
  const recSoloScore = document.getElementById('recSoloScore');
  const recSoloFloor = document.getElementById('recSoloFloor');

  const pauseModal = document.getElementById('pauseModal');
  const btnResume = document.getElementById('btnResume');
  const btnRestartFromPause = document.getElementById('btnRestartFromPause');
  const btnLobbyFromPause = document.getElementById('btnLobbyFromPause');

  const helpModal = document.getElementById('helpModal');
  const btnCloseHelp = document.getElementById('btnCloseHelp');

  const resultModal = document.getElementById('resultModal');
  const resEmoji = document.getElementById('resEmoji');
  const resTitle = document.getElementById('resTitle');
  const resReason = document.getElementById('resReason');
  const resFloor = document.getElementById('resFloor');
  const resScore = document.getElementById('resScore');
  const resPerfect = document.getElementById('resPerfect');
  const resNewRecord = document.getElementById('resNewRecord');
  const partyCard = document.getElementById('partyCard');
  const partyPromptText = document.getElementById('partyPromptText');
  const btnShuffleParty = document.getElementById('btnShuffleParty');
  const btnPlayAgain = document.getElementById('btnPlayAgain');
  const btnBackToLobby = document.getElementById('btnBackToLobby');

  // ===== Game State =====
  let width = 800;
  let height = 600;
  let dpr = 1;

  const settings = {
    mode: 'solo', // 'solo' | 'vs2p' | 'bot'
    difficulty: 'normal', // 'easy' | 'normal' | 'chaos'
    bestOf: 1, // 1 or 3 (for vs2p & bot)
    p1Name: 'Người Chơi 1',
    p2Name: 'Người Chơi 2',
    partyPrompt: true,
  };

  let records = loadRecords();

  const game = {
    phase: 'lobby', // 'lobby' | 'playing' | 'paused' | 'collapsing' | 'result'
    prevPhaseBeforeHelp: 'lobby',
    elapsed: 0,

    // Seesaw state
    theta: 0, // radians, + = clockwise (right side down)
    omega: 0, // rad/s
    plankHalfW: 142,
    maxTiltRad: (33 * Math.PI) / 180,

    // Camera state
    camX: 0,
    camY: 110,
    camZoom: 1,
    shakeTime: 0,
    shakeIntensity: 0,

    // Tower & Falling blocks
    towerBlocks: [], // { ...blockDef, lx, ly, owner, squash, landTime }
    fallingBlock: null, // { ...blockDef, wx, wy, vx, vy, rot, vRot, owner }
    debris: [], // free-falling tumbling blocks on miss or collapse
    particles: [],
    popups: [], // floating score/callout text

    // Crane state
    cranePhase: 0,
    craneX: 0,
    craneVx: 0,
    craneY: 220,
    craneBlock: null,
    nextBlock: null,
    dropCount: 0,

    // Turn / Settle logic
    currentPlayer: 1, // 1 or 2
    lastDropper: 1,
    settleTimer: 0,
    waitingForSettle: false,
    turnTimeLeft: 8,
    lastTickSec: 99,

    // Scoring & Lives
    score: 0,
    combo: 0,
    perfectCount: 0,
    hearts: 3,
    seriesScore: [0, 0], // [p1Wins, p2Wins]
    roundNumber: 1,
    matchOver: false,

    // Wind state
    windDir: 0, // -1, 0, +1
    windStrength: 0,
    windTimer: 0,
    windCooldown: 7,

    // Bot AI state
    botTargetX: 0,
    botThinkTimer: 0,
    botReadyToDrop: false,
    botQuoteTimer: 0,

    // Contextual coaching hints
    hintTimer: 0,
    seenHints: { firstDrop: false, tilt: false, anvil: false, cloud: false, golden: false },

    // Ambient clouds & stars
    clouds: [],
    stars: [],
  };

  // ===== Initialization =====
  function initAmbient() {
    game.clouds = [];
    for (let i = 0; i < 8; i++) {
      game.clouds.push({
        x: Math.random() * 1400 - 700,
        y: 80 + i * 115 + Math.random() * 40,
        scale: 0.7 + Math.random() * 0.75,
        speed: 8 + Math.random() * 14,
      });
    }
    game.stars = [];
    for (let i = 0; i < 65; i++) {
      game.stars.push({
        x: Math.random(),
        y: Math.random() * 0.85,
        r: 0.9 + Math.random() * 1.9,
        twinkle: Math.random() * Math.PI * 2,
      });
    }
  }

  function resizeCanvas() {
    width = stageWrap.clientWidth || window.innerWidth;
    height = stageWrap.clientHeight || window.innerHeight - 60;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function refreshLobbyRecords() {
    recSoloScore.textContent = records.soloScore.toLocaleString('vi-VN');
    recSoloFloor.textContent = String(records.soloFloor);
  }

  function showLiveHint(text, duration = 3.2) {
    if (!liveHint || !liveHintText) return;
    liveHintText.textContent = text;
    liveHint.classList.remove('hidden');
    game.hintTimer = duration;
  }

  function hideLiveHint() {
    if (liveHint) liveHint.classList.add('hidden');
    game.hintTimer = 0;
  }

  function evaluateContextualHint() {
    if (game.phase !== 'playing' || !game.craneBlock) return;
    if (settings.mode === 'bot' && game.currentPlayer === 2) return;

    const b = game.craneBlock;
    const deg = (game.theta * 180) / Math.PI;

    if (!game.seenHints.firstDrop && game.dropCount === 0) {
      game.seenHints.firstDrop = true;
      showLiveHint('💡 Chạm màn hình hoặc bấm THẢ KHỐI để đặt nền đầu tiên!', 3.6);
      return;
    }
    if (b.isGolden && !game.seenHints.golden) {
      game.seenHints.golden = true;
      showLiveHint('👑 Vương Miện Vàng! Thả trúng sẽ kéo bệ ổn định gần 0° & ×2 điểm!', 3.8);
      return;
    }
    if (b.id === 'anvil' && !game.seenHints.anvil) {
      game.seenHints.anvil = true;
      showLiveHint('💣 Tạ 10T cực nặng! Thả bên nhẹ để cứu bệ hoặc gài đối thủ!', 3.8);
      return;
    }
    if (b.id === 'cloud' && !game.seenHints.cloud) {
      game.seenHints.cloud = true;
      showLiveHint('🪶 Gối Mây rơi chậm & siêu nhẹ — rất êm để mở rộng mặt đỡ!', 3.5);
      return;
    }
    if (!game.seenHints.tilt && Math.abs(deg) >= 11) {
      game.seenHints.tilt = true;
      const side = deg > 0 ? 'TRÁI' : 'PHẢI';
      showLiveHint(`⚖️ Bệ đang nghiêng! Thả khối sang bên ${side} để kéo cân lại 0°!`, 3.8);
    }
  }

  function syncSoundUI() {
    soundIcon.textContent = audio.enabled ? '🔊' : '🔇';
  }

  // ===== Coordinate Helpers =====
  function getPivotScreenPos() {
    const bottomReserve = height < 560 ? 84 : 108;
    const pivotBaseY = height - bottomReserve;
    return {
      sx: width / 2 - game.camX * game.camZoom,
      sy: pivotBaseY + game.camY * game.camZoom,
    };
  }

  function worldToScreen(wx, wy) {
    const p = getPivotScreenPos();
    return {
      x: p.sx + wx * game.camZoom,
      y: p.sy - wy * game.camZoom,
    };
  }

  function localToWorld(lx, ly, theta = game.theta) {
    const c = Math.cos(theta);
    const s = Math.sin(theta);
    return {
      wx: lx * c + ly * s,
      wy: -lx * s + ly * c,
    };
  }

  function worldToLocal(wx, wy, theta = game.theta) {
    const c = Math.cos(theta);
    const s = Math.sin(theta);
    return {
      lx: wx * c - wy * s,
      ly: wx * s + wy * c,
    };
  }

  // ===== Demo Tower for Lobby Background =====
  function setupLobbyDemo() {
    game.phase = 'lobby';
    game.theta = 0.08;
    game.omega = 0.25;
    game.plankHalfW = 148;
    game.maxTiltRad = (34 * Math.PI) / 180;
    game.camX = 0;
    game.camY = 0;
    game.camZoom = width < 520 ? 0.8 : 1;
    game.fallingBlock = null;
    game.debris = [];
    game.particles = [];
    game.popups = [];
    game.windDir = 0;
    game.windStrength = 0;

    const b1 = CATALOG.find((b) => b.id === 'bread');
    const b2 = CATALOG.find((b) => b.id === 'cat');
    const b3 = CATALOG.find((b) => b.id === 'cake');
    game.towerBlocks = [
      { ...b1, lx: -18, ly: PLANK_TOP_LY + b1.h / 2, owner: null, squash: 0 },
      { ...b2, lx: 12, ly: PLANK_TOP_LY + b1.h + b2.h / 2, owner: null, squash: 0 },
      { ...b3, lx: -4, ly: PLANK_TOP_LY + b1.h + b2.h + b3.h / 2, owner: null, squash: 0 },
    ];
    game.craneBlock = { ...CATALOG.find((b) => b.id === 'gift') };
    game.craneY = PLANK_TOP_LY + b1.h + b2.h + b3.h + 135;

    // Hide play HUD & top gameplay stats in lobby so header stays clean full-screen
    topBar.classList.remove('is-playing');
    topStats.classList.add('hidden');
    turnBanner.classList.add('hidden');
    hideLiveHint();
    windBadge.classList.add('hidden');
    zoneBadge.classList.add('hidden');
    nextCard.classList.add('hidden');
    playControls.classList.add('hidden');
    btnPause.classList.add('hidden');
    btnMenu.classList.add('hidden');
    pauseModal.classList.add('hidden');
    resultModal.classList.add('hidden');
    lobbyModal.classList.remove('hidden');
    lobbyModal.scrollTop = 0;
    refreshLobbyRecords();
  }

  // ===== Match & Round Startup =====
  function startNewMatch() {
    settings.p1Name = (inputP1.value || '').trim() || 'Người Chơi 1';
    settings.p2Name =
      settings.mode === 'bot'
        ? 'Bot Cân Bằng'
        : (inputP2.value || '').trim() || 'Người Chơi 2';
    settings.partyPrompt = chkPartyPrompt.checked;

    game.seriesScore = [0, 0];
    game.roundNumber = 1;
    game.matchOver = false;
    startRound();
  }

  function startRound() {
    const cfg = DIFF_CONFIG[settings.difficulty];
    game.phase = 'playing';
    game.theta = 0;
    game.omega = 0;
    game.plankHalfW = cfg.plankHalfW;
    game.maxTiltRad = (cfg.maxTiltDeg * Math.PI) / 180;

    game.towerBlocks = [];
    game.fallingBlock = null;
    game.debris = [];
    game.particles = [];
    game.popups = [];
    game.shakeTime = 0;

    game.score = 0;
    game.combo = 0;
    game.perfectCount = 0;
    game.hearts = 3;
    game.dropCount = 0;

    // Alternate starting player in BO3 rounds
    game.currentPlayer = game.roundNumber % 2 === 1 ? 1 : 2;
    if (settings.mode === 'solo') game.currentPlayer = 1;
    game.lastDropper = game.currentPlayer;
    game.waitingForSettle = false;
    game.settleTimer = 0;

    game.windDir = 0;
    game.windStrength = 0;
    game.windTimer = 0;
    game.windCooldown = 7;

    game.cranePhase = (Math.random() - 0.5) * 1.4;
    game.craneY = PLANK_TOP_LY + 185;
    game.camX = 0;
    game.camY = 0;
    game.camZoom = Math.min(1, (width - 24) / (cfg.plankHalfW * 2.55));

    game.craneBlock = pickRandomBlock(0, settings.difficulty, 0);
    game.nextBlock = pickRandomBlock(0, settings.difficulty, 1);
    game.seenHints = { firstDrop: false, tilt: false, anvil: false, cloud: false, golden: false };
    hideLiveHint();

    resetTurnTimer();
    prepareBotIfNeeded();
    evaluateContextualHint();

    // Update UI visibility
    topBar.classList.add('is-playing');
    topStats.classList.remove('hidden');
    lobbyModal.classList.add('hidden');
    pauseModal.classList.add('hidden');
    resultModal.classList.add('hidden');
    btnPause.classList.remove('hidden');
    btnMenu.classList.remove('hidden');
    nextCard.classList.remove('hidden');
    playControls.classList.remove('hidden');
    zoneBadge.classList.remove('hidden');
    windBadge.classList.add('hidden');

    const isCompetitive = settings.mode === 'vs2p' || settings.mode === 'bot';
    const isTurnBased = settings.mode !== 'solo';

    hudHeartsWrap.classList.toggle('hidden', isCompetitive);
    hudSeriesWrap.classList.toggle('hidden', !isCompetitive || settings.bestOf === 1);
    hudBestWrap.classList.toggle('hidden', isCompetitive);
    turnBanner.classList.toggle('hidden', !isTurnBased);

    updateHUD();
    updateNextPreview();
    updateTurnUI();
  }

  function resetTurnTimer() {
    const cfg = DIFF_CONFIG[settings.difficulty];
    game.turnTimeLeft = cfg.turnTime;
    game.lastTickSec = Math.ceil(cfg.turnTime);
  }

  // ===== UI Synchronization =====
  function getPlayerName(p) {
    if (p === 1) return settings.p1Name;
    return settings.mode === 'bot' ? '🤖 Bot Cân Bằng' : settings.p2Name;
  }

  function updateHUD() {
    hudFloor.textContent = String(game.towerBlocks.length);
    hudScore.textContent = game.score.toLocaleString('vi-VN');
    if (settings.mode === 'solo') {
      hudHearts.textContent = '❤️'.repeat(Math.max(0, game.hearts)) + '🖤'.repeat(Math.max(0, 3 - game.hearts));
      hudBest.textContent = records.soloScore.toLocaleString('vi-VN');
    } else {
      hudSeries.textContent = `${game.seriesScore[0]} - ${game.seriesScore[1]}`;
    }

    // Update Altitude Zone badge
    const f = game.towerBlocks.length;
    if (f < 7) zoneText.textContent = '🌤️ Đồng Cỏ Nắng Sớm';
    else if (f < 14) zoneText.textContent = '🌅 Hoàng Hôn Rực Rỡ';
    else if (f < 22) zoneText.textContent = '🌌 Đêm Sao Lấp Lánh';
    else zoneText.textContent = '🚀 Ngoài Vũ Trụ';
  }

  function updateNextPreview() {
    if (game.nextBlock) {
      nextEmoji.textContent = game.nextBlock.emoji;
      nextName.textContent = game.nextBlock.name;
      nextWeight.textContent = `${game.nextBlock.weightIcon} ${game.nextBlock.weightLabel}`;
    }
    if (game.craneBlock) {
      currName.textContent = game.craneBlock.name;
      currWeight.textContent = `${game.craneBlock.weightIcon} ${game.craneBlock.weightLabel}`;
    }
  }

  function updateTurnUI() {
    const isBotTurn = settings.mode === 'bot' && game.currentPlayer === 2;
    const is2P = settings.mode === 'vs2p' || settings.mode === 'bot';

    if (is2P) {
      turnPill.classList.toggle('p2-turn', game.currentPlayer === 2);
      turnText.textContent = `Lượt ${getPlayerName(game.currentPlayer)}`;

      const showTimer = settings.mode === 'vs2p';
      turnTimerEl.classList.toggle('hidden', !showTimer);
      if (showTimer) {
        const secs = Math.max(0, Math.ceil(game.turnTimeLeft));
        turnTimerEl.textContent = `${secs}s`;
        turnTimerEl.classList.toggle('urgent', secs <= 3);
      }
    }

    // Drop button theme & hint
    btnDrop.classList.toggle('p2-theme', is2P && game.currentPlayer === 2);
    const canHumanDrop =
      game.phase === 'playing' &&
      !game.fallingBlock &&
      !game.waitingForSettle &&
      !isBotTurn &&
      Boolean(game.craneBlock);
    btnDrop.disabled = !canHumanDrop;

    if (isBotTurn) {
      dropHint.textContent = 'Bot đang căn góc...';
    } else if (settings.mode === 'vs2p') {
      dropHint.textContent = game.currentPlayer === 1 ? 'P1: Space / W / Chạm' : 'P2: Enter / ↑ / Chạm';
    } else {
      dropHint.textContent = 'Space / Click / Chạm';
    }
  }

  function showBotBubble(text, duration = 2.2) {
    if (settings.mode !== 'bot') return;
    botBubble.textContent = `🤖 ${text}`;
    botBubble.classList.remove('hidden');
    game.botQuoteTimer = duration;
  }

  // ===== Bot AI Calculation =====
  function prepareBotIfNeeded() {
    if (settings.mode !== 'bot' || game.currentPlayer !== 2 || !game.craneBlock) {
      game.botReadyToDrop = false;
      return;
    }

    const cfg = DIFF_CONFIG[settings.difficulty];
    // Compute current gravitational torque sum (mass * lx)
    let netMoment = 0;
    for (const b of game.towerBlocks) {
      netMoment += b.mass * b.lx;
    }
    // Ideal lx to bring netMoment toward 0
    let desiredLx = -netMoment / Math.max(0.5, game.craneBlock.mass);
    const maxSafeX = game.plankHalfW * 0.72;
    desiredLx = Math.max(-maxSafeX, Math.min(maxSafeX, desiredLx));

    // Check if desiredLx is safely supported (either on plank or near a stacked block center)
    // Prefer landing cleanly on top block or open plank space without tipping off edges
    const w = game.craneBlock.w;
    if (game.towerBlocks.length > 0) {
      let bestCandidate = desiredLx;
      let bestCost = Infinity;
      const candidates = [desiredLx, 0];
      for (const b of game.towerBlocks) {
        candidates.push(b.lx);
        candidates.push(b.lx - b.w * 0.25);
        candidates.push(b.lx + b.w * 0.25);
      }
      // Also open sides of the plank
      candidates.push(-game.plankHalfW * 0.55, game.plankHalfW * 0.55);

      for (const cx of candidates) {
        if (Math.abs(cx) > maxSafeX) continue;
        // Predict support at cx
        const sim = findSupportAt(cx, w);
        if (!sim.stable) continue;
        const torqueErr = Math.abs(netMoment + game.craneBlock.mass * cx);
        if (torqueErr < bestCost) {
          bestCost = torqueErr;
          bestCandidate = cx;
        }
      }
      desiredLx = bestCandidate;
    }

    const jitter = (Math.random() * 2 - 1) * cfg.botJitter;
    game.botTargetX = Math.max(-game.plankHalfW * 0.82, Math.min(game.plankHalfW * 0.82, desiredLx + jitter));
    game.botThinkTimer = 0.65 + Math.random() * 0.45;
    game.botReadyToDrop = true;

    const quotePool = game.craneBlock.mass >= 1.6 ? BOT_QUOTES_HEAVY : BOT_QUOTES_START;
    showBotBubble(quotePool[Math.floor(Math.random() * quotePool.length)], 2.2);
  }

  // Helper to predict whether dropping width `w` at local X `lx` is supported
  function findSupportAt(lx, w) {
    let highestTop = PLANK_TOP_LY;
    for (const b of game.towerBlocks) {
      const overlap = Math.min(lx + w / 2, b.lx + b.w / 2) - Math.max(lx - w / 2, b.lx - b.w / 2);
      if (overlap > 6) {
        const top = b.ly + b.h / 2;
        if (top > highestTop) highestTop = top;
      }
    }

    let supMin = Infinity;
    let supMax = -Infinity;
    let totalOverlap = 0;

    if (Math.abs(highestTop - PLANK_TOP_LY) <= 8) {
      const oL = Math.max(lx - w / 2, -game.plankHalfW);
      const oR = Math.min(lx + w / 2, game.plankHalfW);
      if (oR > oL) {
        supMin = Math.min(supMin, -game.plankHalfW);
        supMax = Math.max(supMax, game.plankHalfW);
        totalOverlap += oR - oL;
      }
    }

    for (const b of game.towerBlocks) {
      const top = b.ly + b.h / 2;
      if (Math.abs(top - highestTop) <= 8) {
        const oL = Math.max(lx - w / 2, b.lx - b.w / 2);
        const oR = Math.min(lx + w / 2, b.lx + b.w / 2);
        if (oR > oL) {
          supMin = Math.min(supMin, b.lx - b.w / 2);
          supMax = Math.max(supMax, b.lx + b.w / 2);
          totalOverlap += oR - oL;
        }
      }
    }

    const allowance = w * 0.14;
    const stable =
      supMin <= supMax &&
      totalOverlap >= w * 0.28 &&
      lx >= supMin - allowance &&
      lx <= supMax + allowance;

    return { highestTop, supMin, supMax, totalOverlap, stable };
  }

  // ===== Actions =====
  function triggerDrop() {
    if (game.phase !== 'playing') return;
    if (game.fallingBlock || game.waitingForSettle || !game.craneBlock) return;

    audio.playDrop();
    game.lastDropper = game.currentPlayer;
    game.dropCount += 1;

    const ownerTag = settings.mode === 'solo' ? null : game.currentPlayer;
    game.fallingBlock = {
      ...game.craneBlock,
      wx: game.craneX,
      wy: game.craneY - game.craneBlock.h / 2 - 14,
      vx: game.craneVx * 0.22,
      vy: -30,
      rot: Math.max(-0.18, Math.min(0.18, game.craneVx * 0.0004)),
      vRot: 0,
      owner: ownerTag,
    };

    game.craneBlock = null;
    game.botReadyToDrop = false;
    updateTurnUI();
  }

  function advanceToNextTurn() {
    if (settings.mode !== 'solo') {
      game.currentPlayer = game.currentPlayer === 1 ? 2 : 1;
    }

    game.craneBlock = game.nextBlock;
    game.nextBlock = pickRandomBlock(game.towerBlocks.length, settings.difficulty, game.dropCount + 1);
    game.waitingForSettle = false;
    game.settleTimer = 0;

    resetTurnTimer();
    prepareBotIfNeeded();
    updateNextPreview();
    updateTurnUI();
    evaluateContextualHint();
  }

  // ===== Particles & Floating Callouts =====
  function spawnDust(wx, wy, color = '#ffffff', count = 10) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 120;
      game.particles.push({
        wx,
        wy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd + 35,
        r: 3 + Math.random() * 5,
        color,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.8,
        gravity: 220,
      });
    }
  }

  function spawnSparkles(wx, wy, count = 18, palette = ['#fde047', '#fb923c', '#38bdf8', '#f472b6']) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 70 + Math.random() * 170;
      game.particles.push({
        wx,
        wy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd + 60,
        r: 3.5 + Math.random() * 4.5,
        color: palette[i % palette.length],
        life: 0.65 + Math.random() * 0.45,
        maxLife: 1.1,
        gravity: 260,
        star: true,
      });
    }
  }

  function spawnPopup(wx, wy, text, color = '#0f172a', size = 18) {
    game.popups.push({
      wx,
      wy,
      text,
      color,
      size,
      life: 1.25,
      maxLife: 1.25,
    });
  }

  function addScreenShake(intensity = 6, duration = 0.22) {
    game.shakeIntensity = Math.max(game.shakeIntensity, intensity);
    game.shakeTime = Math.max(game.shakeTime, duration);
  }

  // ===== Landing, Miss & Collapse Handlers =====
  function handleCleanLanding(block, lx, surfaceY) {
    const prevTiltAbs = Math.abs(game.theta);
    const ly = surfaceY + block.h / 2;

    const placed = {
      ...block,
      lx,
      ly,
      squash: 0.24,
      landTime: game.elapsed,
    };
    game.towerBlocks.push(placed);
    game.fallingBlock = null;

    // Apply angular impact impulse scaled by mass & lever arm
    const inertia = computeInertia();
    const impulse = (block.mass * lx * 0.0048) / inertia;
    game.omega += impulse;

    // Special Golden Stabilizer effect
    let bonusPoints = Math.round(100 * (1 + game.towerBlocks.length * 0.06));
    let callout = `+${bonusPoints}`;
    let calloutColor = '#0f172a';
    const worldPos = localToWorld(lx, ly);

    if (block.isGolden) {
      game.theta *= 0.62;
      game.omega *= 0.4;
      bonusPoints *= 2;
      game.perfectCount += 1;
      game.combo += 1;
      audio.playGolden();
      spawnSparkles(worldPos.wx, worldPos.wy, 26, ['#fef08a', '#facc15', '#f59e0b', '#ffffff']);
      callout = `👑 ỔN ĐỊNH ×2! +${bonusPoints}`;
      calloutColor = '#b45309';
      addScreenShake(4, 0.14);
    } else {
      audio.playLand(block.mass, block.id);
      spawnDust(worldPos.wx, worldPos.wy - block.h / 2, '#fffbeb', 10);

      // Check Perfect Center OR Heroic Counterbalance
      const isCounterBalance =
        prevTiltAbs > 0.1 && Math.sign(lx) === -Math.sign(game.theta) && Math.abs(lx) > 22;
      const isNearCenter = Math.abs(lx) <= 16;

      if (isCounterBalance) {
        game.combo += 1;
        game.perfectCount += 1;
        const extra = 60 * Math.min(game.combo, 5);
        bonusPoints += extra;
        audio.playPerfect(game.combo);
        spawnSparkles(worldPos.wx, worldPos.wy, 16);
        callout = `⚖️ CÂN BẰNG ĐỈNH! +${bonusPoints}`;
        calloutColor = '#0284c7';
        if (settings.mode === 'bot' && game.lastDropper === 2) {
          showBotBubble(BOT_QUOTES_PERFECT[Math.floor(Math.random() * BOT_QUOTES_PERFECT.length)], 1.8);
        }
      } else if (isNearCenter) {
        game.combo += 1;
        game.perfectCount += 1;
        const extra = 50 * Math.min(game.combo, 5);
        bonusPoints += extra;
        audio.playPerfect(game.combo);
        spawnSparkles(worldPos.wx, worldPos.wy, 14);
        callout = game.combo >= 2 ? `✨ HOÀN HẢO ×${game.combo}! +${bonusPoints}` : `✨ CHUẨN TÂM! +${bonusPoints}`;
        calloutColor = '#16a34a';
      } else {
        game.combo = 0;
      if (block.id === 'anvil') {
        addScreenShake(8, 0.24);
        spawnDust(worldPos.wx, worldPos.wy - block.h / 2, '#94a3b8', 16);
      } else if (block.mass >= 1.65) {
        addScreenShake(5, 0.16);
      }
        if (settings.mode === 'bot' && game.lastDropper === 2 && Math.abs(game.theta) > game.maxTiltRad * 0.55) {
          showBotBubble(BOT_QUOTES_WOBBLE[Math.floor(Math.random() * BOT_QUOTES_WOBBLE.length)], 1.8);
        }
      }
    }

    game.score += bonusPoints;
    spawnPopup(worldPos.wx, worldPos.wy + 24, callout, calloutColor, block.isGolden ? 20 : 17);

    // Check Co-op Milestone celebrations
    const f = game.towerBlocks.length;
    if (f === 10 || f === 20 || f === 30) {
      spawnSparkles(worldPos.wx, worldPos.wy + 40, 30);
      spawnPopup(0, worldPos.wy + 68, `🎉 CHINH PHỤC TẦNG ${f}!`, '#7c3aed', 22);
      audio.playVictory();
    }

    // Enter short settle window to verify the tower holds before switching turns
    game.waitingForSettle = true;
    game.settleTimer = 0.52;
    updateHUD();
  }

  function handleBlockTipOff(block, lx, surfaceY, supMin, supMax) {
    // Convert block into tumbling debris deflected off the edge
    const worldPos = localToWorld(lx, surfaceY + block.h / 2);
    const side = lx < (supMin + supMax) / 2 ? -1 : 1;

    // Slight nudge on seesaw from the edge clip
    game.omega += (side * block.mass * 0.25) / computeInertia();
    audio.playMiss();
    spawnDust(worldPos.wx, worldPos.wy, '#fca5a5', 10);
    spawnPopup(worldPos.wx, worldPos.wy + 20, '💦 TRƯỢT MÉP RỒI!', '#e11d48', 18);

    game.debris.push({
      ...block,
      wx: worldPos.wx,
      wy: worldPos.wy,
      vx: side * (110 + Math.random() * 60),
      vy: 90,
      rot: game.theta,
      vRot: side * (4.5 + Math.random() * 2.5),
      mood: 'dizzy',
    });
    game.fallingBlock = null;
    handleMissPenalty('Khối trượt mép rơi xuống vực!');
  }

  function handleMissPenalty(reasonText) {
    game.combo = 0;

    if (settings.mode === 'vs2p' || settings.mode === 'bot') {
      // In competitive modes, dropping a block into the abyss loses the round!
      triggerRoundEnd(game.lastDropper, reasonText, false);
      return;
    }

    // Solo & Co-op: lose 1 heart
    game.hearts -= 1;
    updateHUD();

    if (game.hearts <= 0) {
      triggerCollapse('Hết tim rồi! Khối cuối rơi xuống vực!');
    } else {
      game.waitingForSettle = true;
      game.settleTimer = 0.55;
    }
  }

  function triggerCollapse(reasonText) {
    if (game.phase === 'collapsing' || game.phase === 'result') return;
    game.phase = 'collapsing';
    game.collapseReason = reasonText;
    game.collapseTimer = 1.45;
    game.waitingForSettle = false;

    audio.playCrash();
    addScreenShake(12, 0.45);

    // Launch all tower blocks into hilarious tumbling debris!
    const dir = Math.sign(game.theta) || (Math.random() < 0.5 ? -1 : 1);
    for (const b of game.towerBlocks) {
      const wp = localToWorld(b.lx, b.ly);
      const heightBoost = Math.min(b.ly * 0.65, 220);
      game.debris.push({
        ...b,
        wx: wp.wx,
        wy: wp.wy,
        vx: dir * (120 + heightBoost + Math.random() * 90) + b.lx * 0.5,
        vy: 80 + Math.random() * 140,
        rot: game.theta,
        vRot: dir * (3 + Math.random() * 6),
        mood: 'dizzy',
      });
    }
    if (game.fallingBlock) {
      game.debris.push({
        ...game.fallingBlock,
        vRot: dir * 5,
        mood: 'dizzy',
      });
      game.fallingBlock = null;
    }

    // Keep final tower height before clearing visual towerBlocks
    game.finalFloorCount = game.towerBlocks.length;
    game.towerBlocks = [];

    spawnSparkles(0, 60, 24, ['#f43f5e', '#fb923c', '#facc15', '#ffffff']);
    spawnPopup(0, 120, '💥 SẬP THÁP RỒI!!', '#e11d48', 24);
    updateTurnUI();
  }

  function triggerRoundEnd(loserPlayer, reasonText, fromCollapse = true) {
    if (!fromCollapse) {
      game.finalFloorCount = game.towerBlocks.length;
      game.phase = 'collapsing';
      game.collapseReason = reasonText;
      game.collapseTimer = 0.95;
      game.roundLoser = loserPlayer;
      return;
    }
    game.roundLoser = loserPlayer;
  }

  function showResultScreen() {
    game.phase = 'result';
    const floorCount = game.finalFloorCount ?? game.towerBlocks.length;
    const isCompetitive = settings.mode === 'vs2p' || settings.mode === 'bot';

    resFloor.textContent = `${floorCount} tầng`;
    resScore.textContent = game.score.toLocaleString('vi-VN');
    resPerfect.textContent = `${game.perfectCount} lần`;
    resNewRecord.classList.add('hidden');
    partyCard.classList.add('hidden');

    if (isCompetitive) {
      const loser = game.roundLoser || game.lastDropper;
      const winner = loser === 1 ? 2 : 1;
      game.seriesScore[winner - 1] += 1;
      updateHUD();

      const winsNeeded = settings.bestOf === 3 ? 2 : 1;
      const matchFinished = game.seriesScore[winner - 1] >= winsNeeded;
      game.matchOver = matchFinished;

      audio.playVictory();
      resEmoji.textContent = matchFinished ? '🏆' : '🎉';
      resTitle.textContent = matchFinished
        ? `${getPlayerName(winner)} CHIẾN THẮNG!`
        : `${getPlayerName(winner)} Thắng Ván ${game.roundNumber}!`;
      resReason.textContent = `${getPlayerName(loser)} đã làm hỏng tháp (${game.collapseReason}). Tỉ số: ${game.seriesScore[0]} - ${game.seriesScore[1]}`;

      btnPlayAgain.textContent = matchFinished ? '🔄 Đấu Trận Mới' : `▶ Ván Tiếp Theo (Ván ${game.roundNumber + 1})`;

      if (matchFinished && settings.mode === 'vs2p' && settings.partyPrompt) {
        pickRandomPartyPrompt(getPlayerName(loser));
        partyCard.classList.remove('hidden');
      }
    } else {
      // Solo mode record check
      let isNewRec = false;
      if (game.score > records.soloScore) {
        records.soloScore = game.score;
        isNewRec = true;
      }
      if (floorCount > records.soloFloor) {
        records.soloFloor = floorCount;
        isNewRec = true;
      }

      if (isNewRec) {
        saveRecords(records);
        resNewRecord.classList.remove('hidden');
        audio.playVictory();
      }

      resEmoji.textContent = floorCount >= 15 ? '👑' : floorCount >= 8 ? '🎉' : '💥';
      resTitle.textContent = floorCount >= 15 ? 'Bậc Thầy Cân Bằng!' : 'Tháp Đã Sập!';
      resReason.textContent = game.collapseReason || 'Bệ bập bênh đã nghiêng quá giới hạn!';
      btnPlayAgain.textContent = '🔄 Chơi Lại Ngay';
    }

    resultModal.classList.remove('hidden');
  }

  function pickRandomPartyPrompt(loserName = '') {
    const prompt = PARTY_PROMPTS[Math.floor(Math.random() * PARTY_PROMPTS.length)];
    partyPromptText.textContent = loserName ? `👉 ${loserName}: ${prompt}` : prompt;
  }

  // ===== Physics Sub-step =====
  function computeInertia() {
    let I = 1.25;
    for (const b of game.towerBlocks) {
      I += b.mass * (0.36 + Math.pow(b.lx / 115, 2) + Math.pow(b.ly / 250, 2) * 0.35);
    }
    return I;
  }

  function stepPhysics(dt) {
    const cfg = DIFF_CONFIG[settings.difficulty];

    // 1. Seesaw torque + inverted-pendulum top-heavy dynamics
    const inertia = computeInertia();
    let gravTorque = 0;
    let topHeavyCoeff = 0;
    const sinT = Math.sin(game.theta);
    const cosT = Math.cos(game.theta);

    for (const b of game.towerBlocks) {
      // Horizontal lever arm torque
      gravTorque += b.mass * b.lx * cosT * cfg.torqueGain;
      // Vertical top-heavy destabilizing factor (capped so tall towers stay challenging yet balanceable)
      const effLy = Math.min(b.ly, 260) + Math.max(0, b.ly - 260) * 0.25;
      topHeavyCoeff += b.mass * effLy * cfg.torqueGain * 0.085;
    }

    const cappedTopHeavy = Math.min(topHeavyCoeff, cfg.kSpring * 0.72);
    gravTorque += cappedTopHeavy * sinT;

    // Gentle wind torque when active
    if (game.windDir !== 0 && game.towerBlocks.length > 0) {
      const windTorque = game.windDir * game.windStrength * (0.14 + Math.min(game.towerBlocks.length, 16) * 0.014);
      gravTorque += windTorque;
    }

    // Restoring fulcrum spring & viscous damping
    const restoring = -cfg.kSpring * game.theta;
    const damping = -2.2 * Math.sqrt(inertia * cfg.kSpring) * 0.4 * game.omega;
    const alpha = (gravTorque + restoring + damping) / inertia;

    game.omega += alpha * dt;
    game.theta += game.omega * dt;

    // Creak sound if dangerously tilted
    if (game.phase === 'playing' && Math.abs(game.theta) > game.maxTiltRad * 0.68) {
      audio.playCreak();
    }

    // Check collapse threshold during playing
    if (game.phase === 'playing' && Math.abs(game.theta) >= game.maxTiltRad) {
      const sideText = game.theta > 0 ? 'nghiêng sập sang phải!' : 'nghiêng sập sang trái!';
      triggerCollapse(`Bệ bập bênh ${sideText}`);
      if (settings.mode === 'vs2p' || settings.mode === 'bot') {
        game.roundLoser = game.lastDropper;
      }
      return;
    }

    // 2. Crane smooth swing
    const topY = getTowerTopY();
    const targetCraneY = topY + 165;
    game.craneY += (targetCraneY - game.craneY) * Math.min(1, dt * 5);

    const floorSpeedBoost = 1 + Math.min(game.towerBlocks.length, 24) * 0.017;
    const swingFreq = cfg.craneSpeed * floorSpeedBoost;
    const swingAmp = Math.max(game.plankHalfW * 0.98, 128);
    game.cranePhase += swingFreq * dt;
    const prevCraneX = game.craneX;
    game.craneX = Math.sin(game.cranePhase) * swingAmp;
    game.craneVx = (game.craneX - prevCraneX) / Math.max(dt, 0.0001);

    // 3. Falling block step & collision
    if (game.fallingBlock) {
      const fb = game.fallingBlock;
      const prevLocal = worldToLocal(fb.wx, fb.wy);
      const prevBottom = prevLocal.ly - fb.h / 2;

      // Apply weight-scaled gravity (Cloud floats softly, Anvil slams briskly!)
      const fallMult = fb.fallScale || 1.0;
      fb.vy -= GRAVITY * fallMult * dt;
      if (fb.id === 'cloud') {
        // Gentle terminal float & feather sway for Cloud Pillow
        fb.vy = Math.max(fb.vy, -320);
        fb.wx += Math.sin(game.elapsed * 9) * 18 * dt;
      }
      if (game.windDir !== 0) {
        // Lighter blocks feel slightly more breeze
        const windFactor = fb.mass < 0.8 ? 1.45 : fb.mass >= 2.0 ? 0.45 : 1.0;
        fb.vx += game.windDir * game.windStrength * 115 * windFactor * dt;
      }
      fb.wx += fb.vx * dt;
      fb.wy += fb.vy * dt;
      fb.rot += (game.theta - fb.rot) * Math.min(1, dt * 6);

      const currLocal = worldToLocal(fb.wx, fb.wy);
      const currBottom = currLocal.ly - fb.h / 2;

      // Check collision against stacked blocks (highest overlapping first) & plank
      let hitSurfaceY = null;
      let highestCandidate = -Infinity;

      for (const s of game.towerBlocks) {
        const overlap = Math.min(currLocal.lx + fb.w / 2, s.lx + s.w / 2) - Math.max(currLocal.lx - fb.w / 2, s.lx - s.w / 2);
        if (overlap > 6) {
          const sTop = s.ly + s.h / 2;
          if (prevBottom >= sTop - 16 && currBottom <= sTop + 4 && sTop > highestCandidate) {
            highestCandidate = sTop;
            hitSurfaceY = sTop;
          }
        }
      }

      // Check seesaw plank surface if no higher stacked block caught it
      if (hitSurfaceY === null) {
        const plankOverlap =
          Math.min(currLocal.lx + fb.w / 2, game.plankHalfW) - Math.max(currLocal.lx - fb.w / 2, -game.plankHalfW);
        if (plankOverlap > 6 && prevBottom >= PLANK_TOP_LY - 16 && currBottom <= PLANK_TOP_LY + 4) {
          hitSurfaceY = PLANK_TOP_LY;
        }
      }

      if (hitSurfaceY !== null) {
        // Compute support interval at hitSurfaceY
        let supMin = Infinity;
        let supMax = -Infinity;
        let totalOverlap = 0;

        if (Math.abs(hitSurfaceY - PLANK_TOP_LY) <= 8) {
          const oL = Math.max(currLocal.lx - fb.w / 2, -game.plankHalfW);
          const oR = Math.min(currLocal.lx + fb.w / 2, game.plankHalfW);
          if (oR > oL) {
            supMin = Math.min(supMin, -game.plankHalfW);
            supMax = Math.max(supMax, game.plankHalfW);
            totalOverlap += oR - oL;
          }
        }

        for (const s of game.towerBlocks) {
          const sTop = s.ly + s.h / 2;
          if (Math.abs(sTop - hitSurfaceY) <= 8) {
            const oL = Math.max(currLocal.lx - fb.w / 2, s.lx - s.w / 2);
            const oR = Math.min(currLocal.lx + fb.w / 2, s.lx + s.w / 2);
            if (oR > oL) {
              supMin = Math.min(supMin, s.lx - s.w / 2);
              supMax = Math.max(supMax, s.lx + s.w / 2);
              totalOverlap += oR - oL;
            }
          }
        }

        const allowance = fb.w * 0.14;
        const isSupported =
          supMin <= supMax &&
          totalOverlap >= fb.w * 0.28 &&
          currLocal.lx >= supMin - allowance &&
          currLocal.lx <= supMax + allowance;

        if (isSupported) {
          handleCleanLanding(fb, currLocal.lx, hitSurfaceY);
        } else {
          handleBlockTipOff(fb, currLocal.lx, hitSurfaceY, supMin, supMax);
        }
      } else if (fb.wy < -210) {
        // Missed the entire plank!
        audio.playMiss();
        spawnPopup(Math.max(-160, Math.min(160, fb.wx)), -30, '💦 RƠI HỤT RỒI!', '#e11d48', 18);
        game.fallingBlock = null;
        handleMissPenalty('Thả khối hụt ra ngoài bệ bập bênh!');
      }
    }
  }

  function getTowerTopY() {
    let top = PLANK_TOP_LY;
    for (const b of game.towerBlocks) {
      const t = b.ly + b.h / 2;
      if (t > top) top = t;
    }
    return top;
  }

  // ===== Main Update Loop =====
  function update(dt) {
    game.elapsed += dt;

    // Ambient clouds
    for (const c of game.clouds) {
      c.x += (c.speed + game.windDir * game.windStrength * 38) * dt;
      if (c.x > 820) c.x = -820;
      if (c.x < -820) c.x = 820;
    }

    // Screen shake decay
    if (game.shakeTime > 0) {
      game.shakeTime = Math.max(0, game.shakeTime - dt);
      if (game.shakeTime === 0) game.shakeIntensity = 0;
    }

    // Bot bubble & live hint auto-hide
    if (game.botQuoteTimer > 0) {
      game.botQuoteTimer -= dt;
      if (game.botQuoteTimer <= 0) botBubble.classList.add('hidden');
    }
    if (game.hintTimer > 0) {
      game.hintTimer -= dt;
      if (game.hintTimer <= 0) hideLiveHint();
    }

    // Squash decay on stacked blocks
    for (const b of game.towerBlocks) {
      if (b.squash > 0) b.squash = Math.max(0, b.squash - dt * 1.45);
    }

    // Tumbling debris
    for (let i = game.debris.length - 1; i >= 0; i--) {
      const d = game.debris[i];
      d.vy -= GRAVITY * 0.85 * dt;
      d.wx += d.vx * dt;
      d.wy += d.vy * dt;
      d.rot += d.vRot * dt;
      if (d.wy < -550) game.debris.splice(i, 1);
    }

    // Particles
    for (let i = game.particles.length - 1; i >= 0; i--) {
      const p = game.particles[i];
      p.vy -= (p.gravity || 200) * dt;
      p.wx += p.vx * dt;
      p.wy += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) game.particles.splice(i, 1);
    }

    // Floating popups
    for (let i = game.popups.length - 1; i >= 0; i--) {
      const pop = game.popups[i];
      pop.wy += 36 * dt;
      pop.life -= dt;
      if (pop.life <= 0) game.popups.splice(i, 1);
    }

    if (game.phase === 'lobby') {
      // Gentle living seesaw bobbing in background
      game.theta = Math.sin(game.elapsed * 1.2) * 0.11;
      game.cranePhase += 1.25 * dt;
      game.craneX = Math.sin(game.cranePhase) * 125;
      return;
    }

    if (game.phase === 'paused' || game.phase === 'result') {
      return;
    }

    if (game.phase === 'collapsing') {
      // Let seesaw finish tilting dramatically
      game.theta += Math.sign(game.theta || 1) * 1.4 * dt;
      game.theta = Math.max(-0.95, Math.min(0.95, game.theta));
      game.collapseTimer -= dt;
      if (game.collapseTimer <= 0) {
        showResultScreen();
      }
      return;
    }

    // === PLAYING PHASE ===
    // 2 physics sub-steps for crisp accuracy
    stepPhysics(dt * 0.5);
    if (game.phase === 'playing') {
      stepPhysics(dt * 0.5);
    }
    if (game.phase !== 'playing') return;

    // Wind gust scheduler
    const cfg = DIFF_CONFIG[settings.difficulty];
    if (game.towerBlocks.length >= cfg.windStartFloor) {
      if (game.windTimer > 0) {
        game.windTimer -= dt;
        if (game.windTimer <= 0) {
          game.windDir = 0;
          game.windStrength = 0;
          windBadge.classList.add('hidden');
          game.windCooldown = 7 + Math.random() * 5;
        }
      } else {
        game.windCooldown -= dt;
        if (game.windCooldown <= 0) {
          game.windDir = Math.random() < 0.5 ? -1 : 1;
          game.windStrength = settings.difficulty === 'chaos' ? 1.15 : 0.72;
          game.windTimer = 4.2 + Math.random() * 2;
          windArrow.textContent = game.windDir < 0 ? '⬅️💨' : '💨➡️';
          windText.textContent = game.windDir < 0 ? 'Gió thổi Trái!' : 'Gió thổi Phải!';
          windBadge.classList.remove('hidden');
        }
      }
    }

    // Settle timer between turns
    if (game.waitingForSettle) {
      const tiltingHardAway =
        Math.abs(game.theta) > game.maxTiltRad * 0.74 && Math.sign(game.omega) === Math.sign(game.theta);
      if (!tiltingHardAway) {
        game.settleTimer -= dt;
      } else {
        // Allow extra moment for unstable tower to either recover or tip on the same dropper's turn
        game.settleTimer = Math.max(game.settleTimer - dt * 0.35, 0.08);
      }

      if (game.settleTimer <= 0) {
        advanceToNextTurn();
      }
    }

    // Turn timer in 2P VS (auto-drop if runs out)
    if (settings.mode === 'vs2p' && !game.fallingBlock && !game.waitingForSettle && game.craneBlock) {
      game.turnTimeLeft -= dt;
      const ceilSec = Math.max(0, Math.ceil(game.turnTimeLeft));
      if (ceilSec !== game.lastTickSec) {
        game.lastTickSec = ceilSec;
        turnTimerEl.textContent = `${ceilSec}s`;
        turnTimerEl.classList.toggle('urgent', ceilSec <= 3);
        if (ceilSec <= 3 && ceilSec > 0) audio.playTick(true);
      }
      if (game.turnTimeLeft <= 0) {
        spawnPopup(game.craneX, game.craneY - 40, '⏰ HẾT GIỜ! TỰ THẢ!', '#e11d48', 17);
        triggerDrop();
      }
    }

    // Bot AI execution
    if (settings.mode === 'bot' && game.currentPlayer === 2 && game.botReadyToDrop && game.craneBlock) {
      game.botThinkTimer -= dt;
      if (game.botThinkTimer <= 0) {
        if (Math.abs(game.craneX - game.botTargetX) <= 13) {
          triggerDrop();
        }
      }
    }

    // Smooth adaptive camera tracking
    const topY = getTowerTopY();
    const desiredSpanY = topY + 280; // from fulcrum (-50) to crane (+230 above top)
    const availH = Math.max(280, height - 150);
    const fitZoomY = availH / desiredSpanY;
    const fitZoomX = (width - 28) / (game.plankHalfW * 2.55);
    const targetZoom = Math.max(0.58, Math.min(1.0, fitZoomY, fitZoomX));
    game.camZoom += (targetZoom - game.camZoom) * Math.min(1, dt * 3.5);

    // Keep base visible while zoom allows, then gently pan upward as tower climbs past zoom floor
    const visibleWorldH = availH / game.camZoom;
    const targetCamY = Math.max(0, topY + 210 - visibleWorldH);
    game.camY += (targetCamY - game.camY) * Math.min(1, dt * 3.5);

    // Update Tilt Gauge HUD
    const deg = (game.theta * 180) / Math.PI;
    const ratio = Math.max(-1, Math.min(1, game.theta / game.maxTiltRad));
    tiltDegLabel.textContent = `${deg >= 0 ? '+' : ''}${deg.toFixed(1)}°`;
    tiltDegLabel.classList.toggle('warn', Math.abs(ratio) >= 0.5 && Math.abs(ratio) < 0.75);
    tiltDegLabel.classList.toggle('danger', Math.abs(ratio) >= 0.75);
    tiltNeedle.style.left = `${50 + ratio * 46}%`;
    tiltNeedle.classList.toggle('danger', Math.abs(ratio) >= 0.75);
  }

  // ===== Rendering =====
  function lerpColor(c1, c2, t) {
    const r = Math.round(c1[0] + (c2[0] - c1[0]) * t);
    const g = Math.round(c1[1] + (c2[1] - c1[1]) * t);
    const b = Math.round(c1[2] + (c2[2] - c1[2]) * t);
    return `rgb(${r}, ${g}, ${b})`;
  }

  function drawSkyAndBackdrop() {
    const floor = game.towerBlocks.length;
    // Altitude stops: 0 (Day) -> 10 (Sunset) -> 18 (Starry Night) -> 26 (Space)
    let topCol, botCol, starAlpha = 0;
    if (floor <= 10) {
      const t = Math.min(1, floor / 10);
      topCol = lerpColor([56, 189, 248], [124, 58, 237], t);
      botCol = lerpColor([224, 242, 254], [253, 186, 116], t);
    } else if (floor <= 18) {
      const t = Math.min(1, (floor - 10) / 8);
      topCol = lerpColor([124, 58, 237], [15, 23, 42], t);
      botCol = lerpColor([253, 186, 116], [49, 46, 129], t);
      starAlpha = t * 0.85;
    } else {
      const t = Math.min(1, (floor - 18) / 8);
      topCol = lerpColor([15, 23, 42], [2, 6, 23], t);
      botCol = lerpColor([49, 46, 129], [30, 27, 75], t);
      starAlpha = 0.85 + t * 0.15;
    }

    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, topCol);
    skyGrad.addColorStop(1, botCol);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // Stars & Space Planet at higher altitudes
    if (starAlpha > 0.02) {
      ctx.save();
      for (const s of game.stars) {
        const tw = 0.55 + 0.45 * Math.sin(game.elapsed * 2.4 + s.twinkle);
        ctx.fillStyle = `rgba(255, 255, 255, ${starAlpha * tw})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (floor >= 16) {
        // Cute ringed planet
        const px = width * 0.16;
        const py = height * 0.24;
        ctx.globalAlpha = Math.min(1, (floor - 15) / 5);
        ctx.fillStyle = '#c084fc';
        ctx.beginPath();
        ctx.arc(px, py, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(px, py, 42, 10, -0.25, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    } else {
      // Bright sun in daytime
      const sunX = width * 0.84;
      const sunY = height * 0.17;
      ctx.save();
      ctx.fillStyle = 'rgba(254, 240, 138, 0.32)';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 48, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Parallax fluffy clouds
    ctx.save();
    const cloudAlpha = floor > 18 ? 0.14 : 0.78;
    ctx.fillStyle = `rgba(255, 255, 255, ${cloudAlpha})`;
    for (const c of game.clouds) {
      const sp = worldToScreen(c.x, c.y);
      if (sp.y < -80 || sp.y > height + 80) continue;
      ctx.save();
      ctx.translate(sp.x, sp.y);
      ctx.scale(c.scale * game.camZoom, c.scale * game.camZoom);
      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-22, 6, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(22, 6, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(-24, 2, 48, 22, 10);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    // Wind streaks when wind is active
    if (game.windDir !== 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      for (let i = 0; i < 9; i++) {
        const wy = ((game.elapsed * 320 * game.windDir + i * 190) % (width + 180) + (width + 180)) % (width + 180) - 90;
        const yPos = ((i * 83) % (height * 0.72)) + 60;
        ctx.beginPath();
        ctx.moveTo(wy, yPos);
        ctx.lineTo(wy + game.windDir * 55, yPos + Math.sin(game.elapsed * 4 + i) * 5);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Rolling Meadow Ground & Water Pit below fulcrum
    const groundY = worldToScreen(0, -54).y;
    if (groundY < height + 120) {
      // Water / Sky abyss shimmer under the island
      const waterGrad = ctx.createLinearGradient(0, groundY + 12, 0, height);
      waterGrad.addColorStop(0, '#38bdf8');
      waterGrad.addColorStop(1, '#0284c7');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, groundY + 14, width, Math.max(0, height - groundY));

      // Floating Meadow Island under the fulcrum
      const islandCenter = worldToScreen(0, -64);
      const islandW = Math.max(220, game.plankHalfW * 1.45) * game.camZoom;
      ctx.save();
      ctx.fillStyle = '#4ade80';
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(islandCenter.x, islandCenter.y + 18 * game.camZoom, islandW, 38 * game.camZoom, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawSeesawAndTower() {
    const pivot = getPivotScreenPos();
    const z = game.camZoom;

    // 1. Fulcrum Stand (Fixed Triangle Pedestal)
    ctx.save();
    ctx.translate(pivot.sx, pivot.sy);
    ctx.scale(z, z);

    // Fulcrum shadow
    ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
    ctx.beginPath();
    ctx.ellipse(0, 54, 48, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Wooden/Amber Triangle Fulcrum
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-34, 54);
    ctx.lineTo(34, 54);
    ctx.closePath();
    const fulcGrad = ctx.createLinearGradient(0, 0, 0, 54);
    fulcGrad.addColorStop(0, '#fbbf24');
    fulcGrad.addColorStop(1, '#d97706');
    ctx.fillStyle = fulcGrad;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#78350f';
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Decorative bolts on fulcrum
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(0, 34, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 2. Rotated Seesaw Plank + All Stacked Blocks!
    ctx.save();
    ctx.rotate(game.theta);

    const pw = game.plankHalfW;
    const pt = PLANK_THICKNESS;

    // Danger glow under plank if close to tipping
    const tiltRatio = Math.abs(game.theta) / game.maxTiltRad;
    if (tiltRatio > 0.65) {
      ctx.shadowColor = 'rgba(225, 29, 72, 0.65)';
      ctx.shadowBlur = 18;
    }

    // Wooden seesaw plank
    ctx.beginPath();
    ctx.roundRect(-pw, -pt / 2, pw * 2, pt, 8);
    const plankGrad = ctx.createLinearGradient(0, -pt / 2, 0, pt / 2);
    plankGrad.addColorStop(0, '#f59e0b');
    plankGrad.addColorStop(0.45, '#d97706');
    plankGrad.addColorStop(1, '#92400e');
    ctx.fillStyle = plankGrad;
    ctx.fill();
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = '#451a03';
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Center balance target mark on plank
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(-14, -pt / 2 + 2, 28, 4);
    // Left / Right end bumpers
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-pw + 4, -pt / 2 + 2, 8, pt - 4);
    ctx.fillRect(pw - 12, -pt / 2 + 2, 8, pt - 4);

    // Pivot pin in center
    ctx.fillStyle = '#e2e8f0';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Draw all stacked blocks in the plank's local space!
    const mood = tiltRatio > 0.62 ? 'nervous' : 'happy';
    for (const b of game.towerBlocks) {
      ctx.save();
      ctx.translate(b.lx, -b.ly);
      if (b.squash > 0) {
        const sx = 1 + b.squash * 0.45;
        const sy = 1 - b.squash * 0.35;
        ctx.translate(0, b.h * 0.5 * (1 - sy));
        ctx.scale(sx, sy);
      }
      drawBlockArt(ctx, b, mood, b.owner);
      ctx.restore();
    }

    ctx.restore(); // end seesaw rotation
    ctx.restore(); // end pivot transform
  }

  function drawCraneAndFalling() {
    const z = game.camZoom;

    // 1. Crane Rail, Rope & Held Block
    const craneScreen = worldToScreen(game.craneX, game.craneY);
    const railY = Math.max(14, craneScreen.y - 78 * z);

    ctx.save();
    // Subtle drop guide line (faint vertical dashed aim helper!)
    if (game.craneBlock && game.phase === 'playing') {
      ctx.save();
      ctx.strokeStyle =
        settings.mode === 'vs2p' && game.currentPlayer === 2
          ? 'rgba(2, 132, 199, 0.32)'
          : 'rgba(249, 115, 22, 0.32)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(craneScreen.x, craneScreen.y + 12 * z);
      ctx.lineTo(craneScreen.x, height - 60);
      ctx.stroke();
      ctx.restore();
    }

    // Overhead cable & trolley
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.25)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, railY);
    ctx.lineTo(width, railY);
    ctx.stroke();

    // Cable connecting trolley to hook
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = Math.max(2.2, 3 * z);
    ctx.beginPath();
    ctx.moveTo(craneScreen.x, railY);
    ctx.lineTo(craneScreen.x, craneScreen.y);
    ctx.stroke();

    // Trolley cart
    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(craneScreen.x - 18 * z, railY - 7 * z, 36 * z, 14 * z, 5);
    ctx.fill();
    ctx.stroke();

    // Claw / Hook
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 3 * z;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(craneScreen.x - 10 * z, craneScreen.y + 10 * z);
    ctx.lineTo(craneScreen.x, craneScreen.y - 2 * z);
    ctx.lineTo(craneScreen.x + 10 * z, craneScreen.y + 10 * z);
    ctx.stroke();

    // Held block hanging from hook + live tactical weight tag
    if (game.craneBlock) {
      const b = game.craneBlock;
      const bPos = worldToScreen(game.craneX, game.craneY - b.h / 2 - 12);
      const swayRot = Math.max(-0.16, Math.min(0.16, -game.craneVx * 0.00045));
      const ownerTag = settings.mode === 'solo' || game.phase === 'lobby' ? null : game.currentPlayer;
      ctx.save();
      ctx.translate(bPos.x, bPos.y);
      ctx.scale(z, z);
      ctx.rotate(swayRot);
      drawBlockArt(ctx, b, 'happy', ownerTag);
      ctx.restore();

      // Compact weight badge right beside the crane hook during gameplay
      if (game.phase === 'playing') {
        const tagText = `${b.weightIcon} ${b.weightLabel}`;
        ctx.save();
        ctx.font = '800 11.5px "Nunito", sans-serif';
        const tw = ctx.measureText(tagText).width + 14;
        const tx = Math.max(tw / 2 + 8, Math.min(width - tw / 2 - 8, bPos.x));
        const ty = bPos.y - (b.h / 2) * z - 24;
        ctx.fillStyle =
          b.id === 'anvil'
            ? '#1e293b'
            : b.isGolden
            ? '#fef08a'
            : b.mass >= 1.6
            ? '#ffedd5'
            : b.mass <= 0.9
            ? '#e0f2fe'
            : 'rgba(255, 255, 255, 0.92)';
        ctx.strokeStyle =
          b.id === 'anvil'
            ? '#fbbf24'
            : b.isGolden
            ? '#ca8a04'
            : b.mass >= 1.6
            ? '#ea580c'
            : b.mass <= 0.9
            ? '#0284c7'
            : '#94a3b8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(tx - tw / 2, ty - 10, tw, 20, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = b.id === 'anvil' ? '#fef08a' : '#0f172a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tagText, tx, ty + 0.5);
        ctx.restore();
      }
    }
    ctx.restore();

    // 2. Currently Falling Block (with speed lines for heavy Anvil!)
    if (game.fallingBlock) {
      const fb = game.fallingBlock;
      const sp = worldToScreen(fb.wx, fb.wy);
      ctx.save();
      if (fb.id === 'anvil') {
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.7)';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        [-16, 0, 16].forEach((ox) => {
          ctx.beginPath();
          ctx.moveTo(sp.x + ox * z, sp.y - (fb.h / 2 + 6) * z);
          ctx.lineTo(sp.x + ox * z, sp.y - (fb.h / 2 + 28) * z);
          ctx.stroke();
        });
      }
      ctx.translate(sp.x, sp.y);
      ctx.scale(z * 0.96, z * 1.05); // subtle vertical stretch while falling
      ctx.rotate(fb.rot);
      drawBlockArt(ctx, fb, 'nervous', fb.owner);
      ctx.restore();
    }

    // 3. Tumbling Debris
    for (const d of game.debris) {
      const sp = worldToScreen(d.wx, d.wy);
      ctx.save();
      ctx.translate(sp.x, sp.y);
      ctx.scale(z, z);
      ctx.rotate(d.rot);
      drawBlockArt(ctx, d, 'dizzy', d.owner);
      ctx.restore();
    }
  }

  function drawParticlesAndPopups() {
    const z = game.camZoom;

    // Particles
    for (const p of game.particles) {
      const sp = worldToScreen(p.wx, p.wy);
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.translate(sp.x, sp.y);
      if (p.star) {
        const r = p.r * z;
        ctx.beginPath();
        ctx.moveTo(0, -r * 1.4);
        ctx.lineTo(r * 0.45, -r * 0.45);
        ctx.lineTo(r * 1.4, 0);
        ctx.lineTo(r * 0.45, r * 0.45);
        ctx.lineTo(0, r * 1.4);
        ctx.lineTo(-r * 0.45, r * 0.45);
        ctx.lineTo(-r * 1.4, 0);
        ctx.lineTo(-r * 0.45, -r * 0.45);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.r * z, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Floating Popups
    for (const pop of game.popups) {
      const sp = worldToScreen(pop.wx, pop.wy);
      const alpha = Math.min(1, (pop.life / pop.maxLife) * 1.5);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `800 ${pop.size}px "Baloo 2", "Nunito", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.strokeText(pop.text, sp.x, sp.y);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, sp.x, sp.y);
      ctx.restore();
    }
  }

  function render() {
    ctx.save();
    if (game.shakeTime > 0) {
      const ox = (Math.random() * 2 - 1) * game.shakeIntensity;
      const oy = (Math.random() * 2 - 1) * game.shakeIntensity;
      ctx.translate(ox, oy);
    }

    drawSkyAndBackdrop();
    drawSeesawAndTower();
    drawCraneAndFalling();
    drawParticlesAndPopups();
    ctx.restore();
  }

  // ===== RAF Loop =====
  let lastTime = performance.now();
  function loop(now) {
    const rawDt = (now - lastTime) / 1000;
    lastTime = now;
    const dt = Math.min(rawDt, 0.035);

    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // ===== Lobby & UI Event Listeners =====
  function updateLobbyOptionVisibility() {
    const isCompetitive = settings.mode === 'vs2p' || settings.mode === 'bot';
    const showNames = settings.mode !== 'solo';

    seriesSection.classList.toggle('hidden', !isCompetitive);
    namesSection.classList.toggle('hidden', !showNames);
    p2InputWrap.classList.toggle('hidden', settings.mode === 'bot');
    partyToggleRow.classList.toggle('hidden', settings.mode !== 'vs2p');
  }

  modeGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.mode-card');
    if (!btn) return;
    audio.playClick();
    settings.mode = btn.dataset.mode;
    modeGrid.querySelectorAll('.mode-card').forEach((c) => c.classList.toggle('active', c === btn));
    updateLobbyOptionVisibility();
  });

  diffGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.choice-pill');
    if (!btn) return;
    audio.playClick();
    settings.difficulty = btn.dataset.diff;
    diffGroup.querySelectorAll('.choice-pill').forEach((c) => c.classList.toggle('active', c === btn));
  });

  seriesGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.choice-pill');
    if (!btn) return;
    audio.playClick();
    settings.bestOf = Number(btn.dataset.rounds);
    seriesGroup.querySelectorAll('.choice-pill').forEach((c) => c.classList.toggle('active', c === btn));
  });

  btnStartGame.addEventListener('click', () => {
    audio.playClick();
    startNewMatch();
  });

  btnDrop.addEventListener('click', (e) => {
    e.stopPropagation();
    if (settings.mode === 'bot' && game.currentPlayer === 2) return;
    triggerDrop();
  });

  // Tap/Click directly on canvas to drop
  canvas.addEventListener('pointerdown', (e) => {
    if (game.phase !== 'playing') return;
    if (settings.mode === 'bot' && game.currentPlayer === 2) return;
    e.preventDefault();
    triggerDrop();
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    // Do not intercept typing in player name inputs
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;

    if (e.code === 'KeyP' || e.code === 'Escape') {
      if (!helpModal.classList.contains('hidden')) {
        closeHelp();
        return;
      }
      if (game.phase === 'playing') {
        openPause();
      } else if (game.phase === 'paused') {
        closePause();
      }
      return;
    }

    if (game.phase !== 'playing') return;
    if (settings.mode === 'bot' && game.currentPlayer === 2) return;

    if (settings.mode === 'vs2p') {
      const p1Keys = ['Space', 'KeyW', 'KeyA', 'KeyS'];
      const p2Keys = ['Enter', 'ArrowUp', 'ArrowDown', 'KeyL'];
      if (game.currentPlayer === 1 && p1Keys.includes(e.code)) {
        e.preventDefault();
        triggerDrop();
      } else if (game.currentPlayer === 2 && p2Keys.includes(e.code)) {
        e.preventDefault();
        triggerDrop();
      }
    } else {
      if (['Space', 'Enter', 'ArrowDown', 'KeyW', 'KeyS'].includes(e.code)) {
        e.preventDefault();
        triggerDrop();
      }
    }
  });

  // Sound, Pause, Help, Menu buttons
  btnSound.addEventListener('click', () => {
    audio.toggle();
    syncSoundUI();
  });

  function openPause() {
    if (game.phase !== 'playing') return;
    audio.playClick();
    game.phase = 'paused';
    pauseModal.classList.remove('hidden');
  }

  function closePause() {
    if (game.phase !== 'paused') return;
    audio.playClick();
    game.phase = 'playing';
    pauseModal.classList.add('hidden');
  }

  btnPause.addEventListener('click', () => {
    if (game.phase === 'playing') openPause();
    else if (game.phase === 'paused') closePause();
  });
  btnResume.addEventListener('click', closePause);
  btnRestartFromPause.addEventListener('click', () => {
    audio.playClick();
    startNewMatch();
  });
  btnLobbyFromPause.addEventListener('click', () => {
    audio.playClick();
    setupLobbyDemo();
  });
  btnMenu.addEventListener('click', () => {
    audio.playClick();
    setupLobbyDemo();
  });

  function closeHelp() {
    audio.playClick();
    helpModal.classList.add('hidden');
    if (game.prevPhaseBeforeHelp === 'playing') {
      game.phase = 'playing';
    }
  }

  btnHelp.addEventListener('click', () => {
    audio.playClick();
    game.prevPhaseBeforeHelp = game.phase;
    if (game.phase === 'playing') game.phase = 'paused';
    helpModal.classList.remove('hidden');
  });
  btnCloseHelp.addEventListener('click', closeHelp);

  btnShuffleParty.addEventListener('click', () => {
    audio.playClick();
    const loser = game.roundLoser || game.lastDropper;
    pickRandomPartyPrompt(getPlayerName(loser));
  });

  btnPlayAgain.addEventListener('click', () => {
    audio.playClick();
    const isCompetitive = settings.mode === 'vs2p' || settings.mode === 'bot';
    if (isCompetitive && !game.matchOver) {
      game.roundNumber += 1;
      startRound();
    } else {
      startNewMatch();
    }
  });

  btnBackToLobby.addEventListener('click', () => {
    audio.playClick();
    setupLobbyDemo();
  });

  window.addEventListener('resize', resizeCanvas);

  // ===== Boot =====
  initAmbient();
  resizeCanvas();
  syncSoundUI();
  updateLobbyOptionVisibility();
  setupLobbyDemo();
  requestAnimationFrame(loop);
})();
