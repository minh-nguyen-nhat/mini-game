// Bẫy Não 3 Giây (Stroop Battle) — Core Game Controller
(function () {
  const audio = window.BrainTrapAudio;
  const { generateQuestion } = window.BrainTrapQuestions;

  const DIFF_CONFIG = {
    easy: { baseCardTime: 4.5, minCardTime: 2.2, speedRamp: 0.045 },
    normal: { baseCardTime: 3.2, minCardTime: 1.5, speedRamp: 0.055 },
    chaos: { baseCardTime: 2.4, minCardTime: 1.25, speedRamp: 0.065 },
  };

  const FUN_PROMPTS = [
    'Khen người chiến thắng 1 câu thật kêu trước mọi người! 👏',
    'Đọc thật nhanh 3 lần câu: "Xanh là Đỏ, Đỏ là Vàng, Vàng là Tím"! 😜',
    'Làm biểu cảm "đứng hình đóng băng" 🧊 trong 3 giây!',
    'Chia sẻ 1 điều thú vị hoặc vui vẻ nhất trong tuần này của bạn! ✨',
    'Đặt biệt danh siêu ngầu cho người chiến thắng trong hôm nay! 👑',
    'Thả một tràng pháo tay + 1 lời chúc siêu tích cực gửi tới mọi người! 🎉',
    'Đứng dậy vươn vai 5 giây để "giải băng" cho não bộ! 🧘',
    'Chọn ngay 1 bài nhạc vui hoặc trò chơi tiếp theo cho cả nhóm! 🎵',
  ];

  const STORAGE_KEY = 'bay_nao_3s_records_v1';
  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { best60: 0, bestEndlessCount: 0, bestEndlessScore: 0 };
  }
  function saveRecords(rec) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rec));
    } catch (_) {}
  }

  // ===== DOM Elements =====
  const topBar = document.getElementById('topBar');
  const topStats = document.getElementById('topStats');
  const hudTimerWrap = document.getElementById('hudTimerWrap');
  const hudTimerLabel = document.getElementById('hudTimerLabel');
  const hudTimer = document.getElementById('hudTimer');
  const hudHeartsWrap = document.getElementById('hudHeartsWrap');
  const hudHearts = document.getElementById('hudHearts');
  const hudScoreWrap = document.getElementById('hudScoreWrap');
  const hudScore = document.getElementById('hudScore');
  const hudComboWrap = document.getElementById('hudComboWrap');
  const hudCombo = document.getElementById('hudCombo');
  const hudVsWrap = document.getElementById('hudVsWrap');
  const hudVsGoalLabel = document.getElementById('hudVsGoalLabel');
  const hudVsScore = document.getElementById('hudVsScore');

  const btnFlipP2 = document.getElementById('btnFlipP2');
  const btnSound = document.getElementById('btnSound');
  const soundIcon = document.getElementById('soundIcon');
  const btnHelp = document.getElementById('btnHelp');
  const btnPause = document.getElementById('btnPause');
  const btnMenu = document.getElementById('btnMenu');

  const lobbyScreen = document.getElementById('lobbyScreen');
  const modeGrid = document.getElementById('modeGrid');
  const diffGroup = document.getElementById('diffGroup');
  const goalSection = document.getElementById('goalSection');
  const goalGroup = document.getElementById('goalGroup');
  const namesSection = document.getElementById('namesSection');
  const inputP1 = document.getElementById('inputP1');
  const inputP2 = document.getElementById('inputP2');
  const partyToggleRow = document.getElementById('partyToggleRow');
  const chkPartyPrompt = document.getElementById('chkPartyPrompt');
  const btnStartGame = document.getElementById('btnStartGame');
  const rec60 = document.getElementById('rec60');
  const recEndless = document.getElementById('recEndless');

  const playArena = document.getElementById('playArena');
  const p1Zone = document.getElementById('p1Zone');
  const p2Zone = document.getElementById('p2Zone');
  const p1NameLabel = document.getElementById('p1NameLabel');
  const p2NameLabel = document.getElementById('p2NameLabel');
  const p1ScoreLabel = document.getElementById('p1ScoreLabel');
  const p2ScoreLabel = document.getElementById('p2ScoreLabel');
  const p1ProgressFill = document.getElementById('p1ProgressFill');
  const p2ProgressFill = document.getElementById('p2ProgressFill');
  const p1Pad = document.getElementById('p1Pad');
  const p2Pad = document.getElementById('p2Pad');
  const p1Freeze = document.getElementById('p1Freeze');
  const p2Freeze = document.getElementById('p2Freeze');
  const p1FreezeTime = document.getElementById('p1FreezeTime');
  const p2FreezeTime = document.getElementById('p2FreezeTime');

  const soloPadWrap = document.getElementById('soloPadWrap');
  const soloPad = document.getElementById('soloPad');
  const centerStage = document.getElementById('centerStage');
  const calloutText = document.getElementById('calloutText');

  const cardViews = [
    {
      card: document.getElementById('trapCard'),
      fuse: document.getElementById('cardFuseFill'),
      rule: document.getElementById('ruleBanner'),
      box: document.getElementById('stimulusBox'),
      arrow: document.getElementById('stimulusArrow'),
      word: document.getElementById('stimulusWord'),
      sizeRow: document.getElementById('stimulusSizeRow'),
      qNum: document.getElementById('cardQuestionNum'),
      speed: document.getElementById('cardSpeedTag'),
      flash: document.getElementById('roundFlash'),
    },
    {
      card: document.getElementById('trapCardP2'),
      fuse: document.getElementById('cardFuseFillP2'),
      rule: document.getElementById('ruleBannerP2'),
      box: document.getElementById('stimulusBoxP2'),
      arrow: document.getElementById('stimulusArrowP2'),
      word: document.getElementById('stimulusWordP2'),
      sizeRow: document.getElementById('stimulusSizeRowP2'),
      qNum: document.getElementById('cardQuestionNumP2'),
      speed: document.getElementById('cardSpeedTagP2'),
      flash: document.getElementById('roundFlashP2'),
    },
  ];
  const trapCard = cardViews[0].card;
  const trapCardP2 = cardViews[1].card;

  const pauseModal = document.getElementById('pauseModal');
  const btnResume = document.getElementById('btnResume');
  const btnRestartFromPause = document.getElementById('btnRestartFromPause');
  const btnLobbyFromPause = document.getElementById('btnLobbyFromPause');

  const helpModal = document.getElementById('helpModal');
  const btnCloseHelp = document.getElementById('btnCloseHelp');

  const resultModal = document.getElementById('resultModal');
  const resEmoji = document.getElementById('resEmoji');
  const resTitle = document.getElementById('resTitle');
  const resSubtitle = document.getElementById('resSubtitle');
  const resStat1Label = document.getElementById('resStat1Label');
  const resStat1Val = document.getElementById('resStat1Val');
  const resStat2Label = document.getElementById('resStat2Label');
  const resStat2Val = document.getElementById('resStat2Val');
  const resStat3Label = document.getElementById('resStat3Label');
  const resStat3Val = document.getElementById('resStat3Val');
  const resNewRecord = document.getElementById('resNewRecord');
  const partyCard = document.getElementById('partyCard');
  const partyPromptText = document.getElementById('partyPromptText');
  const btnShuffleParty = document.getElementById('btnShuffleParty');
  const btnPlayAgain = document.getElementById('btnPlayAgain');
  const btnBackToLobby = document.getElementById('btnBackToLobby');

  // ===== Settings & Game State =====
  const settings = {
    mode: 'solo60', // 'solo60' | 'endless' | 'vs2p'
    difficulty: 'normal', // 'easy' | 'normal' | 'chaos'
    vsGoal: 10, // 10 or 15
    p1Name: 'Người Chơi 1',
    p2Name: 'Người Chơi 2',
    partyPrompt: true,
    p2Flipped: false,
  };

  let records = loadRecords();

  const state = {
    phase: 'lobby', // 'lobby' | 'playing' | 'transition' | 'paused' | 'result'
    prevPhaseBeforeHelp: 'lobby',

    question: null,
    questionIndex: 0,
    prevSignature: '',
    cardDuration: 3.2,
    cardTimeLeft: 3.2,
    cardStartTime: 0,
    transitionTimer: 0,

    // Solo stats
    totalTimeLeft: 60,
    lastTickSec: 60,
    hearts: 3,
    score: 0,
    combo: 0,
    maxCombo: 0,
    correctCount: 0,
    totalAttempts: 0,
    reactionSumMs: 0,

    // 2P stats
    vsScores: [0, 0], // [p1, p2]
    freezeLeft: [0, 0], // [p1, p2] in seconds (1.5s on wrong answer)
    loserName: '',

    calloutTimer: 0,
  };

  // ===== Helper Functions =====
  function syncSoundUI() {
    soundIcon.textContent = audio.enabled ? '🔊' : '🔇';
  }

  function refreshLobbyRecords() {
    rec60.textContent = records.best60.toLocaleString('vi-VN');
    recEndless.textContent = String(records.bestEndlessCount);
  }

  function updateLobbyVisibility() {
    const is2P = settings.mode === 'vs2p';
    goalSection.classList.toggle('hidden', !is2P);
    namesSection.classList.toggle('hidden', !is2P);
    partyToggleRow.classList.toggle('hidden', !is2P);
  }

  function getComboMultiplier(combo) {
    if (combo >= 10) return 4;
    if (combo >= 6) return 3;
    if (combo >= 3) return 2;
    return 1;
  }

  function showCallout(text, extraClass = '', duration = 1.2) {
    calloutText.textContent = text;
    calloutText.className = `callout-pill ${extraClass}`.trim();
    state.calloutTimer = duration;
  }

  function hideCallout() {
    calloutText.classList.add('hidden');
    state.calloutTimer = 0;
  }

  function showRoundFlash(text, flashClass) {
    cardViews.forEach((v) => {
      v.flash.textContent = text;
      v.flash.className = `round-flash ${flashClass}`;
    });
  }

  function hideRoundFlash() {
    cardViews.forEach((v) => v.flash.classList.add('hidden'));
  }

  function shakeCards() {
    cardViews.forEach((v) => {
      v.card.classList.remove('card-shake');
      void v.card.offsetWidth;
      v.card.classList.add('card-shake');
    });
  }

  function syncDualFaceMode() {
    const dualActive = settings.mode === 'vs2p' && settings.p2Flipped;
    p2Zone.classList.toggle('flipped', dualActive);
    trapCardP2.classList.toggle('hidden', !dualActive);
    centerStage.classList.toggle('dual-face', dualActive);
    btnFlipP2.classList.toggle('active-toggle', dualActive);
  }

  // ===== Pad Rendering =====
  const P1_KEYCAPS = ['W', 'A', 'S', 'D'];
  const P2_KEYCAPS = ['↑', '←', '↓', '→'];

  function renderAnswerPad(container, options, family, keycaps) {
    container.innerHTML = '';
    options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ans-btn';
      btn.dataset.slot = String(opt.slot);

      if (family === 'color') {
        btn.style.setProperty('--btn-bg', opt.hex);
        btn.style.setProperty('--btn-dark', opt.dark);
        btn.style.setProperty('--btn-fg', opt.id === 'yellow' ? '#422006' : '#ffffff');
        btn.innerHTML = `
          <span class="ans-keycap">${keycaps[opt.slot]}</span>
          <span class="ans-ico">${opt.emoji}</span>
          <span class="ans-label">${opt.label}</span>
        `;
      } else if (family === 'size') {
        btn.style.setProperty('--btn-bg', opt.softBg);
        btn.style.setProperty('--btn-dark', opt.hex);
        btn.style.setProperty('--btn-fg', opt.dark);
        btn.innerHTML = `
          <span class="ans-keycap" style="background: rgba(15,23,42,0.14); color: ${opt.dark};">${keycaps[opt.slot]}</span>
          <span class="ans-label" style="font-size: 1.55rem;">${opt.label}</span>
        `;
      } else {
        btn.style.setProperty('--btn-bg', opt.softBg);
        btn.style.setProperty('--btn-dark', opt.hex);
        btn.style.setProperty('--btn-fg', opt.dark);
        btn.innerHTML = `
          <span class="ans-keycap" style="background: rgba(15,23,42,0.14); color: ${opt.dark};">${keycaps[opt.slot]}</span>
          <span class="ans-ico">${opt.icon || ''}</span>
          <span class="ans-label">${opt.label}</span>
        `;
      }

      container.appendChild(btn);
    });
  }

  // ===== Question Flow =====
  function computeCardDuration() {
    const cfg = DIFF_CONFIG[settings.difficulty];
    if (settings.mode === 'vs2p') {
      // Generous shared 4.0s window in 2P so freeze steals can play out cleanly
      return Math.max(2.6, cfg.baseCardTime + 0.8 - state.questionIndex * 0.03);
    }
    const shrunk = cfg.baseCardTime - state.questionIndex * cfg.speedRamp;
    return Math.max(cfg.minCardTime, shrunk);
  }

  function loadNextQuestion() {
    state.phase = 'playing';
    hideRoundFlash();

    const q = generateQuestion(state.questionIndex, settings.difficulty, state.prevSignature);
    state.question = q;
    state.prevSignature = q.signature;
    state.questionIndex += 1;

    state.cardDuration = computeCardDuration();
    state.cardTimeLeft = state.cardDuration;
    state.cardStartTime = performance.now();

    // Clear 2P freeze cleanly on new card
    if (settings.mode === 'vs2p') {
      state.freezeLeft = [0, 0];
      updateFreezeUI();
    }

    // Play sneaky reverse sound if reverse or tint twist
    if (q.isReverse) {
      audio.playReverse();
    }

    // Render Stimulus onto BOTH P1 primary card and P2 mirrored card!
    const dualActive = settings.mode === 'vs2p' && settings.p2Flipped;
    const sizeScale = dualActive ? 0.68 : 1;

    cardViews.forEach((v) => {
      v.rule.textContent = q.ruleBadge;
      v.rule.className = `rule-banner ${q.ruleClass}`;
      v.card.style.backgroundColor = q.cardBg;
      v.card.style.borderColor = q.cardBorder;
      v.card.classList.remove('card-enter', 'card-shake');
      void v.card.offsetWidth;
      v.card.classList.add('card-enter');

      if (q.stimulusKind === 'size_row') {
        v.box.classList.remove('has-arrow');
        v.arrow.classList.add('hidden');
        v.word.classList.add('hidden');
        v.sizeRow.classList.remove('hidden');
        v.sizeRow.innerHTML = q.sizeItems
          .map(
            (item) =>
              `<span class="size-num-chip" style="font-size:${(item.fontSizeRem * sizeScale).toFixed(2)}rem;color:${item.color};">${item.value}</span>`
          )
          .join('');
      } else if (q.displayIcon) {
        v.box.classList.add('has-arrow');
        v.sizeRow.classList.add('hidden');
        v.word.classList.remove('hidden');
        v.arrow.textContent = q.displayIcon;
        v.arrow.classList.remove('hidden');
        v.word.textContent = q.displayWord;
        v.word.style.color = q.displayInk;
      } else {
        v.box.classList.remove('has-arrow');
        v.sizeRow.classList.add('hidden');
        v.arrow.classList.add('hidden');
        v.word.classList.remove('hidden');
        v.word.textContent = q.displayWord;
        v.word.style.color = q.displayInk;
      }

      v.qNum.textContent = `Câu #${state.questionIndex}`;
      v.speed.textContent = `⏱️ ${state.cardDuration.toFixed(1)}s`;
      v.fuse.style.transform = 'scaleX(1)';
    });

    // Render answer pads for current card family
    if (settings.mode === 'vs2p') {
      renderAnswerPad(p1Pad, q.options, q.family, P1_KEYCAPS);
      renderAnswerPad(p2Pad, q.options, q.family, P2_KEYCAPS);
    } else {
      renderAnswerPad(soloPad, q.options, q.family, P1_KEYCAPS);
    }
  }

  // ===== HUD Updates =====
  function updateHUD() {
    if (settings.mode === 'vs2p') {
      hudVsGoalLabel.textContent = `ĐUA ${settings.vsGoal} ĐIỂM`;
      hudVsScore.textContent = `${state.vsScores[0]} - ${state.vsScores[1]}`;
      p1ScoreLabel.textContent = `${state.vsScores[0]} / ${settings.vsGoal}`;
      p2ScoreLabel.textContent = `${state.vsScores[1]} / ${settings.vsGoal}`;
      p1ProgressFill.style.width = `${Math.min(100, (state.vsScores[0] / settings.vsGoal) * 100)}%`;
      p2ProgressFill.style.width = `${Math.min(100, (state.vsScores[1] / settings.vsGoal) * 100)}%`;
    } else {
      hudScore.textContent = state.score.toLocaleString('vi-VN');
      const mult = getComboMultiplier(state.combo);
      hudCombo.textContent = mult >= 4 ? `🔥x${mult}` : `x${mult}`;
      hudComboWrap.classList.toggle('fever', state.combo >= 6);
      trapCard.classList.toggle('fever-glow', state.combo >= 6);

      if (settings.mode === 'solo60') {
        const secs = Math.max(0, Math.ceil(state.totalTimeLeft));
        hudTimer.textContent = `${secs}s`;
        hudTimerWrap.classList.toggle('urgent', secs <= 10);
      } else {
        hudHearts.textContent = '❤️'.repeat(Math.max(0, state.hearts)) + '🖤'.repeat(Math.max(0, 3 - state.hearts));
      }
    }
  }

  function updateFreezeUI() {
    const f1 = state.freezeLeft[0];
    const f2 = state.freezeLeft[1];
    p1Freeze.classList.toggle('hidden', f1 <= 0);
    p2Freeze.classList.toggle('hidden', f2 <= 0);
    if (f1 > 0) p1FreezeTime.textContent = `${f1.toFixed(1)}s`;
    if (f2 > 0) p2FreezeTime.textContent = `${f2.toFixed(1)}s`;
  }

  // ===== Answer Handling =====
  function handleAnswer(playerIdx, slot) {
    if (state.phase !== 'playing' || !state.question) return;

    // Visual button press bounce
    const targetPad = settings.mode === 'vs2p' ? (playerIdx === 1 ? p1Pad : p2Pad) : soloPad;
    const btn = targetPad.querySelector(`.ans-btn[data-slot="${slot}"]`);
    if (btn) {
      btn.classList.add('pressed');
      setTimeout(() => btn.classList.remove('pressed'), 110);
    }

    const q = state.question;
    const reactionMs = Math.max(80, performance.now() - state.cardStartTime);
    const isCorrect = slot === q.correctSlot;

    if (settings.mode === 'vs2p') {
      const pIdx = playerIdx - 1; // 0 or 1
      if (state.freezeLeft[pIdx] > 0) return; // Currently frozen!

      state.totalAttempts += 1;

      if (isCorrect) {
        state.correctCount += 1;
        state.reactionSumMs += reactionMs;
        state.vsScores[pIdx] += 1;
        audio.playCorrect(state.vsScores[pIdx]);

        const winnerName = playerIdx === 1 ? settings.p1Name : settings.p2Name;
        const speedSec = (reactionMs / 1000).toFixed(2);
        showCallout(
          `${playerIdx === 1 ? '🟠' : '🔵'} ${winnerName} +1 (${speedSec}s)`,
          playerIdx === 1 ? 'p1-win' : 'p2-win',
          1.2
        );
        showRoundFlash(`${playerIdx === 1 ? '🟠' : '🔵'} ${winnerName} +1!`, playerIdx === 1 ? 'flash-p1' : 'flash-p2');
        updateHUD();

        if (state.vsScores[pIdx] >= settings.vsGoal) {
          state.phase = 'transition';
          state.transitionTimer = 0.55;
          state.pendingGameOver = true;
        } else {
          state.phase = 'transition';
          state.transitionTimer = 0.44;
          state.pendingGameOver = false;
        }
      } else {
        // Wrong in 2P -> FREEZE 1.5s!
        state.freezeLeft[pIdx] = 1.5;
        audio.playFreeze();
        updateFreezeUI();

        shakeCards();

        const frozenName = playerIdx === 1 ? settings.p1Name : settings.p2Name;
        showCallout(`🧊 ${frozenName} bấm nhầm! Đóng băng 1,5s!`, 'err', 1.3);

        // If BOTH players are now frozen, reveal answer & skip cleanly!
        if (state.freezeLeft[0] > 0 && state.freezeLeft[1] > 0) {
          showRoundFlash(`Cả 2 đều lú! Đáp án: ${q.correctLabel}`, 'flash-err');
          state.phase = 'transition';
          state.transitionTimer = 0.72;
          state.pendingGameOver = false;
        }
      }
      return;
    }

    // === SOLO MODES (solo60 & endless) ===
    state.totalAttempts += 1;

    if (isCorrect) {
      state.correctCount += 1;
      state.reactionSumMs += reactionMs;
      state.combo += 1;
      if (state.combo > state.maxCombo) state.maxCombo = state.combo;

      const mult = getComboMultiplier(state.combo);
      const fastBonus = reactionMs <= 1050 ? 50 : reactionMs <= 1600 ? 25 : 0;
      const gained = (100 + fastBonus) * mult;
      state.score += gained;

      if (state.combo === 6 || state.combo === 10) {
        audio.playFever();
        showCallout(`🔥 FEVER ×${mult}! +${gained}`, '', 1.2);
      } else {
        audio.playCorrect(state.combo);
        const tag = fastBonus >= 50 ? `⚡ SIÊU TỐC! +${gained}` : `✅ CHUẨN! +${gained}`;
        showCallout(tag, '', 0.9);
      }

      updateHUD();
      // Instant snappy transition to next card!
      loadNextQuestion();
    } else {
      // Wrong answer in Solo
      state.combo = 0;
      audio.playWrong();
      shakeCards();

      if (settings.mode === 'solo60') {
        state.totalTimeLeft = Math.max(0, state.totalTimeLeft - 1.5);
        showCallout(`😵 Bị lú rồi! -1,5s`, 'err', 1.1);
        showRoundFlash(`Đáp án: ${q.correctLabel}`, 'flash-err');
        updateHUD();

        if (state.totalTimeLeft <= 0) {
          finishMatch();
        } else {
          state.phase = 'transition';
          state.transitionTimer = 0.46;
          state.pendingGameOver = false;
        }
      } else {
        // Endless 3 Hearts
        state.hearts -= 1;
        showCallout(`💔 Mất 1 tim!`, 'err', 1.1);
        showRoundFlash(`Đáp án: ${q.correctLabel}`, 'flash-err');
        updateHUD();

        state.phase = 'transition';
        state.transitionTimer = 0.56;
        state.pendingGameOver = state.hearts <= 0;
      }
    }
  }

  function handleCardTimeout() {
    if (state.phase !== 'playing' || !state.question) return;
    const q = state.question;

    if (settings.mode === 'vs2p') {
      audio.playWrong();
      showRoundFlash(`⏰ Hết giờ! Đáp án: ${q.correctLabel}`, 'flash-err');
      state.phase = 'transition';
      state.transitionTimer = 0.65;
      state.pendingGameOver = false;
      return;
    }

    state.combo = 0;
    audio.playWrong();
    if (settings.mode === 'solo60') {
      showCallout('⏰ Hết 3 giây! Đổi câu!', 'err', 0.9);
      showRoundFlash(`Đáp án: ${q.correctLabel}`, 'flash-err');
      updateHUD();
      state.phase = 'transition';
      state.transitionTimer = 0.42;
      state.pendingGameOver = false;
    } else {
      state.hearts -= 1;
      showCallout('⏰ Quá chậm! -1 Tim!', 'err', 1.1);
      showRoundFlash(`Đáp án: ${q.correctLabel}`, 'flash-err');
      updateHUD();
      state.phase = 'transition';
      state.transitionTimer = 0.56;
      state.pendingGameOver = state.hearts <= 0;
    }
  }

  // ===== Lifecycle (Lobby, Start, Finish) =====
  function openLobby() {
    state.phase = 'lobby';
    topBar.classList.remove('is-playing');
    topStats.classList.add('hidden');
    btnPause.classList.add('hidden');
    btnMenu.classList.add('hidden');
    btnFlipP2.classList.add('hidden');

    playArena.classList.add('hidden');
    pauseModal.classList.add('hidden');
    resultModal.classList.add('hidden');
    lobbyScreen.classList.remove('hidden');
    lobbyScreen.scrollTop = 0;
    refreshLobbyRecords();
  }

  function startMatch() {
    settings.p1Name = (inputP1.value || '').trim() || 'Người Chơi 1';
    settings.p2Name = (inputP2.value || '').trim() || 'Người Chơi 2';
    settings.partyPrompt = chkPartyPrompt.checked;

    state.questionIndex = 0;
    state.prevSignature = '';
    state.totalTimeLeft = 60;
    state.lastTickSec = 60;
    state.hearts = 3;
    state.score = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.correctCount = 0;
    state.totalAttempts = 0;
    state.reactionSumMs = 0;
    state.vsScores = [0, 0];
    state.freezeLeft = [0, 0];
    state.pendingGameOver = false;

    const is2P = settings.mode === 'vs2p';

    topBar.classList.add('is-playing');
    topStats.classList.remove('hidden');
    btnPause.classList.remove('hidden');
    btnMenu.classList.remove('hidden');
    btnFlipP2.classList.toggle('hidden', !is2P);

    hudTimerWrap.classList.toggle('hidden', settings.mode !== 'solo60');
    hudHeartsWrap.classList.toggle('hidden', settings.mode !== 'endless');
    hudScoreWrap.classList.toggle('hidden', is2P);
    hudComboWrap.classList.toggle('hidden', is2P);
    hudVsWrap.classList.toggle('hidden', !is2P);
    hudTimerWrap.classList.remove('urgent');

    playArena.classList.toggle('mode-2p', is2P);
    p1Zone.classList.toggle('hidden', !is2P);
    p2Zone.classList.toggle('hidden', !is2P);
    soloPadWrap.classList.toggle('hidden', is2P);

    if (is2P) {
      p1NameLabel.textContent = `🟠 ${settings.p1Name}`;
      p2NameLabel.textContent = `🔵 ${settings.p2Name}`;
    }
    syncDualFaceMode();

    lobbyScreen.classList.add('hidden');
    pauseModal.classList.add('hidden');
    resultModal.classList.add('hidden');
    playArena.classList.remove('hidden');
    hideCallout();

    updateHUD();
    loadNextQuestion();
  }

  function pickRandomFunPrompt(loserName) {
    const p = FUN_PROMPTS[Math.floor(Math.random() * FUN_PROMPTS.length)];
    partyPromptText.textContent = loserName ? `👉 ${loserName}: ${p}` : p;
  }

  function finishMatch() {
    state.phase = 'result';
    hideRoundFlash();
    resNewRecord.classList.add('hidden');
    partyCard.classList.add('hidden');

    const acc = state.totalAttempts > 0 ? Math.round((state.correctCount / state.totalAttempts) * 100) : 0;
    const avgSec = state.correctCount > 0 ? (state.reactionSumMs / state.correctCount / 1000).toFixed(2) : '0.00';

    audio.playVictory();

    if (settings.mode === 'vs2p') {
      const p1Won = state.vsScores[0] >= state.vsScores[1];
      const winnerName = p1Won ? settings.p1Name : settings.p2Name;
      const loserName = p1Won ? settings.p2Name : settings.p1Name;
      state.loserName = loserName;

      resEmoji.textContent = '🏆';
      resTitle.textContent = `${winnerName} CHIẾN THẮNG!`;
      resSubtitle.textContent = `Phản xạ đỉnh cao với tỉ số ${state.vsScores[0]} - ${state.vsScores[1]}!`;

      resStat1Label.textContent = 'Tỉ số chung cuộc';
      resStat1Val.textContent = `${state.vsScores[0]} - ${state.vsScores[1]}`;
      resStat2Label.textContent = 'Tổng số câu';
      resStat2Val.textContent = `${state.questionIndex} câu`;
      resStat3Label.textContent = 'Tốc độ TB';
      resStat3Val.textContent = `${avgSec}s`;

      if (settings.partyPrompt) {
        pickRandomFunPrompt(loserName);
        partyCard.classList.remove('hidden');
      }
    } else if (settings.mode === 'solo60') {
      let isNew = false;
      if (state.score > records.best60) {
        records.best60 = state.score;
        saveRecords(records);
        isNew = true;
      }

      resEmoji.textContent = state.score >= 3000 ? '👑' : state.score >= 1500 ? '⚡' : '🧠';
      resTitle.textContent = state.score >= 3000 ? 'Siêu Trí Não!' : 'Hết 60 Giây!';
      resSubtitle.textContent = `Bạn trả lời đúng ${state.correctCount} câu · Combo tối đa ${state.maxCombo}!`;

      resStat1Label.textContent = 'Tổng điểm';
      resStat1Val.textContent = state.score.toLocaleString('vi-VN');
      resStat2Label.textContent = 'Chính xác';
      resStat2Val.textContent = `${acc}%`;
      resStat3Label.textContent = 'Tốc độ TB';
      resStat3Val.textContent = `${avgSec}s`;

      resNewRecord.classList.toggle('hidden', !isNew);
    } else {
      // Solo Endless
      let isNew = false;
      if (state.correctCount > records.bestEndlessCount) {
        records.bestEndlessCount = state.correctCount;
        records.bestEndlessScore = Math.max(records.bestEndlessScore, state.score);
        saveRecords(records);
        isNew = true;
      }

      resEmoji.textContent = state.correctCount >= 25 ? '👑' : state.correctCount >= 12 ? '🔥' : '🧠';
      resTitle.textContent = state.correctCount >= 25 ? 'Não Bộ Thép!' : 'Hết 3 Mạng!';
      resSubtitle.textContent = `Vượt qua ${state.correctCount} câu bẫy não · Combo tối đa ${state.maxCombo}!`;

      resStat1Label.textContent = 'Số câu đúng';
      resStat1Val.textContent = `${state.correctCount} câu`;
      resStat2Label.textContent = 'Tổng điểm';
      resStat2Val.textContent = state.score.toLocaleString('vi-VN');
      resStat3Label.textContent = 'Tốc độ TB';
      resStat3Val.textContent = `${avgSec}s`;

      resNewRecord.classList.toggle('hidden', !isNew);
    }

    resultModal.classList.remove('hidden');
  }

  // ===== Main Tick Loop =====
  let lastNow = performance.now();
  function tick(now) {
    const dt = Math.min((now - lastNow) / 1000, 0.05);
    lastNow = now;

    if (state.calloutTimer > 0) {
      state.calloutTimer -= dt;
      if (state.calloutTimer <= 0) hideCallout();
    }

    if (state.phase === 'transition') {
      state.transitionTimer -= dt;
      if (state.transitionTimer <= 0) {
        if (state.pendingGameOver) {
          finishMatch();
        } else {
          loadNextQuestion();
        }
      }
    } else if (state.phase === 'playing') {
      // 1. Solo 60s global countdown
      if (settings.mode === 'solo60') {
        state.totalTimeLeft -= dt;
        const ceilSec = Math.max(0, Math.ceil(state.totalTimeLeft));
        if (ceilSec !== state.lastTickSec) {
          state.lastTickSec = ceilSec;
          updateHUD();
          if (ceilSec <= 5 && ceilSec > 0) audio.playTick(true);
        }
        if (state.totalTimeLeft <= 0) {
          state.totalTimeLeft = 0;
          updateHUD();
          finishMatch();
        }
      }

      // 2. 2P Freeze countdowns
      if (settings.mode === 'vs2p') {
        let changed = false;
        for (let i = 0; i < 2; i++) {
          if (state.freezeLeft[i] > 0) {
            state.freezeLeft[i] = Math.max(0, state.freezeLeft[i] - dt);
            changed = true;
          }
        }
        if (changed) updateFreezeUI();
      }

      // 3. Per-card 3s fuse bar (synced across both cards)
      if (state.phase === 'playing') {
        state.cardTimeLeft -= dt;
        const ratio = Math.max(0, state.cardTimeLeft / state.cardDuration);
        const speedText = `⏱️ ${Math.max(0, state.cardTimeLeft).toFixed(1)}s`;
        cardViews.forEach((v) => {
          v.fuse.style.transform = `scaleX(${ratio})`;
          v.speed.textContent = speedText;
        });
        if (state.cardTimeLeft <= 0) {
          handleCardTimeout();
        }
      }
    }

    requestAnimationFrame(tick);
  }

  // ===== Event Listeners =====
  modeGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.mode-card');
    if (!btn) return;
    audio.playClick();
    settings.mode = btn.dataset.mode;
    modeGrid.querySelectorAll('.mode-card').forEach((c) => c.classList.toggle('active', c === btn));
    updateLobbyVisibility();
  });

  diffGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.choice-pill');
    if (!btn) return;
    audio.playClick();
    settings.difficulty = btn.dataset.diff;
    diffGroup.querySelectorAll('.choice-pill').forEach((c) => c.classList.toggle('active', c === btn));
  });

  goalGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.choice-pill');
    if (!btn) return;
    audio.playClick();
    settings.vsGoal = Number(btn.dataset.goal);
    goalGroup.querySelectorAll('.choice-pill').forEach((c) => c.classList.toggle('active', c === btn));
  });

  btnStartGame.addEventListener('click', () => {
    audio.playClick();
    startMatch();
  });

  // Multi-touch instant pointerdown on all 3 answer pads
  [soloPad, p1Pad, p2Pad].forEach((pad) => {
    pad.addEventListener('pointerdown', (e) => {
      const btn = e.target.closest('.ans-btn');
      if (!btn) return;
      e.preventDefault();
      const playerIdx = Number(pad.dataset.player);
      const slot = Number(btn.dataset.slot);
      handleAnswer(playerIdx, slot);
    });
  });

  // Keyboard support (split WASD vs Arrows for 2P; both + 1-4 for 1P)
  window.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;

    if (e.code === 'KeyP' || e.code === 'Escape') {
      if (!helpModal.classList.contains('hidden')) {
        closeHelp();
        return;
      }
      if (state.phase === 'playing') openPause();
      else if (state.phase === 'paused') closePause();
      return;
    }

    if (state.phase !== 'playing') return;

    const p1Map = { KeyW: 0, KeyA: 1, KeyS: 2, KeyD: 3 };
    const p2Map = {
      ArrowUp: 0,
      ArrowLeft: 1,
      ArrowDown: 2,
      ArrowRight: 3,
      KeyI: 0,
      KeyJ: 1,
      KeyK: 2,
      KeyL: 3,
    };
    const numMap = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3 };

    if (settings.mode === 'vs2p') {
      if (e.code in p1Map) {
        e.preventDefault();
        handleAnswer(1, p1Map[e.code]);
      } else if (e.code in p2Map) {
        e.preventDefault();
        handleAnswer(2, p2Map[e.code]);
      }
    } else {
      if (e.code in p1Map) {
        e.preventDefault();
        handleAnswer(1, p1Map[e.code]);
      } else if (e.code in p2Map) {
        e.preventDefault();
        handleAnswer(1, p2Map[e.code]);
      } else if (e.code in numMap) {
        e.preventDefault();
        handleAnswer(1, numMap[e.code]);
      }
    }
  });

  // Top bar & modal actions
  btnFlipP2.addEventListener('click', () => {
    audio.playClick();
    settings.p2Flipped = !settings.p2Flipped;
    syncDualFaceMode();
    // Re-scale size_row items cleanly if currently viewing a size question
    if (state.question && state.question.stimulusKind === 'size_row') {
      const sizeScale = settings.p2Flipped ? 0.68 : 1;
      cardViews.forEach((v) => {
        v.sizeRow.innerHTML = state.question.sizeItems
          .map(
            (item) =>
              `<span class="size-num-chip" style="font-size:${(item.fontSizeRem * sizeScale).toFixed(2)}rem;color:${item.color};">${item.value}</span>`
          )
          .join('');
      });
    }
  });

  btnSound.addEventListener('click', () => {
    audio.toggle();
    syncSoundUI();
  });

  function openPause() {
    if (state.phase !== 'playing') return;
    audio.playClick();
    state.phase = 'paused';
    pauseModal.classList.remove('hidden');
  }

  function closePause() {
    if (state.phase !== 'paused') return;
    audio.playClick();
    state.phase = 'playing';
    state.cardStartTime = performance.now();
    pauseModal.classList.add('hidden');
  }

  btnPause.addEventListener('click', () => {
    if (state.phase === 'playing') openPause();
    else if (state.phase === 'paused') closePause();
  });
  btnResume.addEventListener('click', closePause);
  btnRestartFromPause.addEventListener('click', () => {
    audio.playClick();
    startMatch();
  });
  btnLobbyFromPause.addEventListener('click', () => {
    audio.playClick();
    openLobby();
  });
  btnMenu.addEventListener('click', () => {
    audio.playClick();
    openLobby();
  });

  function closeHelp() {
    audio.playClick();
    helpModal.classList.add('hidden');
    if (state.prevPhaseBeforeHelp === 'playing') {
      state.phase = 'playing';
      state.cardStartTime = performance.now();
    }
  }

  btnHelp.addEventListener('click', () => {
    audio.playClick();
    state.prevPhaseBeforeHelp = state.phase;
    if (state.phase === 'playing') state.phase = 'paused';
    helpModal.classList.remove('hidden');
  });
  btnCloseHelp.addEventListener('click', closeHelp);

  btnShuffleParty.addEventListener('click', () => {
    audio.playClick();
    pickRandomFunPrompt(state.loserName);
  });

  btnPlayAgain.addEventListener('click', () => {
    audio.playClick();
    startMatch();
  });
  btnBackToLobby.addEventListener('click', () => {
    audio.playClick();
    openLobby();
  });

  // ===== Boot =====
  syncSoundUI();
  updateLobbyVisibility();
  openLobby();
  requestAnimationFrame(tick);
})();
