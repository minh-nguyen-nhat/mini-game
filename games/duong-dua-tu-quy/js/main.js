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
const p2PaneEl = document.getElementById('p2Pane');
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
const p1ControlsStripEl = document.getElementById('p1ControlsStrip');
const p2ControlsStripEl = document.getElementById('p2ControlsStrip');
const p1GestureFxEl = document.getElementById('p1GestureFx');
const p2GestureFxEl = document.getElementById('p2GestureFx');
const p1GestureHintEl = document.getElementById('p1GestureHint');
const p2GestureHintEl = document.getElementById('p2GestureHint');
const botPipExpandChipEl = document.getElementById('botPipExpandChip');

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
const botViewGroupEl = document.getElementById('botViewGroup');
const gameModeGroupEl = document.getElementById('gameModeGroup');
const splitLayoutGroupEl = document.getElementById('splitLayoutGroup');
const btnSwapSideModal = document.getElementById('btnSwapSideModal');
const modeHintTextEl = document.getElementById('modeHintText');

const p1PickerBadgeEl = document.getElementById('p1PickerBadge');
const p1PickerHintEl = document.getElementById('p1PickerHint');
const p2PickerBadgeEl = document.getElementById('p2PickerBadge');
const p2PickerHintEl = document.getElementById('p2PickerHint');
const p1ReadyRowEl = document.getElementById('p1ReadyRow');
const p2ReadyRowEl = document.getElementById('p2ReadyRow');
const p1CharCardsEl = document.getElementById('p1CharCards');
const p2CharCardsEl = document.getElementById('p2CharCards');
const p1ReadyBtn = document.getElementById('p1ReadyBtn');
const p2ReadyBtn = document.getElementById('p2ReadyBtn');

const btnStartGame = document.getElementById('btnStartGame');
const btnToggleGuide = document.getElementById('btnToggleGuide');
const btnHelp = document.getElementById('btnHelp');
const helpOverlay = document.getElementById('helpOverlay');
const btnCloseHelp = document.getElementById('btnCloseHelp');
const guideDetailsEl = document.getElementById('guideDetails');
const btnBotView = document.getElementById('btnBotView');
const botViewIconEl = document.getElementById('botViewIcon');
const botViewTextEl = document.getElementById('botViewText');
const btnSplitLayout = document.getElementById('btnSplitLayout');
const splitBtnIconEl = document.getElementById('splitBtnIcon');
const splitBtnTextEl = document.getElementById('splitBtnText');
const btnSwapSide = document.getElementById('btnSwapSide');
const swapSideIconEl = document.getElementById('swapSideIcon');
const swapSideTextEl = document.getElementById('swapSideText');
const btnSound = document.getElementById('btnSound');
const btnPause = document.getElementById('btnPause');
const btnBackMenu = document.getElementById('btnBackMenu');
const pauseHintTextEl = document.getElementById('pauseHintText');
const btnResume = document.getElementById('btnResume');
const btnRestartFromPause = document.getElementById('btnRestartFromPause');
const btnMenuFromPause = document.getElementById('btnMenuFromPause');
const btnRematch = document.getElementById('btnRematch');
const btnChangeChars = document.getElementById('btnChangeChars');

// State
let gameState = 'SELECT'; // SELECT | COUNTDOWN | PLAYING | PAUSED | FINISHED
let playerType = '2p';    // '2p' | 'bot' | 'solo'
let botLevel = 'medium';  // 'easy' | 'medium' | 'hard'
let botViewMode = 'pip';  // 'pip' (mini-map top-left default) | 'split' (50/50 split)
let botPlayerSide = 'second'; // 'second' (Bạn Dưới/Phải default in 50/50) | 'first' (Bạn Trên/Trái)
let gameMode = 'survival'; // 'survival' | 'time60' | 'race500'
let splitLayout = 'horizontal'; // 'horizontal' (Top/Bottom default) | 'vertical' (Left/Right)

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

const P1_WASD_HTML = '<span><kbd>A</kbd><kbd>D</kbd> Di chuyển</span><span><kbd>W</kbd> Nhảy ×2</span><span><kbd>S</kbd> Trượt</span>';
const P2_KEYS_HTML = '<span><kbd>←</kbd><kbd>→</kbd> Di chuyển</span><span><kbd>↑</kbd> Nhảy ×2</span><span><kbd>↓</kbd> Trượt</span>';
const BOT_CTRL_HTML = '<span>🤖 Bot AI tự điều khiển</span>';

const SPLIT_SVG_HORIZONTAL =
  '<svg class="split-svg" viewBox="0 0 20 20" fill="none">' +
  '<rect x="1.5" y="1.5" width="17" height="17" rx="3.5" stroke="currentColor" stroke-width="1.6" />' +
  '<rect x="3.5" y="3.5" width="13" height="5.2" rx="1.4" fill="#ff4d6d" />' +
  '<rect x="3.5" y="11.3" width="13" height="5.2" rx="1.4" fill="#0ea5e9" />' +
  '</svg>';

const SPLIT_SVG_VERTICAL =
  '<svg class="split-svg" viewBox="0 0 20 20" fill="none">' +
  '<rect x="1.5" y="1.5" width="17" height="17" rx="3.5" stroke="currentColor" stroke-width="1.6" />' +
  '<rect x="3.5" y="3.5" width="5.2" height="13" rx="1.4" fill="#ff4d6d" />' +
  '<rect x="11.3" y="3.5" width="5.2" height="13" rx="1.4" fill="#0ea5e9" />' +
  '</svg>';

// Keyboard state keyed by physical e.code (works seamlessly with Vietnamese IME!)
const keysDown = new Set();

// Direct Multi-Touch & Mouse Gesture Controls:
// Tap/Click = Jump, Double-Tap = Double Jump, Drag Left/Right = Move (Hold or Flick), Drag Down = Slide / Fast-Fall
const SWIPE_DOWN_PX = 16;
const SWIPE_HORIZ_PX = 18;
const TAP_CONFIRM_MS = 55;
const MIN_SLIDE_SEC = 0.45;
const MIN_MOVE_FLICK_SEC = 0.26;
const HOLD_MOVE_THRESHOLD_MS = 180;
let gestureSeqCounter = 0;
const activeGesturePointers = new Map(); // pointerId -> gesture entry
const gestureState = {
  1: { jumpQueue: 0, slideGraceTimer: 0, moveDirGrace: 0, moveGraceTimer: 0, hintTimer: 0 },
  2: { jumpQueue: 0, slideGraceTimer: 0, moveDirGrace: 0, moveGraceTimer: 0, hintTimer: 0 },
};

