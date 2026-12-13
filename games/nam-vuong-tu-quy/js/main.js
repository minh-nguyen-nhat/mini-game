(function () {
const {
  WORLD,
  CHARACTERS,
  GAME_MODES,
  BOT_LEVELS,
  storage,
  BotController,
  sound,
  RunnerInstance,
  renderRunnerCanvas,
  drawCharacterSprite,
} = window.MarioDuel;

// DOM Elements
const arenaWrapper = document.getElementById('arenaWrapper');
const canvasP1 = document.getElementById('canvasP1');
const canvasP2 = document.getElementById('canvasP2');
const ctxP1 = canvasP1.getContext('2d');
const ctxP2 = canvasP2.getContext('2d');

const timerPillEl = document.getElementById('timerPill');
const timerLabelEl = document.getElementById('timerLabel');
const globalTimerEl = document.getElementById('globalTimer');
const globalSpeedEl = document.getElementById('globalSpeed');
const globalStageEl = document.getElementById('globalStage');
const recordPillEl = document.getElementById('recordPill');
const globalRecordEl = document.getElementById('globalRecord');

const raceBarEl = document.getElementById('raceBar');
const raceFillP1El = document.getElementById('raceFillP1');
const raceFillP2El = document.getElementById('raceFillP2');
const raceMarkerP1El = document.getElementById('raceMarkerP1');
const raceMarkerP2El = document.getElementById('raceMarkerP2');

const p1BadgeEl = document.getElementById('p1Badge');
const p2BadgeEl = document.getElementById('p2Badge');
const p1CharNameEl = document.getElementById('p1CharName');
const p2CharNameEl = document.getElementById('p2CharName');
const p1HeartsEl = document.getElementById('p1Hearts');
const p2HeartsEl = document.getElementById('p2Hearts');
const p1ScoreChipEl = document.getElementById('p1ScoreChip');
const p2ScoreChipEl = document.getElementById('p2ScoreChip');
const p1ScoreEl = document.getElementById('p1Score');
const p2ScoreEl = document.getElementById('p2Score');
const p1FoodIconEl = document.getElementById('p1FoodIcon');
const p2FoodIconEl = document.getElementById('p2FoodIcon');
const p1CoinsEl = document.getElementById('p1Coins');
const p2CoinsEl = document.getElementById('p2Coins');
const p1DistEl = document.getElementById('p1Dist');
const p2DistEl = document.getElementById('p2Dist');
const p1PowerFillEl = document.getElementById('p1PowerFill');
const p2PowerFillEl = document.getElementById('p2PowerFill');
const p1PowerLabelEl = document.getElementById('p1PowerLabel');
const p2PowerLabelEl = document.getElementById('p2PowerLabel');
const p2ControlsStripEl = document.getElementById('p2ControlsStrip');

const p1KoOverlay = document.getElementById('p1KoOverlay');
const p2KoOverlay = document.getElementById('p2KoOverlay');
const p1KoStatsEl = document.getElementById('p1KoStats');
const p2KoStatsEl = document.getElementById('p2KoStats');

const selectOverlay = document.getElementById('selectOverlay');
const selectGridEl = document.getElementById('selectGrid');
const countdownOverlay = document.getElementById('countdownOverlay');
const countdownNumber = document.getElementById('countdownNumber');
const pauseOverlay = document.getElementById('pauseOverlay');
const victoryOverlay = document.getElementById('victoryOverlay');
const victoryScoreboardEl = document.getElementById('victoryScoreboard');

const playerTypeGroupEl = document.getElementById('playerTypeGroup');
const botLevelGroupEl = document.getElementById('botLevelGroup');
const gameModeGroupEl = document.getElementById('gameModeGroup');
const modeHintTextEl = document.getElementById('modeHintText');

const p1PickerBadgeEl = document.getElementById('p1PickerBadge');
const p2PickerBadgeEl = document.getElementById('p2PickerBadge');
const p2PickerHintEl = document.getElementById('p2PickerHint');
const p2ReadyRowEl = document.getElementById('p2ReadyRow');
const p1CharCardsEl = document.getElementById('p1CharCards');
const p2CharCardsEl = document.getElementById('p2CharCards');
const p1ReadyBtn = document.getElementById('p1ReadyBtn');
const p2ReadyBtn = document.getElementById('p2ReadyBtn');

const btnStartGame = document.getElementById('btnStartGame');
const btnSound = document.getElementById('btnSound');
const btnMusic = document.getElementById('btnMusic');
const btnPause = document.getElementById('btnPause');
const btnBackMenu = document.getElementById('btnBackMenu');
const btnResume = document.getElementById('btnResume');
const btnRestartFromPause = document.getElementById('btnRestartFromPause');
const btnMenuFromPause = document.getElementById('btnMenuFromPause');
const btnRematch = document.getElementById('btnRematch');
const btnChangeChars = document.getElementById('btnChangeChars');

// State
let gameState = 'SELECT'; // SELECT | COUNTDOWN | PLAYING | PAUSED | FINISHED
let playerType = '2p';    // '2p' | 'bot' | 'solo'
let botLevel = 'medium';  // 'easy' | 'medium' | 'hard'
let gameMode = 'survival'; // 'survival' | 'time60' | 'race500'

let p1SelectedIdx = 0;
let p2SelectedIdx = 1;
let p1Ready = false;
let p2Ready = false;

let runner1 = null;
let runner2 = null;
const botAI = new BotController(botLevel);

let lastSpeedMilestone = 1;
let lastUrgentTick = -1;
let finishDelayTimer = 0;
let pendingWinner = null;
let lastFrameTime = performance.now();
let previewAnimTime = 0;
let previewCanvases = [];

const P2_KEYS_HTML = '<span><kbd>←</kbd><kbd>→</kbd> Di chuyển</span><span><kbd>↑</kbd> Nhảy ×2</span><span><kbd>↓</kbd> Cúi</span>';
const BOT_CTRL_HTML = '<span>🤖 Bot AI tự điều khiển</span>';

// Keyboard state keyed by physical e.code (works seamlessly with Vietnamese IME!)
const keysDown = new Set();

function isSolo() {
  return playerType === 'solo';
}

function isBotMatch() {
  return playerType === 'bot';
}

function activeWorldWidth() {
  return isSolo() ? WORLD.SOLO_WIDTH : WORLD.WIDTH;
}

function setupCanvasResolution(canvas, ctx, worldWidth) {
  const rect = canvas.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.floor(rect.width * dpr));
  const h = Math.max(1, Math.floor(rect.height * dpr));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const scaleX = canvas.width / worldWidth;
  const scaleY = canvas.height / WORLD.HEIGHT;
  if (scaleY >= scaleX) {
    // Uniform 1:1 scale with playfield raised into the center of the screen (~67% down)
    const idealGroundPx = canvas.height * 0.67;
    const minGroundPx = 88 * dpr + 235 * scaleX;
    const maxGroundPx = canvas.height - Math.max(76 * dpr, 74 * scaleX);
    const groundPx = Math.max(minGroundPx, Math.min(maxGroundPx, idealGroundPx));
    const offsetY = groundPx - WORLD.GROUND_Y * scaleX;
    ctx.setTransform(scaleX, 0, 0, scaleX, 0, offsetY);
    ctx._viewTopY = -offsetY / scaleX;
    ctx._viewBottomY = (canvas.height - offsetY) / scaleX;
  } else {
    ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
    ctx._viewTopY = 0;
    ctx._viewBottomY = WORLD.HEIGHT;
  }
}

function handleResize() {
  const w1 = runner1 ? runner1.worldWidth : activeWorldWidth();
  setupCanvasResolution(canvasP1, ctxP1, w1);
  if (!isSolo()) {
    const w2 = runner2 ? runner2.worldWidth : WORLD.WIDTH;
    setupCanvasResolution(canvasP2, ctxP2, w2);
  }
}

window.addEventListener('resize', handleResize);

// Mode & Player Type Selector UI
function refreshModeUI() {
  [...playerTypeGroupEl.querySelectorAll('.seg-btn')].forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.players === playerType);
  });
  [...botLevelGroupEl.querySelectorAll('.seg-btn')].forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.bot === botLevel);
  });
  [...gameModeGroupEl.querySelectorAll('.seg-btn')].forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === gameMode);
  });

  botLevelGroupEl.classList.toggle('hidden', !isBotMatch());
  arenaWrapper.classList.toggle('solo-mode', isSolo());
  selectGridEl.classList.toggle('solo-select', isSolo());
  recordPillEl.classList.toggle('hidden', !isSolo());

  const modeDef = GAME_MODES[gameMode] || GAME_MODES.survival;
  let hint = modeDef.desc;
  if (isSolo()) {
    const recLabel = storage.formatSoloRecordLabel(gameMode);
    globalRecordEl.textContent = recLabel;
    hint += ` · 🏆 Kỷ lục: ${recLabel}`;
  } else if (isBotMatch()) {
    hint += ` · 🤖 Bot ${BOT_LEVELS[botLevel].label}`;
  }
  modeHintTextEl.textContent = hint;

  // Update badges & controls labels
  if (isSolo()) {
    p1BadgeEl.textContent = '👤 SOLO';
    p1PickerBadgeEl.textContent = 'CHỌN NHÂN VẬT SOLO';
  } else if (isBotMatch()) {
    const diffLabel = BOT_LEVELS[botLevel].label.toUpperCase();
    p1BadgeEl.textContent = 'P1 · BẠN';
    p2BadgeEl.textContent = `🤖 ${diffLabel}`;
    p1PickerBadgeEl.textContent = 'NGƯỜI CHƠI 1 (BẠN)';
    p2PickerBadgeEl.textContent = `🤖 BOT AI (${BOT_LEVELS[botLevel].label})`;
    p2PickerHintEl.textContent = 'Chọn nhân vật cho Bot';
    p2ReadyRowEl.classList.add('hidden');
    p2ControlsStripEl.innerHTML = BOT_CTRL_HTML;
  } else {
    p1BadgeEl.textContent = 'P1 · TRÁI';
    p2BadgeEl.textContent = 'P2 · PHẢI';
    p1PickerBadgeEl.textContent = 'NGƯỜI CHƠI 1 (TRÁI)';
    p2PickerBadgeEl.textContent = 'NGƯỜI CHƠI 2 (PHẢI)';
    p2PickerHintEl.innerHTML = '<kbd>←</kbd><kbd>→</kbd> chọn · <kbd>↑</kbd> sẵn sàng';
    p2ReadyRowEl.classList.remove('hidden');
    p2ControlsStripEl.innerHTML = P2_KEYS_HTML;
  }

  // Toggle Time Attack score chip vs Hearts row
  const isTime = gameMode === 'time60';
  p1HeartsEl.classList.toggle('hidden', isTime);
  p2HeartsEl.classList.toggle('hidden', isTime);
  p1ScoreChipEl.classList.toggle('hidden', !isTime);
  p2ScoreChipEl.classList.toggle('hidden', !isTime);

  // Toggle Race 500m progress bar
  const isRace = gameMode === 'race500';
  raceBarEl.classList.toggle('hidden', !isRace);
  raceFillP2El.classList.toggle('hidden', isSolo());
  raceMarkerP2El.classList.toggle('hidden', isSolo());

  timerLabelEl.textContent = isTime ? 'CÒN LẠI' : 'THỜI GIAN';
  timerPillEl.classList.remove('timer-urgent');
  if (gameState === 'SELECT') {
    globalTimerEl.textContent = isTime ? formatTime(WORLD.TIME_ATTACK_SEC) : '00:00.0';
  }

  btnStartGame.textContent = isSolo()
    ? '🏁 BẮT ĐẦU SOLO! (Enter / Space)'
    : isBotMatch()
      ? '🤖 ĐẤU VỚI BOT! (Enter / Space)'
      : '🏁 BẮT ĐẦU ĐỐI KHÁNG! (Enter / Space)';
}

playerTypeGroupEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.seg-btn');
  if (!btn || !btn.dataset.players) return;
  sound.ensureContext();
  sound.playSelect();
  playerType = btn.dataset.players;
  p1Ready = false;
  p2Ready = false;
  refreshModeUI();
  refreshSelectionUI();
  initIdlePreviewRunners();
  handleResize();
});

botLevelGroupEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.seg-btn');
  if (!btn || !btn.dataset.bot) return;
  sound.ensureContext();
  sound.playSelect();
  botLevel = btn.dataset.bot;
  botAI.setLevel(botLevel);
  refreshModeUI();
});

gameModeGroupEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.seg-btn');
  if (!btn || !btn.dataset.mode) return;
  sound.ensureContext();
  sound.playSelect();
  gameMode = btn.dataset.mode;
  refreshModeUI();
  initIdlePreviewRunners();
});

// Build Character Selection Cards
function buildCharacterCards() {
  previewCanvases = [];
  p1CharCardsEl.innerHTML = '';
  p2CharCardsEl.innerHTML = '';

  CHARACTERS.forEach((ch, idx) => {
    const card1 = createCharCard(ch, idx, 1);
    const card2 = createCharCard(ch, idx, 2);
    p1CharCardsEl.appendChild(card1);
    p2CharCardsEl.appendChild(card2);
  });

  refreshModeUI();
  refreshSelectionUI();
}

