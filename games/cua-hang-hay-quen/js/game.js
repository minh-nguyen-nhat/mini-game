// Game Controller for Cửa Hàng Hay Quên (Spot the Swap)
(function () {
  const STORAGE_KEY = 'cua_hang_hay_quen_records_v1';

  const PARTY_PROMPTS = [
    'Đội thua gửi ngay 1 sticker "mắt mờ tay chậm" vào nhóm chat của team! 😂',
    'Mỗi thành viên đội thua khen đội thắng 1 câu thật "có tâm" trong 5 giây! 👏',
    'Đội thua làm MC dẫn dắt câu hỏi mở màn cho buổi họp kế tiếp! 🎤',
    'Đội thua chọn 1 bài nhạc chill bật cho cả nhóm nghe lúc giải lao! 🎵',
    'Người bấm nhầm nhiều nhất đội thua tạo dáng "kính lúp thám tử" trước camera 3 giây! 🕵️',
    'Đội thua mời cả nhóm một tràng pháo tay thật giòn giã và hô "Mắt diều hâu đỉnh quá!" 🙌',
    'Đội thua kể nhanh 1 món đồ mình từng "não cá vàng" quên mang đi làm! 🐟',
    'Đội thua pha trò 1 câu đố vui nhanh trong 15 giây cho cả team đoán! 🧩',
  ];

  // DOM References
  const $ = (id) => document.getElementById(id);
  const el = {
    topStats: $('topStats'),
    hudLevelLabel: $('hudLevelLabel'),
    hudLevel: $('hudLevel'),
    hudHeartsWrap: $('hudHeartsWrap'),
    hudHearts: $('hudHearts'),
    hudScoreWrap: $('hudScoreWrap'),
    hudScore: $('hudScore'),
    hudComboWrap: $('hudComboWrap'),
    hudCombo: $('hudCombo'),
    hudVsWrap: $('hudVsWrap'),
    hudVsLabel: $('hudVsLabel'),
    hudVsScore: $('hudVsScore'),

    btnToggleNums: $('btnToggleNums'),
    btnSound: $('btnSound'),
    soundIcon: $('soundIcon'),
    btnHelp: $('btnHelp'),
    btnPause: $('btnPause'),
    btnMenu: $('btnMenu'),

    lobbyScreen: $('lobbyScreen'),
    modeGrid: $('modeGrid'),
    diffGroup: $('diffGroup'),
    roundsSection: $('roundsSection'),
    roundsGroup: $('roundsGroup'),
    sceneGroup: $('sceneGroup'),
    namesSection: $('namesSection'),
    namesLabel: $('namesLabel'),
    labelP1Tag: $('labelP1Tag'),
    labelP2Tag: $('labelP2Tag'),
    inputP1: $('inputP1'),
    inputP2: $('inputP2'),
    partyToggleRow: $('partyToggleRow'),
    chkPartyPrompt: $('chkPartyPrompt'),
    btnStartGame: $('btnStartGame'),
    recScore: $('recScore'),
    recLevel: $('recLevel'),

    demoMissing: $('demoMissing'),
    demoColor: $('demoColor'),
    demoFlip: $('demoFlip'),
    demoImpostor: $('demoImpostor'),

    playArena: $('playArena'),
    sceneChipIcon: $('sceneChipIcon'),
    sceneChipName: $('sceneChipName'),
    sceneChipCount: $('sceneChipCount'),
    phasePill: $('phasePill'),
    changesTracker: $('changesTracker'),
    phaseTimer: $('phaseTimer'),
    btnSkipMemorize: $('btnSkipMemorize'),
    btnPeek: $('btnPeek'),
    peekCount: $('peekCount'),
    btnCompare: $('btnCompare'),
    btnNextRound: $('btnNextRound'),
    phaseFuseFill: $('phaseFuseFill'),

    singleStageWrap: $('singleStageWrap'),
    singleBoard: $('singleBoard'),
    singleBackdrop: $('singleBackdrop'),
    singleSlots: $('singleSlots'),
    singleFx: $('singleFx'),
    singleCurtain: $('singleCurtain'),
    singleCompareTag: $('singleCompareTag'),

    meetingDock: $('meetingDock'),
    btnTeam1: $('btnTeam1'),
    btnTeam2: $('btnTeam2'),
    team1BtnName: $('team1BtnName'),
    team1BtnScore: $('team1BtnScore'),
    team2BtnName: $('team2BtnName'),
    team2BtnScore: $('team2BtnScore'),
    meetingStatusBox: $('meetingStatusBox'),
    meetingPromptText: $('meetingPromptText'),

    dualStageWrap: $('dualStageWrap'),
    raceP1Name: $('raceP1Name'),
    raceP1Score: $('raceP1Score'),
    raceP2Name: $('raceP2Name'),
    raceP2Score: $('raceP2Score'),
    raceBoard1: $('raceBoard1'),
    raceBackdrop1: $('raceBackdrop1'),
    raceSlots1: $('raceSlots1'),
    raceFx1: $('raceFx1'),
    raceCurtain1: $('raceCurtain1'),
    raceStun1: $('raceStun1'),
    raceBoard2: $('raceBoard2'),
    raceBackdrop2: $('raceBackdrop2'),
    raceSlots2: $('raceSlots2'),
    raceFx2: $('raceFx2'),
    raceCurtain2: $('raceCurtain2'),
    raceStun2: $('raceStun2'),

    pauseModal: $('pauseModal'),
    btnResume: $('btnResume'),
    btnRestartFromPause: $('btnRestartFromPause'),
    btnLobbyFromPause: $('btnLobbyFromPause'),

    helpModal: $('helpModal'),
    btnCloseHelp: $('btnCloseHelp'),

    resultModal: $('resultModal'),
    resEmoji: $('resEmoji'),
    resTitle: $('resTitle'),
    resSubtitle: $('resSubtitle'),
    resStat1Label: $('resStat1Label'),
    resStat1Val: $('resStat1Val'),
    resStat2Label: $('resStat2Label'),
    resStat2Val: $('resStat2Val'),
    resStat3Label: $('resStat3Label'),
    resStat3Val: $('resStat3Val'),
    resNewRecord: $('resNewRecord'),
    partyCard: $('partyCard'),
    partyPromptText: $('partyPromptText'),
    btnShuffleParty: $('btnShuffleParty'),
    btnPlayAgain: $('btnPlayAgain'),
    btnBackToLobby: $('btnBackToLobby'),
  };

  // Persistent Records
  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          bestScore: Number(parsed.bestScore) || 0,
          bestLevel: Number(parsed.bestLevel) || 0,
        };
      }
    } catch (_) {}
    return { bestScore: 0, bestLevel: 0 };
  }

  function saveRecords(rec) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rec));
    } catch (_) {}
  }

  let records = loadRecords();

  // Settings & Live Game State
  const config = {
    mode: 'solo', // 'solo' | 'race2p' | 'meeting'
    difficulty: 'normal', // 'easy' | 'normal' | 'hard'
    totalRounds: 5,
    preferredSceneId: 'random',
    p1Name: 'Người Chơi 1',
    p2Name: 'Người Chơi 2',
    customNamesEdited: false,
    partyPrompt: true,
  };

  const state = {
    screen: 'lobby', // 'lobby' | 'playing'
    phase: 'idle', // 'memorize' | 'curtain' | 'spot' | 'review' | 'gameover'
    paused: false,
    helpOpen: false,
    showNumbers: false,

    level: 1,
    lastSceneId: null,
    round: null,

    // Timers (all pause-safe driven by rAF)
    phaseTotalMs: 5000,
    phaseLeftMs: 5000,
    curtainSwapped: false,
    lastTickSec: -1,
    reviewAutoMs: 0,

    // Peek / Compare states
    peeksLeft: 2,
    peekActiveMs: 0,
    comparingOriginal: false,

    // Solo stats
    score: 0,
    hearts: 3,
    combo: 0,
    roundWrongClicks: 0,
    totalClicks: 0,
    totalCorrect: 0,

    // 2P / Team Meeting stats
    p1Score: 0,
    p2Score: 0,
    p1Correct: 0,
    p2Correct: 0,
    p1Wrong: 0,
    p2Wrong: 0,
    armedTeam: null, // 1 | 2 | null (meeting mode)

    // 2P Race stun & keyboard cursors
    stunMs: { 1: 0, 2: 0 },
    kbActive: { 1: false, 2: false },
    kbCursor: { 1: 7, 2: 7 }, // center slot index (row 1, col 2)

    rafId: null,
    lastFrameTime: 0,
  };

  // ==================== LOBBY DEMOS & UI ====================
  function renderLobbyDemos() {
    const { renderItemSVG } = window.SpotItems;
    // 1. Missing demo
    el.demoMissing.innerHTML = `
      <div class="demo-mini">${renderItemSVG('boba-cup', 0)}</div>
      <span class="demo-arrow">→</span>
      <div class="demo-mini demo-ghost">${renderItemSVG('boba-cup', 0)}</div>
    `;
    // 2. Recolor demo
    el.demoColor.innerHTML = `
      <div class="demo-mini">${renderItemSVG('coffee-mug', 0)}</div>
      <span class="demo-arrow">→</span>
      <div class="demo-mini">${renderItemSVG('coffee-mug', 1)}</div>
    `;
    // 3. Flip demo
    el.demoFlip.innerHTML = `
      <div class="demo-mini">${renderItemSVG('cactus-pot', 0)}</div>
      <span class="demo-arrow">→</span>
      <div class="demo-mini demo-flipped">${renderItemSVG('cactus-pot', 0)}</div>
    `;
    // 4. Impostor demo
    el.demoImpostor.innerHTML = `
      <div class="demo-mini">${renderItemSVG('imp-duck', 0)}</div>
      <div class="demo-mini">${renderItemSVG('imp-ufo', 0)}</div>
    `;
  }

  function refreshLobbyRecords() {
    el.recScore.textContent = String(records.bestScore);
    el.recLevel.textContent = String(records.bestLevel);
  }

  function syncLobbyModeUI() {
    const isMulti = config.mode === 'race2p' || config.mode === 'meeting';
    el.roundsSection.classList.toggle('hidden', !isMulti);
    el.namesSection.classList.toggle('hidden', !isMulti);
    el.partyToggleRow.classList.toggle('hidden', !isMulti);

    if (config.mode === 'meeting') {
      el.namesLabel.textContent = 'Tên 2 đội thi đấu (tuỳ chọn)';
      el.labelP1Tag.textContent = '🟠 Đội 1 (Phím Q)';
      el.labelP2Tag.textContent = '🔵 Đội 2 (Phím P)';
      if (!config.customNamesEdited) {
        el.inputP1.value = 'Đội Cam';
        el.inputP2.value = 'Đội Xanh';
      }
    } else if (config.mode === 'race2p') {
      el.namesLabel.textContent = 'Tên 2 người chơi (tuỳ chọn)';
      el.labelP1Tag.textContent = '🟠 P1 (WASD + Space)';
      el.labelP2Tag.textContent = '🔵 P2 (Mũi tên + Enter)';
      if (!config.customNamesEdited) {
        el.inputP1.value = 'Người Chơi 1';
        el.inputP2.value = 'Người Chơi 2';
      }
    }
  }

  function updateSoundUI() {
    el.soundIcon.textContent = window.SpotSwapAudio.enabled ? '🔊' : '🔇';
  }

  function updateNumbersUI() {
    el.btnToggleNums.classList.toggle('is-active', state.showNumbers);
    [el.singleBoard, el.raceBoard1, el.raceBoard2].forEach((board) => {
      board.classList.toggle('show-numbers', state.showNumbers);
    });
  }

  // ==================== BOARD RENDERING ====================
  function getActiveBoards() {
    if (config.mode === 'race2p') {
      return [
        {
          player: 1,
          board: el.raceBoard1,
          backdrop: el.raceBackdrop1,
          slots: el.raceSlots1,
          fx: el.raceFx1,
          curtain: el.raceCurtain1,
        },
        {
          player: 2,
          board: el.raceBoard2,
          backdrop: el.raceBackdrop2,
          slots: el.raceSlots2,
          fx: el.raceFx2,
          curtain: el.raceCurtain2,
        },
      ];
    }
    return [
      {
        player: 1,
        board: el.singleBoard,
        backdrop: el.singleBackdrop,
        slots: el.singleSlots,
        fx: el.singleFx,
        curtain: el.singleCurtain,
      },
    ];
  }

  function applySceneThemeToCurtains(scene) {
    getActiveBoards().forEach(({ curtain }) => {
      curtain.style.setProperty('--curtain-a', scene.curtainPrimary);
      curtain.style.setProperty('--curtain-b', scene.curtainStripe);
    });
  }

  function renderBoards(useBaseSlots, revealAll = false) {
    const round = state.round;
    if (!round) return;
    const slotData = useBaseSlots ? round.baseSlots : round.changedSlots;
    const changeBySlot = new Map();
    round.changes.forEach((ch) => changeBySlot.set(ch.slotIndex, ch));

    getActiveBoards().forEach(({ player, board, backdrop, slots }) => {
      if (backdrop.dataset.sceneId !== round.scene.id) {
        backdrop.innerHTML = round.scene.backdropSVG;
        backdrop.dataset.sceneId = round.scene.id;
      }

      board.classList.toggle('show-numbers', state.showNumbers);
      board.classList.toggle('can-spot', state.phase === 'spot' && state.peekActiveMs <= 0);

      slots.innerHTML = '';
      round.scene.slots.forEach((slotMeta) => {
        const entry = slotData[slotMeta.index];
        const ch = changeBySlot.get(slotMeta.index);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'shop-slot';
        btn.dataset.slotIndex = String(slotMeta.index);
        btn.dataset.player = String(player);
        btn.style.left = `${slotMeta.xPct}%`;
        btn.style.top = `${slotMeta.yPct}%`;
        btn.setAttribute('aria-label', `Ô số ${slotMeta.number}`);

        // Keyboard focus ring for 2P laptop race
        if (config.mode === 'race2p' && state.kbActive[player] && state.kbCursor[player] === slotMeta.index) {
          btn.classList.add(player === 1 ? 'kb-focus-p1' : 'kb-focus-p2');
        }

        // Number badge (visible when showNumbers is ON)
        const numBadge = document.createElement('span');
        numBadge.className = 'slot-num';
        numBadge.textContent = String(slotMeta.number);
        btn.appendChild(numBadge);

        // Item SVG or ghost reveal for found/missed missing item
        const showFoundHighlight = !useBaseSlots && ch && ch.foundBy !== null;
        const showMissedHighlight = !useBaseSlots && revealAll && ch && ch.foundBy === null;
        const showCompareHighlight = useBaseSlots && state.comparingOriginal && ch;

        if (entry) {
          const wrap = document.createElement('div');
          wrap.className = 'slot-item-wrap' + (entry.flipped ? ' is-flipped' : '');
          wrap.innerHTML = window.SpotItems.renderItemSVG(entry.itemId, entry.paletteIndex);
          btn.appendChild(wrap);
        } else if ((showFoundHighlight || showMissedHighlight) && ch && ch.type === 'missing' && ch.before) {
          // Show translucent ghost of the vanished item so everyone laughs & sees what disappeared!
          const ghost = document.createElement('div');
          ghost.className = 'slot-item-wrap is-ghost';
          ghost.innerHTML = window.SpotItems.renderItemSVG(ch.before.itemId, ch.before.paletteIndex);
          btn.appendChild(ghost);
        }

        // Highlight rings & discovery tags
        if (showFoundHighlight || (showCompareHighlight && ch.foundBy !== null)) {
          btn.classList.add('is-found');
          if (config.mode !== 'solo') {
            btn.classList.add(ch.foundBy === 1 ? 'is-found-p1' : 'is-found-p2');
          }
          const tag = document.createElement('span');
          const meta = window.SpotScenes.CHANGE_META[ch.type];
          tag.className = 'slot-change-tag';
          if (config.mode !== 'solo') {
            tag.classList.add(ch.foundBy === 1 ? 'tag-p1' : 'tag-p2');
            const who = ch.foundBy === 1 ? '🟠' : '🔵';
            tag.textContent = `${who} ${meta.short}`;
          } else {
            tag.textContent = meta.badge;
          }
          btn.appendChild(tag);
        } else if (showMissedHighlight || (showCompareHighlight && ch.foundBy === null)) {
          btn.classList.add('is-missed');
          const tag = document.createElement('span');
          const meta = window.SpotScenes.CHANGE_META[ch.type];
          tag.className = 'slot-change-tag tag-missed';
          tag.textContent = meta.badge;
          btn.appendChild(tag);
        }

        btn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          handleSlotClick(slotMeta.index, player);
        });

        slots.appendChild(btn);
      });
    });
  }

  function spawnFloatText(boardIndexPlayer, slotIndex, text, tone = 'pop-good') {
    const round = state.round;
    if (!round) return;
    const slotMeta = round.scene.slots[slotIndex];
    const targetBoards =
      config.mode === 'race2p'
        ? getActiveBoards().filter((b) => b.player === boardIndexPlayer)
        : getActiveBoards();

    targetBoards.forEach(({ fx }) => {
      const pop = document.createElement('div');
      pop.className = `float-pop ${tone}`;
      pop.textContent = text;
      pop.style.left = `${slotMeta.xPct}%`;
      pop.style.top = `${Math.max(12, slotMeta.yPct - 16)}%`;
      fx.appendChild(pop);
      setTimeout(() => pop.remove(), 1100);
    });
  }

  function spawnSparkles(slotIndex, colors = ['#facc15', '#22c55e', '#fb923c', '#38bdf8']) {
    const round = state.round;
    if (!round) return;
    const slotMeta = round.scene.slots[slotIndex];

    getActiveBoards().forEach(({ fx }) => {
      for (let i = 0; i < 12; i++) {
        const dot = document.createElement('span');
        dot.className = 'sparkle-particle';
        const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
        const dist = 28 + Math.random() * 44;
        dot.style.left = `${slotMeta.xPct}%`;
        dot.style.top = `${slotMeta.yPct - 10}%`;
        dot.style.background = colors[i % colors.length];
        dot.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
        dot.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
        fx.appendChild(dot);
        setTimeout(() => dot.remove(), 700);
      }
    });
  }

  function shakeSlot(player, slotIndex) {
    const boards =
      config.mode === 'race2p'
        ? getActiveBoards().filter((b) => b.player === player)
        : getActiveBoards();

    boards.forEach(({ slots }) => {
      const btn = slots.querySelector(`[data-slot-index="${slotIndex}"]`);
      if (!btn) return;
      btn.classList.remove('is-wrong');
      void btn.offsetWidth;
      btn.classList.add('is-wrong');
      setTimeout(() => btn.classList.remove('is-wrong'), 380);
    });
  }

  // ==================== HUD & TRACKER SYNC ====================
  function updateHUD() {
    if (config.mode === 'solo') {
      el.hudLevelLabel.textContent = 'MÀN';
      el.hudLevel.textContent = String(state.level);
      el.hudHearts.textContent = '❤️'.repeat(Math.max(0, state.hearts)) + '🤍'.repeat(Math.max(0, 3 - state.hearts));
      el.hudScore.textContent = String(state.score);
      const mult = Math.min(4, 1 + Math.floor(state.combo / 2));
      el.hudCombo.textContent = `x${mult}`;
      el.hudComboWrap.classList.toggle('hot', state.combo >= 3);
    } else {
      el.hudLevelLabel.textContent = 'VÒNG';
      el.hudLevel.textContent = `${state.level}/${config.totalRounds}`;
      el.hudVsLabel.textContent = 'TỶ SỐ';
      el.hudVsScore.textContent = `${state.p1Score} - ${state.p2Score}`;

      if (config.mode === 'race2p') {
        el.raceP1Score.textContent = `${state.p1Score} điểm`;
        el.raceP2Score.textContent = `${state.p2Score} điểm`;
      } else if (config.mode === 'meeting') {
        el.team1BtnScore.textContent = `${state.p1Score} điểm`;
        el.team2BtnScore.textContent = `${state.p2Score} điểm`;
      }
    }
  }

  function updateChangesTracker(revealMissed = false) {
    const round = state.round;
    if (!round) return;
    el.changesTracker.innerHTML = '';
    round.changes.forEach((ch) => {
      const dot = document.createElement('span');
      dot.className = 'change-dot';
      if (ch.foundBy !== null) {
        dot.classList.add('found');
        if (config.mode !== 'solo') {
          dot.classList.add(ch.foundBy === 1 ? 'found-p1' : 'found-p2');
          dot.textContent = ch.foundBy === 1 ? '1' : '2';
        } else {
          dot.textContent = '✓';
        }
      } else if (revealMissed) {
        dot.classList.add('missed');
        dot.textContent = '✕';
      } else {
        dot.textContent = '?';
      }
      el.changesTracker.appendChild(dot);
    });
  }

  function updateMeetingArmUI() {
    if (config.mode !== 'meeting') return;
    el.btnTeam1.classList.toggle('is-armed', state.armedTeam === 1);
    el.btnTeam2.classList.toggle('is-armed', state.armedTeam === 2);
    el.singleBoard.classList.toggle('armed-p1', state.armedTeam === 1);
    el.singleBoard.classList.toggle('armed-p2', state.armedTeam === 2);

    if (state.phase === 'memorize') {
      el.meetingPromptText.textContent = '👀 Cả 2 đội cùng dán mắt ghi nhớ khung cảnh!';
    } else if (state.phase === 'curtain') {
      el.meetingPromptText.textContent = '🤫 Chủ quán đang giở trò tráo đồ...';
    } else if (state.phase === 'review') {
      el.meetingPromptText.textContent = '🎉 Bấm "🔄 Xem Cảnh Gốc" để cả nhóm so sánh trước khi sang vòng tiếp!';
    } else if (state.armedTeam === 1) {
      el.meetingPromptText.textContent = `🟠 Đang chọn ${config.p1Name} — bấm ngay vào ô số được hô!`;
    } else if (state.armedTeam === 2) {
      el.meetingPromptText.textContent = `🔵 Đang chọn ${config.p2Name} — bấm ngay vào ô số được hô!`;
    } else {
      el.meetingPromptText.textContent = '🎤 Chọn Đội 1 (Q) hoặc Đội 2 (P) trước, rồi bấm vào số ô!';
    }
  }

  function armMeetingTeam(team) {
    if (config.mode !== 'meeting' || state.phase !== 'spot' || state.paused) return;
    state.armedTeam = state.armedTeam === team ? null : team;
    window.SpotSwapAudio.playBuzzer(team);
    updateMeetingArmUI();
  }

  // ==================== GAME FLOW ====================
  function startNewGame() {
    config.p1Name = (el.inputP1.value || '').trim() || (config.mode === 'meeting' ? 'Đội Cam' : 'Người Chơi 1');
    config.p2Name = (el.inputP2.value || '').trim() || (config.mode === 'meeting' ? 'Đội Xanh' : 'Người Chơi 2');
    config.partyPrompt = el.chkPartyPrompt.checked;

    state.screen = 'playing';
    state.paused = false;
    state.level = 1;
    state.lastSceneId = null;
    state.score = 0;
    state.hearts = 3;
    state.combo = 0;
    state.peeksLeft = 2;
    state.peekActiveMs = 0;
    state.comparingOriginal = false;
    state.totalClicks = 0;
    state.totalCorrect = 0;

    state.p1Score = 0;
    state.p2Score = 0;
    state.p1Correct = 0;
    state.p2Correct = 0;
    state.p1Wrong = 0;
    state.p2Wrong = 0;
    state.armedTeam = null;
    state.stunMs = { 1: 0, 2: 0 };
    state.kbActive = { 1: false, 2: false };
    state.kbCursor = { 1: 7, 2: 7 };

    // Auto-enable numbered tags in Team Meeting mode for effortless shouting!
    state.showNumbers = config.mode === 'meeting';

    // Switch screen visibility
    el.lobbyScreen.classList.add('hidden');
    el.resultModal.classList.add('hidden');
    el.pauseModal.classList.add('hidden');
    el.playArena.classList.remove('hidden');

    el.topStats.classList.remove('hidden');
    el.btnToggleNums.classList.remove('hidden');
    el.btnPause.classList.remove('hidden');
    el.btnMenu.classList.remove('hidden');

    const isSolo = config.mode === 'solo';
    el.hudHeartsWrap.classList.toggle('hidden', !isSolo);
    el.hudScoreWrap.classList.toggle('hidden', !isSolo);
    el.hudComboWrap.classList.toggle('hidden', !isSolo);
    el.hudVsWrap.classList.toggle('hidden', isSolo);

    // Stage layout by mode
    const isRace = config.mode === 'race2p';
    const isMeeting = config.mode === 'meeting';
    el.singleStageWrap.classList.toggle('hidden', isRace);
    el.dualStageWrap.classList.toggle('hidden', !isRace);
    el.meetingDock.classList.toggle('hidden', !isMeeting);
    el.singleStageWrap.classList.toggle('has-meeting-dock', isMeeting);

    if (isRace) {
      el.raceP1Name.textContent = `🟠 ${config.p1Name}`;
      el.raceP2Name.textContent = `🔵 ${config.p2Name}`;
    } else if (isMeeting) {
      el.team1BtnName.textContent = `🟠 ${config.p1Name}`;
      el.team2BtnName.textContent = `🔵 ${config.p2Name}`;
    }

    updateNumbersUI();
    updateHUD();
    startRound();

    if (state.rafId) cancelAnimationFrame(state.rafId);
    state.lastFrameTime = performance.now();
    state.rafId = requestAnimationFrame(tickLoop);
  }

  function startRound() {
    const round = window.SpotScenes.generateRound({
      level: state.level,
      difficulty: config.difficulty,
      preferredSceneId: config.preferredSceneId,
      lastSceneId: state.lastSceneId,
    });
    state.round = round;
    state.lastSceneId = round.scene.id;
    state.roundWrongClicks = 0;
    state.armedTeam = null;
    state.comparingOriginal = false;
    state.peekActiveMs = 0;
    state.stunMs = { 1: 0, 2: 0 };
    el.raceStun1.classList.add('hidden');
    el.raceStun2.classList.add('hidden');
    el.singleCompareTag.classList.add('hidden');

    // Reset curtains open
    getActiveBoards().forEach(({ curtain }) => curtain.classList.remove('is-closed'));
    applySceneThemeToCurtains(round.scene);

    // Scene chip
    el.sceneChipIcon.textContent = round.scene.emoji;
    el.sceneChipName.textContent = round.scene.name;
    el.sceneChipCount.textContent = `${round.itemCount} món`;

    enterMemorizePhase();
  }

  function enterMemorizePhase() {
    state.phase = 'memorize';
    state.phaseTotalMs = state.round.memorizeMs;
    state.phaseLeftMs = state.round.memorizeMs;
    state.lastTickSec = -1;

    el.phasePill.className = 'phase-pill phase-memorize';
    el.phasePill.textContent = '👀 GHI NHỚ KHUNG CẢNH!';
    el.changesTracker.classList.add('hidden');
    el.btnSkipMemorize.classList.remove('hidden');
    el.btnPeek.classList.add('hidden');
    el.btnCompare.classList.add('hidden');
    el.btnNextRound.classList.add('hidden');
    el.phaseFuseFill.className = 'fuse-fill';
    el.phaseFuseFill.style.width = '100%';
    el.phaseTimer.classList.remove('urgent');

    renderBoards(true, false);
    updateHUD();
    updateMeetingArmUI();
  }

  function enterCurtainPhase() {
    if (state.phase !== 'memorize') return;
    state.phase = 'curtain';
    state.phaseTotalMs = 1000; // Exact 1-second curtain drop!
    state.phaseLeftMs = 1000;
    state.curtainSwapped = false;

    el.phasePill.className = 'phase-pill phase-curtain';
    el.phasePill.textContent = '🤫 ĐANG TRÁO ĐỒ...';
    el.btnSkipMemorize.classList.add('hidden');
    el.phaseTimer.textContent = '1.0s';
    el.phaseTimer.classList.remove('urgent');

    getActiveBoards().forEach(({ curtain }) => curtain.classList.add('is-closed'));
    window.SpotSwapAudio.playCurtainClose();
    updateMeetingArmUI();
  }

  function enterSpotPhase() {
    state.phase = 'spot';
    state.phaseTotalMs = state.round.spotMs;
    state.phaseLeftMs = state.round.spotMs;
    state.lastTickSec = -1;

    getActiveBoards().forEach(({ curtain }) => curtain.classList.remove('is-closed'));
    window.SpotSwapAudio.playCurtainOpen();

    const n = state.round.changes.length;
    el.phasePill.className = 'phase-pill phase-spot';
    el.phasePill.textContent = `🔍 TÌM ${n} ĐIỂM THAY ĐỔI!`;
    el.changesTracker.classList.remove('hidden');
    updateChangesTracker(false);

    if (config.mode === 'solo') {
      el.btnPeek.classList.remove('hidden');
      el.peekCount.textContent = String(state.peeksLeft);
      el.btnPeek.disabled = state.peeksLeft <= 0;
    }

    el.phaseFuseFill.className = 'fuse-fill spot-mode';
    el.phaseFuseFill.style.width = '100%';
    renderBoards(false, false);
    updateMeetingArmUI();
  }

  function enterReviewPhase(allFound) {
    state.phase = 'review';
    state.armedTeam = null;
    state.comparingOriginal = false;
    el.singleCompareTag.classList.add('hidden');

    el.btnPeek.classList.add('hidden');
    el.btnSkipMemorize.classList.add('hidden');
    el.phaseTimer.classList.remove('urgent');

    el.phasePill.className = 'phase-pill phase-review';
    if (allFound) {
      el.phasePill.textContent =
        config.mode === 'solo' && state.roundWrongClicks === 0
          ? '🌟 MÀN HOÀN HẢO! (+60)'
          : '🎉 ĐÃ TÌM RA TẤT CẢ!';
    } else {
      el.phasePill.textContent = '⏰ HẾT GIỜ! XEM ĐÁP ÁN';
    }

    updateChangesTracker(true);
    renderBoards(false, true);
    updateHUD();
    updateMeetingArmUI();

    // Determine if game ends after this review
    const isSoloOver = config.mode === 'solo' && state.hearts <= 0;
    const isMultiOver = config.mode !== 'solo' && state.level >= config.totalRounds;

    if (config.mode === 'meeting') {
      // Manual next-round + Before/After compare button for Team Meeting!
      el.btnCompare.classList.remove('hidden');
      el.btnCompare.classList.remove('is-active');
      el.btnCompare.textContent = '🔄 Xem Cảnh Gốc';
      el.btnNextRound.classList.remove('hidden');
      el.btnNextRound.textContent = isMultiOver ? '🏆 Xem Kết Quả' : '▶ Vòng Tiếp';
      state.reviewAutoMs = 0; // wait for Host!
    } else {
      // Auto-advance smoothly after 2.4s (with manual compare/next button also available!)
      if (config.mode === 'solo') {
        el.btnCompare.classList.remove('hidden');
        el.btnCompare.classList.remove('is-active');
        el.btnCompare.textContent = '🔄 Xem Cảnh Gốc';
      }
      el.btnNextRound.classList.remove('hidden');
      el.btnNextRound.textContent = isSoloOver || isMultiOver ? '🏆 Kết Quả' : '▶ Tiếp Ngay';
      state.reviewAutoMs = allFound ? 2200 : 2800;
    }
  }

  function advanceAfterReview() {
    if (state.phase !== 'review') return;
    const isSoloOver = config.mode === 'solo' && state.hearts <= 0;
    const isMultiOver = config.mode !== 'solo' && state.level >= config.totalRounds;
    if (isSoloOver || isMultiOver) {
      finishGame();
    } else {
      state.level += 1;
      startRound();
    }
  }

  // ==================== INTERACTION HANDLING ====================
  function handleSlotClick(slotIndex, boardPlayer) {
    if (state.screen !== 'playing' || state.phase !== 'spot' || state.paused || state.peekActiveMs > 0) {
      return;
    }

    // Determine acting player/team
    let actor = boardPlayer;
    if (config.mode === 'meeting') {
      if (!state.armedTeam) {
        el.meetingStatusBox.classList.remove('warn-shake');
        void el.meetingStatusBox.offsetWidth;
        el.meetingStatusBox.classList.add('warn-shake');
        el.meetingPromptText.textContent = '⚠️ Chọn Đội 1 (Q) hoặc Đội 2 (P) trước khi bấm ô!';
        window.SpotSwapAudio.playClick();
        return;
      }
      actor = state.armedTeam;
    }

    if (config.mode === 'race2p' && state.stunMs[actor] > 0) {
      return;
    }

    const round = state.round;
    const matchingChange = round.changes.find((c) => c.slotIndex === slotIndex);

    // Ignore harmless re-clicks on an already-discovered change
    if (matchingChange && matchingChange.foundBy !== null) {
      return;
    }

    if (matchingChange) {
      // CORRECT FIND!
      matchingChange.foundBy = actor;
      const speedRatio = Math.max(0, state.phaseLeftMs / state.phaseTotalMs);
      const speedBonus = Math.round(speedRatio * 50);

      if (config.mode === 'solo') {
        state.totalClicks += 1;
        state.totalCorrect += 1;
        state.combo += 1;
        const mult = Math.min(4, 1 + Math.floor(state.combo / 2));
        const gained = 100 * mult + speedBonus;
        state.score += gained;
        window.SpotSwapAudio.playFound(state.combo);
        spawnFloatText(1, slotIndex, `+${gained} ${window.SpotScenes.CHANGE_META[matchingChange.type].short}!`, 'pop-good');
      } else {
        const gained = 100 + speedBonus;
        if (actor === 1) {
          state.p1Score += gained;
          state.p1Correct += 1;
        } else {
          state.p2Score += gained;
          state.p2Correct += 1;
        }
        window.SpotSwapAudio.playFound(2);
        const popTone = actor === 1 ? 'pop-p1' : 'pop-p2';
        const teamTag = actor === 1 ? config.p1Name : config.p2Name;
        spawnFloatText(actor, slotIndex, `${teamTag} +${gained}!`, popTone);
        if (config.mode === 'meeting') {
          state.armedTeam = null;
        }
      }

      spawnSparkles(slotIndex);
      renderBoards(false, false);
      updateChangesTracker(false);
      updateHUD();
      updateMeetingArmUI();

      // Check if all changes in this round are found!
      const allFound = round.changes.every((c) => c.foundBy !== null);
      if (allFound) {
        if (config.mode === 'solo' && state.roundWrongClicks === 0) {
          state.score += 60;
        }
        window.SpotSwapAudio.playRoundClear();
        enterReviewPhase(true);
      }
    } else {
      // WRONG GUESS — PENALTY!
      window.SpotSwapAudio.playWrong();
      shakeSlot(actor, slotIndex);

      if (config.mode === 'solo') {
        state.totalClicks += 1;
        state.roundWrongClicks += 1;
        state.combo = 0;
        const penalty = config.difficulty === 'easy' ? 15 : config.difficulty === 'hard' ? 45 : 30;
        state.score = Math.max(0, state.score - penalty);
        if (config.difficulty === 'hard') {
          state.phaseLeftMs = Math.max(500, state.phaseLeftMs - 1500);
          spawnFloatText(1, slotIndex, `-${penalty}đ · -1.5s!`, 'pop-bad');
        } else {
          spawnFloatText(1, slotIndex, `-${penalty}đ Bấm nhầm!`, 'pop-bad');
        }
      } else if (config.mode === 'race2p') {
        const penalty = 35;
        if (actor === 1) {
          state.p1Score = Math.max(0, state.p1Score - penalty);
          state.p1Wrong += 1;
          el.raceStun1.classList.remove('hidden');
        } else {
          state.p2Score = Math.max(0, state.p2Score - penalty);
          state.p2Wrong += 1;
          el.raceStun2.classList.remove('hidden');
        }
        state.stunMs[actor] = 850;
        spawnFloatText(actor, slotIndex, `-${penalty}đ Bấm bừa!`, 'pop-bad');
      } else if (config.mode === 'meeting') {
        const penalty = 40;
        if (actor === 1) {
          state.p1Score = Math.max(0, state.p1Score - penalty);
          state.p1Wrong += 1;
        } else {
          state.p2Score = Math.max(0, state.p2Score - penalty);
          state.p2Wrong += 1;
        }
        const teamTag = actor === 1 ? config.p1Name : config.p2Name;
        spawnFloatText(1, slotIndex, `${teamTag} -${penalty}đ!`, 'pop-bad');
        state.armedTeam = null;
      }

      updateHUD();
      updateMeetingArmUI();
    }
  }

  function triggerPeek() {
    if (config.mode !== 'solo' || state.phase !== 'spot' || state.peeksLeft <= 0 || state.peekActiveMs > 0 || state.paused) {
      return;
    }
    state.peeksLeft -= 1;
    state.peekActiveMs = 1150;
    el.peekCount.textContent = String(state.peeksLeft);
    el.btnPeek.disabled = state.peeksLeft <= 0;
    el.singleCompareTag.classList.remove('hidden');
    window.SpotSwapAudio.playPeek();
    renderBoards(true, false);
  }

  function toggleCompareReview() {
    if (state.phase !== 'review') return;
    state.comparingOriginal = !state.comparingOriginal;
    state.reviewAutoMs = 0; // Pause auto-advance once user inspects before/after!
    el.btnCompare.classList.toggle('is-active', state.comparingOriginal);
    el.btnCompare.textContent = state.comparingOriginal ? '👀 Xem Cảnh Sau Tráo' : '🔄 Xem Cảnh Gốc';
    el.singleCompareTag.classList.toggle('hidden', !state.comparingOriginal);
    window.SpotSwapAudio.playClick();
    renderBoards(state.comparingOriginal, true);
  }

  // ==================== MAIN RAF LOOP ====================
  function tickLoop(now) {
    const rawDt = now - state.lastFrameTime;
    state.lastFrameTime = now;
    const dt = Math.min(100, Math.max(0, rawDt));

    if (state.screen === 'playing' && !state.paused && !state.helpOpen) {
      updateSimulation(dt);
    }

    if (state.screen === 'playing') {
      state.rafId = requestAnimationFrame(tickLoop);
    }
  }

  function updateSimulation(dt) {
    // 1. Update 2P stun overlays
    if (config.mode === 'race2p') {
      [1, 2].forEach((p) => {
        if (state.stunMs[p] > 0) {
          state.stunMs[p] = Math.max(0, state.stunMs[p] - dt);
          if (state.stunMs[p] === 0) {
            (p === 1 ? el.raceStun1 : el.raceStun2).classList.add('hidden');
          }
        }
      });
    }

    // 2. Active Solo Peek (temporarily pauses spot countdown while showing original)
    if (state.peekActiveMs > 0) {
      state.peekActiveMs = Math.max(0, state.peekActiveMs - dt);
      if (state.peekActiveMs === 0) {
        el.singleCompareTag.classList.add('hidden');
        renderBoards(false, false);
      }
      return;
    }

    // 3. Phase Timers
    if (state.phase === 'memorize') {
      state.phaseLeftMs = Math.max(0, state.phaseLeftMs - dt);
      const secLeft = Math.ceil(state.phaseLeftMs / 1000);
      if (secLeft <= 2 && secLeft > 0 && secLeft !== state.lastTickSec) {
        state.lastTickSec = secLeft;
        window.SpotSwapAudio.playTick(secLeft === 1);
      }
      el.phaseTimer.textContent = `${(state.phaseLeftMs / 1000).toFixed(1)}s`;
      el.phaseTimer.classList.toggle('urgent', state.phaseLeftMs <= 1600);
      el.phaseFuseFill.style.width = `${(state.phaseLeftMs / state.phaseTotalMs) * 100}%`;

      if (state.phaseLeftMs <= 0) {
        enterCurtainPhase();
      }
    } else if (state.phase === 'curtain') {
      state.phaseLeftMs = Math.max(0, state.phaseLeftMs - dt);
      // Swap underlying board content cleanly right in the middle while curtain is closed!
      if (!state.curtainSwapped && state.phaseLeftMs <= 550) {
        state.curtainSwapped = true;
        renderBoards(false, false);
      }
      if (state.phaseLeftMs <= 0) {
        enterSpotPhase();
      }
    } else if (state.phase === 'spot') {
      state.phaseLeftMs = Math.max(0, state.phaseLeftMs - dt);
      const secLeft = Math.ceil(state.phaseLeftMs / 1000);
      if (secLeft <= 3 && secLeft > 0 && secLeft !== state.lastTickSec) {
        state.lastTickSec = secLeft;
        window.SpotSwapAudio.playTick(secLeft <= 2);
      }
      el.phaseTimer.textContent = `${(state.phaseLeftMs / 1000).toFixed(1)}s`;
      const isUrgent = state.phaseLeftMs <= 4000;
      el.phaseTimer.classList.toggle('urgent', isUrgent);
      el.phaseFuseFill.classList.toggle('urgent', isUrgent);
      el.phaseFuseFill.style.width = `${(state.phaseLeftMs / state.phaseTotalMs) * 100}%`;

      if (state.phaseLeftMs <= 0) {
        // Time's up!
        window.SpotSwapAudio.playTimeUp();
        if (config.mode === 'solo') {
          state.hearts = Math.max(0, state.hearts - 1);
          state.combo = 0;
        }
        enterReviewPhase(false);
      }
    } else if (state.phase === 'review') {
      if (state.reviewAutoMs > 0) {
        state.reviewAutoMs = Math.max(0, state.reviewAutoMs - dt);
        if (state.reviewAutoMs === 0) {
          advanceAfterReview();
        }
      }
    }
  }

  // ==================== RESULTS & PARTY PROMPT ====================
  function pickRandomPartyPrompt() {
    return PARTY_PROMPTS[Math.floor(Math.random() * PARTY_PROMPTS.length)];
  }

  function finishGame() {
    state.phase = 'gameover';
    window.SpotSwapAudio.playVictory();

    el.resNewRecord.classList.add('hidden');
    el.partyCard.classList.add('hidden');

    if (config.mode === 'solo') {
      const acc = state.totalClicks > 0 ? Math.round((state.totalCorrect / state.totalClicks) * 100) : 0;
      const reachedLevel = Math.max(1, state.level);

      el.resEmoji.textContent = reachedLevel >= 6 ? '🦅' : reachedLevel >= 3 ? '🏆' : '👀';
      el.resTitle.textContent = reachedLevel >= 6 ? 'Mắt Diều Hâu Siêu Hạng!' : 'Kết Thúc Thử Thách!';
      el.resSubtitle.textContent = `Bạn đã vượt qua đến Màn ${reachedLevel} với độ chính xác ${acc}%!`;

      el.resStat1Label.textContent = 'Tổng điểm';
      el.resStat1Val.textContent = String(state.score);
      el.resStat2Label.textContent = 'Màn đạt được';
      el.resStat2Val.textContent = `Màn ${reachedLevel}`;
      el.resStat3Label.textContent = 'Chính xác';
      el.resStat3Val.textContent = `${acc}%`;

      let isNewRecord = false;
      if (state.score > records.bestScore) {
        records.bestScore = state.score;
        isNewRecord = true;
      }
      if (reachedLevel > records.bestLevel) {
        records.bestLevel = reachedLevel;
        isNewRecord = true;
      }
      if (isNewRecord) {
        saveRecords(records);
        refreshLobbyRecords();
        el.resNewRecord.classList.remove('hidden');
      }
    } else {
      // 2P Race or Team Meeting Results
      const tie = state.p1Score === state.p2Score;
      const p1Won = state.p1Score > state.p2Score;
      const winnerName = p1Won ? config.p1Name : config.p2Name;

      el.resEmoji.textContent = tie ? '🤝' : '🏆';
      el.resTitle.textContent = tie ? 'Hòa Kịch Tính!' : `${winnerName} Chiến Thắng!`;
      el.resSubtitle.textContent = tie
        ? 'Cả hai bên đều có đôi mắt siêu tinh — tái đấu phân thắng bại ngay!'
        : `Sau ${config.totalRounds} vòng soi kệ căng não, ${winnerName} đã bắt bài nhanh hơn!`;

      el.resStat1Label.textContent = `🟠 ${config.p1Name}`;
      el.resStat1Val.textContent = `${state.p1Score}đ`;
      el.resStat2Label.textContent = `🔵 ${config.p2Name}`;
      el.resStat2Val.textContent = `${state.p2Score}đ`;
      el.resStat3Label.textContent = 'Tìm đúng';
      el.resStat3Val.textContent = `${state.p1Correct} - ${state.p2Correct}`;

      if (config.partyPrompt && !tie) {
        el.partyPromptText.textContent = pickRandomPartyPrompt();
        el.partyCard.classList.remove('hidden');
      }
    }

    el.resultModal.classList.remove('hidden');
  }

  function backToLobby() {
    state.screen = 'lobby';
    state.phase = 'idle';
    state.paused = false;
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    el.playArena.classList.add('hidden');
    el.pauseModal.classList.add('hidden');
    el.resultModal.classList.add('hidden');
    el.topStats.classList.add('hidden');
    el.btnToggleNums.classList.add('hidden');
    el.btnPause.classList.add('hidden');
    el.btnMenu.classList.add('hidden');
    el.lobbyScreen.classList.remove('hidden');
    refreshLobbyRecords();
  }

  function setPaused(paused) {
    if (state.screen !== 'playing' || state.phase === 'gameover') return;
    state.paused = paused;
    el.pauseModal.classList.toggle('hidden', !paused);
    if (!paused) {
      state.lastFrameTime = performance.now();
    }
  }

  // ==================== KEYBOARD CONTROLS ====================
  function move2PCursor(player, dRow, dCol) {
    state.kbActive[player] = true;
    const cur = state.kbCursor[player];
    const row = (Math.floor(cur / 5) + dRow + 3) % 3;
    const col = ((cur % 5) + dCol + 5) % 5;
    state.kbCursor[player] = row * 5 + col;
    renderBoards(state.phase === 'memorize', state.phase === 'review');
  }

  function handleKeyDown(e) {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) {
      return;
    }

    const key = e.key.toLowerCase();

    if (key === 'm') {
      window.SpotSwapAudio.toggle();
      updateSoundUI();
      return;
    }

    if (state.screen !== 'playing') return;

    if (key === 'p' && config.mode !== 'meeting') {
      setPaused(!state.paused);
      return;
    }
    if (key === 'escape') {
      if (state.helpOpen) {
        state.helpOpen = false;
        el.helpModal.classList.add('hidden');
      } else {
        setPaused(!state.paused);
      }
      return;
    }

    if (state.paused || state.helpOpen) return;

    // Team Meeting shortcuts: Q (Team 1) & P (Team 2)
    if (config.mode === 'meeting') {
      if (key === 'q') {
        e.preventDefault();
        armMeetingTeam(1);
        return;
      }
      if (key === 'p') {
        e.preventDefault();
        armMeetingTeam(2);
        return;
      }
      if (key === ' ' && state.phase === 'memorize') {
        e.preventDefault();
        enterCurtainPhase();
        return;
      }
      if (key === 'enter' && state.phase === 'review') {
        e.preventDefault();
        advanceAfterReview();
        return;
      }
    }

    // Solo shortcuts
    if (config.mode === 'solo') {
      if (key === ' ' && state.phase === 'memorize') {
        e.preventDefault();
        enterCurtainPhase();
        return;
      }
      if (key === 'enter' && state.phase === 'review') {
        e.preventDefault();
        advanceAfterReview();
        return;
      }
    }

    // 2P Race Laptop Keyboard Navigation: P1 (WASD + Space/F) | P2 (Arrows + Enter)
    if (config.mode === 'race2p') {
      if (key === 'w') { e.preventDefault(); move2PCursor(1, -1, 0); return; }
      if (key === 's') { e.preventDefault(); move2PCursor(1, 1, 0); return; }
      if (key === 'a') { e.preventDefault(); move2PCursor(1, 0, -1); return; }
      if (key === 'd') { e.preventDefault(); move2PCursor(1, 0, 1); return; }
      if ((key === ' ' || key === 'f') && state.phase === 'spot') {
        e.preventDefault();
        if (state.kbActive[1]) {
          handleSlotClick(state.kbCursor[1], 1);
        }
        return;
      }

      if (e.key === 'ArrowUp') { e.preventDefault(); move2PCursor(2, -1, 0); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); move2PCursor(2, 1, 0); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); move2PCursor(2, 0, -1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); move2PCursor(2, 0, 1); return; }
      if (e.key === 'Enter' && state.phase === 'spot') {
        e.preventDefault();
        if (state.kbActive[2]) {
          handleSlotClick(state.kbCursor[2], 2);
        }
      }
    }
  }

  // ==================== EVENT BINDING ====================
  function bindEvents() {
    // Mode cards
    el.modeGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.mode-card');
      if (!btn) return;
      el.modeGrid.querySelectorAll('.mode-card').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      config.mode = btn.dataset.mode;
      window.SpotSwapAudio.playClick();
      syncLobbyModeUI();
    });

    // Difficulty pills
    el.diffGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.choice-pill');
      if (!btn) return;
      el.diffGroup.querySelectorAll('.choice-pill').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      config.difficulty = btn.dataset.diff;
      window.SpotSwapAudio.playClick();
    });

    // Rounds pills
    el.roundsGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.choice-pill');
      if (!btn) return;
      el.roundsGroup.querySelectorAll('.choice-pill').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      config.totalRounds = Number(btn.dataset.rounds) || 5;
      window.SpotSwapAudio.playClick();
    });

    // Scene pills
    el.sceneGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.scene-pill');
      if (!btn) return;
      el.sceneGroup.querySelectorAll('.scene-pill').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      config.preferredSceneId = btn.dataset.scene;
      window.SpotSwapAudio.playClick();
    });

    [el.inputP1, el.inputP2].forEach((inp) => {
      inp.addEventListener('input', () => {
        config.customNamesEdited = true;
      });
    });

    el.btnStartGame.addEventListener('click', () => {
      window.SpotSwapAudio.playClick();
      startNewGame();
    });

    // Top actions
    el.btnSound.addEventListener('click', () => {
      window.SpotSwapAudio.toggle();
      updateSoundUI();
    });

    el.btnToggleNums.addEventListener('click', () => {
      state.showNumbers = !state.showNumbers;
      window.SpotSwapAudio.playClick();
      updateNumbersUI();
    });

    el.btnHelp.addEventListener('click', () => {
      state.helpOpen = true;
      el.helpModal.classList.remove('hidden');
      window.SpotSwapAudio.playClick();
    });

    el.btnCloseHelp.addEventListener('click', () => {
      state.helpOpen = false;
      el.helpModal.classList.add('hidden');
      state.lastFrameTime = performance.now();
      window.SpotSwapAudio.playClick();
    });

    el.btnPause.addEventListener('click', () => {
      window.SpotSwapAudio.playClick();
      setPaused(true);
    });

    el.btnMenu.addEventListener('click', () => {
      window.SpotSwapAudio.playClick();
      backToLobby();
    });

    // Stage contextual actions
    el.btnSkipMemorize.addEventListener('click', () => {
      window.SpotSwapAudio.playClick();
      enterCurtainPhase();
    });

    el.btnPeek.addEventListener('click', triggerPeek);
    el.btnCompare.addEventListener('click', toggleCompareReview);
    el.btnNextRound.addEventListener('click', () => {
      window.SpotSwapAudio.playClick();
      advanceAfterReview();
    });

    // Meeting dock buttons
    el.btnTeam1.addEventListener('click', () => armMeetingTeam(1));
    el.btnTeam2.addEventListener('click', () => armMeetingTeam(2));

    // Pause modal
    el.btnResume.addEventListener('click', () => {
      window.SpotSwapAudio.playClick();
      setPaused(false);
    });
    el.btnRestartFromPause.addEventListener('click', () => {
      window.SpotSwapAudio.playClick();
      startNewGame();
    });
    el.btnLobbyFromPause.addEventListener('click', () => {
      window.SpotSwapAudio.playClick();
      backToLobby();
    });

    // Result modal
    el.btnShuffleParty.addEventListener('click', () => {
      window.SpotSwapAudio.playClick();
      el.partyPromptText.textContent = pickRandomPartyPrompt();
    });
    el.btnPlayAgain.addEventListener('click', () => {
      window.SpotSwapAudio.playClick();
      startNewGame();
    });
    el.btnBackToLobby.addEventListener('click', () => {
      window.SpotSwapAudio.playClick();
      backToLobby();
    });

    window.addEventListener('keydown', handleKeyDown);
  }

  // ==================== BOOT ====================
  function init() {
    renderLobbyDemos();
    refreshLobbyRecords();
    syncLobbyModeUI();
    updateSoundUI();
    bindEvents();
  }

  init();
})();
