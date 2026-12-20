// Procedural Web Audio API Sound Effects (Zero external audio files needed)

window.SoundFX = (function () {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function isMuted() {
    return muted;
  }

  function toggleMute() {
    muted = !muted;
    return muted;
  }

  function playTone(freqStart, freqEnd, duration, type = 'sine', volume = 0.16, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playSwing(hammerId) {
    // Soft whoosh / hammer signature sound on click
    if (hammerId === 'bubble') {
      playTone(340, 620, 0.09, 'sine', 0.08);
    } else if (hammerId === 'thunder') {
      playTone(520, 180, 0.08, 'sawtooth', 0.07);
    } else if (hammerId === 'frost') {
      playTone(980, 1340, 0.08, 'sine', 0.06);
    } else if (hammerId === 'phoenix' || hammerId === 'magma') {
      playTone(170, 420, 0.11, 'sawtooth', 0.08);
    } else if (hammerId === 'cosmic' || hammerId === 'diamond') {
      playTone(220, 140, 0.12, 'triangle', 0.09);
    } else {
      playTone(260, 130, 0.08, 'triangle', 0.07);
    }
  }

  function playHitMole(hammerId) {
    // Satisfying cartoon bonk + coin ding + hammer accent
    playTone(240, 520, 0.11, 'triangle', 0.18);
    playTone(880, 1180, 0.14, 'sine', 0.13, 0.05);

    if (hammerId === 'sakura') {
      // Gentle pentatonic spring wind-chime
      [587.3, 784, 1046.5].forEach((f, i) => {
        playTone(f, f * 1.02, 0.18, 'sine', 0.08, 0.02 + i * 0.04);
      });
    } else if (hammerId === 'heart') {
      playTone(660, 990, 0.16, 'sine', 0.1, 0.04);
      playTone(1320, 1560, 0.14, 'sine', 0.08, 0.09);
    } else if (hammerId === 'frost') {
      // Crisp icy crystal tinkle
      [1318, 1760, 2093].forEach((f, i) => {
        playTone(f, f * 0.98, 0.16, 'sine', 0.065, 0.02 + i * 0.035);
      });
    } else if (hammerId === 'bubble') {
      playTone(460, 920, 0.09, 'sine', 0.11, 0.03);
      playTone(700, 1280, 0.08, 'sine', 0.09, 0.09);
    } else if (hammerId === 'thunder') {
      // Electric snap + thunderous punch
      playTone(160, 75, 0.2, 'sawtooth', 0.13);
      playTone(1240, 420, 0.08, 'square', 0.075, 0.02);
      playTone(1580, 620, 0.09, 'sawtooth', 0.06, 0.07);
    } else if (hammerId === 'rainbow') {
      [523, 659, 784, 1046].forEach((f, i) => {
        playTone(f, f * 1.04, 0.14, 'sine', 0.075, i * 0.035);
      });
    } else if (hammerId === 'phoenix') {
      // Blazing flame whoosh + warm heroic brass chord
      playTone(190, 480, 0.18, 'sawtooth', 0.09);
      [440, 554.4, 659.3, 880].forEach((f, i) => {
        playTone(f, f * 1.03, 0.2, 'triangle', 0.075, 0.03 + i * 0.035);
      });
    } else if (hammerId === 'magma') {
      // Deep seismic magma boom + blazing dragon roar shimmer
      playTone(130, 56, 0.24, 'sawtooth', 0.14);
      [330, 440, 587.3, 880].forEach((f, i) => {
        playTone(f, f * 1.05, 0.2, 'triangle', 0.08, 0.02 + i * 0.035);
      });
    } else if (hammerId === 'cosmic') {
      playTone(180, 540, 0.24, 'sine', 0.11, 0.01);
      [784, 1175, 1568].forEach((f, i) => {
        playTone(f, f * 1.12, 0.22, 'triangle', 0.06, 0.04 + i * 0.045);
      });
    } else if (hammerId === 'diamond') {
      // Shimmering royal diamond sparkle cascade
      [1046.5, 1318.5, 1568, 2093, 2637].forEach((f, i) => {
        playTone(f, f * 1.02, 0.22, 'sine', 0.07, i * 0.032);
      });
    }
  }

  function playHitSpecial(hammerId) {
    // Sparkly royal arpeggio (+3 gold!)
    playHitMole(hammerId);
    const notes = [659.25, 880, 1174.66, 1567.98];
    notes.forEach((n, idx) => {
      playTone(n, n * 1.03, 0.18, 'triangle', 0.12, idx * 0.055);
    });
  }

  function playHitWrong(animalType) {
    if (animalType === 'bear') {
      // Deep fierce bear growl (-2 gold!)
      playTone(150, 72, 0.34, 'sawtooth', 0.16);
      playTone(110, 58, 0.36, 'square', 0.08, 0.05);
    } else if (animalType === 'sparrow') {
      // Startled yellow sparrow chirp + comical wet "phịch!" splat
      playTone(1480, 920, 0.09, 'sine', 0.11);
      playTone(260, 75, 0.16, 'sawtooth', 0.13, 0.08);
      playTone(180, 55, 0.14, 'triangle', 0.12, 0.11);
    } else if (animalType === 'hedgehog') {
      // Sharp prickly sting + dizzy stun wobble
      playTone(980, 420, 0.1, 'sawtooth', 0.11);
      playTone(540, 260, 0.18, 'triangle', 0.11, 0.09);
      playTone(420, 200, 0.22, 'sine', 0.09, 0.2);
    } else if (animalType === 'bee') {
      // Angry bee buzz + sting (-2s!)
      playTone(340, 290, 0.16, 'sawtooth', 0.11);
      playTone(380, 240, 0.18, 'sawtooth', 0.1, 0.09);
      playTone(820, 310, 0.14, 'square', 0.08, 0.18);
    } else {
      // Rabbit oops
      playTone(320, 160, 0.22, 'sawtooth', 0.09);
      playTone(210, 120, 0.18, 'triangle', 0.1, 0.1);
    }
  }

  function playStunBlocked() {
    playTone(180, 110, 0.08, 'triangle', 0.08);
  }

  function playPopUp() {
    playTone(260, 420, 0.07, 'sine', 0.04);
  }

  function playBuySuccess() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      playTone(f, f, 0.18, 'triangle', 0.14, i * 0.07);
    });
  }

  function playTick() {
    playTone(880, 660, 0.06, 'sine', 0.07);
  }

  function playRoundEnd() {
    const melody = [523.25, 659.25, 783.99, 659.25, 1046.5];
    const times = [0, 0.1, 0.2, 0.32, 0.44];
    melody.forEach((f, i) => {
      playTone(f, f * 1.01, i === 4 ? 0.38 : 0.14, 'triangle', 0.14, times[i]);
    });
  }

  function playClick() {
    playTone(540, 680, 0.05, 'sine', 0.07);
  }

  function playBossAppear() {
    // Dramatic royal trumpet fanfare
    const notes = [261.6, 329.6, 392, 523.25];
    notes.forEach((f, i) => {
      playTone(f, f * 1.01, 0.22, 'sawtooth', 0.1, i * 0.085);
      playTone(f * 0.5, f * 0.5, 0.24, 'triangle', 0.09, i * 0.085);
    });
  }

  function playBossHit(hammerId, hpRatio) {
    // Chunky escalating pitch as boss HP gets lower
    playHitMole(hammerId);
    const base = 220 + (1 - hpRatio) * 320;
    playTone(base, base * 1.45, 0.14, 'square', 0.09);
  }

  function playBossDefeat() {
    // Grand jackpot victory fanfare!
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    notes.forEach((f, i) => {
      playTone(f, f * 1.03, i === 5 ? 0.45 : 0.16, 'triangle', 0.15, i * 0.065);
    });
    playTone(130.8, 261.6, 0.35, 'sawtooth', 0.1, 0);
  }

  function playShuffle() {
    // Playful whoosh sweep when bushes shuffle in Chaos mode
    playTone(220, 680, 0.2, 'sine', 0.11);
    playTone(620, 260, 0.22, 'triangle', 0.09, 0.12);
  }

  function playFeverStart() {
    // Energetic fever siren chime
    [440, 554.4, 659.3, 880, 1108.7].forEach((f, i) => {
      playTone(f, f * 1.04, 0.16, 'triangle', 0.12, i * 0.055);
    });
  }

  function playHeartLost() {
    playTone(280, 110, 0.28, 'sawtooth', 0.14);
    playTone(190, 82, 0.32, 'triangle', 0.12, 0.08);
  }

  function playEventWarn() {
    playTone(620, 780, 0.11, 'triangle', 0.11, 0);
    playTone(620, 920, 0.14, 'triangle', 0.12, 0.14);
  }

  function playPuzzleSuccess() {
    [587.3, 784, 1046.5, 1318.5].forEach((f, i) => {
      playTone(f, f * 1.02, 0.18, 'triangle', 0.14, i * 0.055);
    });
  }

  function playPuzzleFail() {
    playTone(260, 140, 0.22, 'sawtooth', 0.12, 0);
    playTone(180, 95, 0.28, 'square', 0.09, 0.1);
  }

  function playIceCrack() {
    playTone(1600, 920, 0.09, 'sine', 0.11, 0);
    playTone(2150, 1280, 0.11, 'triangle', 0.09, 0.04);
  }

  function playEscapeWarn() {
    playTone(420, 220, 0.13, 'sine', 0.08, 0);
  }

  function playHealHeart() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      playTone(f, f * 1.03, 0.2, 'sine', 0.13, i * 0.06);
    });
  }

  function playHitBear() {
    playHitWrong('bear');
  }

  function playHitHedgehog() {
    playHitWrong('hedgehog');
  }

  function playShieldBlock() {
    // Crisp crystalline barrier deflection chime
    playTone(587.3, 880, 0.12, 'triangle', 0.14, 0);
    playTone(1174.6, 1568, 0.2, 'sine', 0.12, 0.05);
    playTone(392, 523.25, 0.16, 'sine', 0.1, 0.02);
  }

  function playBombBlast() {
    // Dramatic thunder bomb blast + sparkling electric cascade
    playTone(140, 42, 0.42, 'sawtooth', 0.2, 0);
    playTone(95, 34, 0.48, 'triangle', 0.18, 0.02);
    playTone(1320, 320, 0.16, 'square', 0.1, 0.03);
    [523.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      playTone(f, f * 1.08, 0.18, 'triangle', 0.11, 0.09 + i * 0.045);
    });
  }

  function playStageClear() {
    // Upbeat stage-clear triumph chord for Boss Rush transitions
    const notes = [440, 554.4, 659.25, 880, 1108.7];
    notes.forEach((f, i) => {
      playTone(f, f * 1.02, i === 4 ? 0.32 : 0.14, 'triangle', 0.14, i * 0.06);
    });
  }

  function playParryClang() {
    // Crisp metallic golden parry clang + triumphant ascending spark
    playTone(1046.5, 2093, 0.08, 'square', 0.14, 0);
    playTone(784, 1568, 0.18, 'triangle', 0.16, 0.02);
    playTone(1568, 2349, 0.22, 'sine', 0.14, 0.06);
    playTone(220, 440, 0.12, 'sawtooth', 0.1, 0);
  }

  function playOverdriveActivate() {
    // Chrono bullet-time bass drop + electric shimmer sweep
    playTone(260, 62, 0.38, 'sawtooth', 0.18, 0);
    playTone(130, 55, 0.42, 'triangle', 0.16, 0.02);
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      playTone(f, f * 1.12, 0.2, 'sine', 0.1, 0.07 + i * 0.035);
    });
  }

  function playBombDefuse() {
    // Mechanical clip + bright upward chime
    playTone(880, 1318.5, 0.08, 'triangle', 0.12, 0);
    playTone(1174.6, 1760, 0.16, 'sine', 0.12, 0.06);
  }

  function playSealStep(stepIdx = 0) {
    // Ascending crystalline chime for Weak-Point Seal Sequence 1 -> 2 -> 3 -> 4
    const scale = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    const base = scale[Math.min(scale.length - 1, Math.max(0, stepIdx))];
    playTone(base, base * 1.04, 0.14, 'triangle', 0.14, 0);
    playTone(base * 2, base * 2.02, 0.16, 'sine', 0.08, 0.02);
  }

  function playLavaBurn() {
    // Sizzling volcanic burn warning
    playTone(190, 75, 0.26, 'sawtooth', 0.16, 0);
    playTone(420, 150, 0.18, 'square', 0.09, 0.03);
  }

  return {
    isMuted,
    toggleMute,
    playSwing,
    playHitMole,
    playHitSpecial,
    playHitWrong,
    playHitBear,
    playHitHedgehog,
    playStunBlocked,
    playPopUp,
    playBuySuccess,
    playTick,
    playRoundEnd,
    playClick,
    playBossAppear,
    playBossHit,
    playBossDefeat,
    playShuffle,
    playFeverStart,
    playHeartLost,
    playEventWarn,
    playPuzzleSuccess,
    playPuzzleFail,
    playIceCrack,
    playEscapeWarn,
    playHealHeart,
    playShieldBlock,
    playBombBlast,
    playStageClear,
    playParryClang,
    playOverdriveActivate,
    playBombDefuse,
    playSealStep,
    playLavaBurn,
  };
})();