function createCharCard(ch, idx, playerNum) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'char-card';
  card.dataset.idx = String(idx);

  const canvas = document.createElement('canvas');
  canvas.width = 144;
  canvas.height = 144;
  canvas.className = 'char-preview-canvas';
  previewCanvases.push({ canvas, charDef: ch, playerNum, idx });

  const tag = document.createElement('span');
  tag.className = 'char-season-tag';
  tag.style.background = ch.tagBg;
  tag.textContent = ch.seasonTag;

  const title = document.createElement('div');
  title.className = 'char-card-title';
  title.textContent = ch.name;

  const desc = document.createElement('div');
  desc.className = 'char-card-desc';
  desc.textContent = `${ch.tagline} · Thích ${ch.food.icon} ${ch.food.label}`;

  card.append(canvas, tag, title, desc);
  card.addEventListener('click', () => {
    sound.ensureContext();
    sound.playSelect();
    if (playerNum === 1) {
      p1SelectedIdx = idx;
      p1Ready = false;
    } else {
      p2SelectedIdx = idx;
      p2Ready = false;
    }
    refreshSelectionUI();
    initIdlePreviewRunners();
  });

  return card;
}

function refreshSelectionUI() {
  [...p1CharCardsEl.children].forEach((el, i) => {
    el.classList.toggle('selected-p1', i === p1SelectedIdx);
  });
  [...p2CharCardsEl.children].forEach((el, i) => {
    el.classList.toggle('selected-p2', i === p2SelectedIdx);
  });

  p1ReadyBtn.classList.toggle('is-ready', p1Ready);
  if (isSolo() || isBotMatch()) {
    p1ReadyBtn.textContent = `▶ Bắt đầu ngay với ${CHARACTERS[p1SelectedIdx].name} (W)`;
  } else {
    p1ReadyBtn.textContent = p1Ready
      ? `✅ Sẵn sàng (${CHARACTERS[p1SelectedIdx].name})`
      : 'Nhấn W để Sẵn sàng';
  }

  p2ReadyBtn.classList.toggle('is-ready', p2Ready);
  p2ReadyBtn.textContent = p2Ready
    ? `✅ Sẵn sàng (${CHARACTERS[p2SelectedIdx].name})`
    : 'Nhấn ↑ để Sẵn sàng';

  p1CharNameEl.textContent = CHARACTERS[p1SelectedIdx].name;
  p2CharNameEl.textContent = CHARACTERS[p2SelectedIdx].name;
  p1FoodIconEl.textContent = CHARACTERS[p1SelectedIdx].food.icon;
  p2FoodIconEl.textContent = CHARACTERS[p2SelectedIdx].food.icon;
}

function toggleReady(playerNum) {
  sound.ensureContext();
  if (isSolo() || isBotMatch()) {
    if (playerNum === 1) {
      sound.playReady();
      startCountdownAndMatch();
    }
    return;
  }
  if (playerNum === 1) {
    p1Ready = !p1Ready;
  } else {
    p2Ready = !p2Ready;
  }
  sound.playReady();
  refreshSelectionUI();

  if (p1Ready && p2Ready) {
    startCountdownAndMatch();
  }
}

p1ReadyBtn.addEventListener('click', () => toggleReady(1));
p2ReadyBtn.addEventListener('click', () => toggleReady(2));
btnStartGame.addEventListener('click', () => {
  sound.ensureContext();
  startCountdownAndMatch();
});

btnSound.addEventListener('click', () => {
  sound.ensureContext();
  sound.sfxEnabled = !sound.sfxEnabled;
  btnSound.classList.toggle('muted', !sound.sfxEnabled);
  btnSound.textContent = sound.sfxEnabled ? '🔊 Âm thanh' : '🔇 Tắt tiếng';
});

