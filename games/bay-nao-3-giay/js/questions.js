// Stroop & Brain-Trap Question Generator for Bẫy Não 3 Giây
// 6 Brain-Trap Families, every question maps deterministically onto 4 spatial slots:
//   Slot 0 (Top:    W / ↑)
//   Slot 1 (Left:   A / ←)
//   Slot 2 (Bottom: S / ↓)
//   Slot 3 (Right:  D / →)

(function () {
  const COLOR_OPTIONS = [
    { id: 'red', slot: 0, label: 'ĐỎ', emoji: '🔴', hex: '#ef4444', softBg: '#fee2e2', dark: '#991b1b' },
    { id: 'blue', slot: 1, label: 'XANH', emoji: '🔵', hex: '#2563eb', softBg: '#dbeafe', dark: '#1e3a8a' },
    { id: 'yellow', slot: 2, label: 'VÀNG', emoji: '🟡', hex: '#eab308', softBg: '#fef9c3', dark: '#854d0e' },
    { id: 'purple', slot: 3, label: 'TÍM', emoji: '🟣', hex: '#9333ea', softBg: '#f3e8ff', dark: '#581c87' },
  ];

  const DIR_OPTIONS = [
    { id: 'up', slot: 0, label: 'LÊN', icon: '⬆️', oppositeSlot: 2, hex: '#0284c7', softBg: '#e0f2fe', dark: '#0c4a6e' },
    { id: 'left', slot: 1, label: 'TRÁI', icon: '⬅️', oppositeSlot: 3, hex: '#ea580c', softBg: '#ffedd5', dark: '#7c2d12' },
    { id: 'down', slot: 2, label: 'XUỐNG', icon: '⬇️', oppositeSlot: 0, hex: '#16a34a', softBg: '#dcfce7', dark: '#14532d' },
    { id: 'right', slot: 3, label: 'PHẢI', icon: '➡️', oppositeSlot: 1, hex: '#db2777', softBg: '#fce7f3', dark: '#831843' },
  ];

  const COUNT_OPTIONS = [
    { id: '1', slot: 0, label: '1', icon: '1️⃣', value: 1, hex: '#0284c7', softBg: '#e0f2fe', dark: '#0c4a6e' },
    { id: '2', slot: 1, label: '2', icon: '2️⃣', value: 2, hex: '#ea580c', softBg: '#ffedd5', dark: '#7c2d12' },
    { id: '3', slot: 2, label: '3', icon: '3️⃣', value: 3, hex: '#16a34a', softBg: '#dcfce7', dark: '#14532d' },
    { id: '4', slot: 3, label: '4', icon: '4️⃣', value: 4, hex: '#9333ea', softBg: '#f3e8ff', dark: '#581c87' },
  ];

  const SHAPE_OPTIONS = [
    { id: 'circle', slot: 0, label: 'TRÒN', icon: '⭕', hex: '#e11d48', softBg: '#ffe4e6', dark: '#881337' },
    { id: 'square', slot: 1, label: 'VUÔNG', icon: '🟥', hex: '#2563eb', softBg: '#dbeafe', dark: '#1e3a8a' },
    { id: 'triangle', slot: 2, label: 'TAM GIÁC', icon: '🔺', hex: '#d97706', softBg: '#fef3c7', dark: '#78350f' },
    { id: 'star', slot: 3, label: 'SAO', icon: '⭐', hex: '#7c3aed', softBg: '#ede9fe', dark: '#4c1d95' },
  ];

  const ANIMAL_OPTIONS = [
    { id: 'cat', slot: 0, label: 'MÈO', sound: 'MEO MEO', icon: '🐱', hex: '#ea580c', softBg: '#ffedd5', dark: '#7c2d12' },
    { id: 'dog', slot: 1, label: 'CHÓ', sound: 'GÂU GÂU', icon: '🐶', hex: '#b45309', softBg: '#fef3c7', dark: '#451a03' },
    { id: 'frog', slot: 2, label: 'ẾCH', sound: 'ỘP ỘP', icon: '🐸', hex: '#16a34a', softBg: '#dcfce7', dark: '#14532d' },
    { id: 'duck', slot: 3, label: 'VỊT', sound: 'QUẠC QUẠC', icon: '🦆', hex: '#0284c7', softBg: '#e0f2fe', dark: '#0c4a6e' },
  ];

  const SIZE_PALETTES = [
    { hex: '#e11d48', softBg: '#ffe4e6', dark: '#881337' },
    { hex: '#2563eb', softBg: '#dbeafe', dark: '#1e3a8a' },
    { hex: '#16a34a', softBg: '#dcfce7', dark: '#14532d' },
    { hex: '#9333ea', softBg: '#f3e8ff', dark: '#581c87' },
  ];

  function pickOther(arr, excludeIdx) {
    const pool = arr.filter((_, i) => i !== excludeIdx);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildColorQuestion(questionIndex, difficulty) {
    const allowTintTrap =
      (difficulty === 'chaos' && questionIndex >= 2) ||
      (difficulty === 'normal' && questionIndex >= 5) ||
      (difficulty === 'easy' && questionIndex >= 10);

    const wordItem = pickRandom(COLOR_OPTIONS);
    const inkItem = Math.random() < 0.9 ? pickOther(COLOR_OPTIONS, wordItem.slot) : wordItem;

    let ruleType;
    if (allowTintTrap && Math.random() < 0.25) {
      ruleType = 'bg_color';
    } else {
      ruleType = Math.random() < 0.55 ? 'ink_color' : 'word_text';
    }

    let cardTint = null;
    let correctItem = inkItem;
    let ruleBadge = '🎨 CHỌN MÀU CHỮ';
    let ruleClass = 'rule-color';
    let isReverse = false;

    if (ruleType === 'ink_color') {
      correctItem = inkItem;
      ruleBadge = '🎨 CHỌN MÀU CHỮ';
      ruleClass = 'rule-color';
    } else if (ruleType === 'word_text') {
      correctItem = wordItem;
      ruleBadge = '📝 CHỌN NGHĨA CHỮ';
      ruleClass = 'rule-word';
    } else {
      const remaining = COLOR_OPTIONS.filter((c) => c.slot !== wordItem.slot && c.slot !== inkItem.slot);
      cardTint = pickRandom(remaining);
      correctItem = cardTint;
      ruleBadge = '📦 CHỌN MÀU NỀN THẺ!';
      ruleClass = 'rule-tint';
      isReverse = true;
    }

    return {
      family: 'color',
      ruleBadge,
      ruleClass,
      isReverse,
      stimulusKind: 'text',
      displayWord: wordItem.label,
      displayInk: inkItem.hex,
      displayIcon: null,
      cardBg: cardTint ? cardTint.softBg : '#ffffff',
      cardBorder: cardTint ? cardTint.hex : '#e2e8f0',
      options: COLOR_OPTIONS,
      correctSlot: correctItem.slot,
      correctLabel: `${correctItem.emoji} ${correctItem.label}`,
      signature: `color:${ruleType}:${wordItem.id}:${inkItem.id}:${cardTint ? cardTint.id : ''}`,
    };
  }

  function buildDirectionQuestion(questionIndex, difficulty) {
    const reverseChance =
      difficulty === 'easy'
        ? questionIndex >= 5
          ? 0.2
          : 0
        : difficulty === 'chaos'
        ? 0.42
        : questionIndex >= 3
        ? 0.28
        : 0;

    const arrowItem = pickRandom(DIR_OPTIONS);
    const wordItem = Math.random() < 0.9 ? pickOther(DIR_OPTIONS, arrowItem.slot) : arrowItem;
    const inkColor = pickRandom(COLOR_OPTIONS);
    const isReverse = Math.random() < reverseChance;
    const targetByArrow = Math.random() < 0.55;

    let correctSlot;
    let ruleBadge;
    let ruleClass;

    if (isReverse) {
      if (targetByArrow) {
        correctSlot = arrowItem.oppositeSlot;
        ruleBadge = '🔄 ĐẢO NGƯỢC MŨI TÊN!';
      } else {
        correctSlot = wordItem.oppositeSlot;
        ruleBadge = '🔄 ĐẢO NGƯỢC CHỮ!';
      }
      ruleClass = 'rule-reverse';
    } else if (targetByArrow) {
      correctSlot = arrowItem.slot;
      ruleBadge = '🧭 CHỌN THEO MŨI TÊN';
      ruleClass = 'rule-arrow';
    } else {
      correctSlot = wordItem.slot;
      ruleBadge = '📝 CHỌN THEO CHỮ';
      ruleClass = 'rule-word';
    }

    const correctOpt = DIR_OPTIONS[correctSlot];
    return {
      family: 'direction',
      ruleBadge,
      ruleClass,
      isReverse,
      stimulusKind: 'icon_text',
      displayWord: wordItem.label,
      displayInk: inkColor.hex,
      displayIcon: arrowItem.icon,
      cardBg: isReverse ? '#faf5ff' : '#ffffff',
      cardBorder: isReverse ? '#a855f7' : '#e2e8f0',
      options: DIR_OPTIONS,
      correctSlot,
      correctLabel: `${correctOpt.icon} ${correctOpt.label}`,
      signature: `dir:${isReverse}:${targetByArrow}:${arrowItem.id}:${wordItem.id}`,
    };
  }

  // Family 3: Counting Stroop ("3 3 3 3" -> count=4 vs digit=3)
  function buildCountQuestion() {
    const countItem = pickRandom(COUNT_OPTIONS); // how many digits shown (1..4)
    const digitItem = pickOther(COUNT_OPTIONS, countItem.slot); // the digit printed (different!)
    const askCount = Math.random() < 0.65;
    const inkColor = pickRandom(COLOR_OPTIONS);

    const repeatedText = Array(countItem.value).fill(digitItem.label).join(' ');
    const correctOpt = askCount ? countItem : digitItem;

    return {
      family: 'count',
      ruleBadge: askCount ? '🔢 ĐẾM CÓ BAO NHIÊU SỐ?' : '📝 CON SỐ ĐANG HIỆN LÀ?',
      ruleClass: askCount ? 'rule-count' : 'rule-word',
      isReverse: askCount,
      stimulusKind: 'text',
      displayWord: repeatedText,
      displayInk: inkColor.hex,
      displayIcon: null,
      cardBg: '#ffffff',
      cardBorder: askCount ? '#0ea5e9' : '#e2e8f0',
      options: COUNT_OPTIONS,
      correctSlot: correctOpt.slot,
      correctLabel: `${correctOpt.icon} Số ${correctOpt.label}`,
      signature: `count:${askCount}:${countItem.id}:${digitItem.id}`,
    };
  }

  // Family 4: Shape vs Label Stroop (Big ⭐ + word "TRÒN")
  function buildShapeQuestion() {
    const shapeItem = pickRandom(SHAPE_OPTIONS);
    const wordItem = Math.random() < 0.9 ? pickOther(SHAPE_OPTIONS, shapeItem.slot) : shapeItem;
    const askShape = Math.random() < 0.56;
    const inkColor = pickRandom(COLOR_OPTIONS);
    const correctOpt = askShape ? shapeItem : wordItem;

    return {
      family: 'shape',
      ruleBadge: askShape ? '🔷 CHỌN HÌNH VẼ' : '📝 CHỌN TÊN HÌNH',
      ruleClass: askShape ? 'rule-arrow' : 'rule-word',
      isReverse: false,
      stimulusKind: 'icon_text',
      displayWord: wordItem.label,
      displayInk: inkColor.hex,
      displayIcon: shapeItem.icon,
      cardBg: '#ffffff',
      cardBorder: '#e2e8f0',
      options: SHAPE_OPTIONS,
      correctSlot: correctOpt.slot,
      correctLabel: `${correctOpt.icon} ${correctOpt.label}`,
      signature: `shape:${askShape}:${shapeItem.id}:${wordItem.id}`,
    };
  }

  // Family 5: Animal Icon vs Name / Sound Stroop (Big 🐸 + "GÂU GÂU" or "MÈO")
  function buildAnimalQuestion() {
    const iconAnimal = pickRandom(ANIMAL_OPTIONS);
    const textAnimal = pickOther(ANIMAL_OPTIONS, iconAnimal.slot);
    const useSound = Math.random() < 0.58;
    const askIcon = Math.random() < 0.52;
    const inkColor = pickRandom(COLOR_OPTIONS);
    const correctOpt = askIcon ? iconAnimal : textAnimal;

    return {
      family: 'animal',
      ruleBadge: askIcon
        ? '🐾 HÌNH LÀ CON GÌ?'
        : useSound
        ? '🔊 AI KÊU TIẾNG NÀY?'
        : '📝 ĐỌC TÊN CON VẬT',
      ruleClass: askIcon ? 'rule-color' : 'rule-tint',
      isReverse: !askIcon && useSound,
      stimulusKind: 'icon_text',
      displayWord: useSound ? textAnimal.sound : textAnimal.label,
      displayInk: inkColor.hex,
      displayIcon: iconAnimal.icon,
      cardBg: '#ffffff',
      cardBorder: '#e2e8f0',
      options: ANIMAL_OPTIONS,
      correctSlot: correctOpt.slot,
      correctLabel: `${correctOpt.icon} ${correctOpt.label}`,
      signature: `animal:${askIcon}:${useSound}:${iconAnimal.id}:${textAnimal.id}`,
    };
  }

  // Family 6: Numerical Size Stroop (4 numbers drawn at wildly different font sizes!)
  function buildSizeQuestion() {
    // Pick 4 distinct numbers from 1..9
    const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
    const sortedAsc = nums.slice().sort((a, b) => a - b);
    const minVal = sortedAsc[0];
    const maxVal = sortedAsc[3];

    // Assign 4 clearly distinct visual sizes (in rem) — ensure maxVal is NOT biggest font and minVal is NOT smallest font!
    const sizes = [1.25, 1.85, 2.55, 3.45];
    let assignedSizes = shuffle(sizes);
    for (let tries = 0; tries < 10; tries++) {
      const maxIdx = nums.indexOf(maxVal);
      const minIdx = nums.indexOf(minVal);
      if (assignedSizes[maxIdx] !== sizes[3] && assignedSizes[minIdx] !== sizes[0]) break;
      assignedSizes = shuffle(sizes);
    }

    const sizeItems = nums.map((n, idx) => ({
      value: n,
      fontSizeRem: assignedSizes[idx],
      color: COLOR_OPTIONS[idx].hex,
    }));

    // Build 4 answer buttons corresponding to the 4 numbers
    const options = nums.map((n, idx) => ({
      id: String(n),
      slot: idx,
      label: String(n),
      icon: '',
      hex: SIZE_PALETTES[idx].hex,
      softBg: SIZE_PALETTES[idx].softBg,
      dark: SIZE_PALETTES[idx].dark,
    }));

    const modeRoll = Math.random();
    let ruleBadge, ruleClass, correctSlot, isReverse;

    if (modeRoll < 0.34) {
      ruleBadge = '🏆 GIÁ TRỊ LỚN NHẤT?';
      ruleClass = 'rule-color';
      correctSlot = nums.indexOf(maxVal);
      isReverse = false;
    } else if (modeRoll < 0.68) {
      ruleBadge = '🔍 SỐ IN CỠ TO NHẤT?';
      ruleClass = 'rule-reverse';
      correctSlot = assignedSizes.indexOf(sizes[3]);
      isReverse = true;
    } else if (modeRoll < 0.85) {
      ruleBadge = '📉 GIÁ TRỊ NHỎ NHẤT?';
      ruleClass = 'rule-word';
      correctSlot = nums.indexOf(minVal);
      isReverse = false;
    } else {
      ruleBadge = '🔬 SỐ IN CỠ NHỎ NHẤT?';
      ruleClass = 'rule-tint';
      correctSlot = assignedSizes.indexOf(sizes[0]);
      isReverse = true;
    }

    return {
      family: 'size',
      ruleBadge,
      ruleClass,
      isReverse,
      stimulusKind: 'size_row',
      sizeItems,
      displayWord: '',
      displayInk: '#0f172a',
      displayIcon: null,
      cardBg: isReverse ? '#faf5ff' : '#ffffff',
      cardBorder: isReverse ? '#a855f7' : '#e2e8f0',
      options,
      correctSlot,
      correctLabel: `Số ${nums[correctSlot]}`,
      signature: `size:${ruleBadge}:${nums.join('-')}`,
    };
  }

  // Generate a high-variety, fair, unambiguous Stroop question across all 6 families
  function generateQuestion(questionIndex, difficulty = 'normal', prevSignature = '') {
    // Smoothly introduce all 6 families within the first few questions so every match feels super varied!
    const pool = ['color', 'color'];
    if (questionIndex >= 1 || difficulty === 'chaos') pool.push('direction', 'direction');
    if (questionIndex >= 2 || difficulty === 'chaos') pool.push('shape', 'animal');
    if (questionIndex >= 3 || difficulty === 'chaos') pool.push('count');
    if (questionIndex >= 4 || difficulty === 'chaos') pool.push('size');

    for (let attempt = 0; attempt < 8; attempt++) {
      const fam = pickRandom(pool);
      let q;
      if (fam === 'color') q = buildColorQuestion(questionIndex, difficulty);
      else if (fam === 'direction') q = buildDirectionQuestion(questionIndex, difficulty);
      else if (fam === 'count') q = buildCountQuestion();
      else if (fam === 'shape') q = buildShapeQuestion();
      else if (fam === 'animal') q = buildAnimalQuestion();
      else q = buildSizeQuestion();

      if (q.signature !== prevSignature || attempt === 7) {
        return q;
      }
    }

    return buildColorQuestion(questionIndex, difficulty);
  }

  window.BrainTrapQuestions = {
    COLOR_OPTIONS,
    DIR_OPTIONS,
    COUNT_OPTIONS,
    SHAPE_OPTIONS,
    ANIMAL_OPTIONS,
    generateQuestion,
  };
})();
