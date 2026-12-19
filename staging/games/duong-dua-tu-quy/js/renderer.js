(function () {
const { WORLD } = window.MarioDuel;

function renderRunnerCanvas(ctx, runner, timeSec) {
  const W = runner.worldWidth || WORLD.WIDTH;
  const H = WORLD.HEIGHT;
  const topY = ctx._viewTopY || 0;
  const bottomY = Math.max(H, ctx._viewBottomY || H);
  const charDef = runner.charDef;

  ctx.save();

  // Screen shake when taking damage or stomping
  if (runner.shakeTime > 0) {
    const mag = runner.shakeTime * 18;
    ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
  }

  // 1. Sky Gradient + Smooth Day/Night (Bowser Night) Cycle
  const skyGrad = ctx.createLinearGradient(0, topY, 0, WORLD.GROUND_Y);
  skyGrad.addColorStop(0, charDef.skyTop);
  skyGrad.addColorStop(1, charDef.skyBottom);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, topY, W, bottomY - topY);

  if (runner.nightFactor > 0.01) {
    drawNightSkyOverlay(ctx, runner.nightFactor, timeSec, topY, W);
  }

  // Subtle Sun / Crescent Moon Glow
  drawSunOrMoon(ctx, charDef, runner.nightFactor, timeSec, topY);

  // 2. Parallax Clouds
  drawClouds(ctx, runner.scrollOffset * 0.14, W, runner.nightFactor, topY);

  // 2b. Sky life: seasonal flyers, balloons, rainbow / fireworks / shooting stars
  drawSkyDecor(ctx, runner, charDef, timeSec, W, topY);

  // 3. Distant Princess Castle (bigger & prouder on horizon!)
  const finishX = runner.getFinishLineX ? runner.getFinishLineX() : null;
  if (runner.mode !== 'race500' || (finishX !== null && finishX > W + 160)) {
    ctx.save();
    ctx.translate(W - 134, WORLD.GROUND_Y);
    ctx.scale(1.24, 1.24);
    drawPrincessCastle(ctx, 0, -122, timeSec, runner.alive);
    ctx.restore();
  }

  // 4. Parallax Mario Hills (taller, filling the middle screen richly!)
  drawHills(ctx, runner.scrollOffset * 0.25, charDef.hillBack, 152, 225, WORLD.GROUND_Y, runner.nightFactor, W);
  drawHills(ctx, runner.scrollOffset * 0.45, charDef.hillFront, 92, 168, WORLD.GROUND_Y, runner.nightFactor, W);

  // 5. Ambient Seasonal Particles (petals, sparks, leaves, snow)
  drawWeather(ctx, runner.weather, charDef, runner.nightFactor);

  // 6. Ground & Brick Floor + Lethal Lava Pits (fills all the way down to bottomY!)
  drawGroundWithPits(ctx, runner.scrollOffset, charDef, runner.pits, timeSec, runner.nightFactor, W, bottomY);

  // 6a. Ground Skid Marks carved while sliding forward!
  drawSlideMarks(ctx, runner.slideMarks, charDef, runner.nightFactor);

  // 6b. Race 500m Real Finish Line Gate & Grand Princess Castle!
  if (finishX !== null && finishX < W + 220 && finishX > -220) {
    drawRaceFinishGate(ctx, finishX, WORLD.GROUND_Y, timeSec, runner.alive || runner.finishedRace);
  }

  // 7. Question Blocks
  for (const qb of runner.qblocks) {
    drawQuestionBlock(ctx, qb, timeSec);
  }

  // 8. Collectibles (Character Favorite Food, Healing Hearts, Stars)
  for (const item of runner.items) {
    if (item.collected) continue;
    if (item.type === 'coin') drawFavoriteFood(ctx, item, charDef, timeSec);
    else if (item.type === 'heart') drawHeartItem(ctx, item, timeSec);
    else if (item.type === 'star') drawStar(ctx, item, timeSec);
  }

  // 9. Obstacles & Warnings
  for (const obs of runner.obstacles) {
    drawObstacle(ctx, obs, timeSec, W, topY);
  }

  // 10. Double-Jump Air Rings & Player Character
  drawAirRings(ctx, runner.rings);
  drawPlayerEntity(ctx, runner, timeSec);

  // 11. Burst Particles & Floating Text
  drawParticles(ctx, runner.particles);
  drawPopups(ctx, runner.popups);

  // 12. Speed lines when moving fast!
  if ((runner.speedMult > 1.45 || runner.boostTimer > 0) && runner.alive) {
    drawSpeedLines(ctx, Math.max(runner.speedMult, 1.65), timeSec, W);
  }

  // 13. Damage flash tint & PvP attack danger border
  if (runner.damageFlash > 0) {
    ctx.fillStyle = `rgba(255, 50, 70, ${runner.damageFlash * 0.42})`;
    ctx.fillRect(0, topY, W, bottomY - topY);
  }
  if (runner.attackWarningTimer > 0) {
    const pulse = 0.35 + Math.abs(Math.sin(timeSec * 16)) * 0.55;
    ctx.strokeStyle = `rgba(255, 42, 68, ${pulse})`;
    ctx.lineWidth = 8;
    ctx.strokeRect(4, topY + 4, W - 8, bottomY - topY - 8);
  }

  ctx.restore();
}

function drawNightSkyOverlay(ctx, nightFactor, timeSec, topY = 0, W = WORLD.WIDTH) {
  ctx.save();
  ctx.globalAlpha = nightFactor * 0.9;
  const nightGrad = ctx.createLinearGradient(0, topY, 0, WORLD.GROUND_Y);
  nightGrad.addColorStop(0, '#0b0924');
  nightGrad.addColorStop(0.65, '#1d1445');
  nightGrad.addColorStop(1, '#3b1847');
  ctx.fillStyle = nightGrad;
  ctx.fillRect(0, topY, W, WORLD.GROUND_Y - topY);

  // Twinkling Chrome Dino night stars
  ctx.fillStyle = '#fff9db';
  const starBaseY = topY + 60;
  const stars = [
    [55, 45], [140, 85], [210, 32], [295, 76], [370, 40],
    [445, 82], [515, 48], [585, 74], [660, 42], [728, 80],
    [820, 46], [910, 82], [990, 52],
    [175, 148], [335, 138], [485, 152], [630, 132], [860, 140],
  ];
  stars.forEach(([sx, sy], i) => {
    if (sx > W) return;
    const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(timeSec * 3.5 + i * 1.4));
    ctx.globalAlpha = nightFactor * twinkle;
    const sz = i % 3 === 0 ? 3 : 2;
    ctx.fillRect(sx, starBaseY + sy, sz, sz);
  });
  ctx.restore();
}