btnMusic.addEventListener('click', () => {
  sound.ensureContext();
  sound.musicEnabled = !sound.musicEnabled;
  btnMusic.classList.toggle('muted', !sound.musicEnabled);
  btnMusic.textContent = sound.musicEnabled ? '🎵 Nhạc' : '🎵 Tắt nhạc';
});

btnPause.addEventListener('click', () => togglePause());
btnResume.addEventListener('click', () => togglePause(false));
btnRestartFromPause.addEventListener('click', () => startCountdownAndMatch());
btnMenuFromPause.addEventListener('click', () => openCharacterSelect());
btnBackMenu.addEventListener('click', () => openCharacterSelect());
btnRematch.addEventListener('click', () => startCountdownAndMatch());
btnChangeChars.addEventListener('click', () => openCharacterSelect());

function handlePvpAttack(senderPlayerIdx) {
  if (isSolo()) return;
  if (senderPlayerIdx === 1 && runner2 && runner2.alive) {
    runner2.receiveAttack();
  } else if (senderPlayerIdx === 2 && runner1 && runner1.alive) {
    runner1.receiveAttack();
  }
}

function buildRunnerOptions() {
  return {
    mode: gameMode,
    solo: isSolo(),
    worldWidth: activeWorldWidth(),
  };
}

function initIdlePreviewRunners() {
  const seed = 202612;
  const opts = buildRunnerOptions();
  runner1 = new RunnerInstance(1, CHARACTERS[p1SelectedIdx], seed, isSolo() ? null : handlePvpAttack, opts);
  runner2 = isSolo() ? null : new RunnerInstance(2, CHARACTERS[p2SelectedIdx], seed, handlePvpAttack, opts);
  updatePlayerHUD(runner1, p1HeartsEl, p1CoinsEl, p1DistEl, p1PowerFillEl, p1PowerLabelEl, p1ScoreEl);
  if (runner2) {
    updatePlayerHUD(runner2, p2HeartsEl, p2CoinsEl, p2DistEl, p2PowerFillEl, p2PowerLabelEl, p2ScoreEl);
  }
  updateRaceBar();
}

function openCharacterSelect() {
  gameState = 'SELECT';
  sound.stopBgm();
  p1Ready = false;
  p2Ready = false;
  pendingWinner = null;
  finishDelayTimer = 0;
  lastUrgentTick = -1;

  selectOverlay.classList.remove('hidden');
  pauseOverlay.classList.add('hidden');
  victoryOverlay.classList.add('hidden');
  countdownOverlay.classList.add('hidden');
  p1KoOverlay.classList.add('hidden');
  p2KoOverlay.classList.add('hidden');
  btnPause.classList.add('hidden');
  btnBackMenu.classList.add('hidden');

  globalSpeedEl.textContent = '1.0x';
  globalStageEl.textContent = 'Cấp 1';

  refreshModeUI();
  refreshSelectionUI();
  initIdlePreviewRunners();
  handleResize();
}

let countdownTimeouts = [];
function clearCountdowns() {
  countdownTimeouts.forEach((id) => clearTimeout(id));
  countdownTimeouts = [];
}

function startCountdownAndMatch() {
  clearCountdowns();
  sound.ensureContext();
  sound.stopBgm();

  const matchSeed = Math.floor(Math.random() * 1000000000);
  const opts = buildRunnerOptions();
  runner1 = new RunnerInstance(1, CHARACTERS[p1SelectedIdx], matchSeed, isSolo() ? null : handlePvpAttack, opts);
  runner2 = isSolo() ? null : new RunnerInstance(2, CHARACTERS[p2SelectedIdx], matchSeed, handlePvpAttack, opts);
  botAI.setLevel(botLevel);
  botAI.reset();

  lastSpeedMilestone = 1;
  lastUrgentTick = -1;
  pendingWinner = null;
  finishDelayTimer = 0;

  selectOverlay.classList.add('hidden');
  pauseOverlay.classList.add('hidden');
  victoryOverlay.classList.add('hidden');
  p1KoOverlay.classList.add('hidden');
  p2KoOverlay.classList.add('hidden');
  btnPause.classList.remove('hidden');
  btnBackMenu.classList.remove('hidden');

  refreshModeUI();
  refreshSelectionUI();
  globalTimerEl.textContent = gameMode === 'time60' ? formatTime(WORLD.TIME_ATTACK_SEC) : '00:00.0';
  globalSpeedEl.textContent = '1.0x';
  globalStageEl.textContent = 'Cấp 1';
  timerPillEl.classList.remove('timer-urgent');

  updatePlayerHUD(runner1, p1HeartsEl, p1CoinsEl, p1DistEl, p1PowerFillEl, p1PowerLabelEl, p1ScoreEl);
  if (runner2) {
    updatePlayerHUD(runner2, p2HeartsEl, p2CoinsEl, p2DistEl, p2PowerFillEl, p2PowerLabelEl, p2ScoreEl);
  }
  updateRaceBar();
  handleResize();

  gameState = 'COUNTDOWN';
  countdownOverlay.classList.remove('hidden');

  const steps = ['3', '2', '1', 'CHẠY!'];
  steps.forEach((label, idx) => {
    const id = setTimeout(() => {
      if (gameState !== 'COUNTDOWN') return;
      countdownNumber.textContent = label;
      countdownNumber.style.animation = 'none';
      void countdownNumber.offsetWidth;
      countdownNumber.style.animation = 'countPop 0.65s ease-out';
      sound.playCountdown(idx === steps.length - 1);

      if (idx === steps.length - 1) {
        gameState = 'PLAYING';
        sound.setBgmSpeed(1.0);
        sound.startBgm();
        const hideId = setTimeout(() => {
          countdownOverlay.classList.add('hidden');
        }, 480);
        countdownTimeouts.push(hideId);
      }
    }, idx * 650);
    countdownTimeouts.push(id);
  });
}