function isTouchEnvironment() {
  return (
    (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
    'ontouchstart' in window ||
    (navigator.maxTouchPoints || 0) > 0 ||
    window.innerWidth <= 900
  );
}

function isTouchControlsVisible() {
  return isTouchEnvironment();
}

function isCompactLandscapeSplit() {
  return window.innerHeight <= 560 && window.innerWidth > window.innerHeight && isHorizontalSplit();
}

function clearVirtualInputs() {
  for (const entry of activeGesturePointers.values()) {
    if (entry.tapTimerId) clearTimeout(entry.tapTimerId);
  }
  activeGesturePointers.clear();
  for (const pIdx of [1, 2]) {
    gestureState[pIdx].jumpQueue = 0;
    gestureState[pIdx].slideGraceTimer = 0;
    gestureState[pIdx].moveDirGrace = 0;
    gestureState[pIdx].moveGraceTimer = 0;
  }
}

function hideGestureHint(player) {
  gestureState[player].hintTimer = 0;
  const el = player === 1 ? p1GestureHintEl : p2GestureHintEl;
  if (el) el.classList.add('hidden');
}

function showGestureHintsForMatch() {
  const showTouch = isTouchEnvironment();
  if (!showTouch) {
    hideGestureHint(1);
    hideGestureHint(2);
    return;
  }
  gestureState[1].hintTimer = 4.5;
  if (p1GestureHintEl) p1GestureHintEl.classList.remove('hidden');
  if (playerType === '2p') {
    gestureState[2].hintTimer = 4.5;
    if (p2GestureHintEl) p2GestureHintEl.classList.remove('hidden');
  } else {
    hideGestureHint(2);
  }
}

function spawnGestureFx(fxLayerEl, clientX, clientY, type) {
  if (!fxLayerEl) return;
  const rect = fxLayerEl.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return;
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  const el = document.createElement('div');
  if (type === 'slide') {
    el.className = 'gesture-fx-slide';
    el.textContent = '▼';
  } else if (type === 'move-left') {
    el.className = 'gesture-fx-move gesture-fx-left';
    el.textContent = '◀';
  } else if (type === 'move-right') {
    el.className = 'gesture-fx-move gesture-fx-right';
    el.textContent = '▶';
  } else {
    el.className = 'gesture-fx-tap';
  }
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  fxLayerEl.appendChild(el);
  setTimeout(() => el.remove(), 340);
}

function triggerGestureJump(entry, clientX, clientY) {
  const player = entry.player;
  const gs = gestureState[player];
  gs.jumpQueue = Math.min(2, gs.jumpQueue + 1);
  gs.slideGraceTimer = 0;

  // Multi-touch priority: Jump supersedes older held slide pointers, while preserving horizontal Left/Right hold!
  for (const other of activeGesturePointers.values()) {
    if (other !== entry && other.player === player && other.mode === 'slide') {
      other.superseded = true;
      other.anchorX = other.lastX;
      other.anchorY = other.lastY;
    }
  }

  hideGestureHint(player);
  spawnGestureFx(entry.fxEl, clientX, clientY, 'tap');
  if (navigator.vibrate) {
    try {
      navigator.vibrate(10);
    } catch (_) {}
  }
}

function activateGestureSlide(entry, clientX, clientY) {
  entry.mode = 'slide';
  entry.superseded = false;
  entry.anchorX = entry.lastX;
  entry.anchorY = entry.lastY;
  entry.seq = ++gestureSeqCounter;
  gestureState[entry.player].slideGraceTimer = MIN_SLIDE_SEC;
  hideGestureHint(entry.player);
  spawnGestureFx(entry.fxEl, clientX, clientY, 'slide');
  if (navigator.vibrate) {
    try {
      navigator.vibrate(6);
    } catch (_) {}
  }
}

function activateGestureMove(entry, dir, clientX, clientY) {
  const nextMode = dir > 0 ? 'move-right' : 'move-left';
  entry.mode = nextMode;
  entry.superseded = false;
  entry.anchorX = clientX;
  entry.anchorY = clientY;
  entry.peakX = clientX;
  entry.activatedAt = performance.now();
  entry.seq = ++gestureSeqCounter;
  const gs = gestureState[entry.player];
  gs.moveDirGrace = dir;
  gs.moveGraceTimer = MIN_MOVE_FLICK_SEC;
  hideGestureHint(entry.player);
  spawnGestureFx(entry.fxEl, clientX, clientY, nextMode);
  if (navigator.vibrate) {
    try {
      navigator.vibrate(5);
    } catch (_) {}
  }
}

function refreshTouchControlsUI() {
  const showTouch = isTouchEnvironment();
  document.body.classList.toggle('touch-mode', showTouch);

  if (p1ControlsStripEl) p1ControlsStripEl.classList.toggle('hidden', showTouch);
  if (p2ControlsStripEl) {
    p2ControlsStripEl.classList.toggle('hidden', isBotPipMode() || (showTouch && playerType === '2p'));
  }

  if (!showTouch) {
    hideGestureHint(1);
    hideGestureHint(2);
  } else {
    if (runner1 && !runner1.alive) hideGestureHint(1);
    if ((runner2 && !runner2.alive) || playerType !== '2p') hideGestureHint(2);
  }

  if (pauseHintTextEl) {
    pauseHintTextEl.innerHTML = showTouch
      ? 'Chạm nút bên dưới để tiếp tục.'
      : 'Nhấn <strong>P</strong> để tiếp tục.';
  }
}

function bindGestureCanvas(canvasEl, fxEl, player) {
  if (!canvasEl) return;

  canvasEl.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  // Prevent iOS Safari / Android pull-to-refresh when swiping during gameplay
  canvasEl.addEventListener('touchmove', (e) => {
    if (gameState === 'PLAYING') e.preventDefault();
  }, { passive: false });

  canvasEl.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    // Clicking/tapping Bot PiP mini-map expands it to 50/50 split cleanly!
    if (player === 2 && isBotPipMode()) {
      e.preventDefault();
      e.stopPropagation();
      sound.ensureContext();
      sound.playSelect();
      botViewMode = 'split';
      refreshModeUI();
      handleResize();
      return;
    }

    if (gameState !== 'PLAYING') return;
    if (player === 2 && playerType !== '2p') return;
    const runner = player === 1 ? runner1 : runner2;
    if (!runner || !runner.alive) return;

    e.preventDefault();
    sound.ensureContext();

    const entry = {
      player,
      startX: e.clientX,
      startY: e.clientY,
      anchorX: e.clientX,
      anchorY: e.clientY,
      peakX: e.clientX,
      lastX: e.clientX,
      lastY: e.clientY,
      mode: 'pending',
      superseded: false,
      activatedAt: performance.now(),
      seq: ++gestureSeqCounter,
      tapTimerId: null,
      fxEl,
    };

    entry.tapTimerId = setTimeout(() => {
      entry.tapTimerId = null;
      if (!activeGesturePointers.has(e.pointerId) || entry.mode !== 'pending') return;
      if (gameState !== 'PLAYING') return;
      entry.mode = 'jumped';
      entry.anchorX = entry.lastX;
      entry.anchorY = entry.lastY;
      triggerGestureJump(entry, entry.startX, entry.lastY);
    }, TAP_CONFIRM_MS);

    activeGesturePointers.set(e.pointerId, entry);
  });
}

