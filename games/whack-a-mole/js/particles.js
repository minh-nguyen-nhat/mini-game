// 60FPS Grand Visual Effects Engine: 10 Supercharged Hammer Effects (+50% spectacle) & 4-Season Ambience

window.FXEngine = (function () {
  let canvas = null;
  let ctx = null;
  let particles = [];
  let shockwaves = [];
  let floatTexts = [];
  let ambientItems = [];
  let currentSeason = 'summer';
  let logicalW = 1200;
  let logicalH = 800;
  let rafId = null;
  let lastTime = 0;

  function init(canvasEl) {
    canvas = canvasEl;
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
    seedAmbient();
    if (!rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(loop);
    }
  }

  function resize() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    logicalW = Math.max(1, Math.round(rect.width || window.innerWidth));
    logicalH = Math.max(1, Math.round(rect.height || window.innerHeight));
    canvas.width = Math.floor(logicalW * dpr);
    canvas.height = Math.floor(logicalH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function setSeason(seasonId) {
    const valid = ['summer', 'spring', 'autumn', 'winter', 'mucangchai', 'sahara', 'ocean', 'moon'];
    const next = valid.includes(seasonId) ? seasonId : 'summer';
    if (next === currentSeason && ambientItems.length > 0) return;
    currentSeason = next;
    seedAmbient();
  }

  function seedAmbient() {
    const w = canvas ? Math.max(800, canvas.clientWidth) : 1200;
    const h = canvas ? Math.max(600, canvas.clientHeight) : 760;
    ambientItems = [];

    if (currentSeason === 'spring') {
      const cols = ['#fbcfe8', '#f9a8d4', '#f472b6', '#ffffff'];
      for (let i = 0; i < 24; i++) {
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
      for (let i = 0; i < 24; i++) {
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
      for (let i = 0; i < 32; i++) {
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
      // Grand Mù Cang Chải: golden sunbeams, drifting valley mist, soaring golden rice grains & mountain butterflies
      for (let i = 0; i < 42; i++) {
        const kind = i < 7 ? 'butterfly' : i < 19 ? 'ambient_rice_grain' : 'ambient_rice_glint';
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
      // Grand Sahara: sweeping golden sandstorm streaks, swirling sand dust & heat-wind ribbons
      const cols = ['#fef3c7', '#fde68a', '#fbbf24', '#f59e0b', '#fed7aa'];
      for (let i = 0; i < 60; i++) {
        const isRibbon = i < 8;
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
      for (let i = 0; i < 52; i++) {
        const kind = i < 7 ? 'ambient_fish' : i < 36 ? 'ambient_ocean_bubble' : 'ambient_rice_glint';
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
      // Grand Lunar Cosmos: dense multi-color twinkling starfield, 8 blazing shooting stars & low-gravity moon dust
      for (let i = 0; i < 76; i++) {
        const kind = i < 8 ? 'ambient_shooting_star' : i < 62 ? 'ambient_moon_star' : 'ambient_moon_dust';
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
    } else {
      // Summer: fluttering butterflies & golden sunlit pollen
      for (let i = 0; i < 16; i++) {
        ambientItems.push({
          kind: i < 5 ? 'butterfly' : 'pollen',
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

  function spawnFloatingText(x, y, text, subText, color) {
    floatTexts.push({
      x,
      y,
      vy: -84,
      text,
      subText,
      color,
      life: 1.05,
      maxLife: 1.05,
      scale: 0.45,
    });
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

  function spawnHammerEffect(hammerId, x, y, intensity = 1) {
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
        spawnBubbleEffect(x, y, scale);
        break;
      case 'frost':
        spawnFrostEffect(x, y, scale);
        break;
      case 'diamond':
        spawnDiamondEffect(x, y, scale);
        break;
      case 'thunder':
        spawnThunderEffect(x, y, scale);
        break;
      case 'rainbow':
        spawnRainbowEffect(x, y, scale);
        break;
      case 'phoenix':
        spawnPhoenixEffect(x, y, scale);
        break;
      case 'cosmic':
        spawnCosmicEffect(x, y, scale);
        break;
      case 'wood':
      default:
        spawnWoodEffect(x, y, scale);
        break;
    }
    for (let i = startParticleIdx; i < particles.length; i++) {
      particles[i].vx *= 1.28;
      particles[i].vy *= 1.24;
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

  // 4. Water Bubble Hammer (350): iridescent bubble cascade & aqua fountain splash
  function spawnBubbleEffect(x, y, s) {
    spawnImpactFlash(x, y, 68 * s, 'rgba(224, 242, 254, 0.82)', 'rgba(14, 165, 233, 0)', 0.3);
    shockwaves.push({
      x, y, radius: 10, maxRadius: 80 * s,
      color: '#38bdf8', lineWidth: 5.5, life: 0.46, maxLife: 0.46, kind: 'ring',
    });
    shockwaves.push({
      x, y, radius: 6, maxRadius: 56 * s,
      color: '#e0f2fe', lineWidth: 3, life: 0.38, maxLife: 0.38, kind: 'ring',
    });
    const count = Math.round(24 * Math.max(1, s));
    for (let i = 0; i < count; i++) {
      const spreadX = (Math.random() - 0.5) * 125;
      particles.push({
        kind: 'bubble',
        x: x + (Math.random() - 0.5) * 22,
        y: y + (Math.random() - 0.5) * 14,
        vx: spreadX,
        vy: -(82 + Math.random() * 130),
        gravity: -35,
        drag: 0.95,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleAmp: 24 + Math.random() * 20,
        size: 8.5 + Math.random() * 13,
        hue: 182 + Math.random() * 58,
        life: 1.0 + Math.random() * 0.65,
        maxLife: 1.65,
      });
    }
    for (let i = 0; i < 16; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 90 + Math.random() * 115;
      particles.push({
        kind: 'droplet',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 70,
        gravity: 400,
        drag: 0.95,
        size: 3.8 + Math.random() * 3.5,
        color: i % 2 === 0 ? '#7dd3fc' : '#ffffff',
        life: 0.48 + Math.random() * 0.24,
        maxLife: 0.72,
      });
    }
  }

  // 5. Frost Hammer (500): glacial frost-nova burst + gleaming snowflakes & ice shards
  function spawnFrostEffect(x, y, s) {
    spawnImpactFlash(x, y, 74 * s, 'rgba(236, 254, 255, 0.9)', 'rgba(6, 182, 212, 0)', 0.32);
    shockwaves.push({
      x, y, radius: 10, maxRadius: 84 * s,
      color: '#22d3ee', lineWidth: 5.5, life: 0.48, maxLife: 0.48, kind: 'ring',
    });
    shockwaves.push({
      x, y, radius: 6, maxRadius: 60 * s,
      color: '#ffffff', lineWidth: 3.5, life: 0.38, maxLife: 0.38, kind: 'ring',
    });
    const flakeCount = Math.round(16 * Math.max(1, s));
    for (let i = 0; i < flakeCount; i++) {
      const ang = (Math.PI * 2 * i) / flakeCount + (Math.random() - 0.5) * 0.3;
      const spd = 50 + Math.random() * 110;
      particles.push({
        kind: 'snowflake',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 48,
        gravity: 70,
        drag: 0.945,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleAmp: 18,
        size: 8.5 + Math.random() * 7.5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 4,
        color: i % 2 === 0 ? '#ffffff' : '#67e8f9',
        life: 0.85 + Math.random() * 0.5,
        maxLife: 1.35,
      });
    }
    const shardCount = Math.round(16 * Math.max(1, s));
    for (let i = 0; i < shardCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 85 + Math.random() * 125;
      particles.push({
        kind: 'diamond_gem',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 45,
        gravity: 240,
        drag: 0.94,
        size: 5.5 + Math.random() * 5.5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 9,
        color: i % 2 === 0 ? '#38bdf8' : '#ecfeff',
        life: 0.55 + Math.random() * 0.28,
        maxLife: 0.83,
      });
    }
  }

  // 6. Royal Diamond Hammer (700): dazzling 12-ray sunburst prism + compact diamond shower!
  function spawnDiamondEffect(x, y, s) {
    spawnImpactFlash(x, y, 82 * s, 'rgba(255, 255, 255, 0.92)', 'rgba(56, 189, 248, 0)', 0.34);
    shockwaves.push({
      x, y, radius: 12, maxRadius: 96 * s,
      life: 0.62, maxLife: 0.62, kind: 'diamond_burst',
    });
    const gemColors = ['#ffffff', '#a5f3fc', '#38bdf8', '#fde047', '#c4b5fd'];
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
        color: i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#fef08a' : '#7dd3fc',
        life: 0.72 + Math.random() * 0.48,
        maxLife: 1.2,
      });
    }
  }

  // 7. Thunder Hammer (900): crisp branching lightning bolts + electric shockwaves!
  function spawnThunderEffect(x, y, s) {
    spawnImpactFlash(x, y, 82 * s, 'rgba(254, 249, 195, 0.94)', 'rgba(37, 99, 235, 0)', 0.28);
    shockwaves.push({
      x, y, radius: 12, maxRadius: 92 * s,
      color: '#fde047', lineWidth: 6, life: 0.38, maxLife: 0.38, kind: 'ring',
    });
    shockwaves.push({
      x, y, radius: 8, maxRadius: 68 * s,
      color: '#38bdf8', lineWidth: 4, life: 0.32, maxLife: 0.32, kind: 'ring',
    });
    const boltCount = Math.round(7 * Math.max(1, s));
    for (let i = 0; i < boltCount; i++) {
      const baseAng = (Math.PI * 2 * i) / boltCount + (Math.random() - 0.5) * 0.3;
      const length = (62 + Math.random() * 44) * s;
      const pts = [{ x: 0, y: 0 }];
      const segs = 5;
      for (let k = 1; k <= segs; k++) {
        const t = k / segs;
        const perp = (Math.random() - 0.5) * 22 * (1 - Math.abs(t - 0.5));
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
          x: branchOrigin.x + Math.cos(forkAng) * (length * 0.22),
          y: branchOrigin.y + Math.sin(forkAng) * (length * 0.22),
        },
        {
          x: branchOrigin.x + Math.cos(forkAng + 0.2) * (length * 0.4),
          y: branchOrigin.y + Math.sin(forkAng + 0.2) * (length * 0.4),
        },
      ];
      shockwaves.push({
        x, y, points: pts, branch,
        color: i % 2 === 0 ? '#fef08a' : '#38bdf8',
        life: 0.34 + Math.random() * 0.14,
        maxLife: 0.48,
        kind: 'lightning',
      });
    }
    const sparkCount = Math.round(22 * Math.max(1, s));
    for (let i = 0; i < sparkCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 105 + Math.random() * 155;
      particles.push({
        kind: i % 3 === 0 ? 'sparkle' : 'prism_ray',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: 100,
        drag: 0.92,
        size: 9 + Math.random() * 10,
        rot: ang,
        color: i % 2 === 0 ? '#fef08a' : '#60a5fa',
        life: 0.42 + Math.random() * 0.22,
        maxLife: 0.64,
      });
    }
  }

  // 8. Rainbow Hammer (1200): wider 7-band rainbow arc (+30%) + compact prism firework burst!
  function spawnRainbowEffect(x, y, s) {
    spawnImpactFlash(x, y, 82 * s, 'rgba(255, 255, 255, 0.84)', 'rgba(192, 132, 252, 0)', 0.34);
    shockwaves.push({
      x, y, radius: 16, maxRadius: 125 * s,
      life: 0.62, maxLife: 0.62, kind: 'rainbow_arc',
    });
    const rainbow = ['#fb7185', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#818cf8', '#e879f9'];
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

  // 9. Phoenix Hammer (1600 - Phượng Hoàng Lưu Tinh Vũ): blazing meteor shower plunging down -> fiery volcanic eruption shooting upward!
  function spawnPhoenixEffect(x, y, s) {
    // 1) Staggered shower of 4 blazing meteors streaking down in parallel ("Lưu Tinh Vũ")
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
        });

        // Each meteor triggers an upward fire burst when it lands (~90ms later)
        setTimeout(() => {
          if (idx === 0) {
            spawnImpactFlash(tx, ty + 6, 92 * s, 'rgba(254, 240, 138, 0.92)', 'rgba(220, 38, 38, 0)', 0.36);
            shockwaves.push({
              x: tx, y: ty + 10, radius: 12, maxRadius: 94 * s,
              life: 0.44, maxLife: 0.44, kind: 'ground_eruption',
            });
          } else {
            spawnImpactFlash(tx, ty + 4, 48 * s, 'rgba(254, 240, 138, 0.72)', 'rgba(234, 88, 12, 0)', 0.24);
          }

          // Upward erupting flames for this meteor strike
          const count = idx === 0 ? Math.round(14 * Math.max(1, s)) : Math.round(6 * Math.max(1, s));
          for (let i = 0; i < count; i++) {
            const fan = (Math.random() - 0.5) * 0.85;
            const upSpd = 125 + Math.random() * 170;
            particles.push({
              kind: 'flame',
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

          // Magma sparks & glowing embers fountain shooting upward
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
              color: i % 3 === 0 ? '#fef08a' : i % 3 === 1 ? '#f97316' : '#dc2626',
              life: 0.64 + Math.random() * 0.42,
              maxLife: 1.06,
            });
          }
        }, 90);
      }, m.delay);
    });
  }

  // 10. Cosmic Hammer (2200 - Ultimate!): Translucent airy nebula (-30% opacity, +30% wider) + galaxy vortex & stars!
  function spawnCosmicEffect(x, y, s) {
    spawnImpactFlash(x, y, 120 * s, 'rgba(240, 171, 252, 0.64)', 'rgba(49, 46, 129, 0)', 0.42);
    shockwaves.push({
      x, y, radius: 16, maxRadius: 140 * s,
      life: 0.74, maxLife: 0.74, kind: 'galaxy_ring',
    });
    const nebulaColors = [
      'rgba(124, 58, 237, 0.40)',
      'rgba(232, 121, 249, 0.36)',
      'rgba(56, 189, 248, 0.34)',
      'rgba(49, 46, 129, 0.43)',
      'rgba(236, 72, 153, 0.31)',
    ];
    for (let i = 0; i < 14; i++) {
      const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.35;
      const spd = 39 + Math.random() * 81;
      particles.push({
        kind: 'nebula',
        x: x + Math.cos(ang) * 14,
        y: y + Math.sin(ang) * 14,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        drag: 0.94,
        size: 26 + Math.random() * 29,
        color: nebulaColors[i % nebulaColors.length],
        life: 0.88 + Math.random() * 0.45,
        maxLife: 1.33,
      });
    }
    const starColors = ['#fef08a', '#ffffff', '#e879f9', '#7dd3fc', '#c4b5fd'];
    const count = Math.round(34 * Math.max(1, s));
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 55 + Math.random() * 165;
      particles.push({
        kind: i % 3 === 0 ? 'star' : 'cosmic_star',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: 8,
        drag: 0.935,
        size: 5.5 + Math.random() * 9,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 6,
        twinkle: Math.random() * Math.PI * 2,
        color: starColors[i % starColors.length],
        life: 0.85 + Math.random() * 0.52,
        maxLife: 1.37,
      });
    }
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

  function drawFlameTongue(ctx, s, flicker) {
    const tipX = Math.sin(flicker) * s * 0.22;
    // Outer crimson-orange flame
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(0, s * 0.65);
    ctx.bezierCurveTo(-s * 0.68, s * 0.35, -s * 0.52, -s * 0.42, tipX, -s * 1.05);
    ctx.bezierCurveTo(s * 0.52, -s * 0.42, s * 0.68, s * 0.35, 0, s * 0.65);
    ctx.closePath();
    ctx.fill();
    // Middle vibrant orange flame
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.moveTo(0, s * 0.54);
    ctx.bezierCurveTo(-s * 0.48, s * 0.26, -s * 0.36, -s * 0.26, tipX * 0.75, -s * 0.78);
    ctx.bezierCurveTo(s * 0.36, -s * 0.26, s * 0.48, s * 0.26, 0, s * 0.54);
    ctx.closePath();
    ctx.fill();
    // Hot golden-white core
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.moveTo(0, s * 0.42);
    ctx.bezierCurveTo(-s * 0.26, s * 0.18, -s * 0.18, -s * 0.12, tipX * 0.45, -s * 0.46);
    ctx.bezierCurveTo(s * 0.18, -s * 0.12, s * 0.26, s * 0.18, 0, s * 0.42);
    ctx.closePath();
    ctx.fill();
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
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (ctx && canvas) {
      // Auto-sync canvas dimensions if viewport changed (e.g. mobile address bar or window resize)
      const curW = Math.round(canvas.clientWidth || window.innerWidth);
      const curH = Math.round(canvas.clientHeight || window.innerHeight);
      if (Math.abs(curW - logicalW) > 1 || Math.abs(curH - logicalH) > 1) {
        resize();
      }
      const w = logicalW;
      const h = logicalH;

      // Always wipe the entire physical backing buffer so zero trails can ever stick!
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      // 0. Atmospheric Light Rays / Volumetric Scenery Backdrop (for Grand Sceneries)
      const secNow = now * 0.001;
      if (currentSeason === 'mucangchai') {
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
      } else if (currentSeason === 'sahara') {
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
      } else if (currentSeason === 'ocean') {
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
      } else if (currentSeason === 'moon') {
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
        } else if (s.kind === 'galaxy_ring') {
          const tiltAngle = -0.26 + prog * 0.55;
          const squashY = 0.48;
          ctx.rotate(tiltAngle);

          // Draw 3 glowing elliptical orbits
          ctx.save();
          ctx.scale(1, squashY);
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, Math.PI * 2);
          ctx.strokeStyle = '#e879f9';
          ctx.globalAlpha = alpha * 0.78;
          ctx.lineWidth = 5;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.74, 0, Math.PI * 2);
          ctx.strokeStyle = '#fde047';
          ctx.globalAlpha = alpha * 0.75;
          ctx.lineWidth = 3.6;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.48, 0, Math.PI * 2);
          ctx.strokeStyle = '#38bdf8';
          ctx.globalAlpha = alpha * 0.72;
          ctx.lineWidth = 2.8;
          ctx.stroke();
          ctx.restore();

          // Orbiting 3D planets gliding along the elliptical tracks!
          const planets = [
            { orbit: rad, ang: prog * 2.4 + 0.35, r: 9.5, col1: '#fef08a', col2: '#d97706', hasRing: true },
            { orbit: rad, ang: prog * 2.4 + 3.55, r: 7.8, col1: '#7dd3fc', col2: '#1d4ed8', hasRing: false },
            { orbit: rad * 0.74, ang: -prog * 3.0 + 1.85, r: 7.2, col1: '#fda4af', col2: '#dc2626', hasRing: false },
            { orbit: rad * 0.48, ang: prog * 3.8 + 4.9, r: 6.2, col1: '#e879f9', col2: '#6d28d9', hasRing: false },
          ];
          planets.forEach((pl) => {
            const px = Math.cos(pl.ang) * pl.orbit;
            const py = Math.sin(pl.ang) * pl.orbit * squashY;
            ctx.save();
            ctx.translate(px, py);
            ctx.globalAlpha = Math.min(1, alpha * 1.15);
            if (pl.hasRing) {
              ctx.save();
              ctx.rotate(-0.32);
              ctx.scale(1, 0.36);
              ctx.beginPath();
              ctx.arc(0, 0, pl.r * 1.85, 0, Math.PI * 2);
              ctx.strokeStyle = '#fde68a';
              ctx.lineWidth = 2.6;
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
          strokePoly(s.points, 11, s.color, 0.62);
          strokePoly(s.points, 3.6, '#ffffff', 1);
          if (s.branch) {
            strokePoly(s.branch, 7, s.color, 0.55);
            strokePoly(s.branch, 2.2, '#ffffff', 0.92);
          }
        } else if (s.kind === 'meteor_strike') {
          // Blazing meteor plunging from (startDx, startDy) -> (0, 0) in first 55% of life, then dissolving on impact
          const fallT = Math.min(1, prog / 0.52);
          const curX = s.startDx * (1 - fallT);
          const curY = s.startDy * (1 - fallT);
          const tailFade = prog <= 0.52 ? 1 : Math.max(0, 1 - (prog - 0.52) / 0.48);

          // Blazing meteor comet trail
          const tGrad = ctx.createLinearGradient(curX, curY, s.startDx, s.startDy);
          tGrad.addColorStop(0, 'rgba(254, 240, 138, 0.98)');
          tGrad.addColorStop(0.35, 'rgba(249, 115, 22, 0.85)');
          tGrad.addColorStop(0.7, 'rgba(220, 38, 38, 0.45)');
          tGrad.addColorStop(1, 'rgba(220, 38, 38, 0)');
          ctx.strokeStyle = tGrad;
          ctx.globalAlpha = tailFade;
          ctx.lineWidth = s.meteorSize * 1.45;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(curX, curY);
          ctx.lineTo(s.startDx, s.startDy);
          ctx.stroke();

          // White-hot inner streak
          ctx.strokeStyle = '#ffffff';
          ctx.globalAlpha = tailFade * 0.85;
          ctx.lineWidth = s.meteorSize * 0.45;
          ctx.beginPath();
          ctx.moveTo(curX, curY);
          ctx.lineTo(curX + (s.startDx - curX) * 0.55, curY + (s.startDy - curY) * 0.55);
          ctx.stroke();

          // Molten glowing meteor rock head (only while falling)
          if (prog < 0.62) {
            const mr = s.meteorSize * (1 - Math.max(0, prog - 0.48) * 3.5);
            if (mr > 1) {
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
        } else if (s.kind === 'ground_eruption') {
          // Flat elliptical lava scorch wave on the ground as fire erupts upward
          ctx.scale(1, 0.42);
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, Math.PI * 2);
          ctx.strokeStyle = '#dc2626';
          ctx.globalAlpha = alpha * 0.8;
          ctx.lineWidth = 10 * (1 - prog * 0.45);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.72, 0, Math.PI * 2);
          ctx.strokeStyle = '#fef08a';
          ctx.globalAlpha = alpha * 0.88;
          ctx.lineWidth = 5 * (1 - prog * 0.4);
          ctx.stroke();
        } else if (s.kind === 'fire_ring') {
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
        } else if (s.kind === 'diamond_burst') {
          ctx.save();
          ctx.rotate(prog * 1.1);
          for (let rIdx = 0; rIdx < 12; rIdx++) {
            ctx.rotate(Math.PI / 6);
            ctx.beginPath();
            ctx.moveTo(rad * 0.2, 0);
            ctx.lineTo(rad * 1.15, 0);
            ctx.strokeStyle = rIdx % 2 === 0 ? '#fef08a' : '#7dd3fc';
            ctx.globalAlpha = alpha * 0.8;
            ctx.lineWidth = 4.2 * (1 - prog * 0.4);
            ctx.lineCap = 'round';
            ctx.stroke();
          }
          ctx.restore();
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, Math.PI * 2);
          ctx.strokeStyle = '#ffffff';
          ctx.globalAlpha = alpha * 0.92;
          ctx.lineWidth = 6 * (1 - prog * 0.45);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.72, 0, Math.PI * 2);
          ctx.strokeStyle = '#fde047';
          ctx.globalAlpha = alpha * 0.85;
          ctx.lineWidth = 4;
          ctx.stroke();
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
          drawFlameTongue(ctx, p.size * shrink, now * 0.024 + (p.wobblePhase || 0));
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
          grad.addColorStop(0.55, `hsla(${p.hue}, 92%, 78%, 0.32)`);
          grad.addColorStop(0.85, `hsla(${(p.hue + 65) % 360}, 95%, 75%, 0.54)`);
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
        ctx.textAlign = 'center';
        ctx.font = '800 28px "Baloo 2", "Nunito", system-ui, sans-serif';
        ctx.lineWidth = 6;
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.78)';
        ctx.strokeText(ft.text, 0, 0);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, 0, 0);

        if (ft.subText) {
          ctx.font = '800 14px "Nunito", system-ui, sans-serif';
          ctx.lineWidth = 4;
          ctx.strokeText(ft.subText, 0, 20);
          ctx.fillStyle = '#ffffff';
          ctx.fillText(ft.subText, 0, 20);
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
    spawnHammerEffect,
    spawnWrongHitEffect,
    spawnFloatingText,
  };
})();
