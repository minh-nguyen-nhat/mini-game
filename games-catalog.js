// Danh sách Mini Game hiển thị trên Dashboard
// Muốn thêm game mới chỉ cần thêm 1 mục vào mảng MINI_GAMES bên dưới.

window.MINI_GAMES = [
  {
    id: 'whack-a-mole',
    title: 'Đập Chuột Chũi Đồng Cỏ',
    subtitle: 'Phản xạ nhanh · Tích vàng nâng cấp búa',
    path: 'games/whack-a-mole/index.html',
    playersMode: '1p',
    playersLabel: '👤 1 Người chơi',
    genreLabel: '⚡ Phản xạ · 3 Chế độ',
    description:
      'Đập chuột chũi luyện tập trung & phản xạ qua 3 chế độ tinh gọn (Đấu Trùm 60s, Sinh Tồn vô tận, Siêu Tốc 30s) với sự kiện môi trường định kỳ (bão cát, nhật thực, chuột băng), thử thách toán & mũ màu siêu tốc, 10 loại búa, 8 bản đồ và 22 huy hiệu!',
    highlights: [
      '🎮 3 chế độ tinh gọn: Đấu Trùm · Sinh Tồn · Siêu Tốc',
      '🧠 Sự kiện bản đồ định kỳ & Đố nhanh luyện phản xạ',
      '🔨 10 loại búa · 8 bản đồ · 22 huy hiệu · 5 nhân vật',
    ],
    accent: '#16a34a',
    ctaGradient: 'linear-gradient(135deg, #4ade80 0%, #16a34a 100%)',
    ctaShadow: '#15803d',
    coverBg: 'linear-gradient(180deg, #38bdf8 0%, #bae6fd 44%, #4ade80 58%, #15803d 100%)',
    coverSVG: `
      <svg viewBox="0 0 420 210" class="card-cover-svg" aria-hidden="true">
        <!-- Sun & clouds -->
        <circle cx="358" cy="44" r="26" fill="#fef08a" opacity="0.95"/>
        <circle cx="358" cy="44" r="36" fill="#fde047" opacity="0.28"/>
        <g fill="#ffffff" opacity="0.9">
          <ellipse cx="78" cy="44" rx="28" ry="12"/>
          <circle cx="68" cy="37" r="13"/>
          <circle cx="88" cy="39" r="11"/>
          <ellipse cx="228" cy="36" rx="24" ry="10"/>
          <circle cx="222" cy="30" r="11"/>
        </g>
        <!-- Rolling hills -->
        <ellipse cx="110" cy="186" rx="170" ry="74" fill="#4ade80"/>
        <ellipse cx="325" cy="192" rx="165" ry="78" fill="#22c55e"/>
        <!-- Left bush + Cute Brown Mole -->
        <g transform="translate(68, 72)">
          <ellipse cx="52" cy="96" rx="46" ry="16" fill="#14532d"/>
          <circle cx="28" cy="44" r="9" fill="#8d5b34"/><circle cx="28" cy="44" r="5" fill="#f7b7c1"/>
          <circle cx="76" cy="44" r="9" fill="#8d5b34"/><circle cx="76" cy="44" r="5" fill="#f7b7c1"/>
          <path d="M20 96 C20 46, 30 28, 52 28 C74 28, 84 46, 84 96 Z" fill="#a16c42"/>
          <ellipse cx="52" cy="67" rx="14" ry="10" fill="#fde8cd"/>
          <ellipse cx="52" cy="62" rx="6" ry="4" fill="#fb7185"/>
          <circle cx="40" cy="54" r="4.5" fill="#2b1810"/><circle cx="38.5" cy="52.5" r="1.6" fill="#fff"/>
          <circle cx="64" cy="54" r="4.5" fill="#2b1810"/><circle cx="62.5" cy="52.5" r="1.6" fill="#fff"/>
          <path d="M4 108 C4 84, 16 74, 28 84 C34 70, 48 68, 56 82 C66 68, 82 72, 86 86 C94 78, 102 88, 100 108 Z" fill="#16a34a"/>
          <circle cx="22" cy="94" r="4" fill="#fb7185"/><circle cx="82" cy="96" r="3.5" fill="#fde047"/>
        </g>
        <!-- Right bush + Golden Crown Mole -->
        <g transform="translate(226, 62)">
          <circle cx="54" cy="58" r="48" fill="#fef08a" opacity="0.32"/>
          <ellipse cx="54" cy="106" rx="48" ry="16" fill="#14532d"/>
          <path d="M36 32 L40 16 L48 25 L54 12 L60 25 L68 16 L72 32 Z" fill="#fde047" stroke="#b45309" stroke-width="2"/>
          <circle cx="54" cy="24" r="2.8" fill="#ec4899"/>
          <path d="M22 106 C22 54, 32 32, 54 32 C76 32, 86 54, 86 106 Z" fill="#facc15" stroke="#fef08a" stroke-width="2"/>
          <ellipse cx="54" cy="73" rx="14" ry="10" fill="#fffbeb"/>
          <ellipse cx="54" cy="68" rx="5.5" ry="3.8" fill="#f43f5e"/>
          <circle cx="42" cy="59" r="4.6" fill="#451a03"/><circle cx="40.5" cy="57.5" r="1.8" fill="#fef08a"/>
          <circle cx="66" cy="59" r="4.6" fill="#451a03"/><circle cx="64.5" cy="57.5" r="1.8" fill="#fef08a"/>
          <path d="M4 118 C4 92, 16 82, 28 92 C34 78, 48 76, 56 90 C66 76, 84 80, 88 94 C96 86, 104 96, 102 118 Z" fill="#15803d"/>
          <circle cx="24" cy="103" r="4" fill="#ffffff"/><circle cx="84" cy="104" r="4" fill="#f472b6"/>
        </g>
        <!-- Cosmic / Heart Hammer Sparkle Floating Center -->
        <g transform="translate(174, 36) rotate(-28)">
          <rect x="24" y="28" width="10" height="42" rx="5" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
          <rect x="4" y="6" width="50" height="26" rx="10" fill="#ec4899" stroke="#9d174d" stroke-width="2.2"/>
          <path d="M12 14 Q29 10 46 14" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.75"/>
        </g>
        <!-- Sparkles -->
        <g fill="#fef08a">
          <path d="M196 30 L199 22 L202 30 L210 33 L202 36 L199 44 L196 36 L188 33 Z"/>
          <path d="M326 78 L328 72 L330 78 L336 80 L330 82 L328 88 L326 82 L320 80 Z"/>
          <circle cx="164" cy="64" r="3.5" fill="#fbcfe8"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'duong-dua-tu-quy',
    title: 'Đường Đua Tứ Quý',
    subtitle: '4 linh thú 4 mùa · Solo · Đấu Bot · 2 Người',
    path: 'games/duong-dua-tu-quy/index.html',
    playersMode: '2p',
    playersLabel: '👥 1–2 Người · 🤖 Bot',
    genreLabel: '🏁 Đua tốc độ · Đối kháng',
    description:
      'Đường đua 4 mùa tươi sáng và kịch tính! Chọn 1 trong 4 linh thú (Thỏ Xuân, Vịt Hạ, Sóc Thu, Cánh cụt Đông), nhảy kép, trượt lướt né chướng ngại, ăn trái tim hồi máu và gom 30 món bắn Tên Lửa giải cứu Công Chúa.',
    highlights: [
      '🌸☀️🍁❄️ 4 linh thú 4 mùa · Chia Ngang/Dọc',
      '🎮 Solo, Đấu Bot AI & 2 Người · 3 chế độ',
      '🛡️ 15 món Khiên · 🚀 30 món Tên lửa · ❤️ Hồi tim',
    ],
    accent: '#e11d48',
    ctaGradient: 'linear-gradient(135deg, #fb7185 0%, #e11d48 100%)',
    ctaShadow: '#9f1239',
    coverBg: 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 48%, #f43f5e 100%)',
    coverSVG: `
      <svg viewBox="0 0 420 210" class="card-cover-svg" aria-hidden="true">
        <!-- Split screen glow backdrop -->
        <rect x="0" y="0" width="210" height="210" fill="#38bdf8" opacity="0.28"/>
        <rect x="210" y="0" width="210" height="210" fill="#f97316" opacity="0.24"/>
        <!-- Center VS divider -->
        <line x1="210" y1="12" x2="210" y2="198" stroke="#ffffff" stroke-width="3" stroke-dasharray="8 6" opacity="0.7"/>
        <circle cx="210" cy="96" r="22" fill="#facc15" stroke="#ffffff" stroke-width="3"/>
        <text x="210" y="102" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-weight="800" font-size="16" fill="#7c2d12">VS</text>
        <!-- Left ground & Pipe + P1 Bunny -->
        <rect x="0" y="164" width="208" height="46" fill="#22c55e"/>
        <rect x="0" y="164" width="208" height="9" fill="#86efac"/>
        <g transform="translate(132, 124)">
          <rect x="4" y="12" width="32" height="28" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
          <rect x="0" y="0" width="40" height="14" rx="3" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
        </g>
        <!-- P1 Cute Jumping Rabbit -->
        <g transform="translate(46, 92)">
          <ellipse cx="20" cy="14" rx="5.5" ry="14" transform="rotate(-12 20 14)" fill="#ff9ebb"/>
          <ellipse cx="34" cy="14" rx="5.5" ry="14" transform="rotate(10 34 14)" fill="#ff9ebb"/>
          <circle cx="27" cy="36" r="18" fill="#ff9ebb" stroke="#be185d" stroke-width="2"/>
          <circle cx="22" cy="33" r="2.8" fill="#1e293b"/>
          <circle cx="33" cy="33" r="2.8" fill="#1e293b"/>
          <ellipse cx="28" cy="39" rx="3" ry="2" fill="#f43f5e"/>
          <text x="52" y="24" font-size="20">🥕</text>
        </g>
        <!-- Right ground & Glowing Healing Heart + P2 Duck -->
        <rect x="212" y="164" width="208" height="46" fill="#d97706"/>
        <rect x="212" y="164" width="208" height="9" fill="#fde047"/>
        <!-- Glowing Healing Heart -->
        <g transform="translate(240, 122)">
          <circle cx="22" cy="20" r="24" fill="#ff4d79" opacity="0.28"/>
          <path d="M22 36 C8 26, 4 16, 10 9 C14 5, 20 7, 22 12 C24 7, 30 5, 34 9 C40 16, 36 26, 22 36 Z" fill="#ff2e63" stroke="#881337" stroke-width="2.2"/>
          <ellipse cx="15" cy="14" rx="3.8" ry="2.2" transform="rotate(-30 15 14)" fill="#ffffff" opacity="0.72"/>
        </g>
        <!-- P2 Cute Running Duck -->
        <g transform="translate(316, 98)">
          <circle cx="28" cy="34" r="18" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
          <circle cx="22" cy="31" r="2.8" fill="#1e293b"/>
          <circle cx="33" cy="31" r="2.8" fill="#1e293b"/>
          <ellipse cx="28" cy="38" rx="8" ry="4.5" fill="#f97316"/>
          <text x="-18" y="18" font-size="20">🌽</text>
        </g>
        <!-- Flying Rocket & 4-Season Crown Emblem at top -->
        <text x="195" y="42" font-size="26">👑</text>
        <text x="278" y="64" font-size="24">🚀</text>
        <text x="92" y="54" font-size="20">🌸</text>
        <text x="358" y="54" font-size="20">❄️</text>
      </svg>
    `,
  },
];