bindGestureCanvas(canvasP1, p1GestureFxEl, 1);
bindGestureCanvas(canvasP2, p2GestureFxEl, 2);

window.addEventListener('pointermove', (e) => {
  const entry = activeGesturePointers.get(e.pointerId);
  if (!entry) return;
  entry.lastX = e.clientX;
  entry.lastY = e.clientY;

  if (entry.mode === 'pending') {
    const dx = e.clientX - entry.startX;
    const dy = e.clientY - entry.startY;
    const adx = Math.abs(dx);
    const ady = Math.abs(dy);

    if (adx >= SWIPE_HORIZ_PX && adx > ady * 1.15) {
      if (entry.tapTimerId) {
        clearTimeout(entry.tapTimerId);
        entry.tapTimerId = null;
      }
      activateGestureMove(entry, dx > 0 ? 1 : -1, e.clientX, e.clientY);
    } else if (dy >= SWIPE_DOWN_PX && dy >= adx * 0.85) {
      if (entry.tapTimerId) {
        clearTimeout(entry.tapTimerId);
        entry.tapTimerId = null;
      }
      activateGestureSlide(entry, e.clientX, e.clientY);
    }
  } else if (entry.mode === 'move-right') {
    entry.peakX = Math.max(entry.peakX, e.clientX);
    if (e.clientX <= entry.peakX - SWIPE_HORIZ_PX) {
      activateGestureMove(entry, -1, e.clientX, e.clientY);
    } else if (e.clientY - entry.anchorY >= SWIPE_DOWN_PX + 10 && (e.clientY - entry.anchorY) > Math.abs(e.clientX - entry.anchorX) * 1.1) {
      activateGestureSlide(entry, e.clientX, e.clientY);
    }
  } else if (entry.mode === 'move-left') {
    entry.peakX = Math.min(entry.peakX, e.clientX);
    if (e.clientX >= entry.peakX + SWIPE_HORIZ_PX) {
      activateGestureMove(entry, 1, e.clientX, e.clientY);
    } else if (e.clientY - entry.anchorY >= SWIPE_DOWN_PX + 10 && (e.clientY - entry.anchorY) > Math.abs(e.clientX - entry.anchorX) * 1.1) {
      activateGestureSlide(entry, e.clientX, e.clientY);
    }
  } else if (entry.mode === 'jumped') {
    const dx = e.clientX - entry.anchorX;
    const dy = e.clientY - entry.anchorY;
    if (Math.abs(dx) >= SWIPE_HORIZ_PX && Math.abs(dx) > Math.abs(dy) * 1.15) {
      activateGestureMove(entry, dx > 0 ? 1 : -1, e.clientX, e.clientY);
    } else if (dy >= SWIPE_DOWN_PX) {
      activateGestureSlide(entry, e.clientX, e.clientY);
    }
  } else if (entry.mode === 'slide' && entry.superseded) {
    const dx = e.clientX - entry.anchorX;
    const dy = e.clientY - entry.anchorY;
    if (Math.abs(dx) >= SWIPE_HORIZ_PX && Math.abs(dx) > Math.abs(dy) * 1.15) {
      activateGestureMove(entry, dx > 0 ? 1 : -1, e.clientX, e.clientY);
    } else if (dy >= SWIPE_DOWN_PX) {
      activateGestureSlide(entry, e.clientX, e.clientY);
    }
  }
});

function handleGesturePointerEnd(e) {
  const entry = activeGesturePointers.get(e.pointerId);
  if (!entry) return;
  if (entry.tapTimerId) {
    clearTimeout(entry.tapTimerId);
    entry.tapTimerId = null;
  }
  activeGesturePointers.delete(e.pointerId);

  if (entry.mode === 'pending' && gameState === 'PLAYING') {
    triggerGestureJump(entry, e.clientX, e.clientY);
  } else if (entry.mode === 'move-left' || entry.mode === 'move-right') {
    // Hold-drag stops immediately on release; quick flick keeps brief dash momentum!
    const heldMs = performance.now() - (entry.activatedAt || 0);
    if (heldMs >= HOLD_MOVE_THRESHOLD_MS) {
      gestureState[entry.player].moveGraceTimer = 0;
      gestureState[entry.player].moveDirGrace = 0;
    }
  }
}

window.addEventListener('pointerup', handleGesturePointerEnd);
window.addEventListener('pointercancel', handleGesturePointerEnd);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    keysDown.clear();
    clearVirtualInputs();
  }
});

function isSolo() {
  return playerType === 'solo';
}

function isBotMatch() {
  return playerType === 'bot';
}

function isBotPipMode() {
  return isBotMatch() && botViewMode === 'pip';
}

function isBotSplitMode() {
  return isBotMatch() && botViewMode === 'split';
}

function isBotSwapped() {
  return isBotSplitMode() && botPlayerSide === 'second';
}

function isHorizontalSplit() {
  return !isSolo() && !isBotPipMode() && splitLayout === 'horizontal';
}

function activeWorldWidthFor(playerIdx = 1) {
  if (isBotPipMode() && playerIdx === 2) {
    const r2 = canvasP2.getBoundingClientRect();
    if (r2.width > 40 && r2.height > 30) {
      const computed = Math.round(360 * (r2.width / r2.height));
      return Math.max(620, Math.min(840, computed));
    }
    return 700;
  }

  const rect = canvasP1.getBoundingClientRect();
  const hasRect = rect.width > 40 && rect.height > 40;
  if (isSolo() || isBotPipMode()) {
    if (hasRect) {
      const aspect = rect.width / rect.height;
      if (aspect > WORLD.SOLO_WIDTH / WORLD.HEIGHT) {
        const computed = Math.round(WORLD.HEIGHT * aspect);
        return Math.max(WORLD.SOLO_WIDTH, Math.min(1320, computed));
      }
    }
    return WORLD.SOLO_WIDTH;
  }
  if (isHorizontalSplit()) {
    if (hasRect) {
      // Target ~360 world units vertically so 1:1 uniform scale gives huge forward visibility & crisp characters!
      const computed = Math.round(360 * (rect.width / rect.height));
      const minW = rect.width < 680 ? 660 : 960;
      return Math.max(minW, Math.min(1480, computed));
    }
    return WORLD.HORIZ_WIDTH || 1220;
  }
  if (hasRect) {
    const aspect = rect.width / rect.height;
    if (aspect > WORLD.WIDTH / WORLD.HEIGHT) {
      const computed = Math.round(WORLD.HEIGHT * aspect);
      return Math.max(WORLD.WIDTH, Math.min(1220, computed));
    }
    if (rect.width < 260) {
      return 660;
    }
  }
  return WORLD.WIDTH;
}