function togglePause(forcePause = null) {
  if (gameState !== 'PLAYING' && gameState !== 'PAUSED') return;
  const shouldPause = forcePause !== null ? forcePause : gameState === 'PLAYING';
  if (shouldPause) {
    gameState = 'PAUSED';
    pauseOverlay.classList.remove('hidden');
    sound.stopBgm();
  } else {
    gameState = 'PLAYING';
    pauseOverlay.classList.add('hidden');
    sound.startBgm();
  }
}

// Keyboard handling
window.addEventListener('keydown', (e) => {
  const gameCodes = [
    'KeyW', 'KeyA', 'KeyS', 'KeyD',
    'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
    'Space', 'Enter', 'Escape', 'KeyP', 'KeyM',
  ];
  if (gameCodes.includes(e.code)) {
    e.preventDefault();
  }

  if (e.repeat) {
    keysDown.add(e.code);
    return;
  }

  keysDown.add(e.code);
  sound.ensureContext();

  if (e.code === 'KeyM') {
    btnSound.click();
    return;
  }

  if (gameState === 'SELECT') {
    if (e.code === 'KeyA' || (isSolo() && e.code === 'ArrowLeft')) {
      p1SelectedIdx = (p1SelectedIdx + CHARACTERS.length - 1) % CHARACTERS.length;
      p1Ready = false;
      sound.playSelect();
      refreshSelectionUI();
      initIdlePreviewRunners();
    } else if (e.code === 'KeyD' || (isSolo() && e.code === 'ArrowRight')) {
      p1SelectedIdx = (p1SelectedIdx + 1) % CHARACTERS.length;
      p1Ready = false;
      sound.playSelect();
      refreshSelectionUI();
      initIdlePreviewRunners();
    } else if (e.code === 'KeyW' || (isSolo() && e.code === 'ArrowUp')) {
      toggleReady(1);
    } else if (!isSolo() && e.code === 'ArrowLeft') {
      p2SelectedIdx = (p2SelectedIdx + CHARACTERS.length - 1) % CHARACTERS.length;
      p2Ready = false;
      sound.playSelect();
      refreshSelectionUI();
      initIdlePreviewRunners();
    } else if (!isSolo() && e.code === 'ArrowRight') {
      p2SelectedIdx = (p2SelectedIdx + 1) % CHARACTERS.length;
      p2Ready = false;
      sound.playSelect();
      refreshSelectionUI();
      initIdlePreviewRunners();
    } else if (playerType === '2p' && e.code === 'ArrowUp') {
      toggleReady(2);
    } else if (e.code === 'Enter' || e.code === 'Space') {
      startCountdownAndMatch();
    }
  } else if (gameState === 'PLAYING' || gameState === 'PAUSED') {
    if (e.code === 'KeyP' || e.code === 'Escape') {
      togglePause();
    }
  } else if (gameState === 'FINISHED') {
    if (e.code === 'Enter' || e.code === 'Space') {
      startCountdownAndMatch();
    }
  }
});

window.addEventListener('keyup', (e) => {
  keysDown.delete(e.code);
});

window.addEventListener('blur', () => {
  keysDown.clear();
});

function formatTime(sec) {
  const clamped = Math.max(0, sec);
  const mins = Math.floor(clamped / 60);
  const rem = clamped % 60;
  const whole = Math.floor(rem);
  const tenths = Math.floor((rem - whole) * 10);
  return `${String(mins).padStart(2, '0')}:${String(whole).padStart(2, '0')}.${tenths}`;
}

function renderHeartSvg(state, idPrefix) {
  const heartPath = 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';
  if (state === 'full') {
    return `<svg class="heart-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="${heartPath}" fill="#ff3b5c" stroke="#66071d" stroke-width="1.6"/></svg>`;
  }
  if (state === 'half') {
    return `<svg class="heart-svg" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="${idPrefix}"><rect x="0" y="0" width="12" height="24"/></clipPath></defs><path d="${heartPath}" fill="#2b2f4a" stroke="#66071d" stroke-width="1.6"/><path d="${heartPath}" fill="#ff3b5c" clip-path="url(#${idPrefix})"/></svg>`;
  }
  return `<svg class="heart-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="${heartPath}" fill="#2b2f4a" stroke="#474e75" stroke-width="1.6"/></svg>`;
}

function updatePlayerHUD(runner, heartsEl, coinsEl, distEl, fillEl, labelEl, scoreEl) {
  const totalSlots = WORLD.MAX_HALF_HEARTS / 2;
  let html = '';
  for (let i = 0; i < totalSlots; i++) {
    const slotUnits = runner.halfHearts - i * 2;
    const st = slotUnits >= 2 ? 'full' : slotUnits === 1 ? 'half' : 'empty';
    html += renderHeartSvg(st, `hh_${runner.playerIndex}_${i}`);
  }
  if (runner.alive && runner.player.hasMushroomShield) {
    html += '<span title="Siêu Khiên Nấm">🛡️</span>';
  }
  if (runner.alive && runner.player.starTimer > 0) {
    html += '<span title="Sao Bất Tử">⭐</span>';
  }
  heartsEl.innerHTML = html;

  coinsEl.textContent = String(runner.coins);
  if (gameMode === 'race500') {
    distEl.textContent = `${runner.distance}/${WORLD.RACE_GOAL_M}m`;
  } else {
    distEl.textContent = `${runner.distance}m`;
  }
  distEl.parentElement.classList.toggle('milestone-flash', runner.milestoneFlashTimer > 0);

  if (scoreEl && gameMode === 'time60') {
    scoreEl.textContent = `${runner.getTimeAttackScore()} đ`;
  }

  const pct = Math.min(100, (runner.coinMeter / WORLD.COINS_FOR_POWER) * 100);
  fillEl.style.width = `${pct}%`;

  const food = runner.charDef.food;
  let nextReward = '❤️ Hồi tim';
  if (gameMode === 'time60' || runner.halfHearts >= WORLD.MAX_HALF_HEARTS) {
    if (!runner.player.hasMushroomShield) {
      nextReward = '🛡️ Khiên';
    } else {
      nextReward = runner.solo ? `+5 ${food.icon}` : '🚀 Tên lửa';
    }
  }
  labelEl.textContent = `${runner.coinMeter}/${WORLD.COINS_FOR_POWER} ${food.icon} → ${nextReward}`;
}