function drawSunOrMoon(ctx, charDef, nightFactor, timeSec, topY = 0) {
  const x = 96;
  const y = Math.min(132, topY + 185);
  const pulse = Math.sin(timeSec * 2.2) * 4;

  // Sun fades out at night
  if (nightFactor < 0.95) {
    ctx.save();
    ctx.globalAlpha = 1 - nightFactor;
    const rad = ctx.createRadialGradient(x, y, 8, x, y, 56 + pulse);
    if (charDef.id === 'dong') {
      rad.addColorStop(0, 'rgba(255,255,255,0.9)');
      rad.addColorStop(0.5, 'rgba(200,240,255,0.35)');
      rad.addColorStop(1, 'rgba(200,240,255,0)');
    } else {
      rad.addColorStop(0, 'rgba(255,250,210,0.95)');
      rad.addColorStop(0.45, 'rgba(255,220,120,0.35)');
      rad.addColorStop(1, 'rgba(255,220,120,0)');
    }
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(x, y, 58 + pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Crescent moon fades in during Night Mode!
  if (nightFactor > 0.05) {
    ctx.save();
    ctx.globalAlpha = nightFactor;
    ctx.fillStyle = '#fff3b0';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#120e33';
    ctx.beginPath();
    ctx.arc(x + 9, y - 5, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawClouds(ctx, offset, W, nightFactor = 0, topY = 0) {
  const spacing = 220;
  const start = -(offset % spacing) - 80;
  const baseCloudY = Math.min(140, topY + 195);
  const count = Math.ceil((W + spacing * 2) / spacing);
  for (let i = 0; i < count; i++) {
    const cx = start + i * spacing;
    const cy = baseCloudY + (i % 2) * 42;
    ctx.save();
    ctx.fillStyle = nightFactor > 0.5 ? 'rgba(130, 120, 175, 0.42)' : 'rgba(255, 255, 255, 0.92)';
    ctx.beginPath();
    ctx.arc(cx, cy, 20, 0, Math.PI * 2);
    ctx.arc(cx + 22, cy - 8, 24, 0, Math.PI * 2);
    ctx.arc(cx + 46, cy, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = nightFactor > 0.5 ? '#ffd166' : '#33415c';
    ctx.fillRect(cx + 17, cy - 6, 3, 7);
    ctx.fillRect(cx + 27, cy - 6, 3, 7);
    ctx.restore();
  }
}

// ===== SKY DECOR: fills the empty upper area with life =====
function skyRand(i, salt) {
  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function drawSkyDecor(ctx, runner, charDef, timeSec, W, topY) {
  const bandTop = topY + 16;
  const bandBottom = WORLD.GROUND_Y - 235;
  if (bandBottom - bandTop < 24) return;
  const bandH = bandBottom - bandTop;
  const night = runner.nightFactor || 0;
  const scroll = runner.scrollOffset;
  const stage = runner.stage || 1;

  ctx.save();

  // Stage 2+: soft rainbow arch drifting slowly in the far sky
  if (stage >= 2 && night < 0.6) {
    const spacing = 1500;
    const rx = ((-(scroll * 0.05) % spacing) + spacing) % spacing - 300;
    const rr = Math.min(260, Math.max(120, bandH * 0.9));
    const baseY = bandBottom + 60;
    const cols = ['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#4dabf7', '#9775fa'];
    ctx.globalAlpha = 0.3 * (1 - night);
    ctx.lineWidth = 7;
    for (let k = 0; k < cols.length; k++) {
      ctx.strokeStyle = cols[k];
      ctx.beginPath();
      ctx.arc(rx + 380, baseY, rr - k * 7, Math.PI, 0);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  // Seasonal flyers (parallax)
  const count = Math.max(4, Math.min(9, Math.round(W / 170)));
  for (let i = 0; i < count; i++) {
    const speed = 0.12 + skyRand(i, 1) * 0.12;
    const span = W + 240;
    const x = ((i * span / count - scroll * speed - timeSec * (8 + (i % 3) * 4)) % span + span) % span - 120;
    const y = bandTop + skyRand(i, 2) * bandH * 0.85 + Math.sin(timeSec * 1.6 + i) * 7;
    const s = 0.8 + skyRand(i, 3) * 0.5;
    drawSkyFlyer(ctx, charDef.id, x, y, s, timeSec + i, night);
  }

  // Hot-air balloon drifting slowly
  {
    const spacing = 1800;
    const bx = ((spacing * 0.6 - scroll * 0.09) % spacing + spacing) % spacing - 100;
    const by = bandTop + bandH * 0.38 + Math.sin(timeSec * 0.9) * 8;
    drawHotAirBalloon(ctx, bx, by, 0.9, charDef.accent, night);
  }

  // Stage 3+: fireworks
  if (stage >= 3) {
    for (let i = 0; i < 2; i++) {
      const cycle = 2.6;
      const t = ((timeSec + i * 1.3) % cycle) / cycle;
      const idx = Math.floor((timeSec + i * 1.3) / cycle);
      const fx = W * (0.25 + 0.5 * skyRand(idx + i * 7, 4));
      const fy = bandTop + bandH * (0.2 + 0.4 * skyRand(idx + i * 7, 5));
      if (t < 0.7) {
        const u = t / 0.7;
        const hue = Math.floor(skyRand(idx + i * 7, 6) * 360);
        ctx.fillStyle = `hsla(${hue}, 100%, 68%, ${1 - u})`;
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * Math.PI * 2;
          const d = u * 34;
          ctx.beginPath();
          ctx.arc(fx + Math.cos(a) * d, fy + Math.sin(a) * d + u * u * 10, 2.6 * (1 - u * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  // Stage 4+: shooting stars
  if (stage >= 4) {
    for (let i = 0; i < 2; i++) {
      const cycle = 4.2;
      const tt = ((timeSec + i * 2.1) % cycle) / cycle;
      const idx = Math.floor((timeSec + i * 2.1) / cycle);
      if (tt < 0.22) {
        const u = tt / 0.22;
        const sx = W * (0.35 + 0.6 * skyRand(idx + i * 3, 7)) - u * 160;
        const sy = bandTop + bandH * 0.45 * skyRand(idx + i * 3, 8) + u * 70;
        const grad = ctx.createLinearGradient(sx, sy, sx + 70, sy - 30);
        grad.addColorStop(0, `rgba(255,255,255,${0.95 * (1 - u)})`);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 70, sy - 30);
        ctx.stroke();
      }
    }
  }

  ctx.restore();
}

function drawSkyFlyer(ctx, charId, x, y, s, t, night) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.globalAlpha = 0.92 - night * 0.35;
  const flap = Math.sin(t * 9);
  if (charId === 'xuan') {
    ctx.fillStyle = '#ff9ebb';
    ctx.beginPath();
    ctx.ellipse(-5, -2, 6, 9 * Math.abs(flap) + 2, -0.4, 0, Math.PI * 2);
    ctx.ellipse(5, -2, 6, 9 * Math.abs(flap) + 2, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7b2d5a';
    ctx.fillRect(-1, -6, 2, 12);
  } else if (charId === 'ha') {
    ctx.fillStyle = '#ff4d6d';
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(9, 0);
    ctx.lineTo(0, 14);
    ctx.lineTo(-9, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fff3b0';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 14);
    for (let k = 1; k <= 4; k++) ctx.lineTo(Math.sin(t * 5 + k) * 5, 14 + k * 6);
    ctx.stroke();
  } else if (charId === 'thu') {
    ctx.strokeStyle = '#5b2a0a';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, -flap * 5);
    ctx.quadraticCurveTo(-4, 2, 0, 0);
    ctx.quadraticCurveTo(4, 2, 10, -flap * 5);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#7dd3fc';
    ctx.beginPath();
    ctx.ellipse(0, -4, 7, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.quadraticCurveTo(3, 12, 0, 18);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHotAirBalloon(ctx, x, y, s, accent, night) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.globalAlpha = 0.95 - night * 0.3;
  const stripes = ['#ff4d6d', '#ffe066', accent || '#4dabf7'];
  for (let k = 0; k < 3; k++) {
    ctx.fillStyle = stripes[k];
    ctx.beginPath();
    ctx.ellipse((k - 1) * 8, 0, 8.5 - Math.abs(k - 1) * 1.5, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#6b4a2b';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-9, 18);
  ctx.lineTo(-5, 32);
  ctx.moveTo(9, 18);
  ctx.lineTo(5, 32);
  ctx.stroke();
  ctx.fillStyle = '#a0662f';
  ctx.fillRect(-6, 32, 12, 8);
  ctx.restore();
}

function drawPrincessCastle(ctx, x, y, timeSec, alive) {
  ctx.save();
  ctx.globalAlpha = 0.88;

  // Main stone castle body
  ctx.fillStyle = '#e9d8c4';
  ctx.fillRect(x, y + 48, 92, 74);
  ctx.strokeStyle = '#a98d72';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y + 48, 92, 74);

  // Side towers
  ctx.fillStyle = '#f2e4d3';
  ctx.fillRect(x - 10, y + 32, 26, 90);
  ctx.fillRect(x + 76, y + 32, 26, 90);

  // Central high tower where Princess waves
  ctx.fillStyle = '#f8ede0';
  ctx.fillRect(x + 24, y + 10, 44, 62);
  ctx.strokeRect(x + 24, y + 10, 44, 62);

  // Pink Mario-castle roofs
  ctx.fillStyle = '#ff4d8d';
  drawRoof(ctx, x - 14, y + 32, 34, 24);
  drawRoof(ctx, x + 72, y + 32, 34, 24);
  drawRoof(ctx, x + 18, y + 10, 56, 30);

  // Flag waving at top
  const wave = Math.sin(timeSec * 6) * 3;
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 46, y - 20);
  ctx.lineTo(x + 46, y - 36);
  ctx.stroke();
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.moveTo(x + 46, y - 36);
  ctx.lineTo(x + 62, y - 31 + wave);
  ctx.lineTo(x + 46, y - 26);
  ctx.closePath();
  ctx.fill();

  // Balcony window
  ctx.fillStyle = '#3d2c5e';
  ctx.beginPath();
  ctx.arc(x + 46, y + 34, 11, Math.PI, 0);
  ctx.lineTo(x + 57, y + 48);
  ctx.lineTo(x + 35, y + 48);
  ctx.closePath();
  ctx.fill();

  // Cute Princess in window waving!
  const bob = Math.sin(timeSec * 5) * 1.6;
  // Dress
  ctx.fillStyle = '#ff75b5';
  ctx.fillRect(x + 41, y + 37 + bob, 10, 11);
  // Head
  ctx.fillStyle = '#ffe0c8';
  ctx.beginPath();
  ctx.arc(x + 46, y + 33 + bob, 5, 0, Math.PI * 2);
  ctx.fill();
  // Blonde hair + tiny crown
  ctx.fillStyle = '#ffd43b';
  ctx.beginPath();
  ctx.arc(x + 46, y + 31 + bob, 5.2, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#ffbe0b';
  ctx.fillRect(x + 43, y + 25 + bob, 6, 3);

  // Floating heart above princess
  if (alive) {
    const heartY = y + 16 + Math.sin(timeSec * 4) * 3;
    ctx.fillStyle = '#ff4d6d';
    ctx.font = '12px sans-serif';
    ctx.fillText('❤', x + 58, heartY);
  }

  // Castle gate
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath();
  ctx.arc(x + 46, y + 96, 15, Math.PI, 0);
  ctx.lineTo(x + 61, y + 122);
  ctx.lineTo(x + 31, y + 122);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawRoof(ctx, x, y, w, h) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w / 2, y - h);
  ctx.lineTo(x + w, y);
  ctx.closePath();
  ctx.fill();
}

function drawRaceFinishGate(ctx, x, groundY, timeSec, alive) {
  ctx.save();
  // Real Princess Castle right behind the checkered finish line!
  drawPrincessCastle(ctx, x + 28, groundY - 122, timeSec, alive);

  // Checkered Finish Pole
  const poleH = 152;
  ctx.fillStyle = '#f8f9fa';
  ctx.strokeStyle = '#1b1d30';
  ctx.lineWidth = 2.5;
  ctx.fillRect(x - 4, groundY - poleH, 8, poleH);
  ctx.strokeRect(x - 4, groundY - poleH, 8, poleH);

  // Golden orb finial on top
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.arc(x, groundY - poleH - 6, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Checkered pennant banner
  const wave = Math.sin(timeSec * 8) * 3;
  const bx = x + 4;
  const by = groundY - poleH + 6;
  const cell = 8;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 6; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? '#111827' : '#ffffff';
      ctx.fillRect(bx + c * cell, by + r * cell + (c > 2 ? wave * 0.4 : 0), cell, cell);
    }
  }
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 2;
  ctx.strokeRect(bx, by, 48, 24);

  // Floating "500m" badge above gate
  ctx.fillStyle = '#ffd166';
  ctx.strokeStyle = '#1b1d30';
  ctx.lineWidth = 3;
  ctx.font = '800 16px "Baloo 2", sans-serif';
  ctx.textAlign = 'center';
  ctx.strokeText('🏁 500m', x + 16, groundY - poleH - 22);
  ctx.fillText('🏁 500m', x + 16, groundY - poleH - 22);
  ctx.restore();
}

function drawHills(ctx, offset, color, height, spacing, groundY, nightFactor = 0, W = WORLD.WIDTH) {
  const start = -(offset % spacing) - spacing;
  ctx.save();
  ctx.fillStyle = color;
  for (let x = start; x < W + spacing; x += spacing) {
    ctx.beginPath();
    ctx.moveTo(x, groundY);
    ctx.quadraticCurveTo(x + spacing * 0.5, groundY - height * 1.4, x + spacing, groundY);
    ctx.closePath();
    ctx.fill();

    // Classic Mario hill spots
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.beginPath();
    ctx.ellipse(x + spacing * 0.44, groundY - height * 0.45, 7, 11, 0, 0, Math.PI * 2);
    ctx.ellipse(x + spacing * 0.58, groundY - height * 0.28, 6, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = color;
  }
  if (nightFactor > 0.05) {
    ctx.fillStyle = `rgba(18, 12, 42, ${nightFactor * 0.48})`;
    ctx.fillRect(0, groundY - height, W, height);
  }
  ctx.restore();
}

function drawWeather(ctx, weather, charDef, nightFactor = 0) {
  ctx.save();
  for (const p of weather) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = nightFactor > 0.55 ? '#ff9e00' : charDef.particleColor;
    if (charDef.particleType === 'petal') {
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 1.3, p.size * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (charDef.particleType === 'leaf') {
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.lineTo(p.size * 1.1, 0);
      ctx.lineTo(0, p.size);
      ctx.lineTo(-p.size * 1.1, 0);
      ctx.closePath();
      ctx.fill();
    } else if (charDef.particleType === 'snow') {
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.85, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-p.size * 0.4, -p.size, p.size * 0.8, p.size * 2);
      ctx.fillRect(-p.size, -p.size * 0.4, p.size * 2, p.size * 0.8);
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawGroundWithPits(ctx, scrollOffset, charDef, pits, timeSec, nightFactor = 0, W = WORLD.WIDTH, H = WORLD.HEIGHT) {
  const y = WORLD.GROUND_Y;
  const tileW = 44;
  const rowH = 26;

  // Underground Mario brick base filling cleanly all the way to bottom of viewport!
  ctx.fillStyle = nightFactor > 0.5 ? '#59291e' : '#b55628';
  ctx.fillRect(0, y + 14, W, H - y - 14);

  const startX = -(scrollOffset % tileW);
  ctx.strokeStyle = nightFactor > 0.5 ? '#2e120d' : '#6e2d10';
  ctx.lineWidth = 2;
  const totalRows = Math.ceil((H - y) / rowH) + 1;
  for (let row = 0; row < totalRows; row++) {
    const ry = y + 16 + row * rowH;
    const rowShift = (row % 2) * (tileW / 2);
    for (let x = startX - tileW; x < W + tileW; x += tileW) {
      const alt = (Math.floor((x + scrollOffset) / tileW) + row) % 2 === 0;
      ctx.fillStyle = nightFactor > 0.5
        ? (alt ? '#6c3428' : '#59291e')
        : (alt ? '#c46231' : '#b25325');
      ctx.fillRect(x + rowShift, ry, tileW - 2, rowH - 2);
      ctx.strokeRect(x + rowShift, ry, tileW - 2, rowH - 2);
    }
  }

  // Subtle underground depth vignette toward the bottom edge
  if (H - y > 110) {
    const depthGrad = ctx.createLinearGradient(0, y + 70, 0, H);
    depthGrad.addColorStop(0, 'rgba(18, 10, 22, 0)');
    depthGrad.addColorStop(1, 'rgba(14, 10, 26, 0.52)');
    ctx.fillStyle = depthGrad;
    ctx.fillRect(0, y + 70, W, H - y - 70);
  }

  // Top seasonal grass / snow strip
  ctx.fillStyle = charDef.grassTop;
  ctx.fillRect(0, y, W, 15);
  ctx.fillStyle = charDef.grassEdge;
  ctx.fillRect(0, y + 13, W, 5);

  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  for (let x = startX; x < W + tileW; x += tileW) {
    ctx.fillRect(x + 6, y + 3, 16, 3);
  }

  // Carve lethal glowing Lava Pits cleanly through the ground!
  for (const pit of pits) {
    ctx.save();
    // Dark chasm cavity
    ctx.fillStyle = '#1b080c';
    ctx.fillRect(pit.x, y, pit.w, H - y);

    // Side cliff borders so jump edge is unmistakable
    ctx.fillStyle = '#4a1b0f';
    ctx.fillRect(pit.x - 4, y, 6, H - y);
    ctx.fillRect(pit.x + pit.w - 2, y, 6, H - y);

    // Bubbling glowing magma near bottom
    const lavaY = y + 26;
    const lavaGrad = ctx.createLinearGradient(0, lavaY, 0, H);
    lavaGrad.addColorStop(0, '#ffbe0b');
    lavaGrad.addColorStop(0.35, '#fb5607');
    lavaGrad.addColorStop(1, '#b5001b');
    ctx.fillStyle = lavaGrad;
    ctx.beginPath();
    ctx.moveTo(pit.x, H);
    ctx.lineTo(pit.x, lavaY);
    for (let lx = pit.x; lx <= pit.x + pit.w; lx += 12) {
      const wave = Math.sin(timeSec * 10 + lx * 0.14) * 4;
      ctx.lineTo(lx, lavaY + wave);
    }
    ctx.lineTo(pit.x + pit.w, H);
    ctx.closePath();
    ctx.fill();

    // Hot orange glow rising from pit
    const glow = ctx.createLinearGradient(0, y - 14, 0, lavaY);
    glow.addColorStop(0, 'rgba(255, 110, 0, 0)');
    glow.addColorStop(1, 'rgba(255, 110, 0, 0.42)');
    ctx.fillStyle = glow;
    ctx.fillRect(pit.x, y - 14, pit.w, lavaY - y + 14);
    ctx.restore();
  }
}

function drawQuestionBlock(ctx, qb, timeSec) {
  const bounceY = qb.bumpOffset || 0;
  const x = qb.x;
  const y = qb.y + bounceY;
  const s = qb.size;

  ctx.save();
  ctx.fillStyle = qb.used ? '#8c7258' : '#ffb703';
  ctx.strokeStyle = '#5c3400';
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, s, s, 6);
  ctx.fill();
  ctx.stroke();

  // Inner shine
  if (!qb.used) {
    const pulse = 0.8 + Math.sin(timeSec * 7) * 0.2;
    ctx.fillStyle = `rgba(255, 245, 190, ${pulse})`;
    ctx.fillRect(x + 4, y + 4, s - 8, 4);
  }

  // Corner bolts
  ctx.fillStyle = '#5c3400';
  ctx.fillRect(x + 4, y + 4, 3, 3);
  ctx.fillRect(x + s - 7, y + 4, 3, 3);
  ctx.fillRect(x + 4, y + s - 7, 3, 3);
  ctx.fillRect(x + s - 7, y + s - 7, 3, 3);

  // Question mark
  if (!qb.used) {
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 22px "Baloo 2", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', x + s / 2 + 1, y + s / 2 + 2);
    ctx.fillStyle = '#6b2d00';
    ctx.fillText('?', x + s / 2, y + s / 2 + 1);
  }
  ctx.restore();
}

function drawFavoriteFood(ctx, item, charDef, timeSec) {
  const floatY = Math.sin(timeSec * 5.2 + item.phase) * 3.5;
  const tilt = Math.sin(timeSec * 3.4 + item.phase) * 0.14;
  const cx = item.x;
  const cy = item.y + floatY;
  const foodType = charDef.food ? charDef.food.type : 'carrot';

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1.24, 1.24);
  ctx.rotate(tilt);

  // Soft warm sparkle glow behind treat
  ctx.fillStyle = 'rgba(255, 240, 170, 0.34)';
  ctx.beginPath();
  ctx.arc(0, 0, 14, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#1b1d30';
  ctx.lineWidth = 1.8;

  if (foodType === 'carrot') {
    // 🥕 Cute vibrant Orange Carrot for Thỏ Xuân!
    ctx.rotate(0.45);
    // Leafy green tuft on top
    ctx.fillStyle = '#38b000';
    ctx.beginPath();
    ctx.ellipse(-3, -10, 3, 6, -0.45, 0, Math.PI * 2);
    ctx.ellipse(0, -11, 3, 6.5, 0, 0, Math.PI * 2);
    ctx.ellipse(3, -10, 3, 6, 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tapered bright orange carrot body
    ctx.fillStyle = '#ff7b00';
    ctx.beginPath();
    ctx.moveTo(-6, -6);
    ctx.quadraticCurveTo(0, -9, 6, -6);
    ctx.lineTo(1.5, 11);
    ctx.quadraticCurveTo(0, 13, -1.5, 11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Carrot ridges + shine
    ctx.strokeStyle = '#c85500';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-3.5, -2);
    ctx.lineTo(1.5, -2);
    ctx.moveTo(-2, 3);
    ctx.lineTo(2.5, 3);
    ctx.stroke();
  } else if (foodType === 'corn') {
    // 🌽 Golden Sweet Corn Cob for Vịt Hạ!
    ctx.rotate(0.25);
    // Golden corn cob
    ctx.fillStyle = '#ffd60a';
    ctx.beginPath();
    ctx.ellipse(0, -1, 6.2, 10.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Kernel grid texture
    ctx.strokeStyle = '#d98a00';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-2, -9);
    ctx.lineTo(-2, 6);
    ctx.moveTo(2, -9);
    ctx.lineTo(2, 6);
    ctx.moveTo(-5, -4);
    ctx.lineTo(5, -4);
    ctx.moveTo(-5, 1);
    ctx.lineTo(5, 1);
    ctx.stroke();

    // Green corn husks wrapping bottom
    ctx.strokeStyle = '#1b1d30';
    ctx.lineWidth = 1.6;
    ctx.fillStyle = '#43aa35';
    ctx.beginPath();
    ctx.moveTo(-7.5, -1);
    ctx.quadraticCurveTo(-8, 10, 0, 11);
    ctx.quadraticCurveTo(-2, 5, -7.5, -1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(7.5, -1);
    ctx.quadraticCurveTo(8, 10, 0, 11);
    ctx.quadraticCurveTo(2, 5, 7.5, -1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (foodType === 'acorn') {
    // 🌰 Glossy Chestnut / Acorn for Sóc Thu!
    // Nut body
    ctx.fillStyle = '#d9822b';
    ctx.beginPath();
    ctx.moveTo(-7.5, -2);
    ctx.quadraticCurveTo(-7.5, 9, 0, 11.5);
    ctx.quadraticCurveTo(7.5, 9, 7.5, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Gloss shine
    ctx.fillStyle = 'rgba(255, 240, 210, 0.55)';
    ctx.beginPath();
    ctx.ellipse(-3, 3, 2, 4, -0.25, 0, Math.PI * 2);
    ctx.fill();

    // Textured dark brown acorn cap + stem
    ctx.fillStyle = '#6f3711';
    ctx.beginPath();
    ctx.ellipse(0, -3.5, 9, 4.8, 0, Math.PI, 0);
    ctx.quadraticCurveTo(9, 0, 0, 0);
    ctx.quadraticCurveTo(-9, 0, -9, -3.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Little stem on top
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.lineTo(1.5, -12);
    ctx.stroke();
  } else {
    // 🐟 Shiny Sky-Blue Fish for Cánh Cụt Đông!
    // Tail fin on right
    ctx.fillStyle = '#0ea5e9';
    ctx.beginPath();
    ctx.moveTo(6, 0);
    ctx.lineTo(13, -6);
    ctx.lineTo(11, 0);
    ctx.lineTo(13, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Plump silver-blue fish body
    const fGrad = ctx.createLinearGradient(0, -7, 0, 7);
    fGrad.addColorStop(0, '#38bdf8');
    fGrad.addColorStop(0.65, '#bae6fd');
    fGrad.addColorStop(1, '#ffffff');
    ctx.fillStyle = fGrad;
    ctx.beginPath();
    ctx.ellipse(-1.5, 0, 10, 6.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Little top fin
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.moveTo(-2, -6);
    ctx.lineTo(2, -10);
    ctx.lineTo(4, -5.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cute fish eye
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.arc(-6.5, -1, 1.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(-7, -1.5, 0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawHeartPath(ctx, r) {
  ctx.beginPath();
  ctx.moveTo(0, r * 0.92);
  ctx.bezierCurveTo(-r * 1.18, r * 0.25, -r * 1.25, -r * 0.78, -r * 0.55, -r * 0.92);
  ctx.bezierCurveTo(-r * 0.14, -r * 1.0, 0, -r * 0.62, 0, -r * 0.44);
  ctx.bezierCurveTo(0, -r * 0.62, r * 0.14, -r * 1.0, r * 0.55, -r * 0.92);
  ctx.bezierCurveTo(r * 1.25, -r * 0.78, r * 1.18, r * 0.25, 0, r * 0.92);
  ctx.closePath();
}

function drawHeartItem(ctx, item, timeSec) {
  const bob = item.fromQBlock && Math.abs(item.vy || 0) > 20 ? 0 : Math.sin(timeSec * 7 + (item.phase || 0)) * 3;
  const beat = 1 + Math.sin(timeSec * 9.5) * 0.085;
  const tilt = Math.sin(timeSec * 5 + (item.phase || 0)) * 0.12;
  const x = item.x;
  const y = item.y + bob;
  const r = item.r * 0.96;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);

  // Soft pulsing rosy halo glow behind heart
  const haloGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, r + 11);
  haloGrad.addColorStop(0, 'rgba(255, 77, 130, 0.5)');
  haloGrad.addColorStop(0.55, 'rgba(255, 133, 161, 0.22)');
  haloGrad.addColorStop(1, 'rgba(255, 133, 161, 0)');
  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(0, 0, r + 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(beat, beat);

  // Glossy ruby-to-rose heart body
  const heartGrad = ctx.createLinearGradient(-r * 0.5, -r, r * 0.6, r);
  heartGrad.addColorStop(0, '#ff6b98');
  heartGrad.addColorStop(0.45, '#ff2e63');
  heartGrad.addColorStop(1, '#c90d42');
  ctx.fillStyle = heartGrad;
  ctx.strokeStyle = '#6b0824';
  ctx.lineWidth = 2.2;
  drawHeartPath(ctx, r);
  ctx.fill();
  ctx.stroke();

  // Glossy white highlight on upper-left lobe
  ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
  ctx.beginPath();
  ctx.ellipse(-r * 0.42, -r * 0.42, r * 0.24, r * 0.14, -0.55, 0, Math.PI * 2);
  ctx.fill();

  // Tiny sparkling glint dot on right lobe
  const glint = 0.55 + Math.abs(Math.sin(timeSec * 8)) * 0.45;
  ctx.fillStyle = `rgba(255, 250, 220, ${glint})`;
  ctx.beginPath();
  ctx.arc(r * 0.48, -r * 0.45, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawStar(ctx, item, timeSec) {
  const x = item.x;
  const y = item.y + Math.sin(timeSec * 7) * 4;
  const r = item.r;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(timeSec * 4) * 0.2);

  // Rainbow halo
  const hue = (timeSec * 240) % 360;
  ctx.fillStyle = `hsla(${hue}, 95%, 65%, 0.32)`;
  ctx.beginPath();
  ctx.arc(0, 0, r + 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffdf2b';
  ctx.strokeStyle = '#b86b00';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.48;
    const ang = (Math.PI / 5) * i - Math.PI / 2;
    const px = Math.cos(ang) * rad;
    const py = Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cute eyes
  ctx.fillStyle = '#222';
  ctx.fillRect(-4, -3, 2.5, 6);
  ctx.fillRect(1.5, -3, 2.5, 6);
  ctx.restore();
}

function drawObstacle(ctx, obs, timeSec, W = WORLD.WIDTH, topY = 0) {
  if (obs.defeated) return;

  if (obs.type === 'pipe' || obs.type === 'piranha') {
    const { x, y, w, h } = obs;
    // Tall Piranha plant head emerging high above pipe (double-jump cue!)
    if (obs.type === 'piranha') {
      const bite = Math.abs(Math.sin(timeSec * 8)) * 0.45;
      const headX = x + w / 2;
      const headY = y - 28;
      // Tall thorny stem + leaves
      ctx.fillStyle = '#2d9e38';
      ctx.strokeStyle = '#0d3b13';
      ctx.lineWidth = 2;
      ctx.fillRect(headX - 7, headY + 8, 14, 30);
      ctx.strokeRect(headX - 7, headY + 8, 14, 30);
      ctx.beginPath();
      ctx.ellipse(headX - 13, headY + 20, 8, 4.5, -0.35, 0, Math.PI * 2);
      ctx.ellipse(headX + 13, headY + 20, 8, 4.5, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Big red spotted chomping head
      ctx.save();
      ctx.translate(headX, headY);
      ctx.fillStyle = '#e52521';
      ctx.strokeStyle = '#4a0c0a';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, 19, -Math.PI * 0.5 + bite, Math.PI * 1.5 - bite);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // White lips & spots
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(-7, 5, 3.6, 0, Math.PI * 2);
      ctx.arc(7, 6, 3.6, 0, Math.PI * 2);
      ctx.arc(0, -8, 3.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Pipe shaft
    const pipeGrad = ctx.createLinearGradient(x, 0, x + w, 0);
    pipeGrad.addColorStop(0, '#1e7a28');
    pipeGrad.addColorStop(0.28, '#6ee358');
    pipeGrad.addColorStop(0.65, '#32a83c');
    pipeGrad.addColorStop(1, '#15591d');

    ctx.fillStyle = pipeGrad;
    ctx.strokeStyle = '#0d3b13';
    ctx.lineWidth = 2.5;
    ctx.fillRect(x + 4, y + 16, w - 8, h - 16);
    ctx.strokeRect(x + 4, y + 16, w - 8, h - 16);

    // Pipe rim
    roundRect(ctx, x, y, w, 18, 4);
    ctx.fill();
    ctx.stroke();
  } else if (obs.type === 'goomba') {
    const { x, y, w, h } = obs;
    const step = Math.sin(timeSec * 14) * 3;
    ctx.save();
    // Feet
    ctx.fillStyle = '#2b1b12';
    ctx.beginPath();
    ctx.ellipse(x + 11, y + h - 4 + step * 0.4, 8, 5, 0, 0, Math.PI * 2);
    ctx.ellipse(x + w - 11, y + h - 4 - step * 0.4, 8, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stem
    ctx.fillStyle = '#f2c89b';
    ctx.fillRect(x + 10, y + h - 16, w - 20, 12);

    // Brown mushroom cap
    ctx.fillStyle = '#9c4f1c';
    ctx.strokeStyle = '#3b1905';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x + 2, y + h - 12);
    ctx.quadraticCurveTo(x + w / 2, y - 8, x + w - 2, y + h - 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Angry eyes
    ctx.fillStyle = '#fff';
    ctx.fillRect(x + 10, y + 12, 6, 8);
    ctx.fillRect(x + w - 16, y + 12, 6, 8);
    ctx.fillStyle = '#111';
    ctx.fillRect(x + 12, y + 14, 3, 5);
    ctx.fillRect(x + w - 15, y + 14, 3, 5);
    // Angry eyebrows
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x + 8, y + 10);
    ctx.lineTo(x + 17, y + 14);
    ctx.moveTo(x + w - 8, y + 10);
    ctx.lineTo(x + w - 17, y + 14);
    ctx.stroke();
    ctx.restore();
  } else if (obs.type === 'bee') {
    // Stage 1 stompable Mario-style Bee!
    const { x, y, w, h } = obs;
    const wingFlap = Math.sin(timeSec * 36 + (obs.phase || 0)) * 6;
    ctx.save();
    // Translucent flapping wings on top
    ctx.fillStyle = 'rgba(230, 248, 255, 0.85)';
    ctx.strokeStyle = '#4895ef';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(x + w * 0.45, y + 3 + wingFlap * 0.5, 9, 6, -0.3, 0, Math.PI * 2);
    ctx.ellipse(x + w * 0.65, y + 4 - wingFlap * 0.5, 8, 5, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Little stinger pointing back-right
    ctx.fillStyle = '#1b1d30';
    ctx.beginPath();
    ctx.moveTo(x + w - 4, y + h * 0.55);
    ctx.lineTo(x + w + 5, y + h * 0.6);
    ctx.lineTo(x + w - 4, y + h * 0.68);
    ctx.closePath();
    ctx.fill();

    // Plump yellow body (scaled cleanly to obs.w / obs.h)
    ctx.fillStyle = '#ffd43b';
    ctx.strokeStyle = '#1b1d30';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(x + w * 0.48, y + h * 0.58, w * 0.42, h * 0.36, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Black bee stripes
    ctx.fillStyle = '#1b1d30';
    ctx.fillRect(x + w * 0.36, y + h * 0.24, 6, h * 0.68);
    ctx.fillRect(x + w * 0.58, y + h * 0.26, 6, h * 0.64);

    // Cute eye looking left
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x + 11, y + h * 0.5, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(x + 9.5, y + h * 0.5, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (obs.type === 'spiked_ball') {
    // Stage 2 rolling metallic Spiked Ball (-1/2 heart!)
    const { x, y, w, h } = obs;
    const cx = x + w / 2;
    const cy = y + h / 2;
    const r = w / 2 - 4;
    const spin = -timeSec * 8;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(spin);

    // 8 sharp spikes around perimeter
    ctx.fillStyle = '#e5e7eb';
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 1.8;
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI * 2 * i) / 8;
      ctx.save();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(-4, -r + 2);
      ctx.lineTo(0, -r - 8);
      ctx.lineTo(4, -r + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Red danger tip
      ctx.fillStyle = '#e63946';
      ctx.beginPath();
      ctx.moveTo(-1.8, -r - 3);
      ctx.lineTo(0, -r - 8);
      ctx.lineTo(1.8, -r - 3);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e5e7eb';
      ctx.restore();
    }

    // Iron sphere core
    const ballGrad = ctx.createRadialGradient(-4, -4, 2, 0, 0, r);
    ballGrad.addColorStop(0, '#6b7280');
    ballGrad.addColorStop(0.55, '#2b3040');
    ballGrad.addColorStop(1, '#11131c');
    ctx.fillStyle = ballGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner bolt
    ctx.fillStyle = '#9ca3af';
    ctx.beginPath();
    ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (obs.type === 'bomb') {
    // Iconic Mario Bob-omb (-1 full heart! Walking or Bouncy!)
    const { x, y, w, h } = obs;
    const step = Math.sin(timeSec * 16) * 3;
    const cx = x + w / 2;
    const cy = y + h * 0.56;
    ctx.save();

    // Dynamic ground shadow for Bouncy Bomb so jump/slide arc is super clear
    if (obs.bouncy) {
      const lift = Math.max(0, (obs.baseY || (WORLD.GROUND_Y - h)) - y);
      const shScale = Math.max(0.45, 1 - lift / 110);
      ctx.fillStyle = 'rgba(20, 24, 42, 0.28)';
      ctx.beginPath();
      ctx.ellipse(cx, WORLD.GROUND_Y - 2, 16 * shScale, 4.5 * shScale, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Golden wind-up key on back
    ctx.strokeStyle = '#ffb703';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + 12, cy);
    ctx.lineTo(cx + 21, cy);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 22, cy - 4, 4, 0, Math.PI * 2);
    ctx.arc(cx + 22, cy + 4, 4, 0, Math.PI * 2);
    ctx.stroke();

    // Walking orange feet
    ctx.fillStyle = '#fb8500';
    ctx.strokeStyle = '#1b1d30';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx - 7, y + h - 4 + step * 0.5, 6.5, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 6, y + h - 4 - step * 0.5, 6.5, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Matte black bomb body (flashes red slightly like ticking bomb!)
    const tickFlash = Math.sin(timeSec * 18) > 0.65;
    ctx.fillStyle = tickFlash ? '#590d22' : '#1b1e2b';
    ctx.strokeStyle = '#090b12';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Specular shine
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath();
    ctx.arc(cx - 5, cy - 5, 4, 0, Math.PI * 2);
    ctx.fill();

    // Big glaring white eyes
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(cx - 6, cy - 1, 3, 5.5, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 1, cy - 1, 3, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fuse cap + burning spark on top!
    ctx.fillStyle = '#6c757d';
    ctx.fillRect(cx - 4, cy - 17, 8, 5);
    ctx.strokeStyle = '#d4a373';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 17);
    ctx.quadraticCurveTo(cx + 5, cy - 25, cx + 10, cy - 23);
    ctx.stroke();

    // Glowing fuse spark
    const sparkR = 4.5 + Math.sin(timeSec * 40) * 2;
    ctx.fillStyle = '#ffbe0b';
    ctx.beginPath();
    ctx.arc(cx + 10, cy - 23, sparkR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff0054';
    ctx.beginPath();
    ctx.arc(cx + 10, cy - 23, sparkR * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (obs.type === 'spiny') {
    const { x, y, w, h } = obs;
    ctx.save();
    // Red spiky shell
    ctx.fillStyle = '#d90429';
    ctx.strokeStyle = '#4a0010';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h - 6, w / 2 - 2, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sharp white spikes (visual cue: DO NOT STOMP!)
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 3; i++) {
      const sx = x + 9 + i * 11;
      const sy = y + 7 - (i === 1 ? 5 : 0);
      ctx.beginPath();
      ctx.moveTo(sx - 4, sy + 8);
      ctx.lineTo(sx, sy - 4);
      ctx.lineTo(sx + 4, sy + 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Little face
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(x + 4, y + h - 10, 10, 8);
    ctx.fillStyle = '#111';
    ctx.fillRect(x + 6, y + h - 8, 2.5, 3.5);
    ctx.restore();
  } else if (obs.type === 'paratroopa') {
    // Winged Flying Koopa Paratroopa (Chrome Dino Pterodactyl homage!)
    const { x, y, w, h } = obs;
    const flap = Math.sin(timeSec * 22 + (obs.phase || 0)) * 11;
    ctx.save();

    // Flapping white wings
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1b1d30';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + w * 0.52, y + 8);
    ctx.quadraticCurveTo(x + w * 0.8, y - 14 + flap, x + w + 4, y + 2 + flap);
    ctx.lineTo(x + w * 0.65, y + 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Red/magenta flying shell
    ctx.fillStyle = obs.alt === 'mid' ? '#e63946' : '#ff6d00';
    ctx.beginPath();
    ctx.ellipse(x + w * 0.56, y + h * 0.58, 15, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Shell rim
    ctx.fillStyle = '#fff3b0';
    ctx.fillRect(x + w * 0.36, y + h * 0.65, 19, 4);

    // Koopa head pointing left
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(x + 11, y + h * 0.52, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Angry eye
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(x + 8, y + h * 0.46, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (obs.type === 'bullet') {
    const { x, y, w, h } = obs;
    const isPvp = !!obs.isPvpAttack;
    // Edge warning indicator while off-screen right
    if (x > W - 8) {
      const blink = Math.floor(timeSec * 16) % 2 === 0;
      if (blink) {
        ctx.save();
        ctx.fillStyle = isPvp ? '#ff0054' : '#ff2a44';
        roundRect(ctx, W - (isPvp ? 54 : 36), y + h / 2 - 16, isPvp ? 48 : 30, 32, 8);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = `bold ${isPvp ? 13 : 20}px "Baloo 2", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(isPvp ? '🚀!' : '!', W - (isPvp ? 30 : 21), y + h / 2 + 1);
        ctx.restore();
      }
      return;
    }

    ctx.save();
    // Smoke / flame trail behind Bullet Bill
    ctx.fillStyle = isPvp ? 'rgba(255, 120, 0, 0.72)' : 'rgba(255, 255, 255, 0.55)';
    ctx.beginPath();
    ctx.arc(x + w + 8, y + h / 2 + Math.sin(timeSec * 20) * 2, 7, 0, Math.PI * 2);
    ctx.arc(x + w + 18, y + h / 2 - Math.sin(timeSec * 20) * 3, 5, 0, Math.PI * 2);
    ctx.fill();

    // Black (or Crimson PvP!) metallic rocket body
    ctx.fillStyle = isPvp ? '#a4133c' : '#1d2233';
    ctx.strokeStyle = isPvp ? '#ffccd5' : '#090b12';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x + h / 2, y + h / 2, h / 2, Math.PI * 0.5, Math.PI * 1.5);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Shine highlight
    ctx.fillStyle = 'rgba(255,255,255,0.24)';
    ctx.fillRect(x + 14, y + 4, w - 20, 5);

    // Angry white eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(x + 18, y + 13, 6, 4.5, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isPvp ? '#ffbe0b' : '#111';
    ctx.beginPath();
    ctx.arc(x + 16, y + 13, 2.4, 0, Math.PI * 2);
    ctx.fill();

    // Red stripe / duck badge cue
    ctx.fillStyle = isPvp ? '#ffbe0b' : '#ff4d6d';
    ctx.fillRect(x + w - 9, y + 2, 5, h - 4);
    ctx.restore();
  } else if (obs.type === 'beam') {
    const { x, y, w, h } = obs;
    ctx.save();
    // Hanging brick/spiked barrier (clear space underneath to DUCK!)
    ctx.fillStyle = '#a44a24';
    ctx.strokeStyle = '#4a1b07';
    ctx.lineWidth = 2.5;
    roundRect(ctx, x, y, w, h, 5);
    ctx.fill();
    ctx.stroke();

    // Brick seams
    ctx.strokeStyle = '#5c240d';
    ctx.lineWidth = 2;
    for (let bx = x + 22; bx < x + w; bx += 22) {
      ctx.beginPath();
      ctx.moveTo(bx, y);
      ctx.lineTo(bx, y + h);
      ctx.stroke();
    }

    // Yellow hazard chevron strip along bottom
    ctx.fillStyle = '#ffbe0b';
    ctx.fillRect(x + 3, y + h - 7, w - 6, 5);

    // Subtle duck cue arrow underneath
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('↓', x + w / 2, y + h + 13);
    ctx.restore();
  } else if (obs.type === 'fireball') {
    const { x, y, w, h } = obs;
    const cx = x + w / 2;
    ctx.save();

    // Pre-drop warning beam & ⚠️ badge so player can dodge Left / Right cleanly!
    if (obs.warnTimer && obs.warnTimer > 0) {
      const pulse = 0.5 + 0.5 * Math.sin(timeSec * 26);
      const badgeY = Math.max(topY + 62, 46);

      // Vertical danger lane column
      const colGrad = ctx.createLinearGradient(0, badgeY, 0, WORLD.GROUND_Y);
      colGrad.addColorStop(0, `rgba(255, 69, 0, ${0.26 + pulse * 0.22})`);
      colGrad.addColorStop(1, `rgba(255, 69, 0, ${0.08 + pulse * 0.12})`);
      ctx.fillStyle = colGrad;
      ctx.fillRect(cx - 16, badgeY, 32, WORLD.GROUND_Y - badgeY);

      // Dashed vertical center trajectory line
      ctx.strokeStyle = `rgba(255, 224, 102, ${0.55 + pulse * 0.35})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 7]);
      ctx.beginPath();
      ctx.moveTo(cx, badgeY + 14);
      ctx.lineTo(cx, WORLD.GROUND_Y - 6);
      ctx.stroke();
      ctx.setLineDash([]);

      // Ground target reticle
      ctx.fillStyle = `rgba(255, 59, 48, ${0.32 + pulse * 0.38})`;
      ctx.beginPath();
      ctx.ellipse(cx, WORLD.GROUND_Y - 2, 20 + pulse * 4, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Top warning pill badge
      ctx.fillStyle = '#e11d48';
      ctx.strokeStyle = '#fff3b0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx - 24, badgeY - 13, 48, 24, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 12px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('⚠️🔥', cx, badgeY - 1);
      ctx.restore();
      return;
    }

    // Ground target shadow/reticle while falling
    if (y < WORLD.GROUND_Y - 26) {
      const progress = Math.max(0, Math.min(1, (y + 60) / WORLD.GROUND_Y));
      ctx.fillStyle = `rgba(255, 60, 20, ${0.24 + progress * 0.48})`;
      ctx.beginPath();
      ctx.ellipse(cx, WORLD.GROUND_Y - 2, 18 * (0.5 + progress * 0.6), 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Blazing Bowser Fireball
    const cy = y + h / 2;
    const grad = ctx.createRadialGradient(cx, cy, 3, cx, cy, w * 0.7);
    grad.addColorStop(0, '#fff9c4');
    grad.addColorStop(0.45, '#ff9800');
    grad.addColorStop(1, '#e52521');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, w / 2 + 2, 0, Math.PI * 2);
    ctx.fill();

    // Flame tail upward
    ctx.fillStyle = 'rgba(255, 110, 0, 0.72)';
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy - 4);
    ctx.lineTo(cx, cy - 26 - Math.sin(timeSec * 30) * 5);
    ctx.lineTo(cx + 10, cy - 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawPlayerEntity(ctx, runner, timeSec) {
  const p = runner.player;
  // Invincibility blink after hit
  if (p.invincibleTimer > 0 && p.starTimer <= 0 && Math.floor(timeSec * 18) % 2 === 0) {
    return;
  }

  ctx.save();

  // Ground shadow
  const shadowScale = Math.max(0.35, 1 - (WORLD.GROUND_Y - (p.y + p.h)) / 260);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.beginPath();
  ctx.ellipse(p.x + p.w / 2, WORLD.GROUND_Y + 2, 28 * shadowScale, 7 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  const cx = p.x + p.w / 2;
  const bottomY = p.y + p.h;

  // Heart-collect rosy healing aura around character!
  if (p.healGlowTimer > 0) {
    const t = p.healGlowTimer / 0.82;
    const rad = Math.max(p.w, p.h) * (0.78 + (1 - t) * 0.25);
    const healGrad = ctx.createRadialGradient(cx, p.y + p.h / 2, 6, cx, p.y + p.h / 2, rad);
    healGrad.addColorStop(0, `rgba(255, 110, 155, ${t * 0.48})`);
    healGrad.addColorStop(0.65, `rgba(255, 180, 205, ${t * 0.25})`);
    healGrad.addColorStop(1, 'rgba(255, 180, 205, 0)');
    ctx.fillStyle = healGrad;
    ctx.beginPath();
    ctx.arc(cx, p.y + p.h / 2, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Star invincibility rainbow ring
  if (p.starTimer > 0) {
    const hue = (timeSec * 420) % 360;
    ctx.strokeStyle = `hsl(${hue}, 100%, 62%)`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, p.y + p.h / 2, Math.max(p.w, p.h) * 0.72, 0, Math.PI * 2);
    ctx.stroke();
  } else if (p.hasMushroomShield) {
    // Super Mushroom Shield golden bubble
    ctx.strokeStyle = 'rgba(255, 224, 102, 0.85)';
    ctx.fillStyle = 'rgba(255, 224, 102, 0.14)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, p.y + p.h / 2, Math.max(p.w, p.h) * 0.68, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  drawCharacterSprite(ctx, runner.charDef, {
    cx,
    bottomY,
    scale: p.hasMushroomShield ? 1.38 : 1.24,
    scaleX: p.scaleX || 1,
    scaleY: p.scaleY || 1,
    tilt: p.tilt || 0,
    doubleJumpSpin: p.doubleJumpSpin || 0,
    crouching: p.crouching,
    onGround: p.onGround,
    vy: p.vy,
    runPhase: runner.alive ? (p.stridePhase || runner.animTime * 12) : 0,
    idle: !runner.alive,
    rainbow: p.starTimer > 0,
    timeSec,
  });

  ctx.restore();
}

/**
 * Reusable high-detail animated animal sprite renderer
 * (used in gameplay + Character Select previews!)
 */
function drawCharacterSprite(ctx, charDef, state) {
  const {
    cx,
    bottomY,
    scale = 1,
    scaleX = 1,
    scaleY = 1,
    tilt = 0,
    doubleJumpSpin = 0,
    crouching = false,
    onGround = true,
    vy = 0,
    runPhase = 0,
    idle = false,
    excited = false,
    rainbow = false,
    timeSec = 0,
  } = state;

  const outlineColor = '#1c2340';
  const blinkSeed = charDef.animal === 'bunny' ? 0.3 : charDef.animal === 'duck' ? 1.4 : charDef.animal === 'squirrel' ? 2.5 : 3.1;
  const blinkCycle = (timeSec + blinkSeed) % 3.7;
  const isBlinking = !crouching && blinkCycle > 3.55;

  ctx.save();
  ctx.translate(cx, bottomY);
  ctx.scale(scale, scale);

  if (rainbow) {
    ctx.filter = `hue-rotate(${(timeSec * 360) % 360}deg) saturate(1.45)`;
  }

  // Smooth double-jump 360° tuck somersault
  if (doubleJumpSpin > 0.01 && !onGround) {
    const spinT = 1 - doubleJumpSpin;
    const easedSpin = 1 - Math.pow(1 - spinT, 2.2);
    ctx.translate(0, -28);
    ctx.rotate(easedSpin * Math.PI * 2);
    ctx.translate(0, 28);
  }

  // Apply dynamic squash & stretch + subtle forward lean around foot pivot
  ctx.scale(scaleX, scaleY);
  if (!crouching && Math.abs(tilt) > 0.001) {
    ctx.rotate(tilt);
  }

  // Smooth breathing / running bob & secondary head lag
  const breathe = idle ? Math.sin(timeSec * 3.4 + blinkSeed) * 1.15 : 0;
  const strideBob = (!idle && onGround && !crouching) ? Math.abs(Math.sin(runPhase)) * 3.4 : 0;
  const headLag = (!idle && onGround && !crouching) ? Math.sin(runPhase - 0.55) * 1.3 : breathe * 0.55;
  const yOff = -strideBob - (idle ? Math.max(0, breathe) : 0);

  if (crouching) {
    // Dynamic Forward Dash-Slide! Character reclines sleekly & kicks both legs forward (not squashed!)
    ctx.save();
    const slideJitter = onGround ? Math.sin(timeSec * 36) * 0.65 : 0;

    // 1. Sleek aerodynamic wind streaks whipping over the sliding character
    ctx.save();
    const windAlpha = onGround ? 0.65 : 0.45;
    ctx.strokeStyle = `rgba(255, 255, 255, ${windAlpha})`;
    ctx.lineCap = 'round';
    ctx.lineWidth = 2.2;
    const wShift = (timeSec * 140) % 26;
    ctx.beginPath();
    ctx.moveTo(-14 - wShift * 0.5, -31 + slideJitter);
    ctx.lineTo(-34 - wShift * 0.5, -31 + slideJitter);
    ctx.moveTo(4 - wShift * 0.4, -22 + slideJitter);
    ctx.lineTo(-18 - wShift * 0.4, -22 + slideJitter);
    ctx.moveTo(-6 - wShift * 0.6, -7);
    ctx.lineTo(-28 - wShift * 0.6, -7);
    ctx.stroke();
    ctx.restore();

    // 2. Tail streaming straight backward in the slipstream
    drawTail(ctx, charDef, -19, -12 + slideJitter, true, runPhase * 1.4, timeSec, outlineColor);

    // 3. Back arm braced low behind torso for sliding balance
    drawLimb(ctx, charDef, {
      x: -14,
      y: -12 + slideJitter,
      crouching: true,
      onGround,
      idle: false,
      vy,
      runPhase,
      timeSec,
      isBack: true,
      outlineColor,
    });

    // 4. Back leg kicked forward (behind front leg)
    drawFoot(ctx, charDef, 14, -5.5 + slideJitter * 0.5, -0.42, 0.94, outlineColor, true);

    // 5. Full-proportion reclined torso (leaning back ~52°, NOT squashed!)
    ctx.save();
    ctx.translate(-2, -13 + slideJitter);
    ctx.rotate(-0.92);
    const bodyGrad = ctx.createLinearGradient(-10, -16, 10, 14);
    bodyGrad.addColorStop(0, lightenHex(charDef.bodyPrimary, 16));
    bodyGrad.addColorStop(0.65, charDef.bodyPrimary);
    bodyGrad.addColorStop(1, darkenHex(charDef.bodyPrimary, 14));
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.ellipse(0, 0, 13.5, 16.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Belly facing upward-forward while sliding
    ctx.fillStyle = charDef.bellyColor;
    ctx.beginPath();
    ctx.ellipse(3.5, 1, 8.2, 11.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Soft rim highlight along reclined chest
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.ellipse(5, -5, 3.2, 7.5, 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 6. Leading front foot kicked straight out in front, carving the ground!
    drawFoot(ctx, charDef, 21.5, -7.5 + slideJitter * 0.4, -0.68, 1.02, outlineColor, false);

    // 7. Full-size Head tucked sleekly back (~top at y=-36, clears beams cleanly!)
    ctx.save();
    ctx.translate(-9.5, -22.5 + slideJitter);
    ctx.rotate(-0.14);

    // Ears / crest swept backward by wind
    drawEars(ctx, charDef, -2, -3, true, vy, runPhase, timeSec, outlineColor);

    const headGrad = ctx.createRadialGradient(-4, -5, 2, 0, 0, 15);
    headGrad.addColorStop(0, lightenHex(charDef.bodyPrimary, 20));
    headGrad.addColorStop(0.75, charDef.bodyPrimary);
    headGrad.addColorStop(1, darkenHex(charDef.bodyPrimary, 12));
    ctx.fillStyle = headGrad;
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.arc(0, 0, 13.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (charDef.animal === 'penguin') {
      ctx.fillStyle = '#f8fcff';
      ctx.beginPath();
      ctx.ellipse(5.2, 2.2, 8.2, 9, -0.06, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.ellipse(-5, -5, 3.8, 2.2, -0.55, 0, Math.PI * 2);
    ctx.fill();

    // Focused determined expression looking forward along slide!
    drawFace(ctx, charDef, 6, 0.2, { blinking: false, crouching: true, happy: false, timeSec, outlineColor });

    // Mario Cap tilted sleekly back by wind
    drawMarioCap(ctx, charDef, -1, -10.2, 0.96, -0.08, outlineColor);
    ctx.restore();

    // 8. Flowing winter scarf for Penguin streaming straight back!
    if (charDef.animal === 'penguin') {
      drawPenguinScarf(ctx, -6, -15 + slideJitter, runPhase * 1.4, timeSec, true, outlineColor);
    }

    // 9. Front arm angled dynamically for balance
    drawLimb(ctx, charDef, {
      x: -2,
      y: -17 + slideJitter,
      crouching: true,
      onGround,
      idle: false,
      vy,
      runPhase,
      timeSec,
      isBack: false,
      outlineColor,
    });

    ctx.restore();
    ctx.restore();
    return;
  }

  // ---- STANDING / IDLE / RUNNING / JUMPING POSE ----
  // 1. Tail behind torso (with smooth springy sway)
  drawTail(ctx, charDef, -15, -20 + yOff, false, idle ? timeSec * 3.2 : runPhase, timeSec, outlineColor);

  // 2. Back arm / wing / flipper
  drawLimb(ctx, charDef, {
    x: 8.5,
    y: -23 + yOff,
    crouching: false,
    onGround,
    idle,
    vy,
    runPhase,
    timeSec,
    isBack: true,
    outlineColor,
  });

  // 3. Back foot with true elliptical stride lift & ankle pitch
  const backStride = computeFootPose(runPhase + Math.PI, onGround, idle, vy, true);
  drawFoot(ctx, charDef, -4.5 + backStride.x, -4.5 + backStride.y, backStride.rot, 0.94, outlineColor, true);

  // 4. Sculpted Torso (with top highlight & lower shadow)
  const bodyGrad = ctx.createLinearGradient(-8, -36 + yOff, 10, -4 + yOff);
  bodyGrad.addColorStop(0, lightenHex(charDef.bodyPrimary, 16));
  bodyGrad.addColorStop(0.65, charDef.bodyPrimary);
  bodyGrad.addColorStop(1, darkenHex(charDef.bodyPrimary, 14));
  ctx.fillStyle = bodyGrad;
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.ellipse(0, -21 + yOff, 15.2, 16.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Soft body rim light on upper-left
  ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.beginPath();
  ctx.ellipse(-6.5, -27 + yOff, 4.2, 7.5, 0.25, 0, Math.PI * 2);
  ctx.fill();

  // Cute sculpted belly patch
  ctx.fillStyle = charDef.bellyColor;
  ctx.beginPath();
  if (charDef.animal === 'penguin') {
    // Crisp snowy penguin apron
    ctx.ellipse(3.5, -19.5 + yOff, 10.2, 12.6, 0, 0, Math.PI * 2);
  } else {
    ctx.ellipse(4.2, -20 + yOff, 9.2, 11.2, 0, 0, Math.PI * 2);
  }
  ctx.fill();

  // Subtle fluffy chest tuft for Bunny & Squirrel
  if (charDef.animal === 'bunny' || charDef.animal === 'squirrel') {
    ctx.fillStyle = charDef.bellyColor;
    ctx.beginPath();
    ctx.arc(4, -29.5 + yOff, 3.6, 0, Math.PI * 2);
    ctx.arc(8, -28 + yOff, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // 5. Front foot with true elliptical stride lift & ankle pitch
  const frontStride = computeFootPose(runPhase, onGround, idle, vy, false);
  drawFoot(ctx, charDef, 5.5 + frontStride.x, -4.5 + frontStride.y, frontStride.rot, 1.0, outlineColor, false);

  // 6. Head group (subtle secondary lag + micro-nod for lively animation!)
  const headY = -41 + yOff + headLag;
  const headRot = idle
    ? Math.sin(timeSec * 2.2 + blinkSeed) * 0.045
    : onGround
      ? Math.sin(runPhase - 0.3) * 0.04
      : Math.max(-0.1, Math.min(0.12, vy * 0.00014));

  ctx.save();
  ctx.translate(2, headY);
  ctx.rotate(headRot);

  // Ears / feather crest behind head
  drawEars(ctx, charDef, -2, -3, false, vy, idle ? timeSec * 3 : runPhase, timeSec, outlineColor);

  // Head with smooth radial cel-shading
  const headGrad = ctx.createRadialGradient(-4, -5, 2, 0, 0, 16);
  headGrad.addColorStop(0, lightenHex(charDef.bodyPrimary, 20));
  headGrad.addColorStop(0.75, charDef.bodyPrimary);
  headGrad.addColorStop(1, darkenHex(charDef.bodyPrimary, 12));
  ctx.fillStyle = headGrad;
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.arc(0, 0, 14.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Penguin cute snow-white face cheek patch
  if (charDef.animal === 'penguin') {
    ctx.fillStyle = '#f8fcff';
    ctx.beginPath();
    ctx.ellipse(5.5, 2.5, 8.8, 9.6, -0.06, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle top-left gloss highlight on head
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.beginPath();
  ctx.ellipse(-5.5, -5.5, 4.2, 2.5, -0.55, 0, Math.PI * 2);
  ctx.fill();

  // Expressive face (blinking, catchlights, happy jump expression!)
  const isHappy = excited || (!onGround && vy < -120);
  drawFace(ctx, charDef, 6.2, 0.2, {
    blinking: isBlinking,
    crouching: false,
    happy: isHappy,
    timeSec,
    outlineColor,
  });

  // Mario-style seasonal cap with slight bounce!
  const capLift = (!idle && !onGround && vy > 80) ? -1.4 : 0;
  drawMarioCap(ctx, charDef, -1, -10.8 + capLift, 1.02, -headRot * 0.35, outlineColor);
  ctx.restore();

  // 7. Flowing winter scarf for Penguin Đông
  if (charDef.animal === 'penguin') {
    drawPenguinScarf(ctx, 1, -30 + yOff, idle ? timeSec * 4 : runPhase, timeSec, false, outlineColor);
  }

  // 8. Front arm / wing / flipper layered cleanly over body & scarf
  drawLimb(ctx, charDef, {
    x: -2.5,
    y: -22.5 + yOff,
    crouching: false,
    onGround,
    idle,
    vy,
    runPhase,
    timeSec,
    isBack: false,
    outlineColor,
  });

  ctx.restore();
}

function computeFootPose(phase, onGround, idle, vy, isBack) {
  if (idle) {
    return { x: 0, y: 0, rot: 0 };
  }
  if (!onGround) {
    // Expressive mid-air tuck pose: front foot lifts forward, back foot trails smoothly
    const airFactor = Math.max(-1, Math.min(1, vy / 550));
    if (isBack) {
      return { x: -4.5, y: -2.5 - airFactor * 2.5, rot: 0.38 + airFactor * 0.15 };
    }
    return { x: 4.5, y: -5.5 + airFactor * 2, rot: -0.35 + airFactor * 0.2 };
  }
  // Smooth elliptical running gait with genuine step-lift
  const sinP = Math.sin(phase);
  const cosP = Math.cos(phase);
  const lift = Math.max(0, cosP) * 6.2;
  return {
    x: sinP * 8.2,
    y: -lift,
    rot: -cosP * 0.28 + sinP * 0.14,
  };
}

function drawFoot(ctx, charDef, x, y, rot, s, outlineColor, isBack) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s, s);
  const footColor = (charDef.animal === 'duck' || charDef.animal === 'penguin')
    ? (isBack ? '#e07a00' : '#ff9800')
    : (isBack ? darkenHex(charDef.bodySecondary, 10) : charDef.bodySecondary);
  ctx.fillStyle = footColor;
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0.5, 0, 7.6, 4.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tiny sole highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.beginPath();
  ctx.ellipse(2, -1.6, 3.2, 1.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPenguinScarf(ctx, x, y, runPhase, timeSec, crouching, outlineColor) {
  ctx.save();
  const wave1 = Math.sin(runPhase * 0.9 + timeSec * 4) * 2.8;
  const wave2 = Math.cos(runPhase * 0.9 + timeSec * 4.5) * 2.2;
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = 1.7;

  // Flowing back ribbon tail
  ctx.fillStyle = '#e63956';
  ctx.beginPath();
  ctx.moveTo(x - 7, y + 1);
  ctx.quadraticCurveTo(x - 16, y + 3 + wave1 * 0.5, x - (crouching ? 25 : 22), y + 7 + wave1);
  ctx.lineTo(x - (crouching ? 21 : 18), y + 12 + wave2);
  ctx.quadraticCurveTo(x - 13, y + 7 + wave1 * 0.4, x - 5, y + 5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Secondary golden stripe on scarf tail
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x - (crouching ? 21 : 18), y + 6.5 + wave1 * 0.85);
  ctx.lineTo(x - (crouching ? 18 : 15), y + 10.5 + wave2 * 0.85);
  ctx.stroke();

  // Main neck wrap
  ctx.fillStyle = '#ff4d6d';
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = 1.8;
  roundRect(ctx, x - 11.5, y - 1.5, 23, 6.2, 3);
  ctx.fill();
  ctx.stroke();

  // Golden knit stripe on wrap
  ctx.fillStyle = '#ffe066';
  ctx.fillRect(x + 2, y - 0.5, 3, 4.2);
  ctx.restore();
}

function drawLimb(ctx, charDef, opts) {
  const { x, y, crouching, onGround, idle = false, vy = 0, runPhase = 0, timeSec = 0, isBack = false, outlineColor = '#1c2340' } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = 2;

  const swing = idle
    ? Math.sin(timeSec * 3.4) * 0.16
    : onGround
      ? Math.sin(runPhase) * 0.65
      : (vy < 0 ? -0.82 : -0.25);

  if (charDef.animal === 'duck') {
    const flap = !onGround ? Math.sin(timeSec * 22) * 0.35 : 0;
    if (isBack) {
      ctx.rotate(onGround ? -swing * 0.55 : -0.65 + flap);
      ctx.fillStyle = '#f5be00';
      ctx.beginPath();
      ctx.ellipse(4, 1, 8, 4.2, 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.rotate(crouching ? -0.16 : (onGround ? swing * 0.48 : -0.78 - flap));
      ctx.fillStyle = '#ffd60a';
      ctx.beginPath();
      ctx.ellipse(crouching ? -2 : -3.5, 2, 10.5, 5.6, -0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Feather detail crease
      ctx.strokeStyle = 'rgba(180, 110, 0, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(-5, 3, 4.2, 0.2, 1.9);
      ctx.stroke();
    }
  } else if (charDef.animal === 'penguin') {
    const flap = !onGround ? Math.sin(timeSec * 18) * 0.28 : 0;
    if (isBack) {
      ctx.rotate(onGround ? -swing * 0.65 - 0.12 : -0.88 + flap);
      ctx.fillStyle = charDef.bodySecondary;
      ctx.beginPath();
      ctx.ellipse(5, 2, 9.8, 4.2, 0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.rotate(crouching ? -0.25 : (onGround ? swing * 0.72 : -0.95 - flap));
      ctx.fillStyle = charDef.bodyPrimary;
      ctx.beginPath();
      ctx.ellipse(-3, 3, 11.4, 4.8, -0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(200, 238, 255, 0.3)';
      ctx.beginPath();
      ctx.ellipse(-3, 1.4, 6.8, 1.8, -0.34, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (charDef.animal === 'bunny') {
    if (isBack) {
      ctx.rotate(onGround ? -swing * 0.85 - 0.08 : -0.88);
      ctx.fillStyle = charDef.bodySecondary;
      ctx.beginPath();
      ctx.ellipse(5, 2, 7.6, 3.8, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.rotate(crouching ? 0.24 : (onGround ? swing * 0.85 : -0.78));
      ctx.fillStyle = charDef.bodyPrimary;
      ctx.beginPath();
      ctx.ellipse(crouching ? 4 : 3, 3, 8.6, 4.2, 0.24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffe5ec';
      ctx.beginPath();
      ctx.arc(crouching ? 9.8 : 9.4, 4.6, 2.7, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (charDef.animal === 'squirrel') {
    if (isBack) {
      ctx.rotate(onGround ? -swing * 0.85 - 0.12 : -0.84);
      ctx.fillStyle = charDef.bodySecondary;
      ctx.beginPath();
      ctx.ellipse(5, 2, 7.6, 3.8, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.rotate(crouching ? 0.2 : (onGround ? swing * 0.85 : -0.78));
      ctx.fillStyle = charDef.bodyPrimary;
      ctx.beginPath();
      ctx.ellipse(crouching ? 4 : 3, 3, 8.6, 4.2, 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = charDef.bodySecondary;
      ctx.beginPath();
      ctx.arc(crouching ? 9.8 : 9.4, 4.5, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

function drawTail(ctx, charDef, x, y, crouching, runPhase, timeSec = 0, outlineColor = '#1c2340') {
  const wag = Math.sin(runPhase * 0.85 + timeSec * 1.5) * 3.4;
  ctx.save();
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = 2;
  if (charDef.animal === 'bunny') {
    // Fluffy cotton-puff bunny tail!
    ctx.fillStyle = '#fff0f5';
    ctx.beginPath();
    ctx.arc(x - 1, y + 3 + wag * 0.25, 7.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x - 2.5, y + 1 + wag * 0.25, 3.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (charDef.animal === 'duck') {
    // Perky layered duck tail feathers
    ctx.fillStyle = charDef.bodyPrimary;
    ctx.beginPath();
    ctx.moveTo(x + 4, y + 3);
    ctx.quadraticCurveTo(x - 6, y - 7 + wag * 0.4, x - 12, y - 5 + wag * 0.45);
    ctx.lineTo(x - 6, y + 2);
    ctx.lineTo(x - 13, y + 5 + wag * 0.4);
    ctx.quadraticCurveTo(x - 4, y + 10, x + 4, y + 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (charDef.animal === 'squirrel') {
    // Iconic big curled S-shape fluffy squirrel tail!
    ctx.save();
    ctx.translate(x + 1, y + 3);
    ctx.rotate((crouching ? -0.35 : 0) + wag * 0.045);
    const tailGrad = ctx.createLinearGradient(-22, -24, 2, 6);
    tailGrad.addColorStop(0, lightenHex(charDef.bodyPrimary, 20));
    tailGrad.addColorStop(0.7, charDef.bodyPrimary);
    tailGrad.addColorStop(1, charDef.bodySecondary);
    ctx.fillStyle = tailGrad;
    ctx.beginPath();
    ctx.moveTo(2, 4);
    ctx.bezierCurveTo(-18, 6, -24, -14, -14, -24);
    ctx.bezierCurveTo(-4, -33, 8, -22, 1, -13);
    ctx.bezierCurveTo(-5, -6, 0, -2, 4, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Soft cream highlight swirl inside squirrel tail
    ctx.fillStyle = charDef.bellyColor;
    ctx.beginPath();
    ctx.ellipse(-9, -15, 5.2, 8.2, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    // Sleek little penguin tail feather
    ctx.fillStyle = charDef.bodySecondary;
    ctx.beginPath();
    ctx.ellipse(x + 2, y + 3, 7.2, 4, 0.32 + wag * 0.03, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawEars(ctx, charDef, x, y, crouching, vy = 0, runPhase = 0, timeSec = 0, outlineColor = '#1c2340') {
  ctx.save();
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = 2;
  if (charDef.animal === 'bunny') {
    const baseTilt = crouching ? -1.28 : Math.max(-0.42, Math.min(0.28, vy * 0.00042));
    const bounce = Math.sin(runPhase - 0.8) * 0.1;
    const earConfigs = [
      { dx: -4.5, extra: -0.14 + bounce },
      { dx: 4.2, extra: 0.06 - bounce * 0.7 },
    ];
    for (const ear of earConfigs) {
      ctx.save();
      ctx.translate(x + ear.dx, y);
      ctx.rotate(baseTilt + ear.extra);
      ctx.fillStyle = charDef.bodyPrimary;
      ctx.beginPath();
      ctx.ellipse(0, -12, 4.7, 13.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ff5c8a';
      ctx.beginPath();
      ctx.ellipse(0.4, -11, 2.5, 9.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else if (charDef.animal === 'duck') {
    // Bouncy 2-feather sunny crest poking behind cap
    const bob = Math.sin(runPhase + timeSec * 3) * 0.14;
    ctx.save();
    ctx.translate(x - 10, y - 2);
    ctx.rotate(-0.45 + bob);
    ctx.fillStyle = '#ffea56';
    ctx.beginPath();
    ctx.ellipse(-2, -1, 6, 3.2, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(-4, 3, 4.8, 2.6, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (charDef.animal === 'squirrel') {
    // Rounded tufted squirrel ears with cream inner ear
    const wiggle = Math.sin(timeSec * 5 + runPhase * 0.4) * 0.06;
    for (const dx of [-7, 5]) {
      ctx.save();
      ctx.translate(x + dx, y - 5);
      ctx.rotate(dx < 0 ? -0.15 + wiggle : 0.15 - wiggle);
      ctx.fillStyle = charDef.bodyPrimary;
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.2, 6.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = charDef.bellyColor;
      ctx.beginPath();
      ctx.ellipse(0.4, 0.5, 2.8, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}

function drawFace(ctx, charDef, x, y, opts = {}) {
  const { blinking = false, crouching = false, happy = false, outlineColor = '#1c2340' } = opts;

  // Expressive Eye
  if (blinking) {
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 3, y - 1.5);
    ctx.quadraticCurveTo(x, y + 0.8, x + 3, y - 1.5);
    ctx.stroke();
  } else if (happy) {
    // Joyful curved anime happy eye!
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(x, y - 0.5, 3.2, Math.PI * 1.15, Math.PI * 1.88);
    ctx.stroke();
  } else {
    // Glossy dual-catchlight eye
    ctx.fillStyle = '#15192e';
    ctx.beginPath();
    ctx.ellipse(x, y - 2, 3.1, crouching ? 2.5 : 3.4, 0, 0, Math.PI * 2);
    ctx.fill();
    // Main sparkle catchlight
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x + 1.1, y - 3.3, 1.25, 0, Math.PI * 2);
    ctx.fill();
    // Tiny secondary lower sparkle
    ctx.beginPath();
    ctx.arc(x - 0.9, y - 0.9, 0.65, 0, Math.PI * 2);
    ctx.fill();

    // Determined little brow when crouching/sliding
    if (crouching) {
      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x - 3.2, y - 5.2);
      ctx.lineTo(x + 3.2, y - 3.8);
      ctx.stroke();
    }
  }

  // Soft rosy cheek blush
  ctx.fillStyle = charDef.animal === 'bunny' ? 'rgba(255, 71, 126, 0.62)' : 'rgba(255, 105, 145, 0.54)';
  ctx.beginPath();
  ctx.ellipse(x - 3.2, y + 3.2, 3.8, 2.3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Duck bill, Penguin beak, or cute Bunny/Squirrel nose + smile!
  if (charDef.animal === 'duck') {
    const billGrad = ctx.createLinearGradient(x + 4, y - 1, x + 14, y + 7);
    billGrad.addColorStop(0, '#ffa928');
    billGrad.addColorStop(1, '#f76b00');
    ctx.fillStyle = billGrad;
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(x + 9, y + 3, 7.8, 4.2, 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Gloss highlight on upper bill
    ctx.fillStyle = 'rgba(255, 245, 200, 0.5)';
    ctx.beginPath();
    ctx.ellipse(x + 8.5, y + 1.2, 3.8, 1.1, 0, 0, Math.PI * 2);
    ctx.fill();
    // Friendly curved smile line
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x + 4.5, y + 3.8);
    ctx.quadraticCurveTo(x + 10, y + 5.2, x + 15.2, y + 3.2);
    ctx.stroke();
  } else if (charDef.animal === 'penguin') {
    const beakGrad = ctx.createLinearGradient(x + 4, y - 2, x + 13, y + 6);
    beakGrad.addColorStop(0, '#ffb703');
    beakGrad.addColorStop(1, '#fb8500');
    ctx.fillStyle = beakGrad;
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x + 4, y - 1.2);
    ctx.quadraticCurveTo(x + 12.5, y + 0.5, x + 12.2, y + 2.4);
    ctx.quadraticCurveTo(x + 9, y + 5.6, x + 4, y + 4.6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Cute nose + tiny smile
    ctx.fillStyle = charDef.animal === 'bunny' ? '#ff477e' : '#2b1912';
    ctx.beginPath();
    ctx.ellipse(x + 6, y + 1.8, 2.6, 2.0, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cute tiny tooth/smile under nose
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x + 4.2, y + 4.4);
    ctx.quadraticCurveTo(x + 6.4, y + 6.2, x + 8.6, y + 4.2);
    ctx.stroke();
  }
}

function drawMarioCap(ctx, charDef, x, y, s = 1, rot = 0, outlineColor = '#1c2340') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s, s);
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = 2;

  // Dome with subtle highlight gradient
  const capGrad = ctx.createLinearGradient(-8, -12, 8, 4);
  capGrad.addColorStop(0, lightenHex(charDef.capColor, 26));
  capGrad.addColorStop(1, charDef.capColor);
  ctx.fillStyle = capGrad;
  ctx.beginPath();
  ctx.arc(0, 3, 13.4, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Visor pointing right with crisp edge
  ctx.fillStyle = darkenHex(charDef.capColor, 14);
  ctx.beginPath();
  ctx.ellipse(10.2, 3.2, 9.2, 3.6, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Subtle shine on cap dome
  ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.beginPath();
  ctx.ellipse(-4.5, -5, 4.2, 2.2, -0.4, 0, Math.PI * 2);
  ctx.fill();

  // Crisp white emblem badge on cap
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(4, -3.2, 5.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = charDef.capColor;
  ctx.font = 'bold 8.5px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(charDef.capEmblem, 4, -2.7);
  ctx.restore();
}

function lightenHex(hex, amt) {
  return shiftHex(hex, amt);
}

function darkenHex(hex, amt) {
  return shiftHex(hex, -amt);
}

function shiftHex(hex, delta) {
  if (!hex || hex[0] !== '#' || hex.length !== 7) return hex || '#ffffff';
  const num = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + delta));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + delta));
  const b = Math.max(0, Math.min(255, (num & 0xff) + delta));
  return `rgb(${r}, ${g}, ${b})`;
}

function drawSlideMarks(ctx, slideMarks, charDef, nightFactor = 0) {
  if (!slideMarks || slideMarks.length === 0) return;
  ctx.save();
  const isWinter = charDef.id === 'dong';
  const isAutumn = charDef.id === 'thu';
  const grooveColor = isWinter
    ? '110, 178, 224'
    : isAutumn
      ? '112, 54, 14'
      : nightFactor > 0.5
        ? '25, 62, 32'
        : '28, 102, 42';
  const rimColor = isWinter ? '255, 255, 255' : '255, 245, 210';

  for (const m of slideMarks) {
    const alpha = Math.max(0, m.life / m.maxLife);
    // Main twin carved ground skid groove
    ctx.fillStyle = `rgba(${grooveColor}, ${alpha * 0.72})`;
    roundRect(ctx, m.x - m.w, m.y, m.w, 4.5, 2.2);
    ctx.fill();

    // Secondary parallel heel track
    ctx.fillStyle = `rgba(${grooveColor}, ${alpha * 0.45})`;
    roundRect(ctx, m.x - m.w * 0.85, m.y + 5.5, m.w * 0.85, 2.6, 1.3);
    ctx.fill();

    // Crisp rim/snow highlight along top edge of skid mark
    ctx.fillStyle = `rgba(${rimColor}, ${alpha * 0.5})`;
    ctx.fillRect(m.x - m.w + 2, m.y - 1, m.w - 4, 1.5);
  }
  ctx.restore();
}

function drawAirRings(ctx, rings) {
  if (!rings || rings.length === 0) return;
  ctx.save();
  for (const ring of rings) {
    const alpha = Math.max(0, ring.life / ring.maxLife);
    const rgb = ring.color || '255, 255, 255';
    ctx.strokeStyle = `rgba(${rgb}, ${alpha * 0.9})`;
    ctx.lineWidth = 3 * alpha + 1;
    ctx.beginPath();
    if (ring.circle) {
      ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
    } else {
      ctx.ellipse(ring.x, ring.y, ring.r, ring.r * 0.34, 0, 0, Math.PI * 2);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawParticles(ctx, particles) {
  for (const p of particles) {
    ctx.save();
    const alpha = Math.max(0, p.life / p.maxLife);
    ctx.globalAlpha = alpha;
    if (p.shape === 'heart') {
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot || 0);
      const sz = p.size * (0.65 + 0.35 * alpha);
      ctx.fillStyle = p.color;
      drawHeartPath(ctx, sz);
      ctx.fill();
      // Tiny highlight on floating mini-heart
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.beginPath();
      ctx.arc(-sz * 0.35, -sz * 0.38, sz * 0.18, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawPopups(ctx, popups) {
  ctx.save();
  ctx.textAlign = 'center';
  for (const pop of popups) {
    const alpha = Math.max(0, Math.min(1, pop.life / pop.maxLife * 1.4));
    ctx.globalAlpha = alpha;
    ctx.font = `800 ${pop.size || 16}px "Baloo 2", sans-serif`;
    ctx.strokeStyle = 'rgba(16, 18, 36, 0.85)';
    ctx.lineWidth = 4;
    ctx.strokeText(pop.text, pop.x, pop.y);
    ctx.fillStyle = pop.color || '#ffe066';
    ctx.fillText(pop.text, pop.x, pop.y);
  }
  ctx.restore();
}

function drawSpeedLines(ctx, speedMult, timeSec, W = WORLD.WIDTH) {
  const intensity = Math.min(0.45, (speedMult - 1.45) * 0.45);
  ctx.save();
  ctx.strokeStyle = `rgba(255, 255, 255, ${intensity})`;
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const y = 75 + ((i * 58 + timeSec * 140) % (WORLD.GROUND_Y - 100));
    const x = W - (((timeSec * 900 + i * 173) % (W + 160)) - 60);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 48 + speedMult * 15, y);
    ctx.stroke();
  }
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

window.MarioDuel.renderRunnerCanvas = renderRunnerCanvas;
window.MarioDuel.drawCharacterSprite = drawCharacterSprite;
})();
