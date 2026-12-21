// 60FPS Grand Visual Effects Engine: 10 Supercharged Hammer Effects (+50% spectacle) & 4-Season Ambience

window.FXEngine = (function () {
  let canvas = null;
  let ctx = null;
  let particles = [];
  let shockwaves = [];
  let floatTexts = [];
  let ambientItems = [];
  let currentSeason = 'summer';
  let currentBubbleStyle = 'aqua';
  let currentFrostStyle = 'glacier';
  let currentDiamondStyle = 'sapphire';
  let currentRainbowStyle = 'prism';
  let currentCosmicStyle = 'indigo';
  let currentPhoenixStyle = 'crimson';
  let currentThunderStyle = 'storm';
  let currentMagmaStyle = 'molten';

  function setBubbleStyle(styleId) {
    currentBubbleStyle = styleId === 'coral' ? 'coral' : 'aqua';
  }

  function setFrostStyle(styleId) {
    currentFrostStyle = ['glacier', 'amethyst', 'sakura_ice'].includes(styleId) ? styleId : 'glacier';
  }

  function setDiamondStyle(styleId) {
    currentDiamondStyle = ['sapphire', 'ruby', 'obsidian'].includes(styleId) ? styleId : 'sapphire';
  }

  function setRainbowStyle(styleId) {
    currentRainbowStyle = styleId === 'aurora' ? 'aurora' : styleId === 'sunset' ? 'sunset' : 'prism';
  }

  function setCosmicStyle(styleId) {
    currentCosmicStyle = ['indigo', 'obsidian', 'solar'].includes(styleId) ? styleId : 'indigo';
  }

  function setPhoenixStyle(styleId) {
    currentPhoenixStyle = ['crimson', 'azure', 'jade'].includes(styleId) ? styleId : 'crimson';
  }

  function setThunderStyle(styleId) {
    currentThunderStyle = ['storm', 'violet', 'crimson'].includes(styleId) ? styleId : 'storm';
  }

  function setMagmaStyle(styleId) {
    currentMagmaStyle = ['molten', 'abyss', 'amethyst'].includes(styleId) ? styleId : 'molten';
  }
  let logicalW = 1200;
  let logicalH = 800;
  let isMobileMode = false;
  let rafId = null;
  let lastTime = 0;
  let lastRenderTime = 0;
  let visibilityBound = false;

  function detectMobilePerf() {
    const coarse =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;
    return coarse || window.innerWidth <= 680;
  }

  function trimBudgets() {
    const maxP = isMobileMode ? 96 : 240;
    const maxS = isMobileMode ? 10 : 18;
    if (particles.length > maxP) {
      particles.splice(0, particles.length - maxP);
    }
    if (shockwaves.length > maxS) {
      shockwaves.splice(0, shockwaves.length - maxS);
    }
  }

  function startLoop() {
    if (rafId || document.hidden) return;
    lastTime = performance.now();
    lastRenderTime = lastTime;
    rafId = requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (!rafId) return;
    cancelAnimationFrame(rafId);
    rafId = null;
  }

  function init(canvasEl) {
    canvas = canvasEl;
    // Never use `desynchronized: true` on transparent overlay canvases: Android/Samsung Internet
    // promotes desynchronized canvases to hardware overlays that render alpha=0 as solid black.
    ctx = canvas.getContext('2d', { alpha: true });
    isMobileMode = detectMobilePerf();
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);
    if (!visibilityBound) {
      visibilityBound = true;
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          stopLoop();
        } else {
          startLoop();
        }
      });
    }
    seedAmbient();
    startLoop();
  }

  function resize() {
    if (!canvas || !ctx) return;
    const prevMobile = isMobileMode;
    isMobileMode = detectMobilePerf();
    // Cap DPR to 1.25 on mobile (cuts GPU pixel fill by ~61% vs 2x with negligible visual loss)
    const maxDpr = isMobileMode ? 1.25 : 1.75;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const rect = canvas.getBoundingClientRect();
    logicalW = Math.max(1, Math.round(rect.width || window.innerWidth));
    logicalH = Math.max(1, Math.round(rect.height || window.innerHeight));
    canvas.width = Math.floor(logicalW * dpr);
    canvas.height = Math.floor(logicalH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (prevMobile !== isMobileMode && ambientItems.length > 0) {
      seedAmbient();
    }
  }

  function setSeason(seasonId) {
    const valid = ['summer', 'spring', 'autumn', 'winter', 'mucangchai', 'sahara', 'ocean', 'moon', 'volcano'];
    const next = valid.includes(seasonId) ? seasonId : 'summer';
    if (next === currentSeason && ambientItems.length > 0) return;
    currentSeason = next;
    seedAmbient();
  }

  function seedAmbient() {
    const w = logicalW || window.innerWidth || 1200;
    const h = logicalH || window.innerHeight || 760;
    const mob = isMobileMode;
    ambientItems = [];

    if (currentSeason === 'spring') {
      const cols = ['#fbcfe8', '#f9a8d4', '#f472b6', '#ffffff'];
      const n = mob ? 10 : 24;
      for (let i = 0; i < n; i++) {
        ambientItems.push({
          kind: 'ambient_petal',
          x: Math.random() * w,
          y: Math.random() * h,
          size: 5 + Math.random() * 5,
          phase: Math.random() * Math.PI * 2,
          vx: 14 + Math.random() * 20,
          vy: 24 + Math.random() * 26,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 2.2,
          color: cols[i % cols.length],
        });
      }
    } else if (currentSeason === 'autumn') {
      const cols = ['#ea580c', '#dc2626', '#f59e0b', '#d97706', '#facc15'];
      const n = mob ? 10 : 24;
      for (let i = 0; i < n; i++) {
        ambientItems.push({
          kind: 'ambient_leaf',
          x: Math.random() * w,
          y: Math.random() * h,
          size: 7 + Math.random() * 6,
          phase: Math.random() * Math.PI * 2,
          vx: 16 + Math.random() * 22,
          vy: 28 + Math.random() * 30,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 2.6,
          color: cols[i % cols.length],
        });
      }
    } else if (currentSeason === 'winter') {
      const cols = ['#ffffff', '#e0f2fe', '#bae6fd'];
      const n = mob ? 14 : 32;
      for (let i = 0; i < n; i++) {
        ambientItems.push({
          kind: 'ambient_snow',
          x: Math.random() * w,
          y: Math.random() * h,
          size: 4 + Math.random() * 5.5,
          phase: Math.random() * Math.PI * 2,
          vx: (Math.random() - 0.5) * 14,
          vy: 26 + Math.random() * 34,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 1.4,
          color: cols[i % cols.length],
        });
      }
    } else if (currentSeason === 'mucangchai') {
      // Grand Mù Cang Chải: golden sunbeams, soaring golden rice grains & mountain butterflies
      const n = mob ? 16 : 42;
      const bCut = mob ? 3 : 7;
      const gCut = mob ? 9 : 19;
      for (let i = 0; i < n; i++) {
        const kind = i < bCut ? 'butterfly' : i < gCut ? 'ambient_rice_grain' : 'ambient_rice_glint';
        ambientItems.push({
          kind,
          x: Math.random() * w,
          y: Math.random() * h,
          size: kind === 'butterfly' ? 3.5 : kind === 'ambient_rice_grain' ? 5 + Math.random() * 4.5 : 3.5 + Math.random() * 5.5,
          phase: Math.random() * Math.PI * 2,
          speed: 18 + Math.random() * 24,
          vx: 16 + Math.random() * 26,
          vy: kind === 'ambient_rice_grain' ? 14 + Math.random() * 20 : -10 + Math.random() * 20,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 2.6,
          color: ['#fef08a', '#facc15', '#ffffff', '#fde047', '#fbbf24'][i % 5],
        });
      }
    } else if (currentSeason === 'sahara') {
      // Grand Sahara: sweeping golden sandstorm streaks & swirling sand dust
      const cols = ['#fef3c7', '#fde68a', '#fbbf24', '#f59e0b', '#fed7aa'];
      const n = mob ? 20 : 60;
      const rCut = mob ? 3 : 8;
      for (let i = 0; i < n; i++) {
        const isRibbon = i < rCut;
        ambientItems.push({
          kind: isRibbon ? 'ambient_sand_ribbon' : 'ambient_sand',
          x: Math.random() * w,
          y: Math.random() * h,
          size: isRibbon ? 48 + Math.random() * 54 : 2.8 + Math.random() * 4.5,
          phase: Math.random() * Math.PI * 2,
          vx: isRibbon ? 150 + Math.random() * 90 : 120 + Math.random() * 145,
          vy: isRibbon ? 18 + Math.random() * 16 : 16 + Math.random() * 28,
          rot: 0,
          vrot: 0,
          color: cols[i % cols.length],
        });
      }
    } else if (currentSeason === 'ocean') {
      // Grand Deep Ocean: rising iridescent bubble columns, swimming colorful reef fish & glowing plankton
      const fishCols = ['#fb923c', '#facc15', '#38bdf8', '#f472b6', '#4ade80'];
      const n = mob ? 20 : 52;
      const fCut = mob ? 3 : 7;
      const bCut = mob ? 14 : 36;
      for (let i = 0; i < n; i++) {
        const kind = i < fCut ? 'ambient_fish' : i < bCut ? 'ambient_ocean_bubble' : 'ambient_rice_glint';
        const dir = i % 2 === 0 ? 1 : -1;
        ambientItems.push({
          kind,
          x: Math.random() * w,
          y: kind === 'ambient_fish' ? h * (0.14 + Math.random() * 0.7) : Math.random() * h,
          size: kind === 'ambient_fish' ? 10 + Math.random() * 8 : kind === 'ambient_ocean_bubble' ? 5 + Math.random() * 13 : 3 + Math.random() * 4,
          phase: Math.random() * Math.PI * 2,
          dir,
          vx: kind === 'ambient_fish' ? dir * (38 + Math.random() * 34) : (Math.random() - 0.5) * 14,
          vy: kind === 'ambient_fish' ? 0 : -(34 + Math.random() * 54),
          rot: 0,
          vrot: 0,
          color: kind === 'ambient_fish' ? fishCols[i % fishCols.length] : ['#e0f2fe', '#7dd3fc', '#5eead4', '#ffffff'][i % 4],
        });
      }
    } else if (currentSeason === 'moon') {
      // Grand Lunar Cosmos: twinkling starfield, blazing shooting stars & low-gravity moon dust
      const n = mob ? 24 : 76;
      const shootCut = mob ? 3 : 8;
      const starCut = mob ? 18 : 62;
      for (let i = 0; i < n; i++) {
        const kind = i < shootCut ? 'ambient_shooting_star' : i < starCut ? 'ambient_moon_star' : 'ambient_moon_dust';
        ambientItems.push({
          kind,
          x: Math.random() * w,
          y: kind === 'ambient_shooting_star'
            ? Math.random() * (h * 0.42)
            : kind === 'ambient_moon_star'
            ? Math.random() * (h * 0.68)
            : h * (0.55 + Math.random() * 0.45),
          size: kind === 'ambient_shooting_star' ? 3.2 + Math.random() * 2.2 : kind === 'ambient_moon_star' ? 2.2 + Math.random() * 5.2 : 2 + Math.random() * 3,
          phase: Math.random() * Math.PI * 2,
          vx: kind === 'ambient_shooting_star' ? 300 + Math.random() * 200 : (Math.random() - 0.5) * 12,
          vy: kind === 'ambient_shooting_star' ? 115 + Math.random() * 85 : kind === 'ambient_moon_dust' ? -(12 + Math.random() * 18) : 0,
          rot: 0,
          vrot: 0,
          color: ['#ffffff', '#fef08a', '#7dd3fc', '#e879f9', '#c4b5fd'][i % 5],
        });
      }
    } else if (currentSeason === 'volcano') {
      // Rising glowing volcanic embers & warm ash sparks
      const n = mob ? 14 : 36;
      const cols = ['#fef08a', '#fb923c', '#f97316', '#ef4444', '#fde047'];
      for (let i = 0; i < n; i++) {
        ambientItems.push({
          kind: 'ambient_ember',
          x: Math.random() * w,
          y: Math.random() * h,
          size: 2.2 + Math.random() * 3.8,
          phase: Math.random() * Math.PI * 2,
          vx: (Math.random() - 0.5) * 28,
          vy: -(24 + Math.random() * 48),
          color: cols[i % cols.length],
        });
      }
    } else {
      // Summer: fluttering butterflies & golden sunlit pollen
      const n = mob ? 8 : 16;
      const bCut = mob ? 3 : 5;
      for (let i = 0; i < n; i++) {
        ambientItems.push({
          kind: i < bCut ? 'butterfly' : 'pollen',
          x: Math.random() * w,
          y: Math.random() * h,
          size: 2.2 + Math.random() * 2.5,
          phase: Math.random() * Math.PI * 2,
          speed: 14 + Math.random() * 18,
          color: ['#fef08a', '#fbcfe8', '#bae6fd', '#fde68a'][i % 4],
        });
      }
    }
  }

  function spawnFloatingText(x, y, text, subText, color, compact = false) {
    const str = String(text || '');
    const subStr = subText ? String(subText) : '';
    const fontSize = compact ? (isMobileMode ? 17 : 20) : (isMobileMode ? 24 : 28);
    const coinR = compact ? 8 : 11.5;
    const coinW = coinR * 2 + 4;
    const subCoinR = 6.5;
    const subCoinW = subCoinR * 2 + 3;
    let coinParts = null;
    let coinWidths = null;
    let totalW = 0;
    let subCoinParts = null;
    let subCoinWidths = null;
    let subTotalW = 0;
    if (ctx) {
      ctx.save();
      ctx.font = `800 ${fontSize}px "Baloo 2", "Nunito", system-ui, sans-serif`;
      if (str.includes('🪙')) {
        coinParts = str.split('🪙');
        coinWidths = coinParts.map((part) => ctx.measureText(part).width);
        totalW = coinWidths.reduce((sum, w) => sum + w, 0) + (coinParts.length - 1) * coinW;
      } else {
        totalW = ctx.measureText(str).width;
      }
      if (subStr) {
        ctx.font = '800 14px "Nunito", system-ui, sans-serif';
        if (subStr.includes('🪙')) {
          subCoinParts = subStr.split('🪙');
          subCoinWidths = subCoinParts.map((part) => ctx.measureText(part).width);
          subTotalW = subCoinWidths.reduce((sum, w) => sum + w, 0) + (subCoinParts.length - 1) * subCoinW;
        } else {
          subTotalW = ctx.measureText(subStr).width;
        }
      }
      ctx.restore();
    }
    const halfW = Math.max(totalW, subTotalW) * 0.5 + 14;
    const clampedX = Math.max(halfW, Math.min(Math.max(halfW, logicalW - halfW), x));
    const maxLife = compact ? 0.85 : 1.05;
    floatTexts.push({
      x: clampedX,
      y,
      vy: compact ? -72 : -84,
      text: str,
      compact,
      fontSize,
      coinR,
      coinW,
      coinParts,
      coinWidths,
      coinTotalW: totalW,
      subText: subStr || null,
      subCoinR,
      subCoinW,
      subCoinParts,
      subCoinWidths,
      subCoinTotalW: subTotalW,
      color,
      life: maxLife,
      maxLife,
      scale: compact ? 0.65 : 0.45,
    });
    if (floatTexts.length > 14) {
      floatTexts.splice(0, floatTexts.length - 14);
    }
  }

  function spawnImpactFlash(x, y, maxRadius, colorInner, colorOuter, duration = 0.28) {
    shockwaves.push({
      x,
      y,
      radius: 10,
      maxRadius,
      colorInner,
      colorOuter,
      life: duration,
      maxLife: duration,
      kind: 'impact_flash',
    });
  }

  function spawnHammerEffect(hammerId, x, y, intensity = 1, variant = null, skillKey = null) {
    // Balanced vivid radius (+30% wider than compact mode, still cleanly focused around target)
    const scale = Math.min(1.5, intensity * 0.94);
    const startParticleIdx = particles.length;
    switch (hammerId) {
      case 'sakura':
        spawnSakuraEffect(x, y, scale);
        break;
      case 'heart':
        spawnHeartEffect(x, y, scale);
        break;
      case 'bubble':
        spawnBubbleEffect(x, y, scale, variant);
        break;
      case 'frost':
        spawnFrostEffect(x, y, scale, variant);
        break;
      case 'diamond':
        spawnDiamondEffect(x, y, scale, variant);
        break;
      case 'thunder':
        spawnThunderEffect(x, y, scale, variant, skillKey);
        break;
      case 'rainbow':
        spawnRainbowEffect(x, y, scale, variant, skillKey);
        break;
      case 'phoenix':
        spawnPhoenixEffect(x, y, scale, variant, skillKey);
        break;
      case 'cosmic':
        spawnCosmicEffect(x, y, scale, variant, skillKey);
        break;
      case 'magma':
        spawnMagmaEffect(x, y, scale, variant, skillKey);
        break;
      case 'wood':
      default:
        spawnWoodEffect(x, y, scale);
        break;
    }
    // All 8 hammers now directly transform their own hero renderers per skin (zero stacked clutter!).
    for (let i = startParticleIdx; i < particles.length; i++) {
      particles[i].vx *= 1.28;
      particles[i].vy *= 1.24;
    }
    // On mobile, thin out dense particle bursts by ~35% while keeping all hero shockwaves intact
    if (isMobileMode && particles.length - startParticleIdx > 24) {
      let writeIdx = startParticleIdx;
      for (let i = startParticleIdx; i < particles.length; i++) {
        if ((i - startParticleIdx) % 3 !== 2) {
          particles[writeIdx++] = particles[i];
        }
      }
      particles.length = writeIdx;
    }
    trimBudgets();
  }

  // Paid Skin Signature VFX: distinct shapes, rings & particle motifs per non-default skin
  function spawnSkinSignatureFX(hammerId, variant, x, y, s) {
    const pushBurst = (kind, count, colors, speedMin, speedMax, sizeMin, sizeMax, lifeBase, gravity = 80) => {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.42;
        const spd = speedMin + Math.random() * (speedMax - speedMin);
        const col = colors[i % colors.length];
        particles.push({
          kind,
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 24,
          gravity,
          size: sizeMin + Math.random() * (sizeMax - sizeMin),
          color: col,
          color2: colors[(i + 1) % colors.length],
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 7,
          life: lifeBase + Math.random() * 0.22,
          maxLife: lifeBase + 0.22,
        });
      }
    };

    const key = `${hammerId}:${variant}`;
    switch (key) {
      case 'frost:amethyst':
        shockwaves.push({
          x, y, radius: 14, maxRadius: 96 * s,
          color: '#d8b4fe', lineWidth: 4, life: 0.5, maxLife: 0.5, kind: 'diamond_burst', style: 'amethyst',
        });
        pushBurst('diamond_gem', 9, ['#e9d5ff', '#c084fc', '#f5d0fe', '#7e22ce'], 95, 185, 8, 13, 0.58, 110);
        break;
      case 'frost:sakura_ice':
        shockwaves.push({
          x, y, radius: 12, maxRadius: 92 * s,
          color: '#fbcfe8', lineWidth: 4, life: 0.52, maxLife: 0.52, kind: 'aqua_ripple', style: 'coral',
        });
        pushBurst('sakura_bloom', 6, ['#fdf2f8', '#f9a8d4', '#fbcfe8'], 70, 145, 10, 15, 0.72, 45);
        pushBurst('petal', 9, ['#fbcfe8', '#f472b6', '#e0f2fe'], 90, 170, 7, 11, 0.68, 65);
        break;
      case 'bubble:coral':
        shockwaves.push({
          x, y, radius: 12, maxRadius: 98 * s,
          color: '#fb7185', lineWidth: 4, life: 0.5, maxLife: 0.5, kind: 'aqua_ripple', style: 'coral',
        });
        pushBurst('star', 10, ['#fde047', '#fb7185', '#fef08a', '#fda4af'], 88, 175, 8, 14, 0.64, 95);
        break;
      case 'thunder:violet':
        shockwaves.push({
          x, y, radius: 14, maxRadius: 102 * s,
          color: '#e879f9', lineWidth: 4, life: 0.46, maxLife: 0.46, kind: 'storm_vortex', style: 'violet', seed: Math.random() * 6,
        });
        pushBurst('cosmic_star', 8, ['#fae8ff', '#c084fc', '#e879f9'], 105, 195, 7, 12, 0.52, 20);
        break;
      case 'thunder:crimson':
        shockwaves.push({
          x, y, radius: 12, maxRadius: 96 * s,
          color: '#ef4444', lineWidth: 4, life: 0.44, maxLife: 0.44, kind: 'fire_ring',
        });
        pushBurst('flame', 10, ['#fef08a', '#fb7185', '#ef4444', '#f97316'], 95, 185, 8, 13, 0.52, -40);
        break;
      case 'rainbow:aurora':
        shockwaves.push({
          x, y, radius: 14, maxRadius: 104 * s,
          color: '#2dd4bf', lineWidth: 4, life: 0.54, maxLife: 0.54, kind: 'rainbow_halo', style: 'aurora',
        });
        pushBurst('cosmic_star', 10, ['#99f6e4', '#a5f3fc', '#c4b5fd', '#fef08a'], 92, 180, 7, 13, 0.62, 15);
        break;
      case 'rainbow:sunset':
        shockwaves.push({
          x, y, radius: 12, maxRadius: 100 * s,
          color: '#fb923c', lineWidth: 4, life: 0.5, maxLife: 0.5, kind: 'fire_ring',
        });
        pushBurst('prism_ray', 9, ['#fde047', '#fb923c', '#f43f5e', '#fef9c3'], 105, 205, 10, 16, 0.52, 0);
        break;
      case 'phoenix:azure':
        shockwaves.push({
          x, y, radius: 14, maxRadius: 104 * s,
          color: '#38bdf8', lineWidth: 4, life: 0.54, maxLife: 0.54, kind: 'frost_mandala', style: 'azure',
        });
        pushBurst('feather', 9, ['#e0f2fe', '#7dd3fc', '#38bdf8', '#ffffff'], 85, 175, 9, 14, 0.72, 35);
        break;
      case 'phoenix:jade':
        shockwaves.push({
          x, y, radius: 12, maxRadius: 98 * s,
          color: '#34d399', lineWidth: 4, life: 0.52, maxLife: 0.52, kind: 'fire_ring', style: 'jade',
        });
        pushBurst('sakura_bloom', 6, ['#d1fae5', '#6ee7b7', '#fef9c3'], 75, 150, 9, 14, 0.7, 30);
        pushBurst('feather', 7, ['#34d399', '#fef08a', '#10b981'], 90, 170, 9, 14, 0.68, 35);
        break;
      case 'cosmic:obsidian':
        shockwaves.push({
          x, y, radius: 14, maxRadius: 100 * s,
          color: '#c084fc', lineWidth: 4, life: 0.5, maxLife: 0.5, kind: 'black_hole', style: 'obsidian',
        });
        pushBurst('nebula', 8, ['#3b0764', '#9333ea', '#e879f9', '#0f172a'], 65, 130, 10, 16, 0.62, 0);
        break;
      case 'cosmic:solar':
        shockwaves.push({
          x, y, radius: 14, maxRadius: 110 * s,
          color: '#facc15', lineWidth: 4, life: 0.48, maxLife: 0.48, kind: 'supernova_blast_ring', style: 'solar',
        });
        pushBurst('prism_ray', 10, ['#fef08a', '#f59e0b', '#fb923c', '#ffffff'], 115, 220, 10, 17, 0.52, 0);
        break;
      case 'diamond:ruby':
        shockwaves.push({
          x, y, radius: 12, maxRadius: 96 * s,
          color: '#f43f5e', lineWidth: 4, life: 0.48, maxLife: 0.48, kind: 'fire_ring',
        });
        pushBurst('heart', 8, ['#fda4af', '#f43f5e', '#fecdd3', '#fde047'], 82, 165, 8, 13, 0.64, 55);
        break;
      case 'diamond:obsidian':
        shockwaves.push({
          x, y, radius: 14, maxRadius: 100 * s,
          color: '#a855f7', lineWidth: 4, life: 0.5, maxLife: 0.5, kind: 'galaxy_ring', style: 'obsidian',
        });
        pushBurst('ice_shard', 10, ['#1e293b', '#9333ea', '#e879f9', '#cbd5e1'], 100, 195, 8, 14, 0.54, 120);
        break;
      default:
        break;
    }
  }

  // 1. Basic Wooden Hammer (0): bold golden cartoon impact stars + wood sparks
  function spawnWoodEffect(x, y, s) {
    spawnImpactFlash(x, y, 48 * s, 'rgba(254, 240, 138, 0.72)', 'rgba(245, 158, 11, 0)', 0.22);
    shockwaves.push({
      x, y, radius: 10, maxRadius: 56 * s,
      color: '#fde68a', lineWidth: 5, life: 0.34, maxLife: 0.34, kind: 'ring',
    });
    const count = Math.round(14 * Math.max(1, s));
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.38;
      const spd = 72 + Math.random() * 105;
      particles.push({
        kind: i % 2 === 0 ? 'star' : 'chip',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 45,
        gravity: 340,
        drag: 0.95,
        size: 6.5 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 10,
        color: i % 2 === 0 ? '#facc15' : '#d97706',
        life: 0.52 + Math.random() * 0.24,
        maxLife: 0.76,
      });
    }
  }

  // 2. Sakura Hammer (100): swirling spring blossom vortex + whole flowers & fluttering petals
  function spawnSakuraEffect(x, y, s) {
    spawnImpactFlash(x, y, 64 * s, 'rgba(252, 231, 243, 0.82)', 'rgba(244, 114, 182, 0)', 0.3);
    shockwaves.push({
      x, y, radius: 10, maxRadius: 74 * s,
      color: '#f472b6', lineWidth: 5, life: 0.44, maxLife: 0.44, kind: 'ring',
    });
    shockwaves.push({
      x, y, radius: 6, maxRadius: 52 * s,
      color: '#ffffff', lineWidth: 3, life: 0.36, maxLife: 0.36, kind: 'ring',
    });
    const colors = ['#fbcfe8', '#f9a8d4', '#f472b6', '#ffffff', '#fda4af'];
    const count = Math.round(24 * Math.max(1, s));
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 48 + Math.random() * 115;
      particles.push({
        kind: i % 5 === 0 ? 'sakura_bloom' : 'petal',
        x: x + (Math.random() - 0.5) * 12,
        y: y + (Math.random() - 0.5) * 10,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd * 0.7 - 75,
        gravity: 85,
        drag: 0.94,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleAmp: 28 + Math.random() * 22,
        size: 7.5 + Math.random() * 6.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 6,
        color: colors[i % colors.length],
        life: 0.9 + Math.random() * 0.48,
        maxLife: 1.38,
      });
    }
    for (let i = 0; i < 12; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 60 + Math.random() * 85;
      particles.push({
        kind: 'sparkle',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        gravity: 30,
        drag: 0.94,
        size: 5 + Math.random() * 4.5,
        color: '#fdf2f8',
        life: 0.5 + Math.random() * 0.25,
        maxLife: 0.75,
      });
    }
  }

  // 3. Heart Hammer (200): radiant crimson-pink heart explosion + glittering aura
  function spawnHeartEffect(x, y, s) {
    spawnImpactFlash(x, y, 68 * s, 'rgba(251, 207, 232, 0.85)', 'rgba(236, 72, 153, 0)', 0.3);
    shockwaves.push({
      x, y, radius: 10, maxRadius: 78 * s,
      color: '#ec4899', lineWidth: 5.5, life: 0.44, maxLife: 0.44, kind: 'ring',
    });
    shockwaves.push({
      x, y, radius: 6, maxRadius: 56 * s,
      color: '#fbcfe8', lineWidth: 3.2, life: 0.38, maxLife: 0.38, kind: 'ring',
    });
    const colors = ['#ec4899', '#f43f5e', '#fb7185', '#f9a8d4', '#db2777'];
    const count = Math.round(22 * Math.max(1, s));
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 55 + Math.random() * 125;
      particles.push({
        kind: 'heart',
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 10,
        vx: Math.cos(ang) * spd * 0.85,
        vy: Math.sin(ang) * spd * 0.6 - 98,
        gravity: 85,
        drag: 0.945,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleAmp: 20 + Math.random() * 18,
        size: 10.5 + Math.random() * 11,
        rot: (Math.random() - 0.5) * 0.5,
        vrot: (Math.random() - 0.5) * 3,
        color: colors[i % colors.length],
        life: 0.8 + Math.random() * 0.5,
        maxLife: 1.3,
      });
    }
    for (let i = 0; i < 14; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 65 + Math.random() * 95;
      particles.push({
        kind: 'sparkle',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        gravity: 25,
        drag: 0.94,
        size: 5 + Math.random() * 5.5,
        color: i % 2 === 0 ? '#ffffff' : '#fef08a',
        life: 0.52 + Math.random() * 0.28,
        maxLife: 0.8,
      });
    }
  }

  // 4. Glass / Bubble Hammer: iridescent wavy ripple ring + bubble cascade (Aqua / Coral Pearl)
  function spawnBubbleEffect(x, y, s, styleOverride = null) {
    const isCoral = (styleOverride || currentBubbleStyle) === 'coral';
    spawnImpactFlash(
      x,
      y,
      74 * s,
      isCoral ? 'rgba(255, 228, 230, 0.9)' : 'rgba(224, 242, 254, 0.88)',
      isCoral ? 'rgba(244, 63, 94, 0)' : 'rgba(14, 165, 233, 0)',
      0.32
    );
    shockwaves.push({
      x, y, radius: 12, maxRadius: 86 * s,
      style: isCoral ? 'coral' : 'aqua',
      life: 0.54, maxLife: 0.54, kind: 'aqua_ripple',
    });
    const count = Math.round(28 * Math.max(1, s));
    for (let i = 0; i < count; i++) {
      const spreadX = (Math.random() - 0.5) * 130;
      particles.push({
        kind: 'bubble',
        x: x + (Math.random() - 0.5) * 24,
        y: y + (Math.random() - 0.5) * 14,
        vx: spreadX,
        vy: -(88 + Math.random() * 135),
        gravity: -36,
        drag: 0.95,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleAmp: 24 + Math.random() * 20,
        size: 8.5 + Math.random() * 13.5,
        hue: isCoral ? 330 + Math.random() * 48 : 180 + Math.random() * 68,
        life: 1.0 + Math.random() * 0.65,
        maxLife: 1.65,
      });
    }
    for (let i = 0; i < 18; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 92 + Math.random() * 118;
      particles.push({
        kind: 'droplet',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 72,
        gravity: 390,
        drag: 0.95,
        size: 4 + Math.random() * 3.6,
        color: isCoral
          ? (i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#fb7185' : '#fef08a')
          : (i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#7dd3fc' : '#f5d0fe'),
        life: 0.5 + Math.random() * 0.25,
        maxLife: 0.75,
      });
    }
  }

  // 5. Frost Hammer: 6-point frost mandala + snowflakes & ice shards (Glacier / Amethyst / Sakura Ice)
  function spawnFrostEffect(x, y, s, styleOverride = null) {
    const fStyle = ['glacier', 'amethyst', 'sakura_ice'].includes(styleOverride)
      ? styleOverride
      : currentFrostStyle;
    const fCol =
      fStyle === 'amethyst'
        ? { flashIn: 'rgba(243, 232, 255, 0.92)', flashOut: 'rgba(168, 85, 247, 0)', ring: '#c084fc', p1: '#ffffff', p2: '#c084fc', p3: '#e9d5ff' }
        : fStyle === 'sakura_ice'
        ? { flashIn: 'rgba(255, 241, 242, 0.92)', flashOut: 'rgba(236, 72, 153, 0)', ring: '#f472b6', p1: '#ffffff', p2: '#f472b6', p3: '#fbcfe8' }
        : { flashIn: 'rgba(236, 254, 255, 0.92)', flashOut: 'rgba(6, 182, 212, 0)', ring: '#38bdf8', p1: '#ffffff', p2: '#67e8f9', p3: '#a5f3fc' };
    spawnImpactFlash(x, y, 78 * s, fCol.flashIn, fCol.flashOut, 0.34);
    shockwaves.push({
      x, y, radius: 12, maxRadius: 90 * s,
      style: fStyle,
      life: 0.58, maxLife: 0.58, kind: 'frost_mandala',
    });
    const flakeCount = Math.round(20 * Math.max(1, s));
    for (let i = 0; i < flakeCount; i++) {
      const ang = (Math.PI * 2 * i) / flakeCount + (Math.random() - 0.5) * 0.28;
      const spd = 55 + Math.random() * 118;
      particles.push({
        kind: fStyle === 'sakura_ice' && i % 3 === 0 ? 'sakura_petal' : 'snowflake',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 52,
        gravity: 68,
        drag: 0.945,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleAmp: 18,
        size: 9 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 4.5,
        color: i % 2 === 0 ? fCol.p1 : fCol.p2,
        life: 0.88 + Math.random() * 0.5,
        maxLife: 1.38,
      });
    }
    const shardCount = Math.round(18 * Math.max(1, s));
    for (let i = 0; i < shardCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 88 + Math.random() * 130;
      particles.push({
        kind: 'ice_shard',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 48,
        gravity: 235,
        drag: 0.94,
        size: 7 + Math.random() * 7,
        rot: ang,
        vrot: (Math.random() - 0.5) * 5,
        color: i % 3 === 0 ? fCol.p1 : i % 3 === 1 ? fCol.p2 : fCol.p3,
        life: 0.58 + Math.random() * 0.3,
        maxLife: 0.88,
      });
    }
    for (let i = 0; i < 10; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 55 + Math.random() * 95;
      particles.push({
        kind: 'sparkle',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 30,
        gravity: 22,
        drag: 0.94,
        size: 5.5 + Math.random() * 5,
        color: i % 2 === 0 ? fCol.p1 : fCol.p3,
        life: 0.5 + Math.random() * 0.25,
        maxLife: 0.75,
      });
    }
  }

  // 6. Royal Diamond Hammer: dazzling 12-ray sunburst + diamond shower (Sapphire / Ruby / Obsidian)
  function spawnDiamondEffect(x, y, s, styleOverride = null) {
    const dStyle = ['sapphire', 'ruby', 'obsidian'].includes(styleOverride)
      ? styleOverride
      : currentDiamondStyle;
    const gemColors =
      dStyle === 'ruby'
        ? ['#ffffff', '#fda4af', '#f43f5e', '#fde047', '#fb7185']
        : dStyle === 'obsidian'
        ? ['#e2e8f0', '#475569', '#0f172a', '#facc15', '#94a3b8']
        : ['#ffffff', '#a5f3fc', '#38bdf8', '#fde047', '#c4b5fd'];
    const flashOut =
      dStyle === 'ruby'
        ? 'rgba(225, 29, 72, 0)'
        : dStyle === 'obsidian'
        ? 'rgba(250, 204, 21, 0)'
        : 'rgba(56, 189, 248, 0)';
    spawnImpactFlash(x, y, 82 * s, 'rgba(255, 255, 255, 0.92)', flashOut, 0.34);
    shockwaves.push({
      x, y, radius: 12, maxRadius: 96 * s,
      style: dStyle,
      life: 0.62, maxLife: 0.62, kind: 'diamond_burst',
    });
    const gemCount = Math.round(20 * Math.max(1, s));
    for (let i = 0; i < gemCount; i++) {
      const ang = (Math.PI * 2 * i) / gemCount + (Math.random() - 0.5) * 0.35;
      const spd = 72 + Math.random() * 135;
      particles.push({
        kind: 'diamond_gem',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 85,
        gravity: 230,
        drag: 0.945,
        size: 8 + Math.random() * 8,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 8,
        color: gemColors[i % gemColors.length],
        life: 0.82 + Math.random() * 0.45,
        maxLife: 1.27,
      });
    }
    const flareCount = Math.round(28 * Math.max(1, s));
    for (let i = 0; i < flareCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 65 + Math.random() * 155;
      particles.push({
        kind: 'cosmic_star',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 30,
        gravity: 20,
        drag: 0.935,
        size: 6 + Math.random() * 9,
        twinkle: Math.random() * Math.PI * 2,
        color: gemColors[i % gemColors.length],
        life: 0.72 + Math.random() * 0.48,
        maxLife: 1.2,
      });
    }
  }

  // 11. Magma Dragon Hammer (10,800 — MYTHIC TIER): 3 Jaw-Dropping Cinematic Dragon Ultimates!
  //    (1) 'fissure'   -> 🌋 Địa Chấn Dung Nham (Volcanic Geyser Pillar + 6 Obsidian Spires + 9 Branching Tectonic Lava Cracks)
  //    (2) 'breath'    -> 🐉 Hơi Thở Hỏa Long (FULL Coiling Mythic Fire Dragon with Horned Head, Wings & Roaring Breath Spiral!)
  //    (3) 'cataclysm' -> ☄️ Thiên Thạch Hỏa Long (5-Meteor Volcanic Bombardment + Colossal Dragon Meteor Caldera & Mushroom Plume!)
  function spawnMagmaEffect(x, y, s, styleOverride = null, skillKey = null) {
    const mStyle = ['molten', 'abyss', 'amethyst'].includes(styleOverride) ? styleOverride : currentMagmaStyle;
    const flameStyle = mStyle === 'abyss' ? 'azure' : mStyle === 'amethyst' ? 'amethyst' : 'crimson';
    const pal =
      mStyle === 'abyss'
        ? { flashIn: 'rgba(224, 242, 254, 0.98)', flashOut: 'rgba(6, 182, 212, 0)', lava: '#22d3ee', deep: '#1d4ed8', hot: '#e0f2fe', rock: '#0f172a', smoke: 'rgba(12, 74, 110, 0.45)', cols: ['#ffffff', '#e0f2fe', '#38bdf8', '#0284c7'] }
        : mStyle === 'amethyst'
        ? { flashIn: 'rgba(250, 232, 255, 0.98)', flashOut: 'rgba(192, 38, 211, 0)', lava: '#e879f9', deep: '#6b21a8', hot: '#fae8ff', rock: '#1e0b36', smoke: 'rgba(88, 28, 135, 0.45)', cols: ['#ffffff', '#fae8ff', '#e879f9', '#a21caf'] }
        : { flashIn: 'rgba(254, 249, 195, 0.98)', flashOut: 'rgba(220, 38, 38, 0)', lava: '#f97316', deep: '#991b1b', hot: '#fef08a', rock: '#292524', smoke: 'rgba(69, 10, 10, 0.45)', cols: ['#ffffff', '#fef08a', '#f97316', '#dc2626'] };

    let chosen = 'fissure';
    if (typeof skillKey === 'string') {
      chosen = skillKey;
    } else if (Array.isArray(skillKey) && skillKey.length > 0) {
      chosen = skillKey[Math.floor(Math.random() * skillKey.length)];
    }

    const makeDragonBolt = (dx1, dy1, dx2, dy2, segs = 6, jitter = 14) => {
      const pts = [];
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const j = i === 0 || i === segs ? 0 : (Math.random() - 0.5) * jitter * 2;
        pts.push({ x: dx1 + (dx2 - dx1) * t + j, y: dy1 + (dy2 - dy1) * t });
      }
      return pts;
    };

    if (chosen === 'breath') {
      // 🐉 MYTHIC ULTIMATE #3: HƠI THỞ HỎA LONG
      spawnImpactFlash(x, y, 132 * s, pal.flashIn, pal.flashOut, 0.42);
      shockwaves.push({
        x, y, radius: 18, maxRadius: 156 * s,
        style: mStyle,
        life: 1.08, maxLife: 1.08, kind: 'dragon_breath',
      });

      const fCount = Math.round(24 * Math.max(1, s));
      for (let i = 0; i < fCount; i++) {
        const fan = (Math.random() - 0.5) * 1.28;
        const spd = 115 + Math.random() * 145;
        particles.push({
          kind: 'flame',
          style: flameStyle,
          x: x + (Math.random() - 0.5) * 18,
          y: y - 28 + Math.random() * 12,
          vx: Math.sin(fan) * spd,
          vy: Math.cos(fan) * spd * 0.68 + 18,
          gravity: -40,
          drag: 0.915,
          wobblePhase: Math.random() * Math.PI * 2,
          size: 13 + Math.random() * 11,
          life: 0.48 + Math.random() * 0.34,
          maxLife: 0.82,
        });
      }
      // 20 blazing ember streaks fanning majestically outward from the wings & jaws
      for (let i = 0; i < 20; i++) {
        const fan = (Math.random() - 0.5) * 2.1;
        const spd = 175 + Math.random() * 165;
        particles.push({
          kind: 'blast_streak',
          x, y: y - 26,
          vx: Math.sin(fan) * spd,
          vy: Math.cos(fan) * spd * 0.66 + 10,
          gravity: 0,
          drag: 0.91,
          size: 18 + Math.random() * 14,
          color: pal.cols[i % pal.cols.length],
          life: 0.38 + Math.random() * 0.2,
          maxLife: 0.58,
        });
      }
      return;
    }

    if (chosen === 'cataclysm') {
      // ☄️ MYTHIC ULTIMATE #3: THIÊN THẠCH HỎA LONG (keeps full dragon meteor identity per skin!)
      const dir = Math.random() > 0.5 ? 1 : -1;
      const meteors = [
        { ox: 0, oy: 0, delay: 0, sz: 22, hero: true },
        { ox: -54 * s, oy: 12 * s, delay: 45, sz: 14, hero: false },
        { ox: 56 * s, oy: -8 * s, delay: 85, sz: 14.5, hero: false },
        { ox: -28 * s, oy: -28 * s, delay: 125, sz: 13, hero: false },
        { ox: 32 * s, oy: 24 * s, delay: 165, sz: 13.5, hero: false },
      ];

      meteors.forEach((m, idx) => {
        setTimeout(() => {
          const tx = x + m.ox;
          const ty = y + m.oy;
          const startDx = dir * (96 + idx * 10) * s;
          const startDy = -(165 + idx * 14) * s;
          shockwaves.push({
            x: tx,
            y: ty,
            startDx,
            startDy,
            meteorSize: m.sz * Math.max(0.9, s),
            life: 0.24,
            maxLife: 0.24,
            kind: 'dragon_meteor_strike',
            style: mStyle,
          });

          setTimeout(() => {
            if (m.hero) {
              spawnImpactFlash(tx, ty + 6, 156 * s, pal.flashIn, pal.flashOut, 0.54);
              shockwaves.push({
                x: tx, y: ty + 8, radius: 16, maxRadius: 156 * s,
                style: mStyle,
                life: 0.88, maxLife: 0.88, kind: 'dragon_cataclysm',
              });
              if (mStyle === 'abyss') {
                // Extra blue-flame dragon lightning erupting from the hero caldera
                shockwaves.push({
                  x: tx, y: ty,
                  points: makeDragonBolt(0, -145 * s, 0, 12 * s, 7, 18),
                  branch: makeDragonBolt(0, -78 * s, 36 * s, -32 * s, 4, 12),
                  branch2: makeDragonBolt(0, -64 * s, -34 * s, -22 * s, 4, 12),
                  isSkyPillar: true,
                  outerColor: '#0284c7',
                  color: '#22d3ee', life: 0.38, maxLife: 0.38, kind: 'lightning',
                });
              } else if (mStyle === 'amethyst') {
                // Extra void-dragon galaxy shockwave expanding from the hero caldera
                shockwaves.push({
                  x: tx, y: ty + 4, radius: 20, maxRadius: 168 * s,
                  style: 'obsidian', life: 0.86, maxLife: 0.86, kind: 'galaxy_ring',
                });
              }
            } else {
              spawnImpactFlash(tx, ty + 4, 68 * s, pal.flashIn, pal.flashOut, 0.3);
              shockwaves.push({
                x: tx, y: ty + 6, radius: 10, maxRadius: 68 * s,
                style: mStyle,
                life: 0.42, maxLife: 0.42, kind: 'magma_fissure',
              });
            }

            const rockN = m.hero ? Math.round(18 * Math.max(1, s)) : 5;
            for (let i = 0; i < rockN; i++) {
              const ang = (Math.PI * 2 * i) / rockN + (Math.random() - 0.5) * 0.35;
              const spd = (m.hero ? 120 : 75) + Math.random() * 175;
              particles.push({
                kind: 'magma_rock',
                x: tx, y: ty,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - (m.hero ? 145 : 90),
                gravity: 430,
                drag: 0.96,
                size: (m.hero ? 9 : 6.5) + Math.random() * 7.5,
                rot: Math.random() * Math.PI * 2,
                vrot: (Math.random() - 0.5) * 12,
                color: pal.rock,
                lavaColor: pal.lava,
                life: 0.72 + Math.random() * 0.42,
                maxLife: 1.14,
              });
            }

            const flameN = m.hero ? Math.round(24 * Math.max(1, s)) : 8;
            for (let i = 0; i < flameN; i++) {
              const fan = (Math.random() - 0.5) * 1.4;
              const upSpd = 120 + Math.random() * 195;
              particles.push({
                kind: 'flame',
                style: flameStyle,
                x: tx + (Math.random() - 0.5) * 32 * s,
                y: ty + 8,
                vx: Math.sin(fan) * upSpd * 0.58,
                vy: -Math.cos(fan) * upSpd,
                gravity: -45,
                drag: 0.935,
                wobblePhase: Math.random() * Math.PI * 2,
                size: (m.hero ? 16 : 12) + Math.random() * 13,
                life: 0.56 + Math.random() * 0.38,
                maxLife: 0.94,
              });
            }

            if (m.hero && mStyle === 'amethyst') {
              for (let i = 0; i < 10; i++) {
                const ang = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.3;
                const spd = 95 + Math.random() * 130;
                particles.push({
                  kind: 'nebula',
                  x: tx, y: ty,
                  vx: Math.cos(ang) * spd,
                  vy: Math.sin(ang) * spd - 65,
                  gravity: -25,
                  drag: 0.94,
                  size: 16 + Math.random() * 12,
                  color: i % 2 === 0 ? '#581c87' : '#e879f9',
                  life: 0.62 + Math.random() * 0.3,
                  maxLife: 0.92,
                });
              }
            }

            if (m.hero) {
              for (let i = 0; i < 22; i++) {
                const ang = (Math.PI * 2 * i) / 22 + (Math.random() - 0.5) * 0.2;
                const spd = 220 + Math.random() * 200;
                particles.push({
                  kind: 'blast_streak',
                  x: tx, y: ty,
                  vx: Math.cos(ang) * spd,
                  vy: Math.sin(ang) * spd,
                  gravity: 0,
                  drag: 0.91,
                  size: 22 + Math.random() * 18,
                  color: pal.cols[i % pal.cols.length],
                  life: 0.4 + Math.random() * 0.18,
                  maxLife: 0.58,
                });
              }
            }
          }, 95);
        }, m.delay);
      });
      return;
    }

    // 🌋 MYTHIC #1: ĐỊA CHẤN DUNG NHAM
    spawnImpactFlash(x, y, 128 * s, pal.flashIn, pal.flashOut, 0.44);
    shockwaves.push({
      x, y, radius: 18, maxRadius: 142 * s,
      style: mStyle,
      life: 0.94, maxLife: 0.94, kind: 'magma_fissure',
    });
    // 14 jagged obsidian crust chunks blowing outward from the cracked fissure
    const rockCount = Math.round(14 * Math.max(1, s));
    for (let i = 0; i < rockCount; i++) {
      const ang = (Math.PI * 2 * i) / rockCount + (Math.random() - 0.5) * 0.35;
      const spd = 85 + Math.random() * 145;
      particles.push({
        kind: 'magma_rock',
        x, y: y + 6,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 130,
        gravity: 420,
        drag: 0.955,
        size: 8 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 11,
        color: pal.rock,
        lavaColor: pal.lava,
        life: 0.65 + Math.random() * 0.35,
        maxLife: 1.0,
      });
    }
    // 18 rising volcanic fire plumes around the gushing lava fountain
    const flameCount = Math.round(18 * Math.max(1, s));
    for (let i = 0; i < flameCount; i++) {
      const fan = (Math.random() - 0.5) * 0.95;
      const upSpd = 135 + Math.random() * 190;
      particles.push({
        kind: 'flame',
        style: flameStyle,
        x: x + (Math.random() - 0.5) * 28 * s,
        y: y + 8,
        vx: Math.sin(fan) * upSpd * 0.46,
        vy: -Math.cos(fan) * upSpd,
        gravity: -40,
        drag: 0.935,
        wobblePhase: Math.random() * Math.PI * 2,
        size: 13 + Math.random() * 11,
        life: 0.54 + Math.random() * 0.34,
        maxLife: 0.88,
      });
    }
    // 28 thick parabolic molten lava blobs erupting UP and splashing outward!
    for (let i = 0; i < 28; i++) {
      const spreadX = (Math.random() - 0.5) * 240;
      const upVel = -220 - Math.random() * 210;
      particles.push({
        kind: 'droplet',
        x: x + (Math.random() - 0.5) * 24,
        y: y - 4,
        vx: spreadX,
        vy: upVel,
        gravity: 540,
        drag: 0.975,
        size: 5.5 + Math.random() * 6.5,
        color: i % 3 === 0 ? pal.hot : i % 3 === 1 ? pal.lava : pal.deep,
        life: 0.62 + Math.random() * 0.38,
        maxLife: 1.0,
      });
    }
  }

  // 8. Thunder Hammer (1200): 2 distinct electric ultimates!
  //    (1) 'strike'       -> Thiên Lôi Giáng Trần (Sky-to-Ground Bolt Pillar + branching arcs)
  //    (2) 'storm_vortex' -> Bão Điện Quang (Counter-rotating Tesla Plasma Vortex + electric orb)
  function spawnThunderEffect(x, y, s, styleOverride = null, skillKey = null) {
    const style = ['storm', 'violet', 'crimson'].includes(styleOverride)
      ? styleOverride
      : currentThunderStyle;
    let chosen = 'strike';
    if (Array.isArray(skillKey) && skillKey.length > 0) {
      chosen = skillKey[Math.floor(Math.random() * skillKey.length)];
    } else if (typeof skillKey === 'string') {
      chosen = skillKey;
    } else {
      chosen = Math.random() < 0.5 ? 'strike' : 'storm_vortex';
    }
    if (chosen === 'storm_vortex') {
      spawnThunderStormVortex(x, y, s, style);
    } else {
      spawnThunderSkyStrike(x, y, s, style);
    }
  }

  function spawnThunderSkyStrike(x, y, s, style = 'storm') {
    const isViolet = style === 'violet';
    const isCrimson = style === 'crimson';
    const primary = isViolet ? '#e879f9' : isCrimson ? '#ff4d6d' : '#fde047';
    const secondary = isViolet ? '#9333ea' : isCrimson ? '#dc2626' : '#38bdf8';
    const bright = isViolet ? '#f5d0fe' : isCrimson ? '#ffe4e6' : '#fef08a';

    spawnImpactFlash(
      x,
      y,
      104 * s,
      isViolet ? 'rgba(245, 208, 254, 0.96)' : isCrimson ? 'rgba(255, 228, 230, 0.96)' : 'rgba(254, 249, 195, 0.96)',
      isViolet ? 'rgba(124, 58, 237, 0)' : isCrimson ? 'rgba(185, 28, 28, 0)' : 'rgba(37, 99, 235, 0)',
      0.34
    );

    // 1. Massive Sky-to-Ground Thiên Lôi Lightning Strike crashing straight down from above!
    const skyH = Math.round((185 + Math.random() * 45) * Math.max(0.95, s));
    const skyPts = [{ x: (Math.random() - 0.5) * 26, y: -skyH }];
    const skySegs = 6;
    for (let k = 1; k < skySegs; k++) {
      const t = k / skySegs;
      skyPts.push({
        x: (Math.random() - 0.5) * 34 * (1 - t * 0.45),
        y: -skyH * (1 - t),
      });
    }
    skyPts.push({ x: 0, y: 0 });
    const skyFork1 = [
      skyPts[2],
      { x: skyPts[2].x - 28 * s, y: skyPts[2].y + 30 * s },
      { x: skyPts[2].x - 46 * s, y: skyPts[2].y + 56 * s },
    ];
    const skyFork2 = [
      skyPts[3],
      { x: skyPts[3].x + 26 * s, y: skyPts[3].y + 26 * s },
      { x: skyPts[3].x + 42 * s, y: skyPts[3].y + 48 * s },
    ];
    shockwaves.push({
      x,
      y,
      points: skyPts,
      branch: skyFork1,
      branch2: skyFork2,
      color: primary,
      outerColor: secondary,
      style,
      isSkyPillar: true,
      life: 0.44,
      maxLife: 0.44,
      kind: 'lightning',
    });

    // 2. Ground high-voltage surge waves
    shockwaves.push({
      x, y, radius: 14, maxRadius: 112 * s,
      color: primary, lineWidth: 7, life: 0.44, maxLife: 0.44, kind: 'ring',
    });
    shockwaves.push({
      x, y, radius: 10, maxRadius: 82 * s,
      color: secondary, lineWidth: 4.8, life: 0.36, maxLife: 0.36, kind: 'ring',
    });

    // 3. 9 radial branching storm arcs
    const boltCount = Math.round(9 * Math.max(1, s));
    for (let i = 0; i < boltCount; i++) {
      const baseAng = (Math.PI * 2 * i) / boltCount + (Math.random() - 0.5) * 0.28;
      const length = (72 + Math.random() * 52) * s;
      const pts = [{ x: 0, y: 0 }];
      const segs = 5;
      for (let k = 1; k <= segs; k++) {
        const t = k / segs;
        const perp = (Math.random() - 0.5) * 24 * (1 - Math.abs(t - 0.5));
        pts.push({
          x: Math.cos(baseAng) * length * t - Math.sin(baseAng) * perp,
          y: Math.sin(baseAng) * length * t + Math.cos(baseAng) * perp,
        });
      }
      const branchOrigin = pts[2];
      const forkAng = baseAng + (i % 2 === 0 ? 0.52 : -0.52);
      const branch = [
        branchOrigin,
        {
          x: branchOrigin.x + Math.cos(forkAng) * (length * 0.24),
          y: branchOrigin.y + Math.sin(forkAng) * (length * 0.24),
        },
        {
          x: branchOrigin.x + Math.cos(forkAng + 0.2) * (length * 0.44),
          y: branchOrigin.y + Math.sin(forkAng + 0.2) * (length * 0.44),
        },
      ];
      shockwaves.push({
        x, y, points: pts, branch,
        color: i % 2 === 0 ? bright : secondary,
        life: 0.38 + Math.random() * 0.14,
        maxLife: 0.52,
        kind: 'lightning',
      });
    }

    // 4. High-voltage sparks & crackling electric rays
    const sparkCount = Math.round(30 * Math.max(1, s));
    for (let i = 0; i < sparkCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 115 + Math.random() * 175;
      particles.push({
        kind: i % 3 === 0 ? 'cosmic_star' : i % 3 === 1 ? 'sparkle' : 'prism_ray',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 18,
        gravity: 90,
        drag: 0.92,
        size: 9 + Math.random() * 11,
        rot: ang,
        color: i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? bright : secondary,
        life: 0.46 + Math.random() * 0.24,
        maxLife: 0.7,
      });
    }
  }

  // Thunder Ultimate #2: Bão Điện Quang — Swirling Tesla Plasma Vortex + Pulsing Plasma Core!
  function spawnThunderStormVortex(x, y, s, style = 'storm') {
    const isViolet = style === 'violet';
    const isCrimson = style === 'crimson';
    const primary = isViolet ? '#e879f9' : isCrimson ? '#ff4d6d' : '#38bdf8';
    const accent = isViolet ? '#c084fc' : isCrimson ? '#fda4af' : '#fde047';
    const deep = isViolet ? '#7c3aed' : isCrimson ? '#b91c1c' : '#1d4ed8';

    spawnImpactFlash(
      x,
      y,
      112 * s,
      isViolet ? 'rgba(250, 232, 255, 0.96)' : isCrimson ? 'rgba(255, 228, 230, 0.96)' : 'rgba(224, 242, 254, 0.96)',
      isViolet ? 'rgba(124, 58, 237, 0)' : isCrimson ? 'rgba(185, 28, 28, 0)' : 'rgba(2, 132, 199, 0)',
      0.42
    );

    // Main counter-rotating Tesla Plasma Vortex shockwave
    shockwaves.push({
      x,
      y,
      radius: 16,
      maxRadius: 118 * s,
      style,
      seed: Math.random() * 10,
      life: 0.62,
      maxLife: 0.62,
      kind: 'storm_vortex',
    });

    // Secondary delayed outer electric pulse ring
    setTimeout(() => {
      shockwaves.push({
        x,
        y,
        radius: 18,
        maxRadius: 126 * s,
        color: accent,
        lineWidth: 5,
        life: 0.36,
        maxLife: 0.36,
        kind: 'ring',
      });
    }, 110);

    // Swirling tangential plasma orbs & electric sparks spiraling outward
    const orbCount = Math.round(28 * Math.max(1, s));
    for (let i = 0; i < orbCount; i++) {
      const ang = (Math.PI * 2 * i) / orbCount + Math.random() * 0.25;
      const tangAng = ang + 0.85;
      const spd = 95 + Math.random() * 145;
      particles.push({
        kind: i % 2 === 0 ? 'cosmic_star' : 'sparkle',
        x: x + Math.cos(ang) * 18 * s,
        y: y + Math.sin(ang) * 18 * s,
        vx: Math.cos(tangAng) * spd,
        vy: Math.sin(tangAng) * spd,
        gravity: 0,
        drag: 0.93,
        size: 5 + Math.random() * 6.5,
        twinkle: Math.random() * Math.PI * 2,
        color: i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? primary : accent,
        life: 0.56 + Math.random() * 0.28,
        maxLife: 0.84,
      });
    }

    // 4 curved electric perimeter arcs crackling around the vortex rim
    for (let i = 0; i < 4; i++) {
      const a0 = (Math.PI * 2 * i) / 4 + Math.random() * 0.4;
      const rArc = (52 + Math.random() * 28) * s;
      const pts = [];
      for (let k = 0; k <= 5; k++) {
        const a = a0 + k * 0.24;
        const rr = rArc + (Math.random() - 0.5) * 14 * s;
        pts.push({ x: Math.cos(a) * rr, y: Math.sin(a) * rr });
      }
      shockwaves.push({
        x,
        y,
        points: pts,
        color: i % 2 === 0 ? primary : deep,
        life: 0.42 + Math.random() * 0.14,
        maxLife: 0.56,
        kind: 'lightning',
      });
    }
  }

  // 7. Rainbow Hammer (900): 2 distinct prismatic visuals!
  //    (1) 'prism' -> Lăng Kính Biến Hóa (7-band rainbow arc + prism firework burst)
  //    (2) 'halo'  -> Hào Quang Xua Đuổi (16-ray radiant prismatic sunburst halo + luminous halo rings)
  function spawnRainbowEffect(x, y, s, styleOverride = null, skillKey = null) {
    const style = styleOverride === 'aurora' || styleOverride === 'prism' || styleOverride === 'sunset'
      ? styleOverride
      : currentRainbowStyle;
    let chosen = 'prism';
    if (Array.isArray(skillKey) && skillKey.length > 0) {
      chosen = skillKey[Math.floor(Math.random() * skillKey.length)];
    } else if (typeof skillKey === 'string') {
      chosen = skillKey;
    } else {
      chosen = Math.random() < 0.5 ? 'prism' : 'halo';
    }
    if (chosen === 'halo') {
      spawnRainbowHalo(x, y, s, style);
    } else {
      spawnRainbowPrism(x, y, s, style);
    }
  }

  function spawnRainbowPrism(x, y, s, style = 'prism') {
    const isAurora = style === 'aurora';
    const isSunset = style === 'sunset';
    spawnImpactFlash(
      x, y, 82 * s,
      isAurora ? 'rgba(204, 251, 241, 0.88)' : isSunset ? 'rgba(254, 243, 199, 0.92)' : 'rgba(255, 255, 255, 0.84)',
      isAurora ? 'rgba(139, 92, 246, 0)' : isSunset ? 'rgba(244, 63, 94, 0)' : 'rgba(192, 132, 252, 0)',
      0.34
    );
    shockwaves.push({
      x, y, radius: 16, maxRadius: 125 * s,
      life: 0.62, maxLife: 0.62, kind: 'rainbow_arc', style,
    });
    const rainbow = isAurora
      ? ['#2dd4bf', '#4ade80', '#14b8a6', '#38bdf8', '#818cf8', '#a855f7', '#ccfbf1']
      : isSunset
      ? ['#fde047', '#fb923c', '#f97316', '#f43f5e', '#ec4899', '#a855f7', '#fef08a']
      : ['#fb7185', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#818cf8', '#e879f9'];
    for (let i = 0; i < 18; i++) {
      const ang = (Math.PI * 2 * i) / 18 + Math.random() * 0.12;
      const spd = 105 + Math.random() * 125;
      particles.push({
        kind: 'prism_ray',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: 35,
        drag: 0.93,
        size: 16 + Math.random() * 12,
        rot: ang,
        color: rainbow[i % rainbow.length],
        life: 0.54 + Math.random() * 0.24,
        maxLife: 0.78,
      });
    }
    const starCount = Math.round(26 * Math.max(1, s));
    for (let i = 0; i < starCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 65 + Math.random() * 145;
      particles.push({
        kind: i % 3 === 0 ? 'star' : 'sparkle',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 60,
        gravity: 150,
        drag: 0.94,
        size: 7 + Math.random() * 7.5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 9,
        color: rainbow[i % rainbow.length],
        life: 0.72 + Math.random() * 0.42,
        maxLife: 1.14,
      });
    }
  }

  function spawnRainbowHalo(x, y, s, style = 'prism') {
    const isAurora = style === 'aurora';
    const isSunset = style === 'sunset';
    spawnImpactFlash(
      x, y, 118 * s,
      isAurora ? 'rgba(204, 251, 241, 0.96)' : isSunset ? 'rgba(254, 249, 195, 0.96)' : 'rgba(255, 255, 255, 0.96)',
      isAurora ? 'rgba(20, 184, 166, 0)' : isSunset ? 'rgba(244, 63, 94, 0)' : 'rgba(254, 240, 138, 0)',
      0.44
    );
    shockwaves.push({
      x,
      y,
      radius: 18,
      maxRadius: 132 * s,
      life: 0.72,
      maxLife: 0.72,
      kind: 'rainbow_halo',
      style,
    });
    const haloColors = isAurora
      ? ['#ffffff', '#99f6e4', '#4ade80', '#2dd4bf', '#38bdf8', '#a855f7']
      : isSunset
      ? ['#ffffff', '#fef08a', '#fb923c', '#f43f5e', '#ec4899', '#a855f7']
      : ['#ffffff', '#fef08a', '#fda4af', '#6ee7b7', '#7dd3fc', '#d8b4fe'];
    const moteCount = Math.round(32 * Math.max(1, s));
    for (let i = 0; i < moteCount; i++) {
      const ang = (Math.PI * 2 * i) / moteCount + (Math.random() - 0.5) * 0.16;
      const spd = 85 + Math.random() * 145;
      particles.push({
        kind: i % 2 === 0 ? 'cosmic_star' : 'sparkle',
        x: x + Math.cos(ang) * 14 * s,
        y: y + Math.sin(ang) * 14 * s,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 12,
        gravity: 25,
        drag: 0.94,
        size: 6 + Math.random() * 7,
        twinkle: Math.random() * Math.PI * 2,
        color: haloColors[i % haloColors.length],
        life: 0.62 + Math.random() * 0.34,
        maxLife: 0.96,
      });
    }
  }

  // 9. Phoenix Hammer (1600): triggers unlocked mythic ultimate!
  //    (1) 'meteors' -> Phượng Hoàng Lưu Tinh Vũ
  //    (2) 'rebirth' -> Phượng Hoàng Niết Bàn
  function spawnPhoenixEffect(x, y, s, styleOverride = null, skillKey = null) {
    const style = ['crimson', 'azure', 'jade'].includes(styleOverride)
      ? styleOverride
      : currentPhoenixStyle;
    let chosen = 'meteors';
    if (Array.isArray(skillKey) && skillKey.length > 0) {
      chosen = skillKey[Math.floor(Math.random() * skillKey.length)];
    } else if (typeof skillKey === 'string') {
      chosen = skillKey;
    } else {
      chosen = Math.random() < 0.5 ? 'meteors' : 'rebirth';
    }
    if (chosen === 'rebirth') {
      spawnPhoenixWingsRebirth(x, y, s, style);
    } else {
      spawnPhoenixMeteors(x, y, s, style);
    }
  }

  function spawnPhoenixMeteors(x, y, s, style = 'crimson') {
    const isAzure = style === 'azure';
    const isJade = style === 'jade';
    const dir = Math.random() > 0.5 ? 1 : -1;
    const meteors = [
      { ox: 0, oy: 0, delay: 0, sz: 15 },
      { ox: -34 * s, oy: 6 * s, delay: 45, sz: 11.5 },
      { ox: 36 * s, oy: -4 * s, delay: 80, sz: 12 },
      { ox: -14 * s, oy: -12 * s, delay: 115, sz: 10 },
    ];

    meteors.forEach((m, idx) => {
      setTimeout(() => {
        const tx = x + m.ox;
        const ty = y + m.oy;
        const startDx = dir * (78 + idx * 8) * s;
        const startDy = -(132 + idx * 12) * s;
        shockwaves.push({
          x: tx,
          y: ty,
          startDx,
          startDy,
          meteorSize: m.sz * Math.max(0.85, s),
          life: 0.22,
          maxLife: 0.22,
          kind: 'meteor_strike',
          style,
        });

        setTimeout(() => {
          if (idx === 0) {
            spawnImpactFlash(
              tx,
              ty + 6,
              92 * s,
              isAzure ? 'rgba(224, 242, 254, 0.94)' : isJade ? 'rgba(209, 250, 229, 0.94)' : 'rgba(254, 240, 138, 0.92)',
              isAzure ? 'rgba(29, 78, 216, 0)' : isJade ? 'rgba(5, 150, 105, 0)' : 'rgba(220, 38, 38, 0)',
              0.36
            );
            shockwaves.push({
              x: tx, y: ty + 10, radius: 12, maxRadius: 94 * s,
              life: 0.44, maxLife: 0.44, kind: 'ground_eruption', style,
            });
          } else {
            spawnImpactFlash(
              tx,
              ty + 4,
              48 * s,
              isAzure ? 'rgba(224, 242, 254, 0.76)' : isJade ? 'rgba(209, 250, 229, 0.78)' : 'rgba(254, 240, 138, 0.72)',
              isAzure ? 'rgba(2, 132, 199, 0)' : isJade ? 'rgba(16, 185, 129, 0)' : 'rgba(234, 88, 12, 0)',
              0.24
            );
          }

          const count = idx === 0 ? Math.round(14 * Math.max(1, s)) : Math.round(6 * Math.max(1, s));
          for (let i = 0; i < count; i++) {
            const fan = (Math.random() - 0.5) * 0.85;
            const upSpd = 125 + Math.random() * 170;
            particles.push({
              kind: 'flame',
              style,
              x: tx + (Math.random() - 0.5) * 28 * s,
              y: ty + 10 + (Math.random() - 0.5) * 10,
              vx: Math.sin(fan) * upSpd * 0.48,
              vy: -Math.cos(fan) * upSpd,
              gravity: -30,
              drag: 0.94,
              wobblePhase: Math.random() * Math.PI * 2,
              wobbleAmp: 18 + Math.random() * 14,
              size: (idx === 0 ? 14 : 11) + Math.random() * 13,
              life: 0.54 + Math.random() * 0.38,
              maxLife: 0.92,
            });
          }

          const sparks = idx === 0 ? Math.round(14 * Math.max(1, s)) : Math.round(5 * Math.max(1, s));
          for (let i = 0; i < sparks; i++) {
            const fan = (Math.random() - 0.5) * 1.3;
            const spd = 135 + Math.random() * 185;
            particles.push({
              kind: i % 3 === 0 ? 'sparkle' : 'droplet',
              x: tx + (Math.random() - 0.5) * 18,
              y: ty + 6,
              vx: Math.sin(fan) * spd * 0.62,
              vy: -Math.cos(fan) * spd,
              gravity: 340,
              drag: 0.96,
              size: 3.6 + Math.random() * 4.8,
              color: isAzure
                ? (i % 3 === 0 ? '#e0f2fe' : i % 3 === 1 ? '#38bdf8' : '#2563eb')
                : isJade
                ? (i % 3 === 0 ? '#fef08a' : i % 3 === 1 ? '#34d399' : '#059669')
                : (i % 3 === 0 ? '#fef08a' : i % 3 === 1 ? '#f97316' : '#dc2626'),
              life: 0.64 + Math.random() * 0.42,
              maxLife: 1.06,
            });
          }
        }, 90);
      }, m.delay);
    });
  }

  // Single plunging Phoenix Meteor for Lưu Tinh Vũ spread/chain hits on other moles!
  function spawnPhoenixSpreadMeteor(x, y, s = 0.95, styleOverride = null) {
    const style = ['crimson', 'azure', 'jade'].includes(styleOverride)
      ? styleOverride
      : currentPhoenixStyle;
    const isAzure = style === 'azure';
    const isJade = style === 'jade';
    const dir = Math.random() > 0.5 ? 1 : -1;
    shockwaves.push({
      x,
      y,
      startDx: dir * 74 * s,
      startDy: -138 * s,
      meteorSize: 13.5 * Math.max(0.8, s),
      life: 0.22,
      maxLife: 0.22,
      kind: 'meteor_strike',
      style,
    });
    setTimeout(() => {
      spawnImpactFlash(
        x,
        y + 4,
        74 * s,
        isAzure ? 'rgba(224, 242, 254, 0.92)' : isJade ? 'rgba(209, 250, 229, 0.92)' : 'rgba(254, 240, 138, 0.92)',
        isAzure ? 'rgba(29, 78, 216, 0)' : isJade ? 'rgba(5, 150, 105, 0)' : 'rgba(220, 38, 38, 0)',
        0.3
      );
      shockwaves.push({
        x,
        y: y + 8,
        radius: 10,
        maxRadius: 72 * s,
        life: 0.38,
        maxLife: 0.38,
        kind: 'ground_eruption',
        style,
      });
      for (let i = 0; i < 10; i++) {
        const fan = (Math.random() - 0.5) * 0.9;
        const upSpd = 110 + Math.random() * 145;
        particles.push({
          kind: 'flame',
          style,
          x: x + (Math.random() - 0.5) * 20 * s,
          y: y + 8,
          vx: Math.sin(fan) * upSpd * 0.48,
          vy: -Math.cos(fan) * upSpd,
          gravity: -26,
          drag: 0.94,
          wobblePhase: Math.random() * Math.PI * 2,
          wobbleAmp: 16 + Math.random() * 12,
          size: 11 + Math.random() * 10,
          life: 0.46 + Math.random() * 0.3,
          maxLife: 0.76,
        });
      }
      for (let i = 0; i < 10; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 90 + Math.random() * 135;
        particles.push({
          kind: i % 2 === 0 ? 'sparkle' : 'droplet',
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 35,
          gravity: 260,
          drag: 0.95,
          size: 3.5 + Math.random() * 4.5,
          color: isAzure
            ? (i % 2 === 0 ? '#e0f2fe' : '#38bdf8')
            : isJade
            ? (i % 2 === 0 ? '#fef08a' : '#34d399')
            : (i % 2 === 0 ? '#fef08a' : '#f97316'),
          life: 0.5 + Math.random() * 0.28,
          maxLife: 0.78,
        });
      }
    }, 85);
  }

  function spawnPhoenixWingsRebirth(x, y, s, style = 'crimson') {
    const isAzure = style === 'azure';
    const isJade = style === 'jade';
    spawnImpactFlash(
      x,
      y - 10,
      132 * s,
      isAzure ? 'rgba(224, 242, 254, 0.98)' : isJade ? 'rgba(209, 250, 229, 0.98)' : 'rgba(254, 249, 195, 0.98)',
      isAzure ? 'rgba(29, 78, 216, 0)' : isJade ? 'rgba(5, 150, 105, 0)' : 'rgba(220, 38, 38, 0)',
      0.5
    );
    // Mythic Ascending Phoenix (giant 5-layer wings + crown crest + 3 flowing tail plumes + skyward light pillar — NO circle ring!)
    shockwaves.push({
      x,
      y,
      radius: 22,
      maxRadius: 158 * s,
      life: 0.84,
      maxLife: 0.84,
      kind: 'phoenix_wings_rebirth',
      style,
    });

    // 28 fluttering Phoenix Feathers sweeping gracefully out from both wings & ascending!
    const featherCount = Math.round(28 * Math.max(1, s));
    const featherPalette = isAzure
      ? ['#ffffff', '#e0f2fe', '#7dd3fc', '#38bdf8', '#2563eb']
      : isJade
      ? ['#ffffff', '#fef08a', '#a7f3d0', '#34d399', '#059669']
      : ['#ffffff', '#fef08a', '#facc15', '#f97316', '#dc2626'];
    for (let i = 0; i < featherCount; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const spread = 16 + Math.random() * 98 * s;
      particles.push({
        kind: 'feather',
        x: x + side * spread * 0.45,
        y: y + (Math.random() - 0.5) * 34,
        vx: side * (55 + Math.random() * 120),
        vy: -(75 + Math.random() * 155),
        gravity: 38,
        drag: 0.955,
        size: 12 + Math.random() * 12,
        rot: side * (0.35 + Math.random() * 0.9),
        vrot: side * (1.8 + Math.random() * 3.5),
        color: featherPalette[i % featherPalette.length],
        life: 0.74 + Math.random() * 0.44,
        maxLife: 1.18,
      });
    }

    // 36 radiant celestial/solar starlight embers ascending skyward
    const sparkCount = Math.round(36 * Math.max(1, s));
    for (let i = 0; i < sparkCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 60 + Math.random() * 175;
      particles.push({
        kind: i % 2 === 0 ? 'cosmic_star' : 'sparkle',
        x: x + (Math.random() - 0.5) * 42 * s,
        y: y + (Math.random() - 0.5) * 28,
        vx: Math.cos(ang) * spd * 0.75,
        vy: Math.sin(ang) * spd * 0.65 - 85,
        gravity: -22,
        drag: 0.945,
        size: 5.5 + Math.random() * 7.5,
        twinkle: Math.random() * Math.PI * 2,
        color: isAzure
          ? (i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#bae6fd' : '#38bdf8')
          : isJade
          ? (i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#fef08a' : '#34d399')
          : (i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#fef08a' : '#fb923c'),
        life: 0.72 + Math.random() * 0.46,
        maxLife: 1.18,
      });
    }
  }

  // 10. Cosmic Hammer (2200 - Ultimate!): triggers unlocked cosmic ultimate!
  //     (1) 'galaxy'    -> Thiên Hà Quỹ Đạo
  //     (2) 'blackhole' -> Hố Đen Gargantua
  //     (3) 'supernova' -> Siêu Tân Tinh Bùng Nổ
  function spawnCosmicEffect(x, y, s, styleOverride = null, skillKey = null) {
    const style = ['indigo', 'obsidian', 'solar'].includes(styleOverride)
      ? styleOverride
      : currentCosmicStyle;
    const cs = s * 0.7; // -30% overall scale so Cosmic ultimates stay crisp without covering the screen
    let chosen = 'galaxy';
    if (Array.isArray(skillKey) && skillKey.length > 0) {
      chosen = skillKey[Math.floor(Math.random() * skillKey.length)];
    } else if (typeof skillKey === 'string') {
      chosen = skillKey;
    } else {
      const all = ['galaxy', 'blackhole', 'supernova'];
      chosen = all[Math.floor(Math.random() * all.length)];
    }
    if (chosen === 'blackhole') {
      spawnCosmicBlackHole(x, y, cs, style);
    } else if (chosen === 'supernova') {
      spawnCosmicSupernova(x, y, cs, style);
    } else {
      spawnCosmicGalaxy(x, y, cs, style);
    }
  }

  // Combat Skill Visual Helpers: chain beam + targeted burst
  function spawnSkillLinkBeam(x1, y1, x2, y2, color = '#facc15', beamStyle = 'lightning') {
    shockwaves.push({
      x: x1,
      y: y1,
      dx: x2 - x1,
      dy: y2 - y1,
      color,
      beamStyle,
      seed: Math.random() * 100,
      radius: 10,
      maxRadius: 40,
      life: beamStyle === 'blackhole' ? 0.44 : 0.36,
      maxLife: beamStyle === 'blackhole' ? 0.44 : 0.36,
      kind: 'skill_beam',
    });
    if (beamStyle === 'blackhole') {
      // Spawn spaghettified starlight streams being violently sucked from (x1, y1) into (x2, y2)!
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      const tx = -uy;
      const ty = ux;
      for (let i = 0; i < 6; i++) {
        const spread = (Math.random() - 0.5) * 26;
        particles.push({
          kind: 'suction_streak',
          x: x1 + tx * spread,
          y: y1 + ty * spread,
          vx: ux * (140 + Math.random() * 120) + tx * (55 + Math.random() * 65),
          vy: uy * (140 + Math.random() * 120) + ty * (55 + Math.random() * 65),
          suctionX: x2,
          suctionY: y2,
          suctionStrength: 960 + Math.random() * 420,
          swirlStrength: 220 + Math.random() * 140,
          suctionKillR: 16,
          drag: 0.985,
          size: 10 + Math.random() * 9,
          color: i % 2 === 0 ? '#fef08a' : color,
          life: 0.52 + Math.random() * 0.22,
          maxLife: 0.74,
        });
      }
    }
    spawnSkillBurst(x2, y2, color, beamStyle);
  }

  function spawnSkillBurst(x, y, color = '#facc15', burstStyle = 'spark') {
    spawnImpactFlash(x, y, 56, 'rgba(255, 255, 255, 0.85)', 'rgba(255, 255, 255, 0)', 0.24);
    shockwaves.push({
      x,
      y,
      radius: 8,
      maxRadius: burstStyle === 'freeze' ? 68 : 60,
      color,
      lineWidth: 4.5,
      life: 0.38,
      maxLife: 0.38,
      kind: 'ring',
    });
    const count = burstStyle === 'freeze' ? 10 : 12;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
      const spd = 75 + Math.random() * 115;
      particles.push({
        kind: burstStyle === 'freeze' ? 'snowflake' : i % 2 === 0 ? 'sparkle' : 'star',
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        gravity: burstStyle === 'freeze' ? 40 : 120,
        drag: 0.94,
        size: 5 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 6,
        color: i % 3 === 0 ? '#ffffff' : color,
        life: 0.45 + Math.random() * 0.28,
        maxLife: 0.73,
      });
    }
  }

  function spawnCosmicGalaxy(x, y, s, style = 'indigo') {
    const isObsidian = style === 'obsidian';
    const isSolar = style === 'solar';
    spawnImpactFlash(
      x, y, 118 * s,
      isSolar ? 'rgba(255, 255, 255, 0.94)' : isObsidian ? 'rgba(254, 243, 199, 0.74)' : 'rgba(254, 240, 138, 0.68)',
      isSolar ? 'rgba(56, 189, 248, 0)' : isObsidian ? 'rgba(15, 23, 42, 0)' : 'rgba(30, 27, 75, 0)',
      0.42
    );
    shockwaves.push({
      x, y, radius: 18, maxRadius: 168 * s,
      life: 0.98, maxLife: 0.98, kind: 'galaxy_ring', style,
      seed: Math.random() * 100,
    });

    // Celestial Astrolabe: crisp starlight ticks bursting along the outer rim
    const rayColors = isSolar
      ? ['#ffffff', '#fde047', '#38bdf8', '#fbbf24']
      : isObsidian
      ? ['#fef08a', '#f59e0b', '#ffffff']
      : ['#fef08a', '#a78bfa', '#38bdf8', '#ffffff'];
    for (let i = 0; i < 12; i++) {
      const ang = (Math.PI * 2 * i) / 12;
      const spd = (135 + Math.random() * 95) * 0.7;
      particles.push({
        kind: 'prism_ray',
        x: x + Math.cos(ang) * 28 * s,
        y: y + Math.sin(ang) * 28 * s,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: 0,
        drag: 0.938,
        size: (14 + Math.random() * 10) * 0.75,
        rot: ang,
        color: rayColors[i % rayColors.length],
        life: 0.54 + Math.random() * 0.28,
        maxLife: 0.82,
      });
    }

    const starColors = isSolar
      ? ['#ffffff', '#fef08a', '#bae6fd', '#38bdf8', '#fbbf24']
      : isObsidian
      ? ['#fef08a', '#ffffff', '#fbbf24', '#fed7aa', '#f59e0b']
      : ['#fef08a', '#ffffff', '#c4b5fd', '#7dd3fc', '#fde047'];
    const count = Math.round(30 * Math.max(1, s));
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (65 + Math.random() * 195) * 0.7;
      particles.push({
        kind: i % 3 === 0 ? 'star' : 'cosmic_star',
        x: x + Math.cos(ang) * 14 * s,
        y: y + Math.sin(ang) * 14 * s,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: 4,
        drag: 0.94,
        size: (4.8 + Math.random() * 8.2) * 0.75,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 6.5,
        twinkle: Math.random() * Math.PI * 2,
        color: starColors[i % starColors.length],
        life: 0.85 + Math.random() * 0.5,
        maxLife: 1.35,
      });
    }
  }

  function spawnCosmicBlackHole(x, y, s, style = 'indigo') {
    const isObsidian = style === 'obsidian';
    const isSolar = style === 'solar';
    spawnImpactFlash(
      x, y, 126 * s,
      isSolar ? 'rgba(255, 255, 255, 0.95)' : isObsidian ? 'rgba(254, 240, 138, 0.85)' : 'rgba(233, 213, 255, 0.82)',
      isSolar ? 'rgba(56, 189, 248, 0)' : isObsidian ? 'rgba(15, 23, 42, 0)' : 'rgba(30, 27, 75, 0)',
      0.5
    );
    shockwaves.push({
      x, y, radius: 22, maxRadius: 158 * s,
      life: 0.98, maxLife: 0.98, kind: 'black_hole', style,
    });

    const haloColors = isSolar
      ? ['rgba(224, 242, 254, 0.56)', 'rgba(56, 189, 248, 0.42)', 'rgba(251, 191, 36, 0.36)']
      : isObsidian
      ? ['rgba(15, 23, 42, 0.58)', 'rgba(120, 53, 15, 0.44)', 'rgba(245, 158, 11, 0.34)']
      : ['rgba(15, 23, 42, 0.54)', 'rgba(88, 28, 135, 0.44)', 'rgba(245, 158, 11, 0.30)'];
    // 12 dark-cosmic nebula clouds being actively sucked inward into the Singularity
    for (let i = 0; i < 12; i++) {
      const ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.25;
      const dist = (82 + Math.random() * 76) * s;
      const tx = -Math.sin(ang);
      const ty = Math.cos(ang);
      particles.push({
        kind: 'nebula',
        x: x + Math.cos(ang) * dist,
        y: y + Math.sin(ang) * dist * 0.72,
        vx: -Math.cos(ang) * 48 + tx * 42,
        vy: -Math.sin(ang) * 40 + ty * 34,
        suctionX: x,
        suctionY: y,
        suctionStrength: 420,
        swirlStrength: 170,
        suctionKillR: 16 * s,
        drag: 0.96,
        size: (22 + Math.random() * 22) * 0.72,
        color: haloColors[i % haloColors.length],
        life: 0.82 + Math.random() * 0.32,
        maxLife: 1.14,
      });
    }

    const spawnSuctionWave = (waveScale, countBase) => {
      const streakCount = Math.round(countBase * Math.max(1, s));
      const streakCols = isSolar
        ? ['#ffffff', '#fef08a', '#38bdf8', '#fbbf24']
        : isObsidian
        ? ['#fef08a', '#fb923c', '#ffffff', '#f59e0b']
        : ['#fef08a', '#c084fc', '#38bdf8', '#ffffff'];
      for (let i = 0; i < streakCount; i++) {
        const ang = (Math.PI * 2 * i) / streakCount + (Math.random() - 0.5) * 0.24;
        const dist = (115 + Math.random() * 115) * s * waveScale;
        const px = x + Math.cos(ang) * dist;
        const py = y + Math.sin(ang) * dist;
        const tangentX = -Math.sin(ang);
        const tangentY = Math.cos(ang);
        const inwardX = -Math.cos(ang);
        const inwardY = -Math.sin(ang);
        const initSpd = (95 + Math.random() * 85) * 0.72;
        particles.push({
          kind: 'suction_streak',
          x: px,
          y: py,
          vx: (inwardX * 0.55 + tangentX * 0.84) * initSpd,
          vy: (inwardY * 0.55 + tangentY * 0.84) * initSpd,
          suctionX: x,
          suctionY: y,
          suctionStrength: 880 + Math.random() * 440,
          swirlStrength: 240 + Math.random() * 160,
          suctionKillR: 18 * s,
          gravity: 0,
          drag: 0.985,
          size: (9 + Math.random() * 10) * 0.75,
          color: streakCols[i % streakCols.length],
          life: 0.78 + Math.random() * 0.26,
          maxLife: 1.04,
        });
      }

      // Cosmic stars & debris spiraling down into the event horizon
      const moteCount = Math.round((countBase * 0.78) * Math.max(1, s));
      for (let i = 0; i < moteCount; i++) {
        const ang = (Math.PI * 2 * i) / moteCount + Math.random() * 0.35;
        const dist = (100 + Math.random() * 110) * s * waveScale;
        const px = x + Math.cos(ang) * dist;
        const py = y + Math.sin(ang) * dist;
        const tangentX = -Math.sin(ang);
        const tangentY = Math.cos(ang);
        const inwardX = -Math.cos(ang);
        const inwardY = -Math.sin(ang);
        const initSpd = (75 + Math.random() * 90) * 0.72;
        particles.push({
          kind: i % 3 === 0 ? 'star' : i % 3 === 1 ? 'cosmic_star' : 'sparkle',
          x: px,
          y: py,
          vx: (inwardX * 0.45 + tangentX * 0.88) * initSpd,
          vy: (inwardY * 0.45 + tangentY * 0.88) * initSpd,
          suctionX: x,
          suctionY: y,
          suctionStrength: 740 + Math.random() * 360,
          swirlStrength: 260 + Math.random() * 140,
          suctionKillR: 17 * s,
          gravity: 0,
          drag: 0.982,
          size: (5 + Math.random() * 7.5) * 0.75,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 10,
          twinkle: Math.random() * Math.PI * 2,
          color: i % 3 === 0 ? '#fef08a' : i % 3 === 1 ? (isSolar ? '#38bdf8' : isObsidian ? '#f59e0b' : '#c4b5fd') : '#ffffff',
          life: 0.82 + Math.random() * 0.26,
          maxLife: 1.08,
        });
      }
    };

    // Wave 1 immediate pull + Wave 2 continuous gravitational devouring!
    spawnSuctionWave(1.0, 28);
    setTimeout(() => {
      spawnSuctionWave(1.12, 20);
    }, 155);
  }

  function spawnCosmicSupernova(x, y, s, style = 'indigo') {
    const isObsidian = style === 'obsidian';
    const isSolar = style === 'solar';
    // Stage 0: Blinding core flash
    spawnImpactFlash(
      x, y, 172 * s,
      'rgba(255, 255, 255, 0.98)',
      isSolar ? 'rgba(56, 189, 248, 0)' : isObsidian ? 'rgba(234, 88, 12, 0)' : 'rgba(139, 92, 246, 0)',
      0.54
    );
    // Primary violent multi-stage detonation shockwave + twin gamma-ray pulsar jets
    shockwaves.push({
      x, y, radius: 14, maxRadius: 198 * s,
      beamAngle: (Math.random() - 0.5) * 0.65 - 0.42,
      seed: Math.random() * 100,
      life: 0.96, maxLife: 0.96, kind: 'supernova_pulsar', style,
    });

    const blastNebulaCols = isSolar
      ? [
          'rgba(255, 255, 255, 0.72)',
          'rgba(254, 240, 138, 0.62)',
          'rgba(186, 230, 253, 0.56)',
          'rgba(56, 189, 248, 0.48)',
          'rgba(251, 191, 36, 0.44)',
        ]
      : isObsidian
      ? [
          'rgba(254, 240, 138, 0.62)',
          'rgba(249, 115, 22, 0.54)',
          'rgba(220, 38, 38, 0.46)',
          'rgba(120, 53, 15, 0.42)',
          'rgba(15, 23, 42, 0.38)',
        ]
      : [
          'rgba(254, 240, 138, 0.60)',
          'rgba(244, 114, 182, 0.50)',
          'rgba(168, 85, 247, 0.48)',
          'rgba(56, 189, 248, 0.42)',
          'rgba(49, 46, 129, 0.40)',
        ];
    // 20 fast-expanding fiery supernova plasma clouds blasting outward
    for (let i = 0; i < 20; i++) {
      const ang = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.25;
      const spd = (125 + Math.random() * 185) * 0.7;
      particles.push({
        kind: 'nebula',
        x: x + Math.cos(ang) * 7,
        y: y + Math.sin(ang) * 7,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        drag: 0.93,
        size: (24 + Math.random() * 28) * 0.72,
        color: blastNebulaCols[i % blastNebulaCols.length],
        life: 0.68 + Math.random() * 0.42,
        maxLife: 1.1,
      });
    }

    const shrapnelCols = isSolar
      ? ['#ffffff', '#fef08a', '#bae6fd', '#38bdf8', '#fbbf24']
      : isObsidian
      ? ['#ffffff', '#fef08a', '#fb923c', '#f97316', '#fde047']
      : ['#ffffff', '#fef08a', '#f472b6', '#38bdf8', '#c084fc'];
    // 36 ultra-fast exploding supernova shrapnel comets blasting radially outward!
    const streakCount = Math.round(36 * Math.max(1, s));
    for (let i = 0; i < streakCount; i++) {
      const ang = (Math.PI * 2 * i) / streakCount + (Math.random() - 0.5) * 0.16;
      const spd = (260 + Math.random() * 310) * 0.7;
      particles.push({
        kind: 'blast_streak',
        x: x + Math.cos(ang) * 6,
        y: y + Math.sin(ang) * 6,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: 16,
        drag: 0.932,
        size: (14 + Math.random() * 16) * 0.75,
        color: shrapnelCols[i % shrapnelCols.length],
        life: 0.46 + Math.random() * 0.34,
        maxLife: 0.8,
      });
    }

    // 24 radiant prism shock shards
    const rayCount = Math.round(24 * Math.max(1, s));
    for (let i = 0; i < rayCount; i++) {
      const ang = (Math.PI * 2 * i) / rayCount + (Math.random() - 0.5) * 0.15;
      const spd = (165 + Math.random() * 215) * 0.7;
      particles.push({
        kind: 'prism_ray',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: 12,
        drag: 0.932,
        size: (20 + Math.random() * 18) * 0.75,
        rot: ang,
        color: shrapnelCols[i % shrapnelCols.length],
        life: 0.54 + Math.random() * 0.32,
        maxLife: 0.86,
      });
    }

    // 42 explosive cosmic sparks & stars
    const starCount = Math.round(42 * Math.max(1, s));
    for (let i = 0; i < starCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (95 + Math.random() * 265) * 0.7;
      particles.push({
        kind: i % 3 === 0 ? 'star' : 'cosmic_star',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: 10,
        drag: 0.934,
        size: (6.5 + Math.random() * 10) * 0.75,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 9,
        twinkle: Math.random() * Math.PI * 2,
        color: shrapnelCols[i % shrapnelCols.length],
        life: 0.78 + Math.random() * 0.48,
        maxLife: 1.26,
      });
    }

    // Stage 2 Delayed Detonation Shockwave Boom (+115ms) — makes the explosion truly roar!
    setTimeout(() => {
      spawnImpactFlash(
        x, y, 148 * s,
        isSolar ? 'rgba(255, 255, 255, 0.94)' : isObsidian ? 'rgba(254, 240, 138, 0.88)' : 'rgba(244, 114, 182, 0.84)',
        isSolar ? 'rgba(56, 189, 248, 0)' : isObsidian ? 'rgba(220, 38, 38, 0)' : 'rgba(99, 102, 241, 0)',
        0.38
      );
      shockwaves.push({
        x, y, radius: 14, maxRadius: 218 * s,
        seed: Math.random() * 100,
        life: 0.58, maxLife: 0.58, kind: 'supernova_blast_ring', style,
      });
      const wave2Count = Math.round(18 * Math.max(1, s));
      for (let i = 0; i < wave2Count; i++) {
        const ang = (Math.PI * 2 * i) / wave2Count + Math.random() * 0.25;
        const spd = (290 + Math.random() * 260) * 0.7;
        particles.push({
          kind: 'blast_streak',
          x: x + Math.cos(ang) * 10,
          y: y + Math.sin(ang) * 10,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          gravity: 12,
          drag: 0.935,
          size: (13 + Math.random() * 14) * 0.75,
          color: shrapnelCols[(i + 1) % shrapnelCols.length],
          life: 0.42 + Math.random() * 0.28,
          maxLife: 0.7,
        });
      }
    }, 115);
  }

  function spawnWrongHitEffect(x, y) {
    shockwaves.push({
      x, y, radius: 12, maxRadius: 72,
      color: '#ef4444', lineWidth: 6, life: 0.4, maxLife: 0.4, kind: 'ring',
    });
    for (let i = 0; i < 12; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 85 + Math.random() * 130;
      particles.push({
        kind: 'chip',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        gravity: 290,
        size: 6 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        vrot: 7,
        color: i % 2 === 0 ? '#ef4444' : '#fca5a5',
        life: 0.5 + Math.random() * 0.2,
        maxLife: 0.7,
      });
    }
  }

  // ==================== SHAPE HELPERS ====================
  function drawHeart(ctx, size) {
    const s = size * 0.5;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.7);
    ctx.bezierCurveTo(-s * 1.2, -s * 0.2, -s * 0.9, -s * 1.2, 0, -s * 0.45);
    ctx.bezierCurveTo(s * 0.9, -s * 1.2, s * 1.2, -s * 0.2, 0, s * 0.7);
    ctx.closePath();
    ctx.fill();
  }

  function drawStar(ctx, r, points = 5) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const rad = i % 2 === 0 ? r : r * 0.45;
      const ang = (i * Math.PI) / points - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    ctx.closePath();
    ctx.fill();
  }

  function drawSparkle4(ctx, r) {
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(r * 0.16, -r * 0.16, r, 0);
    ctx.quadraticCurveTo(r * 0.16, r * 0.16, 0, r);
    ctx.quadraticCurveTo(-r * 0.16, r * 0.16, -r, 0);
    ctx.quadraticCurveTo(-r * 0.16, -r * 0.16, 0, -r);
    ctx.closePath();
    ctx.fill();
  }

  function drawSakuraPetal(ctx, size) {
    ctx.beginPath();
    ctx.moveTo(0, size * 0.8);
    ctx.bezierCurveTo(-size * 0.85, size * 0.25, -size * 0.75, -size * 0.75, -size * 0.16, -size * 0.8);
    ctx.lineTo(0, -size * 0.52);
    ctx.lineTo(size * 0.16, -size * 0.8);
    ctx.bezierCurveTo(size * 0.75, -size * 0.75, size * 0.85, size * 0.25, 0, size * 0.8);
    ctx.closePath();
    ctx.fill();
  }

  function drawSakuraBloom(ctx, size) {
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / 5);
      ctx.beginPath();
      ctx.ellipse(0, -size * 0.48, size * 0.28, size * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.22, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawAutumnLeaf(ctx, s) {
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.quadraticCurveTo(s * 0.75, -s * 0.35, s * 0.55, s * 0.35);
    ctx.quadraticCurveTo(0, s * 0.85, 0, s);
    ctx.quadraticCurveTo(0, s * 0.85, -s * 0.55, s * 0.35);
    ctx.quadraticCurveTo(-s * 0.75, -s * 0.35, 0, -s);
    ctx.closePath();
    ctx.fill();
  }

  function drawSnowflake(ctx, r) {
    ctx.lineWidth = Math.max(1.6, r * 0.16);
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((Math.PI / 3) * i);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.moveTo(0, -r * 0.55);
      ctx.lineTo(-r * 0.3, -r * 0.82);
      ctx.moveTo(0, -r * 0.55);
      ctx.lineTo(r * 0.3, -r * 0.82);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawPhoenixFeather(ctx, s) {
    // Graceful tapered phoenix plume with glowing golden quill & notch
    ctx.beginPath();
    ctx.moveTo(0, s * 1.05);
    ctx.bezierCurveTo(-s * 0.62, s * 0.35, -s * 0.5, -s * 0.55, 0, -s * 1.1);
    ctx.bezierCurveTo(s * 0.5, -s * 0.55, s * 0.62, s * 0.35, 0, s * 1.05);
    ctx.closePath();
    ctx.fill();
    // Bright fiery inner vane
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.moveTo(0, s * 0.68);
    ctx.bezierCurveTo(-s * 0.32, s * 0.15, -s * 0.24, -s * 0.45, 0, -s * 0.85);
    ctx.bezierCurveTo(s * 0.24, -s * 0.45, s * 0.32, s * 0.15, 0, s * 0.68);
    ctx.closePath();
    ctx.fill();
    // Central glowing quill shaft
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(1.2, s * 0.1);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, s * 1.18);
    ctx.lineTo(0, -s * 0.72);
    ctx.stroke();
  }

  function drawFlameTongue(ctx, s, flicker, style = 'crimson') {
    const isAzure = style === 'azure';
    const isJade = style === 'jade';
    const isAmethyst = style === 'amethyst';
    const tipX = Math.sin(flicker) * s * 0.22;
    // Outer flame
    ctx.fillStyle = isAzure ? '#1d4ed8' : isJade ? '#059669' : isAmethyst ? '#7e22ce' : '#ef4444';
    ctx.beginPath();
    ctx.moveTo(0, s * 0.65);
    ctx.bezierCurveTo(-s * 0.68, s * 0.35, -s * 0.52, -s * 0.42, tipX, -s * 1.05);
    ctx.bezierCurveTo(s * 0.52, -s * 0.42, s * 0.68, s * 0.35, 0, s * 0.65);
    ctx.closePath();
    ctx.fill();
    // Middle flame
    ctx.fillStyle = isAzure ? '#38bdf8' : isJade ? '#34d399' : isAmethyst ? '#e879f9' : '#f97316';
    ctx.beginPath();
    ctx.moveTo(0, s * 0.54);
    ctx.bezierCurveTo(-s * 0.48, s * 0.26, -s * 0.36, -s * 0.26, tipX * 0.75, -s * 0.78);
    ctx.bezierCurveTo(s * 0.36, -s * 0.26, s * 0.48, s * 0.26, 0, s * 0.54);
    ctx.closePath();
    ctx.fill();
    // Hot core
    ctx.fillStyle = isAzure ? '#e0f2fe' : isJade ? '#fef9c3' : isAmethyst ? '#fae8ff' : '#fef08a';
    ctx.beginPath();
    ctx.moveTo(0, s * 0.42);
    ctx.bezierCurveTo(-s * 0.26, s * 0.18, -s * 0.18, -s * 0.12, tipX * 0.45, -s * 0.46);
    ctx.bezierCurveTo(s * 0.18, -s * 0.12, s * 0.26, s * 0.18, 0, s * 0.42);
    ctx.closePath();
    ctx.fill();
  }

  function drawIceShard(ctx, r) {
    // Razor-sharp elongated icicle spear (distinct from diamond gem!)
    ctx.beginPath();
    ctx.moveTo(r * 1.35, 0);
    ctx.lineTo(0, -r * 0.32);
    ctx.lineTo(-r * 0.95, 0);
    ctx.lineTo(0, r * 0.32);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  function drawMagmaRock(ctx, r, rockColor, lavaColor) {
    // Jagged dark obsidian volcanic boulder with glowing magma fracture vein!
    ctx.fillStyle = rockColor || '#292524';
    ctx.beginPath();
    ctx.moveTo(-r * 0.9, -r * 0.35);
    ctx.lineTo(-r * 0.2, -r * 0.95);
    ctx.lineTo(r * 0.75, -r * 0.55);
    ctx.lineTo(r * 0.95, r * 0.25);
    ctx.lineTo(r * 0.18, r * 0.88);
    ctx.lineTo(-r * 0.72, r * 0.58);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = lavaColor || '#f97316';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // Glowing internal lava fracture crack
    ctx.beginPath();
    ctx.moveTo(-r * 0.55, -r * 0.1);
    ctx.lineTo(0, r * 0.12);
    ctx.lineTo(r * 0.52, -r * 0.22);
    ctx.strokeStyle = '#fef9c3';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  function drawDiamondGem(ctx, r) {
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r * 0.82, -r * 0.16);
    ctx.lineTo(0, r);
    ctx.lineTo(-r * 0.82, -r * 0.16);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.62)';
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r * 0.38, -r * 0.16);
    ctx.lineTo(-r * 0.38, -r * 0.16);
    ctx.closePath();
    ctx.fill();
  }

  // ==================== MAIN RENDER LOOP ====================
  function loop(now) {
    if (document.hidden) {
      rafId = null;
      return;
    }

    const hasActiveFX =
      particles.length > 0 || shockwaves.length > 0 || floatTexts.length > 0;
    // Adaptive frame pacing: 60fps during active whack FX, ~26fps idle on mobile (~40fps desktop)
    // Prevents 120Hz ProMotion displays from burning double GPU/battery!
    const targetInterval = hasActiveFX
      ? 15.5
      : isMobileMode
      ? 36
      : 24;
    if (now - lastRenderTime < targetInterval) {
      rafId = requestAnimationFrame(loop);
      return;
    }

    const dt = Math.min(0.05, Math.max(0.004, (now - lastTime) / 1000));
    lastTime = now;
    lastRenderTime = now;

    if (ctx && canvas) {
      const w = logicalW;
      const h = logicalH;

      // Always wipe the entire physical backing buffer so zero trails can ever stick!
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      // 0. Atmospheric Light Rays / Volumetric Scenery Backdrop (Desktop only — mobile relies on crisp static SVG v4 backdrop to save GPU fillrate!)
      const secNow = now * 0.001;
      if (!isMobileMode && currentSeason === 'mucangchai') {
        // Warm golden morning sunbeams sweeping diagonally over the rice terraces
        ctx.save();
        for (let r = 0; r < 5; r++) {
          const sway = Math.sin(secNow * 0.55 + r * 1.1) * 28;
          const xTop = w * (0.62 + r * 0.1) + sway;
          const grad = ctx.createLinearGradient(xTop, 0, xTop - 280, h * 0.85);
          grad.addColorStop(0, 'rgba(254, 249, 195, 0.24)');
          grad.addColorStop(0.55, 'rgba(250, 204, 21, 0.09)');
          grad.addColorStop(1, 'rgba(250, 204, 21, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(xTop - 22, 0);
          ctx.lineTo(xTop + 34, 0);
          ctx.lineTo(xTop - 190, h * 0.88);
          ctx.lineTo(xTop - 320, h * 0.88);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      } else if (!isMobileMode && currentSeason === 'sahara') {
        // Blazing desert sun heat-haze aura + warm diagonal sand-glow sheen
        ctx.save();
        const pulse = 0.2 + 0.06 * Math.sin(secNow * 1.4);
        const sunX = w * 0.88;
        const sunY = 72;
        const sunGrad = ctx.createRadialGradient(sunX, sunY, 18, sunX, sunY, Math.max(w, h) * 0.55);
        sunGrad.addColorStop(0, `rgba(254, 240, 138, ${pulse + 0.12})`);
        sunGrad.addColorStop(0.4, `rgba(251, 146, 60, ${pulse * 0.65})`);
        sunGrad.addColorStop(1, 'rgba(234, 88, 12, 0)');
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      } else if (!isMobileMode && currentSeason === 'ocean') {
        // Shimmering underwater caustic god-rays pouring down from the surface
        ctx.save();
        for (let r = 0; r < 6; r++) {
          const sway = Math.sin(secNow * 0.9 + r * 1.25) * 34;
          const xTop = w * (0.1 + r * 0.16) + sway;
          const rayGrad = ctx.createLinearGradient(xTop, 0, xTop + 40, h * 0.86);
          rayGrad.addColorStop(0, 'rgba(186, 230, 253, 0.26)');
          rayGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.1)');
          rayGrad.addColorStop(1, 'rgba(14, 165, 233, 0)');
          ctx.fillStyle = rayGrad;
          ctx.beginPath();
          ctx.moveTo(xTop - 18, 0);
          ctx.lineTo(xTop + 26, 0);
          ctx.lineTo(xTop + 95, h * 0.9);
          ctx.lineTo(xTop - 45, h * 0.9);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      } else if (!isMobileMode && currentSeason === 'moon') {
        // Subtle cosmic nebula shimmer band across the deep lunar space sky
        ctx.save();
        const nebGrad = ctx.createRadialGradient(w * 0.28, h * 0.22, 10, w * 0.28, h * 0.22, w * 0.42);
        nebGrad.addColorStop(0, 'rgba(168, 85, 247, 0.22)');
        nebGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.1)');
        nebGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = nebGrad;
        ctx.fillRect(0, 0, w, h * 0.72);
        ctx.restore();
      }

      // 1. Seasonal Ambience (Summer butterflies, Spring petals, Autumn leaves, Winter snow, Grand 4 Sceneries)
      for (const a of ambientItems) {
        ctx.save();
        if (a.kind === 'butterfly' || a.kind === 'pollen') {
          a.phase += dt * (a.kind === 'butterfly' ? 3.2 : 1.1);
          a.x += Math.cos(a.phase * 0.5) * a.speed * dt + (a.kind === 'butterfly' ? 12 * dt : 5 * dt);
          a.y += Math.sin(a.phase) * a.speed * 0.6 * dt;
          if (a.x > w + 20) a.x = -20;
          if (a.y > h + 20) a.y = -20;
          if (a.y < -20) a.y = h + 20;

          ctx.translate(a.x, a.y);
          if (a.kind === 'butterfly') {
            const flap = Math.abs(Math.sin(a.phase * 3.5));
            ctx.fillStyle = a.color;
            ctx.globalAlpha = 0.72;
            ctx.beginPath();
            ctx.ellipse(-3, 0, 5 * flap + 1.5, 4, -0.3, 0, Math.PI * 2);
            ctx.ellipse(3, 0, 5 * flap + 1.5, 4, 0.3, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = '#fef9c3';
            ctx.globalAlpha = 0.35 + 0.25 * Math.sin(a.phase);
            ctx.beginPath();
            ctx.arc(0, 0, a.size, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (a.kind === 'ambient_ember') {
          a.phase += dt * 3.2;
          a.x += (a.vx + Math.sin(a.phase) * 18) * dt;
          a.y += a.vy * dt;
          if (a.y < -14) {
            a.y = h + 12;
            a.x = Math.random() * w;
          }
          if (a.x < -14) a.x = w + 10;
          if (a.x > w + 14) a.x = -10;
          ctx.translate(a.x, a.y);
          ctx.fillStyle = a.color;
          ctx.globalAlpha = 0.5 + 0.45 * Math.abs(Math.sin(a.phase));
          ctx.beginPath();
          ctx.arc(0, 0, a.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (a.kind === 'ambient_moon_star') {
          a.phase += dt * 2.6;
          ctx.translate(a.x, a.y);
          ctx.fillStyle = a.color;
          const tw = 0.4 + 0.6 * Math.abs(Math.sin(a.phase));
          ctx.globalAlpha = tw;
          drawSparkle4(ctx, a.size * (0.8 + 0.35 * tw));
        } else if (a.kind === 'ambient_shooting_star') {
          a.x += a.vx * dt;
          a.y += a.vy * dt;
          if (a.x > w + 160 || a.y > h * 0.76) {
            a.x = -100 - Math.random() * 280;
            a.y = Math.random() * (h * 0.36);
          }
          ctx.translate(a.x, a.y);
          const tailX = -96;
          const tailY = -38;
          const grad = ctx.createLinearGradient(0, 0, tailX, tailY);
          grad.addColorStop(0, '#ffffff');
          grad.addColorStop(0.35, a.color);
          grad.addColorStop(1, 'rgba(186, 230, 253, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = a.size;
          ctx.lineCap = 'round';
          ctx.globalAlpha = 0.92;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
          // Glowing meteor head
          ctx.fillStyle = '#ffffff';
          drawSparkle4(ctx, a.size * 2.2);
        } else if (a.kind === 'ambient_fish') {
          a.phase += dt * 4.5;
          a.x += a.vx * dt;
          a.y += Math.sin(a.phase * 0.6) * 14 * dt;
          if (a.dir > 0 && a.x > w + 40) a.x = -40;
          if (a.dir < 0 && a.x < -40) a.x = w + 40;
          ctx.translate(a.x, a.y);
          ctx.scale(a.dir, 1);
          ctx.globalAlpha = 0.62;
          ctx.fillStyle = a.color;
          const s = a.size;
          // Cute silhouette tropical fish body + wagging tail
          ctx.beginPath();
          ctx.ellipse(0, 0, s, s * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
          const wag = Math.sin(a.phase * 2.2) * s * 0.25;
          ctx.beginPath();
          ctx.moveTo(-s * 0.85, 0);
          ctx.lineTo(-s * 1.48, -s * 0.52 + wag);
          ctx.lineTo(-s * 1.48, s * 0.52 + wag);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(s * 0.45, -s * 0.1, s * 0.14, 0, Math.PI * 2);
          ctx.fill();
        } else if (a.kind === 'ambient_sand_ribbon') {
          a.phase += dt * 3.2;
          a.x += a.vx * dt;
          a.y += (a.vy + Math.sin(a.phase) * 14) * dt;
          if (a.x > w + a.size * 2) {
            a.x = -a.size * 2;
            a.y = Math.random() * h;
          }
          if (a.y > h + 40) a.y = -20;
          ctx.translate(a.x, a.y);
          const rGrad = ctx.createLinearGradient(-a.size, 0, a.size, 0);
          rGrad.addColorStop(0, 'rgba(253, 230, 138, 0)');
          rGrad.addColorStop(0.5, 'rgba(254, 243, 199, 0.42)');
          rGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
          ctx.strokeStyle = rGrad;
          ctx.lineWidth = 4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-a.size, -8);
          ctx.quadraticCurveTo(0, 10 * Math.sin(a.phase), a.size, 12);
          ctx.stroke();
        } else {
          a.phase += dt * 2.1;
          a.x += (a.vx + Math.sin(a.phase) * (a.kind === 'ambient_sand' ? 8 : 24)) * dt;
          a.y += a.vy * dt;
          a.rot += a.vrot * dt;
          if (a.vy >= 0 && a.y > h + 24) {
            a.y = -18;
            a.x = Math.random() * w;
          } else if (a.vy < 0 && a.y < -24) {
            a.y = h + 18;
            a.x = Math.random() * w;
          }
          if (a.x > w + 24) a.x = -18;
          if (a.x < -24) a.x = w + 18;

          ctx.translate(a.x, a.y);
          ctx.rotate(a.rot);
          if (a.kind === 'ambient_petal') {
            ctx.fillStyle = a.color;
            ctx.globalAlpha = 0.78;
            drawSakuraPetal(ctx, a.size);
          } else if (a.kind === 'ambient_leaf') {
            ctx.fillStyle = a.color;
            ctx.globalAlpha = 0.82;
            drawAutumnLeaf(ctx, a.size);
          } else if (a.kind === 'ambient_snow') {
            ctx.strokeStyle = a.color;
            ctx.globalAlpha = 0.82;
            drawSnowflake(ctx, a.size);
          } else if (a.kind === 'ambient_rice_grain') {
            ctx.fillStyle = a.color;
            ctx.globalAlpha = 0.86;
            ctx.beginPath();
            ctx.ellipse(0, 0, a.size * 1.15, a.size * 0.45, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.globalAlpha = 0.55;
            ctx.beginPath();
            ctx.ellipse(-a.size * 0.25, -a.size * 0.1, a.size * 0.4, a.size * 0.14, 0, 0, Math.PI * 2);
            ctx.fill();
          } else if (a.kind === 'ambient_rice_glint') {
            ctx.fillStyle = a.color;
            ctx.globalAlpha = 0.52 + 0.45 * Math.sin(a.phase * 1.8);
            drawSparkle4(ctx, a.size);
          } else if (a.kind === 'ambient_sand') {
            ctx.fillStyle = a.color;
            ctx.globalAlpha = 0.58;
            ctx.beginPath();
            ctx.ellipse(0, 0, a.size * 3.2, a.size * 0.72, 0.16, 0, Math.PI * 2);
            ctx.fill();
          } else if (a.kind === 'ambient_moon_dust') {
            ctx.fillStyle = '#e2e8f0';
            ctx.globalAlpha = 0.45 + 0.3 * Math.sin(a.phase);
            ctx.beginPath();
            ctx.arc(0, 0, a.size, 0, Math.PI * 2);
            ctx.fill();
          } else if (a.kind === 'ambient_ocean_bubble') {
            ctx.globalAlpha = 0.72;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(0, 0, a.size, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = 'rgba(224, 242, 254, 0.34)';
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(-a.size * 0.32, -a.size * 0.32, a.size * 0.24, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // 2. Shockwaves, Flashes, Lightning, Rainbow Arcs, Fire & Galaxy Rings
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const s = shockwaves[i];
        s.life -= dt;
        if (s.life <= 0) {
          shockwaves.splice(i, 1);
          continue;
        }
        const prog = 1 - s.life / s.maxLife;
        const alpha = Math.max(0, 1 - prog);
        const rad = (s.radius || 10) + ((s.maxRadius || 100) - (s.radius || 10)) * (1 - Math.pow(1 - prog, 2.5));

        ctx.save();
        ctx.translate(s.x, s.y);

        if (s.kind === 'impact_flash') {
          const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, rad);
          grad.addColorStop(0, s.colorInner);
          grad.addColorStop(1, s.colorOuter);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, Math.PI * 2);
          ctx.fill();
        } else if (s.kind === 'rainbow_arc') {
          if (s.style === 'aurora') {
            // Cực Quang: Undulating sinusoidal Northern Lights ribbon curtains + polar star crest!
            const bands = ['#0f766e', '#14b8a6', '#2dd4bf', '#38bdf8', '#818cf8', '#c084fc'];
            bands.forEach((col, idx) => {
              const baseY = 12 - idx * 8.5;
              const span = rad * (1.12 - idx * 0.04);
              ctx.beginPath();
              for (let k = 0; k <= 24; k++) {
                const t = (k / 24) * 2 - 1;
                const px = t * span;
                const arch = Math.cos(t * Math.PI * 0.5) * (rad * 0.85 - idx * 5);
                const wave = Math.sin(t * 5.5 + prog * 7 + idx * 0.7) * 9;
                const py = baseY - arch + wave;
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.strokeStyle = col;
              ctx.globalAlpha = alpha * 0.86;
              ctx.lineWidth = 7.2;
              ctx.lineCap = 'round';
              ctx.stroke();
            });
            // Crisp 4-point Polar Star at peak
            ctx.fillStyle = '#fef08a';
            ctx.globalAlpha = alpha;
            ctx.save();
            ctx.translate(0, -rad * 0.78);
            drawSparkle4(ctx, 18);
            ctx.restore();
          } else if (s.style === 'sunset') {
            // Hoàng Hôn: Bold fan sun-rays + glowing half-sun horizon!
            ctx.save();
            ctx.translate(0, 14);
            for (let r = 0; r < 9; r++) {
              const ang = Math.PI + ((r + 0.5) / 9) * Math.PI;
              const len = r % 2 === 0 ? rad * 1.18 : rad * 0.88;
              ctx.fillStyle = r % 2 === 0 ? '#fde047' : '#fb923c';
              ctx.globalAlpha = alpha * 0.78;
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.lineTo(Math.cos(ang - 0.08) * len, Math.sin(ang - 0.08) * len);
              ctx.lineTo(Math.cos(ang + 0.08) * len, Math.sin(ang + 0.08) * len);
              ctx.closePath();
              ctx.fill();
            }
            const sunGrad = ctx.createRadialGradient(0, 0, 6, 0, 0, rad * 0.62);
            sunGrad.addColorStop(0, '#fef9c3');
            sunGrad.addColorStop(0.5, '#fb923c');
            sunGrad.addColorStop(0.85, '#f43f5e');
            sunGrad.addColorStop(1, '#7e22ce');
            ctx.globalAlpha = alpha * 0.94;
            ctx.fillStyle = sunGrad;
            ctx.beginPath();
            ctx.arc(0, 0, rad * 0.62, Math.PI, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.restore();
          } else {
            const bands = ['#fb7185', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#818cf8', '#e879f9'];
            bands.forEach((col, idx) => {
              const br = rad - idx * 6.8;
              if (br > 5) {
                ctx.beginPath();
                ctx.arc(0, 12, br, Math.PI * 1.03, Math.PI * 1.97);
                ctx.strokeStyle = col;
                ctx.globalAlpha = alpha * 0.88;
                ctx.lineWidth = 6.6;
                ctx.lineCap = 'round';
                ctx.stroke();
              }
            });
          }
        } else if (s.kind === 'galaxy_ring') {
          // Cosmic Ultimate #1: Celestial Astrolabe & Constellations + 6 Crisp Orbiting 3D Planets
          const isObs = s.style === 'obsidian';
          const isSolar = s.style === 'solar';
          const bAlpha = alpha * 0.96;
          const astroGold = isSolar ? '#f59e0b' : isObs ? '#f59e0b' : '#eab308';
          const astroAccent = isSolar ? '#38bdf8' : isObs ? '#fed7aa' : '#6366f1';
          const astroBright = isSolar ? '#ffffff' : isObs ? '#fef08a' : '#38bdf8';

          // 1. Outer Rotating Precision Astrolabe Compass Dial (36 degree ticks + 12 zodiac diamond pips)
          ctx.save();
          ctx.rotate(prog * 0.52);
          const outerR = rad * 1.06;

          ctx.beginPath();
          ctx.arc(0, 0, outerR, 0, Math.PI * 2);
          ctx.strokeStyle = astroGold;
          ctx.globalAlpha = bAlpha * 0.92;
          ctx.lineWidth = 2.6;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, outerR * 0.93, 0, Math.PI * 2);
          ctx.strokeStyle = astroAccent;
          ctx.globalAlpha = bAlpha * 0.72;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          for (let t = 0; t < 36; t++) {
            const ang = (Math.PI * 2 * t) / 36;
            const isMajor = t % 3 === 0;
            const rIn = outerR * (isMajor ? 0.89 : 0.94);
            const rOut = outerR * (isMajor ? 1.04 : 1.0);
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * rIn, Math.sin(ang) * rIn);
            ctx.lineTo(Math.cos(ang) * rOut, Math.sin(ang) * rOut);
            ctx.strokeStyle = isMajor ? '#fef08a' : astroGold;
            ctx.globalAlpha = bAlpha * (isMajor ? 0.95 : 0.65);
            ctx.lineWidth = isMajor ? 2.4 : 1.3;
            ctx.stroke();

            if (isMajor) {
              const px = Math.cos(ang) * (outerR * 1.08);
              const py = Math.sin(ang) * (outerR * 1.08);
              ctx.save();
              ctx.translate(px, py);
              ctx.rotate(ang);
              ctx.fillStyle = t % 9 === 0 ? '#ffffff' : '#fde047';
              ctx.globalAlpha = bAlpha * 0.96;
              const dSize = t % 9 === 0 ? 5.2 : 3.2;
              ctx.beginPath();
              ctx.moveTo(dSize, 0);
              ctx.lineTo(0, dSize * 0.55);
              ctx.lineTo(-dSize, 0);
              ctx.lineTo(0, -dSize * 0.55);
              ctx.closePath();
              ctx.fill();
              ctx.restore();
            }
          }
          ctx.restore();

          // 2. Counter-rotating Inner Dashed Celestial Dial + 4 Cardinal Pointers
          ctx.save();
          ctx.rotate(-prog * 0.88);
          const midR = rad * 0.82;
          ctx.beginPath();
          ctx.arc(0, 0, midR, 0, Math.PI * 2);
          ctx.strokeStyle = astroBright;
          ctx.globalAlpha = bAlpha * 0.7;
          ctx.lineWidth = 2;
          ctx.setLineDash([10, 8]);
          ctx.stroke();
          ctx.setLineDash([]);

          for (let c = 0; c < 4; c++) {
            const ang = (Math.PI * c) / 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * midR * 0.88, Math.sin(ang) * midR * 0.88);
            ctx.lineTo(Math.cos(ang) * midR * 1.14, Math.sin(ang) * midR * 1.14);
            ctx.strokeStyle = '#fef08a';
            ctx.globalAlpha = bAlpha * 0.88;
            ctx.lineWidth = 2.4;
            ctx.stroke();
          }
          if (isObs) {
            // Hắc Tinh: 4 sharp void-eclipse cardinal blade spikes!
            ctx.fillStyle = '#090314';
            ctx.strokeStyle = '#f0abfc';
            ctx.lineWidth = 2;
            ctx.globalAlpha = bAlpha * 0.94;
            for (let c = 0; c < 4; c++) {
              ctx.save();
              ctx.rotate((Math.PI * c) / 2 + Math.PI / 4);
              ctx.beginPath();
              ctx.moveTo(midR * 0.62, -7);
              ctx.lineTo(midR * 1.42, 0);
              ctx.lineTo(midR * 0.62, 7);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
              ctx.restore();
            }
          } else if (isSolar) {
            // Nhật Tinh: 12-ray golden solar compass spikes around the astrolabe!
            ctx.fillStyle = '#fde047';
            ctx.strokeStyle = '#f97316';
            ctx.lineWidth = 1.4;
            ctx.globalAlpha = bAlpha * 0.92;
            for (let r = 0; r < 12; r++) {
              ctx.save();
              ctx.rotate((Math.PI * r) / 6);
              const tip = r % 2 === 0 ? midR * 1.38 : midR * 1.18;
              ctx.beginPath();
              ctx.moveTo(midR * 0.92, -5);
              ctx.lineTo(tip, 0);
              ctx.lineTo(midR * 0.92, 5);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
              ctx.restore();
            }
          }
          ctx.restore();

          // 3. Glowing Constellation Network (twin celestial constellations)
          ctx.save();
          ctx.rotate(prog * 0.22);
          const constPts = [
            { a: -2.55, r: 0.98 },
            { a: -2.02, r: 0.78 },
            { a: -1.38, r: 0.94 },
            { a: -0.78, r: 0.72 },
            { a: 0.42, r: 0.96 },
            { a: 1.08, r: 0.79 },
            { a: 1.78, r: 0.95 },
            { a: 2.38, r: 0.76 },
          ];
          const constEdges = [
            [0, 1], [1, 2], [2, 3],
            [4, 5], [5, 6], [6, 7],
          ];
          ctx.strokeStyle = isSolar ? '#ffffff' : isObs ? '#fde68a' : '#7dd3fc';
          ctx.globalAlpha = bAlpha * 0.78;
          ctx.lineWidth = 1.9;
          constEdges.forEach(([i1, i2]) => {
            const p1 = constPts[i1];
            const p2 = constPts[i2];
            ctx.beginPath();
            ctx.moveTo(Math.cos(p1.a) * rad * p1.r, Math.sin(p1.a) * rad * p1.r);
            ctx.lineTo(Math.cos(p2.a) * rad * p2.r, Math.sin(p2.a) * rad * p2.r);
            ctx.stroke();
          });
          constPts.forEach((pt, idx) => {
            const sx = Math.cos(pt.a) * rad * pt.r;
            const sy = Math.sin(pt.a) * rad * pt.r;
            ctx.save();
            ctx.translate(sx, sy);
            ctx.globalAlpha = Math.min(1, bAlpha * 1.1);
            ctx.fillStyle = idx % 2 === 0 ? '#ffffff' : '#fef08a';
            drawSparkle4(ctx, idx % 2 === 0 ? 7.5 : 5.5);
            ctx.restore();
          });
          ctx.restore();

          // ==================== TILTED PLANETARY ORBITAL PLANE ====================
          const tiltAngle = -0.24 + prog * 0.56;
          const squashY = 0.48;
          ctx.rotate(tiltAngle);

          // Ultra-clean light translucent core glow (never obscures planets!)
          ctx.save();
          ctx.scale(1, squashY);
          const coreGlow = ctx.createRadialGradient(0, 0, rad * 0.04, 0, 0, rad * 0.62);
          coreGlow.addColorStop(0, isSolar ? 'rgba(255, 255, 255, 0.78)' : isObs ? 'rgba(254, 240, 138, 0.58)' : 'rgba(255, 255, 255, 0.52)');
          coreGlow.addColorStop(0.45, isSolar ? 'rgba(56, 189, 248, 0.34)' : isObs ? 'rgba(217, 119, 6, 0.24)' : 'rgba(99, 102, 241, 0.24)');
          coreGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
          ctx.globalAlpha = alpha * 0.78;
          ctx.fillStyle = coreGlow;
          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.62, 0, Math.PI * 2);
          ctx.fill();

          // 3 crisp glowing elliptical planetary orbits
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, Math.PI * 2);
          ctx.strokeStyle = isSolar ? '#38bdf8' : isObs ? '#f59e0b' : '#7c3aed';
          ctx.globalAlpha = alpha * 0.9;
          ctx.lineWidth = 4.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.74, 0, Math.PI * 2);
          ctx.strokeStyle = isSolar ? '#f59e0b' : '#eab308';
          ctx.globalAlpha = alpha * 0.88;
          ctx.lineWidth = 3.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.48, 0, Math.PI * 2);
          ctx.strokeStyle = isSolar ? '#ffffff' : isObs ? '#fdba74' : '#38bdf8';
          ctx.globalAlpha = alpha * 0.86;
          ctx.lineWidth = 2.6;
          ctx.stroke();
          ctx.restore();

          // Blazing Galactic Star Core at center
          const coreR = Math.max(8, rad * 0.14 * (1 - prog * 0.2));
          const cGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, coreR * 1.9);
          cGrad.addColorStop(0, '#ffffff');
          cGrad.addColorStop(0.42, '#fef08a');
          cGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
          ctx.globalAlpha = Math.min(1, alpha * 1.18);
          ctx.fillStyle = cGrad;
          ctx.beginPath();
          ctx.arc(0, 0, coreR * 1.9, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          drawSparkle4(ctx, coreR * 1.7);

          // 6 Ultra-Crisp Orbiting 3D Planets & Moons with luminous orbital trails
          const planets = isSolar
            ? [
                { orbit: rad, ang: prog * 2.6 + 0.35, r: 10.5, col1: '#ffffff', col2: '#f59e0b', hasRing: true, trail: '#fde047' },
                { orbit: rad, ang: prog * 2.6 + 3.55, r: 8.8, col1: '#e0f2fe', col2: '#0284c7', hasRing: false, trail: '#38bdf8' },
                { orbit: rad * 0.74, ang: -prog * 3.2 + 1.85, r: 8.2, col1: '#fef08a', col2: '#d97706', hasRing: false, trail: '#fbbf24' },
                { orbit: rad * 0.74, ang: -prog * 3.2 + 5.05, r: 6.6, col1: '#ffffff', col2: '#38bdf8', hasRing: false, trail: '#bae6fd' },
                { orbit: rad * 0.48, ang: prog * 4.2 + 4.9, r: 7.2, col1: '#fef9c3', col2: '#0ea5e9', hasRing: false, trail: '#ffffff' },
                { orbit: rad * 0.48, ang: prog * 4.2 + 1.7, r: 5.6, col1: '#ffffff', col2: '#f59e0b', hasRing: false, trail: '#fef08a' },
              ]
            : isObs
            ? [
                { orbit: rad, ang: prog * 2.6 + 0.35, r: 10.5, col1: '#fef08a', col2: '#b45309', hasRing: true, trail: '#fbbf24' },
                { orbit: rad, ang: prog * 2.6 + 3.55, r: 8.6, col1: '#e7e5e4', col2: '#1c1917', hasRing: false, trail: '#f59e0b' },
                { orbit: rad * 0.74, ang: -prog * 3.2 + 1.85, r: 8.2, col1: '#fdba74', col2: '#9a3412', hasRing: false, trail: '#fb923c' },
                { orbit: rad * 0.74, ang: -prog * 3.2 + 5.05, r: 6.4, col1: '#fef08a', col2: '#a16207', hasRing: false, trail: '#fde047' },
                { orbit: rad * 0.48, ang: prog * 4.2 + 4.9, r: 7.0, col1: '#ffffff', col2: '#57534e', hasRing: false, trail: '#fed7aa' },
                { orbit: rad * 0.48, ang: prog * 4.2 + 1.7, r: 5.4, col1: '#fde047', col2: '#78350f', hasRing: false, trail: '#ffffff' },
              ]
            : [
                { orbit: rad, ang: prog * 2.6 + 0.35, r: 10.5, col1: '#fef08a', col2: '#d97706', hasRing: true, trail: '#fde047' },
                { orbit: rad, ang: prog * 2.6 + 3.55, r: 8.8, col1: '#7dd3fc', col2: '#1d4ed8', hasRing: false, trail: '#38bdf8' },
                { orbit: rad * 0.74, ang: -prog * 3.2 + 1.85, r: 8.2, col1: '#fda4af', col2: '#be123c', hasRing: false, trail: '#fb7185' },
                { orbit: rad * 0.74, ang: -prog * 3.2 + 5.05, r: 6.6, col1: '#a5f3fc', col2: '#0e7490', hasRing: false, trail: '#67e8f9' },
                { orbit: rad * 0.48, ang: prog * 4.2 + 4.9, r: 7.2, col1: '#d8b4fe', col2: '#4c1d95', hasRing: false, trail: '#c084fc' },
                { orbit: rad * 0.48, ang: prog * 4.2 + 1.7, r: 5.6, col1: '#ffffff', col2: '#4338ca', hasRing: false, trail: '#fef08a' },
              ];
          planets.forEach((pl) => {
            const dir = pl.orbit === rad * 0.74 ? 1 : -1;
            ctx.save();
            ctx.scale(1, squashY);
            ctx.beginPath();
            ctx.arc(0, 0, pl.orbit, pl.ang, pl.ang + dir * 0.58, dir < 0);
            ctx.strokeStyle = pl.trail;
            ctx.globalAlpha = alpha * 0.76;
            ctx.lineWidth = pl.r * 0.52;
            ctx.lineCap = 'round';
            ctx.stroke();
            ctx.restore();

            const px = Math.cos(pl.ang) * pl.orbit;
            const py = Math.sin(pl.ang) * pl.orbit * squashY;
            ctx.save();
            ctx.translate(px, py);
            ctx.globalAlpha = Math.min(1, alpha * 1.2);
            if (pl.hasRing) {
              ctx.save();
              ctx.rotate(-0.32);
              ctx.scale(1, 0.36);
              ctx.beginPath();
              ctx.arc(0, 0, pl.r * 2.05, 0, Math.PI * 2);
              ctx.strokeStyle = '#fde68a';
              ctx.lineWidth = 3;
              ctx.stroke();
              ctx.beginPath();
              ctx.arc(0, 0, pl.r * 1.62, 0, Math.PI * 2);
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 1.6;
              ctx.stroke();
              ctx.restore();
            }
            const pGrad = ctx.createRadialGradient(-pl.r * 0.35, -pl.r * 0.35, pl.r * 0.15, 0, 0, pl.r);
            pGrad.addColorStop(0, '#ffffff');
            pGrad.addColorStop(0.35, pl.col1);
            pGrad.addColorStop(1, pl.col2);
            ctx.fillStyle = pGrad;
            ctx.beginPath();
            ctx.arc(0, 0, pl.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });
        } else if (s.kind === 'rainbow_halo') {
          // Rainbow Skill #2: Radiant 16-Ray Prismatic / Aurora / Sunset Sunburst Halo + Luminous Double Halo Crowns!
          const isAurora = s.style === 'aurora';
          const isSunset = s.style === 'sunset';
          const haloCols = isAurora
            ? ['#14b8a6', '#2dd4bf', '#4ade80', '#38bdf8', '#818cf8', '#a855f7', '#5eead4', '#ccfbf1']
            : isSunset
            ? ['#fde047', '#fb923c', '#f97316', '#f43f5e', '#ec4899', '#a855f7', '#fbbf24', '#fef08a']
            : ['#fb7185', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#818cf8', '#e879f9', '#fef08a'];
          ctx.save();

          // Soft radiant golden-white / aurora / sunset aura backdrop
          const auraR = rad * 1.12;
          const aGrad = ctx.createRadialGradient(0, 0, rad * 0.12, 0, 0, auraR);
          aGrad.addColorStop(0, isAurora ? 'rgba(204, 251, 241, 0.78)' : isSunset ? 'rgba(254, 249, 195, 0.82)' : 'rgba(255, 255, 255, 0.72)');
          aGrad.addColorStop(0.45, isAurora ? 'rgba(45, 212, 191, 0.36)' : isSunset ? 'rgba(251, 146, 60, 0.38)' : 'rgba(254, 240, 138, 0.34)');
          aGrad.addColorStop(0.75, isAurora ? 'rgba(139, 92, 246, 0.28)' : isSunset ? 'rgba(244, 63, 94, 0.28)' : 'rgba(216, 180, 254, 0.22)');
          aGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.globalAlpha = alpha;
          ctx.fillStyle = aGrad;
          ctx.beginPath();
          ctx.arc(0, 0, auraR, 0, Math.PI * 2);
          ctx.fill();

          // 16 rotating sunburst prismatic halo rays (alternating long/short golden-rainbow wedges!)
          ctx.save();
          ctx.rotate(prog * 0.75);
          for (let i = 0; i < 16; i++) {
            const ang = (Math.PI * 2 * i) / 16;
            const isMajor = i % 2 === 0;
            const rayLen = rad * (isMajor ? 1.26 : 0.86);
            const spread = isMajor ? 0.11 : 0.07;
            const col = haloCols[i % haloCols.length];
            const rGrad = ctx.createLinearGradient(0, 0, Math.cos(ang) * rayLen, Math.sin(ang) * rayLen);
            rGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
            rGrad.addColorStop(0.45, col);
            rGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.globalAlpha = alpha * (isMajor ? 0.82 : 0.56);
            ctx.fillStyle = rGrad;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(ang - spread) * rayLen, Math.sin(ang - spread) * rayLen);
            ctx.lineTo(Math.cos(ang + spread) * rayLen, Math.sin(ang + spread) * rayLen);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();

          // Outer 7-color luminous segmented halo crown ring
          const crownR = rad * 0.86;
          for (let i = 0; i < 7; i++) {
            const a0 = -prog * 1.1 + (Math.PI * 2 * i) / 7;
            const a1 = a0 + (Math.PI * 2) / 7 + 0.04;
            ctx.beginPath();
            ctx.arc(0, 0, crownR, a0, a1);
            ctx.strokeStyle = haloCols[i];
            ctx.globalAlpha = alpha * 0.92;
            ctx.lineWidth = 6.5 * (1 - prog * 0.35);
            ctx.lineCap = 'round';
            ctx.stroke();
          }

          // Inner pure white-gold luminous halo ring
          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.58, 0, Math.PI * 2);
          ctx.strokeStyle = '#ffffff';
          ctx.globalAlpha = alpha * 0.94;
          ctx.lineWidth = 3.5 * (1 - prog * 0.3);
          ctx.stroke();

          // Center sacred star crest — unique silhouette per Rainbow skin!
          ctx.save();
          ctx.rotate(-prog * 0.6);
          if (s.style === 'aurora') {
            // Cực Quang: Sharp 4-point elongated Polar Star + aurora diamond frame
            ctx.strokeStyle = '#2dd4bf';
            ctx.lineWidth = 3;
            ctx.globalAlpha = alpha * 0.92;
            ctx.beginPath();
            ctx.moveTo(0, -rad * 0.56);
            ctx.lineTo(rad * 0.56, 0);
            ctx.lineTo(0, rad * 0.56);
            ctx.lineTo(-rad * 0.56, 0);
            ctx.closePath();
            ctx.stroke();
            ctx.fillStyle = '#fef08a';
            ctx.globalAlpha = alpha;
            drawSparkle4(ctx, rad * 0.44 * (1 - prog * 0.2));
          } else if (s.style === 'sunset') {
            // Hoàng Hôn: Bold golden sunburst core with sharp alternating spikes
            ctx.fillStyle = '#fb923c';
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 2;
            ctx.globalAlpha = alpha * 0.95;
            ctx.beginPath();
            for (let k = 0; k < 16; k++) {
              const a = (Math.PI * k) / 8;
              const sr = k % 2 === 0 ? rad * 0.54 : rad * 0.24;
              if (k === 0) ctx.moveTo(Math.cos(a) * sr, Math.sin(a) * sr);
              else ctx.lineTo(Math.cos(a) * sr, Math.sin(a) * sr);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.fillStyle = '#ffffff';
            ctx.globalAlpha = alpha;
            drawSparkle4(ctx, rad * 0.36 * (1 - prog * 0.25));
            ctx.rotate(Math.PI / 4);
            ctx.fillStyle = '#fef08a';
            ctx.globalAlpha = alpha * 0.85;
            drawSparkle4(ctx, rad * 0.26 * (1 - prog * 0.25));
          }
          ctx.restore();

          ctx.restore();
        } else if (s.kind === 'phoenix_wings_rebirth') {
          // Phoenix Ultimate #2: Grand Mythic Ascending Phoenix (5-layer wings + crown crest + 3 tail plumes + skyward light pillar — NO circles!)
          const isAzure = s.style === 'azure';
          const isJade = s.style === 'jade';
          ctx.save();
          const liftY = -prog * 34;
          ctx.translate(0, liftY);

          // 1. Skyward Vertical Rebirth Light Pillar (no circle!)
          const pillarH = rad * 1.65;
          const pillarW = (28 + (1 - prog) * 26);
          const pGrad = ctx.createLinearGradient(0, rad * 0.45, 0, -pillarH);
          pGrad.addColorStop(0, isAzure ? 'rgba(56, 189, 248, 0)' : isJade ? 'rgba(16, 185, 129, 0)' : 'rgba(249, 115, 22, 0)');
          pGrad.addColorStop(0.28, isAzure ? 'rgba(186, 230, 253, 0.72)' : isJade ? 'rgba(254, 240, 138, 0.76)' : 'rgba(254, 240, 138, 0.75)');
          pGrad.addColorStop(0.62, isAzure ? 'rgba(56, 189, 248, 0.45)' : isJade ? 'rgba(52, 211, 153, 0.5)' : 'rgba(249, 115, 22, 0.45)');
          pGrad.addColorStop(1, isAzure ? 'rgba(29, 78, 216, 0)' : isJade ? 'rgba(5, 150, 105, 0)' : 'rgba(220, 38, 38, 0)');
          ctx.globalAlpha = alpha * 0.9;
          ctx.fillStyle = pGrad;
          ctx.beginPath();
          ctx.moveTo(-pillarW * 0.65, rad * 0.35);
          ctx.lineTo(-pillarW * 0.28, -pillarH);
          ctx.lineTo(pillarW * 0.28, -pillarH);
          ctx.lineTo(pillarW * 0.65, rad * 0.35);
          ctx.closePath();
          ctx.fill();

          // White-hot inner ascension beam
          ctx.globalAlpha = alpha * 0.85;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.moveTo(-pillarW * 0.16, rad * 0.2);
          ctx.lineTo(-pillarW * 0.05, -pillarH * 0.85);
          ctx.lineTo(pillarW * 0.05, -pillarH * 0.85);
          ctx.lineTo(pillarW * 0.16, rad * 0.2);
          ctx.closePath();
          ctx.fill();

          // 2. 3 Graceful Flowing Phoenix Tail Plumes sweeping downward
          const tailLen = rad * (0.65 + Math.min(1, prog * 2) * 0.48);
          const tailSway = Math.sin(prog * Math.PI * 2.2) * 12;
          const tailCols = isAzure
            ? ['#1d4ed8', '#38bdf8', '#e0f2fe']
            : isJade
            ? ['#047857', '#34d399', '#fef08a']
            : ['#dc2626', '#f97316', '#fef08a'];
          [-1, 0, 1].forEach((dir, idx) => {
            ctx.save();
            ctx.globalAlpha = alpha * (dir === 0 ? 0.92 : 0.78);
            ctx.fillStyle = tailCols[dir === 0 ? 2 : idx % 2];
            const tipX = dir * tailLen * 0.44 + tailSway * (dir === 0 ? 0.8 : 0.4);
            const tipY = tailLen * (dir === 0 ? 1.05 : 0.82);
            const w = dir === 0 ? 13 : 9;
            ctx.beginPath();
            ctx.moveTo(0, 6);
            ctx.quadraticCurveTo(tipX * 0.55 - w, tipY * 0.52, tipX, tipY);
            ctx.quadraticCurveTo(tipX * 0.55 + w, tipY * 0.48, 0, 10);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          });

          // 3. Giant 5-Layered Sweeping Phoenix Wings unfurling wide!
          const spread = Math.min(1, prog * 2.3);
          const wingSpan = rad * (0.68 + spread * 0.64);
          const flap = Math.sin(prog * Math.PI * 1.6) * 0.17;
          const drawHalfWing = (sign) => {
            ctx.save();
            ctx.scale(sign, 1);
            ctx.rotate(-0.22 + flap);

            const layers = isAzure
              ? [
                  { len: wingSpan * 1.18, lift: -wingSpan * 0.72, width: 26, col: '#1e3a8a', a: 0.76 },
                  { len: wingSpan * 1.08, lift: -wingSpan * 0.52, width: 22, col: '#1d4ed8', a: 0.86 },
                  { len: wingSpan * 0.94, lift: -wingSpan * 0.26, width: 18, col: '#0284c7', a: 0.92 },
                  { len: wingSpan * 0.76, lift: 0, width: 14, col: '#38bdf8', a: 0.95 },
                  { len: wingSpan * 0.56, lift: wingSpan * 0.22, width: 10, col: '#e0f2fe', a: 0.96 },
                ]
              : isJade
              ? [
                  { len: wingSpan * 1.18, lift: -wingSpan * 0.72, width: 26, col: '#064e3b', a: 0.76 },
                  { len: wingSpan * 1.08, lift: -wingSpan * 0.52, width: 22, col: '#047857', a: 0.86 },
                  { len: wingSpan * 0.94, lift: -wingSpan * 0.26, width: 18, col: '#10b981', a: 0.92 },
                  { len: wingSpan * 0.76, lift: 0, width: 14, col: '#34d399', a: 0.95 },
                  { len: wingSpan * 0.56, lift: wingSpan * 0.22, width: 10, col: '#fef08a', a: 0.96 },
                ]
              : [
                  { len: wingSpan * 1.18, lift: -wingSpan * 0.72, width: 26, col: '#991b1b', a: 0.74 },
                  { len: wingSpan * 1.08, lift: -wingSpan * 0.52, width: 22, col: '#dc2626', a: 0.86 },
                  { len: wingSpan * 0.94, lift: -wingSpan * 0.26, width: 18, col: '#f97316', a: 0.92 },
                  { len: wingSpan * 0.76, lift: 0, width: 14, col: '#facc15', a: 0.95 },
                  { len: wingSpan * 0.56, lift: wingSpan * 0.22, width: 10, col: '#fef08a', a: 0.96 },
                ];
            layers.forEach((l) => {
              ctx.globalAlpha = alpha * l.a;
              ctx.fillStyle = l.col;
              if (isAzure) {
                // Lam Phượng: Razor-sharp angular ice-blade feathers!
                ctx.beginPath();
                ctx.moveTo(4, 2);
                ctx.lineTo(l.len * 0.42, l.lift - l.width * 0.88);
                ctx.lineTo(l.len * 1.06, l.lift - 4);
                ctx.lineTo(l.len * 0.62, l.lift + l.width * 0.65);
                ctx.lineTo(6, 8);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = '#e0f2fe';
                ctx.lineWidth = 1.6;
                ctx.stroke();
              } else if (isJade) {
                // Bích Phượng: Imperial jade leaf-shaped feathers with gleaming gold rim!
                ctx.beginPath();
                ctx.moveTo(4, 2);
                ctx.quadraticCurveTo(l.len * 0.48, l.lift - l.width * 1.15, l.len * 1.04, l.lift);
                ctx.quadraticCurveTo(l.len * 0.56, l.lift + l.width * 0.92, 6, 8);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = '#fde047';
                ctx.lineWidth = 1.7;
                ctx.stroke();
              } else {
                // Default Hỏa Phượng: sweeping flame feathers
                ctx.beginPath();
                ctx.moveTo(4, 2);
                ctx.quadraticCurveTo(l.len * 0.52, l.lift - l.width * 0.95, l.len, l.lift);
                ctx.quadraticCurveTo(l.len * 0.62, l.lift + l.width * 0.85, 6, 8);
                ctx.closePath();
                ctx.fill();
              }
            });

            // Double white-hot wing bone highlights
            ctx.globalAlpha = alpha * 0.95;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 3.6 * (1 - prog * 0.35);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(6, 2);
            ctx.quadraticCurveTo(wingSpan * 0.52, -wingSpan * 0.5, wingSpan * 0.98, -wingSpan * 0.56);
            ctx.stroke();
            ctx.restore();
          };
          drawHalfWing(1);
          drawHalfWing(-1);
          if (isJade) {
            // Bích Phượng: Graceful 8-petal golden-jade lotus crest behind the rebirth pillar!
            ctx.save();
            ctx.translate(0, 6);
            ctx.rotate(prog * 0.9);
            ctx.strokeStyle = '#fde047';
            ctx.fillStyle = 'rgba(52, 211, 153, 0.32)';
            ctx.lineWidth = 2;
            ctx.globalAlpha = alpha * 0.9;
            for (let p = 0; p < 8; p++) {
              ctx.rotate(Math.PI / 4);
              ctx.beginPath();
              ctx.moveTo(0, -10);
              ctx.quadraticCurveTo(14, -rad * 0.28, 0, -rad * 0.42);
              ctx.quadraticCurveTo(-14, -rad * 0.28, 0, -10);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            }
            ctx.restore();
          }

          // 4. Sculpted Rising Phoenix Crown Crest & Radiant Core Star (diamond crest, not a flat circle!)
          ctx.globalAlpha = alpha;
          ctx.fillStyle = isAzure ? '#bae6fd' : isJade ? '#a7f3d0' : '#fde047';
          ctx.beginPath();
          ctx.moveTo(0, -rad * 0.58);
          ctx.quadraticCurveTo(-12, -rad * 0.22, -16, 4);
          ctx.lineTo(0, 14);
          ctx.lineTo(16, 4);
          ctx.quadraticCurveTo(12, -rad * 0.22, 0, -rad * 0.58);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          drawSparkle4(ctx, 22 + (1 - prog) * 14);
          ctx.restore();
        } else if (s.kind === 'black_hole') {
          // Cosmic Ultimate #2: Gargantua Black Hole / Solar Eclipse Singularity with VISIBLE INWARD GRAVITATIONAL SUCTION!
          const isObs = s.style === 'obsidian';
          const isSolar = s.style === 'solar';
          ctx.save();
          // Event horizon swells quickly, holds ominous gravity well, then collapses inward at the end
          const growCurve = prog < 0.16 ? prog / 0.16 : prog > 0.82 ? Math.max(0.12, (1 - prog) / 0.18) : 1;
          const diskEase = 1 - Math.pow(1 - prog, 2.5);
          const horizonR = Math.max(12, s.maxRadius * 0.28 * growCurve);
          const diskR = s.maxRadius * (0.76 + 0.34 * diskEase) * (prog > 0.85 ? (1 - prog) / 0.15 : 1);
          const tilt = -0.24 + prog * 0.28;

          // 1. THREE CONTINUOUS INWARD-COLLAPSING GRAVITATIONAL PULL RIPPLES (shrinking toward the singularity!)
          for (let ringIdx = 0; ringIdx < 3; ringIdx++) {
            const pullCycle = (prog * 2.5 + ringIdx / 3) % 1; // 0 = outer edge, 1 = swallowed into event horizon
            const pullR = horizonR * 1.05 + (s.maxRadius * 1.48 - horizonR * 1.05) * (1 - pullCycle);
            const ringAlpha = Math.sin(pullCycle * Math.PI) * alpha * 0.78;
            ctx.beginPath();
            if (isObs) {
              // Hắc Tinh: warped jagged gravitational polygon rings!
              const sides = 8;
              for (let sd = 0; sd <= sides; sd++) {
                const a = (Math.PI * 2 * sd) / sides + prog * (ringIdx % 2 === 0 ? 1.8 : -1.8);
                const rWarp = pullR * (sd % 2 === 0 ? 1.08 : 0.88);
                const px = Math.cos(a) * rWarp;
                const py = Math.sin(a) * rWarp;
                if (sd === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
            } else {
              ctx.arc(0, 0, pullR, 0, Math.PI * 2);
            }
            ctx.strokeStyle = ringIdx % 2 === 0
              ? (isSolar ? '#38bdf8' : isObs ? '#f0abfc' : '#a78bfa')
              : (isSolar ? '#fbbf24' : isObs ? '#f97316' : '#38bdf8');
            ctx.globalAlpha = ringAlpha;
            ctx.lineWidth = (1.8 + pullCycle * 4.2);
            ctx.setLineDash([14, 10]);
            ctx.lineDashOffset = -prog * 140;
            ctx.stroke();
          }
          ctx.setLineDash([]);

          if (isObs) {
            // Hắc Tinh: 4 sharp diagonal spatial-rift spikes slicing out from the black hole!
            ctx.save();
            ctx.rotate(prog * 0.8 + Math.PI / 4);
            for (let sp = 0; sp < 4; sp++) {
              ctx.rotate(Math.PI / 2);
              ctx.fillStyle = '#090314';
              ctx.strokeStyle = '#f5d0fe';
              ctx.lineWidth = 2.2;
              ctx.globalAlpha = alpha * 0.92;
              ctx.beginPath();
              ctx.moveTo(horizonR * 0.7, -8);
              ctx.lineTo(s.maxRadius * 1.18, 0);
              ctx.lineTo(horizonR * 0.7, 8);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            }
            ctx.restore();
          } else if (isSolar) {
            // Nhật Tinh: Blazing 12-ray rotating solar flare corona!
            ctx.save();
            ctx.rotate(prog * 1.4);
            ctx.globalAlpha = alpha * 0.92;
            for (let r = 0; r < 12; r++) {
              ctx.rotate(Math.PI / 6);
              const len = r % 2 === 0 ? s.maxRadius * 1.24 : s.maxRadius * 0.82;
              const hw = r % 2 === 0 ? 11 : 7;
              ctx.fillStyle = r % 2 === 0 ? '#fde047' : '#f97316';
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.moveTo(horizonR * 0.75, -hw);
              ctx.lineTo(len, 0);
              ctx.lineTo(horizonR * 0.75, hw);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            }
            ctx.restore();
          }

          // 2. EIGHT CURVING INWARD ACCRETION VORTEX STREAMS funneling starlight straight into the Event Horizon!
          const vortexSpin = prog * 5.4;
          for (let vIdx = 0; vIdx < 8; vIdx++) {
            const baseA = vortexSpin + (Math.PI * 2 * vIdx) / 8;
            const outerR = s.maxRadius * (1.24 - (vIdx % 2) * 0.16);
            ctx.beginPath();
            for (let step = 0; step <= 10; step++) {
              const frac = step / 10; // 0 = far outside, 1 = plunging into event horizon
              const rCur = outerR * (1 - frac) + horizonR * 0.92 * frac;
              const aCur = baseA + frac * 1.55;
              const px = Math.cos(aCur) * rCur;
              const py = Math.sin(aCur) * rCur;
              if (step === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            const sx = Math.cos(baseA) * outerR;
            const sy = Math.sin(baseA) * outerR;
            const vGrad = ctx.createLinearGradient(sx, sy, 0, 0);
            vGrad.addColorStop(0, isSolar ? 'rgba(56, 189, 248, 0)' : isObs ? 'rgba(245, 158, 11, 0)' : 'rgba(139, 92, 246, 0)');
            vGrad.addColorStop(0.5, isSolar ? 'rgba(254, 240, 138, 0.85)' : isObs ? 'rgba(251, 191, 36, 0.78)' : 'rgba(167, 139, 250, 0.80)');
            vGrad.addColorStop(1, 'rgba(255, 255, 255, 0.96)');
            ctx.strokeStyle = vGrad;
            ctx.globalAlpha = alpha * 0.84;
            ctx.lineWidth = (vIdx % 2 === 0 ? 4.4 : 2.8) * (1 - prog * 0.25);
            ctx.lineCap = 'round';
            ctx.stroke();
          }

          // Deep gravitational well aura around the singularity
          const wellGrad = ctx.createRadialGradient(0, 0, horizonR * 0.85, 0, 0, horizonR * 2.5);
          wellGrad.addColorStop(0, isSolar ? 'rgba(255, 255, 255, 0.92)' : 'rgba(2, 6, 23, 0.92)');
          wellGrad.addColorStop(0.45, isSolar ? 'rgba(56, 189, 248, 0.56)' : isObs ? 'rgba(120, 53, 15, 0.52)' : 'rgba(49, 46, 129, 0.56)');
          wellGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
          ctx.globalAlpha = alpha;
          ctx.fillStyle = wellGrad;
          ctx.beginPath();
          ctx.arc(0, 0, horizonR * 2.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.rotate(tilt);

          // Gravitational-lensed upper & lower light halo arcs curving over & under the singularity
          ctx.beginPath();
          ctx.arc(0, 0, horizonR * 1.68, Math.PI * 1.05, Math.PI * 1.95);
          ctx.strokeStyle = isSolar ? '#38bdf8' : isObs ? '#f59e0b' : '#8b5cf6';
          ctx.globalAlpha = alpha * 0.88;
          ctx.lineWidth = 6.5 * (1 - prog * 0.22);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, horizonR * 1.48, Math.PI * 1.08, Math.PI * 1.92);
          ctx.strokeStyle = isSolar ? '#ffffff' : '#fef08a';
          ctx.globalAlpha = alpha * 0.95;
          ctx.lineWidth = 3.6;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, horizonR * 1.42, Math.PI * 0.12, Math.PI * 0.88);
          ctx.strokeStyle = isSolar ? '#fbbf24' : isObs ? '#fb923c' : '#c084fc';
          ctx.globalAlpha = alpha * 0.72;
          ctx.lineWidth = 3.2;
          ctx.stroke();

          // Back half of swirling accretion disk
          ctx.save();
          ctx.scale(1, 0.34);
          ctx.beginPath();
          ctx.arc(0, 0, diskR, Math.PI, Math.PI * 2);
          ctx.strokeStyle = isSolar ? '#0284c7' : isObs ? '#92400e' : '#4c1d95';
          ctx.globalAlpha = alpha * 0.84;
          ctx.lineWidth = 16 * (1 - prog * 0.25);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, 0, diskR * 0.78, Math.PI, Math.PI * 2);
          ctx.strokeStyle = isSolar ? '#fde047' : '#facc15';
          ctx.globalAlpha = alpha * 0.92;
          ctx.lineWidth = 8 * (1 - prog * 0.22);
          ctx.stroke();
          ctx.restore();

          // Pitch-black Event Horizon Sphere (or Blazing Golden-White Solar Eclipse Core!)
          ctx.globalAlpha = Math.min(1, alpha * 1.3);
          ctx.fillStyle = isSolar ? '#0c4a6e' : '#020617';
          ctx.beginPath();
          ctx.arc(0, 0, horizonR, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = isSolar ? '#ffffff' : '#fef9c3';
          ctx.lineWidth = isSolar ? 4.2 : 3.4;
          ctx.beginPath();
          ctx.arc(0, 0, horizonR + 1.4, 0, Math.PI * 2);
          ctx.stroke();

          // Inner hot rim glow hugging the singularity edge
          ctx.strokeStyle = isSolar ? '#fbbf24' : isObs ? '#fb923c' : '#c084fc';
          ctx.globalAlpha = alpha * 0.85;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(0, 0, horizonR + 5.2, 0, Math.PI * 2);
          ctx.stroke();

          // Front half of swirling accretion disk crossing in front of event horizon
          ctx.save();
          ctx.scale(1, 0.34);
          ctx.beginPath();
          ctx.arc(0, 0, diskR, 0, Math.PI);
          ctx.strokeStyle = isSolar ? '#38bdf8' : isObs ? '#d97706' : '#6d28d9';
          ctx.globalAlpha = alpha * 0.9;
          ctx.lineWidth = 15 * (1 - prog * 0.25);
          ctx.lineCap = 'round';
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, diskR * 0.82, 0.06, Math.PI - 0.06);
          ctx.strokeStyle = '#fde047';
          ctx.globalAlpha = alpha * 0.96;
          ctx.lineWidth = 7.5 * (1 - prog * 0.22);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, diskR * 0.68, 0.14, Math.PI - 0.14);
          ctx.strokeStyle = '#ffffff';
          ctx.globalAlpha = alpha * 0.96;
          ctx.lineWidth = 3.6 * (1 - prog * 0.22);
          ctx.stroke();
          ctx.restore();
          ctx.restore();
        } else if (s.kind === 'skill_beam') {
          ctx.save();
          const segs = s.beamStyle === 'lightning' ? 7 : 5;
          const jitter = s.beamStyle === 'lightning' ? 16 : s.beamStyle === 'blackhole' ? 8 : 10;
          const len = Math.hypot(s.dx, s.dy) || 1;
          const nx = -s.dy / len;
          const ny = s.dx / len;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          for (let k = 1; k < segs; k++) {
            const t = k / segs;
            const wave = Math.sin(s.seed + k * 2.9 + prog * 14) * jitter * (1 - Math.abs(t - 0.5) * 1.4);
            ctx.lineTo(s.dx * t + nx * wave, s.dy * t + ny * wave);
          }
          ctx.lineTo(s.dx, s.dy);
          ctx.strokeStyle = s.color || '#facc15';
          ctx.globalAlpha = alpha * 0.92;
          ctx.lineWidth = (s.beamStyle === 'blackhole' ? 8 : 6.5) * (1 - prog * 0.45);
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();

          ctx.strokeStyle = '#ffffff';
          ctx.globalAlpha = alpha;
          ctx.lineWidth = 2.4 * (1 - prog * 0.45);
          ctx.stroke();
          ctx.restore();
        } else if (s.kind === 'supernova_pulsar') {
          // Cosmic Ultimate #3: TRUE 2-STAGE SUPERNOVA DETONATION!
          // Stage 1 (prog < 0.12): Rapid Core Collapse Flash -> Stage 2: VIOLENT EXPLOSION FIREBALL + JAGGED BLAST FRONT + PULSAR JETS!
          const isObs = s.style === 'obsidian';
          const isSolar = s.style === 'solar';
          ctx.save();

          if (prog < 0.12) {
            // Pre-detonation blinding white-hot imploding star core
            const collapseT = prog / 0.12;
            const coreR = s.maxRadius * (0.42 - collapseT * 0.24);
            const cGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, coreR * 1.8);
            cGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
            cGrad.addColorStop(0.35, 'rgba(254, 240, 138, 0.96)');
            cGrad.addColorStop(0.7, isSolar ? 'rgba(56, 189, 248, 0.72)' : isObs ? 'rgba(249, 115, 22, 0.65)' : 'rgba(192, 132, 252, 0.65)');
            cGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.globalAlpha = 1;
            ctx.fillStyle = cGrad;
            ctx.beginPath();
            ctx.arc(0, 0, coreR * 1.8, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.arc(0, 0, coreR, 0, Math.PI * 2);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 5;
            ctx.stroke();
          } else {
            const boomProg = (prog - 0.12) / 0.88;
            const boomEase = 1 - Math.pow(1 - boomProg, 3.2);
            const boomAlpha = Math.min(1, (1 - boomProg) / 0.72);
            const blastR = s.maxRadius * (0.18 + 0.98 * boomEase);

            // 1. MASSIVE INCANDESCENT SUPERNOVA EXPLOSION FIREBALL!
            const fireballR = blastR * 0.92;
            const fbGrad = ctx.createRadialGradient(0, 0, fireballR * 0.06, 0, 0, fireballR);
            fbGrad.addColorStop(0, `rgba(255, 255, 255, ${0.98 * boomAlpha})`);
            fbGrad.addColorStop(0.24, `rgba(254, 240, 138, ${0.88 * boomAlpha})`);
            fbGrad.addColorStop(0.52, isSolar
              ? `rgba(186, 230, 253, ${0.76 * boomAlpha})`
              : isObs
              ? `rgba(249, 115, 22, ${0.72 * boomAlpha})`
              : `rgba(244, 114, 182, ${0.68 * boomAlpha})`);
            fbGrad.addColorStop(0.78, isSolar
              ? `rgba(56, 189, 248, ${0.52 * boomAlpha})`
              : isObs
              ? `rgba(185, 28, 28, ${0.46 * boomAlpha})`
              : `rgba(124, 58, 237, ${0.52 * boomAlpha})`);
            fbGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
            ctx.globalAlpha = 1;
            ctx.fillStyle = fbGrad;
            ctx.beginPath();
            ctx.arc(0, 0, fireballR, 0, Math.PI * 2);
            ctx.fill();

            // 2. VIOLENT 48-POINT JAGGED EXPLOSIVE PLASMA SHOCK FRONT!
            const seed = s.seed || 0;
            ctx.beginPath();
            const segs = 48;
            for (let k = 0; k <= segs; k++) {
              const a = (Math.PI * 2 * k) / segs;
              const jag = 1 + Math.sin(a * 7 + seed + boomProg * 14) * 0.085 + Math.cos(a * 13 - seed * 2) * 0.06;
              const rPt = blastR * 1.06 * jag;
              const px = Math.cos(a) * rPt;
              const py = Math.sin(a) * rPt;
              if (k === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.strokeStyle = isSolar ? '#38bdf8' : isObs ? '#f97316' : '#c084fc';
            ctx.globalAlpha = boomAlpha * 0.92;
            ctx.lineWidth = 10 * (1 - boomProg * 0.55);
            ctx.lineJoin = 'round';
            ctx.stroke();

            if (isObs) {
              // Hắc Tinh: Giant dark-void X-cross supernova slashes tearing through the blast!
              ctx.save();
              ctx.rotate(boomProg * 0.6 + Math.PI / 4);
              ctx.fillStyle = '#090314';
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 2.6;
              ctx.globalAlpha = boomAlpha * 0.94;
              for (let sIdx = 0; sIdx < 4; sIdx++) {
                ctx.rotate(Math.PI / 2);
                ctx.beginPath();
                ctx.moveTo(blastR * 0.14, -12);
                ctx.lineTo(blastR * 1.32, 0);
                ctx.lineTo(blastR * 0.14, 12);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
              }
              ctx.restore();
            } else if (isSolar) {
              // Nhật Tinh: Blazing 8-point golden solar flare star blasting outward!
              ctx.save();
              ctx.rotate(-boomProg * 0.7);
              ctx.fillStyle = '#fde047';
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 2.2;
              ctx.globalAlpha = boomAlpha * 0.9;
              ctx.beginPath();
              for (let k = 0; k < 16; k++) {
                const a = (Math.PI * k) / 8;
                const sr = k % 2 === 0 ? blastR * 1.28 : blastR * 0.42;
                if (k === 0) ctx.moveTo(Math.cos(a) * sr, Math.sin(a) * sr);
                else ctx.lineTo(Math.cos(a) * sr, Math.sin(a) * sr);
              }
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
              ctx.restore();
            }

            ctx.strokeStyle = isSolar ? '#ffffff' : '#fef08a';
            ctx.globalAlpha = boomAlpha * 0.95;
            ctx.lineWidth = 4.2 * (1 - boomProg * 0.5);
            ctx.stroke();

            // 3. SCORCHING INNER HIGH-PRESSURE SHOCKWAVE RING
            ctx.beginPath();
            ctx.arc(0, 0, blastR * 0.74, 0, Math.PI * 2);
            ctx.strokeStyle = '#ffffff';
            ctx.globalAlpha = boomAlpha * 0.9;
            ctx.lineWidth = 5.5 * (1 - boomProg * 0.45);
            ctx.stroke();

            // 4. TWIN BLINDING GAMMA-RAY PULSAR JET BEAMS ripping across the blast!
            ctx.save();
            ctx.rotate((s.beamAngle || -0.42) + boomProg * 0.16);
            const beamLen = blastR * 1.62;
            const bGrad = ctx.createLinearGradient(-beamLen, 0, beamLen, 0);
            bGrad.addColorStop(0, isSolar ? 'rgba(56, 189, 248, 0)' : isObs ? 'rgba(234, 88, 12, 0)' : 'rgba(124, 58, 237, 0)');
            bGrad.addColorStop(0.2, isSolar ? 'rgba(56, 189, 248, 0.94)' : isObs ? 'rgba(249, 115, 22, 0.92)' : 'rgba(232, 121, 249, 0.90)');
            bGrad.addColorStop(0.5, 'rgba(255, 255, 255, 1)');
            bGrad.addColorStop(0.8, isSolar ? 'rgba(254, 240, 138, 0.94)' : isObs ? 'rgba(250, 204, 21, 0.92)' : 'rgba(56, 189, 248, 0.90)');
            bGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
            ctx.globalAlpha = boomAlpha * 0.96;
            ctx.strokeStyle = bGrad;
            ctx.lineWidth = 22 * (1 - boomProg * 0.62);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-beamLen, 0);
            ctx.lineTo(beamLen, 0);
            ctx.stroke();

            ctx.strokeStyle = '#ffffff';
            ctx.globalAlpha = boomAlpha;
            ctx.lineWidth = 6.5 * (1 - boomProg * 0.58);
            ctx.beginPath();
            ctx.moveTo(-beamLen * 0.86, 0);
            ctx.lineTo(beamLen * 0.86, 0);
            ctx.stroke();
            ctx.restore();

            // 5. SIXTEEN ASYMMETRIC EXPLOSIVE STAR-FLARE SPIKES shooting violently outward!
            ctx.save();
            ctx.rotate(boomProg * 0.65);
            for (let rIdx = 0; rIdx < 16; rIdx++) {
              const ang = (Math.PI * 2 * rIdx) / 16;
              const isMajor = rIdx % 2 === 0;
              const len = blastR * (isMajor ? 1.18 : 0.76);
              const tipX = Math.cos(ang) * len;
              const tipY = Math.sin(ang) * len;
              const perpX = -Math.sin(ang) * (isMajor ? 7.5 : 4.2) * (1 - boomProg * 0.55);
              const perpY = Math.cos(ang) * (isMajor ? 7.5 : 4.2) * (1 - boomProg * 0.55);
              ctx.beginPath();
              ctx.moveTo(perpX, perpY);
              ctx.lineTo(tipX, tipY);
              ctx.lineTo(-perpX, -perpY);
              ctx.closePath();
              ctx.fillStyle = rIdx % 3 === 0 ? '#ffffff' : rIdx % 3 === 1 ? '#fef08a' : (isSolar ? '#38bdf8' : isObs ? '#fb923c' : '#f472b6');
              ctx.globalAlpha = boomAlpha * (isMajor ? 0.94 : 0.78);
              ctx.fill();
            }
            ctx.restore();

            // 6. Central blinding supernova white-hot star flash
            if (boomProg < 0.55) {
              const flashA = (1 - boomProg / 0.55);
              ctx.globalAlpha = flashA;
              ctx.fillStyle = '#ffffff';
              drawSparkle4(ctx, blastR * 0.42 * flashA + 12);
            }
          }
          ctx.restore();
        } else if (s.kind === 'supernova_blast_ring') {
          // Staggered Secondary Supernova Detonation Wave
          const isObs = s.style === 'obsidian';
          const isSolar = s.style === 'solar';
          ctx.save();
          const segs = 40;
          const seed = s.seed || 0;
          ctx.beginPath();
          for (let k = 0; k <= segs; k++) {
            const a = (Math.PI * 2 * k) / segs;
            const jag = 1 + Math.sin(a * 9 + seed + prog * 12) * 0.065;
            const rPt = rad * jag;
            const px = Math.cos(a) * rPt;
            const py = Math.sin(a) * rPt;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.strokeStyle = isSolar ? '#fde047' : isObs ? '#facc15' : '#38bdf8';
          ctx.globalAlpha = alpha * 0.9;
          ctx.lineWidth = 9 * (1 - prog * 0.55);
          ctx.stroke();

          ctx.strokeStyle = '#ffffff';
          ctx.globalAlpha = alpha * 0.92;
          ctx.lineWidth = 3.2 * (1 - prog * 0.55);
          ctx.stroke();
          ctx.restore();
        } else if (s.kind === 'storm_vortex') {
          // Thunder Ultimate #2: Swirling Tesla Coil Plasma Vortex + Pulsing Electric Orb!
          const isViolet = s.style === 'violet';
          const isCrimson = s.style === 'crimson';
          const colA = isViolet ? '#e879f9' : isCrimson ? '#ff4d6d' : '#38bdf8';
          const colB = isViolet ? '#7c3aed' : isCrimson ? '#dc2626' : '#fde047';
          const colCore = isViolet ? '#fae8ff' : isCrimson ? '#ffe4e6' : '#e0f2fe';
          ctx.save();

          const spin = prog * 5.2 + (s.seed || 0);
          if (isViolet) {
            // Tử Lôi: 6 razor-sharp angular Tesla zigzag lightning blades!
            for (let arm = 0; arm < 6; arm++) {
              const baseA = spin + (Math.PI * 2 * arm) / 6;
              ctx.beginPath();
              for (let step = 0; step <= 6; step++) {
                const frac = step / 6;
                const rArm = rad * (0.12 + frac * 1.06);
                const zig = step === 0 ? 0 : (step % 2 === 0 ? 0.18 : -0.18);
                const px = Math.cos(baseA + zig) * rArm;
                const py = Math.sin(baseA + zig) * rArm;
                if (step === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.strokeStyle = arm % 2 === 0 ? '#e879f9' : '#7c3aed';
              ctx.globalAlpha = alpha * 0.92;
              ctx.lineWidth = (arm % 2 === 0 ? 7 : 5) * (1 - prog * 0.35);
              ctx.lineJoin = 'miter';
              ctx.stroke();
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 2.2 * (1 - prog * 0.35);
              ctx.stroke();
            }
            // Counter-rotating dashed octagon ring
            ctx.save();
            ctx.rotate(-spin * 0.9);
            ctx.beginPath();
            for (let k = 0; k <= 8; k++) {
              const a = (Math.PI * 2 * k) / 8;
              const px = Math.cos(a) * rad * 0.78;
              const py = Math.sin(a) * rad * 0.78;
              if (k === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.strokeStyle = '#f0abfc';
            ctx.globalAlpha = alpha * 0.9;
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.restore();
          } else if (isCrimson) {
            // Huyết Lôi: 3 fierce pairs of crimson crescent-blade slashes whipping around the core!
            for (let arm = 0; arm < 6; arm++) {
              const baseA = spin * 1.15 + (Math.PI * 2 * arm) / 6;
              ctx.save();
              ctx.rotate(baseA);
              ctx.fillStyle = arm % 2 === 0 ? '#dc2626' : '#ff4d6d';
              ctx.strokeStyle = '#fef08a';
              ctx.lineWidth = 1.8;
              ctx.globalAlpha = alpha * 0.92;
              ctx.beginPath();
              ctx.moveTo(rad * 0.16, -4);
              ctx.lineTo(rad * 0.62, -20);
              ctx.lineTo(rad * 1.14, 0);
              ctx.lineTo(rad * 0.56, -4);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
              ctx.restore();
            }
          } else {
            // Default Lam Lôi: 6 curved swirling electric spiral arms
            for (let arm = 0; arm < 6; arm++) {
              const baseA = spin + (Math.PI * 2 * arm) / 6;
              ctx.beginPath();
              for (let step = 0; step <= 7; step++) {
                const frac = step / 7;
                const rArm = rad * (0.14 + frac * 0.96);
                const swirlA = baseA + frac * 1.45 + Math.sin(step * 2.4 + prog * 18) * 0.12;
                const px = Math.cos(swirlA) * rArm;
                const py = Math.sin(swirlA) * rArm;
                if (step === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.strokeStyle = arm % 2 === 0 ? colA : colB;
              ctx.globalAlpha = alpha * 0.85;
              ctx.lineWidth = (arm % 2 === 0 ? 6.5 : 4.8) * (1 - prog * 0.35);
              ctx.lineCap = 'round';
              ctx.lineJoin = 'round';
              ctx.stroke();

              ctx.strokeStyle = '#ffffff';
              ctx.globalAlpha = alpha * 0.92;
              ctx.lineWidth = 2.0 * (1 - prog * 0.35);
              ctx.stroke();
            }

            // Counter-rotating dashed electric containment rings
            ctx.save();
            ctx.rotate(-spin * 0.85);
            ctx.setLineDash([12, 9]);
            ctx.beginPath();
            ctx.arc(0, 0, rad * 0.72, 0, Math.PI * 2);
            ctx.strokeStyle = colA;
            ctx.globalAlpha = alpha * 0.86;
            ctx.lineWidth = 3.8;
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
          }

          // Central blazing plasma orb
          const orbR = 16 + (1 - prog) * 16;
          const oGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, orbR * 1.6);
          oGrad.addColorStop(0, '#ffffff');
          oGrad.addColorStop(0.42, colCore);
          oGrad.addColorStop(0.75, colA);
          oGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalAlpha = alpha;
          ctx.fillStyle = oGrad;
          ctx.beginPath();
          ctx.arc(0, 0, orbR * 1.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (s.kind === 'lightning') {
          const strokePoly = (pts, width, col, aMul) => {
            ctx.beginPath();
            pts.forEach((pt, idx) => {
              if (idx === 0) ctx.moveTo(pt.x, pt.y);
              else ctx.lineTo(pt.x, pt.y);
            });
            ctx.strokeStyle = col;
            ctx.globalAlpha = alpha * aMul;
            ctx.lineWidth = width;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.stroke();
          };
          if (s.isSkyPillar) {
            if (s.style === 'violet') {
              // Tử Lôi: Thick dark-violet aura + Tesla octagon impact crest + 4 diagonal lightning spikes!
              strokePoly(s.points, 30, '#3b0764', 0.48);
              strokePoly(s.points, 18, '#c084fc', 0.85);
              strokePoly(s.points, 6.5, '#ffffff', 1);
              ctx.save();
              ctx.rotate(prog * 1.4);
              ctx.strokeStyle = '#e879f9';
              ctx.fillStyle = 'rgba(59, 7, 100, 0.35)';
              ctx.lineWidth = 3.5;
              ctx.globalAlpha = alpha * 0.92;
              ctx.beginPath();
              for (let k = 0; k < 8; k++) {
                const a = (Math.PI * k) / 4;
                const rr = 38 + prog * 46;
                if (k === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
                else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
              }
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
              ctx.restore();
            } else if (s.style === 'crimson') {
              // Huyết Lôi: Wide crimson blade-lightning slash + sharp X-cross crater spikes!
              strokePoly(s.points, 32, '#7f1d1d', 0.5);
              strokePoly(s.points, 20, '#ef4444', 0.88);
              strokePoly(s.points, 7, '#fef08a', 0.95);
              strokePoly(s.points, 3.2, '#ffffff', 1);
              ctx.save();
              ctx.globalAlpha = alpha * 0.92;
              ctx.fillStyle = '#ef4444';
              ctx.strokeStyle = '#fef08a';
              ctx.lineWidth = 2;
              const sl = 48 + prog * 54;
              for (let c = 0; c < 4; c++) {
                ctx.save();
                ctx.rotate((Math.PI * c) / 2 + Math.PI / 4);
                ctx.beginPath();
                ctx.moveTo(8, -5);
                ctx.lineTo(sl, 0);
                ctx.lineTo(8, 5);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.restore();
              }
              ctx.restore();
            } else {
              strokePoly(s.points, 22, s.outerColor || s.color, 0.36);
              strokePoly(s.points, 14, s.color, 0.78);
              strokePoly(s.points, 5.5, '#ffffff', 1);
            }
            if (s.branch) {
              strokePoly(s.branch, 9, s.color, 0.65);
              strokePoly(s.branch, 3, '#ffffff', 0.95);
            }
            if (s.branch2) {
              strokePoly(s.branch2, 9, s.color, 0.65);
              strokePoly(s.branch2, 3, '#ffffff', 0.95);
            }
          } else {
            strokePoly(s.points, 11, s.color, 0.62);
            strokePoly(s.points, 3.6, '#ffffff', 1);
            if (s.branch) {
              strokePoly(s.branch, 7, s.color, 0.55);
              strokePoly(s.branch, 2.2, '#ffffff', 0.92);
            }
          }
        } else if (s.kind === 'meteor_strike') {
          const isAzure = s.style === 'azure';
          const isJade = s.style === 'jade';
          const fallT = Math.min(1, prog / 0.52);
          const curX = s.startDx * (1 - fallT);
          const curY = s.startDy * (1 - fallT);
          const tailFade = prog <= 0.52 ? 1 : Math.max(0, 1 - (prog - 0.52) / 0.48);

          const tGrad = ctx.createLinearGradient(curX, curY, s.startDx, s.startDy);
          tGrad.addColorStop(0, isAzure ? 'rgba(224, 242, 254, 0.98)' : isJade ? 'rgba(254, 249, 195, 0.98)' : 'rgba(254, 240, 138, 0.98)');
          tGrad.addColorStop(0.35, isAzure ? 'rgba(56, 189, 248, 0.88)' : isJade ? 'rgba(52, 211, 153, 0.88)' : 'rgba(249, 115, 22, 0.85)');
          tGrad.addColorStop(0.7, isAzure ? 'rgba(37, 99, 235, 0.48)' : isJade ? 'rgba(5, 150, 105, 0.48)' : 'rgba(220, 38, 38, 0.45)');
          tGrad.addColorStop(1, isAzure ? 'rgba(29, 78, 216, 0)' : isJade ? 'rgba(6, 95, 70, 0)' : 'rgba(220, 38, 38, 0)');
          ctx.strokeStyle = tGrad;
          ctx.globalAlpha = tailFade;
          ctx.lineWidth = s.meteorSize * 1.45;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(curX, curY);
          ctx.lineTo(s.startDx, s.startDy);
          ctx.stroke();

          ctx.strokeStyle = '#ffffff';
          ctx.globalAlpha = tailFade * 0.85;
          ctx.lineWidth = s.meteorSize * 0.45;
          ctx.beginPath();
          ctx.moveTo(curX, curY);
          ctx.lineTo(curX + (s.startDx - curX) * 0.55, curY + (s.startDy - curY) * 0.55);
          ctx.stroke();

          if (prog < 0.62) {
            const mr = s.meteorSize * (1 - Math.max(0, prog - 0.48) * 3.5);
            if (mr > 1) {
              if (isAzure || isJade) {
                // Lam Phượng / Bích Phượng: Sharp streaking spear-feather comet instead of plain fireball!
                const ang = Math.atan2(-s.startDy, -s.startDx);
                ctx.save();
                ctx.translate(curX, curY);
                ctx.rotate(ang);
                ctx.globalAlpha = 1;
                ctx.fillStyle = isAzure ? '#0284c7' : '#059669';
                ctx.strokeStyle = isAzure ? '#e0f2fe' : '#fde047';
                ctx.lineWidth = 2.2;
                ctx.beginPath();
                ctx.moveTo(mr * 1.9, 0);
                ctx.lineTo(-mr * 0.65, -mr * 0.85);
                ctx.lineTo(-mr * 0.25, 0);
                ctx.lineTo(-mr * 0.65, mr * 0.85);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = '#ffffff';
                ctx.beginPath();
                ctx.moveTo(mr * 1.3, 0);
                ctx.lineTo(-mr * 0.15, -mr * 0.36);
                ctx.lineTo(-mr * 0.15, mr * 0.36);
                ctx.closePath();
                ctx.fill();
                ctx.restore();
              } else {
                const mGrad = ctx.createRadialGradient(curX - mr * 0.25, curY - mr * 0.25, 1, curX, curY, mr * 1.35);
                mGrad.addColorStop(0, '#ffffff');
                mGrad.addColorStop(0.4, '#fde047');
                mGrad.addColorStop(0.75, '#ea580c');
                mGrad.addColorStop(1, '#7f1d1d');
                ctx.globalAlpha = 1;
                ctx.fillStyle = mGrad;
                ctx.beginPath();
                ctx.arc(curX, curY, mr, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }
        } else if (s.kind === 'ground_eruption') {
          const isAzure = s.style === 'azure';
          const isJade = s.style === 'jade';
          if (isAzure) {
            // Lam Phượng: Twin sharp icy flame spires rising up from the meteor impact!
            ctx.save();
            ctx.globalAlpha = alpha * 0.9;
            ctx.fillStyle = '#38bdf8';
            ctx.strokeStyle = '#e0f2fe';
            ctx.lineWidth = 2;
            const h = rad * 1.15;
            ctx.beginPath();
            ctx.moveTo(-rad * 0.58, 0);
            ctx.lineTo(-rad * 0.28, -h * 0.86);
            ctx.lineTo(-rad * 0.08, -h * 0.3);
            ctx.lineTo(0, -h * 1.08);
            ctx.lineTo(rad * 0.08, -h * 0.3);
            ctx.lineTo(rad * 0.28, -h * 0.86);
            ctx.lineTo(rad * 0.58, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          } else if (isJade) {
            // Bích Phượng: Rising golden-jade lotus petal eruption!
            ctx.save();
            ctx.globalAlpha = alpha * 0.9;
            ctx.fillStyle = '#10b981';
            ctx.strokeStyle = '#fde047';
            ctx.lineWidth = 2.2;
            const h = rad * 0.96;
            [-0.45, 0, 0.45].forEach((off, idx) => {
              const ph = idx === 1 ? h * 1.12 : h * 0.78;
              ctx.beginPath();
              ctx.moveTo(off * rad, 4);
              ctx.quadraticCurveTo(off * rad - 18, -ph * 0.55, off * rad, -ph);
              ctx.quadraticCurveTo(off * rad + 18, -ph * 0.55, off * rad, 4);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            });
            ctx.restore();
          }
          ctx.scale(1, 0.42);
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, Math.PI * 2);
          ctx.strokeStyle = isAzure ? '#2563eb' : isJade ? '#059669' : '#dc2626';
          ctx.globalAlpha = alpha * 0.8;
          ctx.lineWidth = 10 * (1 - prog * 0.45);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.72, 0, Math.PI * 2);
          ctx.strokeStyle = isAzure ? '#e0f2fe' : isJade ? '#fef08a' : '#fef08a';
          ctx.globalAlpha = alpha * 0.88;
          ctx.lineWidth = 5 * (1 - prog * 0.4);
          ctx.stroke();
        } else if (s.kind === 'fire_ring') {
          const isAzure = s.style === 'azure';
          const isJade = s.style === 'jade';
          if (isAzure) {
            // Lam Phượng: Jagged 16-point icy flame crown ring!
            ctx.beginPath();
            for (let k = 0; k < 16; k++) {
              const a = (Math.PI * k) / 8 + prog * 0.8;
              const rr = k % 2 === 0 ? rad * 1.18 : rad * 0.76;
              if (k === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
              else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
            }
            ctx.closePath();
            ctx.strokeStyle = '#0284c7';
            ctx.globalAlpha = alpha * 0.88;
            ctx.lineWidth = 8 * (1 - prog * 0.4);
            ctx.stroke();
            ctx.strokeStyle = '#e0f2fe';
            ctx.lineWidth = 3;
            ctx.stroke();
          } else if (isJade) {
            // Bích Phượng: 8-petal gold-rimmed emerald lotus flame burst!
            ctx.save();
            ctx.rotate(prog * 0.9);
            ctx.globalAlpha = alpha * 0.9;
            ctx.fillStyle = 'rgba(16, 185, 129, 0.28)';
            ctx.strokeStyle = '#fde047';
            ctx.lineWidth = 2.6;
            for (let p = 0; p < 8; p++) {
              ctx.rotate(Math.PI / 4);
              ctx.beginPath();
              ctx.moveTo(0, -rad * 0.28);
              ctx.quadraticCurveTo(rad * 0.24, -rad * 0.72, 0, -rad * 1.12);
              ctx.quadraticCurveTo(-rad * 0.24, -rad * 0.72, 0, -rad * 0.28);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            }
            ctx.restore();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, rad, 0, Math.PI * 2);
            ctx.strokeStyle = '#dc2626';
            ctx.globalAlpha = alpha * 0.82;
            ctx.lineWidth = 13 * (1 - prog * 0.45);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 0, rad * 0.84, 0, Math.PI * 2);
            ctx.strokeStyle = '#f97316';
            ctx.globalAlpha = alpha * 0.9;
            ctx.lineWidth = 7.5 * (1 - prog * 0.4);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 0, rad * 0.68, 0, Math.PI * 2);
            ctx.strokeStyle = '#fef08a';
            ctx.globalAlpha = alpha * 0.92;
            ctx.lineWidth = 4 * (1 - prog * 0.35);
            ctx.stroke();
          }
        } else if (s.kind === 'aqua_ripple') {
          // Búa Thủy Tinh: wavy crystalline water-glass ring + iridescent inner ripple + orbiting pearl bubbles (Aqua / Coral)
          const isCoral = s.style === 'coral';
          ctx.save();
          const waves = 10;
          const amp = (4.8 + rad * 0.045) * (1 - prog * 0.35);
          const steps = 72;

          const glassGrad = ctx.createRadialGradient(0, 0, rad * 0.45, 0, 0, rad * 1.05);
          glassGrad.addColorStop(0, isCoral ? 'rgba(255, 228, 230, 0)' : 'rgba(224, 242, 254, 0)');
          glassGrad.addColorStop(0.75, isCoral ? 'rgba(251, 113, 133, 0.18)' : 'rgba(56, 189, 248, 0.16)');
          glassGrad.addColorStop(1, isCoral ? 'rgba(253, 224, 71, 0.14)' : 'rgba(244, 114, 182, 0.12)');
          ctx.globalAlpha = alpha * 0.9;
          ctx.fillStyle = glassGrad;
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          for (let st = 0; st <= steps; st++) {
            const ang = (st / steps) * Math.PI * 2;
            const wr = isCoral
              ? rad * (0.94 + Math.cos(ang * 5 + prog * 2.2) * 0.16)
              : rad + Math.sin(ang * waves + prog * 4.5) * amp;
            const px = Math.cos(ang) * wr;
            const py = Math.sin(ang) * wr;
            if (st === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.strokeStyle = isCoral ? '#fb7185' : '#38bdf8';
          ctx.globalAlpha = alpha * 0.85;
          ctx.lineWidth = 6.5 * (1 - prog * 0.4);
          ctx.stroke();

          ctx.strokeStyle = '#ffffff';
          ctx.globalAlpha = alpha * 0.92;
          ctx.lineWidth = 2.4 * (1 - prog * 0.3);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.84, prog * 1.4 - 0.6, prog * 1.4 + 1.1);
          ctx.strokeStyle = isCoral ? '#fef08a' : '#f5d0fe';
          ctx.globalAlpha = alpha * 0.78;
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'round';
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.84, prog * 1.4 + 2.5, prog * 1.4 + 4.2);
          ctx.strokeStyle = isCoral ? '#fecdd3' : '#bae6fd';
          ctx.globalAlpha = alpha * 0.78;
          ctx.lineWidth = 3.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.64, 0, Math.PI * 2);
          ctx.strokeStyle = isCoral ? '#fda4af' : '#7dd3fc';
          ctx.globalAlpha = alpha * 0.62;
          ctx.lineWidth = 2.8 * (1 - prog * 0.35);
          ctx.stroke();

          const beadCount = 8;
          for (let b = 0; b < beadCount; b++) {
            const ang = (Math.PI * 2 * b) / beadCount + prog * 0.9;
            const br = rad + Math.sin(ang * waves + prog * 4.5) * amp;
            const bx = Math.cos(ang) * br;
            const by = Math.sin(ang) * br;
            const beadR = (4.2 + (b % 2) * 1.6) * (1 - prog * 0.35);
            if (beadR > 1) {
              ctx.globalAlpha = alpha * 0.92;
              ctx.fillStyle = isCoral
                ? (b % 2 === 0 ? 'rgba(255, 228, 230, 0.82)' : 'rgba(254, 240, 138, 0.8)')
                : (b % 2 === 0 ? 'rgba(224, 242, 254, 0.75)' : 'rgba(251, 207, 232, 0.75)');
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.arc(bx, by, beadR, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = '#ffffff';
              ctx.beginPath();
              ctx.arc(bx - beadR * 0.3, by - beadR * 0.3, beadR * 0.3, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.restore();
        } else if (s.kind === 'frost_mandala') {
          // Búa Băng Giá: rotating 6-point hexagonal crystalline frost mandala (Glacier / Amethyst / Sakura Ice)
          const fStyle = s.style || 'glacier';
          const fm =
            fStyle === 'amethyst'
              ? { g0: 'rgba(243, 232, 255, 0.3)', g1: 'rgba(192, 132, 252, 0.18)', g2: 'rgba(126, 34, 206, 0)', outer: '#a855f7', arm: '#f3e8ff', inner: '#d8b4fe' }
              : fStyle === 'sakura_ice'
              ? { g0: 'rgba(255, 241, 242, 0.3)', g1: 'rgba(244, 114, 182, 0.18)', g2: 'rgba(190, 24, 93, 0)', outer: '#ec4899', arm: '#ffe4e6', inner: '#fbcfe8' }
              : { g0: 'rgba(236, 254, 255, 0.28)', g1: 'rgba(34, 211, 238, 0.16)', g2: 'rgba(2, 132, 199, 0)', outer: '#06b6d4', arm: '#ecfeff', inner: '#67e8f9' };
          ctx.save();
          ctx.rotate(prog * 0.75);

          const frostGrad = ctx.createRadialGradient(0, 0, rad * 0.15, 0, 0, rad * 1.08);
          frostGrad.addColorStop(0, fm.g0);
          frostGrad.addColorStop(0.65, fm.g1);
          frostGrad.addColorStop(1, fm.g2);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = frostGrad;
          ctx.beginPath();
          ctx.arc(0, 0, rad * 1.08, 0, Math.PI * 2);
          ctx.fill();

          if (fStyle === 'sakura_ice') {
            // Tuyết Anh Đào: 6 delicate V-notched sakura-ice blossom petals!
            for (let p = 0; p < 6; p++) {
              ctx.save();
              ctx.rotate((Math.PI * 2 * p) / 6);
              ctx.fillStyle = p % 2 === 0 ? 'rgba(251, 207, 232, 0.72)' : 'rgba(255, 241, 242, 0.82)';
              ctx.strokeStyle = '#ec4899';
              ctx.lineWidth = 2.6;
              ctx.globalAlpha = alpha * 0.94;
              ctx.beginPath();
              ctx.moveTo(0, -rad * 0.14);
              ctx.bezierCurveTo(-rad * 0.34, -rad * 0.36, -rad * 0.38, -rad * 0.92, -rad * 0.12, -rad * 1.06);
              ctx.lineTo(0, -rad * 0.88);
              ctx.lineTo(rad * 0.12, -rad * 1.06);
              ctx.bezierCurveTo(rad * 0.38, -rad * 0.92, rad * 0.34, -rad * 0.36, 0, -rad * 0.14);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
              ctx.restore();
            }
          } else {
            ctx.beginPath();
            for (let v = 0; v < 12; v++) {
              const ang = (Math.PI * 2 * v) / 12;
              const vr = v % 2 === 0 ? rad * 1.12 : rad * 0.82;
              const px = Math.cos(ang) * vr;
              const py = Math.sin(ang) * vr;
              if (v === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.strokeStyle = fm.outer;
            ctx.globalAlpha = alpha * 0.85;
            ctx.lineWidth = 6 * (1 - prog * 0.4);
            ctx.lineJoin = 'miter';
            ctx.stroke();
            ctx.strokeStyle = '#ffffff';
            ctx.globalAlpha = alpha * 0.96;
            ctx.lineWidth = 2.4 * (1 - prog * 0.3);
            ctx.stroke();
          }

          ctx.strokeStyle = fm.arm;
          ctx.globalAlpha = alpha * 0.88;
          ctx.lineWidth = 2.2 * (1 - prog * 0.3);
          ctx.lineCap = 'round';
          for (let arm = 0; arm < 6; arm++) {
            const ang = (Math.PI * 2 * arm) / 6;
            const c = Math.cos(ang);
            const sn = Math.sin(ang);
            const r1 = rad * 0.34;
            const r2 = rad * 1.08;
            ctx.beginPath();
            ctx.moveTo(c * r1, sn * r1);
            ctx.lineTo(c * r2, sn * r2);
            ctx.stroke();

            const rb = rad * 0.74;
            const bx = c * rb;
            const by = sn * rb;
            const barbLen = rad * 0.16;
            ctx.beginPath();
            ctx.moveTo(bx + Math.cos(ang + 0.62) * barbLen, by + Math.sin(ang + 0.62) * barbLen);
            ctx.lineTo(bx, by);
            ctx.lineTo(bx + Math.cos(ang - 0.62) * barbLen, by + Math.sin(ang - 0.62) * barbLen);
            ctx.stroke();
          }

          ctx.rotate(-prog * 1.5);
          ctx.beginPath();
          for (let hIdx = 0; hIdx < 6; hIdx++) {
            const ang = (Math.PI * 2 * hIdx) / 6 + Math.PI / 6;
            const hr = rad * 0.56;
            const px = Math.cos(ang) * hr;
            const py = Math.sin(ang) * hr;
            if (hIdx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.strokeStyle = fm.inner;
          ctx.globalAlpha = alpha * 0.82;
          ctx.lineWidth = 3 * (1 - prog * 0.35);
          ctx.stroke();
          ctx.restore();
        } else if (s.kind === 'diamond_burst') {
          const dStyle = s.style || 'sapphire';
          const rayA = dStyle === 'ruby' ? '#fef08a' : dStyle === 'obsidian' ? '#facc15' : '#fef08a';
          const rayB = dStyle === 'ruby' ? '#fb7185' : dStyle === 'obsidian' ? '#94a3b8' : '#7dd3fc';
          const outerRing = dStyle === 'obsidian' ? '#e2e8f0' : '#ffffff';
          const innerRing = dStyle === 'ruby' ? '#f43f5e' : dStyle === 'obsidian' ? '#facc15' : '#fde047';
          if (dStyle === 'ruby') {
            // Hồng Ngọc: Royal faceted octagonal gem ring + 8 sharp spear-cut rays!
            ctx.save();
            ctx.rotate(prog * 1.1);
            for (let rIdx = 0; rIdx < 8; rIdx++) {
              ctx.rotate(Math.PI / 4);
              ctx.fillStyle = rIdx % 2 === 0 ? '#f43f5e' : '#fde047';
              ctx.strokeStyle = '#fff1f2';
              ctx.lineWidth = 1.4;
              ctx.globalAlpha = alpha * 0.9;
              ctx.beginPath();
              ctx.moveTo(rad * 0.25, -7);
              ctx.lineTo(rad * 1.24, 0);
              ctx.lineTo(rad * 0.25, 7);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            }
            ctx.restore();
            ctx.beginPath();
            for (let o = 0; o < 8; o++) {
              const a = (Math.PI * 2 * o) / 8 + Math.PI / 8;
              const px = Math.cos(a) * rad * 0.94;
              const py = Math.sin(a) * rad * 0.94;
              if (o === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.strokeStyle = '#f43f5e';
            ctx.globalAlpha = alpha * 0.94;
            ctx.lineWidth = 6;
            ctx.stroke();
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 2.4;
            ctx.stroke();
          } else if (dStyle === 'obsidian') {
            // Hắc Kim Cương: Razor-sharp dark 6-point star core + blazing white-gold rim!
            ctx.save();
            ctx.rotate(prog * 1.0);
            ctx.beginPath();
            for (let k = 0; k < 12; k++) {
              const a = (Math.PI * 2 * k) / 12;
              const r = k % 2 === 0 ? rad * 1.22 : rad * 0.56;
              const px = Math.cos(a) * r;
              const py = Math.sin(a) * r;
              if (k === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
            ctx.strokeStyle = '#facc15';
            ctx.lineWidth = 4.2;
            ctx.globalAlpha = alpha * 0.95;
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.6;
            ctx.stroke();
            ctx.restore();
          } else {
            ctx.save();
            ctx.rotate(prog * 1.1);
            for (let rIdx = 0; rIdx < 12; rIdx++) {
              ctx.rotate(Math.PI / 6);
              ctx.beginPath();
              ctx.moveTo(rad * 0.2, 0);
              ctx.lineTo(rad * 1.15, 0);
              ctx.strokeStyle = rIdx % 2 === 0 ? rayA : rayB;
              ctx.globalAlpha = alpha * 0.8;
              ctx.lineWidth = 4.2 * (1 - prog * 0.4);
              ctx.lineCap = 'round';
              ctx.stroke();
            }
            ctx.restore();
            ctx.beginPath();
            ctx.arc(0, 0, rad, 0, Math.PI * 2);
            ctx.strokeStyle = outerRing;
            ctx.globalAlpha = alpha * 0.92;
            ctx.lineWidth = 6 * (1 - prog * 0.45);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 0, rad * 0.72, 0, Math.PI * 2);
            ctx.strokeStyle = innerRing;
            ctx.globalAlpha = alpha * 0.85;
            ctx.lineWidth = 4;
            ctx.stroke();
          }
        } else if (s.kind === 'magma_fissure') {
          // 🌋 MYTHIC #1: ĐỊA CHẤN DUNG NHAM — Cracked Tectonic Ground + Boiling Lava Crater + Surging Molten Lava Fountain & Arcing Streams!
          const ms = s.style || 'molten';
          const cDark = ms === 'abyss' ? '#0f172a' : ms === 'amethyst' ? '#1e0b36' : '#291512';
          const cOut = ms === 'abyss' ? '#0284c7' : ms === 'amethyst' ? '#a21caf' : '#dc2626';
          const cMid = ms === 'abyss' ? '#22d3ee' : ms === 'amethyst' ? '#e879f9' : '#f97316';
          const cHot = ms === 'abyss' ? '#e0f2fe' : ms === 'amethyst' ? '#fae8ff' : '#fef08a';
          const holdAlpha = prog < 0.55 ? 1.0 : Math.max(0, 1 - (prog - 0.55) / 0.45);
          const eruptRise = Math.min(1, prog * 3.6);
          ctx.save();

          // 1. 7 Deep Branching Tectonic Fault Cracks radiating across the ground
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          const cracks = 7;
          for (let c = 0; c < cracks; c++) {
            const baseAng = (Math.PI * 2 * c) / cracks + (c % 2) * 0.14;
            const len = rad * (0.86 + (c % 3) * 0.1);
            ctx.beginPath();
            ctx.moveTo(0, 16);
            let bx = 0;
            let by = 16;
            for (let sg = 1; sg <= 4; sg++) {
              const t = sg / 4;
              const jag = ((c + sg) % 2 === 0 ? 1 : -1) * (9 + sg * 2.8);
              const px = Math.cos(baseAng) * len * t - Math.sin(baseAng) * jag;
              const py = 16 + (Math.sin(baseAng) * len * t + Math.cos(baseAng) * jag) * 0.55;
              ctx.lineTo(px, py);
              if (sg === 2) {
                bx = px;
                by = py;
              }
            }
            ctx.strokeStyle = cDark;
            ctx.globalAlpha = holdAlpha * 0.85;
            ctx.lineWidth = 11 * (1 - prog * 0.35);
            ctx.stroke();
            ctx.strokeStyle = cOut;
            ctx.globalAlpha = holdAlpha * 0.94;
            ctx.lineWidth = 6.5 * (1 - prog * 0.35);
            ctx.stroke();
            ctx.strokeStyle = cHot;
            ctx.globalAlpha = holdAlpha;
            ctx.lineWidth = 2.6 * (1 - prog * 0.3);
            ctx.stroke();
            const forkAng = baseAng + (c % 2 === 0 ? 0.48 : -0.48);
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + Math.cos(forkAng) * len * 0.28, by + Math.sin(forkAng) * len * 0.16);
            ctx.strokeStyle = cMid;
            ctx.globalAlpha = holdAlpha * 0.88;
            ctx.lineWidth = 3.5 * (1 - prog * 0.35);
            ctx.stroke();
          }

          // 2. Crater Pool at epicenter — distinct silhouette per skin!
          const poolRx = rad * (0.44 + eruptRise * 0.16);
          const poolRy = poolRx * 0.44;
          const poolGrad = ctx.createRadialGradient(0, 16, 4, 0, 16, poolRx);
          if (ms === 'amethyst') {
            // Hắc Long Hư Không: pitch-black void core ringed by vivid violet & magenta!
            poolGrad.addColorStop(0, '#090314');
            poolGrad.addColorStop(0.38, '#1e0b36');
            poolGrad.addColorStop(0.68, cOut);
            poolGrad.addColorStop(0.88, cMid);
            poolGrad.addColorStop(1, cHot);
          } else {
            poolGrad.addColorStop(0, '#ffffff');
            poolGrad.addColorStop(0.28, cHot);
            poolGrad.addColorStop(0.62, cMid);
            poolGrad.addColorStop(0.88, cOut);
            poolGrad.addColorStop(1, cDark);
          }
          ctx.globalAlpha = holdAlpha * 0.95;
          ctx.fillStyle = poolGrad;
          ctx.strokeStyle = ms === 'amethyst' ? cHot : cDark;
          ctx.lineWidth = ms === 'amethyst' ? 3 : 4;
          ctx.beginPath();
          if (ms === 'abyss') {
            // Giao Long Bão Điện: jagged lightning-scarred rift polygon
            const segs = 14;
            for (let k = 0; k < segs; k++) {
              const a = (Math.PI * 2 * k) / segs;
              const j = k % 2 === 0 ? 1.18 : 0.72;
              const px = Math.cos(a) * poolRx * j;
              const py = 16 + Math.sin(a) * poolRy * j;
              if (k === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
          } else if (ms === 'amethyst') {
            // Hắc Long Hư Không: sharp 8-point void star/bat-wing fissure
            const pts = 16;
            for (let k = 0; k < pts; k++) {
              const a = (Math.PI * 2 * k) / pts;
              const j = k % 2 === 0 ? 1.24 : 0.56;
              const px = Math.cos(a) * poolRx * j;
              const py = 16 + Math.sin(a) * poolRy * j;
              if (k === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
          } else {
            ctx.ellipse(0, 16, poolRx, poolRy, 0, 0, Math.PI * 2);
          }
          ctx.fill();
          ctx.stroke();

          // Distinct vertical crest silhouette per paid skin
          if (ms === 'abyss') {
            // Tall razor-sharp blue-flame lightning spire rising from the rift
            ctx.globalAlpha = holdAlpha * 0.92;
            ctx.fillStyle = cMid;
            ctx.strokeStyle = cHot;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(-poolRx * 0.34, 14);
            ctx.lineTo(-poolRx * 0.14, 14 - rad * 0.62 * eruptRise);
            ctx.lineTo(0, 14 - rad * 0.88 * eruptRise);
            ctx.lineTo(poolRx * 0.14, 14 - rad * 0.58 * eruptRise);
            ctx.lineTo(poolRx * 0.34, 14);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else if (ms === 'amethyst') {
            // Tall dark eclipse twin-wing spikes tearing upward out of the void crater
            ctx.globalAlpha = holdAlpha * 0.92;
            ctx.fillStyle = '#090314';
            ctx.strokeStyle = cMid;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(-poolRx * 0.56, 14);
            ctx.lineTo(-poolRx * 0.38, 14 - rad * 0.54 * eruptRise);
            ctx.lineTo(-poolRx * 0.12, 14 - rad * 0.24 * eruptRise);
            ctx.lineTo(0, 14 - rad * 0.72 * eruptRise);
            ctx.lineTo(poolRx * 0.12, 14 - rad * 0.24 * eruptRise);
            ctx.lineTo(poolRx * 0.38, 14 - rad * 0.54 * eruptRise);
            ctx.lineTo(poolRx * 0.56, 14);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }

          // Bubbling lava blisters popping on the crater surface
          for (let bl = 0; bl < 4; bl++) {
            const bPhase = (prog * 3 + bl * 0.25) % 1;
            const bx = (bl - 1.5) * poolRx * 0.44;
            const by = 16 + Math.sin(bl * 2.1) * poolRy * 0.38;
            const br = (4 + bPhase * 8) * (1 - Math.max(0, bPhase - 0.72) * 3.2);
            if (br > 1.5) {
              ctx.globalAlpha = holdAlpha * 0.9;
              ctx.fillStyle = cHot;
              ctx.strokeStyle = cOut;
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.arc(bx, by, br, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            }
          }

          // 3. SURGING THICK MOLTEN LAVA GEYSER FOUNTAIN BLASTING SKYWARD + 6 ARCING LAVA STREAMS!
          const geyserH = rad * (0.55 + eruptRise * 0.85) * (1 - Math.max(0, prog - 0.65) * 0.7);
          const geyserW = 28 + eruptRise * 12;
          const wobble = Math.sin(prog * 22) * 5;

          // 6 Parabolic Liquid Molten Lava Fountain Jets arching LEFT & RIGHT out of the peak!
          const jetConfigs = [
            { dir: -1, reachX: 0.96, peakY: 1.04, endY: 0.26, thick: 9.5 },
            { dir: 1, reachX: 0.96, peakY: 1.04, endY: 0.26, thick: 9.5 },
            { dir: -1, reachX: 0.66, peakY: 1.24, endY: 0.14, thick: 8 },
            { dir: 1, reachX: 0.66, peakY: 1.24, endY: 0.14, thick: 8 },
            { dir: -1, reachX: 1.18, peakY: 0.74, endY: 0.22, thick: 7 },
            { dir: 1, reachX: 1.18, peakY: 0.74, endY: 0.22, thick: 7 },
          ];
          const jetProg = Math.min(1, prog * 2.6);
          jetConfigs.forEach((jc) => {
            const tx = jc.dir * rad * jc.reachX * jetProg;
            const py = -geyserH * jc.peakY;
            const ey = 16 - geyserH * jc.endY + prog * 36;
            const cpx = tx * 0.48;
            ctx.save();
            ctx.lineCap = 'round';
            // Dark crimson outer molten skin
            ctx.globalAlpha = holdAlpha * 0.92;
            ctx.strokeStyle = cOut;
            ctx.lineWidth = jc.thick * (1 - prog * 0.25);
            ctx.beginPath();
            ctx.moveTo(jc.dir * 6, 8);
            ctx.quadraticCurveTo(cpx, py, tx, ey);
            ctx.stroke();
            // Bright orange molten flow
            ctx.strokeStyle = cMid;
            ctx.lineWidth = jc.thick * 0.62 * (1 - prog * 0.25);
            ctx.stroke();
            // Incandescent yellow-white liquid highlight
            ctx.strokeStyle = cHot;
            ctx.lineWidth = jc.thick * 0.26 * (1 - prog * 0.25);
            ctx.stroke();
            // Thick rounded molten lava globule splashing at stream tip!
            const globR = (jc.thick * 0.68) * (1 - prog * 0.3);
            ctx.fillStyle = cHot;
            ctx.strokeStyle = cOut;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(tx, ey, Math.max(2, globR), 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          });

          // Wide Jagged Multi-Spiked Volcanic Magma Eruption Crown (7 sharp flaring lava tongues fanning outward!)
          const crownW = poolRx * 1.15;
          const flareH = geyserH * 0.92;
          const colGrad = ctx.createLinearGradient(0, 18, 0, -flareH);
          colGrad.addColorStop(0, cOut);
          colGrad.addColorStop(0.35, cMid);
          colGrad.addColorStop(0.72, cHot);
          colGrad.addColorStop(1, cOut);
          ctx.globalAlpha = holdAlpha * 0.94;
          ctx.fillStyle = colGrad;
          ctx.strokeStyle = cOut;
          ctx.lineWidth = 2.6;
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(-crownW * 0.72, 16);
          ctx.lineTo(-crownW * 1.05, -flareH * 0.44);
          ctx.lineTo(-crownW * 0.68, -flareH * 0.28);
          ctx.lineTo(-crownW * 0.62 + wobble * 0.4, -flareH * 0.84);
          ctx.lineTo(-crownW * 0.28, -flareH * 0.46);
          ctx.lineTo(-crownW * 0.08 - wobble * 0.3, -flareH * 1.04);
          ctx.lineTo(crownW * 0.14, -flareH * 0.56);
          ctx.lineTo(crownW * 0.52 + wobble * 0.4, -flareH * 0.90);
          ctx.lineTo(crownW * 0.62, -flareH * 0.34);
          ctx.lineTo(crownW * 1.04, -flareH * 0.48);
          ctx.lineTo(crownW * 0.72, 16);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Inner Incandescent White-Gold Jagged Flame-Lava Blast Core
          const innerGrad = ctx.createLinearGradient(0, 16, 0, -flareH * 0.76);
          innerGrad.addColorStop(0, '#ffffff');
          innerGrad.addColorStop(0.55, cHot);
          innerGrad.addColorStop(1, cMid);
          ctx.globalAlpha = holdAlpha * 0.95;
          ctx.fillStyle = innerGrad;
          ctx.beginPath();
          ctx.moveTo(-crownW * 0.46, 15);
          ctx.lineTo(-crownW * 0.62, -flareH * 0.36);
          ctx.lineTo(-crownW * 0.34, -flareH * 0.24);
          ctx.lineTo(-crownW * 0.28, -flareH * 0.66);
          ctx.lineTo(-crownW * 0.06, -flareH * 0.34);
          ctx.lineTo(crownW * 0.04, -flareH * 0.78);
          ctx.lineTo(crownW * 0.26, -flareH * 0.38);
          ctx.lineTo(crownW * 0.56, -flareH * 0.42);
          ctx.lineTo(crownW * 0.46, 15);
          ctx.closePath();
          ctx.fill();

          // 4. 4 Cracked Obsidian Crust Chunks framing the erupting crater lip
          const rockGrow = Math.min(1, prog * 3.4) * (1 - prog * 0.3);
          [
            { x: -poolRx * 0.78, y: 18, h: 26, w: 12, rot: -0.35 },
            { x: poolRx * 0.78, y: 18, h: 26, w: 12, rot: 0.35 },
            { x: -poolRx * 0.42, y: 24, h: 20, w: 10, rot: -0.18 },
            { x: poolRx * 0.42, y: 24, h: 20, w: 10, rot: 0.18 },
          ].forEach((rk) => {
            ctx.save();
            ctx.translate(rk.x, rk.y);
            ctx.rotate(rk.rot);
            ctx.globalAlpha = holdAlpha * 0.94;
            ctx.fillStyle = cDark;
            ctx.strokeStyle = cMid;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(-rk.w * rockGrow, 6);
            ctx.lineTo(0, -rk.h * rockGrow);
            ctx.lineTo(rk.w * rockGrow, 6);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          });

          // 5. Perspective Seismic Ring around the crater
          ctx.globalAlpha = alpha * 0.72;
          ctx.strokeStyle = cMid;
          ctx.lineWidth = 4 * (1 - prog * 0.4);
          ctx.beginPath();
          ctx.ellipse(0, 16, rad * 1.02, rad * 0.48, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else if (s.kind === 'dragon_breath') {
          // 🐉 MYTHIC #2: HEROIC FRONT-FACING ROARING ANCIENT DRAGON + SOLID-CORE BLAZING INFERNO BREATH TORRENT!
          const ms = s.style || 'molten';
          const cInk = ms === 'abyss' ? '#082f49' : ms === 'amethyst' ? '#2e1065' : '#450a0a';
          const cDark = ms === 'abyss' ? '#0c4a6e' : ms === 'amethyst' ? '#581c87' : '#991b1b';
          const cOut = ms === 'abyss' ? '#0284c7' : ms === 'amethyst' ? '#c026d3' : '#ef4444';
          const cMid = ms === 'abyss' ? '#38bdf8' : ms === 'amethyst' ? '#e879f9' : '#f97316';
          const cBright = ms === 'abyss' ? '#7dd3fc' : ms === 'amethyst' ? '#f0abfc' : '#facc15';
          const cHot = ms === 'abyss' ? '#e0f2fe' : ms === 'amethyst' ? '#fae8ff' : '#fef08a';
          const cHorn = ms === 'abyss' ? '#bae6fd' : ms === 'amethyst' ? '#f5d0fe' : '#fde047';

          // Hold majestic presence for first 58%, then fade smoothly; massive Dragon + shorter translucent flame breath!
          const holdAlpha = prog < 0.58 ? 1.0 : Math.max(0, 1 - (prog - 0.58) / 0.42);
          ctx.save();
          const rise = Math.min(1, prog * 4.0);
          const scalePop = 0.78 + rise * 0.28;
          const liftY = -prog * 12;
          ctx.translate(0, liftY);
          ctx.scale(scalePop, scalePop);

          // 1. Majestic Full-Scale Sweeping Dragon Flame Wings (grand Ultimate silhouette!)
          const wSpan = rad * (0.76 + rise * 0.48);
          const wFlap = Math.sin(prog * Math.PI * 2.4) * 0.13;
          [-1, 1].forEach((sign) => {
            ctx.save();
            ctx.translate(0, -38);
            ctx.scale(sign, 1);
            ctx.rotate(-0.15 + wFlap);

            const wingGrad = ctx.createLinearGradient(14, -wSpan * 0.55, wSpan * 1.05, wSpan * 0.18);
            wingGrad.addColorStop(0, cDark);
            wingGrad.addColorStop(0.5, cOut);
            wingGrad.addColorStop(1, cMid);

            ctx.globalAlpha = holdAlpha * 0.88;
            ctx.fillStyle = wingGrad;
            ctx.strokeStyle = cInk;
            ctx.lineWidth = 3.2;
            if (ms === 'abyss') {
              // Lam Viêm Long: Jagged electric-fin storm wings with sharp blade tips & zigzag ribs!
              ctx.lineJoin = 'miter';
              ctx.beginPath();
              ctx.moveTo(14, 0);
              ctx.lineTo(wSpan * 0.42, -wSpan * 0.56);
              ctx.lineTo(wSpan * 0.78, -wSpan * 0.72);
              ctx.lineTo(wSpan * 1.18, -wSpan * 0.54);
              ctx.lineTo(wSpan * 0.86, -wSpan * 0.30);
              ctx.lineTo(wSpan * 1.06, -wSpan * 0.14);
              ctx.lineTo(wSpan * 0.76, 0.02 * wSpan);
              ctx.lineTo(wSpan * 0.90, 0.22 * wSpan);
              ctx.lineTo(wSpan * 0.54, 0.14 * wSpan);
              ctx.lineTo(wSpan * 0.42, 0.30 * wSpan);
              ctx.lineTo(18, 22);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();

              // Crisp electric lightning-arc ribs surging across the wing
              ctx.strokeStyle = '#e0f2fe';
              ctx.globalAlpha = holdAlpha * 0.95;
              ctx.lineWidth = 2.6;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(14, 0);
              ctx.lineTo(wSpan * 0.44, -wSpan * 0.46);
              ctx.lineTo(wSpan * 0.76, -wSpan * 0.62);
              ctx.lineTo(wSpan * 1.12, -wSpan * 0.52);
              ctx.moveTo(wSpan * 0.44, -wSpan * 0.46);
              ctx.lineTo(wSpan * 0.62, -wSpan * 0.28);
              ctx.lineTo(wSpan * 0.98, -wSpan * 0.14);
              ctx.moveTo(wSpan * 0.44, -wSpan * 0.30);
              ctx.lineTo(wSpan * 0.58, -wSpan * 0.02);
              ctx.lineTo(wSpan * 0.84, 0.20 * wSpan);
              ctx.stroke();
            } else if (ms === 'amethyst') {
              // Tử Long Nham: Dark obsidian crystal-claw wings with sharp outer spurs!
              const obsWing = ctx.createLinearGradient(14, -wSpan * 0.6, wSpan * 1.08, wSpan * 0.24);
              obsWing.addColorStop(0, '#090314');
              obsWing.addColorStop(0.55, '#4c1d95');
              obsWing.addColorStop(0.88, '#c026d3');
              obsWing.addColorStop(1, '#f5d0fe');
              ctx.fillStyle = obsWing;
              ctx.lineJoin = 'miter';
              ctx.beginPath();
              ctx.moveTo(14, 0);
              ctx.lineTo(wSpan * 0.38, -wSpan * 0.68);
              ctx.lineTo(wSpan * 0.56, -wSpan * 0.56);
              ctx.lineTo(wSpan * 1.14, -wSpan * 0.68);
              ctx.lineTo(wSpan * 0.94, -wSpan * 0.28);
              ctx.lineTo(wSpan * 1.08, -wSpan * 0.08);
              ctx.lineTo(wSpan * 0.74, 0.08 * wSpan);
              ctx.lineTo(wSpan * 0.78, 0.30 * wSpan);
              ctx.lineTo(wSpan * 0.42, 0.18 * wSpan);
              ctx.lineTo(18, 22);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();

              // Luminous magenta crystal-vein fractures
              ctx.strokeStyle = '#f5d0fe';
              ctx.globalAlpha = holdAlpha * 0.92;
              ctx.lineWidth = 2.4;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(14, 0);
              ctx.lineTo(wSpan * 0.38, -wSpan * 0.64);
              ctx.lineTo(wSpan * 1.08, -wSpan * 0.64);
              ctx.moveTo(wSpan * 0.38, -wSpan * 0.52);
              ctx.lineTo(wSpan * 0.98, -wSpan * 0.08);
              ctx.moveTo(wSpan * 0.34, -wSpan * 0.32);
              ctx.lineTo(wSpan * 0.74, 0.26 * wSpan);
              ctx.stroke();
            } else {
              // Default Molten: Sweeping bat-flame wings with curved golden ribs
              ctx.lineJoin = 'round';
              ctx.beginPath();
              ctx.moveTo(14, 0);
              ctx.quadraticCurveTo(wSpan * 0.48, -wSpan * 0.72, wSpan * 1.12, -wSpan * 0.52);
              ctx.quadraticCurveTo(wSpan * 0.84, -wSpan * 0.22, wSpan * 0.96, -wSpan * 0.06);
              ctx.quadraticCurveTo(wSpan * 0.66, 0.04 * wSpan, wSpan * 0.72, wSpan * 0.24);
              ctx.quadraticCurveTo(wSpan * 0.4, wSpan * 0.14, 18, 22);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();

              // Glowing hot inner flame membrane
              const innerGrad = ctx.createLinearGradient(18, -wSpan * 0.35, wSpan * 0.85, 16);
              innerGrad.addColorStop(0, cBright);
              innerGrad.addColorStop(0.6, cMid);
              innerGrad.addColorStop(1, cOut);
              ctx.globalAlpha = holdAlpha * 0.78;
              ctx.fillStyle = innerGrad;
              ctx.beginPath();
              ctx.moveTo(18, 4);
              ctx.quadraticCurveTo(wSpan * 0.46, -wSpan * 0.5, wSpan * 0.88, -wSpan * 0.38);
              ctx.quadraticCurveTo(wSpan * 0.56, -wSpan * 0.04, 22, 16);
              ctx.closePath();
              ctx.fill();

              // Crisp golden wing bone ribs
              ctx.strokeStyle = cHot;
              ctx.globalAlpha = holdAlpha * 0.94;
              ctx.lineWidth = 3.0;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(14, 0);
              ctx.quadraticCurveTo(wSpan * 0.48, -wSpan * 0.62, wSpan * 1.08, -wSpan * 0.5);
              ctx.moveTo(wSpan * 0.5, -wSpan * 0.35);
              ctx.lineTo(wSpan * 0.92, -wSpan * 0.06);
              ctx.moveTo(wSpan * 0.38, -wSpan * 0.22);
              ctx.lineTo(wSpan * 0.68, wSpan * 0.2);
              ctx.stroke();
            }
            ctx.restore();
          });

          // 2. TRANSLUCENT SHORTER DRAGON BREATH TORRENT (kept compact & see-through while Dragon stays grand!)
          const breathProg = Math.min(1, prog * 3.0);
          const breathLen = rad * (0.44 + breathProg * 0.44);
          const breathW = rad * (0.28 + breathProg * 0.40);
          const wave = Math.sin(prog * 22) * 7;

          ctx.save();
          ctx.translate(0, -28);

          if (ms === 'abyss') {
            // Lam Viêm Long: High-pressure focused cyan Plasma-Lightning Beam + crackling jagged arcs!
            const beamGrad = ctx.createLinearGradient(0, 0, 0, breathLen * 1.08);
            beamGrad.addColorStop(0, '#ffffff');
            beamGrad.addColorStop(0.32, '#7dd3fc');
            beamGrad.addColorStop(0.75, '#0284c7');
            beamGrad.addColorStop(1, 'rgba(2, 132, 199, 0)');
            ctx.globalAlpha = holdAlpha * 0.62;
            ctx.fillStyle = beamGrad;
            ctx.beginPath();
            ctx.moveTo(-12, 0);
            ctx.lineTo(-breathW * 0.46, breathLen * 1.02);
            ctx.lineTo(0, breathLen * 1.12);
            ctx.lineTo(breathW * 0.46, breathLen * 1.02);
            ctx.lineTo(12, 0);
            ctx.closePath();
            ctx.fill();

            // Sharp blinding white central plasma lance
            ctx.globalAlpha = holdAlpha * 0.85;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.moveTo(-5, 0);
            ctx.lineTo(-10, breathLen * 0.88);
            ctx.lineTo(0, breathLen * 1.04);
            ctx.lineTo(10, breathLen * 0.88);
            ctx.lineTo(5, 0);
            ctx.closePath();
            ctx.fill();

            // Twin crackling jagged lightning arcs racing down the beam
            [-1, 1].forEach((dir) => {
              ctx.beginPath();
              for (let t = 0; t <= 9; t++) {
                const f = t / 9;
                const jag = t === 0 ? 0 : ((t % 2 === 0 ? 1 : -1) * (8 + f * 16));
                const px = dir * (6 + f * breathW * 0.28) + jag * Math.cos(prog * 20);
                const py = f * breathLen * 1.0;
                if (t === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.strokeStyle = '#38bdf8';
              ctx.globalAlpha = holdAlpha * 0.9;
              ctx.lineWidth = 5;
              ctx.lineJoin = 'miter';
              ctx.stroke();
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 2;
              ctx.stroke();
            });
          } else if (ms === 'amethyst') {
            // Tử Long Nham: Dark Void Energy Beam with obsidian core & bright magenta spiral helices!
            const outerVoid = ctx.createLinearGradient(0, 0, 0, breathLen * 1.06);
            outerVoid.addColorStop(0, '#f0abfc');
            outerVoid.addColorStop(0.45, '#a21caf');
            outerVoid.addColorStop(0.85, '#3b0764');
            outerVoid.addColorStop(1, 'rgba(59, 7, 100, 0)');
            ctx.globalAlpha = holdAlpha * 0.72;
            ctx.fillStyle = outerVoid;
            ctx.beginPath();
            ctx.moveTo(-16, 0);
            ctx.lineTo(-breathW * 0.64, breathLen * 0.96);
            ctx.lineTo(0, breathLen * 1.08);
            ctx.lineTo(breathW * 0.64, breathLen * 0.96);
            ctx.lineTo(16, 0);
            ctx.closePath();
            ctx.fill();

            // Pitch-black shadow core contrasting against bright magenta walls!
            const darkCore = ctx.createLinearGradient(0, 0, 0, breathLen * 0.92);
            darkCore.addColorStop(0, '#090314');
            darkCore.addColorStop(0.6, '#1e0b36');
            darkCore.addColorStop(1, 'rgba(9, 3, 20, 0)');
            ctx.globalAlpha = holdAlpha * 0.86;
            ctx.fillStyle = darkCore;
            ctx.beginPath();
            ctx.moveTo(-8, 0);
            ctx.lineTo(-breathW * 0.24, breathLen * 0.86);
            ctx.lineTo(0, breathLen * 0.98);
            ctx.lineTo(breathW * 0.24, breathLen * 0.86);
            ctx.lineTo(8, 0);
            ctx.closePath();
            ctx.fill();

            // Twin bright magenta-white twisting spiral ribbons wrapping the dark beam
            [-1, 1].forEach((dir) => {
              ctx.beginPath();
              for (let t = 0; t <= 16; t++) {
                const f = t / 16;
                const rx = dir * Math.sin(f * Math.PI * 3.0 - prog * 18) * (10 + f * breathW * 0.42);
                const ry = f * breathLen * 0.92;
                if (t === 0) ctx.moveTo(rx, ry);
                else ctx.lineTo(rx, ry);
              }
              ctx.strokeStyle = '#e879f9';
              ctx.globalAlpha = holdAlpha * 0.9;
              ctx.lineWidth = 4.6;
              ctx.lineCap = 'round';
              ctx.stroke();
              ctx.strokeStyle = '#fae8ff';
              ctx.lineWidth = 1.8;
              ctx.stroke();
            });
          } else {
            // Default Molten: Layer A–F translucent crimson-gold fire cone + billowing fireballs
            const outerConeGrad = ctx.createLinearGradient(0, 0, 0, breathLen);
            outerConeGrad.addColorStop(0, cOut);
            outerConeGrad.addColorStop(0.5, cMid);
            outerConeGrad.addColorStop(0.85, cOut);
            outerConeGrad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.globalAlpha = holdAlpha * 0.42;
            ctx.fillStyle = outerConeGrad;
            ctx.beginPath();
            ctx.moveTo(-14, 0);
            ctx.bezierCurveTo(-breathW * 0.50 + wave, breathLen * 0.36, -breathW * 0.92 - wave, breathLen * 0.72, -breathW * 0.84, breathLen * 0.94);
            ctx.lineTo(-breathW * 0.48, breathLen * 0.82);
            ctx.lineTo(-breathW * 0.22, breathLen * 1.04);
            ctx.lineTo(0, breathLen * 0.86);
            ctx.lineTo(breathW * 0.22, breathLen * 1.04);
            ctx.lineTo(breathW * 0.48, breathLen * 0.82);
            ctx.lineTo(breathW * 0.84, breathLen * 0.94);
            ctx.bezierCurveTo(breathW * 0.92 + wave, breathLen * 0.72, breathW * 0.50 - wave, breathLen * 0.36, 14, 0);
            ctx.closePath();
            ctx.fill();

            // Layer B: Luminous translucent gold-orange inner fire stream
            const midConeGrad = ctx.createLinearGradient(0, 0, 0, breathLen * 0.90);
            midConeGrad.addColorStop(0, cHot);
            midConeGrad.addColorStop(0.45, cBright);
            midConeGrad.addColorStop(0.82, cMid);
            midConeGrad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.globalAlpha = holdAlpha * 0.40;
            ctx.fillStyle = midConeGrad;
            ctx.beginPath();
            ctx.moveTo(-10, 2);
            ctx.quadraticCurveTo(-breathW * 0.48 - wave * 0.4, breathLen * 0.46, -breathW * 0.56, breathLen * 0.86);
            ctx.lineTo(0, breathLen * 0.95);
            ctx.lineTo(breathW * 0.56, breathLen * 0.86);
            ctx.quadraticCurveTo(breathW * 0.48 + wave * 0.4, breathLen * 0.46, 10, 2);
            ctx.closePath();
            ctx.fill();

            // Layer C: 5 Soft Translucent Billowing Fireballs rushing down the shorter breath stream
            for (let b = 0; b < 5; b++) {
              const bf = ((prog * 2.2 + b / 5) % 1);
              const bx = Math.sin(bf * Math.PI * 2.8 + b * 2.1) * (breathW * 0.34 * bf);
              const by = 10 + bf * (breathLen * 0.78);
              const br = (9 + bf * 16) * (1 - Math.max(0, bf - 0.80) * 3.5);
              if (br > 2) {
                const fbGrad = ctx.createRadialGradient(bx, by, 1, bx, by, br);
                fbGrad.addColorStop(0, '#ffffff');
                fbGrad.addColorStop(0.4, cHot);
                fbGrad.addColorStop(0.75, cMid);
                fbGrad.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.globalAlpha = holdAlpha * 0.48;
                ctx.fillStyle = fbGrad;
                ctx.beginPath();
                ctx.arc(bx, by, br, 0, Math.PI * 2);
                ctx.fill();
              }
            }

            // Layer D: Luminous translucent white-gold core jet
            const coreGrad = ctx.createLinearGradient(0, 0, 0, breathLen * 0.68);
            coreGrad.addColorStop(0, '#ffffff');
            coreGrad.addColorStop(0.55, cHot);
            coreGrad.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.globalAlpha = holdAlpha * 0.56;
            ctx.fillStyle = coreGrad;
            ctx.beginPath();
            ctx.moveTo(-7, 0);
            ctx.quadraticCurveTo(-breathW * 0.22, breathLen * 0.36, 0, breathLen * 0.70);
            ctx.quadraticCurveTo(breathW * 0.22, breathLen * 0.36, 7, 0);
            ctx.closePath();
            ctx.fill();

            // Layer E: Twin translucent glowing fire ribbons surging downward
            [-1, 1].forEach((dir) => {
              ctx.beginPath();
              for (let t = 0; t <= 14; t++) {
                const f = t / 14;
                const rx = dir * Math.sin(f * Math.PI * 2.2 - prog * 18) * (7 + f * breathW * 0.34);
                const ry = f * breathLen * 0.82;
                if (t === 0) ctx.moveTo(rx, ry);
                else ctx.lineTo(rx, ry);
              }
              ctx.strokeStyle = '#ffffff';
              ctx.globalAlpha = holdAlpha * 0.60;
              ctx.lineWidth = 2.8;
              ctx.lineCap = 'round';
              ctx.stroke();
            });

            // Layer F: Soft translucent flame-crown flare at bottom
            const floorY = breathLen * 0.82;
            ctx.globalAlpha = holdAlpha * 0.44;
            ctx.fillStyle = cBright;
            ctx.beginPath();
            ctx.moveTo(-breathW * 0.98, floorY + 6);
            ctx.quadraticCurveTo(-breathW * 0.74, floorY - 16, -breathW * 0.48, floorY + 2);
            ctx.quadraticCurveTo(-breathW * 0.24, floorY - 14, 0, floorY + 3);
            ctx.quadraticCurveTo(breathW * 0.24, floorY - 14, breathW * 0.48, floorY + 2);
            ctx.quadraticCurveTo(breathW * 0.74, floorY - 16, breathW * 0.98, floorY + 6);
            ctx.quadraticCurveTo(0, floorY + 20, -breathW * 0.98, floorY + 6);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();

          // 3. MAJESTIC FULL-SCALE FRONT-FACING ROARING DRAGON HEAD (Heroic Ultimate Focal Point!)
          ctx.save();
          ctx.translate(0, -62);
          const headPulse = 1.18 + Math.sin(prog * Math.PI * 3.2) * 0.06;
          ctx.scale(headPulse, headPulse);
          ctx.globalAlpha = holdAlpha * 0.96;

          // Blazing fiery mane crest flaring behind skull
          ctx.fillStyle = cMid;
          ctx.strokeStyle = cInk;
          ctx.lineWidth = 2.2;
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(0, -48);
          ctx.lineTo(-14, -26);
          ctx.lineTo(-34, -36);
          ctx.lineTo(-24, -12);
          ctx.lineTo(-42, -8);
          ctx.lineTo(-24, 12);
          ctx.lineTo(24, 12);
          ctx.lineTo(42, -8);
          ctx.lineTo(24, -12);
          ctx.lineTo(34, -36);
          ctx.lineTo(14, -26);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Twin Dragon Horns — REPLACED cleanly per skin (one cohesive pair, zero double horns!)
          [-1, 1].forEach((sign) => {
            ctx.save();
            ctx.scale(sign, 1);
            if (ms === 'abyss') {
              // Lam Viêm Long: Wicked razor-sharp swept-back lightning-blade horns (sharp needle tips!)
              const antGrad = ctx.createLinearGradient(12, -14, 62, -76);
              antGrad.addColorStop(0, '#0c4a6e');
              antGrad.addColorStop(0.45, '#0284c7');
              antGrad.addColorStop(0.8, '#38bdf8');
              antGrad.addColorStop(1, '#ffffff');
              ctx.fillStyle = antGrad;
              ctx.strokeStyle = cInk;
              ctx.lineWidth = 2.2;
              ctx.lineJoin = 'miter';
              ctx.beginPath();
              ctx.moveTo(10, -18);
              ctx.lineTo(28, -44);
              ctx.lineTo(22, -46);
              ctx.lineTo(54, -74);
              ctx.lineTo(40, -40);
              ctx.lineTo(56, -42);
              ctx.lineTo(32, -24);
              ctx.lineTo(22, -8);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
              // Glowing electric spine down the main blade
              ctx.strokeStyle = '#e0f2fe';
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.moveTo(15, -20);
              ctx.lineTo(50, -70);
              ctx.stroke();
            } else if (ms === 'amethyst') {
              // Tử Long Nham: Long, slender needle-tipped Demon Overlord crescent horns curving fiercely inward!
              const voidGrad = ctx.createLinearGradient(10, -14, 52, -78);
              voidGrad.addColorStop(0, '#090314');
              voidGrad.addColorStop(0.38, '#581c87');
              voidGrad.addColorStop(0.75, '#e879f9');
              voidGrad.addColorStop(1, '#ffffff');
              ctx.fillStyle = voidGrad;
              ctx.strokeStyle = cInk;
              ctx.lineWidth = 2.2;
              ctx.lineJoin = 'miter';
              ctx.beginPath();
              ctx.moveTo(10, -16);
              ctx.quadraticCurveTo(50, -32, 46, -56);
              ctx.quadraticCurveTo(42, -68, 28, -78);
              ctx.quadraticCurveTo(56, -64, 58, -42);
              ctx.quadraticCurveTo(56, -22, 24, -6);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
              // Razor-sharp glowing magenta inner ridge
              ctx.strokeStyle = '#fae8ff';
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.moveTo(16, -18);
              ctx.quadraticCurveTo(50, -34, 46, -58);
              ctx.quadraticCurveTo(41, -68, 30, -76);
              ctx.stroke();
            } else {
              // Default Molten: Curved golden dragon horns
              const hornGrad = ctx.createLinearGradient(12, -16, 46, -60);
              hornGrad.addColorStop(0, cMid);
              hornGrad.addColorStop(0.55, cHorn);
              hornGrad.addColorStop(1, '#ffffff');
              ctx.fillStyle = hornGrad;
              ctx.strokeStyle = cInk;
              ctx.lineWidth = 2.4;
              ctx.lineJoin = 'round';
              ctx.beginPath();
              ctx.moveTo(11, -18);
              ctx.quadraticCurveTo(36, -40, 48, -60);
              ctx.quadraticCurveTo(44, -32, 23, -8);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            }
            ctx.restore();
          });

          // Armored Dragon Skull & Fierce Brow Plates
          ctx.fillStyle = cDark;
          ctx.strokeStyle = cInk;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(0, -34);
          ctx.lineTo(-25, -18);
          ctx.lineTo(-30, 3);
          ctx.lineTo(-19, 20);
          ctx.lineTo(0, 12);
          ctx.lineTo(19, 20);
          ctx.lineTo(30, 3);
          ctx.lineTo(25, -18);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Glowing golden brow-ridge trim
          ctx.strokeStyle = cHot;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(-24, -16);
          ctx.lineTo(-6, -6);
          ctx.moveTo(24, -16);
          ctx.lineTo(6, -6);
          ctx.stroke();

          // Inner Crimson Snout Bridge + Smoking Nostrils
          ctx.fillStyle = cOut;
          ctx.beginPath();
          ctx.moveTo(0, -24);
          ctx.lineTo(-14, -6);
          ctx.lineTo(-12, 11);
          ctx.lineTo(12, 11);
          ctx.lineTo(14, -6);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = cInk;
          ctx.beginPath();
          ctx.ellipse(-5, 5, 2.2, 3.2, -0.3, 0, Math.PI * 2);
          ctx.ellipse(5, 5, 2.2, 3.2, 0.3, 0, Math.PI * 2);
          ctx.fill();

          // Roaring Open Blazing Dragon Mouth (incandescent white-gold fire throat + 6 Razor-Sharp Fangs!)
          const throatGrad = ctx.createRadialGradient(0, 22, 2, 0, 22, 18);
          throatGrad.addColorStop(0, '#ffffff');
          throatGrad.addColorStop(0.55, cHot);
          throatGrad.addColorStop(1, cOut);
          ctx.fillStyle = throatGrad;
          ctx.strokeStyle = cInk;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(-18, 11);
          ctx.quadraticCurveTo(0, 5, 18, 11);
          ctx.lineTo(14, 34);
          ctx.quadraticCurveTo(0, 41, -14, 34);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // 6 Sharp Ivory-White Dragon Fangs
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = cInk;
          ctx.lineWidth = 1.4;
          [
            [-14, 11, -10, 24, -6, 11],
            [14, 11, 10, 24, 6, 11],
            [-4, 10, 0, 18, 4, 10],
            [-11, 33, -7, 23, -3, 34],
            [11, 33, 7, 23, 3, 34],
          ].forEach((f) => {
            ctx.beginPath();
            ctx.moveTo(f[0], f[1]);
            ctx.lineTo(f[2], f[3]);
            ctx.lineTo(f[4], f[5]);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          });

          // Fierce Slanted Glowing Dragon Eyes + Slit Pupils!
          ctx.fillStyle = cHot;
          ctx.strokeStyle = cInk;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(-24, -12);
          ctx.lineTo(-6, -3);
          ctx.lineTo(-17, 2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(24, -12);
          ctx.lineTo(6, -3);
          ctx.lineTo(17, 2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Vertical fierce dragon slit pupils
          ctx.fillStyle = cInk;
          ctx.beginPath();
          ctx.ellipse(-15, -5, 1.3, 3.6, 0.25, 0, Math.PI * 2);
          ctx.ellipse(15, -5, 1.3, 3.6, -0.25, 0, Math.PI * 2);
          ctx.fill();
          // White-hot eye glint
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(-18, -7, 1.8, 0, Math.PI * 2);
          ctx.arc(18, -7, 1.8, 0, Math.PI * 2);
          ctx.fill();

          // Clean integrated cheek spikes for Lam Viêm Long (fiercer than droopy mustache!)
          if (ms === 'abyss') {
            [-1, 1].forEach((sign) => {
              ctx.save();
              ctx.scale(sign, 1);
              ctx.fillStyle = '#38bdf8';
              ctx.strokeStyle = cInk;
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.moveTo(22, 6);
              ctx.lineTo(44, 2);
              ctx.lineTo(28, 13);
              ctx.lineTo(40, 18);
              ctx.lineTo(20, 18);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
              ctx.restore();
            });
          }

          ctx.restore();
          ctx.restore();
        } else if (s.kind === 'dragon_meteor_strike') {
          // Incoming blazing Dragon-Wrapped Meteor Head streaking down from the sky!
          const ms = s.style || 'molten';
          const cOut = ms === 'abyss' ? '#0284c7' : ms === 'amethyst' ? '#a21caf' : '#dc2626';
          const cMid = ms === 'abyss' ? '#38bdf8' : ms === 'amethyst' ? '#e879f9' : '#f97316';
          const cHot = ms === 'abyss' ? '#e0f2fe' : ms === 'amethyst' ? '#fae8ff' : '#fef08a';
          const ease = prog * prog;
          const curX = s.startDx * (1 - ease);
          const curY = s.startDy * (1 - ease);
          const sz = s.meteorSize || 18;
          ctx.save();
          const tailGrad = ctx.createLinearGradient(curX, curY, curX + s.startDx * 0.72, curY + s.startDy * 0.72);
          tailGrad.addColorStop(0, '#ffffff');
          tailGrad.addColorStop(0.22, cHot);
          tailGrad.addColorStop(0.55, cMid);
          tailGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.strokeStyle = tailGrad;
          ctx.lineWidth = sz * 1.45;
          ctx.lineCap = 'round';
          ctx.globalAlpha = 0.96;
          ctx.beginPath();
          ctx.moveTo(curX, curY);
          ctx.lineTo(curX + s.startDx * 0.72, curY + s.startDy * 0.72);
          ctx.stroke();
          // Distinct meteor core silhouette per skin!
          if (ms === 'abyss') {
            // Giao Long Bão Điện: Razor-sharp glowing cyan dragon-spearhead streaking down
            const ang = Math.atan2(-s.startDy, -s.startDx);
            ctx.save();
            ctx.translate(curX, curY);
            ctx.rotate(ang);
            ctx.fillStyle = cOut;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(sz * 1.9, 0);
            ctx.lineTo(-sz * 0.9, -sz * 0.95);
            ctx.lineTo(-sz * 0.35, 0);
            ctx.lineTo(-sz * 0.9, sz * 0.95);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = cHot;
            ctx.beginPath();
            ctx.moveTo(sz * 1.35, 0);
            ctx.lineTo(-sz * 0.3, -sz * 0.45);
            ctx.lineTo(-sz * 0.3, sz * 0.45);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          } else if (ms === 'amethyst') {
            // Tử Long Nham: Razor-sharp glowing amethyst dragon-fang meteor with blazing magenta edge!
            const ang = Math.atan2(-s.startDy, -s.startDx);
            ctx.save();
            ctx.translate(curX, curY);
            ctx.rotate(ang);
            ctx.fillStyle = '#1e0b36';
            ctx.strokeStyle = '#f0abfc';
            ctx.lineWidth = 2.4;
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(sz * 2.05, 0);
            ctx.lineTo(-sz * 0.4, -sz * 1.1);
            ctx.lineTo(-sz * 1.15, -sz * 0.45);
            ctx.lineTo(-sz * 0.55, 0);
            ctx.lineTo(-sz * 1.15, sz * 0.45);
            ctx.lineTo(-sz * 0.4, sz * 1.1);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = cMid;
            ctx.beginPath();
            ctx.moveTo(sz * 1.5, 0);
            ctx.lineTo(-sz * 0.25, -sz * 0.48);
            ctx.lineTo(-sz * 0.25, sz * 0.48);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.moveTo(sz * 1.25, 0);
            ctx.lineTo(0, -sz * 0.22);
            ctx.lineTo(0, sz * 0.22);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          } else {
            // Default Molten: Blazing meteor core + fiery halo
            ctx.fillStyle = cOut;
            ctx.beginPath();
            ctx.arc(curX, curY, sz * 1.15, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = cHot;
            ctx.beginPath();
            ctx.arc(curX, curY, sz * 0.76, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(curX, curY, sz * 0.42, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        } else if (s.kind === 'dragon_cataclysm') {
          // ☄️ MYTHIC #3: Cataclysmic Volcanic Caldera + Rising Mushroom Flame Pillar + 16 Lava Rays!
          const ms = s.style || 'molten';
          const cDark = ms === 'abyss' ? '#0f172a' : ms === 'amethyst' ? '#1e0b36' : '#1c1917';
          const cOut = ms === 'abyss' ? '#0284c7' : ms === 'amethyst' ? '#9333ea' : '#b91c1c';
          const cMid = ms === 'abyss' ? '#22d3ee' : ms === 'amethyst' ? '#e879f9' : '#f97316';
          const cHot = ms === 'abyss' ? '#e0f2fe' : ms === 'amethyst' ? '#fae8ff' : '#fef08a';
          ctx.save();

          // 1. Rising Cataclysmic Volcanic Mushroom Pillar!
          const stemH = rad * (0.9 + Math.min(1, prog * 2.2) * 0.85);
          const capR = rad * (0.35 + Math.min(1, prog * 1.8) * 0.42);
          const stemGrad = ctx.createLinearGradient(0, 12, 0, -stemH);
          stemGrad.addColorStop(0, cHot);
          stemGrad.addColorStop(0.45, cMid);
          stemGrad.addColorStop(0.85, cOut);
          stemGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalAlpha = alpha * 0.88;
          ctx.fillStyle = stemGrad;
          ctx.beginPath();
          ctx.moveTo(-26, 12);
          ctx.quadraticCurveTo(-14, -stemH * 0.5, -22, -stemH * 0.82);
          ctx.lineTo(22, -stemH * 0.82);
          ctx.quadraticCurveTo(14, -stemH * 0.5, 26, 12);
          ctx.closePath();
          ctx.fill();
          // Mushroom fireball crown
          const capGrad = ctx.createRadialGradient(0, -stemH * 0.82, 4, 0, -stemH * 0.82, capR);
          capGrad.addColorStop(0, '#ffffff');
          capGrad.addColorStop(0.32, cHot);
          capGrad.addColorStop(0.68, cMid);
          capGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = capGrad;
          ctx.beginPath();
          ctx.ellipse(0, -stemH * 0.82, capR * 1.35, capR * 0.68, 0, 0, Math.PI * 2);
          ctx.fill();

          // 2. Blazing 16-Ray Volcanic Super-Burst
          ctx.save();
          ctx.rotate(prog * 0.65);
          for (let r = 0; r < 16; r++) {
            const ra = (Math.PI * 2 * r) / 16;
            const rLen = rad * (r % 2 === 0 ? 1.24 : 0.92);
            ctx.beginPath();
            ctx.moveTo(Math.cos(ra) * rad * 0.16, Math.sin(ra) * rad * 0.16);
            ctx.lineTo(Math.cos(ra) * rLen, Math.sin(ra) * rLen);
            ctx.strokeStyle = r % 2 === 0 ? cHot : cMid;
            ctx.globalAlpha = alpha * (r % 2 === 0 ? 0.92 : 0.72);
            ctx.lineWidth = (r % 2 === 0 ? 5.5 : 3) * (1 - prog * 0.4);
            ctx.lineCap = 'round';
            ctx.stroke();
          }
          ctx.restore();

          // 3. Cracked Obsidian Caldera Rim (perspective 3D oval)
          ctx.globalAlpha = alpha * 0.92;
          ctx.strokeStyle = cDark;
          ctx.lineWidth = 11 * (1 - prog * 0.35);
          ctx.beginPath();
          ctx.ellipse(0, 6, rad * 0.96, rad * 0.5, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = cMid;
          ctx.lineWidth = 5.5 * (1 - prog * 0.35);
          ctx.stroke();
          ctx.strokeStyle = cHot;
          ctx.lineWidth = 2.2 * (1 - prog * 0.35);
          ctx.stroke();

          // Central blinding dragon-fire star core
          ctx.fillStyle = '#ffffff';
          ctx.globalAlpha = alpha;
          drawSparkle4(ctx, 26 + (1 - prog) * 18);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, Math.PI * 2);
          ctx.strokeStyle = s.color;
          ctx.globalAlpha = alpha * 0.88;
          ctx.lineWidth = s.lineWidth * (1 - prog * 0.45);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        const alpha = Math.min(1, p.life / (p.maxLife * 0.42));

        // True gravitational suction physics (for Gargantua Black Hole!)
        if (p.suctionX !== undefined) {
          const dx = p.suctionX - p.x;
          const dy = p.suctionY - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < (p.suctionKillR || 16)) {
            particles.splice(i, 1);
            continue;
          }
          const ux = dx / dist;
          const uy = dy / dist;
          // 1/r-boosted pull so particles accelerate dramatically as they plunge into the event horizon!
          const pull = (p.suctionStrength || 700) * (1 + 145 / (dist + 34));
          const swirl = (p.swirlStrength || 200) * Math.min(1.6, 95 / (dist + 40));
          p.vx += (ux * pull - uy * swirl) * dt;
          p.vy += (uy * pull + ux * swirl) * dt;
          p.suctionScale = Math.min(1, Math.max(0.28, dist / 95));
        }

        if (p.drag) {
          p.vx *= Math.pow(p.drag, dt * 60);
          p.vy *= Math.pow(p.drag, dt * 60);
        }
        if (p.gravity) {
          p.vy += p.gravity * dt;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.wobblePhase !== undefined) {
          p.wobblePhase += dt * 5;
          p.x += Math.sin(p.wobblePhase) * p.wobbleAmp * dt;
        }
        if (p.rot !== undefined && p.vrot) {
          p.rot += p.vrot * dt;
        }

        ctx.save();
        ctx.translate(p.x, p.y);

        if (p.kind === 'heart') {
          ctx.rotate(p.rot || 0);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          drawHeart(ctx, p.size);
          ctx.fillStyle = '#ffffff';
          ctx.globalAlpha = alpha * 0.65;
          ctx.beginPath();
          ctx.arc(-p.size * 0.18, -p.size * 0.16, p.size * 0.13, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'petal') {
          ctx.rotate(p.rot || 0);
          ctx.globalAlpha = alpha * 0.96;
          ctx.fillStyle = p.color;
          drawSakuraPetal(ctx, p.size);
        } else if (p.kind === 'sakura_bloom') {
          ctx.rotate(p.rot || 0);
          ctx.globalAlpha = alpha * 0.96;
          ctx.fillStyle = p.color;
          drawSakuraBloom(ctx, p.size);
        } else if (p.kind === 'snowflake') {
          ctx.rotate(p.rot || 0);
          ctx.globalAlpha = alpha * 0.96;
          ctx.strokeStyle = p.color;
          drawSnowflake(ctx, p.size);
        } else if (p.kind === 'feather') {
          ctx.rotate(p.rot || 0);
          ctx.globalAlpha = alpha * 0.96;
          ctx.fillStyle = p.color;
          drawPhoenixFeather(ctx, p.size);
        } else if (p.kind === 'flame') {
          const shrink = 0.55 + 0.45 * (p.life / p.maxLife);
          ctx.globalAlpha = alpha * 0.92;
          drawFlameTongue(ctx, p.size * shrink, now * 0.024 + (p.wobblePhase || 0), p.style || 'crimson');
        } else if (p.kind === 'ice_shard') {
          ctx.rotate(p.rot || 0);
          ctx.globalAlpha = alpha * 0.95;
          ctx.fillStyle = p.color;
          drawIceShard(ctx, p.size);
        } else if (p.kind === 'magma_rock') {
          ctx.rotate(p.rot || 0);
          ctx.globalAlpha = alpha * 0.96;
          drawMagmaRock(ctx, p.size, p.color, p.lavaColor);
        } else if (p.kind === 'diamond_gem') {
          ctx.rotate(p.rot || 0);
          ctx.globalAlpha = alpha * 0.98;
          ctx.fillStyle = p.color;
          drawDiamondGem(ctx, p.size);
        } else if (p.kind === 'bubble') {
          ctx.globalAlpha = alpha * 0.94;
          const r = p.size;
          const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
          grad.addColorStop(0, 'rgba(255,255,255,0.9)');
          const bHue = Number.isFinite(p.hue) ? p.hue : 195;
          grad.addColorStop(0.55, `hsla(${bHue}, 92%, 78%, 0.32)`);
          grad.addColorStop(0.85, `hsla(${(bHue + 65) % 360}, 95%, 75%, 0.54)`);
          grad.addColorStop(1, 'rgba(255,255,255,0.9)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.88)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.ellipse(-r * 0.34, -r * 0.34, r * 0.25, r * 0.14, -0.7, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'nebula') {
          const grow = 1 + (1 - p.life / p.maxLife) * 0.95;
          const r = p.size * grow;
          const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, r);
          grad.addColorStop(0, p.color);
          grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
          ctx.globalAlpha = alpha * 0.88;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'suction_streak' || p.kind === 'blast_streak') {
          const spd = Math.hypot(p.vx, p.vy);
          const ang = Math.atan2(p.vy, p.vx);
          const sc = p.suctionScale !== undefined ? p.suctionScale : 1;
          const len = Math.min(54, p.size + spd * (p.kind === 'suction_streak' ? 0.075 : 0.062));
          const thick = (p.kind === 'blast_streak' ? 4.4 : 3.6) * (0.45 + 0.55 * sc);
          ctx.rotate(ang);
          const sGrad = ctx.createLinearGradient(-len, 0, len * 0.28, 0);
          sGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          sGrad.addColorStop(0.58, p.color);
          sGrad.addColorStop(1, '#ffffff');
          ctx.globalAlpha = alpha * 0.96;
          ctx.fillStyle = sGrad;
          ctx.beginPath();
          ctx.moveTo(len * 0.28, 0);
          ctx.lineTo(-len, -thick * 0.55);
          ctx.lineTo(-len * 0.82, 0);
          ctx.lineTo(-len, thick * 0.55);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(len * 0.16, 0, thick * 0.52, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'prism_ray') {
          ctx.rotate(p.rot);
          ctx.globalAlpha = alpha * 0.92;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.roundRect(-p.size * 0.5, -3.5, p.size, 7, 3.5);
          ctx.fill();
        } else if (p.kind === 'sparkle' || p.kind === 'cosmic_star') {
          const tw = p.twinkle !== undefined ? (0.65 + 0.35 * Math.sin(now * 0.02 + p.twinkle)) : 1;
          ctx.globalAlpha = alpha * tw;
          ctx.fillStyle = p.color;
          drawSparkle4(ctx, p.size * tw);
        } else if (p.kind === 'star') {
          ctx.rotate(p.rot || 0);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          drawStar(ctx, p.size);
        } else if (p.kind === 'droplet') {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.rotate(p.rot || 0);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
        }
        ctx.restore();
      }

      // Helper to render gleaming gold coin vector on Canvas instead of platform silver emoji
      function drawCanvasGoldCoin(cx, cy, r) {
        ctx.save();
        ctx.translate(cx, cy);
        // Dark outline for crisp contrast over any scenery
        ctx.beginPath();
        ctx.arc(0, 0, r + 1.8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.fill();
        // Outer dark gold rim
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fillStyle = '#b45309';
        ctx.fill();
        // Bright gold body gradient
        const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.1, 0, 0, r * 0.92);
        grad.addColorStop(0, '#fef9c3');
        grad.addColorStop(0.45, '#facc15');
        grad.addColorStop(1, '#d97706');
        ctx.beginPath();
        ctx.arc(0, -0.4, r * 0.88, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        // Inner embossed ring
        ctx.beginPath();
        ctx.arc(0, -0.4, r * 0.64, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(180, 83, 9, 0.55)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        // Mini 5-point bright star in center
        ctx.beginPath();
        for (let s = 0; s < 10; s++) {
          const ang = -Math.PI / 2 + (s * Math.PI) / 5;
          const sr = s % 2 === 0 ? r * 0.44 : r * 0.2;
          const sx = Math.cos(ang) * sr;
          const sy = -0.4 + Math.sin(ang) * sr;
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
        ctx.fillStyle = '#fef9c3';
        ctx.fill();
        ctx.restore();
      }

      // 4. Floating score texts (+1, +3, -1, -2)
      for (let i = floatTexts.length - 1; i >= 0; i--) {
        const ft = floatTexts[i];
        ft.life -= dt;
        if (ft.life <= 0) {
          floatTexts.splice(i, 1);
          continue;
        }
        ft.y += ft.vy * dt;
        ft.vy *= 0.94;
        ft.scale += (1.0 - ft.scale) * Math.min(1, dt * 14);
        const alpha = Math.min(1, ft.life / 0.35);

        ctx.save();
        ctx.translate(ft.x, ft.y);
        ctx.scale(ft.scale, ft.scale);
        ctx.globalAlpha = alpha;
        const fSize = ft.fontSize || 28;
        ctx.font = `800 ${fSize}px "Baloo 2", "Nunito", system-ui, sans-serif`;
        ctx.lineWidth = ft.compact ? 4.2 : 6;
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.78)';
        ctx.fillStyle = ft.color;

        if (ft.coinParts) {
          const coinR = ft.coinR || 11.5;
          const coinW = ft.coinW || 27;
          let curX = -ft.coinTotalW / 2;
          ctx.textAlign = 'left';
          ft.coinParts.forEach((part, idx) => {
            if (part) {
              ctx.strokeText(part, curX, 0);
              ctx.fillText(part, curX, 0);
              curX += ft.coinWidths[idx];
            }
            if (idx < ft.coinParts.length - 1) {
              drawCanvasGoldCoin(curX + coinW / 2, -(fSize * 0.31), coinR);
              curX += coinW;
            }
          });
        } else {
          ctx.textAlign = 'center';
          ctx.strokeText(ft.text, 0, 0);
          ctx.fillText(ft.text, 0, 0);
        }

        if (ft.subText) {
          ctx.font = '800 14px "Nunito", system-ui, sans-serif';
          ctx.lineWidth = 4;
          ctx.fillStyle = '#ffffff';
          if (ft.subCoinParts) {
            const sCoinR = ft.subCoinR || 6.5;
            const sCoinW = ft.subCoinW || 16;
            let curX = -ft.subCoinTotalW / 2;
            ctx.textAlign = 'left';
            ft.subCoinParts.forEach((part, idx) => {
              if (part) {
                ctx.strokeText(part, curX, 20);
                ctx.fillText(part, curX, 20);
                curX += ft.subCoinWidths[idx];
              }
              if (idx < ft.subCoinParts.length - 1) {
                drawCanvasGoldCoin(curX + sCoinW / 2, 15.5, sCoinR);
                curX += sCoinW;
              }
            });
          } else {
            ctx.textAlign = 'center';
            ctx.strokeText(ft.subText, 0, 20);
            ctx.fillText(ft.subText, 0, 20);
          }
        }
        ctx.restore();
      }
    }

    rafId = requestAnimationFrame(loop);
  }

  return {
    init,
    resize,
    setSeason,
    setBubbleStyle,
    setFrostStyle,
    setDiamondStyle,
    setRainbowStyle,
    setCosmicStyle,
    setPhoenixStyle,
    setThunderStyle,
    setMagmaStyle,
    spawnHammerEffect,
    spawnPhoenixSpreadMeteor,
    spawnSkillLinkBeam,
    spawnSkillBurst,
    spawnWrongHitEffect,
    spawnFloatingText,
  };
})();
