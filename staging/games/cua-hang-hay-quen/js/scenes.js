// 5 Illustrated Cozy Scenes & Round Generator for Cửa Hàng Hay Quên (Spot the Swap)
(function () {
  // 15 well-spaced shelf/surface slots (3 rows x 5 cols) in percentage coords on a 900x540 stage
  function buildSlots(rowYs, colXs = [13, 31.5, 50, 68.5, 87]) {
    const slots = [];
    let index = 0;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 5; c++) {
        slots.push({
          index,
          number: index + 1,
          row: r,
          col: c,
          xPct: colXs[c],
          yPct: rowYs[r],
        });
        index++;
      }
    }
    return slots;
  }

  const SCENES = [
    {
      id: 'boba-shop',
      name: 'Quán Trà Sữa Mèo Ú',
      shortName: 'Quán Trà Sữa',
      emoji: '🧋',
      accent: '#f97316',
      curtainPrimary: '#ef4444',
      curtainStripe: '#fffbeb',
      pool: [
        'boba-cup', 'donut', 'lucky-cat', 'teapot', 'croissant',
        'service-bell', 'macaron-stack', 'paper-lantern', 'pudding-flan', 'tulip-vase',
        'cupcake', 'coffee-mug', 'milk-bottle', 'ice-cream', 'lollipop',
      ],
      slots: buildSlots([36.5, 64.2, 88.9]),
      backdropSVG: `
        <svg viewBox="0 0 900 540" class="scene-bg-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="bobaWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fff7ed"/>
              <stop offset="100%" stop-color="#fde6d2"/>
            </linearGradient>
          </defs>
          <!-- Warm cafe wall -->
          <rect width="900" height="540" fill="url(#bobaWall)"/>
          <!-- Subtle wallpaper vertical stripes -->
          <g fill="#fed7aa" opacity="0.28">
            <rect x="40" y="0" width="28" height="540"/><rect x="130" y="0" width="28" height="540"/>
            <rect x="220" y="0" width="28" height="540"/><rect x="310" y="0" width="28" height="540"/>
            <rect x="400" y="0" width="28" height="540"/><rect x="490" y="0" width="28" height="540"/>
            <rect x="580" y="0" width="28" height="540"/><rect x="670" y="0" width="28" height="540"/>
            <rect x="760" y="0" width="28" height="540"/><rect x="850" y="0" width="28" height="540"/>
          </g>
          <!-- Cafe striped awning at top -->
          <g>
            <rect x="0" y="0" width="900" height="44" fill="#fb7185"/>
            <g fill="#fff1f2">
              <rect x="60" y="0" width="60" height="44"/><rect x="180" y="0" width="60" height="44"/>
              <rect x="300" y="0" width="60" height="44"/><rect x="420" y="0" width="60" height="44"/>
              <rect x="540" y="0" width="60" height="44"/><rect x="660" y="0" width="60" height="44"/>
              <rect x="780" y="0" width="60" height="44"/>
            </g>
            <!-- Scalloped awning edge -->
            <g fill="#f43f5e">
              <circle cx="30" cy="44" r="30"/><circle cx="150" cy="44" r="30"/><circle cx="270" cy="44" r="30"/>
              <circle cx="390" cy="44" r="30"/><circle cx="510" cy="44" r="30"/><circle cx="630" cy="44" r="30"/>
              <circle cx="750" cy="44" r="30"/><circle cx="870" cy="44" r="30"/>
            </g>
            <g fill="#ffe4e6">
              <circle cx="90" cy="44" r="30"/><circle cx="210" cy="44" r="30"/><circle cx="330" cy="44" r="30"/>
              <circle cx="450" cy="44" r="30"/><circle cx="570" cy="44" r="30"/><circle cx="690" cy="44" r="30"/>
              <circle cx="810" cy="44" r="30"/>
            </g>
          </g>
          <!-- Fairy lights garland -->
          <path d="M0 78 Q225 104 450 82 Q675 104 900 78" fill="none" stroke="#9a3412" stroke-width="2" opacity="0.5"/>
          <g fill="#fef08a" stroke="#f59e0b" stroke-width="1.5">
            <circle cx="110" cy="91" r="6"/><circle cx="230" cy="95" r="6"/><circle cx="350" cy="88" r="6"/>
            <circle cx="550" cy="88" r="6"/><circle cx="670" cy="95" r="6"/><circle cx="790" cy="91" r="6"/>
          </g>
          <!-- Top Wooden Shelf (Row 0 baseline ~y=205) -->
          <rect x="34" y="206" width="832" height="18" rx="6" fill="#d97706" stroke="#78350f" stroke-width="3"/>
          <rect x="44" y="224" width="812" height="9" fill="#92400e" opacity="0.25"/>
          <path d="M120 224 L132 246 L142 224 Z M758 224 L768 246 L780 224 Z" fill="#b45309"/>
          <!-- Middle Wooden Tea Bar (Row 1 baseline ~y=356) -->
          <rect x="34" y="356" width="832" height="20" rx="6" fill="#d97706" stroke="#78350f" stroke-width="3"/>
          <rect x="44" y="376" width="812" height="10" fill="#92400e" opacity="0.25"/>
          <!-- Bottom Main Counter (Row 2 baseline ~y=496) -->
          <rect x="0" y="492" width="900" height="48" fill="#c2410c"/>
          <rect x="0" y="490" width="900" height="16" fill="#fb923c" stroke="#7c2d12" stroke-width="3"/>
        </svg>
      `,
    },
    {
      id: 'creative-desk',
      name: 'Bàn Làm Việc Sáng Tạo',
      shortName: 'Bàn Làm Việc',
      emoji: '💻',
      accent: '#0284c7',
      curtainPrimary: '#2563eb',
      curtainStripe: '#eff6ff',
      pool: [
        'coffee-mug', 'cactus-pot', 'alarm-clock', 'desk-lamp', 'headphones',
        'retro-camera', 'pencil-jar', 'mini-globe', 'star-trophy', 'teddy-bear',
        'notebook', 'book-stack', 'hourglass', 'lucky-cat', 'tulip-vase',
      ],
      slots: buildSlots([36.5, 64.2, 88.9]),
      backdropSVG: `
        <svg viewBox="0 0 900 540" class="scene-bg-svg" preserveAspectRatio="none" aria-hidden="true">
          <!-- Soft sky-cream studio wall -->
          <rect width="900" height="540" fill="#f0f9ff"/>
          <!-- Sunlit Window in background -->
          <rect x="275" y="20" width="350" height="210" rx="16" fill="#bae6fd" stroke="#0284c7" stroke-width="5"/>
          <circle cx="565" cy="70" r="28" fill="#fef08a"/>
          <g fill="#ffffff" opacity="0.9">
            <ellipse cx="365" cy="95" rx="44" ry="18"/><circle cx="348" cy="84" r="18"/><circle cx="382" cy="86" r="16"/>
            <ellipse cx="505" cy="145" rx="34" ry="14"/><circle cx="496" cy="136" r="14"/>
          </g>
          <line x1="450" y1="20" x2="450" y2="230" stroke="#0284c7" stroke-width="5"/>
          <line x1="275" y1="125" x2="625" y2="125" stroke="#0284c7" stroke-width="5"/>
          <!-- Left & Right Pegboards -->
          <rect x="34" y="34" width="210" height="164" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
          <rect x="656" y="34" width="210" height="164" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
          <g fill="#d97706" opacity="0.35">
            <circle cx="70" cy="68" r="4"/><circle cx="115" cy="68" r="4"/><circle cx="160" cy="68" r="4"/><circle cx="205" cy="68" r="4"/>
            <circle cx="70" cy="112" r="4"/><circle cx="115" cy="112" r="4"/><circle cx="160" cy="112" r="4"/><circle cx="205" cy="112" r="4"/>
            <circle cx="692" cy="68" r="4"/><circle cx="737" cy="68" r="4"/><circle cx="782" cy="68" r="4"/><circle cx="827" cy="68" r="4"/>
            <circle cx="692" cy="112" r="4"/><circle cx="737" cy="112" r="4"/><circle cx="782" cy="112" r="4"/><circle cx="827" cy="112" r="4"/>
          </g>
          <!-- Floating Upper Wall Shelf (Row 0) -->
          <rect x="32" y="206" width="836" height="17" rx="7" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/>
          <!-- Middle Desk Organizer Riser (Row 1) -->
          <rect x="32" y="356" width="836" height="18" rx="7" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>
          <rect x="82" y="374" width="16" height="118" fill="#d97706" opacity="0.45"/>
          <rect x="802" y="374" width="16" height="118" fill="#d97706" opacity="0.45"/>
          <!-- Oak Desk Surface (Row 2) -->
          <rect x="0" y="492" width="900" height="48" fill="#b45309"/>
          <rect x="0" y="489" width="900" height="18" fill="#f59e0b" stroke="#78350f" stroke-width="3"/>
        </svg>
      `,
    },
    {
      id: 'sunny-garden',
      name: 'Khu Vườn Nắng Sớm',
      shortName: 'Khu Vườn',
      emoji: '🌻',
      accent: '#16a34a',
      curtainPrimary: '#16a34a',
      curtainStripe: '#f0fdf4',
      pool: [
        'watering-can', 'sunflower-pot', 'mushroom', 'birdhouse', 'snail',
        'sun-hat', 'pumpkin', 'carrot', 'bee-plush', 'strawberry-basket',
        'cactus-pot', 'tulip-vase', 'owl-figurine', 'teapot', 'paper-lantern',
      ],
      slots: buildSlots([36.5, 64.2, 88.9]),
      backdropSVG: `
        <svg viewBox="0 0 900 540" class="scene-bg-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="gardenSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="55%" stop-color="#bae6fd"/>
              <stop offset="100%" stop-color="#dcfce7"/>
            </linearGradient>
          </defs>
          <rect width="900" height="540" fill="url(#gardenSky)"/>
          <!-- Sun & fluffy clouds -->
          <circle cx="810" cy="64" r="42" fill="#fef08a"/>
          <circle cx="810" cy="64" r="56" fill="#fde047" opacity="0.3"/>
          <g fill="#ffffff" opacity="0.92">
            <ellipse cx="150" cy="66" rx="52" ry="20"/><circle cx="130" cy="54" r="22"/><circle cx="172" cy="56" r="18"/>
            <ellipse cx="470" cy="52" rx="46" ry="16"/><circle cx="456" cy="42" r="18"/><circle cx="488" cy="44" r="15"/>
          </g>
          <!-- Rolling hills -->
          <ellipse cx="220" cy="440" rx="340" ry="150" fill="#86efac"/>
          <ellipse cx="700" cy="450" rx="360" ry="160" fill="#4ade80"/>
          <!-- White Picket Fence Top Ledge (Row 0) -->
          <g fill="#ffffff" stroke="#cbd5e1" stroke-width="2">
            <rect x="65" y="135" width="26" height="82" rx="6"/><rect x="145" y="135" width="26" height="82" rx="6"/>
            <rect x="225" y="135" width="26" height="82" rx="6"/><rect x="305" y="135" width="26" height="82" rx="6"/>
            <rect x="385" y="135" width="26" height="82" rx="6"/><rect x="465" y="135" width="26" height="82" rx="6"/>
            <rect x="545" y="135" width="26" height="82" rx="6"/><rect x="625" y="135" width="26" height="82" rx="6"/>
            <rect x="705" y="135" width="26" height="82" rx="6"/><rect x="785" y="135" width="26" height="82" rx="6"/>
          </g>
          <rect x="28" y="206" width="844" height="17" rx="7" fill="#ffffff" stroke="#64748b" stroke-width="2.8"/>
          <!-- Garden Wooden Bench Tier (Row 1) -->
          <rect x="30" y="356" width="840" height="19" rx="7" fill="#d97706" stroke="#78350f" stroke-width="3"/>
          <rect x="92" y="375" width="20" height="58" fill="#92400e"/>
          <rect x="788" y="375" width="20" height="58" fill="#92400e"/>
          <!-- Lush Meadow Foreground (Row 2) -->
          <rect x="0" y="482" width="900" height="58" fill="#22c55e"/>
          <path d="M0 490 Q75 478 150 490 Q225 478 300 490 Q375 478 450 490 Q525 478 600 490 Q675 478 750 490 Q825 478 900 490 L900 540 L0 540 Z" fill="#16a34a"/>
          <!-- Tiny meadow daisies -->
          <g fill="#fef08a">
            <circle cx="84" cy="516" r="4"/><circle cx="268" cy="522" r="4"/><circle cx="514" cy="518" r="4"/><circle cx="776" cy="520" r="4"/>
          </g>
        </svg>
      `,
    },
    {
      id: 'bakery-patisserie',
      name: 'Tiệm Bánh Ngọt Pháp',
      shortName: 'Tiệm Bánh',
      emoji: '🥐',
      accent: '#ec4899',
      curtainPrimary: '#ec4899',
      curtainStripe: '#fdf2f8',
      pool: [
        'cupcake', 'birthday-cake', 'croissant', 'donut', 'milk-bottle',
        'jam-jar', 'chef-hat', 'ice-cream', 'lollipop', 'cheese-wedge',
        'macaron-stack', 'pudding-flan', 'teapot', 'boba-cup', 'service-bell',
      ],
      slots: buildSlots([36.5, 64.2, 88.9]),
      backdropSVG: `
        <svg viewBox="0 0 900 540" class="scene-bg-svg" preserveAspectRatio="none" aria-hidden="true">
          <!-- Pastel pink-mint patisserie tiles -->
          <rect width="900" height="540" fill="#fdf2f8"/>
          <g fill="#fbcfe8" opacity="0.32">
            <rect x="0" y="0" width="900" height="240"/>
          </g>
          <!-- Festive triangular bunting flags -->
          <path d="M0 24 Q225 74 450 28 Q675 74 900 24" fill="none" stroke="#be185d" stroke-width="2.5"/>
          <g stroke="#831843" stroke-width="2">
            <polygon points="45,35 95,48 64,82" fill="#f472b6"/>
            <polygon points="125,52 175,58 148,94" fill="#fde047"/>
            <polygon points="205,60 255,58 232,96" fill="#38bdf8"/>
            <polygon points="285,55 335,46 314,84" fill="#4ade80"/>
            <polygon points="365,42 415,32 396,70" fill="#fb923c"/>
            <polygon points="485,32 535,42 504,70" fill="#a78bfa"/>
            <polygon points="565,46 615,55 586,84" fill="#f472b6"/>
            <polygon points="645,58 695,60 668,96" fill="#fde047"/>
            <polygon points="725,58 775,52 752,94" fill="#38bdf8"/>
            <polygon points="805,48 855,35 836,82" fill="#4ade80"/>
          </g>
          <!-- Top Bakery Shelf (Row 0) -->
          <rect x="34" y="206" width="832" height="17" rx="7" fill="#f472b6" stroke="#9d174d" stroke-width="3"/>
          <!-- Middle Glass & Marble Pastry Case (Row 1) -->
          <rect x="34" y="356" width="832" height="19" rx="7" fill="#ffffff" stroke="#db2777" stroke-width="3"/>
          <!-- Bottom Patisserie Counter (Row 2) -->
          <rect x="0" y="492" width="900" height="48" fill="#be185d"/>
          <rect x="0" y="489" width="900" height="17" fill="#f9a8d4" stroke="#831843" stroke-width="3"/>
        </svg>
      `,
    },
    {
      id: 'magic-bookshop',
      name: 'Hiệu Sách Cổ Tích',
      shortName: 'Hiệu Sách',
      emoji: '📚',
      accent: '#7c3aed',
      curtainPrimary: '#7c3aed',
      curtainStripe: '#f5f3ff',
      pool: [
        'book-stack', 'potion-bottle', 'crystal-ball', 'owl-figurine', 'wizard-hat',
        'candle', 'treasure-chest', 'hourglass', 'mini-globe', 'alarm-clock',
        'desk-lamp', 'notebook', 'mushroom', 'lucky-cat', 'star-trophy',
      ],
      slots: buildSlots([36.5, 64.2, 88.9]),
      backdropSVG: `
        <svg viewBox="0 0 900 540" class="scene-bg-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="bookWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#312e81"/>
              <stop offset="50%" stop-color="#4c1d95"/>
              <stop offset="100%" stop-color="#581c87"/>
            </linearGradient>
          </defs>
          <rect width="900" height="540" fill="url(#bookWall)"/>
          <!-- Arched starry attic window -->
          <path d="M350 220 L350 92 C350 38 550 38 550 92 L550 220 Z" fill="#1e1b4b" stroke="#fbbf24" stroke-width="5"/>
          <circle cx="485" cy="94" r="22" fill="#fef08a"/>
          <circle cx="496" cy="88" r="19" fill="#1e1b4b"/>
          <g fill="#fef08a">
            <circle cx="395" cy="88" r="3"/><circle cx="430" cy="64" r="2.5"/><circle cx="420" cy="128" r="2.5"/>
            <circle cx="518" cy="134" r="3"/><circle cx="384" cy="150" r="2"/><circle cx="458" cy="112" r="2"/>
          </g>
          <!-- Glowing warm lanterns left & right -->
          <circle cx="110" cy="70" r="54" fill="#fde047" opacity="0.14"/>
          <circle cx="790" cy="70" r="54" fill="#fde047" opacity="0.14"/>
          <!-- 3 Rich Mahogany Bookshelves -->
          <rect x="28" y="206" width="844" height="19" rx="6" fill="#92400e" stroke="#fbbf24" stroke-width="2.6"/>
          <rect x="28" y="356" width="844" height="19" rx="6" fill="#92400e" stroke="#fbbf24" stroke-width="2.6"/>
          <rect x="0" y="492" width="900" height="48" fill="#451a03"/>
          <rect x="0" y="489" width="900" height="18" fill="#b45309" stroke="#fbbf24" stroke-width="2.6"/>
        </svg>
      `,
    },
  ];

  const SCENE_MAP = {};
  SCENES.forEach((s) => { SCENE_MAP[s.id] = s; });

  const CHANGE_META = {
    missing: {
      badge: '👻 BIẾN MẤT!',
      short: 'Biến mất',
      color: '#e11d48',
    },
    color: {
      badge: '🎨 ĐỔI MÀU!',
      short: 'Đổi màu',
      color: '#0284c7',
    },
    flip: {
      badge: '🙃 XOAY NGƯỢC!',
      short: 'Xoay ngược',
      color: '#d97706',
    },
    impostor: {
      badge: '🎭 KẺ GIẢ MẠO!',
      short: 'Kẻ giả mạo',
      color: '#7c3aed',
    },
  };

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /**
   * Generates a complete round with 8-15 items and 1-3 sneaky changes.
   * @param {Object} opts
   * @param {number} opts.level - 1-based level number
   * @param {'easy'|'normal'|'hard'} opts.difficulty
   * @param {string} opts.preferredSceneId - 'random' or specific scene id
   * @param {string|null} opts.lastSceneId - avoid repeating same scene back-to-back in random mode
   */
  function generateRound({ level = 1, difficulty = 'normal', preferredSceneId = 'random', lastSceneId = null }) {
    let scene;
    if (preferredSceneId && preferredSceneId !== 'random' && SCENE_MAP[preferredSceneId]) {
      scene = SCENE_MAP[preferredSceneId];
    } else {
      const candidates = SCENES.filter((s) => s.id !== lastSceneId);
      scene = pick(candidates.length ? candidates : SCENES);
    }

    // 1. Item count (8..15) scaling smoothly with level & difficulty
    let itemCount;
    if (difficulty === 'easy') {
      itemCount = Math.min(15, 7 + level); // 8, 9, 10, 11, 12, 13, 14, 15
    } else if (difficulty === 'hard') {
      itemCount = Math.min(15, 9 + level); // 10, 11, 12, 13, 14, 15
    } else {
      itemCount = Math.min(15, 7 + level); // 8..15
    }
    itemCount = Math.max(8, Math.min(15, itemCount));

    // 2. Number of changes (1..3)
    let changeCount;
    if (difficulty === 'easy') {
      changeCount = level <= 2 ? 1 : level <= 5 ? 2 : 3;
    } else if (difficulty === 'hard') {
      changeCount = level === 1 ? 2 : 3;
    } else {
      changeCount = level <= 2 ? 1 : level <= 4 ? 2 : 3;
    }

    // 3. Timings
    const memorizeMs = difficulty === 'easy' ? 6000 : difficulty === 'hard' ? 4000 : 5000;
    const baseSpotSec = difficulty === 'easy' ? 19 : difficulty === 'hard' ? 12 : 15;
    const levelTighten = Math.min(4, Math.floor((level - 1) / 3));
    const spotMs = Math.max(11, baseSpotSec + changeCount * 3 - levelTighten) * 1000;

    // 4. Populate baseSlots (15 slots: itemCount occupied, rest null)
    const chosenItems = shuffle(scene.pool).slice(0, itemCount);
    const slotOrder = shuffle(scene.slots.map((s) => s.index));
    const occupiedIndices = slotOrder.slice(0, itemCount);
    const emptyIndices = slotOrder.slice(itemCount);

    const baseSlots = new Array(15).fill(null);
    occupiedIndices.forEach((slotIdx, i) => {
      const itemId = chosenItems[i];
      const itemDef = window.SpotItems.ITEM_MAP[itemId];
      const paletteIndex = Math.floor(Math.random() * itemDef.palettes.length);
      baseSlots[slotIdx] = {
        itemId,
        paletteIndex,
        flipped: false,
        isImpostor: false,
      };
    });

    // Clone baseSlots to changedSlots
    const changedSlots = baseSlots.map((entry) => (entry ? { ...entry } : null));

    // 5. Pick distinct change types for maximum variety & fun!
    const allTypes = shuffle(['missing', 'color', 'flip', 'impostor']);
    const chosenTypes = [];
    for (let i = 0; i < changeCount; i++) {
      chosenTypes.push(allTypes[i % allTypes.length]);
    }

    const usedSlots = new Set();
    const usedImpostorIds = new Set();
    const changes = [];

    const availOccupied = () => shuffle(occupiedIndices.filter((idx) => !usedSlots.has(idx)));
    const availEmpty = () => shuffle(emptyIndices.filter((idx) => !usedSlots.has(idx)));

    chosenTypes.forEach((type) => {
      if (type === 'impostor') {
        const impostorCandidates = window.SpotItems.IMPOSTORS.filter((imp) => !usedImpostorIds.has(imp.id));
        const impostor = pick(impostorCandidates.length ? impostorCandidates : window.SpotItems.IMPOSTORS);
        usedImpostorIds.add(impostor.id);

        const empties = availEmpty();
        const occs = availOccupied();
        // Prefer sneaking into an empty slot ~60% of the time if available, else replace an existing item!
        const useEmpty = empties.length > 0 && (Math.random() < 0.62 || occs.length === 0);
        const targetSlot = useEmpty ? empties[0] : occs[0];
        if (targetSlot === undefined) return;

        usedSlots.add(targetSlot);
        const before = baseSlots[targetSlot] ? { ...baseSlots[targetSlot] } : null;
        changedSlots[targetSlot] = {
          itemId: impostor.id,
          paletteIndex: 0,
          flipped: false,
          isImpostor: true,
        };
        const beforeName = before ? window.SpotItems.ITEM_MAP[before.itemId]?.name : null;
        changes.push({
          slotIndex: targetSlot,
          type: 'impostor',
          subtype: useEmpty ? 'add' : 'swap',
          before,
          after: { ...changedSlots[targetSlot] },
          label: useEmpty
            ? `🎭 ${impostor.name} trà trộn!`
            : `🎭 ${impostor.name} thế chỗ ${beforeName}!`,
          foundBy: null,
        });
      } else if (type === 'missing') {
        const occs = availOccupied();
        if (!occs.length) return;
        const targetSlot = occs[0];
        usedSlots.add(targetSlot);
        const before = { ...baseSlots[targetSlot] };
        changedSlots[targetSlot] = null;
        const beforeName = window.SpotItems.ITEM_MAP[before.itemId]?.name || 'Đồ vật';
        changes.push({
          slotIndex: targetSlot,
          type: 'missing',
          before,
          after: null,
          label: `👻 ${beforeName} biến mất!`,
          foundBy: null,
        });
      } else if (type === 'color') {
        const occs = availOccupied();
        if (!occs.length) return;
        const targetSlot = occs[0];
        usedSlots.add(targetSlot);
        const before = { ...baseSlots[targetSlot] };
        const itemDef = window.SpotItems.ITEM_MAP[before.itemId];
        const otherPalettes = [0, 1, 2].filter((p) => p !== before.paletteIndex && p < itemDef.palettes.length);
        const nextPalette = pick(otherPalettes.length ? otherPalettes : [0]);
        changedSlots[targetSlot] = {
          ...before,
          paletteIndex: nextPalette,
        };
        changes.push({
          slotIndex: targetSlot,
          type: 'color',
          before,
          after: { ...changedSlots[targetSlot] },
          label: `🎨 ${itemDef.name} đổi màu!`,
          foundBy: null,
        });
      } else if (type === 'flip') {
        const occs = availOccupied();
        if (!occs.length) return;
        const targetSlot = occs[0];
        usedSlots.add(targetSlot);
        const before = { ...baseSlots[targetSlot] };
        const itemDef = window.SpotItems.ITEM_MAP[before.itemId];
        changedSlots[targetSlot] = {
          ...before,
          flipped: true,
        };
        changes.push({
          slotIndex: targetSlot,
          type: 'flip',
          before,
          after: { ...changedSlots[targetSlot] },
          label: `🙃 ${itemDef.name} xoay ngược!`,
          foundBy: null,
        });
      }
    });

    return {
      level,
      scene,
      itemCount,
      memorizeMs,
      spotMs,
      baseSlots,
      changedSlots,
      changes,
    };
  }

  window.SpotScenes = {
    SCENES,
    SCENE_MAP,
    CHANGE_META,
    generateRound,
  };
})();
