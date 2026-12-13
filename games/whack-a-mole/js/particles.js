// 60FPS Canvas Visual Effects Engine for all 5 Hammer Effects & Meadow Ambience

window.FXEngine = (function () {
  let canvas = null;
  let ctx = null;
  let particles = [];
  let shockwaves = [];
  let floatTexts = [];
  let ambientBugs = [];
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
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seedAmbient() {
    ambientBugs = [];
    for (let i = 0; i < 14; i++) {
      ambientBugs.push({
        x: Math.random() * 1200,
        y: Math.random() * 700,
        r: 2 + Math.random() * 2.5,
        phase: Math.random() * Math.PI * 2,
        speed: 14 + Math.random() * 18,
        type: i < 4 ? 'butterfly' : 'pollen',
        color: ['#fef08a', '#fbcfe8', '#bae6fd', '#fde68a'][i % 4],
      });
    }
  }

  function spawnFloatingText(x, y, text, subText, color) {
    floatTexts.push({
      x,
      y,
      vy: -78,
      text,
      subText,
      color,
      life: 1.05,
      maxLife: 1.05,
      scale: 0.5,
    });
  }

  function spawnHammerEffect(hammerId, x, y, intensity = 1) {
    switch (hammerId) {
      case 'heart':
        spawnHeartEffect(x, y, intensity);
        break;
      case 'bubble':
        spawnBubbleEffect(x, y, intensity);
        break;
      case 'rainbow':
        spawnRainbowEffect(x, y, intensity);
        break;
      case 'cosmic':
        spawnCosmicEffect(x, y, intensity);
        break;
      case 'wood':
      default:
        spawnWoodEffect(x, y, intensity);
        break;
    }
  }

  // 1. Basic Wooden Hammer: cartoon stars + wood sparks
  function spawnWoodEffect(x, y, intensity) {
    shockwaves.push({
      x, y, radius: 10, maxRadius: 56 * intensity,
      color: '#fde68a', lineWidth: 4, life: 0.32, maxLife: 0.32, kind: 'ring',
    });
    const count = Math.round(12 * intensity);
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 90 + Math.random() * 140;
      particles.push({
        kind: i % 2 === 0 ? 'star' : 'chip',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 45,
        gravity: 340,
        size: 6 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 9,
        color: i % 2 === 0 ? '#facc15' : '#d97706',
        life: 0.55 + Math.random() * 0.25,
        maxLife: 0.8,
      });
    }
  }

  // 2. Heart Hammer (100 gold): bursting floating hearts & pink sparkles
  function spawnHeartEffect(x, y, intensity) {
    shockwaves.push({
      x, y, radius: 12, maxRadius: 78 * intensity,
      color: '#f472b6', lineWidth: 5, life: 0.45, maxLife: 0.45, kind: 'ring',
    });
    const colors = ['#ec4899', '#f43f5e', '#fb7185', '#f9a8d4', '#fda4af'];
    const count = Math.round(18 * intensity);
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 65 + Math.random() * 155;
      particles.push({
        kind: 'heart',
        x: x + (Math.random() - 0.5) * 16,
        y: y + (Math.random() - 0.5) * 12,
        vx: Math.cos(ang) * spd * 0.85,
        vy: Math.sin(ang) * spd * 0.65 - 115,
        gravity: 85,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleAmp: 25 + Math.random() * 25,
        size: 10 + Math.random() * 12,
        rot: (Math.random() - 0.5) * 0.5,
        vrot: (Math.random() - 0.5) * 2.5,
        color: colors[i % colors.length],
        life: 0.85 + Math.random() * 0.55,
        maxLife: 1.4,
      });
    }
    // Extra pink glitter sparkles
    for (let i = 0; i < 10; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 80 + Math.random() * 110;
      particles.push({
        kind: 'sparkle',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 30,
        gravity: 30,
        size: 5 + Math.random() * 5,
        color: '#ffffff',
        life: 0.55 + Math.random() * 0.25,
        maxLife: 0.8,
      });
    }
  }

  // 3. Water Bubble Hammer (200 gold): buoyant iridescent water bubbles floating upward!
  function spawnBubbleEffect(x, y, intensity) {
    shockwaves.push({
      x, y, radius: 10, maxRadius: 82 * intensity,
      color: '#38bdf8', lineWidth: 4, life: 0.48, maxLife: 0.48, kind: 'ring',
    });
    const count = Math.round(20 * intensity);
    for (let i = 0; i < count; i++) {
      const spreadX = (Math.random() - 0.5) * 140;
      particles.push({
        kind: 'bubble',
        x: x + (Math.random() - 0.5) * 28,
        y: y + (Math.random() - 0.5) * 18,
        vx: spreadX,
        vy: -(85 + Math.random() * 145),
        gravity: -35, // Buoyant upward float!
        drag: 0.965,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleAmp: 35 + Math.random() * 30,
        size: 8 + Math.random() * 15,
        hue: 185 + Math.random() * 45,
        life: 1.1 + Math.random() * 0.75,
        maxLife: 1.85,
      });
    }
    // Splash droplets
    for (let i = 0; i < 12; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 110 + Math.random() * 130;
      particles.push({
        kind: 'droplet',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 70,
        gravity: 380,
        size: 3.5 + Math.random() * 3.5,
        color: '#7dd3fc',
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
      });
    }
  }

  // 4. Rainbow Hammer (500 gold): multi-color rainbow arcs, prism rays & vivid sparkles
  function spawnRainbowEffect(x, y, intensity) {
    shockwaves.push({
      x, y, radius: 14, maxRadius: 112 * intensity,
      life: 0.62, maxLife: 0.62, kind: 'rainbow_arc',
    });
    const rainbow = ['#fb7185', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#818cf8', '#e879f9'];
    // Prismatic light beams radiating outward
    for (let i = 0; i < 14; i++) {
      const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.15;
      const spd = 130 + Math.random() * 160;
      particles.push({
        kind: 'prism_ray',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: 40,
        size: 16 + Math.random() * 14,
        rot: ang,
        color: rainbow[i % rainbow.length],
        life: 0.55 + Math.random() * 0.3,
        maxLife: 0.85,
      });
    }
    // Colorful rainbow stars & confetti
    const starCount = Math.round(22 * intensity);
    for (let i = 0; i < starCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 75 + Math.random() * 185;
      particles.push({
        kind: i % 3 === 0 ? 'star' : 'sparkle',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 65,
        gravity: 160,
        size: 6 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 8,
        color: rainbow[i % rainbow.length],
        life: 0.75 + Math.random() * 0.45,
        maxLife: 1.2,
      });
    }
  }

  // 5. Cosmic Hammer (1000 gold): swirling nebula clouds, golden galaxy ring & starry cosmos!
  function spawnCosmicEffect(x, y, intensity) {
    shockwaves.push({
      x, y, radius: 14, maxRadius: 128 * intensity,
      life: 0.78, maxLife: 0.78, kind: 'galaxy_ring',
    });
    const nebulaColors = [
      'rgba(124, 58, 237, 0.55)',
      'rgba(232, 121, 249, 0.48)',
      'rgba(56, 189, 248, 0.45)',
      'rgba(49, 46, 129, 0.6)',
      'rgba(236, 72, 153, 0.42)',
    ];
    // Swirling nebula clouds
    for (let i = 0; i < 12; i++) {
      const ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.4;
      const spd = 35 + Math.random() * 75;
      particles.push({
        kind: 'nebula',
        x: x + Math.cos(ang) * 10,
        y: y + Math.sin(ang) * 10,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        swirl: (i % 2 === 0 ? 1 : -1) * 1.8,
        cx: x,
        cy: y,
        size: 24 + Math.random() * 28,
        color: nebulaColors[i % nebulaColors.length],
        life: 0.95 + Math.random() * 0.5,
        maxLife: 1.45,
      });
    }
    // Twinkling stars & shooting stardust
    const starColors = ['#fef08a', '#ffffff', '#e879f9', '#7dd3fc', '#c4b5fd'];
    const count = Math.round(30 * intensity);
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 60 + Math.random() * 210;
      particles.push({
        kind: i % 2 === 0 ? 'sparkle' : 'cosmic_star',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: 10,
        drag: 0.96,
        size: 5 + Math.random() * 9,
        twinkle: Math.random() * Math.PI * 2,
        color: starColors[i % starColors.length],
        life: 0.9 + Math.random() * 0.65,
        maxLife: 1.55,
      });
    }
  }

  function spawnWrongHitEffect(x, y) {
    shockwaves.push({
      x, y, radius: 10, maxRadius: 58,
      color: '#ef4444', lineWidth: 5, life: 0.36, maxLife: 0.36, kind: 'ring',
    });
    for (let i = 0; i < 10; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 70 + Math.random() * 110;
      particles.push({
        kind: 'chip',
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 30,
        gravity: 280,
        size: 5 + Math.random() * 4,
        rot: Math.random() * Math.PI,
        vrot: 6,
        color: i % 2 === 0 ? '#ef4444' : '#fca5a5',
        life: 0.45 + Math.random() * 0.2,
        maxLife: 0.65,
      });
    }
  }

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

  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (ctx && canvas) {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // 1. Subtle ambient pollen & tiny butterflies in meadow
      for (const b of ambientBugs) {
        b.phase += dt * (b.type === 'butterfly' ? 3.2 : 1.1);
        b.x += Math.cos(b.phase * 0.5) * b.speed * dt + (b.type === 'butterfly' ? 12 * dt : 5 * dt);
        b.y += Math.sin(b.phase) * b.speed * 0.6 * dt;
        if (b.x > w + 20) b.x = -20;
        if (b.y > h + 20) b.y = -20;
        if (b.y < -20) b.y = h + 20;

        ctx.save();
        ctx.translate(b.x, b.y);
        if (b.type === 'butterfly') {
          const flap = Math.abs(Math.sin(b.phase * 3.5));
          ctx.fillStyle = b.color;
          ctx.globalAlpha = 0.72;
          ctx.beginPath();
          ctx.ellipse(-3, 0, 5 * flap + 1.5, 4, -0.3, 0, Math.PI * 2);
          ctx.ellipse(3, 0, 5 * flap + 1.5, 4, 0.3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#fef9c3';
          ctx.globalAlpha = 0.35 + 0.25 * Math.sin(b.phase);
          ctx.beginPath();
          ctx.arc(0, 0, b.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 2. Shockwaves & Rainbow Arcs & Galaxy Rings
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const s = shockwaves[i];
        s.life -= dt;
        if (s.life <= 0) {
          shockwaves.splice(i, 1);
          continue;
        }
        const prog = 1 - s.life / s.maxLife;
        const alpha = Math.max(0, 1 - prog);
        const rad = s.radius + (s.maxRadius - s.radius) * (1 - Math.pow(1 - prog, 2.5));

        ctx.save();
        ctx.translate(s.x, s.y);
        if (s.kind === 'rainbow_arc') {
          const bands = ['#fb7185', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#818cf8', '#e879f9'];
          bands.forEach((col, idx) => {
            const br = rad - idx * 6.5;
            if (br > 4) {
              ctx.beginPath();
              ctx.arc(0, 12, br, Math.PI * 1.05, Math.PI * 1.95);
              ctx.strokeStyle = col;
              ctx.globalAlpha = alpha * 0.85;
              ctx.lineWidth = 6.2;
              ctx.lineCap = 'round';
              ctx.stroke();
            }
          });
        } else if (s.kind === 'galaxy_ring') {
          ctx.rotate(prog * 1.4);
          ctx.scale(1, 0.45);
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, Math.PI * 2);
          ctx.strokeStyle = '#e879f9';
          ctx.globalAlpha = alpha * 0.8;
          ctx.lineWidth = 5;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.72, 0, Math.PI * 2);
          ctx.strokeStyle = '#fde047';
          ctx.globalAlpha = alpha * 0.75;
          ctx.lineWidth = 3;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, Math.PI * 2);
          ctx.strokeStyle = s.color;
          ctx.globalAlpha = alpha * 0.85;
          ctx.lineWidth = s.lineWidth * (1 - prog * 0.5);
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
        const alpha = Math.min(1, p.life / (p.maxLife * 0.45));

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
          // Tiny gloss dot
          ctx.fillStyle = '#ffffff';
          ctx.globalAlpha = alpha * 0.6;
          ctx.beginPath();
          ctx.arc(-p.size * 0.18, -p.size * 0.16, p.size * 0.12, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'bubble') {
          ctx.globalAlpha = alpha * 0.92;
          const r = p.size;
          const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
          grad.addColorStop(0, 'rgba(255,255,255,0.85)');
          grad.addColorStop(0.55, `hsla(${p.hue}, 90%, 78%, 0.28)`);
          grad.addColorStop(0.85, `hsla(${(p.hue + 60) % 360}, 95%, 75%, 0.48)`);
          grad.addColorStop(1, 'rgba(255,255,255,0.85)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.8)';
          ctx.lineWidth = 1.4;
          ctx.stroke();
          // Specular bubble crescent
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.ellipse(-r * 0.34, -r * 0.34, r * 0.24, r * 0.14, -0.7, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'nebula') {
          const grow = 1 + (1 - p.life / p.maxLife) * 0.85;
          const r = p.size * grow;
          const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, r);
          grad.addColorStop(0, p.color);
          grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
          ctx.globalAlpha = alpha * 0.85;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'prism_ray') {
          ctx.rotate(p.rot);
          ctx.globalAlpha = alpha * 0.9;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.roundRect(-p.size * 0.5, -3, p.size, 6, 3);
          ctx.fill();
        } else if (p.kind === 'sparkle' || p.kind === 'cosmic_star') {
          const tw = p.twinkle !== undefined ? (0.65 + 0.35 * Math.sin(now * 0.018 + p.twinkle)) : 1;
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

      // 4. Floating score texts (+1, +3, -1)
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
        ctx.font = '900 28px "Fredoka", "Nunito", system-ui, sans-serif';
        ctx.lineWidth = 6;
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.75)';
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
    spawnHammerEffect,
    spawnWrongHitEffect,
    spawnFloatingText,
  };
})();
