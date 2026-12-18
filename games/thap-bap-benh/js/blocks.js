// Playful stackable block catalog & custom crisp vector Canvas renderers
// Each block has unique width, height, mass, weight tier, and expressive animated faces.

(function () {
  const BLOCK_CATALOG = [
    {
      id: 'bread',
      name: 'Bánh Mì Giòn',
      emoji: '🍞',
      w: 88,
      h: 40,
      mass: 0.9,
      weightLabel: 'Nhẹ',
      weightIcon: '🪶',
      fallScale: 0.8,
      color: '#f59e0b',
      accent: '#fef3c7',
      border: '#92400e',
      unlockFloor: 0,
      freq: 1.2,
    },
    {
      id: 'gift',
      name: 'Hộp Quà Vui',
      emoji: '🎁',
      w: 66,
      h: 52,
      mass: 1.15,
      weightLabel: 'Vừa',
      weightIcon: '⚖️',
      fallScale: 1.0,
      color: '#ec4899',
      accent: '#fbcfe8',
      border: '#9d174d',
      unlockFloor: 0,
      freq: 1.2,
    },
    {
      id: 'crate',
      name: 'Thùng Gỗ',
      emoji: '📦',
      w: 78,
      h: 44,
      mass: 1.25,
      weightLabel: 'Vừa',
      weightIcon: '⚖️',
      fallScale: 1.0,
      color: '#d97706',
      accent: '#fde68a',
      border: '#78350f',
      unlockFloor: 0,
      freq: 1.1,
    },
    {
      id: 'cat',
      name: 'Mèo Mập',
      emoji: '🐱',
      w: 82,
      h: 48,
      mass: 1.65,
      weightLabel: 'Nặng',
      weightIcon: '🏋️',
      fallScale: 1.16,
      color: '#fb923c',
      accent: '#ffedd5',
      border: '#9a3412',
      unlockFloor: 0,
      freq: 1.0,
    },
    {
      id: 'cake',
      name: 'Bánh Kem Tầng',
      emoji: '🎂',
      w: 72,
      h: 54,
      mass: 1.1,
      weightLabel: 'Vừa',
      weightIcon: '⚖️',
      fallScale: 0.98,
      color: '#f472b6',
      accent: '#fff1f2',
      border: '#be185d',
      unlockFloor: 1,
      freq: 1.0,
    },
    {
      id: 'melon',
      name: 'Dưa Hấu Vuông',
      emoji: '🍉',
      w: 62,
      h: 50,
      mass: 1.85,
      weightLabel: 'Nặng',
      weightIcon: '🏋️',
      fallScale: 1.22,
      color: '#16a34a',
      accent: '#bbf7d0',
      border: '#14532d',
      unlockFloor: 2,
      freq: 0.95,
    },
    {
      id: 'bear',
      name: 'Gối Gấu Bông',
      emoji: '🧸',
      w: 76,
      h: 46,
      mass: 0.8,
      weightLabel: 'Nhẹ',
      weightIcon: '🪶',
      fallScale: 0.76,
      color: '#a16207',
      accent: '#fef3c7',
      border: '#451a03',
      unlockFloor: 2,
      freq: 1.0,
    },
    {
      id: 'cloud',
      name: 'Gối Mây Bồng',
      emoji: '☁️',
      w: 94,
      h: 38,
      mass: 0.45,
      weightLabel: 'Siêu Nhẹ',
      weightIcon: '🪶',
      fallScale: 0.46,
      color: '#38bdf8',
      accent: '#e0f2fe',
      border: '#0369a1',
      unlockFloor: 3,
      freq: 0.85,
    },
    {
      id: 'anvil',
      name: 'Tạ Sắt Mini',
      emoji: '🪨',
      w: 56,
      h: 44,
      mass: 2.55,
      weightLabel: 'Rất Nặng!',
      weightIcon: '💣',
      fallScale: 1.48,
      color: '#475569',
      accent: '#cbd5e1',
      border: '#0f172a',
      unlockFloor: 4,
      freq: 0.72,
    },
    {
      id: 'golden',
      name: 'Vương Miện Vàng',
      emoji: '👑',
      w: 74,
      h: 46,
      mass: 1.0,
      weightLabel: 'Ổn Định ×2',
      weightIcon: '✨',
      fallScale: 0.95,
      color: '#facc15',
      accent: '#fef9c3',
      border: '#a16207',
      unlockFloor: 0,
      freq: 0, // Spawned deterministically every few turns
      isGolden: true,
    },
  ];

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawCuteFace(ctx, mood, cy, scale = 1, darkEye = '#1e293b', blushColor = 'rgba(244, 63, 94, 0.35)') {
    ctx.save();
    ctx.translate(0, cy);
    ctx.scale(scale, scale);

    // Cheeks
    ctx.fillStyle = blushColor;
    ctx.beginPath();
    ctx.ellipse(-16, 4, 4.5, 2.8, 0, 0, Math.PI * 2);
    ctx.ellipse(16, 4, 4.5, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = darkEye;
    ctx.strokeStyle = darkEye;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    if (mood === 'dizzy') {
      // X eyes + O mouth
      [-10, 10].forEach((ex) => {
        ctx.beginPath();
        ctx.moveTo(ex - 3.5, -4);
        ctx.lineTo(ex + 3.5, 2);
        ctx.moveTo(ex + 3.5, -4);
        ctx.lineTo(ex - 3.5, 2);
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.arc(0, 7, 3.6, 0, Math.PI * 2);
      ctx.stroke();
    } else if (mood === 'nervous') {
      // Wide worried eyes + wavy mouth + sweat drop
      [-10, 10].forEach((ex) => {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ex, -1, 4.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = darkEye;
        ctx.beginPath();
        ctx.arc(ex, -1, 2.1, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.beginPath();
      ctx.moveTo(-5, 8);
      ctx.quadraticCurveTo(-2, 5, 0, 8);
      ctx.quadraticCurveTo(2, 11, 5, 8);
      ctx.stroke();
      // Sweat drop
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(21, -11);
      ctx.quadraticCurveTo(25, -5, 21, -3);
      ctx.quadraticCurveTo(17, -5, 21, -11);
      ctx.fill();
    } else {
      // Happy shining eyes + smile
      [-10, 10].forEach((ex) => {
        ctx.fillStyle = darkEye;
        ctx.beginPath();
        ctx.arc(ex, -1, 3.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ex - 1.2, -2.3, 1.3, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.beginPath();
      ctx.arc(0, 4.5, 4.5, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw a block centered at (0, 0) with width w and height h
  function drawBlockArt(ctx, block, mood = 'happy', ownerTag = null) {
    const { w, h, id } = block;
    const hw = w / 2;
    const hh = h / 2;

    ctx.save();

    // Subtle owner rim tint in 2P modes
    if (ownerTag === 1 || ownerTag === 2) {
      ctx.shadowColor = ownerTag === 1 ? 'rgba(249, 115, 22, 0.45)' : 'rgba(14, 165, 233, 0.45)';
      ctx.shadowBlur = 10;
    }

    switch (id) {
      case 'bread': {
        // Crust top + soft cream loaf
        roundRectPath(ctx, -hw, -hh, w, h, 13);
        const grad = ctx.createLinearGradient(0, -hh, 0, hh);
        grad.addColorStop(0, '#f59e0b');
        grad.addColorStop(0.32, '#fbbf24');
        grad.addColorStop(0.35, '#fef3c7');
        grad.addColorStop(1, '#fde68a');
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = '#92400e';
        ctx.stroke();
        // Top score slashes
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        [-20, 0, 20].forEach((sx) => {
          ctx.beginPath();
          ctx.moveTo(sx - 5, -hh + 6);
          ctx.lineTo(sx + 5, -hh + 11);
          ctx.stroke();
        });
        drawCuteFace(ctx, mood, 4, 0.9);
        break;
      }

      case 'gift': {
        roundRectPath(ctx, -hw, -hh, w, h, 10);
        const grad = ctx.createLinearGradient(-hw, -hh, hw, hh);
        grad.addColorStop(0, '#f472b6');
        grad.addColorStop(1, '#db2777');
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = '#831843';
        ctx.stroke();
        // Ribbon cross
        ctx.fillStyle = '#fde047';
        ctx.fillRect(-6, -hh + 1, 12, h - 2);
        ctx.fillRect(-hw + 1, -5, w - 2, 10);
        // Cute top bow
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#854d0e';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(-9, -hh - 2, 8, 5, -0.35, 0, Math.PI * 2);
        ctx.ellipse(9, -hh - 2, 8, 5, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawCuteFace(ctx, mood, 5, 0.86, '#4a044e', 'rgba(255,255,255,0.45)');
        break;
      }

      case 'crate': {
        roundRectPath(ctx, -hw, -hh, w, h, 7);
        ctx.fillStyle = '#d97706';
        ctx.fill();
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = '#78350f';
        ctx.stroke();
        // Inner panel
        roundRectPath(ctx, -hw + 7, -hh + 7, w - 14, h - 14, 4);
        ctx.fillStyle = '#fde68a';
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = '#b45309';
        ctx.stroke();
        // Corner nails
        ctx.fillStyle = '#78350f';
        [[-hw + 4, -hh + 4], [hw - 4, -hh + 4], [-hw + 4, hh - 4], [hw - 4, hh - 4]].forEach(([nx, ny]) => {
          ctx.beginPath();
          ctx.arc(nx, ny, 2, 0, Math.PI * 2);
          ctx.fill();
        });
        drawCuteFace(ctx, mood, 1, 0.85);
        break;
      }

      case 'cat': {
        // Cat ears sticking up slightly
        ctx.fillStyle = '#fb923c';
        ctx.strokeStyle = '#9a3412';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-hw + 8, -hh + 6);
        ctx.lineTo(-hw + 16, -hh - 10);
        ctx.lineTo(-hw + 27, -hh + 3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(hw - 8, -hh + 6);
        ctx.lineTo(hw - 16, -hh - 10);
        ctx.lineTo(hw - 27, -hh + 3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Chubby rectangular cat loaf body
        roundRectPath(ctx, -hw, -hh, w, h, 16);
        const grad = ctx.createLinearGradient(0, -hh, 0, hh);
        grad.addColorStop(0, '#fdba74');
        grad.addColorStop(1, '#f97316');
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = '#9a3412';
        ctx.stroke();

        // Forehead tabby stripes
        ctx.fillStyle = '#c2410c';
        [-6, 0, 6].forEach((sx) => {
          ctx.fillRect(sx - 1.5, -hh + 2, 3, 8);
        });
        // Belly patch
        ctx.fillStyle = '#fff7ed';
        ctx.beginPath();
        ctx.ellipse(0, hh - 9, 20, 8, 0, Math.PI, Math.PI * 2);
        ctx.fill();
        // Whiskers
        ctx.strokeStyle = '#7c2d12';
        ctx.lineWidth = 1.6;
        [-1, 1].forEach((dir) => {
          ctx.beginPath();
          ctx.moveTo(dir * 22, 1);
          ctx.lineTo(dir * 34, -1);
          ctx.moveTo(dir * 22, 6);
          ctx.lineTo(dir * 34, 8);
          ctx.stroke();
        });
        drawCuteFace(ctx, mood, 2, 0.92);
        break;
      }

      case 'cake': {
        // Cake base
        roundRectPath(ctx, -hw, -hh, w, h, 10);
        ctx.fillStyle = '#fef3c7';
        ctx.fill();
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = '#be185d';
        ctx.stroke();
        // Strawberry cream layer
        ctx.fillStyle = '#f472b6';
        ctx.fillRect(-hw + 2, 0, w - 4, 8);
        // Dripping icing top
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(-hw + 2, -hh + 10);
        ctx.lineTo(-hw + 2, -hh + 2);
        ctx.lineTo(hw - 2, -hh + 2);
        ctx.lineTo(hw - 2, -hh + 14);
        ctx.quadraticCurveTo(hw - 12, -hh + 22, hw - 22, -hh + 13);
        ctx.quadraticCurveTo(0, -hh + 23, -hw + 22, -hh + 13);
        ctx.quadraticCurveTo(-hw + 12, -hh + 20, -hw + 2, -hh + 10);
        ctx.closePath();
        ctx.fill();
        // Cherry on top
        ctx.fillStyle = '#e11d48';
        ctx.beginPath();
        ctx.arc(0, -hh - 4, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#881337';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        drawCuteFace(ctx, mood, 6, 0.85);
        break;
      }

      case 'melon': {
        roundRectPath(ctx, -hw, -hh, w, h, 14);
        ctx.fillStyle = '#22c55e';
        ctx.fill();
        ctx.lineWidth = 2.8;
        ctx.strokeStyle = '#14532d';
        ctx.stroke();
        // Dark green watermelon stripes
        ctx.strokeStyle = '#15803d';
        ctx.lineWidth = 4;
        [-16, 0, 16].forEach((sx) => {
          ctx.beginPath();
          ctx.moveTo(sx, -hh + 3);
          ctx.quadraticCurveTo(sx + 4, 0, sx, hh - 3);
          ctx.stroke();
        });
        // Gloss highlight
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.beginPath();
        ctx.ellipse(-hw + 12, -hh + 10, 8, 4, -0.4, 0, Math.PI * 2);
        ctx.fill();
        drawCuteFace(ctx, mood, 2, 0.84, '#052e16', 'rgba(251, 113, 133, 0.55)');
        break;
      }

      case 'bear': {
        // Round bear ears
        ctx.fillStyle = '#b45309';
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 2.4;
        [-hw + 14, hw - 14].forEach((ex) => {
          ctx.beginPath();
          ctx.arc(ex, -hh + 1, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fde68a';
          ctx.beginPath();
          ctx.arc(ex, -hh + 1, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#b45309';
        });
        roundRectPath(ctx, -hw, -hh, w, h, 15);
        ctx.fillStyle = '#b45309';
        ctx.fill();
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = '#451a03';
        ctx.stroke();
        // Muzzle
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.ellipse(0, 6, 15, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        drawCuteFace(ctx, mood, 2, 0.88, '#291505', 'rgba(251, 113, 133, 0.4)');
        break;
      }

      case 'cloud': {
        roundRectPath(ctx, -hw, -hh, w, h, 18);
        const grad = ctx.createLinearGradient(0, -hh, 0, hh);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(1, '#bae6fd');
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#0284c7';
        ctx.stroke();
        // Fluffy bumps inside
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.beginPath();
        ctx.arc(-20, -hh + 6, 10, 0, Math.PI * 2);
        ctx.arc(0, -hh + 4, 12, 0, Math.PI * 2);
        ctx.arc(20, -hh + 6, 10, 0, Math.PI * 2);
        ctx.fill();
        drawCuteFace(ctx, mood, 2, 0.86, '#0c4a6e', 'rgba(244, 114, 182, 0.35)');
        break;
      }

      case 'anvil': {
        // Heavy steel weight block
        roundRectPath(ctx, -hw, -hh, w, h, 8);
        const grad = ctx.createLinearGradient(0, -hh, 0, hh);
        grad.addColorStop(0, '#64748b');
        grad.addColorStop(0.5, '#334155');
        grad.addColorStop(1, '#1e293b');
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.lineWidth = 2.8;
        ctx.strokeStyle = '#0f172a';
        ctx.stroke();
        // Metallic shine + "10T" badge
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(-hw + 5, -hh + 4, w - 10, 5);
        ctx.fillStyle = '#fbbf24';
        ctx.font = '800 11px "Nunito", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('10T', 0, -hh + 11);
        drawCuteFace(ctx, mood, 6, 0.78, '#f8fafc', 'rgba(248, 113, 113, 0.4)');
        break;
      }

      case 'golden': {
        // Radiant Golden Stabilizer Block
        roundRectPath(ctx, -hw, -hh, w, h, 11);
        const grad = ctx.createLinearGradient(-hw, -hh, hw, hh);
        grad.addColorStop(0, '#fef08a');
        grad.addColorStop(0.5, '#facc15');
        grad.addColorStop(1, '#eab308');
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.lineWidth = 2.8;
        ctx.strokeStyle = '#a16207';
        ctx.stroke();
        // Diagonal shine
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.moveTo(-hw + 12, -hh + 2);
        ctx.lineTo(-hw + 26, -hh + 2);
        ctx.lineTo(-hw + 8, hh - 2);
        ctx.lineTo(-hw + 2, hh - 2);
        ctx.closePath();
        ctx.fill();
        // Tiny crown emblem
        ctx.fillStyle = '#fffbeb';
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-12, -hh + 1);
        ctx.lineTo(-10, -hh - 9);
        ctx.lineTo(-4, -hh - 4);
        ctx.lineTo(0, -hh - 11);
        ctx.lineTo(4, -hh - 4);
        ctx.lineTo(10, -hh - 9);
        ctx.lineTo(12, -hh + 1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        drawCuteFace(ctx, mood, 3, 0.88, '#713f12', 'rgba(244, 63, 94, 0.35)');
        break;
      }

      default: {
        roundRectPath(ctx, -hw, -hh, w, h, 10);
        ctx.fillStyle = block.color || '#38bdf8';
        ctx.fill();
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = block.border || '#0369a1';
        ctx.stroke();
        drawCuteFace(ctx, mood, 2, 0.85);
      }
    }

    // Owner badge dot in corner for 2P visual clarity
    if (ownerTag === 1 || ownerTag === 2) {
      ctx.shadowBlur = 0;
      ctx.fillStyle = ownerTag === 1 ? '#f97316' : '#0284c7';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(hw - 8, -hh + 8, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  function pickRandomBlock(floorCount, difficulty = 'normal', dropCount = 0) {
    // Spawn a special Golden Stabilizer block periodically (every 6th drop after drop 4)
    if (dropCount > 0 && dropCount % 6 === 0) {
      const golden = BLOCK_CATALOG.find((b) => b.id === 'golden');
      return { ...golden };
    }

    const available = BLOCK_CATALOG.filter((b) => {
      if (b.isGolden) return false;
      if (difficulty === 'easy' && b.id === 'anvil') return floorCount >= 8;
      if (difficulty === 'chaos') return true;
      return floorCount >= b.unlockFloor;
    });

    let totalWeight = 0;
    const weights = available.map((b) => {
      let f = b.freq;
      if (difficulty === 'chaos' && (b.id === 'anvil' || b.id === 'melon' || b.id === 'cat')) {
        f *= 1.45;
      }
      if (difficulty === 'easy' && (b.id === 'bread' || b.id === 'cloud' || b.id === 'crate')) {
        f *= 1.3;
      }
      totalWeight += f;
      return f;
    });

    let r = Math.random() * totalWeight;
    for (let i = 0; i < available.length; i++) {
      r -= weights[i];
      if (r <= 0) return { ...available[i] };
    }
    return { ...available[0] };
  }

  window.WobblyBlocks = {
    CATALOG: BLOCK_CATALOG,
    drawBlockArt,
    pickRandomBlock,
  };
})();