function activeWorldWidth() {
  return activeWorldWidthFor(1);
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
  const isPipCanvas = isBotPipMode() && canvas === canvasP2;

  if (isPipCanvas) {
    // Crisp uniform 1:1 mini-map rendering inside Bot PiP window
    const groundPx = canvas.height * 0.87;
    const offsetY = groundPx - WORLD.GROUND_Y * scaleX;
    ctx.setTransform(scaleX, 0, 0, scaleX, 0, offsetY);
    ctx._viewTopY = -offsetY / scaleX;
    ctx._viewBottomY = (canvas.height - offsetY) / scaleX;
  } else if (isHorizontalSplit()) {
    // Wide landscape split: uniform 1:1 aspect ratio, clean ground strip near bottom for maximal sky headroom
    const isShortPane = rect.height < 220;
    const reservePx = (isShortPane ? 16 : 26) * dpr;
    const groundPx = Math.min(canvas.height - reservePx, canvas.height * (isShortPane ? 0.89 : 0.885));
    const offsetY = groundPx - WORLD.GROUND_Y * scaleX;
    ctx.setTransform(scaleX, 0, 0, scaleX, 0, offsetY);
    ctx._viewTopY = -offsetY / scaleX;
    ctx._viewBottomY = (canvas.height - offsetY) / scaleX;
  } else if (scaleY >= scaleX) {
    // Vertical split, Solo, or Fullscreen Bot-PiP P1: uniform 1:1 scale comfortably framed
    const idealGroundPx = canvas.height * 0.68;
    const minGroundPx = 76 * dpr + 225 * scaleX;
    const maxGroundPx = canvas.height - Math.max(52 * dpr, 68 * scaleX);
    const groundPx = maxGroundPx < minGroundPx
      ? Math.max(canvas.height * 0.64, maxGroundPx)
      : Math.max(minGroundPx, Math.min(maxGroundPx, idealGroundPx));
    const offsetY = groundPx - WORLD.GROUND_Y * scaleX;
    ctx.setTransform(scaleX, 0, 0, scaleX, 0, offsetY);
    ctx._viewTopY = -offsetY / scaleX;
    ctx._viewBottomY = (canvas.height - offsetY) / scaleX;
  } else {
    // Wide screen fallback: keep uniform scale (never stretch!)
    const uScale = Math.min(scaleX, scaleY);
    const groundPx = Math.min(canvas.height - 20 * dpr, canvas.height * 0.87);
    const offsetY = groundPx - WORLD.GROUND_Y * uScale;
    ctx.setTransform(uScale, 0, 0, uScale, 0, offsetY);
    ctx._viewTopY = -offsetY / uScale;
    ctx._viewBottomY = (canvas.height - offsetY) / uScale;
  }
}

function handleResize() {
  const targetW1 = activeWorldWidthFor(1);
  const targetW2 = isSolo() ? targetW1 : activeWorldWidthFor(2);
  if (runner1 && runner1.setWorldWidth) runner1.setWorldWidth(targetW1);
  if (!isSolo() && runner2 && runner2.setWorldWidth) runner2.setWorldWidth(targetW2);
  setupCanvasResolution(canvasP1, ctxP1, runner1 ? runner1.worldWidth : targetW1);
  if (!isSolo()) {
    setupCanvasResolution(canvasP2, ctxP2, runner2 ? runner2.worldWidth : targetW2);
  }
}

window.addEventListener('resize', () => {
  refreshSplitButtonDisplay();
  refreshModeBadges();
  refreshTouchControlsUI();
  handleResize();
});

function refreshSplitButtonDisplay() {
  const isHoriz = splitLayout === 'horizontal';
  const compact = window.innerWidth <= 640 || (window.innerHeight <= 560 && window.innerWidth > window.innerHeight);
  const showSplitControls = !isSolo() && !isBotPipMode();
  const showSwapSide = isBotSplitMode();

  if (btnBotView) {
    btnBotView.classList.toggle('hidden', !isBotMatch());
    const inPip = isBotPipMode();
    if (botViewIconEl) botViewIconEl.textContent = inPip ? '⤢' : '▣';
    if (botViewTextEl) botViewTextEl.textContent = compact ? (inPip ? '50/50' : 'PiP') : (inPip ? 'Chia 50/50' : 'Bot góc trái');
    btnBotView.title = inPip
      ? 'Đang thu nhỏ Bot ở góc trên trái — Bấm để chia đôi 50/50'
      : 'Đang chia đôi 50/50 — Bấm để thu nhỏ Bot lên góc trên trái';
    btnBotView.setAttribute('aria-label', btnBotView.title);
  }

  if (botPipExpandChipEl) {
    botPipExpandChipEl.classList.toggle('hidden', !isBotPipMode());
  }

  if (btnSplitLayout) {
    btnSplitLayout.classList.toggle('hidden', !showSplitControls);
    btnSplitLayout.dataset.split = splitLayout;
    btnSplitLayout.title = isHoriz
      ? 'Đang chia Ngang (Trên / Dưới) — Bấm để đổi sang chia Dọc (Trái / Phải)'
      : 'Đang chia Dọc (Trái / Phải) — Bấm để đổi sang chia Ngang (Trên / Dưới)';
    btnSplitLayout.setAttribute('aria-label', btnSplitLayout.title);
  }
  if (splitBtnIconEl) {
    splitBtnIconEl.innerHTML = isHoriz ? SPLIT_SVG_HORIZONTAL : SPLIT_SVG_VERTICAL;
  }
  if (splitBtnTextEl) {
    splitBtnTextEl.textContent = compact
      ? (isHoriz ? 'Ngang' : 'Dọc')
      : (isHoriz ? 'Chia ngang' : 'Chia dọc');
  }

  if (btnSwapSide) {
    btnSwapSide.classList.toggle('hidden', !showSwapSide);
    const arrow = isHoriz ? '⇅' : '⇄';
    if (swapSideIconEl) swapSideIconEl.textContent = arrow;
    const youPos = isHoriz
      ? (isBotSwapped() ? 'Dưới' : 'Trên')
      : (isBotSwapped() ? 'Phải' : 'Trái');
    if (swapSideTextEl) swapSideTextEl.textContent = ` Bạn: ${youPos}`;
    btnSwapSide.title = `Đang đặt Bạn ở ${youPos} — Bấm để đổi vị trí Bạn ↔ Bot`;
    btnSwapSide.setAttribute('aria-label', btnSwapSide.title);
  }

  if (botViewGroupEl) {
    botViewGroupEl.classList.toggle('hidden', !isBotMatch());
    [...botViewGroupEl.querySelectorAll('.seg-btn')].forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.botview === botViewMode);
    });
  }

  if (splitLayoutGroupEl) {
    splitLayoutGroupEl.classList.toggle('hidden', !showSplitControls);
    [...splitLayoutGroupEl.querySelectorAll('.seg-btn')].forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.split === splitLayout);
    });
  }

  if (btnSwapSideModal) {
    btnSwapSideModal.classList.toggle('hidden', !showSwapSide);
    const arrow = isHoriz ? '⇅' : '⇄';
    const youPos = isHoriz
      ? (isBotSwapped() ? 'Dưới' : 'Trên')
      : (isBotSwapped() ? 'Phải' : 'Trái');
    btnSwapSideModal.textContent = `${arrow} Bạn: ${youPos}`;
  }
}

