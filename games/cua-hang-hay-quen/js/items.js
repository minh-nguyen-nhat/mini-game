// Adorable Custom SVG Vector Items & Impostors for Cửa Hàng Hay Quên (Spot the Swap)
// Each item renders inside a 100x100 viewBox with crisp outlines, clear top/bottom orientation
// (for hilarious 180° flips), and 3 distinct high-contrast color palettes (for sneaky recolors).
(function () {
  const INK = '#2b1e1a';

  // Helper for kawaii face
  const kawaiiFace = (cx, cy, spread = 8, eyeR = 2.4) => `
    <circle cx="${cx - spread}" cy="${cy}" r="${eyeR}" fill="${INK}"/>
    <circle cx="${cx + spread}" cy="${cy}" r="${eyeR}" fill="${INK}"/>
    <circle cx="${cx - spread - 0.8}" cy="${cy - 0.8}" r="${eyeR * 0.35}" fill="#ffffff"/>
    <circle cx="${cx + spread - 0.8}" cy="${cy - 0.8}" r="${eyeR * 0.35}" fill="#ffffff"/>
    <ellipse cx="${cx - spread - 3}" cy="${cy + 3.2}" rx="2.6" ry="1.5" fill="#fb7185" opacity="0.55"/>
    <ellipse cx="${cx + spread + 3}" cy="${cy + 3.2}" rx="2.6" ry="1.5" fill="#fb7185" opacity="0.55"/>
    <path d="M${cx - 3} ${cy + 2.6} Q${cx} ${cy + 5.8} ${cx + 3} ${cy + 2.6}" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
  `;

  const REGULAR_ITEMS = [
    // ==================== BOBA SHOP & CAFE ====================
    {
      id: 'boba-cup',
      name: 'Ly Trà Sữa',
      palettes: [
        { p: '#d99b66', s: '#f5d0a9', a: '#ef4444' }, // Caramel brown + red straw
        { p: '#65a30d', s: '#d9f99d', a: '#facc15' }, // Matcha green + yellow straw
        { p: '#f472b6', s: '#fbcfe8', a: '#2563eb' }, // Strawberry pink + blue straw
      ],
      render: ({ p, s, a }) => `
        <rect x="46" y="8" width="9" height="28" rx="4" transform="rotate(8 50 22)" fill="${a}" stroke="${INK}" stroke-width="3"/>
        <path d="M26 32 L74 32 L67 86 C66 90 62 92 58 92 L42 92 C38 92 34 90 33 86 Z" fill="${s}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M28 45 L72 45 L67 86 C66 90 62 92 58 92 L42 92 C38 92 34 90 33 86 Z" fill="${p}"/>
        <path d="M26 32 L74 32 L67 86 C66 90 62 92 58 92 L42 92 C38 92 34 90 33 86 Z" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M23 32 C23 22 77 22 77 32 Z" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
        <circle cx="40" cy="83" r="4.2" fill="#3b2314"/><circle cx="50" cy="85" r="4.2" fill="#3b2314"/>
        <circle cx="60" cy="83" r="4.2" fill="#3b2314"/><circle cx="45" cy="76" r="3.8" fill="#3b2314"/>
        <circle cx="55" cy="76" r="3.8" fill="#3b2314"/>
        ${kawaiiFace(50, 58, 9, 2.5)}
      `,
    },
    {
      id: 'donut',
      name: 'Bánh Donut',
      palettes: [
        { p: '#f472b6', s: '#fde68a', a: '#38bdf8' }, // Pink glaze
        { p: '#78350f', s: '#fde68a', a: '#facc15' }, // Chocolate glaze
        { p: '#38bdf8', s: '#fde68a', a: '#fb7185' }, // Blueberry sky glaze
      ],
      render: ({ p, s, a }) => `
        <circle cx="50" cy="54" r="34" fill="${s}" stroke="${INK}" stroke-width="3"/>
        <path d="M18 48 C18 28 32 20 50 20 C68 20 82 28 82 48 C78 55 72 52 67 56 C61 60 56 52 50 56 C44 60 39 52 33 56 C27 60 22 55 18 48 Z" fill="${p}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="50" cy="54" r="12" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
        <rect x="30" y="32" width="7" height="3.2" rx="1.6" transform="rotate(-25 33 33)" fill="${a}"/>
        <rect x="61" y="31" width="7" height="3.2" rx="1.6" transform="rotate(28 64 32)" fill="#fef08a"/>
        <rect x="47" y="25" width="7" height="3.2" rx="1.6" transform="rotate(10 50 26)" fill="#ffffff"/>
        <rect x="70" y="44" width="7" height="3.2" rx="1.6" transform="rotate(-35 73 45)" fill="${a}"/>
        <circle cx="38" cy="70" r="2.3" fill="${INK}"/><circle cx="62" cy="70" r="2.3" fill="${INK}"/>
        <path d="M46 74 Q50 78 54 74" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      `,
    },
    {
      id: 'lucky-cat',
      name: 'Mèo Thần Tài',
      palettes: [
        { p: '#fffbeb', s: '#ef4444', a: '#facc15' }, // Classic white + red collar
        { p: '#fb923c', s: '#2563eb', a: '#fde047' }, // Ginger cat + blue collar
        { p: '#c084fc', s: '#ec4899', a: '#fef08a' }, // Lavender cat + pink collar
      ],
      render: ({ p, s, a }) => `
        <polygon points="28,36 24,14 42,26" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="72,36 76,14 58,26" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="28,31 27,20 37,26" fill="#fda4af"/>
        <polygon points="72,31 73,20 63,26" fill="#fda4af"/>
        <path d="M24 84 C20 62 24 24 50 24 C76 24 80 62 76 84 C74 90 66 92 50 92 C34 92 26 90 24 84 Z" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M70 46 C80 34 86 24 80 18 C74 14 68 24 65 36" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <rect x="30" y="56" width="40" height="8" rx="4" fill="${s}" stroke="${INK}" stroke-width="2.5"/>
        <circle cx="50" cy="64" r="6" fill="${a}" stroke="${INK}" stroke-width="2.5"/>
        <ellipse cx="50" cy="80" rx="11" ry="8" fill="${a}" stroke="${INK}" stroke-width="2.4"/>
        ${kawaiiFace(50, 44, 10, 2.5)}
      `,
    },
    {
      id: 'teapot',
      name: 'Ấm Trà Sứ',
      palettes: [
        { p: '#38bdf8', s: '#e0f2fe', a: '#facc15' }, // Sky blue
        { p: '#fb7185', s: '#ffe4e6', a: '#fde047' }, // Rose pink
        { p: '#4ade80', s: '#dcfce7', a: '#f97316' }, // Mint green
      ],
      render: ({ p, s, a }) => `
        <path d="M72 48 C88 42 90 66 74 70" fill="none" stroke="${p}" stroke-width="8" stroke-linecap="round"/>
        <path d="M72 48 C88 42 90 66 74 70" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <path d="M26 58 C14 54 12 42 18 36 L26 42" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="50" cy="62" rx="28" ry="26" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <ellipse cx="50" cy="36" rx="18" ry="8" fill="${s}" stroke="${INK}" stroke-width="3"/>
        <circle cx="50" cy="24" r="6" fill="${a}" stroke="${INK}" stroke-width="3"/>
        <circle cx="50" cy="64" r="9" fill="${s}" opacity="0.65"/>
        ${kawaiiFace(50, 62, 10, 2.4)}
      `,
    },
    {
      id: 'croissant',
      name: 'Bánh Sừng Bò',
      palettes: [
        { p: '#f59e0b', s: '#fde68a', a: '#b45309' }, // Golden butter
        { p: '#ec4899', s: '#fbcfe8', a: '#be185d' }, // Strawberry icing
        { p: '#65a30d', s: '#d9f99d', a: '#3f6212' }, // Matcha dipped
      ],
      render: ({ p, s, a }) => `
        <path d="M14 70 C10 42 28 24 50 24 C72 24 90 42 86 70 C84 82 72 86 64 76 C58 68 42 68 36 76 C28 86 16 82 14 70 Z" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M35 28 C32 45 34 62 40 70" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round"/>
        <path d="M65 28 C68 45 66 62 60 70" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="50" cy="40" rx="11" ry="6" fill="${s}" opacity="0.65"/>
        ${kawaiiFace(50, 50, 8, 2.3)}
      `,
    },
    {
      id: 'service-bell',
      name: 'Chuông Quầy',
      palettes: [
        { p: '#facc15', s: '#fef9c3', a: '#78350f' }, // Brass gold
        { p: '#f43f5e', s: '#ffe4e6', a: '#1e293b' }, // Ruby red
        { p: '#38bdf8', s: '#e0f2fe', a: '#1e3a8a' }, // Chrome sky
      ],
      render: ({ p, s, a }) => `
        <rect x="44" y="22" width="12" height="10" rx="4" fill="${a}" stroke="${INK}" stroke-width="3"/>
        <rect x="38" y="18" width="24" height="7" rx="3.5" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M18 74 C18 42 30 30 50 30 C70 30 82 42 82 74 Z" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M28 58 C30 44 38 38 46 37" fill="none" stroke="${s}" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="12" y="74" width="76" height="14" rx="7" fill="${a}" stroke="${INK}" stroke-width="3"/>
        ${kawaiiFace(50, 58, 9, 2.3)}
      `,
    },
    {
      id: 'macaron-stack',
      name: 'Tháp Macaron',
      palettes: [
        { p: '#fb7185', s: '#fde047', a: '#38bdf8' }, // Pink / Lemon / Sky
        { p: '#a855f7', s: '#4ade80', a: '#fb923c' }, // Violet / Mint / Peach
        { p: '#0ea5e9', s: '#f472b6', a: '#facc15' }, // Blue / Berry / Gold
      ],
      render: ({ p, s, a }) => `
        <!-- Bottom macaron -->
        <rect x="18" y="66" width="64" height="22" rx="11" fill="${a}" stroke="${INK}" stroke-width="3"/>
        <rect x="16" y="74" width="68" height="6" rx="3" fill="#ffffff" stroke="${INK}" stroke-width="2.4"/>
        <!-- Middle macaron -->
        <rect x="22" y="42" width="56" height="22" rx="11" fill="${s}" stroke="${INK}" stroke-width="3"/>
        <rect x="20" y="50" width="60" height="6" rx="3" fill="#fffbeb" stroke="${INK}" stroke-width="2.4"/>
        <!-- Top macaron -->
        <rect x="26" y="18" width="48" height="22" rx="11" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <rect x="24" y="26" width="52" height="6" rx="3" fill="#ffffff" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="43" cy="24" r="2" fill="${INK}"/><circle cx="57" cy="24" r="2" fill="${INK}"/>
      `,
    },
    {
      id: 'paper-lantern',
      name: 'Đèn Lồng Giấy',
      palettes: [
        { p: '#ef4444', s: '#fef08a', a: '#f59e0b' }, // Crimson red
        { p: '#fb923c', s: '#ffedd5', a: '#dc2626' }, // Warm orange
        { p: '#ec4899', s: '#fce7f3', a: '#facc15' }, // Sakura pink
      ],
      render: ({ p, s, a }) => `
        <line x1="50" y1="6" x2="50" y2="18" stroke="${INK}" stroke-width="3"/>
        <rect x="36" y="16" width="28" height="8" rx="3" fill="${a}" stroke="${INK}" stroke-width="2.8"/>
        <ellipse cx="50" cy="48" rx="28" ry="26" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <ellipse cx="50" cy="48" rx="16" ry="25" fill="none" stroke="${s}" stroke-width="2.2" opacity="0.65"/>
        <rect x="38" y="72" width="24" height="7" rx="3" fill="${a}" stroke="${INK}" stroke-width="2.8"/>
        <path d="M46 79 L44 92 M50 79 L50 94 M54 79 L56 92" stroke="${a}" stroke-width="3" stroke-linecap="round"/>
        ${kawaiiFace(50, 48, 8, 2.3)}
      `,
    },
    {
      id: 'pudding-flan',
      name: 'Bánh Flan',
      palettes: [
        { p: '#fde047', s: '#92400e', a: '#ef4444' }, // Classic caramel
        { p: '#fbcfe8', s: '#be185d', a: '#22c55e' }, // Strawberry flan
        { p: '#bbf7d0', s: '#15803d', a: '#f59e0b' }, // Matcha flan
      ],
      render: ({ p, s, a }) => `
        <ellipse cx="50" cy="84" rx="40" ry="9" fill="#f8fafc" stroke="${INK}" stroke-width="3"/>
        <path d="M24 80 L32 34 C33 28 67 28 68 34 L76 80 Z" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M31 38 C32 28 68 28 69 38 C65 44 60 39 55 44 C50 48 45 40 40 44 C36 47 32 42 31 38 Z" fill="${s}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="50" cy="24" r="6.5" fill="${a}" stroke="${INK}" stroke-width="2.6"/>
        <path d="M51 18 Q56 12 60 14" fill="none" stroke="#15803d" stroke-width="2.5" stroke-linecap="round"/>
        ${kawaiiFace(50, 62, 9, 2.3)}
      `,
    },
    {
      id: 'tulip-vase',
      name: 'Bình Hoa Tulip',
      palettes: [
        { p: '#f43f5e', s: '#fef08a', a: '#38bdf8' }, // Red tulip + blue vase
        { p: '#facc15', s: '#ffedd5', a: '#ec4899' }, // Yellow tulip + pink vase
        { p: '#a855f7', s: '#f3e8ff', a: '#4ade80' }, // Purple tulip + green vase
      ],
      render: ({ p, s, a }) => `
        <path d="M50 32 L50 56" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
        <path d="M50 48 C38 42 34 36 38 34 C44 34 48 40 50 48 Z" fill="#22c55e" stroke="${INK}" stroke-width="2.4"/>
        <path d="M50 48 C62 42 66 36 62 34 C56 34 52 40 50 48 Z" fill="#22c55e" stroke="${INK}" stroke-width="2.4"/>
        <path d="M36 16 C36 32 42 36 50 36 C58 36 64 32 64 16 L57 24 L50 14 L43 24 Z" fill="${p}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M35 54 L65 54 L72 84 C73 89 68 92 50 92 C32 92 27 89 28 84 Z" fill="${a}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="33" y="50" width="34" height="8" rx="4" fill="${s}" stroke="${INK}" stroke-width="2.8"/>
        ${kawaiiFace(50, 74, 8, 2.2)}
      `,
    },

    // ==================== CREATIVE DESK ====================
    {
      id: 'coffee-mug',
      name: 'Cốc Cà Phê',
      palettes: [
        { p: '#ef4444', s: '#fecaca', a: '#ffffff' }, // Cherry red
        { p: '#0ea5e9', s: '#bae6fd', a: '#fef08a' }, // Ocean blue
        { p: '#22c55e', s: '#bbf7d0', a: '#ffffff' }, // Emerald green
      ],
      render: ({ p, s, a }) => `
        <path d="M38 24 Q35 16 40 10 M52 22 Q49 14 54 8 M64 24 Q61 16 66 11" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
        <path d="M72 44 C88 44 88 74 72 74" fill="none" stroke="${p}" stroke-width="9" stroke-linecap="round"/>
        <path d="M72 44 C88 44 88 74 72 74" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <rect x="22" y="34" width="52" height="54" rx="12" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <ellipse cx="48" cy="36" rx="24" ry="7" fill="#78350f" stroke="${INK}" stroke-width="3"/>
        <rect x="26" y="48" width="8" height="28" rx="4" fill="${s}" opacity="0.5"/>
        <circle cx="48" cy="64" r="10" fill="${a}" opacity="0.35"/>
        ${kawaiiFace(48, 62, 9, 2.5)}
      `,
    },
    {
      id: 'cactus-pot',
      name: 'Chậu Xương Rồng',
      palettes: [
        { p: '#22c55e', s: '#ea580c', a: '#f43f5e' }, // Green cactus + terracotta pot
        { p: '#14b8a6', s: '#3b82f6', a: '#facc15' }, // Teal cactus + blue pot
        { p: '#84cc16', s: '#ec4899', a: '#a855f7' }, // Lime cactus + pink pot
      ],
      render: ({ p, s, a }) => `
        <path d="M36 42 C24 42 22 30 28 28 C33 27 33 36 37 36" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <path d="M64 46 C76 46 78 34 72 32 C67 31 67 40 63 40" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <rect x="35" y="18" width="30" height="44" rx="15" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <circle cx="50" cy="14" r="7" fill="${a}" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="50" cy="14" r="2.6" fill="#fef08a"/>
        <path d="M28 58 L72 58 L65 90 L35 90 Z" fill="${s}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="24" y="54" width="52" height="10" rx="4" fill="${s}" stroke="${INK}" stroke-width="3"/>
        ${kawaiiFace(50, 38, 7, 2.2)}
      `,
    },
    {
      id: 'alarm-clock',
      name: 'Đồng Hồ Báo Thức',
      palettes: [
        { p: '#ef4444', s: '#fef9c3', a: '#facc15' }, // Classic red
        { p: '#8b5cf6', s: '#f5f3ff', a: '#38bdf8' }, // Purple
        { p: '#10b981', s: '#ecfdf5', a: '#fb923c' }, // Mint
      ],
      render: ({ p, s, a }) => `
        <line x1="30" y1="80" x2="24" y2="90" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <line x1="70" y1="80" x2="76" y2="90" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="26" cy="24" r="12" fill="${a}" stroke="${INK}" stroke-width="3"/>
        <circle cx="74" cy="24" r="12" fill="${a}" stroke="${INK}" stroke-width="3"/>
        <circle cx="50" cy="54" r="32" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <circle cx="50" cy="54" r="23" fill="${s}" stroke="${INK}" stroke-width="2.8"/>
        <line x1="50" y1="54" x2="50" y2="38" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="50" y1="54" x2="62" y2="54" stroke="${p}" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="50" cy="54" r="3.5" fill="${INK}"/>
      `,
    },
    {
      id: 'desk-lamp',
      name: 'Đèn Bàn Học',
      palettes: [
        { p: '#facc15', s: '#fef08a', a: '#ea580c' }, // Sunny yellow
        { p: '#38bdf8', s: '#e0f2fe', a: '#1d4ed8' }, // Sky blue
        { p: '#f472b6', s: '#fce7f3', a: '#be185d' }, // Pastel pink
      ],
      render: ({ p, s, a }) => `
        <path d="M52 80 L30 52 L50 28" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M52 80 L30 52 L50 28" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="30" cy="52" r="5" fill="${s}" stroke="${INK}" stroke-width="2.5"/>
        <path d="M40 26 L68 18 L82 44 L48 50 Z" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="66" cy="48" rx="12" ry="6" fill="${s}" stroke="${INK}" stroke-width="2.4"/>
        <path d="M26 88 C26 78 74 78 74 88 Z" fill="${p}" stroke="${INK}" stroke-width="3"/>
      `,
    },
    {
      id: 'headphones',
      name: 'Tai Nghe',
      palettes: [
        { p: '#ec4899', s: '#fbcfe8', a: '#1e293b' }, // Hot pink
        { p: '#06b6d4', s: '#cffafe', a: '#1e293b' }, // Cyan
        { p: '#f97316', s: '#ffedd5', a: '#1e293b' }, // Vivid orange
      ],
      render: ({ p, s, a }) => `
        <path d="M20 58 C20 20 80 20 80 58" fill="none" stroke="${p}" stroke-width="10" stroke-linecap="round"/>
        <path d="M20 58 C20 20 80 20 80 58" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <rect x="12" y="48" width="16" height="34" rx="8" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <rect x="24" y="52" width="8" height="26" rx="4" fill="${a}" stroke="${INK}" stroke-width="2.5"/>
        <rect x="72" y="48" width="16" height="34" rx="8" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <rect x="68" y="52" width="8" height="26" rx="4" fill="${a}" stroke="${INK}" stroke-width="2.5"/>
        <circle cx="20" cy="65" r="3.5" fill="${s}"/>
        <circle cx="80" cy="65" r="3.5" fill="${s}"/>
      `,
    },
    {
      id: 'retro-camera',
      name: 'Máy Ảnh Retro',
      palettes: [
        { p: '#38bdf8', s: '#e0f2fe', a: '#facc15' }, // Sky teal
        { p: '#fb7185', s: '#ffe4e6', a: '#fde047' }, // Coral pink
        { p: '#a3e635', s: '#ecfccb', a: '#f97316' }, // Lime pop
      ],
      render: ({ p, s, a }) => `
        <rect x="24" y="24" width="16" height="10" rx="3" fill="${a}" stroke="${INK}" stroke-width="3"/>
        <rect x="64" y="26" width="12" height="8" rx="3" fill="#e2e8f0" stroke="${INK}" stroke-width="2.8"/>
        <rect x="14" y="32" width="72" height="52" rx="12" fill="${s}" stroke="${INK}" stroke-width="3"/>
        <rect x="14" y="48" width="72" height="24" fill="${p}" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="50" cy="58" r="17" fill="#334155" stroke="${INK}" stroke-width="3"/>
        <circle cx="50" cy="58" r="11" fill="#0ea5e9" stroke="#ffffff" stroke-width="2.4"/>
        <circle cx="46" cy="54" r="3.5" fill="#ffffff" opacity="0.85"/>
        <circle cx="74" cy="40" r="3.8" fill="#ef4444" stroke="${INK}" stroke-width="2"/>
      `,
    },
    {
      id: 'pencil-jar',
      name: 'Hũ Bút Màu',
      palettes: [
        { p: '#f59e0b', s: '#fef3c7', a: '#ef4444' }, // Amber jar + red pencil
        { p: '#8b5cf6', s: '#ede9fe', a: '#22c55e' }, // Violet jar + green pencil
        { p: '#06b6d4', s: '#cffafe', a: '#ec4899' }, // Cyan jar + pink pencil
      ],
      render: ({ p, s, a }) => `
        <!-- Left pencil -->
        <g transform="rotate(-14 34 34)">
          <rect x="28" y="16" width="11" height="44" fill="${a}" stroke="${INK}" stroke-width="2.6"/>
          <polygon points="28,16 33.5,6 39,16" fill="#fde68a" stroke="${INK}" stroke-width="2.4"/>
        </g>
        <!-- Middle pencil -->
        <rect x="45" y="14" width="11" height="46" fill="#38bdf8" stroke="${INK}" stroke-width="2.6"/>
        <polygon points="45,14 50.5,4 56,14" fill="#fde68a" stroke="${INK}" stroke-width="2.4"/>
        <!-- Right pencil -->
        <g transform="rotate(14 66 34)">
          <rect x="61" y="18" width="11" height="42" fill="#facc15" stroke="${INK}" stroke-width="2.6"/>
          <polygon points="61,18 66.5,8 72,18" fill="#fde68a" stroke="${INK}" stroke-width="2.4"/>
        </g>
        <rect x="24" y="46" width="52" height="44" rx="10" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <rect x="22" y="44" width="56" height="9" rx="4.5" fill="${s}" stroke="${INK}" stroke-width="2.8"/>
        ${kawaiiFace(50, 70, 9, 2.3)}
      `,
    },
    {
      id: 'mini-globe',
      name: 'Quả Địa Cầu',
      palettes: [
        { p: '#38bdf8', s: '#4ade80', a: '#d97706' }, // Classic Earth
        { p: '#fb7185', s: '#fde047', a: '#7c3aed' }, // Candy globe
        { p: '#1e3a8a', s: '#facc15', a: '#f97316' }, // Golden vintage
      ],
      render: ({ p, s, a }) => `
        <path d="M56 14 C78 20 84 54 64 72 C52 80 34 78 28 70" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="48" cy="44" r="26" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M34 32 C42 26 52 30 50 40 C48 48 36 46 34 32 Z" fill="${s}" stroke="${INK}" stroke-width="2"/>
        <path d="M54 46 C62 42 68 50 62 60 C56 64 50 56 54 46 Z" fill="${s}" stroke="${INK}" stroke-width="2"/>
        <line x1="50" y1="74" x2="50" y2="84" stroke="${INK}" stroke-width="4"/>
        <path d="M28 90 C28 82 72 82 72 90 Z" fill="${a}" stroke="${INK}" stroke-width="3"/>
      `,
    },
    {
      id: 'star-trophy',
      name: 'Cúp Ngôi Sao',
      palettes: [
        { p: '#facc15', s: '#fef08a', a: '#78350f' }, // Gold
        { p: '#38bdf8', s: '#e0f2fe', a: '#1e3a8a' }, // Crystal blue
        { p: '#f472b6', s: '#fce7f3', a: '#831843' }, // Rose diamond
      ],
      render: ({ p, s, a }) => `
        <path d="M28 28 C14 28 14 52 30 52" fill="none" stroke="${p}" stroke-width="6" stroke-linecap="round"/>
        <path d="M72 28 C86 28 86 52 70 52" fill="none" stroke="${p}" stroke-width="6" stroke-linecap="round"/>
        <path d="M28 20 L72 20 L66 56 C64 66 58 70 50 70 C42 70 36 66 34 56 Z" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="50,30 53.5,39 63,39.5 55.5,45.5 58,55 50,49.5 42,55 44.5,45.5 37,39.5 46.5,39" fill="${s}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="44" y="70" width="12" height="10" fill="${p}" stroke="${INK}" stroke-width="2.8"/>
        <rect x="28" y="80" width="44" height="11" rx="4" fill="${a}" stroke="${INK}" stroke-width="3"/>
      `,
    },
    {
      id: 'teddy-bear',
      name: 'Gấu Bông',
      palettes: [
        { p: '#b45309', s: '#fde68a', a: '#ef4444' }, // Classic brown + red bow
        { p: '#f472b6', s: '#fce7f3', a: '#38bdf8' }, // Pink bear + blue bow
        { p: '#60a5fa', s: '#dbeafe', a: '#facc15' }, // Sky bear + gold bow
      ],
      render: ({ p, s, a }) => `
        <circle cx="30" cy="24" r="10" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <circle cx="70" cy="24" r="10" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <circle cx="30" cy="24" r="5" fill="${s}"/>
        <circle cx="70" cy="24" r="5" fill="${s}"/>
        <ellipse cx="50" cy="70" rx="24" ry="22" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <ellipse cx="50" cy="72" rx="13" ry="13" fill="${s}"/>
        <circle cx="50" cy="38" r="22" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <ellipse cx="50" cy="44" rx="10" ry="7.5" fill="${s}"/>
        <ellipse cx="50" cy="41" rx="4" ry="2.8" fill="${INK}"/>
        <circle cx="40" cy="34" r="2.6" fill="${INK}"/><circle cx="60" cy="34" r="2.6" fill="${INK}"/>
        <polygon points="50,58 38,52 38,64" fill="${a}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="50,58 62,52 62,64" fill="${a}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="50" cy="58" r="3.5" fill="${a}" stroke="${INK}" stroke-width="2.2"/>
      `,
    },
    {
      id: 'notebook',
      name: 'Sổ Tay Bìa Màu',
      palettes: [
        { p: '#fb923c', s: '#fed7aa', a: '#2563eb' }, // Orange cover
        { p: '#a855f7', s: '#e9d5ff', a: '#facc15' }, // Purple cover
        { p: '#14b8a6', s: '#ccfbf1', a: '#f43f5e' }, // Teal cover
      ],
      render: ({ p, s, a }) => `
        <rect x="24" y="16" width="54" height="72" rx="8" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <rect x="24" y="16" width="12" height="72" rx="4" fill="${a}" stroke="${INK}" stroke-width="3"/>
        <rect x="44" y="28" width="24" height="16" rx="4" fill="${s}" stroke="${INK}" stroke-width="2.4"/>
        <rect x="58" y="84" width="8" height="12" fill="${a}" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="22" cy="30" r="3.5" fill="#e2e8f0" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="22" cy="52" r="3.5" fill="#e2e8f0" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="22" cy="74" r="3.5" fill="#e2e8f0" stroke="${INK}" stroke-width="2.2"/>
        ${kawaiiFace(56, 62, 7, 2.2)}
      `,
    },

    // ==================== SUNNY GARDEN ====================
    {
      id: 'watering-can',
      name: 'Bình Tưới Cây',
      palettes: [
        { p: '#38bdf8', s: '#bae6fd', a: '#facc15' }, // Sky blue
        { p: '#fb7185', s: '#ffe4e6', a: '#4ade80' }, // Rose pink
        { p: '#facc15', s: '#fef9c3', a: '#22c55e' }, // Sun yellow
      ],
      render: ({ p, s, a }) => `
        <path d="M62 42 C82 36 86 72 64 74" fill="none" stroke="${p}" stroke-width="8" stroke-linecap="round"/>
        <path d="M62 42 C82 36 86 72 64 74" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <path d="M32 66 L12 40 L20 34 L38 52" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="14" cy="36" rx="8" ry="12" transform="rotate(-38 14 36)" fill="${a}" stroke="${INK}" stroke-width="2.8"/>
        <path d="M32 42 L68 42 L72 86 L28 86 Z" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M32 42 C32 22 68 22 68 42" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round"/>
        <rect x="34" y="40" width="32" height="7" rx="3.5" fill="${s}" stroke="${INK}" stroke-width="2.4"/>
        ${kawaiiFace(50, 64, 8, 2.3)}
      `,
    },
    {
      id: 'sunflower-pot',
      name: 'Hoa Hướng Dương',
      palettes: [
        { p: '#facc15', s: '#92400e', a: '#f97316' }, // Classic sunflower
        { p: '#f472b6', s: '#831843', a: '#38bdf8' }, // Pink daisy
        { p: '#a855f7', s: '#4c1d95', a: '#4ade80' }, // Violet bloom
      ],
      render: ({ p, s, a }) => `
        <line x1="50" y1="44" x2="50" y2="64" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>
        <g fill="${p}" stroke="${INK}" stroke-width="2.4">
          <ellipse cx="50" cy="14" rx="6" ry="10"/><ellipse cx="50" cy="46" rx="6" ry="10"/>
          <ellipse cx="34" cy="30" rx="10" ry="6"/><ellipse cx="66" cy="30" rx="10" ry="6"/>
          <ellipse cx="38" cy="19" rx="6" ry="9" transform="rotate(-45 38 19)"/>
          <ellipse cx="62" cy="19" rx="6" ry="9" transform="rotate(45 62 19)"/>
          <ellipse cx="38" cy="41" rx="6" ry="9" transform="rotate(45 38 41)"/>
          <ellipse cx="62" cy="41" rx="6" ry="9" transform="rotate(-45 62 41)"/>
        </g>
        <circle cx="50" cy="30" r="12" fill="${s}" stroke="${INK}" stroke-width="2.8"/>
        <path d="M32 64 L68 64 L62 90 L38 90 Z" fill="${a}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="28" y="60" width="44" height="8" rx="4" fill="${a}" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="46" cy="29" r="2" fill="#ffffff"/><circle cx="54" cy="29" r="2" fill="#ffffff"/>
        <path d="M47 33 Q50 36 53 33" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
      `,
    },
    {
      id: 'mushroom',
      name: 'Nấm Chấm Bi',
      palettes: [
        { p: '#ef4444', s: '#ffffff', a: '#fef3c7' }, // Red Toadstool
        { p: '#8b5cf6', s: '#fef08a', a: '#f5f3ff' }, // Magic Purple
        { p: '#0ea5e9', s: '#ffffff', a: '#e0f2fe' }, // Blue Glow
      ],
      render: ({ p, s, a }) => `
        <path d="M36 56 L64 56 L68 86 C68 90 60 92 50 92 C40 92 32 90 32 86 Z" fill="${a}" stroke="${INK}" stroke-width="3"/>
        <path d="M14 58 C14 26 30 16 50 16 C70 16 86 26 86 58 Z" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="34" cy="36" r="7" fill="${s}"/>
        <circle cx="64" cy="34" r="6" fill="${s}"/>
        <circle cx="50" cy="24" r="5" fill="${s}"/>
        <circle cx="24" cy="49" r="4.5" fill="${s}"/>
        <circle cx="74" cy="48" r="5" fill="${s}"/>
        ${kawaiiFace(50, 74, 7, 2.2)}
      `,
    },
    {
      id: 'birdhouse',
      name: 'Tổ Chim Gỗ',
      palettes: [
        { p: '#f59e0b', s: '#ef4444', a: '#fef3c7' }, // Oak + Red roof
        { p: '#38bdf8', s: '#facc15', a: '#e0f2fe' }, // Blue + Yellow roof
        { p: '#f472b6', s: '#7c3aed', a: '#fce7f3' }, // Pink + Purple roof
      ],
      render: ({ p, s, a }) => `
        <rect x="26" y="42" width="48" height="44" rx="5" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <polygon points="14,48 50,14 86,48" fill="${s}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="50" cy="58" r="11" fill="#3b2314" stroke="${INK}" stroke-width="3"/>
        <rect x="44" y="74" width="12" height="5" rx="2.5" fill="${a}" stroke="${INK}" stroke-width="2.4"/>
        <rect x="20" y="84" width="60" height="7" rx="3.5" fill="${s}" stroke="${INK}" stroke-width="2.8"/>
      `,
    },
    {
      id: 'snail',
      name: 'Ốc Sên Nhỏ',
      palettes: [
        { p: '#f97316', s: '#fde68a', a: '#9a3412' }, // Orange shell
        { p: '#ec4899', s: '#bbf7d0', a: '#9d174d' }, // Pink shell + mint body
        { p: '#6366f1', s: '#fef08a', a: '#312e81' }, // Indigo shell
      ],
      render: ({ p, s, a }) => `
        <line x1="72" y1="54" x2="78" y2="38" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <line x1="80" y1="56" x2="88" y2="42" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="78" cy="36" r="4" fill="${s}" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="88" cy="40" r="4" fill="${s}" stroke="${INK}" stroke-width="2.4"/>
        <path d="M16 84 C14 74 26 70 46 70 L66 70 C68 56 76 50 84 56 C90 62 88 86 72 86 L24 86 C18 86 16 86 16 84 Z" fill="${s}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="44" cy="54" r="24" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M44 40 C52 40 56 48 52 56 C48 62 38 62 36 54 C34 48 40 44 45 48" fill="none" stroke="${a}" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="77" cy="64" r="2.2" fill="${INK}"/>
      `,
    },
    {
      id: 'sun-hat',
      name: 'Mũ Cói Mùa Hè',
      palettes: [
        { p: '#fde047', s: '#ef4444', a: '#fef9c3' }, // Straw + red ribbon
        { p: '#fde047', s: '#2563eb', a: '#bae6fd' }, // Straw + blue ribbon
        { p: '#f472b6', s: '#16a34a', a: '#fbcfe8' }, // Pink hat + green ribbon
      ],
      render: ({ p, s, a }) => `
        <ellipse cx="50" cy="70" rx="40" ry="15" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M26 64 C26 32 34 22 50 22 C66 22 74 32 74 64 Z" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M25 58 C38 64 62 64 75 58 L74 66 C62 72 38 72 26 66 Z" fill="${s}" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="68" cy="58" r="7" fill="${a}" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="68" cy="58" r="2.6" fill="${s}"/>
      `,
    },
    {
      id: 'pumpkin',
      name: 'Bí Ngô Tròn',
      palettes: [
        { p: '#f97316', s: '#fb923c', a: '#16a34a' }, // Autumn orange
        { p: '#facc15', s: '#fde047', a: '#15803d' }, // Golden squash
        { p: '#a855f7', s: '#c084fc', a: '#facc15' }, // Magic violet
      ],
      render: ({ p, s, a }) => `
        <path d="M46 28 C46 16 54 12 58 18" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round"/>
        <path d="M46 28 C46 16 54 12 58 18" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
        <ellipse cx="32" cy="58" rx="18" ry="28" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <ellipse cx="68" cy="58" rx="18" ry="28" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <ellipse cx="50" cy="58" rx="18" ry="30" fill="${s}" stroke="${INK}" stroke-width="3"/>
        ${kawaiiFace(50, 58, 8, 2.4)}
      `,
    },
    {
      id: 'carrot',
      name: 'Củ Cà Rốt',
      palettes: [
        { p: '#f97316', s: '#22c55e', a: '#fed7aa' }, // Orange carrot
        { p: '#a855f7', s: '#4ade80', a: '#e9d5ff' }, // Purple carrot
        { p: '#facc15', s: '#16a34a', a: '#fef9c3' }, // Golden carrot
      ],
      render: ({ p, s, a }) => `
        <path d="M50 30 C40 16 34 10 42 10 C48 10 48 22 50 30 Z" fill="${s}" stroke="${INK}" stroke-width="2.5"/>
        <path d="M50 30 C60 16 66 10 58 10 C52 10 52 22 50 30 Z" fill="${s}" stroke="${INK}" stroke-width="2.5"/>
        <path d="M50 28 L50 8" stroke="${s}" stroke-width="6" stroke-linecap="round"/>
        <path d="M30 34 C30 26 70 26 70 34 L56 86 C54 92 46 92 44 86 Z" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <line x1="38" y1="46" x2="48" y2="46" stroke="${a}" stroke-width="3" stroke-linecap="round"/>
        <line x1="54" y1="62" x2="62" y2="62" stroke="${a}" stroke-width="3" stroke-linecap="round"/>
        ${kawaiiFace(50, 52, 7, 2.2)}
      `,
    },
    {
      id: 'bee-plush',
      name: 'Ong Mật Bông',
      palettes: [
        { p: '#facc15', s: '#292524', a: '#bae6fd' }, // Honey yellow
        { p: '#fb7185', s: '#881337', a: '#fce7f3' }, // Berry pink bee
        { p: '#38bdf8', s: '#1e3a8a', a: '#fef08a' }, // Sky blue bee
      ],
      render: ({ p, s, a }) => `
        <ellipse cx="42" cy="28" rx="12" ry="15" transform="rotate(-18 42 28)" fill="${a}" stroke="${INK}" stroke-width="2.8"/>
        <ellipse cx="58" cy="28" rx="12" ry="15" transform="rotate(18 58 28)" fill="${a}" stroke="${INK}" stroke-width="2.8"/>
        <ellipse cx="50" cy="60" rx="30" ry="24" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M40 37 L40 83 M54 36 L54 84" stroke="${s}" stroke-width="8"/>
        <ellipse cx="50" cy="60" rx="30" ry="24" fill="none" stroke="${INK}" stroke-width="3"/>
        <circle cx="28" cy="56" r="2.6" fill="${INK}"/>
        <ellipse cx="26" cy="62" rx="3" ry="1.8" fill="#fb7185" opacity="0.65"/>
        <path d="M22 62 Q25 66 29 63" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      `,
    },
    {
      id: 'strawberry-basket',
      name: 'Giỏ Dâu Tây',
      palettes: [
        { p: '#ef4444', s: '#d97706', a: '#22c55e' }, // Red strawberries
        { p: '#facc15', s: '#92400e', a: '#4ade80' }, // Golden berries
        { p: '#a855f7', s: '#ea580c', a: '#22c55e' }, // Purple berries
      ],
      render: ({ p, s, a }) => `
        <path d="M26 52 C26 16 74 16 74 52" fill="none" stroke="${s}" stroke-width="6" stroke-linecap="round"/>
        <path d="M26 52 C26 16 74 16 74 52" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="36" cy="48" r="11" fill="${p}" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="50" cy="44" r="12" fill="${p}" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="64" cy="48" r="11" fill="${p}" stroke="${INK}" stroke-width="2.6"/>
        <polygon points="44,34 50,40 56,34" fill="${a}" stroke="${INK}" stroke-width="2"/>
        <path d="M20 54 L80 54 L72 88 L28 88 Z" fill="${s}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <line x1="25" y1="68" x2="75" y2="68" stroke="#fef3c7" stroke-width="3"/>
        <line x1="40" y1="54" x2="42" y2="88" stroke="#92400e" stroke-width="2.5"/>
        <line x1="60" y1="54" x2="58" y2="88" stroke="#92400e" stroke-width="2.5"/>
      `,
    },

    // ==================== FRENCH BAKERY ====================
    {
      id: 'cupcake',
      name: 'Bánh Cupcake',
      palettes: [
        { p: '#f472b6', s: '#38bdf8', a: '#ef4444' }, // Pink frosting + sky wrapper
        { p: '#4ade80', s: '#fb923c', a: '#facc15' }, // Mint frosting + orange wrapper
        { p: '#fde047', s: '#a855f7', a: '#ec4899' }, // Lemon frosting + purple wrapper
      ],
      render: ({ p, s, a }) => `
        <path d="M24 54 L76 54 L68 88 L32 88 Z" fill="${s}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <line x1="40" y1="54" x2="43" y2="88" stroke="${INK}" stroke-width="2" opacity="0.35"/>
        <line x1="60" y1="54" x2="57" y2="88" stroke="${INK}" stroke-width="2" opacity="0.35"/>
        <path d="M20 56 C16 42 28 36 32 36 C32 24 44 20 50 20 C56 20 68 24 68 36 C72 36 84 42 80 56 Z" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="50" cy="18" r="7" fill="${a}" stroke="${INK}" stroke-width="2.6"/>
        ${kawaiiFace(50, 72, 8, 2.2)}
      `,
    },
    {
      id: 'birthday-cake',
      name: 'Bánh Kem Sinh Nhật',
      palettes: [
        { p: '#fbcfe8', s: '#f43f5e', a: '#facc15' }, // Strawberry cake
        { p: '#bae6fd', s: '#2563eb', a: '#fb923c' }, // Sky vanilla cake
        { p: '#fef08a', s: '#16a34a', a: '#ec4899' }, // Lemon pistachio
      ],
      render: ({ p, s, a }) => `
        <rect x="46" y="18" width="8" height="22" rx="2" fill="${a}" stroke="${INK}" stroke-width="2.5"/>
        <path d="M50 6 C55 12 54 18 50 18 C46 18 45 12 50 6 Z" fill="#f97316" stroke="${INK}" stroke-width="2"/>
        <rect x="20" y="38" width="60" height="48" rx="10" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M20 48 C26 56 34 56 40 48 C46 56 54 56 60 48 C66 56 74 56 80 48 L80 40 C80 38 78 38 74 38 L26 38 C22 38 20 38 20 40 Z" fill="${s}" stroke="${INK}" stroke-width="2.5"/>
        <rect x="14" y="84" width="72" height="7" rx="3.5" fill="#ffffff" stroke="${INK}" stroke-width="2.8"/>
        ${kawaiiFace(50, 68, 9, 2.3)}
      `,
    },
    {
      id: 'milk-bottle',
      name: 'Bình Sữa Tươi',
      palettes: [
        { p: '#38bdf8', s: '#ffffff', a: '#ef4444' }, // Blue label + red cap
        { p: '#f472b6', s: '#ffffff', a: '#facc15' }, // Pink label + gold cap
        { p: '#22c55e', s: '#ffffff', a: '#7c3aed' }, // Green label + purple cap
      ],
      render: ({ p, s, a }) => `
        <rect x="38" y="12" width="24" height="10" rx="4" fill="${a}" stroke="${INK}" stroke-width="3"/>
        <path d="M40 22 L60 22 L64 38 L70 46 L70 84 C70 88 66 90 62 90 L38 90 C34 90 30 88 30 84 L30 46 L36 38 Z" fill="${s}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="30" y="54" width="40" height="22" fill="${p}" stroke="${INK}" stroke-width="2.6"/>
        ${kawaiiFace(50, 65, 8, 2.2)}
      `,
    },
    {
      id: 'jam-jar',
      name: 'Lọ Mứt Ngọt',
      palettes: [
        { p: '#ef4444', s: '#fecaca', a: '#facc15' }, // Strawberry jam
        { p: '#f97316', s: '#fed7aa', a: '#22c55e' }, // Marmalade orange
        { p: '#8b5cf6', s: '#ddd6fe', a: '#f472b6' }, // Blueberry jam
      ],
      render: ({ p, s, a }) => `
        <rect x="26" y="34" width="48" height="54" rx="12" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M22 32 C22 20 78 20 78 32 L76 42 C68 38 62 44 54 40 C46 44 38 38 30 42 L24 42 Z" fill="${s}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="32" y="33" width="36" height="5" rx="2.5" fill="${a}" stroke="${INK}" stroke-width="2"/>
        <rect x="34" y="54" width="32" height="22" rx="6" fill="#fffbeb" stroke="${INK}" stroke-width="2.4"/>
        ${kawaiiFace(50, 65, 7, 2.1)}
      `,
    },
    {
      id: 'chef-hat',
      name: 'Mũ Đầu Bếp',
      palettes: [
        { p: '#ffffff', s: '#ef4444', a: '#facc15' }, // Classic white + red band
        { p: '#fef08a', s: '#2563eb', a: '#fb923c' }, // Butter yellow + blue band
        { p: '#fbcfe8', s: '#7c3aed', a: '#38bdf8' }, // Pink chef + violet band
      ],
      render: ({ p, s, a }) => `
        <path d="M28 56 C14 54 14 32 28 30 C30 14 48 12 50 16 C52 12 70 14 72 30 C86 32 86 54 72 56 Z" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="26" y="56" width="48" height="28" rx="5" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <rect x="26" y="72" width="48" height="12" rx="4" fill="${s}" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="50" cy="78" r="3.5" fill="${a}"/>
        ${kawaiiFace(50, 42, 9, 2.3)}
      `,
    },
    {
      id: 'ice-cream',
      name: 'Kem Ốc Quế',
      palettes: [
        { p: '#f472b6', s: '#fde047', a: '#d97706' }, // Pink + Vanilla
        { p: '#38bdf8', s: '#4ade80', a: '#d97706' }, // Blue + Mint
        { p: '#a855f7', s: '#fb923c', a: '#d97706' }, // Grape + Mango
      ],
      render: ({ p, s, a }) => `
        <polygon points="30,48 70,48 50,92" fill="${a}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <line x1="38" y1="58" x2="58" y2="72" stroke="#fef3c7" stroke-width="2.4"/>
        <line x1="62" y1="58" x2="42" y2="72" stroke="#fef3c7" stroke-width="2.4"/>
        <circle cx="38" cy="40" r="14" fill="${s}" stroke="${INK}" stroke-width="3"/>
        <circle cx="62" cy="40" r="14" fill="${s}" stroke="${INK}" stroke-width="3"/>
        <circle cx="50" cy="26" r="16" fill="${p}" stroke="${INK}" stroke-width="3"/>
        ${kawaiiFace(50, 26, 6, 2.1)}
      `,
    },
    {
      id: 'lollipop',
      name: 'Kẹo Mút Xoáy',
      palettes: [
        { p: '#ef4444', s: '#ffffff', a: '#38bdf8' }, // Red & white swirl
        { p: '#8b5cf6', s: '#fef08a', a: '#ec4899' }, // Purple & yellow swirl
        { p: '#10b981', s: '#ffffff', a: '#f97316' }, // Mint & white swirl
      ],
      render: ({ p, s, a }) => `
        <line x1="50" y1="58" x2="50" y2="92" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/>
        <line x1="50" y1="58" x2="50" y2="92" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="50" cy="36" r="24" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M50 18 C62 18 66 30 62 40 C58 48 44 50 38 42 C32 34 38 24 48 26 C55 27 56 35 50 37" fill="none" stroke="${s}" stroke-width="4.5" stroke-linecap="round"/>
        <polygon points="50,62 39,57 39,68" fill="${a}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="50,62 61,57 61,68" fill="${a}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      `,
    },
    {
      id: 'cheese-wedge',
      name: 'Phô Mai Vàng',
      palettes: [
        { p: '#facc15', s: '#f59e0b', a: '#d97706' }, // Cheddar gold
        { p: '#fb7185', s: '#e11d48', a: '#9f1239' }, // Berry cheese
        { p: '#4ade80', s: '#16a34a', a: '#15803d' }, // Wasabi cheese
      ],
      render: ({ p, s, a }) => `
        <polygon points="16,44 68,24 86,44" fill="${s}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="16,44 86,44 86,82 16,82" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="32" cy="58" r="6" fill="${a}"/>
        <circle cx="68" cy="68" r="7" fill="${a}"/>
        <circle cx="54" cy="52" r="4.5" fill="${a}"/>
        ${kawaiiFace(50, 68, 8, 2.2)}
      `,
    },

    // ==================== MAGIC BOOKSHOP ====================
    {
      id: 'book-stack',
      name: 'Chồng Sách Cổ',
      palettes: [
        { p: '#ef4444', s: '#2563eb', a: '#16a34a' }, // Red / Blue / Green
        { p: '#9333ea', s: '#f59e0b', a: '#ec4899' }, // Purple / Amber / Pink
        { p: '#0ea5e9', s: '#facc15', a: '#f97316' }, // Sky / Gold / Orange
      ],
      render: ({ p, s, a }) => `
        <rect x="16" y="66" width="68" height="22" rx="5" fill="${a}" stroke="${INK}" stroke-width="3"/>
        <rect x="22" y="72" width="54" height="10" rx="2" fill="#fffbeb" stroke="${INK}" stroke-width="2"/>
        <rect x="20" y="44" width="60" height="22" rx="5" fill="${s}" stroke="${INK}" stroke-width="3"/>
        <rect x="26" y="50" width="46" height="10" rx="2" fill="#fffbeb" stroke="${INK}" stroke-width="2"/>
        <rect x="24" y="22" width="52" height="22" rx="5" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <rect x="30" y="28" width="38" height="10" rx="2" fill="#fef08a" stroke="${INK}" stroke-width="2"/>
      `,
    },
    {
      id: 'potion-bottle',
      name: 'Lọ Thuốc Phép',
      palettes: [
        { p: '#a855f7', s: '#e9d5ff', a: '#facc15' }, // Purple elixir
        { p: '#10b981', s: '#a7f3d0', a: '#f43f5e' }, // Emerald potion
        { p: '#38bdf8', s: '#bae6fd', a: '#fb923c' }, // Mana blue
      ],
      render: ({ p, s, a }) => `
        <rect x="42" y="10" width="16" height="12" rx="3" fill="#b45309" stroke="${INK}" stroke-width="2.8"/>
        <rect x="38" y="20" width="24" height="14" rx="4" fill="#f8fafc" stroke="${INK}" stroke-width="3"/>
        <circle cx="50" cy="62" r="28" fill="#f8fafc" stroke="${INK}" stroke-width="3"/>
        <path d="M24 58 C34 52 66 64 76 58 C78 76 66 88 50 88 C34 88 22 76 24 58 Z" fill="${p}"/>
        <circle cx="50" cy="62" r="28" fill="none" stroke="${INK}" stroke-width="3"/>
        <circle cx="40" cy="70" r="4" fill="${s}"/><circle cx="58" cy="74" r="3" fill="${s}"/>
        <polygon points="50,48 52,53 57,54 53,57 54,62 50,59 46,62 47,57 43,54 48,53" fill="${a}" stroke="${INK}" stroke-width="1.6"/>
      `,
    },
    {
      id: 'crystal-ball',
      name: 'Quả Cầu Pha Lê',
      palettes: [
        { p: '#818cf8', s: '#e0e7ff', a: '#f59e0b' }, // Mystic indigo
        { p: '#f472b6', s: '#fce7f3', a: '#7c3aed' }, // Rose quartz
        { p: '#2dd4bf', s: '#ccfbf1', a: '#ea580c' }, // Sea opal
      ],
      render: ({ p, s, a }) => `
        <circle cx="50" cy="44" r="28" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M32 34 C36 24 46 22 54 24" fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round"/>
        <polygon points="56,42 58,47 63,48 59,51 60,56 56,53 52,56 53,51 49,48 54,47" fill="#fef08a"/>
        <circle cx="40" cy="52" r="3" fill="#ffffff"/>
        <path d="M26 72 L74 72 L80 88 L20 88 Z" fill="${a}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="28" y="68" width="44" height="8" rx="4" fill="#fef08a" stroke="${INK}" stroke-width="2.6"/>
      `,
    },
    {
      id: 'owl-figurine',
      name: 'Cú Mèo Nhỏ',
      palettes: [
        { p: '#b45309', s: '#fde68a', a: '#f59e0b' }, // Tawny owl
        { p: '#6366f1', s: '#e0e7ff', a: '#facc15' }, // Starry owl
        { p: '#ec4899', s: '#fce7f3', a: '#fb923c' }, // Berry owl
      ],
      render: ({ p, s, a }) => `
        <polygon points="28,32 24,14 40,24" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="72,32 76,14 60,24" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="50" cy="56" rx="28" ry="32" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <ellipse cx="50" cy="68" rx="16" ry="16" fill="${s}"/>
        <circle cx="39" cy="42" r="10" fill="#ffffff" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="61" cy="42" r="10" fill="#ffffff" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="39" cy="42" r="4.5" fill="${INK}"/><circle cx="61" cy="42" r="4.5" fill="${INK}"/>
        <circle cx="37.5" cy="40.5" r="1.6" fill="#ffffff"/><circle cx="59.5" cy="40.5" r="1.6" fill="#ffffff"/>
        <polygon points="46,48 54,48 50,55" fill="${a}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      `,
    },
    {
      id: 'wizard-hat',
      name: 'Mũ Phù Thủy',
      palettes: [
        { p: '#7c3aed', s: '#facc15', a: '#ec4899' }, // Classic violet + gold
        { p: '#0284c7', s: '#fde047', a: '#38bdf8' }, // Starry blue
        { p: '#16a34a', s: '#fb923c', a: '#facc15' }, // Forest witch
      ],
      render: ({ p, s, a }) => `
        <ellipse cx="50" cy="76" rx="40" ry="12" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M24 72 L46 12 C48 8 56 12 64 20 L58 26 L76 72 Z" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M28 62 C40 68 60 68 72 62 L75 72 C60 78 40 78 25 72 Z" fill="${a}" stroke="${INK}" stroke-width="2.6"/>
        <polygon points="50,36 52.5,43 60,43.5 54,48 56,55 50,51 44,55 46,48 40,43.5 47.5,43" fill="${s}" stroke="${INK}" stroke-width="1.8"/>
      `,
    },
    {
      id: 'candle',
      name: 'Nến Sáp Thơm',
      palettes: [
        { p: '#fb7185', s: '#ffe4e6', a: '#facc15' }, // Rose candle
        { p: '#38bdf8', s: '#e0f2fe', a: '#fb923c' }, // Ocean candle
        { p: '#a3e635', s: '#ecfccb', a: '#facc15' }, // Lime candle
      ],
      render: ({ p, s, a }) => `
        <path d="M50 8 C58 18 56 28 50 28 C44 28 42 18 50 8 Z" fill="#f97316" stroke="${INK}" stroke-width="2.4"/>
        <path d="M50 15 C53 20 52 25 50 25 C48 25 47 20 50 15 Z" fill="#fef08a"/>
        <line x1="50" y1="28" x2="50" y2="34" stroke="${INK}" stroke-width="2.6"/>
        <rect x="30" y="34" width="40" height="48" rx="7" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M30 42 C35 48 40 42 44 48 C48 52 52 44 58 46 C64 48 66 42 70 42 L70 36 C70 34 68 34 64 34 L36 34 C32 34 30 34 30 36 Z" fill="${s}" stroke="${INK}" stroke-width="2.2"/>
        <ellipse cx="50" cy="84" rx="34" ry="8" fill="${a}" stroke="${INK}" stroke-width="3"/>
        ${kawaiiFace(50, 62, 8, 2.2)}
      `,
    },
    {
      id: 'treasure-chest',
      name: 'Rương Kho Báu',
      palettes: [
        { p: '#b45309', s: '#facc15', a: '#ef4444' }, // Classic wood + gold
        { p: '#2563eb', s: '#fde047', a: '#38bdf8' }, // Royal blue chest
        { p: '#db2777', s: '#fef08a', a: '#a855f7' }, // Princess pink chest
      ],
      render: ({ p, s, a }) => `
        <path d="M18 48 C18 28 32 24 50 24 C68 24 82 28 82 48 Z" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <rect x="18" y="48" width="64" height="38" rx="6" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <rect x="28" y="25" width="8" height="61" fill="${s}" stroke="${INK}" stroke-width="2.4"/>
        <rect x="64" y="25" width="8" height="61" fill="${s}" stroke="${INK}" stroke-width="2.4"/>
        <rect x="16" y="44" width="68" height="8" rx="3" fill="${s}" stroke="${INK}" stroke-width="2.6"/>
        <rect x="43" y="46" width="14" height="16" rx="4" fill="${a}" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="50" cy="54" r="2.8" fill="${s}"/>
      `,
    },
    {
      id: 'hourglass',
      name: 'Đồng Hồ Cát',
      palettes: [
        { p: '#f59e0b', s: '#38bdf8', a: '#78350f' }, // Gold sand + blue glass
        { p: '#ec4899', s: '#fce7f3', a: '#7c3aed' }, // Pink sand + violet frame
        { p: '#22c55e', s: '#dcfce7', a: '#0f766e' }, // Emerald sand + teal frame
      ],
      render: ({ p, s, a }) => `
        <path d="M28 22 L72 22 L54 52 L72 82 L28 82 L46 52 Z" fill="${s}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="36,34 64,34 50,48" fill="${p}"/>
        <polygon points="50,62 66,80 34,80" fill="${p}"/>
        <line x1="50" y1="48" x2="50" y2="66" stroke="${p}" stroke-width="3" stroke-dasharray="3 3"/>
        <rect x="22" y="14" width="56" height="9" rx="4.5" fill="${a}" stroke="${INK}" stroke-width="3"/>
        <rect x="22" y="81" width="56" height="9" rx="4.5" fill="${a}" stroke="${INK}" stroke-width="3"/>
      `,
    },
  ];

  // ==================== 8 HILARIOUS QUIRKY IMPOSTORS ====================
  const IMPOSTORS = [
    {
      id: 'imp-duck',
      name: 'Vịt Kính Râm',
      isImpostor: true,
      palettes: [{ p: '#facc15', s: '#f97316', a: '#1e293b' }],
      render: ({ p, s, a }) => `
        <ellipse cx="48" cy="68" rx="30" ry="20" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <circle cx="56" cy="38" r="20" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M72 38 C86 36 86 48 72 47 Z" fill="${s}" stroke="${INK}" stroke-width="2.8"/>
        <rect x="42" y="28" width="14" height="10" rx="3" fill="${a}" stroke="${INK}" stroke-width="2.2"/>
        <rect x="59" y="28" width="14" height="10" rx="3" fill="${a}" stroke="${INK}" stroke-width="2.2"/>
        <line x1="56" y1="32" x2="59" y2="32" stroke="${INK}" stroke-width="2.8"/>
        <line x1="45" y1="31" x2="50" y2="31" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
        <path d="M36 62 C48 60 54 70 42 74" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      `,
    },
    {
      id: 'imp-ufo',
      name: 'Đĩa Bay UFO',
      isImpostor: true,
      palettes: [{ p: '#a855f7', s: '#4ade80', a: '#38bdf8' }],
      render: ({ p, s, a }) => `
        <path d="M32 48 C32 22 68 22 68 48 Z" fill="${a}" stroke="${INK}" stroke-width="3"/>
        <circle cx="50" cy="36" r="9" fill="${s}" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="47" cy="35" r="2" fill="${INK}"/><circle cx="53" cy="35" r="2" fill="${INK}"/>
        <ellipse cx="50" cy="54" rx="38" ry="15" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <circle cx="28" cy="54" r="4" fill="#fef08a"/><circle cx="50" cy="58" r="4" fill="#fef08a"/><circle cx="72" cy="54" r="4" fill="#fef08a"/>
        <polygon points="38,68 62,68 70,90 30,90" fill="#fef08a" opacity="0.45"/>
      `,
    },
    {
      id: 'imp-frog',
      name: 'Ếch Hoàng Tử',
      isImpostor: true,
      palettes: [{ p: '#22c55e', s: '#bbf7d0', a: '#facc15' }],
      render: ({ p, s, a }) => `
        <polygon points="38,24 41,10 50,18 59,10 62,24" fill="${a}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="32" cy="34" r="11" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <circle cx="68" cy="34" r="11" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <circle cx="32" cy="34" r="6" fill="#ffffff"/><circle cx="68" cy="34" r="6" fill="#ffffff"/>
        <circle cx="32" cy="34" r="3" fill="${INK}"/><circle cx="68" cy="34" r="3" fill="${INK}"/>
        <ellipse cx="50" cy="62" rx="32" ry="26" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <ellipse cx="50" cy="70" rx="20" ry="14" fill="${s}"/>
        <path d="M36 56 Q50 66 64 56" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
      `,
    },
    {
      id: 'imp-octopus',
      name: 'Bạch Tuộc Hồng',
      isImpostor: true,
      palettes: [{ p: '#ec4899', s: '#fbcfe8', a: '#fde047' }],
      render: ({ p, s }) => `
        <circle cx="50" cy="40" r="26" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <path d="M26 60 C16 74 22 88 30 82 C34 78 36 66 40 66 C42 82 48 92 52 84 C54 78 56 66 60 66 C64 78 68 88 74 82 C82 76 80 64 74 60" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="38" cy="24" r="5" fill="${s}" opacity="0.7"/>
        ${kawaiiFace(50, 44, 10, 2.8)}
      `,
    },
    {
      id: 'imp-ghost',
      name: 'Bé Ma Đeo Nơ',
      isImpostor: true,
      palettes: [{ p: '#f8fafc', s: '#ef4444', a: '#e2e8f0' }],
      render: ({ p, s }) => `
        <path d="M24 86 L24 44 C24 22 36 14 50 14 C64 14 76 22 76 44 L76 86 C70 80 64 88 58 82 C52 88 48 88 42 82 C36 88 30 80 24 86 Z" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="50,62 39,56 39,68" fill="${s}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="50,62 61,56 61,68" fill="${s}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="50" cy="62" r="3" fill="${s}" stroke="${INK}" stroke-width="2"/>
        ${kawaiiFace(50, 42, 9, 2.8)}
      `,
    },
    {
      id: 'imp-robot',
      name: 'Robot Tí Hon',
      isImpostor: true,
      palettes: [{ p: '#94a3b8', s: '#38bdf8', a: '#ef4444' }],
      render: ({ p, s, a }) => `
        <line x1="50" y1="22" x2="50" y2="10" stroke="${INK}" stroke-width="3"/>
        <circle cx="50" cy="10" r="5" fill="${a}" stroke="${INK}" stroke-width="2.4"/>
        <rect x="26" y="22" width="48" height="34" rx="8" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <rect x="33" y="30" width="34" height="16" rx="4" fill="#1e293b"/>
        <circle cx="42" cy="38" r="3.5" fill="${s}"/><circle cx="58" cy="38" r="3.5" fill="${s}"/>
        <rect x="30" y="58" width="40" height="30" rx="6" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <rect x="39" y="66" width="22" height="12" rx="3" fill="${s}" stroke="${INK}" stroke-width="2"/>
      `,
    },
    {
      id: 'imp-banana',
      name: 'Chuối Siêu Ngầu',
      isImpostor: true,
      palettes: [{ p: '#fde047', s: '#78350f', a: '#1e293b' }],
      render: ({ p, s, a }) => `
        <path d="M62 14 C78 30 78 66 50 84 C32 94 18 84 22 72 C36 74 52 56 54 22 Z" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="52" y="10" width="11" height="10" rx="3" fill="${s}" stroke="${INK}" stroke-width="2.6"/>
        <rect x="44" y="42" width="12" height="8" rx="2.5" fill="${a}"/>
        <rect x="58" y="42" width="12" height="8" rx="2.5" fill="${a}"/>
        <line x1="56" y1="45" x2="58" y2="45" stroke="${a}" stroke-width="2.5"/>
        <path d="M48 58 Q55 63 62 57" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      `,
    },
    {
      id: 'imp-ninja-fox',
      name: 'Cáo Ninja',
      isImpostor: true,
      palettes: [{ p: '#f97316', s: '#1e293b', a: '#ef4444' }],
      render: ({ p, s, a }) => `
        <polygon points="24,42 20,14 44,28" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="76,42 80,14 56,28" fill="${p}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M22 48 C22 26 78 26 78 48 C78 72 64 88 50 88 C36 88 22 72 22 48 Z" fill="${p}" stroke="${INK}" stroke-width="3"/>
        <rect x="22" y="46" width="56" height="22" rx="8" fill="${s}" stroke="${INK}" stroke-width="2.6"/>
        <rect x="24" y="34" width="52" height="8" rx="3" fill="${a}" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="39" cy="54" r="3" fill="#ffffff"/><circle cx="61" cy="54" r="3" fill="#ffffff"/>
      `,
    },
  ];

  const ITEM_MAP = {};
  REGULAR_ITEMS.forEach((it) => { ITEM_MAP[it.id] = it; });
  IMPOSTORS.forEach((it) => { ITEM_MAP[it.id] = it; });

  function renderItemSVG(itemId, paletteIndex = 0) {
    const item = ITEM_MAP[itemId];
    if (!item) return '';
    const pal = item.palettes[paletteIndex % item.palettes.length] || item.palettes[0];
    return `<svg viewBox="0 0 100 100" class="item-svg" aria-hidden="true">${item.render(pal)}</svg>`;
  }

  window.SpotItems = {
    REGULAR_ITEMS,
    IMPOSTORS,
    ITEM_MAP,
    renderItemSVG,
  };
})();
