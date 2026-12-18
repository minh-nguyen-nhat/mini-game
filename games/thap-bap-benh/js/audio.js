// Web Audio API Sound Synthesizer for Tháp Bập Bênh (Wobbly Stack)
// Zero external audio assets required — crisp, playful cartoon-arcade SFX.

(function () {
  class WobblyAudio {
    constructor() {
      this.ctx = null;
      this.enabled = true;
      this.lastCreakTime = 0;
      try {
        const saved = localStorage.getItem('thap_bap_benh_sound');
        if (saved === 'off') this.enabled = false;
      } catch (_) {}
    }

    ensureContext() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    toggle() {
      this.enabled = !this.enabled;
      try {
        localStorage.setItem('thap_bap_benh_sound', this.enabled ? 'on' : 'off');
      } catch (_) {}
      if (this.enabled) this.playClick();
      return this.enabled;
    }

    playClick() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.06);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    }

    playDrop() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.16);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    }

    playLand(mass = 1.0, specialType = null) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      // Base thud scaled by mass (heavier = deeper, louder)
      const baseFreq = Math.max(70, 210 - mass * 48);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = mass >= 2.0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(baseFreq * 1.4, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.55, now + 0.14);

      const vol = Math.min(0.28, 0.12 + mass * 0.06);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);

      // Cute signature sounds for special items
      if (specialType === 'cat') {
        const meow = ctx.createOscillator();
        const mGain = ctx.createGain();
        meow.type = 'sine';
        meow.frequency.setValueAtTime(620, now + 0.02);
        meow.frequency.exponentialRampToValueAtTime(880, now + 0.09);
        meow.frequency.exponentialRampToValueAtTime(520, now + 0.22);
        mGain.gain.setValueAtTime(0.09, now + 0.02);
        mGain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
        meow.connect(mGain);
        mGain.connect(ctx.destination);
        meow.start(now + 0.02);
        meow.stop(now + 0.24);
      } else if (specialType === 'cloud' || specialType === 'bear') {
        const boing = ctx.createOscillator();
        const bGain = ctx.createGain();
        boing.type = 'sine';
        boing.frequency.setValueAtTime(280, now + 0.01);
        boing.frequency.exponentialRampToValueAtTime(480, now + 0.11);
        bGain.gain.setValueAtTime(0.09, now + 0.01);
        bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        boing.connect(bGain);
        bGain.connect(ctx.destination);
        boing.start(now + 0.01);
        boing.stop(now + 0.14);
      } else if (specialType === 'anvil') {
        // Metallic clang
        const clang = ctx.createOscillator();
        const cGain = ctx.createGain();
        clang.type = 'square';
        clang.frequency.setValueAtTime(340, now);
        clang.frequency.exponentialRampToValueAtTime(160, now + 0.22);
        cGain.gain.setValueAtTime(0.11, now);
        cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        clang.connect(cGain);
        cGain.connect(ctx.destination);
        clang.start(now);
        clang.stop(now + 0.25);
      }
    }

    playPerfect(combo = 1) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const pitchBoost = Math.min(combo - 1, 6) * 45;
      const notes = [523.25 + pitchBoost, 659.25 + pitchBoost, 783.99 + pitchBoost];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const t = now + i * 0.055;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.12, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.24);
      });
    }

    playGolden() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [587.33, 739.99, 880, 1174.66];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const t = now + i * 0.06;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.14, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      });
    }

    playCreak() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      if (now - this.lastCreakTime < 0.75) return;
      this.lastCreakTime = now;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.linearRampToValueAtTime(110, now + 0.12);
      osc.frequency.linearRampToValueAtTime(160, now + 0.2);

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(420, now);

      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.23);
    }

    playMiss() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(310, now);
      osc.frequency.exponentialRampToValueAtTime(115, now + 0.32);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    }

    playCrash() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      // Cartoon tumble cascade + bass rumble
      const freqs = [360, 290, 220, 155, 95];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
        const t = now + idx * 0.065;
        osc.frequency.setValueAtTime(f, t);
        osc.frequency.exponentialRampToValueAtTime(f * 0.45, t + 0.22);
        gain.gain.setValueAtTime(0.16, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.25);
      });

      // Noise burst
      const bufferSize = Math.floor(ctx.sampleRate * 0.35);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(650, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.2, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);
    }

    playVictory() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const melody = [
        { f: 523.25, t: 0, d: 0.12 },
        { f: 659.25, t: 0.12, d: 0.12 },
        { f: 783.99, t: 0.24, d: 0.14 },
        { f: 1046.5, t: 0.38, d: 0.36 },
      ];
      melody.forEach((n) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(n.f, now + n.t);
        gain.gain.setValueAtTime(0.16, now + n.t);
        gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + n.t);
        osc.stop(now + n.t + n.d + 0.02);
      });
    }

    playTick(urgent = false) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(urgent ? 880 : 620, now);
      gain.gain.setValueAtTime(urgent ? 0.1 : 0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  }

  window.WobblyAudio = new WobblyAudio();
})();