function refreshModeBadges() {
  const touchMode = isTouchControlsVisible();
  const minimalSplit = isCompactLandscapeSplit();

  if (isSolo()) {
    p1BadgeEl.textContent = '👤 SOLO';
    p1PickerBadgeEl.textContent = '👤 CHỌN NHÂN VẬT';
    p1PickerHintEl.innerHTML = touchMode ? 'Chạm chọn nhân vật' : 'Click hoặc <kbd>←</kbd><kbd>→</kbd>';
    p1ReadyRowEl.classList.add('hidden');
    p1ControlsStripEl.innerHTML = P2_KEYS_HTML;
  } else if (isBotMatch()) {
    const diffLabel = BOT_LEVELS[botLevel].label.toUpperCase();
    if (isBotPipMode()) {
      p1BadgeEl.textContent = 'P1 · BẠN';
      p2BadgeEl.textContent = '🤖';
    } else {
      const horiz = splitLayout === 'horizontal';
      const swapped = isBotSwapped();
      const youSide = horiz ? (swapped ? 'DƯỚI' : 'TRÊN') : (swapped ? 'PHẢI' : 'TRÁI');
      const botSide = horiz ? (swapped ? 'TRÊN' : 'DƯỚI') : (swapped ? 'TRÁI' : 'PHẢI');
      p1BadgeEl.textContent = minimalSplit ? 'BẠN' : `BẠN · ${youSide}`;
      p2BadgeEl.textContent = minimalSplit ? '🤖' : `🤖 ${botSide}`;
    }
    p1PickerBadgeEl.textContent = 'P1 · BẠN';
    p1PickerHintEl.innerHTML = touchMode ? 'Chạm chọn nhân vật' : 'Click hoặc <kbd>←</kbd><kbd>→</kbd>';
    p1ReadyRowEl.classList.add('hidden');
    p2PickerBadgeEl.textContent = `🤖 BOT · ${diffLabel}`;
    p2PickerHintEl.textContent = 'Bot chọn ngẫu nhiên';
    p2ReadyRowEl.classList.add('hidden');
    p1ControlsStripEl.innerHTML = P2_KEYS_HTML;
    p2ControlsStripEl.innerHTML = BOT_CTRL_HTML;
  } else {
    const horiz = splitLayout === 'horizontal';
    p1BadgeEl.textContent = minimalSplit ? 'P1' : (horiz ? 'P1 · TRÊN' : 'P1 · TRÁI');
    p2BadgeEl.textContent = minimalSplit ? 'P2' : (horiz ? 'P2 · DƯỚI' : 'P2 · PHẢI');
    p1PickerBadgeEl.textContent = horiz ? 'P1 · TRÊN' : 'P1 · TRÁI';
    p1PickerHintEl.innerHTML = touchMode ? 'Chạm chọn nhân vật' : 'Click hoặc <kbd>A</kbd><kbd>D</kbd> · <kbd>W</kbd>';
    p1ReadyRowEl.classList.remove('hidden');
    p2PickerBadgeEl.textContent = horiz ? 'P2 · DƯỚI' : 'P2 · PHẢI';
    p2PickerHintEl.innerHTML = touchMode ? 'Chạm chọn nhân vật' : 'Click hoặc <kbd>←</kbd><kbd>→</kbd> · <kbd>↑</kbd>';
    p2ReadyRowEl.classList.remove('hidden');
    p1ControlsStripEl.innerHTML = P1_WASD_HTML;
    p2ControlsStripEl.innerHTML = P2_KEYS_HTML;
  }
}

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
  arenaWrapper.classList.toggle('bot-pip-mode', isBotPipMode());
  arenaWrapper.classList.toggle('bot-swap-order', isBotSwapped());
  arenaWrapper.classList.toggle('horizontal-split', isHorizontalSplit());
  selectGridEl.classList.toggle('solo-select', isSolo() || isBotMatch());
  recordPillEl.classList.toggle('hidden', !isSolo());
  refreshSplitButtonDisplay();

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

  refreshModeBadges();
  refreshTouchControlsUI();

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
    ? '▶ BẮT ĐẦU SOLO'
    : isBotMatch()
      ? '▶ ĐẤU VỚI BOT'
      : '▶ BẮT ĐẦU';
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

if (splitLayoutGroupEl) {
  splitLayoutGroupEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn || !btn.dataset.split) return;
    if (splitLayout === btn.dataset.split) return;
    sound.ensureContext();
    sound.playSelect();
    splitLayout = btn.dataset.split;
    refreshModeUI();
    handleResize();
  });
}

if (botViewGroupEl) {
  botViewGroupEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn || !btn.dataset.botview) return;
    if (botViewMode === btn.dataset.botview) return;
    sound.ensureContext();
    sound.playSelect();
    botViewMode = btn.dataset.botview;
    refreshModeUI();
    handleResize();
  });
}

function toggleBotViewMode() {
  if (!isBotMatch()) return;
  sound.ensureContext();
  sound.playSelect();
  botViewMode = botViewMode === 'pip' ? 'split' : 'pip';
  refreshModeUI();
  handleResize();
}

function toggleBotPlayerSide() {
  if (!isBotSplitMode()) return;
  sound.ensureContext();
  sound.playSelect();
  botPlayerSide = botPlayerSide === 'second' ? 'first' : 'second';
  refreshModeUI();
  handleResize();
}

if (btnBotView) {
  btnBotView.addEventListener('click', toggleBotViewMode);
}
if (botPipExpandChipEl) {
  botPipExpandChipEl.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleBotViewMode();
  });
}
if (btnSwapSide) {
  btnSwapSide.addEventListener('click', toggleBotPlayerSide);
}
if (btnSwapSideModal) {
  btnSwapSideModal.addEventListener('click', toggleBotPlayerSide);
}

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
  card.style.setProperty('--char-accent', ch.accent);

  const canvas = document.createElement('canvas');
  canvas.width = 300;
  canvas.height = 136;
  canvas.className = 'char-preview-canvas';
  previewCanvases.push({ canvas, charDef: ch, playerNum, idx });

  const body = document.createElement('div');
  body.className = 'char-card-body';

  const metaRow = document.createElement('div');
  metaRow.className = 'char-card-meta';

  const tag = document.createElement('span');
  tag.className = 'char-season-tag';
  tag.style.background = ch.tagBg;
  tag.textContent = ch.seasonTag;

  const title = document.createElement('div');
  title.className = 'char-card-title';
  title.textContent = ch.name;

  const foodChip = document.createElement('span');
  foodChip.className = 'char-food-chip';
  foodChip.textContent = `${ch.food.icon} ${ch.food.label}`;

  metaRow.append(tag, foodChip);
  body.append(title, metaRow);
  card.append(canvas, body);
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

  const touchMode = isTouchControlsVisible();
  p1ReadyBtn.classList.toggle('is-ready', p1Ready);
  p1ReadyBtn.textContent = p1Ready
    ? `✅ Sẵn sàng · ${CHARACTERS[p1SelectedIdx].name}`
    : (touchMode ? 'Sẵn sàng' : 'Sẵn sàng (W)');

  p2ReadyBtn.classList.toggle('is-ready', p2Ready);
  p2ReadyBtn.textContent = p2Ready
    ? `✅ Sẵn sàng · ${CHARACTERS[p2SelectedIdx].name}`
    : (touchMode ? 'Sẵn sàng' : 'Sẵn sàng (↑)');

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

