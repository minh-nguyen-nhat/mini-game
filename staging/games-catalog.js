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
    genreLabel: '⚡ Phản xạ · 4 Chế độ',
    description:
      'Đập chuột chũi luyện tập trung & phản xạ qua 4 chế độ (Đấu Trùm 60s, Liên Đấu 5 Trùm Roguelite, Sinh Tồn vô tận, Siêu Tốc 30s) với 4 Bùa Bổ Trợ chiến thuật, 11 loại búa (kèm Búa Hỏa Long & 8 bộ skin), 9 bản đồ (kèm Núi Lửa Dung Nham) và 27 huy hiệu!',
    highlights: [
      '⚔️ 4 chế độ: Đấu Trùm · Liên Đấu 5 Trùm · Sinh Tồn · Siêu Tốc',
      '🎒 4 Bùa Bổ Trợ · 🌋 Bản đồ Núi Lửa Dung Nham & Hỏa Long',
      '🔨 11 loại búa · 9 bản đồ · 27 huy hiệu · 5 nhân vật',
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
  {
    id: 'thap-bap-benh',
    title: 'Tháp Bập Bênh',
    subtitle: 'Xếp tháp vật lý · Solo · 2P Jenga · Đấu Bot',
    path: 'games/thap-bap-benh/index.html',
    playersMode: '2p',
    playersModes: ['1p', '2p'],
    playersLabel: '👥 1–2 Người · 🤖 Bot',
    genreLabel: '⚖️ Cân bằng · Giải trí',
    description:
      'Thả mèo mập, bánh kem, dưa hấu và tạ sắt 10T từ cần cẩu xuống bệ bập bênh! 1 chạm siêu dễ cho cả trẻ em và người lớn, hỗ trợ Solo vô tận, 2P Đối kháng kiểu Jenga kèm thử thách vui và Đấu Bot AI!',
    highlights: [
      '⚖️ 3 chế độ rõ ràng: Solo · 2P Đối kháng · Đấu Bot AI',
      '🐱 3 nhóm trọng lượng chiến thuật · Vương Miện ổn định ×2',
      '🎉 3 độ khó · Bầu trời đổi theo độ cao · Thử thách vui sau trận',
    ],
    accent: '#f97316',
    ctaGradient: 'linear-gradient(135deg, #fb923c 0%, #f97316 55%, #ea580c 100%)',
    ctaShadow: '#9a3412',
    coverBg: 'linear-gradient(180deg, #38bdf8 0%, #bae6fd 56%, #4ade80 78%, #0284c7 100%)',
    coverSVG: `
      <svg viewBox="0 0 420 210" class="card-cover-svg" aria-hidden="true">
        <!-- Sun & Clouds -->
        <circle cx="362" cy="40" r="24" fill="#fef08a" opacity="0.95"/>
        <circle cx="362" cy="40" r="35" fill="#fde047" opacity="0.26"/>
        <g fill="#ffffff" opacity="0.88">
          <ellipse cx="76" cy="42" rx="26" ry="11"/>
          <circle cx="66" cy="35" r="12"/>
          <circle cx="85" cy="37" r="10"/>
          <ellipse cx="294" cy="54" rx="22" ry="9"/>
          <circle cx="288" cy="48" r="10"/>
        </g>
        <!-- Meadow Island -->
        <ellipse cx="210" cy="198" rx="140" ry="26" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>
        <!-- Overhead Crane Cable & Falling Gift -->
        <line x1="0" y1="16" x2="420" y2="16" stroke="#1e293b" stroke-width="2.5" opacity="0.28"/>
        <line x1="252" y1="16" x2="252" y2="48" stroke="#334155" stroke-width="2.5"/>
        <rect x="238" y="10" width="28" height="11" rx="4" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
        <path d="M244 54 L252 46 L260 54" fill="none" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Hanging Gift Box -->
        <g transform="translate(226, 52) rotate(5 26 20)">
          <rect x="0" y="0" width="52" height="38" rx="8" fill="#ec4899" stroke="#831843" stroke-width="2.2"/>
          <rect x="21" y="1" width="10" height="36" fill="#fde047"/>
          <rect x="1" y="15" width="50" height="8" fill="#fde047"/>
          <circle cx="19" cy="22" r="2.5" fill="#4a044e"/>
          <circle cx="33" cy="22" r="2.5" fill="#4a044e"/>
          <path d="M23 27 Q26 30 29 27" stroke="#4a044e" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        </g>
        <!-- Fulcrum Triangle -->
        <polygon points="210,148 184,186 236,186" fill="#fbbf24" stroke="#78350f" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="210" cy="172" r="5" fill="#fef3c7" stroke="#78350f" stroke-width="2"/>
        <!-- Tilted Seesaw Plank + Cute Stacked Blocks -->
        <g transform="translate(210, 148) rotate(-8)">
          <rect x="-112" y="-8" width="224" height="16" rx="7" fill="#d97706" stroke="#451a03" stroke-width="2.5"/>
          <rect x="-12" y="-6" width="24" height="3.5" fill="#fef08a"/>
          <circle cx="0" cy="0" r="5.5" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
          <!-- Bread Loaf Base -->
          <g transform="translate(-58, -42)">
            <rect x="0" y="0" width="76" height="34" rx="11" fill="#fbbf24" stroke="#92400e" stroke-width="2.2"/>
            <rect x="3" y="12" width="70" height="20" rx="8" fill="#fef3c7"/>
            <circle cx="29" cy="21" r="2.5" fill="#1e293b"/>
            <circle cx="47" cy="21" r="2.5" fill="#1e293b"/>
            <path d="M35 25 Q38 28 41 25" stroke="#1e293b" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          </g>
          <!-- Chubby Cat on Bread -->
          <g transform="translate(-44, -82)">
            <polygon points="8,6 14,-7 22,4" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>
            <polygon points="60,6 54,-7 46,4" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>
            <rect x="0" y="0" width="68" height="40" rx="14" fill="#fb923c" stroke="#9a3412" stroke-width="2.2"/>
            <circle cx="25" cy="20" r="2.8" fill="#1e293b"/>
            <circle cx="43" cy="20" r="2.8" fill="#1e293b"/>
            <path d="M31 25 Q34 28 37 25" stroke="#1e293b" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          </g>
          <!-- Watermelon Counterweight Right -->
          <g transform="translate(30, -46)">
            <rect x="0" y="0" width="52" height="38" rx="12" fill="#22c55e" stroke="#14532d" stroke-width="2.2"/>
            <circle cx="19" cy="19" r="2.5" fill="#052e16"/>
            <circle cx="33" cy="19" r="2.5" fill="#052e16"/>
            <path d="M23 24 Q26 27 29 24" stroke="#052e16" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          </g>
        </g>
        <!-- Sparkles -->
        <g fill="#fef08a">
          <path d="M134 52 L137 44 L140 52 L148 55 L140 58 L137 66 L134 58 L126 55 Z"/>
          <path d="M312 104 L314 98 L316 104 L322 106 L316 108 L314 114 L312 108 L306 106 Z"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'bay-nao-3-giay',
    title: 'Bẫy Não 3 Giây',
    subtitle: 'Phản xạ Stroop · Solo 60s · Sinh Tồn · 2P Đối Kháng',
    path: 'games/bay-nao-3-giay/index.html',
    playersMode: '2p',
    playersModes: ['1p', '2p'],
    playersLabel: '👥 1–2 Người chơi',
    genreLabel: '🧠 Phản xạ · Đánh lừa não',
    description:
      'Đọc nhanh quy tắc và đừng để mắt đánh lừa! 6 kiểu bẫy não xoay vòng: Màu & Chữ, Mũi Tên Đảo Ngược, Đếm Số Lượng, Hình Khối, Con Vật & Tiếng Kêu, Cỡ Chữ vs Giá Trị. Đấu 2P có chế độ Đối Mặt xoay ngược cả câu hỏi công bằng 100%!',
    highlights: [
      '⚡ 3 chế độ: Solo 60 Giây · Sinh Tồn 3 Mạng · 2P Đối Kháng',
      '🎭 6 kiểu bẫy não đa dạng + thẻ 🔄 ĐẢO NGƯỢC cực "lú"',
      '🧊 2P chia phím / cảm ứng Đối Mặt 2 chiều · Sai đóng băng 1,5s',
    ],
    accent: '#7c3aed',
    ctaGradient: 'linear-gradient(135deg, #a78bfa 0%, #7c3aed 55%, #6d28d9 100%)',
    ctaShadow: '#4c1d95',
    coverBg: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 52%, #ec4899 100%)',
    coverSVG: `
      <svg viewBox="0 0 420 210" class="card-cover-svg" aria-hidden="true">
        <!-- Decorative glow orbs -->
        <circle cx="72" cy="52" r="44" fill="#fde047" opacity="0.18"/>
        <circle cx="354" cy="158" r="54" fill="#38bdf8" opacity="0.22"/>
        <!-- Left tilted mini card (Arrow Trap) -->
        <g transform="translate(30, 56) rotate(-11 55 46)">
          <rect x="0" y="0" width="110" height="92" rx="16" fill="#f0f9ff" stroke="#0284c7" stroke-width="3"/>
          <rect x="14" y="10" width="82" height="18" rx="9" fill="#0ea5e9"/>
          <text x="55" y="23" text-anchor="middle" font-family="'Nunito', sans-serif" font-weight="900" font-size="9.5" fill="#ffffff">MŨI TÊN</text>
          <text x="55" y="58" text-anchor="middle" font-size="28">⬅️</text>
          <text x="55" y="81" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-weight="800" font-size="16" fill="#2563eb">PHẢI</text>
        </g>
        <!-- Right tilted mini card (Reverse Trap) -->
        <g transform="translate(280, 58) rotate(10 55 46)">
          <rect x="0" y="0" width="110" height="92" rx="16" fill="#faf5ff" stroke="#9333ea" stroke-width="3"/>
          <rect x="10" y="10" width="90" height="18" rx="9" fill="#9333ea"/>
          <text x="55" y="23" text-anchor="middle" font-family="'Nunito', sans-serif" font-weight="900" font-size="9" fill="#ffffff">🔄 ĐẢO NGƯỢC!</text>
          <text x="55" y="58" text-anchor="middle" font-size="28">⬆️</text>
          <text x="55" y="81" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-weight="800" font-size="16" fill="#ea580c">TRÁI</text>
        </g>
        <!-- Center Hero Stroop Card -->
        <g transform="translate(126, 28)">
          <rect x="0" y="0" width="168" height="150" rx="22" fill="#ffffff" stroke="#fde047" stroke-width="4"/>
          <!-- Fuse bar -->
          <rect x="10" y="9" width="148" height="7" rx="3.5" fill="#e2e8f0"/>
          <rect x="10" y="9" width="102" height="7" rx="3.5" fill="#22c55e"/>
          <!-- Rule pill -->
          <rect x="22" y="24" width="124" height="24" rx="12" fill="#f97316"/>
          <text x="84" y="40" text-anchor="middle" font-family="'Nunito', sans-serif" font-weight="900" font-size="10.5" fill="#ffffff">🎨 CHỌN MÀU CHỮ</text>
          <!-- Tricky Big Red Word "XANH" -->
          <text x="84" y="102" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-weight="800" font-size="44" fill="#ef4444">XANH</text>
          <!-- 4 color dots at bottom -->
          <circle cx="38" cy="129" r="9" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <circle cx="69" cy="129" r="9" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>
          <circle cx="100" cy="129" r="9" fill="#eab308" stroke="#854d0e" stroke-width="2"/>
          <circle cx="131" cy="129" r="9" fill="#9333ea" stroke="#581c87" stroke-width="2"/>
        </g>
        <!-- Lightning & Freeze Icons -->
        <text x="98" y="42" font-size="22">⚡</text>
        <text x="302" y="44" font-size="22">🧊</text>
      </svg>
    `,
  },
  {
    id: 'cua-hang-hay-quen',
    title: 'Cửa Hàng Hay Quên',
    subtitle: 'Trí nhớ hình ảnh · Solo · 2P Đua Bấm · Team Meeting',
    path: 'games/cua-hang-hay-quen/index.html',
    playersMode: '2p',
    playersModes: ['1p', '2p'],
    playersLabel: '👥 1–2 Người · 🎤 Team',
    genreLabel: '👀 Trí nhớ · Quan sát',
    description:
      'Ghi nhớ 8–15 đồ vật dễ thương trong 5 giây trước khi màn rèm đóng lại 1 giây rồi mở ra kèm 1–3 thay đổi tinh quái: biến mất, đổi màu, xoay ngược 180° hay kẻ giả mạo trà trộn! Hỗ trợ Solo leo màn, 2P Đua Bấm song song và chế độ Team Meeting gắn số ô 1–15!',
    highlights: [
      '🏪 5 khung cảnh minh họa vector (Trà Sữa, Bàn Làm Việc, Khu Vườn...)',
      '🎭 4 chiêu tráo đồ: Biến Mất · Đổi Màu · Xoay Ngược · Kẻ Giả Mạo',
      '🎤 3 chế độ: Solo · 2P Đua Bấm Nhanh · Team Meeting (hô số ô 1–15)',
    ],
    accent: '#ea580c',
    ctaGradient: 'linear-gradient(135deg, #fb923c 0%, #f97316 55%, #ea580c 100%)',
    ctaShadow: '#9a3412',
    coverBg: 'linear-gradient(155deg, #fff7ed 0%, #fed7aa 48%, #bae6fd 100%)',
    coverSVG: `
      <svg viewBox="0 0 420 210" class="card-cover-svg" aria-hidden="true">
        <!-- Cozy boutique wall & striped awning -->
        <rect x="0" y="0" width="420" height="28" fill="#fb7185"/>
        <g fill="#fff1f2">
          <rect x="35" y="0" width="35" height="28"/><rect x="105" y="0" width="35" height="28"/>
          <rect x="175" y="0" width="35" height="28"/><rect x="245" y="0" width="35" height="28"/>
          <rect x="315" y="0" width="35" height="28"/><rect x="385" y="0" width="35" height="28"/>
        </g>
        <g fill="#f43f5e">
          <circle cx="17.5" cy="28" r="17.5"/><circle cx="87.5" cy="28" r="17.5"/>
          <circle cx="157.5" cy="28" r="17.5"/><circle cx="227.5" cy="28" r="17.5"/>
          <circle cx="297.5" cy="28" r="17.5"/><circle cx="367.5" cy="28" r="17.5"/>
        </g>
        <g fill="#ffe4e6">
          <circle cx="52.5" cy="28" r="17.5"/><circle cx="122.5" cy="28" r="17.5"/>
          <circle cx="192.5" cy="28" r="17.5"/><circle cx="262.5" cy="28" r="17.5"/>
          <circle cx="332.5" cy="28" r="17.5"/><circle cx="402.5" cy="28" r="17.5"/>
        </g>
        <!-- Two Wooden Shelves -->
        <rect x="44" y="114" width="332" height="12" rx="5" fill="#d97706" stroke="#78350f" stroke-width="2.4"/>
        <rect x="24" y="182" width="372" height="14" rx="5" fill="#ea580c" stroke="#7c2d12" stroke-width="2.4"/>
        <!-- Top shelf: Cute Boba Cup -->
        <g transform="translate(72, 54)">
          <rect x="22" y="2" width="6" height="18" rx="3" fill="#ef4444" stroke="#2b1e1a" stroke-width="2"/>
          <path d="M10 18 L40 18 L36 56 C35 58 32 60 25 60 C18 60 15 58 14 56 Z" fill="#f5d0a9" stroke="#2b1e1a" stroke-width="2.4"/>
          <path d="M12 28 L38 28 L36 56 C35 58 32 60 25 60 C18 60 15 58 14 56 Z" fill="#65a30d"/>
          <circle cx="20" cy="52" r="2.8" fill="#3b2314"/><circle cx="29" cy="52" r="2.8" fill="#3b2314"/>
          <circle cx="20" cy="39" r="2" fill="#2b1e1a"/><circle cx="30" cy="39" r="2" fill="#2b1e1a"/>
        </g>
        <!-- Top shelf: Ghost Missing Slot -->
        <g transform="translate(154, 58)">
          <rect x="0" y="0" width="52" height="54" rx="12" fill="#ffffff" fill-opacity="0.45" stroke="#e11d48" stroke-width="2.6" stroke-dasharray="5 4"/>
          <text x="26" y="34" text-anchor="middle" font-size="22">👻</text>
        </g>
        <!-- Top shelf: Upside-down Potted Cactus! -->
        <g transform="translate(242, 56) rotate(180 26 28)">
          <rect x="16" y="8" width="20" height="28" rx="10" fill="#22c55e" stroke="#2b1e1a" stroke-width="2.4"/>
          <circle cx="26" cy="6" r="4.5" fill="#f43f5e" stroke="#2b1e1a" stroke-width="2"/>
          <path d="M12 34 L40 34 L36 54 L16 54 Z" fill="#ea580c" stroke="#2b1e1a" stroke-width="2.4"/>
        </g>
        <!-- Bottom shelf: Cheeky Sunglasses Rubber Duck Impostor with Glow Ring -->
        <g transform="translate(118, 124)">
          <circle cx="30" cy="30" r="29" fill="#7c3aed" fill-opacity="0.18" stroke="#7c3aed" stroke-width="2.6"/>
          <ellipse cx="29" cy="42" rx="19" ry="13" fill="#facc15" stroke="#2b1e1a" stroke-width="2.4"/>
          <circle cx="34" cy="23" r="13" fill="#facc15" stroke="#2b1e1a" stroke-width="2.4"/>
          <path d="M44 23 C53 22 53 30 44 29 Z" fill="#f97316" stroke="#2b1e1a" stroke-width="2"/>
          <rect x="25" y="17" width="9" height="6" rx="2" fill="#1e293b"/>
          <rect x="36" y="17" width="9" height="6" rx="2" fill="#1e293b"/>
        </g>
        <!-- Bottom shelf: Recolored Coffee Mug -->
        <g transform="translate(232, 128)">
          <path d="M40 18 C50 18 50 38 40 38" fill="none" stroke="#0ea5e9" stroke-width="5" stroke-linecap="round"/>
          <rect x="8" y="12" width="34" height="38" rx="8" fill="#0ea5e9" stroke="#2b1e1a" stroke-width="2.4"/>
          <circle cx="20" cy="30" r="2" fill="#2b1e1a"/><circle cx="30" cy="30" r="2" fill="#2b1e1a"/>
          <path d="M22 34 Q25 37 28 34" fill="none" stroke="#2b1e1a" stroke-width="1.8" stroke-linecap="round"/>
        </g>
        <!-- Side Theater Curtains peeking on Left & Right -->
        <path d="M0 28 L38 28 C32 95 22 155 10 210 L0 210 Z" fill="#dc2626" stroke="#facc15" stroke-width="2.5"/>
        <path d="M420 28 L382 28 C388 95 398 155 410 210 L420 210 Z" fill="#dc2626" stroke="#facc15" stroke-width="2.5"/>
        <!-- Magnifying Glass Spotlight -->
        <g transform="translate(290, 92) rotate(-18)">
          <line x1="36" y1="36" x2="54" y2="54" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>
          <circle cx="22" cy="22" r="20" fill="#ffffff" fill-opacity="0.35" stroke="#facc15" stroke-width="5"/>
          <path d="M13 15 Q19 10 27 14" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        </g>
        <!-- Floating 5s Badge -->
        <g transform="translate(316, 42)">
          <rect x="0" y="0" width="54" height="24" rx="12" fill="#0f172a" stroke="#facc15" stroke-width="2"/>
          <text x="27" y="16" text-anchor="middle" font-family="'Baloo 2', sans-serif" font-weight="800" font-size="12" fill="#fef08a">⏱ 5.0s</text>
        </g>
      </svg>
    `,
  },
];