function updateRaceBar() {
  if (gameMode !== 'race500' || !runner1) return;
  const p1Pct = Math.min(100, (runner1.distance / WORLD.RACE_GOAL_M) * 100);
  raceFillP1El.style.width = `${p1Pct}%`;
  raceMarkerP1El.style.left = `${p1Pct}%`;
  raceMarkerP1El.textContent = `${isSolo() ? '' : 'P1 '}${runner1.charDef.food.icon}`;

  if (!isSolo() && runner2) {
    const p2Pct = Math.min(100, (runner2.distance / WORLD.RACE_GOAL_M) * 100);
    raceFillP2El.style.width = `${p2Pct}%`;
    raceMarkerP2El.style.left = `${p2Pct}%`;
    raceMarkerP2El.textContent = `${isBotMatch() ? '🤖' : 'P2'} ${runner2.charDef.food.icon}`;
  }
}

function showVictoryScreen() {
  gameState = 'FINISHED';
  sound.stopBgm();
  sound.playVictory();
  timerPillEl.classList.remove('timer-urgent');

  const titleEl = document.getElementById('victoryTitle');
  const storyEl = document.getElementById('victoryStory');
  const crownEl = document.getElementById('victoryCrown');
  const scoreCardP1 = document.getElementById('scoreCardP1');
  const scoreCardP2 = document.getElementById('scoreCardP2');
  const resP1Badge = document.getElementById('resP1Badge');
  const resP2Badge = document.getElementById('resP2Badge');
  const resP1ScoreRow = document.getElementById('resP1ScoreRow');
  const resP2ScoreRow = document.getElementById('resP2ScoreRow');

  const isTime = gameMode === 'time60';
  resP1ScoreRow.classList.toggle('hidden', !isTime);
  resP2ScoreRow.classList.toggle('hidden', !isTime);
  victoryScoreboardEl.classList.toggle('solo-board', isSolo());

  const t1 = runner1.finishTime ?? (runner1.alive ? runner1.elapsed : (runner1.koTime ?? runner1.elapsed));

  if (isSolo()) {
    const completedGoal = gameMode === 'race500' && runner1.finishedRace;
    const { isNewRecord } = storage.updateSoloRecord(gameMode, runner1, completedGoal);
    globalRecordEl.textContent = storage.formatSoloRecordLabel(gameMode);

    scoreCardP1.classList.toggle('winner-card', isNewRecord || completedGoal || isTime);
    resP1Badge.textContent = '👤 SOLO';

    if (gameMode === 'race500') {
      if (completedGoal) {
        crownEl.textContent = isNewRecord ? '👑🎉🏰' : '👑🏰💖';
        titleEl.textContent = isNewRecord ? '🎉 KỶ LỤC ĐUA 500M MỚI!' : '🏆 GIẢI CỨU THÀNH CÔNG!';
        storyEl.textContent = `${runner1.charDef.name} chạm Lâu Đài 500m trong ${t1.toFixed(1)} giây!`;
      } else {
        crownEl.textContent = '💥🏰';
        titleEl.textContent = 'CHƯA TỚI ĐÍCH 500M!';
        storyEl.textContent = `${runner1.charDef.name} dừng ở ${runner1.distance}m — thử lại nhé!`;
      }
    } else if (isTime) {
      crownEl.textContent = isNewRecord ? '🎉⏱️🏆' : '⏱️⭐';
      titleEl.textContent = isNewRecord ? '🎉 KỶ LỤC 60 GIÂY MỚI!' : '⏱️ HẾT GIỜ 60 GIÂY!';
      storyEl.textContent = `${runner1.charDef.name} ghi được ${runner1.getTimeAttackScore()} điểm!`;
    } else {
      crownEl.textContent = isNewRecord ? '🎉🏆👑' : '🏁🍄';
      titleEl.textContent = isNewRecord ? '🎉 KỶ LỤC SINH TỒN MỚI!' : 'KẾT THÚC LƯỢT CHƠI!';
      storyEl.textContent = `${runner1.charDef.name} chạy được ${runner1.distance}m (${t1.toFixed(1)}s).`;
    }

    document.getElementById('resP1Char').textContent = runner1.charDef.name;
    document.getElementById('resP1Score').textContent = `${runner1.getTimeAttackScore()} đ`;
    document.getElementById('resP1Time').textContent = `${t1.toFixed(1)} giây`;
    document.getElementById('resP1Coins').textContent = `${runner1.coins} ${runner1.charDef.food.icon}`;
    document.getElementById('resP1Dist').textContent = `${runner1.distance}m`;
    document.getElementById('victoryMeta').textContent = `🏆 Kỷ lục (${GAME_MODES[gameMode].name}): ${storage.formatSoloRecordLabel(gameMode)} · Tốc độ tối đa ${runner1.speedMult.toFixed(2)}x`;
    victoryOverlay.classList.remove('hidden');
    return;
  }

  // 2P or Bot match
  const t2 = runner2.finishTime ?? (runner2.alive ? runner2.elapsed : (runner2.koTime ?? runner2.elapsed));
  let winner = pendingWinner; // 1 | 2 | 0
  if (winner === null) {
    if (isTime) {
      const s1 = runner1.getTimeAttackScore();
      const s2 = runner2.getTimeAttackScore();
      if (s1 !== s2) winner = s1 > s2 ? 1 : 2;
      else if (runner1.coins !== runner2.coins) winner = runner1.coins > runner2.coins ? 1 : 2;
      else winner = 0;
    } else if (gameMode === 'race500') {
      if (runner1.finishedRace && !runner2.finishedRace) winner = 1;
      else if (runner2.finishedRace && !runner1.finishedRace) winner = 2;
      else if (runner1.alive && !runner2.alive) winner = 1;
      else if (runner2.alive && !runner1.alive) winner = 2;
      else if (runner1.distance !== runner2.distance) winner = runner1.distance > runner2.distance ? 1 : 2;
      else winner = 0;
    } else {
      if (runner1.alive && !runner2.alive) winner = 1;
      else if (runner2.alive && !runner1.alive) winner = 2;
      else if (Math.abs(t1 - t2) > 0.05) winner = t1 > t2 ? 1 : 2;
      else if (runner1.coins !== runner2.coins) winner = runner1.coins > runner2.coins ? 1 : 2;
      else winner = 0;
    }
  }

  scoreCardP1.classList.toggle('winner-card', winner === 1);
  scoreCardP2.classList.toggle('winner-card', winner === 2);
  resP1Badge.textContent = isBotMatch() ? 'P1 · BẠN' : 'P1 · TRÁI';
  resP2Badge.textContent = isBotMatch() ? `🤖 BOT · ${BOT_LEVELS[botLevel].label.toUpperCase()}` : 'P2 · PHẢI';
  crownEl.textContent = '👑🏰💖';

  const p1Label = isBotMatch() ? 'BẠN' : 'NGƯỜI CHƠI 1';
  const p2Label = isBotMatch() ? `BOT (${BOT_LEVELS[botLevel].label})` : 'NGƯỜI CHƠI 2';

  if (winner === 1) {
    titleEl.textContent = `🏆 ${p1Label} CHIẾN THẮNG!`;
    storyEl.textContent = gameMode === 'race500'
      ? `${runner1.charDef.name} chạm Lâu Đài 500m trước và giải cứu Công Chúa!`
      : isTime
        ? `${runner1.charDef.name} dẫn đầu với ${runner1.getTimeAttackScore()} điểm trong 60 giây!`
        : `${runner1.charDef.name} trụ vững lâu nhất và giải cứu Công Chúa!`;
  } else if (winner === 2) {
    titleEl.textContent = `🏆 ${p2Label} CHIẾN THẮNG!`;
    storyEl.textContent = gameMode === 'race500'
      ? `${runner2.charDef.name} chạm Lâu Đài 500m trước và giải cứu Công Chúa!`
      : isTime
        ? `${runner2.charDef.name} dẫn đầu với ${runner2.getTimeAttackScore()} điểm trong 60 giây!`
        : `${runner2.charDef.name} trụ vững lâu nhất và giải cứu Công Chúa!`;
  } else {
    titleEl.textContent = '🤝 HÒA NHAU KỊCH TÍNH!';
    storyEl.textContent = `Cả ${runner1.charDef.name} và ${runner2.charDef.name} ngang tài ngang sức!`;
  }

  document.getElementById('resP1Char').textContent = runner1.charDef.name;
  document.getElementById('resP2Char').textContent = runner2.charDef.name;
  document.getElementById('resP1Score').textContent = `${runner1.getTimeAttackScore()} đ`;
  document.getElementById('resP2Score').textContent = `${runner2.getTimeAttackScore()} đ`;
  document.getElementById('resP1Time').textContent = `${t1.toFixed(1)}s`;
  document.getElementById('resP2Time').textContent = `${t2.toFixed(1)}s`;
  document.getElementById('resP1Coins').textContent = `${runner1.coins} ${runner1.charDef.food.icon}`;
  document.getElementById('resP2Coins').textContent = `${runner2.coins} ${runner2.charDef.food.icon}`;
  document.getElementById('resP1Dist').textContent = `${runner1.distance}m`;
  document.getElementById('resP2Dist').textContent = `${runner2.distance}m`;

  const maxSpd = Math.max(runner1.speedMult, runner2.speedMult);
  document.getElementById('victoryMeta').textContent = `${GAME_MODES[gameMode].shortLabel} · Tốc độ tối đa ${maxSpd.toFixed(2)}x`;

  victoryOverlay.classList.remove('hidden');
}