if (btnToggleGuide && guideDetailsEl) {
  btnToggleGuide.addEventListener('click', () => {
    sound.ensureContext();
    sound.playSelect();
    if (helpOverlay) {
      helpOverlay.classList.remove('hidden');
      return;
    }
    const isHidden = guideDetailsEl.classList.toggle('hidden');
    btnToggleGuide.setAttribute('aria-expanded', String(!isHidden));
  });
}

if (btnHelp && helpOverlay) {
  btnHelp.addEventListener('click', (e) => {
    e.stopPropagation();
    sound.ensureContext();
    sound.playSelect();
    helpOverlay.classList.remove('hidden');
  });
}

if (btnCloseHelp && helpOverlay) {
  btnCloseHelp.addEventListener('click', () => {
    sound.ensureContext();
    sound.playSelect();
    helpOverlay.classList.add('hidden');
  });
}

if (helpOverlay) {
  helpOverlay.addEventListener('click', (e) => {
    if (e.target === helpOverlay) {
      helpOverlay.classList.add('hidden');
    }
  });
}

if (btnSplitLayout) {
  btnSplitLayout.addEventListener('click', () => {
    sound.ensureContext();
    sound.playSelect();
    splitLayout = splitLayout === 'horizontal' ? 'vertical' : 'horizontal';
    refreshModeUI();
    handleResize();
  });
}

btnSound.addEventListener('click', () => {
  sound.ensureContext();
  const nextEnabled = !sound.sfxEnabled;
  sound.sfxEnabled = nextEnabled;
  sound.musicEnabled = nextEnabled;
  if (!nextEnabled) {
    sound.stopBgm();
  } else if (gameState === 'PLAYING' && typeof sound.startBgm === 'function') {
    sound.startBgm();
  }
  btnSound.classList.toggle('muted', !nextEnabled);
  btnSound.innerHTML = nextEnabled
    ? '<span class="btn-icon" aria-hidden="true">🔊</span><span class="btn-label"> Âm thanh</span>'
    : '<span class="btn-icon" aria-hidden="true">🔇</span><span class="btn-label"> Tắt tiếng</span>';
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

function buildRunnerOptions(playerIdx = 1) {
  return {
    mode: gameMode,
    solo: isSolo(),
    worldWidth: activeWorldWidthFor(playerIdx),
  };
}

function initIdlePreviewRunners() {
  const seed = 202612;
  runner1 = new RunnerInstance(1, CHARACTERS[p1SelectedIdx], seed, isSolo() ? null : handlePvpAttack, buildRunnerOptions(1));
  runner2 = isSolo() ? null : new RunnerInstance(2, CHARACTERS[p2SelectedIdx], seed, handlePvpAttack, buildRunnerOptions(2));
  updatePlayerHUD(runner1, p1HeartsEl, p1CoinsEl, p1DistEl, p1PowerFillEl, p1PowerLabelEl, p1ScoreEl);
  if (runner2) {
    updatePlayerHUD(runner2, p2HeartsEl, p2CoinsEl, p2DistEl, p2PowerFillEl, p2PowerLabelEl, p2ScoreEl);
  }
  updateRaceBar();
}

function openCharacterSelect() {
  gameState = 'SELECT';
  const appEl = document.getElementById('app');
  if (appEl) appEl.classList.add('in-lobby');
  sound.stopBgm();
  clearVirtualInputs();
  hideGestureHint(1);
  hideGestureHint(2);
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
  const appEl = document.getElementById('app');
  if (appEl) appEl.classList.remove('in-lobby');
  clearCountdowns();
  clearVirtualInputs();
  if (isBotMatch()) {
    // Bot plays a random character (no picker needed)
    p2SelectedIdx = Math.floor(Math.random() * CHARACTERS.length);
  }
  sound.ensureContext();
  sound.stopBgm();

  const matchSeed = Math.floor(Math.random() * 1000000000);
  runner1 = new RunnerInstance(1, CHARACTERS[p1SelectedIdx], matchSeed, isSolo() ? null : handlePvpAttack, buildRunnerOptions(1));
  runner2 = isSolo() ? null : new RunnerInstance(2, CHARACTERS[p2SelectedIdx], matchSeed, handlePvpAttack, buildRunnerOptions(2));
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
        showGestureHintsForMatch();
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
    clearVirtualInputs();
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

  if (e.code === 'Escape' && helpOverlay && !helpOverlay.classList.contains('hidden')) {
    helpOverlay.classList.add('hidden');
    return;
  }

  if (e.code === 'KeyM') {
    btnSound.click();
    return;
  }

  if (gameState === 'SELECT') {
    const p1UsesArrows = isSolo() || isBotMatch();
    if ((!isBotMatch() && e.code === 'KeyA') || (p1UsesArrows && e.code === 'ArrowLeft')) {
      p1SelectedIdx = (p1SelectedIdx + CHARACTERS.length - 1) % CHARACTERS.length;
      p1Ready = false;
      sound.playSelect();
      refreshSelectionUI();
      initIdlePreviewRunners();
    } else if ((!isBotMatch() && e.code === 'KeyD') || (p1UsesArrows && e.code === 'ArrowRight')) {
      p1SelectedIdx = (p1SelectedIdx + 1) % CHARACTERS.length;
      p1Ready = false;
      sound.playSelect();
      refreshSelectionUI();
      initIdlePreviewRunners();
    } else if ((!isBotMatch() && e.code === 'KeyW') || (p1UsesArrows && e.code === 'ArrowUp')) {
      toggleReady(1);
    } else if (playerType === '2p' && e.code === 'ArrowLeft') {
      p2SelectedIdx = (p2SelectedIdx + CHARACTERS.length - 1) % CHARACTERS.length;
      p2Ready = false;
      sound.playSelect();
      refreshSelectionUI();
      initIdlePreviewRunners();
    } else if (playerType === '2p' && e.code === 'ArrowRight') {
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
  clearVirtualInputs();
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
    return `<svg class="heart-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="${heartPath}" fill="#ff3b5c" stroke="#9f1239" stroke-width="1.5"/></svg>`;
  }
  if (state === 'half') {
    return `<svg class="heart-svg" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="${idPrefix}"><rect x="0" y="0" width="12" height="24"/></clipPath></defs><path d="${heartPath}" fill="#e2e8f4" stroke="#9f1239" stroke-width="1.5"/><path d="${heartPath}" fill="#ff3b5c" clip-path="url(#${idPrefix})"/></svg>`;
  }
  return `<svg class="heart-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="${heartPath}" fill="#e2e8f4" stroke="#b6c5de" stroke-width="1.5"/></svg>`;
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
    html += '<span title="Khiên bảo vệ">🛡️</span>';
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

  const shieldTarget = WORLD.COINS_FOR_SHIELD || 15;
  const rocketTarget = WORLD.COINS_FOR_ROCKET || 30;
  const pct = Math.min(100, (runner.coinMeter / rocketTarget) * 100);
  fillEl.style.width = `${pct}%`;

  const food = runner.charDef.food;
  if (!runner.shieldGrantedThisCycle && runner.coinMeter < shieldTarget) {
    labelEl.textContent = `${runner.coinMeter}/${shieldTarget} ${food.icon} → 🛡️ Khiên`;
  } else {
    const topReward = runner.solo ? `⚡ +5 ${food.icon}` : '🚀 Tên lửa';
    labelEl.textContent = `${runner.coinMeter}/${rocketTarget} ${food.icon} → ${topReward}`;
  }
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
  clearVirtualInputs();
  hideGestureHint(1);
  hideGestureHint(2);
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
      crownEl.textContent = isNewRecord ? '🎉🏆👑' : '🏁👑';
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
  const horiz = splitLayout === 'horizontal';
  resP1Badge.textContent = isBotMatch() ? 'P1 · BẠN' : (horiz ? 'P1 · TRÊN' : 'P1 · TRÁI');
  resP2Badge.textContent = isBotMatch() ? `🤖 BOT · ${BOT_LEVELS[botLevel].label.toUpperCase()}` : (horiz ? 'P2 · DƯỚI' : 'P2 · PHẢI');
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

function drawMiniSeasonBackdrop(ctx, ch, W, H, groundY, timeSec, isSel) {
  const scroll = isSel ? timeSec * 42 : timeSec * 7;

  // 1. Seasonal Sky Gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
  skyGrad.addColorStop(0, ch.skyTop);
  skyGrad.addColorStop(1, ch.skyBottom);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, H);

  // 2. Soft Sun / Winter Orb Glow
  const sunX = 44;
  const sunY = 26;
  const sunRad = ctx.createRadialGradient(sunX, sunY, 3, sunX, sunY, 32);
  if (ch.id === 'dong') {
    sunRad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
    sunRad.addColorStop(0.55, 'rgba(210, 242, 255, 0.35)');
    sunRad.addColorStop(1, 'rgba(210, 242, 255, 0)');
  } else {
    sunRad.addColorStop(0, 'rgba(255, 252, 215, 0.95)');
    sunRad.addColorStop(0.5, 'rgba(255, 224, 128, 0.35)');
    sunRad.addColorStop(1, 'rgba(255, 224, 128, 0)');
  }
  ctx.fillStyle = sunRad;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 32, 0, Math.PI * 2);
  ctx.fill();

  // 3. Cute Drifting Mini Clouds
  const cloudSpacing = 170;
  const cloudStart = -((scroll * 0.22) % cloudSpacing) - 35;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  for (let i = 0; i < 3; i++) {
    const cx = cloudStart + i * cloudSpacing + 30;
    const cy = 24 + (i % 2) * 14;
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.arc(cx + 11, cy - 4, 12, 0, Math.PI * 2);
    ctx.arc(cx + 23, cy, 9.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. Layered Parallax Seasonal Hills
  const drawHillLayer = (speedFactor, color, h, spacing) => {
    const start = -((scroll * speedFactor) % spacing) - spacing;
    ctx.fillStyle = color;
    for (let x = start; x < W + spacing; x += spacing) {
      ctx.beginPath();
      ctx.moveTo(x, groundY);
      ctx.quadraticCurveTo(x + spacing * 0.5, groundY - h * 1.45, x + spacing, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.beginPath();
      ctx.ellipse(x + spacing * 0.45, groundY - h * 0.45, 3.5, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = color;
    }
  };
  drawHillLayer(0.32, ch.hillBack, 46, 130);
  drawHillLayer(0.58, ch.hillFront, 28, 96);

  // 5. Seasonal Ambient Particles (petals, sparks, leaves, snow)
  ctx.save();
  for (let i = 0; i < 8; i++) {
    const px = ((W + 24) - ((timeSec * (18 + (i % 3) * 8) + i * 47) % (W + 24))) - 12;
    const py = ((timeSec * (14 + (i % 4) * 5) + i * 29) % (groundY - 6));
    const sz = 2.6 + (i % 3) * 0.8;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(timeSec * 1.4 + i);
    ctx.globalAlpha = 0.78;
    ctx.fillStyle = ch.particleColor;
    if (ch.particleType === 'petal') {
      ctx.beginPath();
      ctx.ellipse(0, 0, sz * 1.35, sz * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (ch.particleType === 'leaf') {
      ctx.beginPath();
      ctx.moveTo(0, -sz);
      ctx.lineTo(sz * 1.15, 0);
      ctx.lineTo(0, sz);
      ctx.lineTo(-sz * 1.15, 0);
      ctx.closePath();
      ctx.fill();
    } else if (ch.particleType === 'snow') {
      ctx.beginPath();
      ctx.arc(0, 0, sz * 0.85, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-sz * 0.35, -sz, sz * 0.7, sz * 2);
      ctx.fillRect(-sz, -sz * 0.35, sz * 2, sz * 0.7);
    }
    ctx.restore();
  }
  ctx.restore();

  // 6. Seasonal Grass / Snow Strip + Subtle Terracotta Brick Edge
  ctx.fillStyle = '#b95929';
  ctx.fillRect(0, groundY + 8, W, H - groundY - 8);
  const tileW = 24;
  const bxStart = -(scroll % tileW);
  ctx.strokeStyle = '#733012';
  ctx.lineWidth = 1.2;
  for (let x = bxStart - tileW; x < W + tileW; x += tileW) {
    ctx.strokeRect(x, groundY + 9, tileW, H - groundY - 9);
  }
  ctx.fillStyle = ch.grassTop;
  ctx.fillRect(0, groundY, W, 8);
  ctx.fillStyle = ch.grassEdge;
  ctx.fillRect(0, groundY + 7, W, 3);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
  for (let x = bxStart; x < W + tileW; x += tileW) {
    ctx.fillRect(x + 4, groundY + 2, 9, 2);
  }
}

function renderCharacterSelectPreviews(timeSec) {
  if (gameState !== 'SELECT') return;
  const H = 136;
  const groundY = 114;

  for (const item of previewCanvases) {
    const cw = item.canvas.clientWidth;
    const chh = item.canvas.clientHeight;
    if (cw < 2 || chh < 2) continue; // hidden picker
    // Match backing store aspect to displayed box so animals are never stretched
    const W = Math.max(110, Math.round(H * cw / chh));
    if (item.canvas.width !== W || item.canvas.height !== H) {
      item.canvas.width = W;
      item.canvas.height = H;
    }
    const ctx = item.canvas.getContext('2d');
    ctx.clearRect(0, 0, W, H);
    const isSel =
      (item.playerNum === 1 && item.idx === p1SelectedIdx) ||
      (item.playerNum === 2 && item.idx === p2SelectedIdx);

    // Paint character's signature seasonal world backdrop!
    drawMiniSeasonBackdrop(ctx, item.charDef, W, H, groundY, timeSec, isSel);

    // Periodic joyful mini-hop when selected
    let hopY = 0;
    let hopVy = 0;
    let sx = 1;
    let sy = 1;
    let onGround = true;
    if (isSel) {
      const cycle = (timeSec + item.idx * 0.4) % 2.4;
      if (cycle < 0.46) {
        const u = cycle / 0.46;
        hopY = Math.sin(u * Math.PI) * 16;
        hopVy = (u < 0.5 ? -360 : 300);
        onGround = false;
        sx = 0.92 + Math.abs(u - 0.5) * 0.12;
        sy = 1.12 - Math.abs(u - 0.5) * 0.14;
      } else if (cycle < 0.58) {
        const l = 1 - (cycle - 0.46) / 0.12;
        sx = 1 + l * 0.14;
        sy = 1 - l * 0.12;
      }
    }

    // Ground shadow directly on seasonal grass
    const shScale = Math.max(0.55, 1 - hopY / 42);
    ctx.save();
    ctx.fillStyle = 'rgba(20, 32, 60, 0.26)';
    ctx.beginPath();
    ctx.ellipse(W / 2, groundY + 1, 26 * shScale, 5.5 * shScale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    drawCharacterSprite(ctx, item.charDef, {
      cx: W / 2,
      bottomY: groundY + 1 - hopY,
      scale: isSel ? 1.38 : 1.24,
      scaleX: sx,
      scaleY: sy,
      tilt: isSel ? 0.04 : 0,
      crouching: false,
      onGround,
      vy: hopVy,
      runPhase: isSel ? timeSec * 11.5 : 0,
      idle: !isSel,
      excited: isSel && !onGround,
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
    // Update gesture hint auto-fade, slide grace & horizontal flick grace timers
    for (const pIdx of [1, 2]) {
      const gs = gestureState[pIdx];
      const runner = pIdx === 1 ? runner1 : runner2;
      if (gs.slideGraceTimer > 0) {
        // Decay slower while airborne so a mid-air flick-down still slides cleanly on landing
        const decayRate = runner && !runner.player.onGround ? 0.35 : 1.0;
        gs.slideGraceTimer = Math.max(0, gs.slideGraceTimer - dt * decayRate);
      }
      if (gs.moveGraceTimer > 0) {
        gs.moveGraceTimer = Math.max(0, gs.moveGraceTimer - dt);
        if (gs.moveGraceTimer <= 0) gs.moveDirGrace = 0;
      }
      if (gs.hintTimer > 0) {
        gs.hintTimer = Math.max(0, gs.hintTimer - dt);
        if (gs.hintTimer <= 0) hideGestureHint(pIdx);
      }
    }

    let p1SlideGesture = gestureState[1].slideGraceTimer > 0;
    let p2SlideGesture = gestureState[2].slideGraceTimer > 0;
    let p1MoveDir = gestureState[1].moveGraceTimer > 0 ? gestureState[1].moveDirGrace : 0;
    let p2MoveDir = gestureState[2].moveGraceTimer > 0 ? gestureState[2].moveDirGrace : 0;
    let p1BestMoveSeq = -1;
    let p2BestMoveSeq = -1;

    for (const entry of activeGesturePointers.values()) {
      if (entry.mode === 'slide' && !entry.superseded) {
        if (entry.player === 1) p1SlideGesture = true;
        else if (entry.player === 2) p2SlideGesture = true;
      } else if (entry.mode === 'move-left' || entry.mode === 'move-right') {
        const dir = entry.mode === 'move-right' ? 1 : -1;
        if (entry.player === 1 && entry.seq > p1BestMoveSeq) {
          p1BestMoveSeq = entry.seq;
          p1MoveDir = dir;
        } else if (entry.player === 2 && entry.seq > p2BestMoveSeq) {
          p2BestMoveSeq = entry.seq;
          p2MoveDir = dir;
        }
      }
    }

    const p1GestureJump = gestureState[1].jumpQueue > 0;
    if (p1GestureJump) gestureState[1].jumpQueue--;
    const p2GestureJump = gestureState[2].jumpQueue > 0;
    if (p2GestureJump) gestureState[2].jumpQueue--;

    const p1Input = isBotMatch()
      ? {
          left: keysDown.has('ArrowLeft') || keysDown.has('KeyA') || p1MoveDir < 0,
          right: keysDown.has('ArrowRight') || keysDown.has('KeyD') || p1MoveDir > 0,
          up: keysDown.has('ArrowUp') || keysDown.has('KeyW'),
          down: keysDown.has('ArrowDown') || keysDown.has('KeyS') || p1SlideGesture,
          jumpPressed: p1GestureJump,
          noJumpCut: p1GestureJump,
        }
      : isSolo()
        ? {
            left: keysDown.has('KeyA') || keysDown.has('ArrowLeft') || p1MoveDir < 0,
            right: keysDown.has('KeyD') || keysDown.has('ArrowRight') || p1MoveDir > 0,
            up: keysDown.has('KeyW') || keysDown.has('ArrowUp'),
            down: keysDown.has('KeyS') || keysDown.has('ArrowDown') || p1SlideGesture,
            jumpPressed: p1GestureJump,
            noJumpCut: p1GestureJump,
          }
        : {
            left: keysDown.has('KeyA') || p1MoveDir < 0,
            right: keysDown.has('KeyD') || p1MoveDir > 0,
            up: keysDown.has('KeyW'),
            down: keysDown.has('KeyS') || p1SlideGesture,
            jumpPressed: p1GestureJump,
            noJumpCut: p1GestureJump,
          };

    runner1.update(dt, p1Input);

    if (!isSolo() && runner2) {
      const p2Input = isBotMatch()
        ? botAI.getInput(runner2, dt)
        : {
            left: keysDown.has('ArrowLeft') || p2MoveDir < 0,
            right: keysDown.has('ArrowRight') || p2MoveDir > 0,
            up: keysDown.has('ArrowUp'),
            down: keysDown.has('ArrowDown') || p2SlideGesture,
            jumpPressed: p2GestureJump,
            noJumpCut: p2GestureJump,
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
      refreshTouchControlsUI();
    }
    if (runner2 && !runner2.alive && p2KoOverlay.classList.contains('hidden')) {
      p2KoOverlay.classList.remove('hidden');
      p2KoStatsEl.textContent = `${runner2.koReason} · ${runner2.koTime.toFixed(1)}s`;
      refreshTouchControlsUI();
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