function renderCharacterSelectPreviews(timeSec) {
  if (gameState !== 'SELECT') return;
  for (const item of previewCanvases) {
    const ctx = item.canvas.getContext('2d');
    ctx.clearRect(0, 0, 144, 144);
    const isSel =
      (item.playerNum === 1 && item.idx === p1SelectedIdx) ||
      (item.playerNum === 2 && item.idx === p2SelectedIdx);
    drawCharacterSprite(ctx, item.charDef, {
      cx: 72,
      bottomY: 126,
      scale: isSel ? 1.52 : 1.32,
      crouching: false,
      onGround: true,
      vy: 0,
      runPhase: isSel ? timeSec * 12 : timeSec * 3,
      timeSec,
    });
  }
}

function tick(now) {
  const rawDt = (now - lastFrameTime) / 1000;
  lastFrameTime = now;
  const dt = Math.min(0.04, Math.max(0.001, rawDt));
  previewAnimTime += dt;

  handleResize();

  if (gameState === 'PLAYING' && runner1) {
    const p1Input = isSolo()
      ? {
          left: keysDown.has('KeyA') || keysDown.has('ArrowLeft'),
          right: keysDown.has('KeyD') || keysDown.has('ArrowRight'),
          up: keysDown.has('KeyW') || keysDown.has('ArrowUp'),
          down: keysDown.has('KeyS') || keysDown.has('ArrowDown'),
        }
      : {
          left: keysDown.has('KeyA'),
          right: keysDown.has('KeyD'),
          up: keysDown.has('KeyW'),
          down: keysDown.has('KeyS'),
        };

    runner1.update(dt, p1Input);

    if (!isSolo() && runner2) {
      const p2Input = isBotMatch()
        ? botAI.getInput(runner2, dt)
        : {
            left: keysDown.has('ArrowLeft'),
            right: keysDown.has('ArrowRight'),
            up: keysDown.has('ArrowUp'),
            down: keysDown.has('ArrowDown'),
          };
      runner2.update(dt, p2Input);
    }

    // Update top bar time, speed & stage
    const leadElapsed = runner2 ? Math.max(runner1.elapsed, runner2.elapsed) : runner1.elapsed;
    const leadSpeed = runner2 ? Math.max(runner1.speedMult, runner2.speedMult) : runner1.speedMult;
    const leadStage = runner2 ? Math.max(runner1.stage, runner2.stage) : runner1.stage;

    if (gameMode === 'time60') {
      const remaining = Math.max(0, WORLD.TIME_ATTACK_SEC - leadElapsed);
      globalTimerEl.textContent = formatTime(remaining);
      timerPillEl.classList.toggle('timer-urgent', remaining <= 10.0 && remaining > 0);
      const ceilSec = Math.ceil(remaining);
      if (ceilSec <= 5 && ceilSec >= 1 && ceilSec !== lastUrgentTick) {
        lastUrgentTick = ceilSec;
        sound.playCountdown(false);
      }
      if (remaining <= 0 && pendingWinner === null) {
        if (isSolo()) {
          pendingWinner = 1;
        } else {
          const s1 = runner1.getTimeAttackScore();
          const s2 = runner2.getTimeAttackScore();
          pendingWinner = s1 > s2 ? 1 : s2 > s1 ? 2 : 0;
        }
        finishDelayTimer = 0.45;
      }
    } else {
      globalTimerEl.textContent = formatTime(leadElapsed);
    }

    globalSpeedEl.textContent = `${leadSpeed.toFixed(1)}x`;
    globalStageEl.textContent = `Cấp ${leadStage}`;
    sound.setBgmSpeed(leadSpeed);

    // Subtle speed milestone chime every +0.3x
    const anyAlive = runner1.alive || (runner2 && runner2.alive);
    const currentMilestone = Math.floor((leadSpeed - 1.0) / 0.3) + 1;
    if (currentMilestone > lastSpeedMilestone && anyAlive) {
      lastSpeedMilestone = currentMilestone;
      sound.playSpeedUp();
    }

    // Check KO overlays (survival & race500)
    if (!runner1.alive && p1KoOverlay.classList.contains('hidden')) {
      p1KoOverlay.classList.remove('hidden');
      p1KoStatsEl.textContent = `${runner1.koReason} · ${runner1.koTime.toFixed(1)}s`;
    }
    if (runner2 && !runner2.alive && p2KoOverlay.classList.contains('hidden')) {
      p2KoOverlay.classList.remove('hidden');
      p2KoStatsEl.textContent = `${runner2.koReason} · ${runner2.koTime.toFixed(1)}s`;
    }

    // Victory / End conditions
    if (pendingWinner === null) {
      if (isSolo()) {
        if (gameMode === 'race500' && runner1.finishedRace) {
          pendingWinner = 1;
          finishDelayTimer = 0.75;
        } else if (!runner1.alive) {
          pendingWinner = 0;
          finishDelayTimer = 0.75;
        }
      } else if (runner2) {
        if (gameMode === 'race500' && (runner1.finishedRace || runner2.finishedRace)) {
          if (runner1.finishedRace && !runner2.finishedRace) pendingWinner = 1;
          else if (runner2.finishedRace && !runner1.finishedRace) pendingWinner = 2;
          else pendingWinner = runner1.finishTime <= runner2.finishTime ? 1 : 2;
          finishDelayTimer = 0.75;
        } else if (!runner1.alive || !runner2.alive) {
          if (runner1.alive && !runner2.alive) pendingWinner = 1;
          else if (runner2.alive && !runner1.alive) pendingWinner = 2;
          else if (runner1.coins > runner2.coins) pendingWinner = 1;
          else if (runner2.coins > runner1.coins) pendingWinner = 2;
          else pendingWinner = 0;
          finishDelayTimer = 0.85;
        }
      }
    } else {
      finishDelayTimer -= dt;
      if (finishDelayTimer <= 0) {
        showVictoryScreen();
      }
    }

    updatePlayerHUD(runner1, p1HeartsEl, p1CoinsEl, p1DistEl, p1PowerFillEl, p1PowerLabelEl, p1ScoreEl);
    if (runner2) {
      updatePlayerHUD(runner2, p2HeartsEl, p2CoinsEl, p2DistEl, p2PowerFillEl, p2PowerLabelEl, p2ScoreEl);
    }
    updateRaceBar();
  } else if (runner1) {
    runner1.animTime += dt * 0.6;
    if (runner2) runner2.animTime += dt * 0.6;
  }

  if (runner1) {
    renderRunnerCanvas(ctxP1, runner1, previewAnimTime);
  }
  if (!isSolo() && runner2) {
    renderRunnerCanvas(ctxP2, runner2, previewAnimTime);
  }

  renderCharacterSelectPreviews(previewAnimTime);
  requestAnimationFrame(tick);
}

// Initialize
buildCharacterCards();
initIdlePreviewRunners();
handleResize();
requestAnimationFrame(tick);
})();
