// Whack-a-Mole v4 — Illustrated Scenic Environments & Themed Burrow/Foliage SVG Engine
// Covers all 8 environments: Sky Panorama, Playfield Surface, Shop Preview Postcard, and Dual-Layer Holes/Bushes.

window.GameEnvironments = (function () {
  let uid = 0;
  function nid(prefix) {
    uid += 1;
    return `env_${prefix}_${uid}`;
  }

  // ============================================================================
  // 1. FULL-VIEWPORT SKY & HORIZON PANORAMA (inside .sky-backdrop)
  //    viewBox="0 0 1440 900", preserveAspectRatio="xMidYMax slice"
  // ============================================================================
  function getSkyBackdropSVG(seasonId = 'summer') {
    const id = nid(`sky_${seasonId}`);
    switch (seasonId) {
      case 'spring':
        return `
          <svg class="sky-scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_h1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f9a8d4" stop-opacity="0.55"/>
                <stop offset="100%" stop-color="#bbf7d0"/>
              </linearGradient>
              <linearGradient id="${id}_h2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#86efac"/>
                <stop offset="100%" stop-color="#4ade80"/>
              </linearGradient>
              <linearGradient id="${id}_h3" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#4ade80"/>
                <stop offset="100%" stop-color="#16a34a"/>
              </linearGradient>
              <radialGradient id="${id}_blossom" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stop-color="#fff1f2"/>
                <stop offset="55%" stop-color="#fbcfe8"/>
                <stop offset="100%" stop-color="#f472b6"/>
              </radialGradient>
            </defs>
            <!-- Soft pastel distant hills -->
            <path d="M-40 610 Q240 470 540 555 T1140 520 T1500 575 L1500 920 L-40 920 Z" fill="url(#${id}_h1)"/>
            <!-- Mid hills -->
            <path d="M-40 665 Q340 540 720 620 T1500 605 L1500 920 L-40 920 Z" fill="url(#${id}_h2)"/>
            <!-- Left blooming sakura tree -->
            <g opacity="0.95">
              <path d="M115 700 C118 615, 112 565, 92 525 C128 552, 134 575, 142 595 C158 560, 186 535, 224 522 C196 555, 175 588, 162 630 L166 710 Z" fill="#6b3a3a"/>
              <circle cx="88" cy="510" r="68" fill="url(#${id}_blossom)"/>
              <circle cx="152" cy="482" r="76" fill="url(#${id}_blossom)"/>
              <circle cx="222" cy="515" r="62" fill="url(#${id}_blossom)"/>
              <circle cx="130" cy="542" r="54" fill="#fce7f3" opacity="0.88"/>
              <circle cx="195" cy="552" r="44" fill="#fbcfe8" opacity="0.85"/>
            </g>
            <!-- Right blooming sakura tree -->
            <g opacity="0.92">
              <path d="M1320 695 C1314 610, 1326 555, 1348 518 C1312 544, 1300 572, 1290 592 C1270 558, 1244 532, 1206 520 C1238 554, 1262 585, 1278 625 L1272 705 Z" fill="#6b3a3a"/>
              <circle cx="1352" cy="505" r="66" fill="url(#${id}_blossom)"/>
              <circle cx="1282" cy="476" r="78" fill="url(#${id}_blossom)"/>
              <circle cx="1212" cy="516" r="60" fill="url(#${id}_blossom)"/>
              <circle cx="1296" cy="538" r="50" fill="#fce7f3" opacity="0.86"/>
            </g>
            <!-- Foreground lush spring meadow -->
            <path d="M-40 735 Q360 660 760 725 T1500 710 L1500 920 L-40 920 Z" fill="url(#${id}_h3)"/>
          </svg>
        `;

      case 'autumn':
        return `
          <svg class="sky-scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_m1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fdba74"/>
                <stop offset="100%" stop-color="#ea580c"/>
              </linearGradient>
              <linearGradient id="${id}_m2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f59e0b"/>
                <stop offset="100%" stop-color="#b45309"/>
              </linearGradient>
              <linearGradient id="${id}_m3" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#d97706"/>
                <stop offset="100%" stop-color="#78350f"/>
              </linearGradient>
            </defs>
            <!-- Distant sunset hills -->
            <path d="M-40 595 Q280 465 600 560 T1240 500 T1500 570 L1500 920 L-40 920 Z" fill="url(#${id}_m1)" opacity="0.88"/>
            <!-- Mid amber hills -->
            <path d="M-40 665 Q380 545 780 625 T1500 595 L1500 920 L-40 920 Z" fill="url(#${id}_m2)"/>
            <!-- Left autumn maple grove -->
            <g>
              <rect x="98" y="595" width="16" height="105" rx="6" fill="#5c2d0c"/>
              <rect x="192" y="610" width="14" height="90" rx="5" fill="#5c2d0c"/>
              <circle cx="106" cy="555" r="64" fill="#dc2626"/>
              <circle cx="64" cy="580" r="46" fill="#ea580c"/>
              <circle cx="148" cy="575" r="50" fill="#f59e0b"/>
              <circle cx="198" cy="575" r="52" fill="#ea580c"/>
              <circle cx="234" cy="596" r="38" fill="#fbbf24"/>
            </g>
            <!-- Right autumn grove -->
            <g>
              <rect x="1318" y="590" width="16" height="110" rx="6" fill="#5c2d0c"/>
              <rect x="1228" y="612" width="13" height="86" rx="5" fill="#5c2d0c"/>
              <circle cx="1326" cy="552" r="66" fill="#b91c1c"/>
              <circle cx="1280" cy="576" r="50" fill="#ea580c"/>
              <circle cx="1372" cy="580" r="48" fill="#f59e0b"/>
              <circle cx="1234" cy="582" r="46" fill="#d97706"/>
              <circle cx="1196" cy="602" r="36" fill="#fbbf24"/>
            </g>
            <!-- Foreground russet slope -->
            <path d="M-40 735 Q390 665 810 730 T1500 705 L1500 920 L-40 920 Z" fill="url(#${id}_m3)"/>
          </svg>
        `;

      case 'winter':
        return `
          <svg class="sky-scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_pk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="55%" stop-color="#cbd5e1"/>
                <stop offset="100%" stop-color="#94a3b8"/>
              </linearGradient>
              <linearGradient id="${id}_sn1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f8fafc"/>
                <stop offset="100%" stop-color="#bae6fd"/>
              </linearGradient>
              <linearGradient id="${id}_sn2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="100%" stop-color="#93c5fd"/>
              </linearGradient>
            </defs>
            <!-- Distant Alpine snow peaks -->
            <polygon points="-30,640 220,390 450,620" fill="url(#${id}_pk)"/>
            <polygon points="220,390 295,485 230,470 185,492 145,468" fill="#ffffff"/>
            <polygon points="290,635 580,355 870,635" fill="url(#${id}_pk)" opacity="0.95"/>
            <polygon points="580,355 675,470 610,455 560,485 495,455" fill="#ffffff"/>
            <polygon points="780,640 1070,380 1360,640" fill="url(#${id}_pk)"/>
            <polygon points="1070,380 1165,485 1098,465 1045,495 985,468" fill="#ffffff"/>
            <polygon points="1160,640 1370,445 1510,640" fill="url(#${id}_pk)" opacity="0.9"/>
            <!-- Mid snow hills -->
            <path d="M-40 655 Q340 560 720 635 T1500 615 L1500 920 L-40 920 Z" fill="url(#${id}_sn1)"/>
            <!-- Frosted pine trees left & right -->
            <g fill="#0f766e">
              <polygon points="90,545 48,655 132,655"/><polygon points="90,510 56,592 124,592"/><polygon points="90,482 66,542 114,542"/>
              <polygon points="168,575 134,668 202,668"/><polygon points="168,545 142,612 194,612"/>
              <polygon points="1340,540 1296,652 1384,652"/><polygon points="1340,505 1306,588 1374,588"/><polygon points="1340,476 1316,538 1364,538"/>
              <polygon points="1256,578 1222,668 1290,668"/><polygon points="1256,548 1230,614 1282,614"/>
            </g>
            <!-- Snow caps on pine tips -->
            <g fill="#ffffff" opacity="0.92">
              <polygon points="90,482 74,518 90,512 106,518"/>
              <polygon points="168,545 153,574 168,568 183,574"/>
              <polygon points="1340,476 1324,512 1340,506 1356,512"/>
              <polygon points="1256,548 1242,576 1256,570 1270,576"/>
            </g>
            <!-- Foreground snowdrift -->
            <path d="M-40 735 Q360 665 760 735 T1500 715 L1500 920 L-40 920 Z" fill="url(#${id}_sn2)"/>
          </svg>
        `;

      case 'mucangchai':
        return `
          <svg class="sky-scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_mntFar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.65"/>
                <stop offset="100%" stop-color="#93c5fd" stop-opacity="0.35"/>
              </linearGradient>
              <linearGradient id="${id}_mntMid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#4d7c0f" stop-opacity="0.72"/>
                <stop offset="100%" stop-color="#3f6212" stop-opacity="0.9"/>
              </linearGradient>
              <linearGradient id="${id}_goldA" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#fef08a"/>
                <stop offset="52%" stop-color="#eab308"/>
                <stop offset="100%" stop-color="#ca8a04"/>
              </linearGradient>
              <linearGradient id="${id}_goldB" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#fde047"/>
                <stop offset="60%" stop-color="#d97706"/>
                <stop offset="100%" stop-color="#854d0e"/>
              </linearGradient>
              <linearGradient id="${id}_greenGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#bef264"/>
                <stop offset="55%" stop-color="#84cc16"/>
                <stop offset="100%" stop-color="#4d7c0f"/>
              </linearGradient>
              <linearGradient id="${id}_mist" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.65"/>
                <stop offset="100%" stop-color="#fef9c3" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <!-- Distant Hoang Lien Son mountains -->
            <path d="M-40 530 L170 365 L370 485 L620 330 L880 475 L1140 350 L1370 465 L1500 410 L1500 920 L-40 920 Z" fill="url(#${id}_mntFar)"/>
            <path d="M-40 570 Q240 445 480 515 Q740 410 1020 500 Q1260 440 1500 520 L1500 920 L-40 920 Z" fill="url(#${id}_mntMid)"/>
            <!-- Valley morning mist ribbon -->
            <path d="M-40 525 Q360 490 720 530 T1500 510 L1500 615 L-40 615 Z" fill="url(#${id}_mist)"/>

            <!-- LEFT ICONIC ĐỒI MÂM XÔI (La Pán Tẩn Concentric Circular Terraced Hill) -->
            <g transform="translate(310, 665)">
              <!-- Outer to inner concentric terrace tiers -->
              <ellipse cx="0" cy="40" rx="430" ry="185" fill="#4d7c0f"/>
              <ellipse cx="0" cy="30" rx="400" ry="170" fill="url(#${id}_goldB)" stroke="#3f6212" stroke-width="5"/>
              <ellipse cx="0" cy="18" rx="355" ry="150" fill="url(#${id}_goldA)" stroke="#65a30d" stroke-width="4.5"/>
              <ellipse cx="0" cy="6" rx="308" ry="130" fill="url(#${id}_greenGold)" stroke="#4d7c0f" stroke-width="4.5"/>
              <ellipse cx="0" cy="-6" rx="260" ry="110" fill="url(#${id}_goldA)" stroke="#713f12" stroke-width="4"/>
              <ellipse cx="0" cy="-18" rx="212" ry="90" fill="url(#${id}_goldB)" stroke="#4d7c0f" stroke-width="4"/>
              <ellipse cx="0" cy="-30" rx="166" ry="70" fill="url(#${id}_goldA)" stroke="#65a30d" stroke-width="3.5"/>
              <ellipse cx="0" cy="-42" rx="122" ry="52" fill="url(#${id}_greenGold)" stroke="#4d7c0f" stroke-width="3.5"/>
              <ellipse cx="0" cy="-54" rx="82" ry="35" fill="#fef08a" stroke="#65a30d" stroke-width="3"/>
              <ellipse cx="0" cy="-64" rx="44" ry="19" fill="#84cc16" stroke="#3f6212" stroke-width="2.5"/>
              <!-- Iconic cluster of green trees crowning the summit of Đồi Mâm Xôi -->
              <circle cx="-12" cy="-76" r="14" fill="#15803d"/>
              <circle cx="6" cy="-80" r="16" fill="#166534"/>
              <circle cx="20" cy="-73" r="12" fill="#22c55e"/>
            </g>

            <!-- RIGHT ICONIC ĐỒI MÂM XÔI (Twin Golden Terraced Hill + Hmong Watch-Hut) -->
            <g transform="translate(1150, 685)">
              <ellipse cx="0" cy="42" rx="440" ry="188" fill="#3f6212"/>
              <ellipse cx="0" cy="30" rx="402" ry="170" fill="url(#${id}_goldA)" stroke="#4d7c0f" stroke-width="5"/>
              <ellipse cx="0" cy="18" rx="350" ry="148" fill="url(#${id}_greenGold)" stroke="#3f6212" stroke-width="4.5"/>
              <ellipse cx="0" cy="5" rx="298" ry="126" fill="url(#${id}_goldB)" stroke="#65a30d" stroke-width="4.5"/>
              <ellipse cx="0" cy="-8" rx="246" ry="104" fill="url(#${id}_goldA)" stroke="#713f12" stroke-width="4"/>
              <ellipse cx="0" cy="-20" rx="194" ry="82" fill="url(#${id}_goldB)" stroke="#4d7c0f" stroke-width="3.5"/>
              <ellipse cx="0" cy="-32" rx="144" ry="62" fill="url(#${id}_goldA)" stroke="#65a30d" stroke-width="3.5"/>
              <ellipse cx="0" cy="-44" rx="96" ry="42" fill="#fde047" stroke="#4d7c0f" stroke-width="3"/>
              <ellipse cx="0" cy="-54" rx="52" ry="22" fill="#a3e635" stroke="#3f6212" stroke-width="2.5"/>
              <!-- Tiny traditional wooden stilt watch-hut (chòi canh lúa) -->
              <g transform="translate(-8, -82)">
                <line x1="-10" y1="16" x2="-10" y2="28" stroke="#78350f" stroke-width="2.5"/>
                <line x1="10" y1="16" x2="10" y2="28" stroke="#78350f" stroke-width="2.5"/>
                <rect x="-12" y="8" width="24" height="10" fill="#92400e"/>
                <polygon points="-18,10 0,-4 18,10" fill="#713f12" stroke="#fef08a" stroke-width="0.9"/>
              </g>
            </g>

            <!-- Sweeping foreground terraced curves tying both hills together -->
            <path d="M-40 745 Q380 685 720 745 T1500 725 L1500 920 L-40 920 Z" fill="url(#${id}_goldA)" stroke="#4d7c0f" stroke-width="5"/>
            <path d="M-40 795 Q420 740 780 795 T1500 780 L1500 920 L-40 920 Z" fill="url(#${id}_goldB)" stroke="#65a30d" stroke-width="4"/>
            <path d="M-40 845 Q360 805 740 850 T1500 835 L1500 920 L-40 920 Z" fill="url(#${id}_greenGold)" stroke="#3f6212" stroke-width="4"/>
          </svg>
        `;

      case 'sahara':
        return `
          <svg class="sky-scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_mesa" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f97316" stop-opacity="0.55"/>
                <stop offset="100%" stop-color="#c2410c" stop-opacity="0.8"/>
              </linearGradient>
              <linearGradient id="${id}_dLight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fde68a"/>
                <stop offset="55%" stop-color="#fbbf24"/>
                <stop offset="100%" stop-color="#d97706"/>
              </linearGradient>
              <linearGradient id="${id}_dShade" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#d97706"/>
                <stop offset="100%" stop-color="#9a3412"/>
              </linearGradient>
              <linearGradient id="${id}_dFront" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f59e0b"/>
                <stop offset="65%" stop-color="#b45309"/>
                <stop offset="100%" stop-color="#7c2d12"/>
              </linearGradient>
              <linearGradient id="${id}_cac" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#4d7c0f"/>
                <stop offset="45%" stop-color="#16a34a"/>
                <stop offset="100%" stop-color="#14532d"/>
              </linearGradient>
            </defs>
            <!-- Distant desert mesas -->
            <path d="M-20 565 L120 565 L155 485 L295 485 L330 565 L980 565 L1020 495 L1185 495 L1220 565 L1460 565 L1460 720 L-20 720 Z" fill="url(#${id}_mesa)"/>

            <!-- Back sweeping sand dune (lit side + sharp crest shadow) -->
            <path d="M-40 620 Q280 485 610 585 Q980 470 1480 585 L1480 920 L-40 920 Z" fill="url(#${id}_dLight)"/>
            <path d="M275 538 Q420 565 610 585 L520 690 L215 685 Z" fill="url(#${id}_dShade)" opacity="0.52"/>
            <path d="M980 515 Q1180 555 1480 585 L1480 710 L920 695 Z" fill="url(#${id}_dShade)" opacity="0.46"/>

            <!-- Mid dramatic sharp-crested sand dunes -->
            <path d="M-40 690 Q240 555 560 655 Q890 545 1230 645 Q1360 615 1480 650 L1480 920 L-40 920 Z" fill="url(#${id}_dLight)"/>
            <!-- Sculpted shadow planes along crests -->
            <path d="M235 604 Q375 636 560 655 L460 795 L155 795 Z" fill="url(#${id}_dShade)" opacity="0.62"/>
            <path d="M895 595 Q1055 628 1230 645 L1145 795 L815 795 Z" fill="url(#${id}_dShade)" opacity="0.58"/>

            <!-- Iconic Saguaro Cacti on left & right dunes -->
            <!-- Left Tall Saguaro -->
            <g transform="translate(132, 560)">
              <rect x="-14" y="0" width="28" height="145" rx="14" fill="url(#${id}_cac)"/>
              <path d="M-12 68 L-34 68 Q-48 68 -48 54 L-48 26 Q-48 16 -38 16 Q-28 16 -28 26 L-28 50 L-12 50 Z" fill="url(#${id}_cac)"/>
              <path d="M12 88 L36 88 Q48 88 48 74 L48 42 Q48 32 38 32 Q28 32 28 42 L28 70 L12 70 Z" fill="url(#${id}_cac)"/>
              <line x1="-5" y1="12" x2="-5" y2="132" stroke="#86efac" stroke-width="2" opacity="0.4"/>
              <line x1="5" y1="12" x2="5" y2="132" stroke="#14532d" stroke-width="2" opacity="0.45"/>
              <!-- Tiny desert flower on tip -->
              <circle cx="0" cy="-2" r="5" fill="#fb7185"/><circle cx="0" cy="-2" r="2.2" fill="#fef08a"/>
            </g>
            <!-- Left Small Saguaro -->
            <g transform="translate(226, 616) scale(0.62)">
              <rect x="-14" y="0" width="28" height="125" rx="14" fill="url(#${id}_cac)"/>
              <path d="M12 62 L34 62 Q44 62 44 50 L44 26 Q44 18 35 18 Q26 18 26 26 L26 46 L12 46 Z" fill="url(#${id}_cac)"/>
              <circle cx="0" cy="-2" r="5" fill="#fde047"/>
            </g>
            <!-- Right Tall Saguaro -->
            <g transform="translate(1310, 552)">
              <rect x="-15" y="0" width="30" height="150" rx="15" fill="url(#${id}_cac)"/>
              <path d="M-13 82 L-38 82 Q-52 82 -52 68 L-52 34 Q-52 24 -42 24 Q-32 24 -32 34 L-32 64 L-13 64 Z" fill="url(#${id}_cac)"/>
              <path d="M13 58 L35 58 Q46 58 46 46 L46 20 Q46 11 37 11 Q28 11 28 20 L28 42 L13 42 Z" fill="url(#${id}_cac)"/>
              <line x1="-5" y1="12" x2="-5" y2="138" stroke="#86efac" stroke-width="2" opacity="0.38"/>
              <line x1="6" y1="12" x2="6" y2="138" stroke="#14532d" stroke-width="2" opacity="0.45"/>
              <circle cx="-42" cy="22" r="4.5" fill="#fb7185"/>
              <circle cx="0" cy="-2" r="5" fill="#fde047"/>
            </g>
            <!-- Right Small Cactus -->
            <g transform="translate(1214, 615) scale(0.58)">
              <rect x="-14" y="0" width="28" height="120" rx="14" fill="url(#${id}_cac)"/>
              <path d="M-12 58 L-34 58 Q-44 58 -44 46 L-44 24 Q-44 16 -35 16 Q-26 16 -26 24 L-26 42 L-12 42 Z" fill="url(#${id}_cac)"/>
            </g>

            <!-- Foreground warm sculpted sand dune -->
            <path d="M-40 755 Q340 680 760 750 T1500 725 L1500 920 L-40 920 Z" fill="url(#${id}_dFront)"/>
          </svg>
        `;

      case 'ocean':
        return `
          <svg class="sky-scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_water" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#a5f3fc"/>
                <stop offset="18%" stop-color="#38bdf8"/>
                <stop offset="48%" stop-color="#06b6d4"/>
                <stop offset="78%" stop-color="#0284c7"/>
                <stop offset="100%" stop-color="#0369a1"/>
              </linearGradient>
              <radialGradient id="${id}_sun" cx="50%" cy="0%" r="55%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.96"/>
                <stop offset="28%" stop-color="#e0f2fe" stop-opacity="0.66"/>
                <stop offset="65%" stop-color="#7dd3fc" stop-opacity="0.18"/>
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
              </radialGradient>
              <linearGradient id="${id}_ray" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.42"/>
                <stop offset="55%" stop-color="#bae6fd" stop-opacity="0.14"/>
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
              </linearGradient>
              <linearGradient id="${id}_arch" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#dbeafe"/>
                <stop offset="42%" stop-color="#93c5fd"/>
                <stop offset="78%" stop-color="#818cf8"/>
                <stop offset="100%" stop-color="#4f46e5"/>
              </linearGradient>
              <linearGradient id="${id}_rock" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#7dd3fc"/>
                <stop offset="42%" stop-color="#0284c7"/>
                <stop offset="100%" stop-color="#1e3a8a"/>
              </linearGradient>
              <linearGradient id="${id}_sandBack" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fdba74"/>
                <stop offset="55%" stop-color="#fb923c"/>
                <stop offset="100%" stop-color="#ea580c"/>
              </linearGradient>
              <linearGradient id="${id}_sandFront" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fef9c3"/>
                <stop offset="38%" stop-color="#fde047"/>
                <stop offset="78%" stop-color="#fbbf24"/>
                <stop offset="100%" stop-color="#f97316"/>
              </linearGradient>
              <linearGradient id="${id}_tubePurp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#d8b4fe"/>
                <stop offset="45%" stop-color="#9333ea"/>
                <stop offset="100%" stop-color="#581c87"/>
              </linearGradient>
            </defs>

            <!-- Bright tropical turquoise ocean depth -->
            <rect width="1440" height="900" fill="url(#${id}_water)"/>

            <!-- Layered translucent wavy water bands (Ref 2) -->
            <path d="M-20 0 L1460 0 L1460 145 Q1260 190 1080 140 T720 155 T360 140 T-20 160 Z" fill="#e0f2fe" opacity="0.24"/>
            <path d="M-20 120 Q180 175 380 130 T780 155 T1160 125 T1460 160 L1460 330 Q1240 285 1040 325 T640 300 T260 330 T-20 295 Z" fill="#7dd3fc" opacity="0.16"/>
            <path d="M-20 295 Q210 345 430 305 T860 330 T1240 295 T1460 325 L1460 510 Q1220 470 980 505 T540 485 T160 515 T-20 485 Z" fill="#22d3ee" opacity="0.14"/>

            <!-- Top-center radiant underwater sun burst & fan god rays (Ref 1 + Ref 2) -->
            <ellipse cx="720" cy="0" rx="440" ry="210" fill="url(#${id}_sun)"/>
            <polygon points="595,0 645,0 320,760 130,760" fill="url(#${id}_ray)"/>
            <polygon points="650,0 695,0 530,760 385,760" fill="url(#${id}_ray)"/>
            <polygon points="700,0 745,0 755,760 620,760" fill="url(#${id}_ray)"/>
            <polygon points="750,0 795,0 980,760 835,760" fill="url(#${id}_ray)"/>
            <polygon points="800,0 850,0 1265,760 1085,760" fill="url(#${id}_ray)"/>

            <!-- Schools of small teal silhouette fish (Ref 2) -->
            <g fill="#0e7490" opacity="0.46">
              <path d="M562 218 C572 208 586 210 594 218 C586 226 572 228 562 218 M564 218 L554 211 L554 225 Z"/>
              <path d="M608 196 C618 186 631 188 638 196 C631 204 618 206 608 196 M610 196 L601 189 L601 203 Z"/>
              <path d="M645 232 C654 223 666 225 672 232 C666 239 654 241 645 232 M647 232 L639 226 L639 238 Z"/>
              <path d="M582 252 C590 245 599 246 605 252 C599 258 590 259 582 252 M584 252 L577 247 L577 257 Z"/>
              <path d="M842 202 C832 192 818 194 810 202 C818 210 832 212 842 202 M840 202 L850 195 L850 209 Z"/>
              <path d="M882 236 C872 226 859 228 852 236 C859 244 872 246 882 236 M880 236 L889 229 L889 243 Z"/>
              <path d="M812 248 C804 240 793 242 787 248 C793 254 804 256 812 248 M810 248 L818 242 L818 254 Z"/>
              <path d="M262 276 C272 266 286 268 294 276 C286 284 272 286 262 276 M264 276 L254 269 L254 283 Z"/>
              <path d="M312 256 C321 247 333 249 340 256 C333 263 321 265 312 256 M314 256 L305 250 L305 262 Z"/>
              <path d="M1135 262 C1125 252 1111 254 1103 262 C1111 270 1125 272 1135 262 M1133 262 L1143 255 L1143 269 Z"/>
              <path d="M1185 294 C1176 285 1164 287 1157 294 C1164 301 1176 303 1185 294 M1183 294 L1192 288 L1192 300 Z"/>
            </g>

            <!-- Crisp rising bubbles -->
            <g fill="#ffffff">
              <circle cx="545" cy="155" r="7" fill="none" stroke="#e0f2fe" stroke-width="2" opacity="0.72"/>
              <circle cx="678" cy="115" r="10" opacity="0.28"/>
              <circle cx="678" cy="115" r="10" fill="none" stroke="#ffffff" stroke-width="1.6" opacity="0.65"/>
              <circle cx="772" cy="168" r="6" opacity="0.35"/>
              <circle cx="868" cy="132" r="12" opacity="0.22"/>
              <circle cx="868" cy="132" r="12" fill="none" stroke="#e0f2fe" stroke-width="1.8" opacity="0.68"/>
              <circle cx="630" cy="312" r="8" fill="none" stroke="#e0f2fe" stroke-width="1.8" opacity="0.62"/>
              <circle cx="410" cy="215" r="9" opacity="0.24"/>
              <circle cx="1045" cy="192" r="11" fill="none" stroke="#e0f2fe" stroke-width="1.8" opacity="0.6"/>
            </g>

            <!-- Distant underwater reef & kelp silhouettes (Ref 2) -->
            <path d="M-40 620 Q110 495 240 570 Q370 465 510 560 Q640 495 775 565 Q915 470 1075 555 Q1230 480 1480 580 L1480 920 L-40 920 Z" fill="#0284c7" opacity="0.46"/>
            <path d="M-40 680 Q155 565 310 645 Q470 545 640 635 Q810 555 985 640 Q1170 545 1480 650 L1480 920 L-40 920 Z" fill="#0891b2" opacity="0.44"/>

            <!-- Left Sculpted Lavender-Blue Stone Arch (Ref 1) -->
            <g transform="translate(210, 415)">
              <path d="M10 260 C14 190 16 115 26 78 C36 42 58 22 98 16 C132 12 158 26 168 48 C176 68 164 96 158 114 C186 102 214 96 238 106 C258 114 268 134 270 164 L272 260 L198 260 L194 178 C192 156 152 156 146 180 L142 260 Z" fill="url(#${id}_arch)"/>
              <path d="M44 46 C64 26 106 18 136 22 C132 54 128 84 114 98 C86 102 58 98 38 86 Z" fill="#eff6ff" opacity="0.56"/>
              <path d="M164 116 C192 104 222 102 246 114 L254 134 C224 138 194 140 168 134 Z" fill="#eff6ff" opacity="0.48"/>
              <path d="M142 260 L146 180 C152 156 192 156 194 178 L198 260 Z" fill="#0284c7" opacity="0.68"/>
            </g>

            <!-- Right Terraced Coral Boulder + Orange Stalks + Glowing Purple-Gold Tube Corals (Ref 1) -->
            <g transform="translate(975, 495)">
              <g stroke="#fb923c" stroke-width="6" stroke-linecap="round" fill="none">
                <path d="M92 66 Q76 32 62 18"/>
                <path d="M114 58 Q112 22 118 4"/>
                <path d="M134 62 Q144 30 158 18"/>
              </g>
              <circle cx="62" cy="18" r="8" fill="#fb7185"/>
              <circle cx="118" cy="4" r="9" fill="#f97316"/>
              <circle cx="158" cy="18" r="8" fill="#fb7185"/>
              <path d="M22 108 L64 62 L162 56 L220 96 L186 196 L52 196 Z" fill="url(#${id}_rock)"/>
              <path d="M64 62 L162 56 L204 88 L112 104 L42 96 Z" fill="#bae6fd" opacity="0.72"/>
              <rect x="-20" y="96" width="22" height="72" rx="11" fill="url(#${id}_tubePurp)"/>
              <ellipse cx="-9" cy="98" rx="9" ry="4.5" fill="#fde047"/>
              <rect x="8" y="80" width="24" height="88" rx="12" fill="url(#${id}_tubePurp)"/>
              <ellipse cx="20" cy="82" rx="10" ry="5" fill="#fde047"/>
              <rect x="38" y="102" width="20" height="66" rx="10" fill="url(#${id}_tubePurp)"/>
              <ellipse cx="48" cy="104" rx="8.5" ry="4.2" fill="#fde047"/>
            </g>

            <!-- Graceful branching yellow & purple staghorn corals (Ref 2) -->
            <g fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.92">
              <g stroke="#facc15">
                <path d="M525 745 C522 705 518 670 524 630" stroke-width="14"/>
                <path d="M520 698 C504 686 492 672 488 652" stroke-width="11"/>
                <path d="M522 670 C538 654 552 642 562 622" stroke-width="11"/>
                <path d="M524 714 C544 702 560 694 574 678" stroke-width="10"/>
              </g>
              <g stroke="#c084fc">
                <path d="M876 745 C872 702 868 668 876 626" stroke-width="14"/>
                <path d="M872 694 C854 680 842 666 838 646" stroke-width="11"/>
                <path d="M874 666 C892 652 908 638 916 618" stroke-width="11"/>
                <path d="M876 710 C898 698 914 688 928 672" stroke-width="10"/>
              </g>
            </g>

            <!-- Warm Peach-Coral Mid Seabed Hill (Ref 2) -->
            <path d="M-40 720 Q280 650 610 705 T1220 680 T1480 715 L1480 920 L-40 920 Z" fill="url(#${id}_sandBack)"/>

            <!-- Lush Multi-Blade Wavy Kelp Clusters (Ref 2) -->
            <g>
              <path d="M578 845 C556 792 566 738 584 686 C598 732 596 788 594 845 Z" fill="#15803d"/>
              <path d="M600 845 C592 786 608 732 618 674 C632 728 624 786 614 845 Z" fill="#22c55e"/>
              <path d="M618 845 C636 796 644 748 636 704 C622 746 612 794 608 845 Z" fill="#4ade80"/>
              <path d="M838 845 C818 794 828 740 844 686 C858 734 856 790 854 845 Z" fill="#15803d"/>
              <path d="M860 845 C852 786 868 730 878 676 C892 730 884 788 874 845 Z" fill="#22c55e"/>
              <path d="M878 845 C896 798 904 750 894 708 C880 750 872 796 868 845 Z" fill="#4ade80"/>
            </g>

            <!-- Foreground Sunlit Golden-Yellow & Peach Sand Shelf with Caustic Shimmer (Ref 1 + Ref 2) -->
            <path d="M-40 795 Q290 742 630 788 T1260 762 T1480 790 L1480 920 L-40 920 Z" fill="url(#${id}_sandFront)"/>
            <path d="M80 822 Q290 785 520 820 T960 812 T1360 822" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.38"/>
            <ellipse cx="660" cy="842" rx="140" ry="22" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.3"/>

            <!-- Ribbed Purple-Gold Fringed Tube Anemones in foreground center (Ref 2) -->
            <g transform="translate(674, 792)">
              <!-- Left dome -->
              <ellipse cx="18" cy="24" rx="16" ry="7" fill="#fde047"/>
              <circle cx="8" cy="21" r="4" fill="#fef08a"/><circle cx="15" cy="19" r="4.5" fill="#fde047"/><circle cx="22" cy="19" r="4.5" fill="#fef08a"/><circle cx="28" cy="21" r="4" fill="#fde047"/>
              <path d="M2 26 C0 42 2 56 18 58 C34 56 36 42 34 26 Z" fill="#8b5cf6"/>
              <path d="M5 35 Q18 39 31 35 M4 45 Q18 49 32 45" fill="none" stroke="#6d28d9" stroke-width="2.5" opacity="0.65"/>
              <!-- Center tall dome -->
              <ellipse cx="56" cy="14" rx="20" ry="8.5" fill="#fef08a"/>
              <circle cx="42" cy="11" r="4.8" fill="#fde047"/><circle cx="50" cy="8" r="5.2" fill="#fef08a"/><circle cx="59" cy="8" r="5.2" fill="#fde047"/><circle cx="68" cy="11" r="4.8" fill="#fef08a"/>
              <path d="M36 16 C33 38 35 58 56 60 C77 58 79 38 76 16 Z" fill="#a855f7"/>
              <path d="M39 28 Q56 33 73 28 M38 40 Q56 45 74 40 M40 50 Q56 54 72 50" fill="none" stroke="#7e22ce" stroke-width="2.8" opacity="0.62"/>
              <!-- Right dome -->
              <ellipse cx="92" cy="26" rx="16" ry="7" fill="#fde047"/>
              <circle cx="82" cy="23" r="4" fill="#fef08a"/><circle cx="89" cy="21" r="4.5" fill="#fde047"/><circle cx="96" cy="21" r="4.5" fill="#fef08a"/><circle cx="102" cy="23" r="4" fill="#fde047"/>
              <path d="M76 28 C74 44 76 58 92 60 C108 58 110 44 108 28 Z" fill="#7c3aed"/>
              <path d="M79 38 Q92 42 105 38 M79 48 Q92 52 105 48" fill="none" stroke="#5b21b6" stroke-width="2.5" opacity="0.65"/>
            </g>

            <!-- Soft-Arm Blue-Violet Spotted Starfish on sunlit sand (Ref 1) -->
            <g transform="translate(568, 836) rotate(-14)">
              <ellipse cx="3" cy="5" rx="20" ry="12" fill="#d97706" opacity="0.22"/>
              <path d="M0,-23 C4,-23 6,-11 9,-8 C13,-6 24,-8 24,-4 C24,0 13,4 12,8 C11,12 17,22 13,23 C9,25 3,15 0,15 C-3,15 -9,25 -13,23 C-17,22 -11,12 -12,8 C-13,4 -24,0 -24,-4 C-24,-8 -13,-6 -9,-8 C-6,-11 -4,-23 0,-23 Z" fill="#6366f1" stroke="#4338ca" stroke-width="1.3"/>
              <circle cx="0" cy="-1" r="2.8" fill="#e0e7ff"/>
              <circle cx="0" cy="-12" r="2.1" fill="#e0e7ff"/>
              <circle cx="11" cy="-3" r="1.9" fill="#e0e7ff"/>
              <circle cx="-11" cy="-3" r="1.9" fill="#e0e7ff"/>
              <circle cx="7" cy="11" r="1.9" fill="#e0e7ff"/>
              <circle cx="-7" cy="11" r="1.9" fill="#e0e7ff"/>
            </g>
          </svg>
        `;

      case 'moon':
        return `
          <svg class="sky-scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <defs>
              <radialGradient id="${id}_earthOcean" cx="62%" cy="38%" r="68%">
                <stop offset="0%" stop-color="#e0f2fe"/>
                <stop offset="22%" stop-color="#38bdf8"/>
                <stop offset="56%" stop-color="#1d4ed8"/>
                <stop offset="88%" stop-color="#1e3a8a"/>
                <stop offset="100%" stop-color="#060c1f"/>
              </radialGradient>
              <radialGradient id="${id}_earthHalo" cx="56%" cy="46%" r="52%">
                <stop offset="56%" stop-color="#60a5fa" stop-opacity="0.46"/>
                <stop offset="78%" stop-color="#38bdf8" stop-opacity="0.14"/>
                <stop offset="100%" stop-color="#02040a" stop-opacity="0"/>
              </radialGradient>
              <radialGradient id="${id}_earthNight" cx="22%" cy="54%" r="64%">
                <stop offset="0%" stop-color="#02040a" stop-opacity="0.96"/>
                <stop offset="52%" stop-color="#02040a" stop-opacity="0.65"/>
                <stop offset="82%" stop-color="#02040a" stop-opacity="0"/>
              </radialGradient>
              <clipPath id="${id}_earthClip">
                <circle cx="960" cy="195" r="126"/>
              </clipPath>
              <!-- Natural Sunlit Lunar Highlands & Mineral Regolith Gradients -->
              <linearGradient id="${id}_ridgeFar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#d1d5db"/>
                <stop offset="40%" stop-color="#6b7280"/>
                <stop offset="100%" stop-color="#1f242d"/>
              </linearGradient>
              <linearGradient id="${id}_ground" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#cbd5e1"/>
                <stop offset="24%" stop-color="#8b94a3"/>
                <stop offset="62%" stop-color="#4b5362"/>
                <stop offset="100%" stop-color="#1f242e"/>
              </linearGradient>
              <radialGradient id="${id}_domeGrad" cx="62%" cy="32%" r="68%">
                <stop offset="0%" stop-color="#cbd5e1"/>
                <stop offset="48%" stop-color="#6b7280"/>
                <stop offset="88%" stop-color="#272c35"/>
                <stop offset="100%" stop-color="#11141a"/>
              </radialGradient>
              <linearGradient id="${id}_airlock" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f1f5f9"/>
                <stop offset="48%" stop-color="#94a3b8"/>
                <stop offset="100%" stop-color="#1e293b"/>
              </linearGradient>
            </defs>

            <!-- Velvety Pitch-Black Deep Space Void & Crisp Pinpoint Starfield -->
            <rect width="1440" height="580" fill="#03050a"/>
            <g fill="#ffffff">
              <circle cx="72" cy="84" r="1.4" opacity="0.88"/><circle cx="164" cy="148" r="1.1" opacity="0.68"/>
              <circle cx="242" cy="64" r="1.8" opacity="0.92"/><circle cx="318" cy="196" r="1.2" opacity="0.72"/>
              <circle cx="425" cy="112" r="1.5" opacity="0.82"/><circle cx="512" cy="68" r="1" opacity="0.62"/>
              <circle cx="604" cy="168" r="1.6" opacity="0.86"/><circle cx="695" cy="92" r="1.3" opacity="0.78"/>
              <circle cx="778" cy="215" r="1.4" opacity="0.8"/><circle cx="1165" cy="78" r="1.8" opacity="0.9"/>
              <circle cx="1242" cy="158" r="1.2" opacity="0.72"/><circle cx="1312" cy="94" r="1.5" opacity="0.82"/>
              <circle cx="1386" cy="220" r="1.4" opacity="0.78"/><circle cx="145" cy="310" r="1.5" opacity="0.78"/>
              <circle cx="390" cy="285" r="1.1" opacity="0.68"/><circle cx="545" cy="260" r="1.7" opacity="0.84"/>
              <circle cx="735" cy="315" r="1.2" opacity="0.7"/><circle cx="1180" cy="290" r="1.5" opacity="0.8"/>
              <circle cx="1295" cy="340" r="1.2" opacity="0.72"/><circle cx="64" cy="390" r="1.3" opacity="0.74"/>
            </g>

            <!-- PHOTOREALISTIC EARTH HANGING IN PITCH-BLACK SPACE (Ref Image 2) -->
            <g>
              <circle cx="960" cy="195" r="164" fill="url(#${id}_earthHalo)"/>
              <g clip-path="url(#${id}_earthClip)">
                <circle cx="960" cy="195" r="126" fill="url(#${id}_earthOcean)"/>
                <!-- Organic Americas/Africa inspired Continents -->
                <path d="M936 112 Q974 96 1018 118 Q1036 146 1012 178 Q984 198 958 186 Q932 162 936 112 Z" fill="#4d7c0f" opacity="0.9"/>
                <path d="M956 124 Q982 118 996 142 Q980 162 954 152 Z" fill="#a3e635" opacity="0.58"/>
                <path d="M976 184 Q1022 178 1054 218 Q1058 268 1016 296 Q982 290 976 244 Z" fill="#15803d" opacity="0.9"/>
                <path d="M998 202 Q1026 206 1034 240 Q1016 258 996 244 Z" fill="#d97706" opacity="0.38"/>
                <ellipse cx="972" cy="76" rx="52" ry="18" fill="#f8fafc" opacity="0.84"/>
                <!-- Crisp Multi-Layer White Cloud Swirls -->
                <path d="M870 156 Q940 132 1015 162 T1098 152" stroke="#ffffff" stroke-width="14" stroke-linecap="round" fill="none" opacity="0.78"/>
                <path d="M888 214 Q968 194 1038 228 T1100 218" stroke="#ffffff" stroke-width="11" stroke-linecap="round" fill="none" opacity="0.68"/>
                <path d="M915 112 Q980 96 1054 122" stroke="#ffffff" stroke-width="8" stroke-linecap="round" fill="none" opacity="0.72"/>
                <path d="M930 264 Q995 250 1068 272" stroke="#ffffff" stroke-width="9" stroke-linecap="round" fill="none" opacity="0.62"/>
                <!-- Stark Night Terminator on Left Half (matching sunlight from right!) -->
                <circle cx="960" cy="195" r="126" fill="url(#${id}_earthNight)"/>
              </g>
              <!-- Bright Sunlit Cyan-White Limb on Right Arc -->
              <path d="M956 69 A126 126 0 0 1 1030 298" fill="none" stroke="#bae6fd" stroke-width="3.6" opacity="0.88"/>
            </g>

            <!-- Rugged Undulating Sunlit Lunar Horizon Ridge (natural craggy highlands, no triangles!) -->
            <path d="M-40 535 Q120 492 260 512 Q420 470 590 486 Q760 442 960 458 Q1140 422 1320 452 L1480 468 L1480 920 L-40 920 Z" fill="url(#${id}_ridgeFar)"/>
            <path d="M560 486 Q760 442 960 458 Q1140 422 1320 452 Q1150 456 970 484 Q780 476 560 486 Z" fill="#f1f5f9" opacity="0.58"/>
            <path d="M-40 562 Q360 516 760 540 T1500 520 L1500 920 L-40 920 Z" fill="url(#${id}_ground)"/>

            <!-- ESA 3D-Printed Regolith Lunar Dome Habitat (Left Horizon, Ref Image 2) -->
            <g transform="translate(215, 520)">
              <ellipse cx="-24" cy="76" rx="185" ry="30" fill="#03050a" opacity="0.62"/>
              <!-- Regolith-coated dome shell -->
              <path d="M-150 74 C-146 -18, -76 -74, 16 -70 C102 -66, 158 -6, 164 74 Z" fill="url(#${id}_domeGrad)"/>
              <!-- Observation cupola hatches with warm interior glow -->
              <g transform="translate(-86, -54) rotate(-18)">
                <polygon points="-24,14 -16,-6 16,-6 24,14" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
                <polygon points="-14,-6 -24,-22 4,-26 12,-6" fill="#e2e8f0"/>
              </g>
              <g transform="translate(24, -64) rotate(8)">
                <polygon points="-26,14 -18,-6 18,-6 26,14" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
                <rect x="-12" y="-2" width="24" height="9" rx="2" fill="#fef08a" opacity="0.72"/>
                <polygon points="-12,-6 -6,-26 22,-22 14,-6" fill="#f1f5f9"/>
              </g>
              <!-- Ribbed Metallic Cylindrical Airlock Tunnel -->
              <g transform="translate(148, 36)">
                <path d="M-58 -36 L14 -32 C38 -30, 50 -8, 50 18 C50 38, 38 44, 14 44 L-58 44 Z" fill="url(#${id}_airlock)" stroke="#334155" stroke-width="1.5"/>
                <ellipse cx="14" cy="6" rx="34" ry="38" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
                <ellipse cx="22" cy="6" rx="26" ry="34" fill="#e2e8f0"/>
                <!-- Airlock door & shadow -->
                <rect x="16" y="-8" width="18" height="36" rx="6" fill="#94a3b8" stroke="#475569" stroke-width="1.2"/>
                <rect x="23" y="2" width="5" height="9" rx="2" fill="#334155"/>
              </g>
            </g>

            <!-- Standing Astronaut with Long Harsh Shadow (Ref Image 2) -->
            <g transform="translate(650, 526)">
              <polygon points="-4,46 8,46 -120,56 -138,52" fill="#03050a" opacity="0.65"/>
              <rect x="6" y="4" width="9" height="20" rx="2" fill="#e2e8f0"/>
              <rect x="-5" y="10" width="12" height="18" rx="4" fill="#f8fafc"/>
              <circle cx="1" cy="5" r="6.5" fill="#f8fafc"/>
              <ellipse cx="-1" cy="5" rx="4.2" ry="3.2" fill="#1e293b"/>
              <line x1="-2" y1="27" x2="-4" y2="46" stroke="#e2e8f0" stroke-width="4.5" stroke-linecap="round"/>
              <line x1="4" y1="27" x2="6" y2="46" stroke="#cbd5e1" stroke-width="4.5" stroke-linecap="round"/>
            </g>

            <!-- Tracked Lunar Rover / Excavator on Right Slope (Ref Image 2) -->
            <g transform="translate(1220, 588)">
              <polygon points="-14,50 120,50 -190,66 -260,58" fill="#03050a" opacity="0.68"/>
              <!-- Articulated excavator arm -->
              <path d="M-20 14 L-68 -24 L-94 12 L-112 20" fill="none" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
              <polygon points="-118,12 -102,28 -126,32" fill="#94a3b8"/>
              <!-- Pressurized twin tanks -->
              <rect x="-6" y="-16" width="44" height="36" rx="12" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
              <rect x="42" y="-14" width="40" height="34" rx="11" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
              <!-- Caterpillar track base -->
              <rect x="-24" y="18" width="118" height="32" rx="16" fill="#1e293b" stroke="#94a3b8" stroke-width="3"/>
              <circle cx="-4" cy="34" r="10" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
              <circle cx="34" cy="34" r="10" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
              <circle cx="74" cy="34" r="10" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
            </g>
          </svg>
        `;

      case 'volcano':
        return `
          <svg class="sky-scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#1c1117"/>
                <stop offset="35%" stop-color="#451a1a"/>
                <stop offset="72%" stop-color="#9a3412"/>
                <stop offset="100%" stop-color="#ea580c"/>
              </linearGradient>
              <radialGradient id="${id}_glow" cx="50%" cy="62%" r="48%">
                <stop offset="0%" stop-color="#fde047" stop-opacity="0.72"/>
                <stop offset="45%" stop-color="#f97316" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="#7f1d1d" stop-opacity="0"/>
              </radialGradient>
              <linearGradient id="${id}_lava" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fef08a"/>
                <stop offset="40%" stop-color="#f97316"/>
                <stop offset="100%" stop-color="#dc2626"/>
              </linearGradient>
            </defs>
            <rect width="1440" height="900" fill="url(#${id}_sky)"/>
            <ellipse cx="720" cy="480" rx="580" ry="300" fill="url(#${id}_glow)"/>
            <g fill="#292524" opacity="0.52">
              <circle cx="690" cy="240" r="88"/><circle cx="760" cy="210" r="105"/><circle cx="840" cy="180" r="90"/>
              <circle cx="620" cy="285" r="72"/><circle cx="910" cy="215" r="76"/>
            </g>
            <path d="M-40 640 L180 460 L340 530 L560 400 L660 285 L780 285 L895 415 L1120 520 L1280 445 L1480 610 L1480 900 L-40 900 Z" fill="#29171c"/>
            <ellipse cx="720" cy="288" rx="64" ry="16" fill="#facc15"/>
            <path d="M694 292 Q676 390 642 478 T565 650 L602 655 Q668 500 704 395 L720 296 Z" fill="url(#${id}_lava)" opacity="0.92"/>
            <path d="M744 292 Q776 385 814 475 T892 645 L858 648 Q792 490 742 385 L728 296 Z" fill="url(#${id}_lava)" opacity="0.88"/>
            <path d="M-40 690 L220 565 L440 645 L720 590 L1020 650 L1260 555 L1480 675 L1480 900 L-40 900 Z" fill="#1c1418"/>
            <path d="M-40 760 Q360 715 740 765 T1480 735 L1480 900 L-40 900 Z" fill="#181115"/>
            <path d="M0 785 Q340 745 720 792 T1440 765" fill="none" stroke="url(#${id}_lava)" stroke-width="14" opacity="0.72"/>
            <g fill="#fef08a" opacity="0.85">
              <circle cx="540" cy="360" r="4"/><circle cx="640" cy="230" r="3.5"/><circle cx="790" cy="250" r="4.5"/>
              <circle cx="880" cy="330" r="3"/><circle cx="320" cy="440" r="3.2"/><circle cx="1110" cy="410" r="3.8"/>
            </g>
          </svg>
        `;

      case 'summer':
      default:
        return `
          <svg class="sky-scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_h1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#86efac"/>
                <stop offset="100%" stop-color="#4ade80"/>
              </linearGradient>
              <linearGradient id="${id}_h2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#4ade80"/>
                <stop offset="100%" stop-color="#22c55e"/>
              </linearGradient>
              <linearGradient id="${id}_h3" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#22c55e"/>
                <stop offset="100%" stop-color="#15803d"/>
              </linearGradient>
            </defs>
            <!-- Distant sunlit hills -->
            <path d="M-40 600 Q260 475 580 565 T1200 515 T1500 570 L1500 920 L-40 920 Z" fill="url(#${id}_h1)"/>
            <!-- Mid meadow hills -->
            <path d="M-40 665 Q360 545 760 630 T1500 600 L1500 920 L-40 920 Z" fill="url(#${id}_h2)"/>
            <!-- Rounded meadow trees left & right -->
            <g>
              <rect x="112" y="595" width="14" height="82" rx="5" fill="#92400e"/>
              <circle cx="119" cy="560" r="52" fill="#16a34a"/>
              <circle cx="88" cy="576" r="36" fill="#22c55e"/>
              <circle cx="148" cy="574" r="38" fill="#15803d"/>
              <circle cx="112" cy="542" r="24" fill="#4ade80" opacity="0.65"/>

              <rect x="1312" y="590" width="14" height="88" rx="5" fill="#92400e"/>
              <circle cx="1319" cy="555" r="56" fill="#16a34a"/>
              <circle cx="1282" cy="572" r="38" fill="#22c55e"/>
              <circle cx="1352" cy="572" r="40" fill="#15803d"/>
              <circle cx="1312" cy="536" r="26" fill="#4ade80" opacity="0.65"/>
            </g>
            <!-- Foreground rolling meadow -->
            <path d="M-40 735 Q360 665 760 735 T1500 715 L1500 920 L-40 920 Z" fill="url(#${id}_h3)"/>
          </svg>
        `;
    }
  }

  // ============================================================================
  // 2. INTEGRATED PLAYFIELD SURFACE BACKGROUND (inside .meadow-board)
  //    Replaces all 6 floating .flower-cluster emoji icons!
  //    viewBox="0 0 1200 700", preserveAspectRatio="xMidYMid slice"
  // ============================================================================
  function getBoardBackgroundSVG(seasonId = 'summer') {
    const id = nid(`board_${seasonId}`);
    switch (seasonId) {
      case 'spring':
        return `
          <svg class="board-scene-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#dcfce7"/>
                <stop offset="28%" stop-color="#86efac"/>
                <stop offset="72%" stop-color="#4ade80"/>
                <stop offset="100%" stop-color="#22c55e"/>
              </linearGradient>
              <radialGradient id="${id}_glow" cx="50%" cy="10%" r="65%">
                <stop offset="0%" stop-color="#fce7f3" stop-opacity="0.72"/>
                <stop offset="60%" stop-color="#fbcfe8" stop-opacity="0.16"/>
                <stop offset="100%" stop-color="#fbcfe8" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="1200" height="700" fill="url(#${id}_g)"/>
            <rect width="1200" height="700" fill="url(#${id}_glow)"/>
            <!-- Soft contoured spring lawn terraces -->
            <path d="M0 160 Q320 110 640 155 T1200 135 L1200 700 L0 700 Z" fill="#86efac" opacity="0.45"/>
            <path d="M0 365 Q360 315 720 370 T1200 345 L1200 700 L0 700 Z" fill="#4ade80" opacity="0.32"/>
            <path d="M0 555 Q340 515 740 565 T1200 540 L1200 700 L0 700 Z" fill="#16a34a" opacity="0.22"/>
            <!-- Subtle curved stepping stones along lower edge -->
            <g fill="#f1f5f9" opacity="0.28">
              <ellipse cx="145" cy="645" rx="34" ry="12" transform="rotate(-8 145 645)"/>
              <ellipse cx="222" cy="662" rx="28" ry="10" transform="rotate(5 222 662)"/>
              <ellipse cx="990" cy="656" rx="32" ry="11" transform="rotate(-6 990 656)"/>
              <ellipse cx="1062" cy="640" rx="26" ry="9" transform="rotate(8 1062 640)"/>
            </g>
            <!-- Overhanging cherry blossom branches framing top-left & top-right (safe for all viewports) -->
            <g opacity="0.88">
              <path d="M-10 35 Q125 52 245 24 Q315 8 380 22" stroke="#7c3a3a" stroke-width="8.5" stroke-linecap="round" fill="none"/>
              <path d="M185 36 Q240 62 295 70" stroke="#7c3a3a" stroke-width="4.8" stroke-linecap="round" fill="none"/>
              <circle cx="48" cy="24" r="30" fill="#fbcfe8"/><circle cx="115" cy="20" r="26" fill="#f9a8d4"/>
              <circle cx="195" cy="28" r="28" fill="#fce7f3"/><circle cx="265" cy="18" r="26" fill="#f472b6" opacity="0.82"/>
              <circle cx="328" cy="22" r="24" fill="#fbcfe8"/><circle cx="378" cy="24" r="19" fill="#fce7f3"/>
              <circle cx="272" cy="60" r="20" fill="#fbcfe8"/><circle cx="310" cy="66" r="15" fill="#f9a8d4"/>
            </g>
            <g opacity="0.88">
              <path d="M1210 38 Q1075 54 955 26 Q885 8 820 22" stroke="#7c3a3a" stroke-width="8.5" stroke-linecap="round" fill="none"/>
              <path d="M1015 38 Q960 64 905 72" stroke="#7c3a3a" stroke-width="4.8" stroke-linecap="round" fill="none"/>
              <circle cx="1152" cy="26" r="30" fill="#fbcfe8"/><circle cx="1085" cy="20" r="26" fill="#f9a8d4"/>
              <circle cx="1005" cy="28" r="28" fill="#fce7f3"/><circle cx="935" cy="18" r="26" fill="#f472b6" opacity="0.82"/>
              <circle cx="872" cy="22" r="24" fill="#fbcfe8"/><circle cx="822" cy="24" r="19" fill="#fce7f3"/>
              <circle cx="928" cy="60" r="20" fill="#fbcfe8"/><circle cx="890" cy="66" r="15" fill="#f9a8d4"/>
            </g>
            <!-- Soft fallen sakura petals scattered gently near board margins -->
            <g fill="#fbcfe8" opacity="0.72">
              <ellipse cx="260" cy="160" rx="7" ry="4" transform="rotate(28 260 160)"/>
              <ellipse cx="285" cy="445" rx="6" ry="3.5" transform="rotate(-22 285 445)"/>
              <ellipse cx="930" cy="185" rx="7" ry="4" transform="rotate(-35 930 185)"/>
              <ellipse cx="945" cy="495" rx="6" ry="3.5" transform="rotate(20 945 495)"/>
              <ellipse cx="380" cy="660" rx="6" ry="3.5" transform="rotate(14 380 660)"/>
              <ellipse cx="820" cy="668" rx="7" ry="4" transform="rotate(-16 820 668)"/>
            </g>
          </svg>
        `;

      case 'autumn':
        return `
          <svg class="board-scene-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fde68a"/>
                <stop offset="28%" stop-color="#f59e0b"/>
                <stop offset="72%" stop-color="#d97706"/>
                <stop offset="100%" stop-color="#92400e"/>
              </linearGradient>
              <linearGradient id="${id}_beam" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#fef3c7" stop-opacity="0.34"/>
                <stop offset="100%" stop-color="#fb923c" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <rect width="1200" height="700" fill="url(#${id}_g)"/>
            <!-- Golden-hour slanting sunbeams -->
            <polygon points="820,0 1040,0 560,700 300,700" fill="url(#${id}_beam)"/>
            <polygon points="1090,0 1200,0 880,700 720,700" fill="url(#${id}_beam)"/>
            <!-- Distant autumn maple treeline peeking across upper horizon (safe for all aspect ratios) -->
            <g opacity="0.65">
              <circle cx="245" cy="48" r="46" fill="#dc2626"/><circle cx="295" cy="54" r="38" fill="#ea580c"/>
              <circle cx="348" cy="62" r="32" fill="#f59e0b"/><circle cx="400" cy="70" r="28" fill="#d97706"/>
              <circle cx="955" cy="46" r="48" fill="#b91c1c"/><circle cx="902" cy="54" r="40" fill="#ea580c"/>
              <circle cx="848" cy="62" r="32" fill="#f59e0b"/><circle cx="798" cy="70" r="26" fill="#d97706"/>
            </g>
            <!-- Autumn canopy corners -->
            <g opacity="0.86">
              <circle cx="24" cy="18" r="56" fill="#dc2626"/>
              <circle cx="110" cy="14" r="48" fill="#ea580c"/>
              <circle cx="192" cy="12" r="42" fill="#b91c1c"/>
              <circle cx="272" cy="10" r="36" fill="#f59e0b"/>
              <circle cx="1176" cy="18" r="58" fill="#b91c1c"/>
              <circle cx="1090" cy="14" r="48" fill="#ea580c"/>
              <circle cx="1008" cy="12" r="42" fill="#dc2626"/>
              <circle cx="928" cy="10" r="36" fill="#f59e0b"/>
            </g>
            <!-- Rolling autumn clearing contours -->
            <path d="M0 118 Q340 78 680 120 T1200 100 L1200 700 L0 700 Z" fill="#f59e0b" opacity="0.52"/>
            <path d="M0 375 Q360 325 760 380 T1200 355 L1200 700 L0 700 Z" fill="#b45309" opacity="0.24"/>
            <path d="M0 565 Q360 525 780 570 T1200 545 L1200 700 L0 700 Z" fill="#78350f" opacity="0.22"/>
            <!-- Soft fallen leaf drifts along visible bottom margins -->
            <g opacity="0.54">
              <ellipse cx="290" cy="664" rx="46" ry="16" fill="#b91c1c"/>
              <ellipse cx="355" cy="676" rx="34" ry="12" fill="#ea580c"/>
              <ellipse cx="910" cy="666" rx="46" ry="16" fill="#9a3412"/>
              <ellipse cx="845" cy="676" rx="34" ry="12" fill="#dc2626"/>
            </g>
          </svg>
        `;

      case 'winter':
        return `
          <svg class="board-scene-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#bae6fd"/>
                <stop offset="22%" stop-color="#e0f2fe"/>
                <stop offset="68%" stop-color="#cbd5e1" stop-opacity="0.25"/>
                <stop offset="100%" stop-color="#93c5fd"/>
              </linearGradient>
              <linearGradient id="${id}_ice" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.72"/>
                <stop offset="50%" stop-color="#7dd3fc" stop-opacity="0.38"/>
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.22"/>
              </linearGradient>
            </defs>
            <rect width="1200" height="700" fill="#e0f2fe"/>
            <rect width="1200" height="700" fill="url(#${id}_g)"/>
            <!-- Distant snow-capped Alpine peaks along top horizon (visible on all aspect ratios) -->
            <g opacity="0.72">
              <polygon points="180,145 340,26 500,145" fill="#94a3b8"/>
              <polygon points="340,26 396,74 348,64 316,78 286,66" fill="#ffffff"/>
              <polygon points="410,145 600,16 790,145" fill="#cbd5e1"/>
              <polygon points="600,16 664,70 612,58 572,76 534,62" fill="#ffffff"/>
              <polygon points="710,145 875,28 1040,145" fill="#94a3b8"/>
              <polygon points="875,28 930,74 882,64 848,78 820,66" fill="#ffffff"/>
            </g>
            <!-- Snow-laden pine trees along visible horizon shoulders -->
            <g opacity="0.82">
              <polygon points="275,38 242,124 308,124" fill="#0f766e"/>
              <polygon points="275,38 258,72 275,65 292,72" fill="#ffffff"/>
              <polygon points="335,56 308,128 362,128" fill="#115e59"/>
              <polygon points="335,56 321,84 335,78 349,84" fill="#ffffff"/>
              <polygon points="925,38 892,124 958,124" fill="#0f766e"/>
              <polygon points="925,38 908,72 925,65 942,72" fill="#ffffff"/>
              <polygon points="865,56 838,128 892,128" fill="#115e59"/>
              <polygon points="865,56 851,84 865,78 879,84" fill="#ffffff"/>
            </g>
            <!-- Sculpted wind-swept snowdrift waves -->
            <path d="M0 142 Q310 92 620 148 T1200 126 L1200 700 L0 700 Z" fill="#f8fafc" opacity="0.92"/>
            <path d="M0 145 Q310 96 620 151 T1200 129" fill="none" stroke="#93c5fd" stroke-width="3" opacity="0.52"/>
            <path d="M0 365 Q340 310 700 370 T1200 340 L1200 700 L0 700 Z" fill="#e0f2fe" opacity="0.72"/>
            <path d="M0 369 Q340 314 700 374 T1200 344" fill="none" stroke="#7dd3fc" stroke-width="3" opacity="0.48"/>
            <path d="M0 560 Q360 510 760 565 T1200 535 L1200 700 L0 700 Z" fill="#bae6fd" opacity="0.55"/>
            <!-- Subtle frozen pond ice sheen -->
            <ellipse cx="835" cy="182" rx="108" ry="26" fill="url(#${id}_ice)" stroke="#ffffff" stroke-width="2" opacity="0.72"/>
            <!-- Crisp snow sparkle glints -->
            <g fill="#ffffff" opacity="0.9">
              <circle cx="240" cy="185" r="3"/><circle cx="520" cy="240" r="2.5"/>
              <circle cx="880" cy="215" r="3"/><circle cx="190" cy="490" r="2.8"/>
              <circle cx="1040" cy="520" r="3"/><circle cx="640" cy="630" r="2.5"/>
            </g>
          </svg>
        `;

      case 'mucangchai':
        return `
          <svg class="board-scene-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_skyStrip" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#bae6fd"/>
                <stop offset="60%" stop-color="#fef9c3"/>
                <stop offset="100%" stop-color="#fde047"/>
              </linearGradient>
              <linearGradient id="${id}_tierGold" x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stop-color="#fef08a"/>
                <stop offset="50%" stop-color="#eab308"/>
                <stop offset="100%" stop-color="#ca8a04"/>
              </linearGradient>
              <linearGradient id="${id}_tierWarm" x1="0" y1="0" x2="1" y2="0.5">
                <stop offset="0%" stop-color="#fde047"/>
                <stop offset="55%" stop-color="#d97706"/>
                <stop offset="100%" stop-color="#a16207"/>
              </linearGradient>
              <linearGradient id="${id}_tierGreen" x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stop-color="#bef264"/>
                <stop offset="55%" stop-color="#84cc16"/>
                <stop offset="100%" stop-color="#65a30d"/>
              </linearGradient>
            </defs>
            <!-- Bright sunlit highland sky strip at very top -->
            <rect width="1200" height="145" fill="url(#${id}_skyStrip)"/>
            <!-- Distant misty Northwest Vietnam mountain silhouettes -->
            <path d="M0 95 L165 32 L335 76 L540 20 L740 72 L960 24 L1145 70 L1200 52 L1200 160 L0 160 Z" fill="#65a30d" opacity="0.34"/>
            <path d="M0 112 Q220 55 460 95 Q740 48 1020 92 Q1120 74 1200 88 L1200 175 L0 175 Z" fill="#4d7c0f" opacity="0.44"/>

            <!-- HERO ĐỒI MÂM XÔI (Iconic concentric circular rice hill) peeking cleanly across upper arena -->
            <g transform="translate(600, 185)">
              <ellipse cx="0" cy="0" rx="340" ry="126" fill="url(#${id}_tierWarm)" stroke="#4d7c0f" stroke-width="5"/>
              <ellipse cx="0" cy="-12" rx="284" ry="104" fill="url(#${id}_tierGold)" stroke="#65a30d" stroke-width="4.5"/>
              <ellipse cx="0" cy="-24" rx="228" ry="84" fill="url(#${id}_tierGreen)" stroke="#4d7c0f" stroke-width="4"/>
              <ellipse cx="0" cy="-35" rx="174" ry="64" fill="url(#${id}_tierGold)" stroke="#713f12" stroke-width="3.5"/>
              <ellipse cx="0" cy="-46" rx="122" ry="45" fill="url(#${id}_tierWarm)" stroke="#4d7c0f" stroke-width="3"/>
              <ellipse cx="0" cy="-56" rx="74" ry="27" fill="#fef08a" stroke="#65a30d" stroke-width="2.5"/>
              <ellipse cx="0" cy="-64" rx="34" ry="13" fill="#84cc16" stroke="#3f6212" stroke-width="2"/>
              <!-- Tiny summit tree tuft on Đồi Mâm Xôi -->
              <circle cx="-8" cy="-73" r="9" fill="#15803d"/>
              <circle cx="4" cy="-76" r="10.5" fill="#166534"/>
              <circle cx="14" cy="-71" r="8" fill="#22c55e"/>
              <!-- Traditional wooden Hmong stilt watch-hut (chòi canh lúa) perched on right terrace shoulder -->
              <g transform="translate(218, -32)">
                <line x1="-9" y1="12" x2="-9" y2="23" stroke="#78350f" stroke-width="2.2"/>
                <line x1="9" y1="12" x2="9" y2="23" stroke="#78350f" stroke-width="2.2"/>
                <rect x="-11" y="5" width="22" height="9" fill="#92400e"/>
                <polygon points="-16,7 0,-5 16,7" fill="#713f12" stroke="#fef08a" stroke-width="0.9"/>
              </g>
            </g>

            <!-- Secondary left & right Mâm Xôi shoulders -->
            <g transform="translate(120, 210)">
              <ellipse cx="0" cy="0" rx="220" ry="92" fill="url(#${id}_tierGreen)" stroke="#4d7c0f" stroke-width="4.5"/>
              <ellipse cx="0" cy="-12" rx="164" ry="68" fill="url(#${id}_tierGold)" stroke="#65a30d" stroke-width="4"/>
              <ellipse cx="0" cy="-24" rx="112" ry="46" fill="url(#${id}_tierWarm)" stroke="#4d7c0f" stroke-width="3.5"/>
              <ellipse cx="0" cy="-34" rx="64" ry="26" fill="#fef08a" stroke="#65a30d" stroke-width="2.5"/>
            </g>
            <g transform="translate(1090, 212)">
              <ellipse cx="0" cy="0" rx="225" ry="94" fill="url(#${id}_tierGold)" stroke="#4d7c0f" stroke-width="4.5"/>
              <ellipse cx="0" cy="-12" rx="168" ry="70" fill="url(#${id}_tierGreen)" stroke="#3f6212" stroke-width="4"/>
              <ellipse cx="0" cy="-24" rx="114" ry="48" fill="url(#${id}_tierWarm)" stroke="#65a30d" stroke-width="3.5"/>
              <ellipse cx="0" cy="-34" rx="64" ry="27" fill="#fde047" stroke="#4d7c0f" stroke-width="2.5"/>
              <!-- Tiny wooden Hmong watch-hut on right ridge -->
              <g transform="translate(-8, -56)">
                <line x1="-8" y1="12" x2="-8" y2="21" stroke="#78350f" stroke-width="2"/>
                <line x1="8" y1="12" x2="8" y2="21" stroke="#78350f" stroke-width="2"/>
                <rect x="-10" y="6" width="20" height="8" fill="#92400e"/>
                <polygon points="-14,7 0,-4 14,7" fill="#713f12" stroke="#fef08a" stroke-width="0.8"/>
              </g>
            </g>

            <!-- Sweeping Terraced Rice Field Playfield Bands (flowing organic arcs) -->
            <path d="M-20 218 Q300 172 600 214 T1220 198 L1220 720 L-20 720 Z" fill="url(#${id}_tierGold)" stroke="#4d7c0f" stroke-width="5"/>
            <path d="M-20 286 Q340 240 650 284 T1220 264 L1220 720 L-20 720 Z" fill="url(#${id}_tierWarm)" stroke="#65a30d" stroke-width="4.5"/>
            <path d="M-20 356 Q290 315 620 358 T1220 338 L1220 720 L-20 720 Z" fill="url(#${id}_tierGold)" stroke="#4d7c0f" stroke-width="5"/>
            <path d="M-20 432 Q350 388 670 436 T1220 412 L1220 720 L-20 720 Z" fill="url(#${id}_tierGreen)" stroke="#3f6212" stroke-width="4.5"/>
            <path d="M-20 508 Q300 468 620 512 T1220 492 L1220 720 L-20 720 Z" fill="url(#${id}_tierGold)" stroke="#65a30d" stroke-width="5"/>
            <path d="M-20 588 Q360 548 690 594 T1220 572 L1220 720 L-20 720 Z" fill="url(#${id}_tierWarm)" stroke="#4d7c0f" stroke-width="5"/>
            <path d="M-20 656 Q310 626 640 662 T1220 644 L1220 720 L-20 720 Z" fill="url(#${id}_tierGreen)" stroke="#365314" stroke-width="4.5"/>

            <!-- Subtle water-glint highlights along terrace rims -->
            <g fill="none" stroke="#fef9c3" stroke-width="2" opacity="0.45">
              <path d="M40 223 Q300 180 580 218"/>
              <path d="M640 289 Q920 258 1170 270"/>
              <path d="M60 361 Q310 322 600 362"/>
              <path d="M690 441 Q950 412 1180 418"/>
              <path d="M80 513 Q320 476 610 516"/>
            </g>
          </svg>
        `;

      case 'sahara':
        return `
          <svg class="board-scene-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#38bdf8"/>
                <stop offset="48%" stop-color="#fdba74"/>
                <stop offset="100%" stop-color="#fde68a"/>
              </linearGradient>
              <linearGradient id="${id}_sandA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fde68a"/>
                <stop offset="50%" stop-color="#fbbf24"/>
                <stop offset="100%" stop-color="#d97706"/>
              </linearGradient>
              <linearGradient id="${id}_sandShade" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#d97706"/>
                <stop offset="100%" stop-color="#9a3412"/>
              </linearGradient>
              <linearGradient id="${id}_floor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fcd34d"/>
                <stop offset="45%" stop-color="#f59e0b"/>
                <stop offset="100%" stop-color="#b45309"/>
              </linearGradient>
              <linearGradient id="${id}_cac" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#65a30d"/>
                <stop offset="48%" stop-color="#16a34a"/>
                <stop offset="100%" stop-color="#14532d"/>
              </linearGradient>
            </defs>
            <!-- Hot desert horizon sky strip -->
            <rect width="1200" height="165" fill="url(#${id}_sky)"/>
            <!-- Blazing desert sun peeking top-right (inside safe center-right zone) -->
            <circle cx="885" cy="58" r="38" fill="#fffbeb" opacity="0.9"/>
            <circle cx="885" cy="58" r="64" fill="#fde047" opacity="0.28"/>
            <!-- Distant desert dunes with sharp ridge split -->
            <path d="M-20 150 Q210 62 460 128 Q740 52 1010 124 Q1120 96 1220 116 L1220 260 L-20 260 Z" fill="url(#${id}_sandA)"/>
            <path d="M210 92 Q325 112 460 128 L390 215 L155 215 Z" fill="url(#${id}_sandShade)" opacity="0.48"/>
            <path d="M745 84 Q870 108 1010 124 L945 215 L695 215 Z" fill="url(#${id}_sandShade)" opacity="0.45"/>

            <!-- Detailed Saguaro Cacti framing BOTH safe center-wide horizon AND outer wings -->
            <!-- Safe-zone Left Hero Saguaro -->
            <g transform="translate(278, 72)">
              <rect x="-11" y="0" width="22" height="108" rx="11" fill="url(#${id}_cac)"/>
              <path d="M-9 54 L-26 54 Q-36 54 -36 44 L-36 22 Q-36 14 -28 14 Q-20 14 -20 22 L-20 40 L-9 40 Z" fill="url(#${id}_cac)"/>
              <path d="M9 68 L28 68 Q38 68 38 56 L38 34 Q38 26 30 26 Q22 26 22 34 L22 54 L9 54 Z" fill="url(#${id}_cac)"/>
              <line x1="-4" y1="8" x2="-4" y2="98" stroke="#bbf7d0" stroke-width="1.6" opacity="0.45"/>
              <circle cx="0" cy="-2" r="4.5" fill="#fb7185"/><circle cx="0" cy="-2" r="2" fill="#fef08a"/>
            </g>
            <!-- Safe-zone Mid-Left Small Saguaro -->
            <g transform="translate(362, 100) scale(0.58)">
              <rect x="-11" y="0" width="22" height="96" rx="11" fill="url(#${id}_cac)"/>
              <path d="M9 50 L26 50 Q35 50 35 40 L35 20 Q35 12 27 12 Q19 12 19 20 L19 36 L9 36 Z" fill="url(#${id}_cac)"/>
            </g>
            <!-- Safe-zone Right Hero Saguaro -->
            <g transform="translate(918, 66)">
              <rect x="-12" y="0" width="24" height="114" rx="12" fill="url(#${id}_cac)"/>
              <path d="M-10 64 L-30 64 Q-40 64 -40 52 L-40 26 Q-40 18 -32 18 Q-24 18 -24 26 L-24 48 L-10 48 Z" fill="url(#${id}_cac)"/>
              <path d="M10 46 L28 46 Q38 46 38 36 L38 16 Q38 8 30 8 Q22 8 22 16 L22 32 L10 32 Z" fill="url(#${id}_cac)"/>
              <line x1="-4" y1="8" x2="-4" y2="104" stroke="#bbf7d0" stroke-width="1.6" opacity="0.42"/>
              <circle cx="-32" cy="16" r="4" fill="#fde047"/>
              <circle cx="0" cy="-2" r="4.5" fill="#fb7185"/>
            </g>
            <!-- Safe-zone Mid-Right Small Saguaro -->
            <g transform="translate(822, 98) scale(0.56)">
              <rect x="-11" y="0" width="22" height="96" rx="11" fill="url(#${id}_cac)"/>
              <path d="M-9 50 L-26 50 Q-35 50 -35 40 L-35 20 Q-35 12 -27 12 Q-19 12 -19 20 L-19 36 L-9 36 Z" fill="url(#${id}_cac)"/>
            </g>
            <!-- Outer-wing Cacti for widescreen desktop -->
            <g transform="translate(92, 84) scale(0.9)">
              <rect x="-11" y="0" width="22" height="106" rx="11" fill="url(#${id}_cac)"/>
              <path d="M9 56 L27 56 Q36 56 36 46 L36 24 Q36 16 28 16 Q20 16 20 24 L20 42 L9 42 Z" fill="url(#${id}_cac)"/>
            </g>
            <g transform="translate(1112, 80) scale(0.9)">
              <rect x="-11" y="0" width="22" height="106" rx="11" fill="url(#${id}_cac)"/>
              <path d="M-9 58 L-27 58 Q-36 58 -36 48 L-36 26 Q-36 18 -28 18 Q-20 18 -20 26 L-20 44 L-9 44 Z" fill="url(#${id}_cac)"/>
            </g>

            <!-- Sweeping Main Sand Arena Surface -->
            <path d="M-20 185 Q280 128 600 182 T1220 162 L1220 720 L-20 720 Z" fill="url(#${id}_floor)"/>
            <!-- Sculpted mid-board sand dune waves -->
            <path d="M-20 355 Q340 290 680 355 T1220 330 L1220 720 L-20 720 Z" fill="#f59e0b" opacity="0.42"/>
            <path d="M-20 535 Q310 475 660 540 T1220 510 L1220 720 L-20 720 Z" fill="#b45309" opacity="0.28"/>

            <!-- Wind-carved sand ripple lines across playfield -->
            <g fill="none" stroke="#fef3c7" stroke-width="2.2" opacity="0.34">
              <path d="M160 250 Q320 232 480 248 T840 242"/>
              <path d="M440 315 Q620 297 800 313 T1050 305"/>
              <path d="M210 445 Q400 425 580 445 T940 438"/>
              <path d="M320 605 Q540 584 760 605 T1040 595"/>
            </g>
            <g fill="none" stroke="#92400e" stroke-width="2" opacity="0.22">
              <path d="M164 254 Q324 236 484 252 T844 246"/>
              <path d="M214 449 Q404 429 584 449 T944 442"/>
              <path d="M324 609 Q544 588 764 609 T1044 599"/>
            </g>
            <!-- Small prickly-pear cactus & desert rock at visible bottom margins -->
            <g transform="translate(274, 650)">
              <ellipse cx="0" cy="18" rx="30" ry="11" fill="#92400e" opacity="0.42"/>
              <ellipse cx="-12" cy="4" rx="13" ry="16" transform="rotate(-18 -12 4)" fill="#16a34a"/>
              <ellipse cx="9" cy="6" rx="11" ry="15" transform="rotate(20 9 6)" fill="#15803d"/>
              <circle cx="-16" cy="-12" r="3.8" fill="#facc15"/>
            </g>
            <g transform="translate(932, 654)">
              <ellipse cx="0" cy="16" rx="32" ry="11" fill="#78350f" opacity="0.42"/>
              <path d="M-24 16 L-16 -6 L4 -12 L22 4 L26 16 Z" fill="#b45309"/>
              <path d="M-16 -6 L4 -12 L9 16 L-24 16 Z" fill="#d97706"/>
            </g>
          </svg>
        `;

      case 'ocean':
        return `
          <svg class="board-scene-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <!-- Bright tropical sunlit turquoise-cyan ocean water (Ref 1 + Ref 2) -->
              <linearGradient id="${id}_water" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#a5f3fc"/>
                <stop offset="14%" stop-color="#38bdf8"/>
                <stop offset="36%" stop-color="#06b6d4"/>
                <stop offset="56%" stop-color="#0284c7"/>
                <stop offset="100%" stop-color="#0369a1"/>
              </linearGradient>
              <radialGradient id="${id}_sun" cx="50%" cy="0%" r="48%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.96"/>
                <stop offset="28%" stop-color="#e0f2fe" stop-opacity="0.68"/>
                <stop offset="62%" stop-color="#7dd3fc" stop-opacity="0.22"/>
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
              </radialGradient>
              <linearGradient id="${id}_ray" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.44"/>
                <stop offset="55%" stop-color="#bae6fd" stop-opacity="0.16"/>
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
              </linearGradient>
              <!-- Sculpted Lavender-Blue Stone Arch & Terraced Aqua Boulder (Ref 1) -->
              <linearGradient id="${id}_arch" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#dbeafe"/>
                <stop offset="38%" stop-color="#a5b4fc"/>
                <stop offset="82%" stop-color="#6366f1"/>
                <stop offset="100%" stop-color="#4338ca"/>
              </linearGradient>
              <linearGradient id="${id}_rock" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#7dd3fc"/>
                <stop offset="40%" stop-color="#0284c7"/>
                <stop offset="100%" stop-color="#1e3a8a"/>
              </linearGradient>
              <!-- Glowing Purple-Gold Tube Coral & Blue Tube Cluster (Ref 1) -->
              <linearGradient id="${id}_tubePurp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#d8b4fe"/>
                <stop offset="48%" stop-color="#9333ea"/>
                <stop offset="100%" stop-color="#581c87"/>
              </linearGradient>
              <linearGradient id="${id}_tubeBlue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#7dd3fc"/>
                <stop offset="48%" stop-color="#0284c7"/>
                <stop offset="100%" stop-color="#1e40af"/>
              </linearGradient>
              <!-- Crisp Sunlit Peach-Coral & Golden-Yellow Sculpted Seabed Shelves (Ref 1 + Ref 2 — zero muddy blend!) -->
              <linearGradient id="${id}_sandPeach" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fed7aa"/>
                <stop offset="35%" stop-color="#fdba74"/>
                <stop offset="78%" stop-color="#fb923c"/>
                <stop offset="100%" stop-color="#ea580c"/>
              </linearGradient>
              <linearGradient id="${id}_sandMid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fef9c3"/>
                <stop offset="34%" stop-color="#fef08a"/>
                <stop offset="72%" stop-color="#fde047"/>
                <stop offset="100%" stop-color="#fbbf24"/>
              </linearGradient>
              <linearGradient id="${id}_sandSlab" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fefce8"/>
                <stop offset="45%" stop-color="#fef08a"/>
                <stop offset="86%" stop-color="#facc15"/>
                <stop offset="100%" stop-color="#f59e0b"/>
              </linearGradient>
            </defs>

            <!-- 1. Luminous Sunlit Tropical Ocean Water -->
            <rect width="1200" height="700" fill="url(#${id}_water)"/>

            <!-- Layered translucent wavy water bands (Ref 2) -->
            <path d="M0 0 L1200 0 L1200 68 Q1050 96 900 64 T600 72 T300 62 T0 76 Z" fill="#e0f2fe" opacity="0.34"/>
            <path d="M0 64 Q165 98 330 68 T660 82 T990 64 T1200 84 L1200 175 Q1020 145 850 172 T480 154 T160 178 T0 156 Z" fill="#7dd3fc" opacity="0.2"/>
            <path d="M0 164 Q200 198 400 168 T800 184 T1200 166 L1200 285 Q980 258 780 284 T380 264 T0 285 Z" fill="#22d3ee" opacity="0.16"/>

            <!-- 2. Top-Center Sun Burst & 7 Fan God Rays (Ref 1 + Ref 2) -->
            <ellipse cx="600" cy="-6" rx="310" ry="118" fill="url(#${id}_sun)"/>
            <polygon points="485,0 520,0 130,360 10,360" fill="url(#${id}_ray)"/>
            <polygon points="525,0 558,0 355,410 235,410" fill="url(#${id}_ray)"/>
            <polygon points="562,0 594,0 515,435 415,435" fill="url(#${id}_ray)"/>
            <polygon points="596,0 626,0 650,445 555,445" fill="url(#${id}_ray)"/>
            <polygon points="628,0 658,0 795,435 695,435" fill="url(#${id}_ray)"/>
            <polygon points="660,0 694,0 965,410 845,410" fill="url(#${id}_ray)"/>
            <polygon points="698,0 735,0 1190,360 1065,360" fill="url(#${id}_ray)"/>

            <!-- 3. Schools of Small Teal Silhouette Fish (Ref 2 — centered in mobile safe zone x=389..811 + desktop flanks) -->
            <g fill="#0e7490" opacity="0.48">
              <path d="M432 108 C441 100 453 101 460 108 C453 115 441 116 432 108 M434 108 L426 102 L426 114 Z"/>
              <path d="M472 92 C480 84 491 86 497 92 C491 98 480 100 472 92 M474 92 L466 87 L466 97 Z"/>
              <path d="M505 118 C513 111 524 112 530 118 C524 124 513 125 505 118 M507 118 L500 113 L500 123 Z"/>
              <path d="M454 134 C461 128 470 129 475 134 C470 139 461 140 454 134 M456 134 L450 130 L450 138 Z"/>
              <path d="M756 96 C747 88 735 90 728 96 C735 102 747 104 756 96 M754 96 L762 90 L762 102 Z"/>
              <path d="M782 124 C774 117 763 118 757 124 C763 130 774 131 782 124 M780 124 L788 118 L788 130 Z"/>
              <path d="M718 132 C710 126 700 127 695 132 C700 137 710 138 718 132 M716 132 L723 127 L723 137 Z"/>
              <path d="M168 138 C177 130 189 131 196 138 C189 145 177 146 168 138 M170 138 L161 132 L161 144 Z"/>
              <path d="M214 122 C222 115 233 116 239 122 C233 128 222 129 214 122 M216 122 L208 117 L208 127 Z"/>
              <path d="M244 150 C252 143 262 144 268 150 C262 156 252 157 244 150 M246 150 L238 145 L238 155 Z"/>
              <path d="M1018 114 C1009 106 997 108 990 114 C997 120 1009 122 1018 114 M1016 114 L1025 108 L1025 120 Z"/>
              <path d="M976 142 C968 135 957 136 951 142 C957 148 968 149 976 142 M974 142 L982 136 L982 148 Z"/>
              <path d="M1055 148 C1047 141 1037 142 1031 148 C1037 154 1047 155 1055 148 M1053 148 L1061 142 L1061 154 Z"/>
            </g>

            <!-- 4. Crisp Rising Bubbles (Ref 1 + Ref 2) -->
            <g>
              <circle cx="424" cy="64" r="6" fill="none" stroke="#ffffff" stroke-width="1.6" opacity="0.72"/>
              <circle cx="534" cy="48" r="8" fill="#ffffff" opacity="0.28"/>
              <circle cx="534" cy="48" r="8" fill="none" stroke="#e0f2fe" stroke-width="1.5" opacity="0.7"/>
              <circle cx="662" cy="86" r="10" fill="#ffffff" opacity="0.22"/>
              <circle cx="662" cy="86" r="10" fill="none" stroke="#ffffff" stroke-width="1.6" opacity="0.68"/>
              <circle cx="712" cy="144" r="7" fill="none" stroke="#e0f2fe" stroke-width="1.6" opacity="0.72"/>
              <circle cx="764" cy="54" r="9" fill="#ffffff" opacity="0.24"/>
              <circle cx="764" cy="54" r="9" fill="none" stroke="#ffffff" stroke-width="1.6" opacity="0.66"/>
              <circle cx="585" cy="176" r="5" fill="none" stroke="#ffffff" stroke-width="1.4" opacity="0.64"/>
              <circle cx="318" cy="88" r="8" fill="none" stroke="#e0f2fe" stroke-width="1.6" opacity="0.62"/>
              <circle cx="888" cy="76" r="11" fill="#ffffff" opacity="0.2"/>
              <circle cx="888" cy="76" r="11" fill="none" stroke="#e0f2fe" stroke-width="1.6" opacity="0.65"/>
              <circle cx="1095" cy="68" r="9" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.6"/>
            </g>

            <!-- 5. Distant Soft Blue-Teal Underwater Reef & Kelp Silhouettes (Ref 1 + Ref 2) -->
            <path d="M0 248 Q95 162 205 215 Q325 142 448 212 Q565 168 688 216 Q812 148 948 208 Q1075 135 1200 205 L1200 325 L0 325 Z" fill="#0284c7" opacity="0.42"/>
            <path d="M0 278 Q135 202 275 256 Q415 190 562 252 Q718 195 868 250 Q1030 185 1200 248 L1200 335 L0 335 Z" fill="#0891b2" opacity="0.38"/>

            <!-- 6. Midground Hero Landmarks (Ref 1 & Ref 2) -->
            <!-- Desktop Far-Left Graceful Yellow Staghorn Coral + Lush Multi-Blade Kelp Fan (Ref 2) -->
            <g transform="translate(88, 178)">
              <g fill="none" stroke="#facc15" stroke-linecap="round" stroke-linejoin="round">
                <path d="M62 128 C58 92 54 62 60 26" stroke-width="12"/>
                <path d="M58 88 C40 76 28 62 22 42" stroke-width="9.5"/>
                <path d="M59 62 C76 48 90 36 98 18" stroke-width="9.5"/>
                <path d="M62 102 C82 90 96 80 108 64" stroke-width="9"/>
                <path d="M36 66 C34 54 38 42 44 34" stroke-width="7"/>
              </g>
              <g fill="none" stroke="#fef08a" stroke-linecap="round" opacity="0.48" stroke-width="3">
                <path d="M59 84 C56 64 56 46 60 30"/>
                <path d="M64 58 C78 46 89 36 96 22"/>
              </g>
              <!-- Lush green kelp fan beside coral -->
              <path d="M138 134 C122 92 128 54 146 18 C156 54 156 92 152 134 Z" fill="#15803d"/>
              <path d="M158 134 C150 86 164 46 176 8 C188 48 180 90 172 134 Z" fill="#22c55e"/>
              <path d="M174 134 C190 96 196 62 188 28 C176 62 168 96 164 134 Z" fill="#4ade80"/>
            </g>

            <!-- Iconic Left Sculpted Lavender-Blue Stone Arch (Ref 1 — pulled into mobile safe zone x=389..811!) -->
            <g transform="translate(384, 134) scale(0.66)">
              <path d="M8 232 C12 168 14 102 24 68 C34 36 56 18 92 12 C122 8 148 22 156 42 C164 60 152 86 146 102 C172 90 198 86 220 96 C238 104 246 122 248 148 L250 232 L182 232 L178 158 C176 138 138 138 132 160 L128 232 Z" fill="url(#${id}_arch)"/>
              <path d="M40 40 C58 22 96 14 124 18 C120 48 116 74 104 88 C78 92 52 88 34 76 Z" fill="#eff6ff" opacity="0.6"/>
              <path d="M150 104 C176 92 204 90 226 102 L234 120 C206 124 178 126 154 120 Z" fill="#eff6ff" opacity="0.52"/>
              <path d="M128 232 L132 160 C138 138 176 138 178 158 L182 232 Z" fill="#0284c7" opacity="0.72"/>
              <!-- Olive-green sponge & magenta spotted mushroom corals at arch base (Ref 1) -->
              <g fill="#a3e635" opacity="0.9">
                <rect x="6" y="186" width="14" height="44" rx="7"/>
                <rect x="24" y="174" width="16" height="56" rx="8"/>
                <rect x="44" y="190" width="14" height="40" rx="7"/>
              </g>
              <g>
                <path d="M84 230 Q74 206 68 192 M86 230 Q94 202 102 188 M88 230 Q106 210 116 200" stroke="#db2777" stroke-width="7" stroke-linecap="round"/>
                <ellipse cx="66" cy="188" rx="16" ry="11" fill="#ec4899"/>
                <ellipse cx="102" cy="184" rx="18" ry="12" fill="#f472b6"/>
                <ellipse cx="118" cy="200" rx="14" ry="10" fill="#ec4899"/>
                <circle cx="62" cy="186" r="2.8" fill="#ffffff"/>
                <circle cx="72" cy="188" r="2.2" fill="#ffffff"/>
                <circle cx="98" cy="181" r="3" fill="#ffffff"/>
                <circle cx="108" cy="185" r="2.4" fill="#ffffff"/>
                <circle cx="118" cy="198" r="2.2" fill="#ffffff"/>
              </g>
            </g>

            <!-- Right Terraced Aqua Coral Boulder + Orange Stalks + Glowing Purple-Gold Tube Corals (Ref 1 — pulled into mobile safe zone!) -->
            <g transform="translate(668, 166) scale(0.68)">
              <g stroke="#fb923c" stroke-width="5.5" stroke-linecap="round" fill="none">
                <path d="M88 64 Q74 32 60 18"/>
                <path d="M110 56 Q108 22 114 4"/>
                <path d="M132 60 Q142 28 156 16"/>
              </g>
              <circle cx="60" cy="18" r="7.5" fill="#fb7185"/>
              <circle cx="114" cy="4" r="8.5" fill="#f97316"/>
              <circle cx="156" cy="16" r="7.5" fill="#fb7185"/>
              <path d="M18 106 L58 60 L156 54 L212 92 L180 188 L46 188 Z" fill="url(#${id}_rock)"/>
              <path d="M58 60 L156 54 L196 86 L108 102 L38 94 Z" fill="#bae6fd" opacity="0.74"/>
              <rect x="-24" y="96" width="22" height="76" rx="11" fill="url(#${id}_tubePurp)"/>
              <ellipse cx="-13" cy="98" rx="9" ry="4.5" fill="#fde047"/>
              <rect x="4" y="80" width="24" height="92" rx="12" fill="url(#${id}_tubePurp)"/>
              <ellipse cx="16" cy="82" rx="10" ry="5" fill="#fde047"/>
              <rect x="34" y="102" width="20" height="70" rx="10" fill="url(#${id}_tubePurp)"/>
              <ellipse cx="44" cy="104" rx="8.5" ry="4.2" fill="#fde047"/>
              <circle cx="-14" cy="70" r="8" fill="#ffffff" opacity="0.32" stroke="#e0f2fe" stroke-width="1.5"/>
              <circle cx="18" cy="54" r="10" fill="#ffffff" opacity="0.28" stroke="#ffffff" stroke-width="1.6"/>
              <circle cx="46" cy="76" r="6" fill="none" stroke="#e0f2fe" stroke-width="1.5" opacity="0.75"/>
            </g>

            <!-- Desktop Far-Right Graceful Purple & Yellow Staghorn Reef + Kelp (Ref 2) -->
            <g transform="translate(945, 184)">
              <g fill="none" stroke="#c084fc" stroke-linecap="round" stroke-linejoin="round">
                <path d="M58 124 C54 88 50 58 58 24" stroke-width="11.5"/>
                <path d="M54 84 C36 72 24 58 20 38" stroke-width="9"/>
                <path d="M56 58 C72 44 86 32 94 16" stroke-width="9"/>
                <path d="M58 98 C76 86 90 76 102 62" stroke-width="8.5"/>
              </g>
              <g fill="none" stroke="#facc15" stroke-linecap="round" stroke-linejoin="round">
                <path d="M138 124 C134 90 132 62 140 30" stroke-width="11"/>
                <path d="M135 84 C118 72 108 60 104 42" stroke-width="8.5"/>
                <path d="M137 60 C152 46 164 36 172 22" stroke-width="8.5"/>
                <path d="M138 96 C154 86 166 78 176 64" stroke-width="8"/>
              </g>
            </g>

            <!-- 7. Vibrant Sunlit Peach-Coral & Golden-Yellow Sculpted Seabed Playfield (Ref 1 + Ref 2) -->
            <!-- Crisp warm peach-coral back sand dune (Ref 2 — replaces muddy horizon strip!) -->
            <path d="M0 288 Q230 256 490 284 T980 272 T1200 286 L1200 700 L0 700 Z" fill="url(#${id}_sandPeach)"/>
            <path d="M0 291 Q230 259 490 287 T980 275 T1200 289" fill="none" stroke="#fef3c7" stroke-width="3" opacity="0.52"/>

            <!-- Main sunlit golden-yellow seabed plateau (high contrast for teal coral holes & critters!) -->
            <path d="M0 338 Q300 298 620 334 T1200 320 L1200 700 L0 700 Z" fill="url(#${id}_sandMid)"/>

            <!-- Sculpted Sunlit Sand Slabs with Warm Amber Under-Shadow (Ref 1) -->
            <path d="M-20 462 Q230 426 495 462 T980 446 T1220 472 L1220 486 Q980 460 495 476 T-20 476 Z" fill="#f59e0b" opacity="0.28"/>
            <path d="M-20 460 Q230 424 495 460 T980 444 T1220 470 L1220 700 L-20 700 Z" fill="url(#${id}_sandSlab)" opacity="0.86"/>
            <path d="M-20 578 Q270 542 590 580 T1140 558 L1220 574 L1220 588 Q1140 572 590 594 T-20 592 Z" fill="#ea580c" opacity="0.24"/>
            <path d="M-20 576 Q270 540 590 578 T1140 556 L1220 572 L1220 700 L-20 700 Z" fill="#fef08a" opacity="0.82"/>

            <!-- Shimmering Underwater Caustic Light Webs Across Sunlit Sand Shelves (Ref 1) -->
            <g fill="none" stroke="#ffffff" stroke-linecap="round">
              <path d="M60 374 Q190 348 320 374 T580 370 T840 374 T1120 366" stroke-width="2.6" opacity="0.42"/>
              <path d="M20 506 Q170 478 320 506 T620 502 T920 506 T1170 496" stroke-width="2.4" opacity="0.38"/>
              <path d="M360 412 Q465 392 560 420 Q650 442 755 418 Q845 398 920 422" stroke-width="2" opacity="0.3"/>
              <path d="M405 436 Q485 454 575 432 Q670 408 770 440" stroke-width="2" opacity="0.28"/>
              <path d="M430 604 Q535 584 635 610 Q725 630 825 602" stroke-width="2.2" opacity="0.34"/>
              <path d="M465 628 Q565 646 665 622 Q745 604 805 624" stroke-width="1.8" opacity="0.28"/>
              <ellipse cx="220" cy="548" rx="88" ry="16" stroke-width="2" opacity="0.26"/>
              <ellipse cx="975" cy="542" rx="92" ry="17" stroke-width="2" opacity="0.26"/>
            </g>

            <!-- 8. Foreground Reef Botanical Accents (organic branching corals, ruffled sea lettuce, kelp & starfish) -->
            <!-- Soft-Arm Blue-Violet Spotted Starfish on sunlit bottom-left sand shelf (Ref 1 — mobile & desktop) -->
            <g transform="translate(454, 650) rotate(-14)">
              <ellipse cx="3" cy="5" rx="20" ry="11" fill="#d97706" opacity="0.24"/>
              <path d="M0,-23 C4,-23 6,-11 9,-8 C13,-6 24,-8 24,-4 C24,0 13,4 12,8 C11,12 17,22 13,23 C9,25 3,15 0,15 C-3,15 -9,25 -13,23 C-17,22 -11,12 -12,8 C-13,4 -24,0 -24,-4 C-24,-8 -13,-6 -9,-8 C-6,-11 -4,-23 0,-23 Z" fill="#6366f1" stroke="#4338ca" stroke-width="1.3"/>
              <circle cx="0" cy="-1" r="2.7" fill="#e0e7ff"/>
              <circle cx="0" cy="-12" r="2" fill="#e0e7ff"/>
              <circle cx="11" cy="-3" r="1.9" fill="#e0e7ff"/>
              <circle cx="-11" cy="-3" r="1.9" fill="#e0e7ff"/>
              <circle cx="7" cy="11" r="1.9" fill="#e0e7ff"/>
              <circle cx="-7" cy="11" r="1.9" fill="#e0e7ff"/>
            </g>

            <!-- Ribbed Purple-Gold Fringed Tube Anemones centered along bottom lip (Ref 2 — mobile & desktop) -->
            <g transform="translate(550, 646)">
              <!-- Left dome -->
              <ellipse cx="16" cy="20" rx="14" ry="6" fill="#fde047"/>
              <circle cx="7" cy="18" r="3.5" fill="#fef08a"/><circle cx="13" cy="16" r="4" fill="#fde047"/><circle cx="20" cy="16" r="4" fill="#fef08a"/><circle cx="25" cy="18" r="3.5" fill="#fde047"/>
              <path d="M2 22 C0 38 2 52 16 54 C30 52 32 38 30 22 Z" fill="#8b5cf6"/>
              <path d="M5 31 Q16 35 27 31 M4 41 Q16 45 28 41" fill="none" stroke="#6d28d9" stroke-width="2.2" opacity="0.65"/>
              <!-- Center tall dome -->
              <ellipse cx="48" cy="10" rx="17" ry="7.2" fill="#fef08a"/>
              <circle cx="36" cy="8" r="4.2" fill="#fde047"/><circle cx="43" cy="5.5" r="4.5" fill="#fef08a"/><circle cx="52" cy="5.5" r="4.5" fill="#fde047"/><circle cx="60" cy="8" r="4.2" fill="#fef08a"/>
              <path d="M31 12 C28 34 30 52 48 54 C66 52 68 34 65 12 Z" fill="#a855f7"/>
              <path d="M34 24 Q48 29 62 24 M33 35 Q48 40 63 35 M35 45 Q48 49 61 45" fill="none" stroke="#7e22ce" stroke-width="2.5" opacity="0.62"/>
              <!-- Right dome -->
              <ellipse cx="79" cy="22" rx="14" ry="6" fill="#fde047"/>
              <circle cx="70" cy="20" r="3.5" fill="#fef08a"/><circle cx="76" cy="18" r="4" fill="#fde047"/><circle cx="83" cy="18" r="4" fill="#fef08a"/><circle cx="88" cy="20" r="3.5" fill="#fde047"/>
              <path d="M65 24 C63 40 65 52 79 54 C93 52 95 40 93 24 Z" fill="#7c3aed"/>
              <path d="M68 33 Q79 37 90 33 M68 43 Q79 47 90 43" fill="none" stroke="#5b21b6" stroke-width="2.2" opacity="0.65"/>
            </g>

            <!-- Multi-Blade Wavy Kelp & Ruffled Sea Lettuce + Branching Red Staghorn & Blue Tube Corals -->
            <g>
              <!-- Mobile-edge & desktop bottom-left wavy kelp fan -->
              <path d="M380 704 C366 666 372 634 388 602 C398 634 396 668 392 704 Z" fill="#15803d"/>
              <path d="M396 704 C390 662 402 628 412 598 C422 632 414 668 406 704 Z" fill="#22c55e"/>
              <path d="M408 704 C422 672 426 644 418 618 C408 646 402 674 398 704 Z" fill="#4ade80"/>
              <!-- Mobile-edge & desktop bottom-right wavy kelp fan -->
              <path d="M770 704 C756 664 764 630 780 598 C790 632 788 666 784 704 Z" fill="#15803d"/>
              <path d="M788 704 C782 660 794 626 804 596 C814 630 806 666 798 704 Z" fill="#22c55e"/>
              <path d="M800 704 C814 672 818 644 810 618 C800 646 794 674 790 704 Z" fill="#4ade80"/>

              <!-- Desktop far-left ruffled sea lettuce rosette (Ref 1) -->
              <g transform="translate(8, 608)">
                <path d="M8 98 C-4 72 4 42 22 30 C32 22 44 36 46 22 C54 6 72 10 78 26 C88 18 106 24 108 42 C122 48 124 72 114 98 Z" fill="#15803d"/>
                <path d="M22 98 C16 74 26 50 42 42 C50 38 58 48 64 36 C72 24 86 28 90 42 C102 38 112 48 112 66 L108 98 Z" fill="#22c55e"/>
                <path d="M40 98 C38 78 48 60 62 56 C70 54 78 62 84 52 C92 46 104 54 104 72 L100 98 Z" fill="#4ade80"/>
                <path d="M120 98 C114 78 122 58 136 52 C146 48 156 56 164 48 C176 46 184 62 180 98 Z" fill="#16a34a"/>
                <path d="M132 98 C128 82 138 66 150 64 C160 62 168 72 172 98 Z" fill="#86efac" opacity="0.72"/>
              </g>

              <!-- Desktop far-left graceful branching red staghorn coral (Ref 2) -->
              <g transform="translate(178, 586)" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <g stroke="#f43f5e">
                  <path d="M56 118 C52 84 48 56 54 20" stroke-width="11"/>
                  <path d="M52 82 C34 68 22 54 16 34" stroke-width="8.5"/>
                  <path d="M54 56 C72 42 86 30 94 12" stroke-width="8.5"/>
                  <path d="M56 94 C76 82 90 72 102 56" stroke-width="8"/>
                  <path d="M30 60 C28 48 32 36 38 28" stroke-width="6.5"/>
                </g>
                <g stroke="#fda4af" stroke-width="2.6" opacity="0.55">
                  <path d="M53 78 C50 58 50 40 54 24"/>
                  <path d="M58 52 C72 40 84 30 92 16"/>
                </g>
              </g>

              <!-- Desktop far-right graceful branching red staghorn coral + electric-blue tube coral cluster (Ref 1 + Ref 2) -->
              <g transform="translate(938, 592)" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <g stroke="#f43f5e">
                  <path d="M54 112 C50 80 46 54 52 20" stroke-width="10.5"/>
                  <path d="M50 78 C32 66 20 52 16 32" stroke-width="8"/>
                  <path d="M52 54 C68 40 82 28 90 12" stroke-width="8"/>
                  <path d="M54 90 C72 78 86 68 98 54" stroke-width="7.5"/>
                </g>
                <g stroke="#fda4af" stroke-width="2.4" opacity="0.55">
                  <path d="M51 74 C48 56 48 38 52 24"/>
                  <path d="M56 50 C70 38 80 28 88 16"/>
                </g>
              </g>
              <g transform="translate(1058, 606)">
                <rect x="0" y="34" width="22" height="64" rx="11" fill="url(#${id}_tubeBlue)"/>
                <ellipse cx="11" cy="36" rx="9" ry="4.5" fill="#bae6fd"/>
                <ellipse cx="11" cy="36" rx="4.5" ry="2.2" fill="#0369a1" opacity="0.7"/>
                <rect x="26" y="14" width="26" height="84" rx="13" fill="url(#${id}_tubeBlue)"/>
                <ellipse cx="39" cy="16" rx="11" ry="5.5" fill="#e0f2fe"/>
                <ellipse cx="39" cy="16" rx="5.5" ry="2.6" fill="#0369a1" opacity="0.7"/>
                <rect x="56" y="28" width="24" height="70" rx="12" fill="url(#${id}_tubeBlue)"/>
                <ellipse cx="68" cy="30" rx="10" ry="5" fill="#bae6fd"/>
                <ellipse cx="68" cy="30" rx="5" ry="2.4" fill="#0369a1" opacity="0.7"/>
                <rect x="84" y="42" width="20" height="56" rx="10" fill="url(#${id}_tubeBlue)"/>
                <ellipse cx="94" cy="44" rx="8.5" ry="4.2" fill="#e0f2fe"/>
                <ellipse cx="94" cy="44" rx="4.2" ry="2" fill="#0369a1" opacity="0.7"/>
              </g>
            </g>
          </svg>
        `;

      case 'moon':
        return `
          <svg class="board-scene-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <!-- Lightweight static lunar regolith pebble pattern (zero GPU feTurbulence filter cost on mobile) -->
              <pattern id="${id}_gritPat" width="64" height="64" patternUnits="userSpaceOnUse">
                <circle cx="9" cy="11" r="1.4" fill="#f8fafc" opacity="0.16"/>
                <circle cx="28" cy="7" r="1.1" fill="#0f172a" opacity="0.18"/>
                <circle cx="49" cy="16" r="1.8" fill="#cbd5e1" opacity="0.14"/>
                <circle cx="17" cy="31" r="1.5" fill="#1e293b" opacity="0.16"/>
                <circle cx="38" cy="27" r="1.2" fill="#e2e8f0" opacity="0.15"/>
                <circle cx="57" cy="36" r="1.3" fill="#0f172a" opacity="0.17"/>
                <circle cx="12" cy="52" r="1.7" fill="#94a3b8" opacity="0.14"/>
                <circle cx="33" cy="48" r="1.1" fill="#f8fafc" opacity="0.14"/>
                <circle cx="52" cy="56" r="1.5" fill="#1e293b" opacity="0.16"/>
              </pattern>
              <!-- Pitch-Black Deep Space Void (Ref Image 2) -->
              <linearGradient id="${id}_space" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#020308"/>
                <stop offset="72%" stop-color="#060810"/>
                <stop offset="100%" stop-color="#111622"/>
              </linearGradient>
              <!-- Photorealistic Earthrise Gradients (Lit from Right, Dark Shadow Crescent on Left) -->
              <radialGradient id="${id}_earthO" cx="64%" cy="38%" r="68%">
                <stop offset="0%" stop-color="#e0f2fe"/>
                <stop offset="24%" stop-color="#38bdf8"/>
                <stop offset="56%" stop-color="#1d4ed8"/>
                <stop offset="88%" stop-color="#1e3a8a"/>
                <stop offset="100%" stop-color="#060c1f"/>
              </radialGradient>
              <radialGradient id="${id}_earthHalo" cx="56%" cy="46%" r="52%">
                <stop offset="54%" stop-color="#60a5fa" stop-opacity="0.46"/>
                <stop offset="76%" stop-color="#38bdf8" stop-opacity="0.14"/>
                <stop offset="100%" stop-color="#020308" stop-opacity="0"/>
              </radialGradient>
              <radialGradient id="${id}_earthNight" cx="20%" cy="54%" r="62%">
                <stop offset="0%" stop-color="#020308" stop-opacity="0.96"/>
                <stop offset="50%" stop-color="#020308" stop-opacity="0.66"/>
                <stop offset="82%" stop-color="#020308" stop-opacity="0"/>
              </radialGradient>
              <clipPath id="${id}_eClip">
                <circle cx="775" cy="70" r="66"/>
              </clipPath>
              <!-- Sunlit Undulating Lunar Highlands & Mineral Basalt Regolith Floor (Ref Image 1 + 2) -->
              <linearGradient id="${id}_ridgeLit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#e5e7eb"/>
                <stop offset="42%" stop-color="#9ca3af"/>
                <stop offset="100%" stop-color="#3f4654"/>
              </linearGradient>
              <linearGradient id="${id}_regolith" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#d1d5db"/>
                <stop offset="14%" stop-color="#a1a8b5"/>
                <stop offset="46%" stop-color="#697180"/>
                <stop offset="78%" stop-color="#454c59"/>
                <stop offset="100%" stop-color="#2c313b"/>
              </linearGradient>
              <!-- ESA Regolith Habitat Dome Shading (Sun from Right) -->
              <radialGradient id="${id}_domeGrad" cx="66%" cy="32%" r="68%">
                <stop offset="0%" stop-color="#d1d5db"/>
                <stop offset="44%" stop-color="#78808e"/>
                <stop offset="82%" stop-color="#313640"/>
                <stop offset="100%" stop-color="#14171e"/>
              </radialGradient>
              <linearGradient id="${id}_airlock" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f8fafc"/>
                <stop offset="45%" stop-color="#94a3b8"/>
                <stop offset="100%" stop-color="#1e293b"/>
              </linearGradient>
              <!-- Mineral Mare Basalt & Warm Iron-Oxide Patches (Andrew McCarthy Mineral Moon) -->
              <radialGradient id="${id}_mareDark" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#262220" stop-opacity="0.46"/>
                <stop offset="60%" stop-color="#3a3330" stop-opacity="0.22"/>
                <stop offset="100%" stop-color="#3a3330" stop-opacity="0"/>
              </radialGradient>
              <radialGradient id="${id}_mareBlue" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#4e6782" stop-opacity="0.34"/>
                <stop offset="65%" stop-color="#647d96" stop-opacity="0.14"/>
                <stop offset="100%" stop-color="#647d96" stop-opacity="0"/>
              </radialGradient>
              <radialGradient id="${id}_tychoEjecta" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#f1f5f9" stop-opacity="0.3"/>
                <stop offset="48%" stop-color="#cbd5e1" stop-opacity="0.12"/>
                <stop offset="100%" stop-color="#cbd5e1" stop-opacity="0"/>
              </radialGradient>
              <!-- Realistic Opposite-Lit Background Crater Gradient -->
              <linearGradient id="${id}_bgCrat" x1="0.08" y1="0.45" x2="0.88" y2="0.55">
                <stop offset="0%" stop-color="#cbd5e1" stop-opacity="0.52"/>
                <stop offset="42%" stop-color="#334155" stop-opacity="0.62"/>
                <stop offset="100%" stop-color="#05070d" stop-opacity="0.72"/>
              </linearGradient>
            </defs>

            <!-- Velvety Pitch-Black Deep Space Sky above Horizon -->
            <rect width="1200" height="205" fill="url(#${id}_space)"/>
            <!-- Crisp Fine Pinpoint Starfield (true space look!) -->
            <g fill="#ffffff">
              <circle cx="88" cy="34" r="1.2" opacity="0.85"/><circle cx="174" cy="72" r="0.9" opacity="0.65"/>
              <circle cx="248" cy="24" r="1.4" opacity="0.9"/><circle cx="312" cy="58" r="1" opacity="0.72"/>
              <circle cx="384" cy="28" r="1.3" opacity="0.82"/><circle cx="456" cy="64" r="0.9" opacity="0.68"/>
              <circle cx="518" cy="20" r="1.5" opacity="0.9"/><circle cx="585" cy="52" r="1.1" opacity="0.75"/>
              <circle cx="642" cy="30" r="1.2" opacity="0.8"/><circle cx="678" cy="84" r="0.9" opacity="0.65"/>
              <circle cx="885" cy="26" r="1.4" opacity="0.88"/><circle cx="942" cy="62" r="1" opacity="0.72"/>
              <circle cx="1015" cy="36" r="1.3" opacity="0.82"/><circle cx="1095" cy="74" r="1.1" opacity="0.75"/>
              <circle cx="425" cy="88" r="0.9" opacity="0.65"/><circle cx="556" cy="94" r="1" opacity="0.7"/>
              <circle cx="912" cy="96" r="0.9" opacity="0.68"/><circle cx="272" cy="92" r="1" opacity="0.7"/>
            </g>

            <!-- PHOTOREALISTIC EARTH HANGING IN DEEP BLACK SPACE (Ref Image 2!) -->
            <g>
              <circle cx="775" cy="70" r="92" fill="url(#${id}_earthHalo)"/>
              <g clip-path="url(#${id}_eClip)">
                <circle cx="775" cy="70" r="66" fill="url(#${id}_earthO)"/>
                <!-- Organic Green & Ochre Continents -->
                <path d="M760 28 Q782 18 806 32 Q816 50 802 68 Q784 80 768 72 Q754 56 760 28 Z" fill="#4d7c0f" opacity="0.92"/>
                <path d="M772 34 Q788 30 796 46 Q784 58 768 50 Z" fill="#a3e635" opacity="0.55"/>
                <path d="M784 68 Q812 64 828 88 Q830 116 804 128 Q784 124 784 96 Z" fill="#15803d" opacity="0.9"/>
                <path d="M796 78 Q814 82 818 100 Q806 110 794 102 Z" fill="#d97706" opacity="0.36"/>
                <!-- Polar Ice Cap -->
                <ellipse cx="782" cy="8" rx="28" ry="10" fill="#f8fafc" opacity="0.85"/>
                <!-- Crisp Multi-Layer White Atmospheric Cloud Swirls -->
                <path d="M722 50 Q762 36 806 54 T852 48" stroke="#ffffff" stroke-width="7.2" stroke-linecap="round" fill="none" opacity="0.8"/>
                <path d="M732 82 Q776 70 816 90 T854 84" stroke="#ffffff" stroke-width="5.8" stroke-linecap="round" fill="none" opacity="0.68"/>
                <path d="M748 24 Q786 16 828 32" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" fill="none" opacity="0.72"/>
                <path d="M754 108 Q792 100 834 114" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" fill="none" opacity="0.62"/>
                <!-- Dramatic Dark Night Terminator on Left Crescent -->
                <circle cx="775" cy="70" r="66" fill="url(#${id}_earthNight)"/>
              </g>
              <!-- Thin Luminous Cyan-White Sunlit Atmospheric Rim on Right Side -->
              <path d="M774 4 A66 66 0 0 1 814 123" fill="none" stroke="#bae6fd" stroke-width="2.6" opacity="0.9"/>
            </g>

            <!-- Natural Undulating Sunlit Rocky Lunar Horizon Hills (Ref Image 2 — NO flat triangles!) -->
            <path d="M-20 158 Q160 134 340 148 Q520 120 700 132 Q860 104 1030 124 Q1125 114 1220 128 L1220 220 L-20 220 Z" fill="url(#${id}_ridgeLit)"/>
            <!-- Harsh Sunlit Rock Ridge Crests & Basalt Shadow Pocket along Horizon -->
            <path d="M510 136 Q690 118 860 112 Q960 108 1035 124 Q945 128 845 138 Q670 144 510 136 Z" fill="#f8fafc" opacity="0.68"/>
            <path d="M620 138 Q710 128 790 136 Q715 148 620 138 Z" fill="#1e293b" opacity="0.48"/>
            <path d="M905 126 Q985 116 1045 130 Q975 142 905 126 Z" fill="#1e293b" opacity="0.44"/>

            <!-- Main Ultra-Textured Mineral Lunar Surface (Combines Image 1 Mineral Palette + Image 2 Gravel) -->
            <g>
              <path d="M-20 164 Q420 138 780 152 Q1010 138 1220 156 L1220 720 L-20 720 Z" fill="url(#${id}_regolith)"/>
              <!-- Subtle Andrew McCarthy Mineral Moon Basalt & Titanium Patches -->
              <ellipse cx="380" cy="360" rx="260" ry="110" fill="url(#${id}_mareDark)"/>
              <ellipse cx="860" cy="490" rx="280" ry="125" fill="url(#${id}_mareDark)"/>
              <ellipse cx="670" cy="285" rx="220" ry="90" fill="url(#${id}_mareBlue)"/>
              <ellipse cx="470" cy="590" rx="240" ry="95" fill="url(#${id}_mareBlue)"/>
              <!-- Subtle Rolling Gravel Regolith Swales -->
              <path d="M-20 315 Q340 278 680 318 T1220 296 L1220 720 L-20 720 Z" fill="#374151" opacity="0.18"/>
              <path d="M-20 512 Q320 475 660 518 T1220 492 L1220 720 L-20 720 Z" fill="#1f242e" opacity="0.24"/>
              <path d="M-20 164 Q420 138 780 152 Q1010 138 1220 156 L1220 720 L-20 720 Z" fill="url(#${id}_gritPat)"/>
            </g>

            <!-- ESA 3D-Printed Regolith Lunar Dome Habitat + Metallic Airlock (Left Safe Zone, Ref Image 2!) -->
            <g transform="translate(328, 140) scale(0.56)">
              <!-- Deep directional ground shadow stretching left -->
              <ellipse cx="-26" cy="70" rx="175" ry="26" fill="#05070c" opacity="0.58"/>
              <!-- Regolith-coated habitat mound -->
              <path d="M-142 68 C-138 -18, -72 -70, 14 -66 C98 -62, 150 -4, 156 68 Z" fill="url(#${id}_domeGrad)"/>
              <!-- Left angled hatch -->
              <g transform="translate(-82, -50) rotate(-18)">
                <polygon points="-22,12 -15,-6 15,-6 22,12" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
                <polygon points="-13,-6 -22,-20 4,-24 11,-6" fill="#e2e8f0"/>
              </g>
              <!-- Top observation hatch with warm lit window -->
              <g transform="translate(22, -60) rotate(8)">
                <polygon points="-24,12 -16,-6 16,-6 24,12" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
                <rect x="-11" y="-2" width="22" height="8" rx="2" fill="#fef08a" opacity="0.82"/>
                <polygon points="-11,-6 -5,-24 20,-20 13,-6" fill="#f8fafc"/>
              </g>
              <!-- Ribbed Metallic Cylindrical Airlock Entrance -->
              <g transform="translate(140, 32)">
                <path d="M-54 -34 L12 -30 C34 -28, 46 -8, 46 16 C46 34, 34 40, 12 40 L-54 40 Z" fill="url(#${id}_airlock)" stroke="#334155" stroke-width="1.6"/>
                <!-- Ribbed metallic segments -->
                <path d="M-36 -33 L-36 40 M-20 -32 L-20 40 M-4 -31 L-4 40" stroke="#475569" stroke-width="1.6" opacity="0.55"/>
                <ellipse cx="14" cy="5" rx="31" ry="35" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
                <ellipse cx="21" cy="5" rx="24" ry="31" fill="#e2e8f0"/>
                <rect x="15" y="-8" width="16" height="33" rx="5" fill="#94a3b8" stroke="#475569" stroke-width="1.3"/>
                <rect x="21" y="2" width="4.5" height="8" rx="1.8" fill="#1e293b"/>
              </g>
            </g>

            <!-- Standing Astronaut with Backpack & Crisp Long Space Shadow (Center-Left Horizon, Ref Image 2!) -->
            <g transform="translate(555, 140) scale(0.76)">
              <polygon points="-4,44 8,44 -105,52 -120,48" fill="#05070c" opacity="0.58"/>
              <rect x="5" y="4" width="8.5" height="19" rx="2" fill="#e2e8f0"/>
              <rect x="-5" y="10" width="11" height="17" rx="4" fill="#f8fafc"/>
              <circle cx="0.5" cy="5" r="6" fill="#f8fafc"/>
              <ellipse cx="-1.5" cy="5" rx="3.8" ry="2.8" fill="#111827"/>
              <line x1="-2" y1="26" x2="-4" y2="44" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>
              <line x1="3.5" y1="26" x2="5.5" y2="44" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
            </g>

            <!-- Tracked Lunar Excavator / Rover + Long Shadow (Right Horizon, Ref Image 2!) -->
            <g transform="translate(888, 146) scale(0.54)">
              <polygon points="-14,48 110,48 -175,62 -235,54" fill="#05070c" opacity="0.56"/>
              <path d="M-20 14 L-66 -22 L-90 12 L-108 20" fill="none" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
              <polygon points="-114,12 -98,27 -122,30" fill="#94a3b8"/>
              <rect x="-6" y="-14" width="42" height="34" rx="11" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
              <rect x="40" y="-12" width="38" height="32" rx="10" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
              <rect x="-22" y="18" width="112" height="30" rx="15" fill="#1e293b" stroke="#94a3b8" stroke-width="3"/>
              <circle cx="-4" cy="33" r="9.5" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
              <circle cx="32" cy="33" r="9.5" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
              <circle cx="70" cy="33" r="9.5" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
            </g>

            <!-- Soft Tycho-Style Feathered Ejecta Splash & Opposite-Lit Background Craters (Ref Image 1) -->
            <ellipse cx="290" cy="272" rx="120" ry="42" fill="url(#${id}_tychoEjecta)"/>
            <ellipse cx="895" cy="548" rx="135" ry="46" fill="url(#${id}_tychoEjecta)"/>
            <g opacity="0.62">
              <ellipse cx="290" cy="272" rx="54" ry="16" fill="url(#${id}_bgCrat)"/>
              <path d="M240 270 C258 258, 322 258, 340 270" fill="none" stroke="#e2e8f0" stroke-width="1.8" opacity="0.6"/>
              <ellipse cx="905" cy="260" rx="62" ry="18" fill="url(#${id}_bgCrat)"/>
              <path d="M848 258 C868 245, 942 245, 962 258" fill="none" stroke="#e2e8f0" stroke-width="1.8" opacity="0.58"/>
              <ellipse cx="535" cy="638" rx="58" ry="16" fill="url(#${id}_bgCrat)"/>
              <path d="M482 636 C500 624, 570 624, 588 636" fill="none" stroke="#cbd5e1" stroke-width="1.8" opacity="0.52"/>
              <ellipse cx="895" cy="548" rx="64" ry="18" fill="url(#${id}_bgCrat)"/>
              <path d="M836 546 C856 534, 934 534, 954 546" fill="none" stroke="#cbd5e1" stroke-width="1.8" opacity="0.52"/>
            </g>

            <!-- Crisp Angular Lunar Rocks & Gravel Pebbles with Harsh Left-Cast Shadows (Ref Image 2!) -->
            <g>
              <!-- Perimeter boulders with long black shadows -->
              <polygon points="244,548 268,548 228,554 214,551" fill="#05070c" opacity="0.55"/>
              <polygon points="246,548 254,536 268,534 276,544 270,550" fill="#6b7280"/>
              <polygon points="254,536 268,534 276,544 264,544" fill="#f1f5f9" opacity="0.78"/>
              <polygon points="246,548 254,536 258,547" fill="#111827" opacity="0.72"/>

              <polygon points="908,402 932,402 890,408 878,405" fill="#05070c" opacity="0.52"/>
              <polygon points="910,402 918,391 932,389 940,398 934,404" fill="#6b7280"/>
              <polygon points="918,391 932,389 940,398 928,398" fill="#f1f5f9" opacity="0.78"/>
              <polygon points="910,402 918,391 922,401" fill="#111827" opacity="0.72"/>

              <polygon points="922,658 952,658 898,666 882,662" fill="#05070c" opacity="0.58"/>
              <polygon points="924,658 934,644 952,642 962,653 954,660" fill="#4b5563"/>
              <polygon points="934,644 952,642 962,653 946,653" fill="#e5e7eb" opacity="0.74"/>

              <!-- Fine scattered lunar gravel stones & micro-shadows across foreground edges -->
              <g fill="#0f172a" opacity="0.48">
                <ellipse cx="294" cy="616" rx="7" ry="2.2"/><ellipse cx="358" cy="672" rx="8" ry="2.4"/>
                <ellipse cx="640" cy="674" rx="9" ry="2.6"/><ellipse cx="786" cy="664" rx="7" ry="2.2"/>
                <ellipse cx="878" cy="640" rx="8" ry="2.4"/><ellipse cx="430" cy="230" rx="6" ry="1.8"/>
                <ellipse cx="745" cy="242" rx="7" ry="2"/>
              </g>
              <g fill="#cbd5e1" opacity="0.72">
                <ellipse cx="298" cy="615" rx="4.5" ry="2"/><ellipse cx="362" cy="671" rx="5" ry="2.2"/>
                <ellipse cx="644" cy="673" rx="5.5" ry="2.3"/><ellipse cx="790" cy="663" rx="4.5" ry="2"/>
                <ellipse cx="882" cy="639" rx="5" ry="2.2"/><ellipse cx="433" cy="229" rx="4" ry="1.6"/>
                <ellipse cx="749" cy="241" rx="4.5" ry="1.8"/>
              </g>
            </g>

            <!-- Crisp Astronaut Bootprint Trail curving along bottom-left dust -->
            <g fill="#111827" opacity="0.54">
              <g transform="translate(264, 662) rotate(-22)">
                <rect x="-8" y="-4" width="16" height="8" rx="4"/>
                <line x1="-4" y1="-4" x2="-4" y2="4" stroke="#9ca3af" stroke-width="1"/>
                <line x1="0" y1="-4" x2="0" y2="4" stroke="#9ca3af" stroke-width="1"/>
                <line x1="4" y1="-4" x2="4" y2="4" stroke="#9ca3af" stroke-width="1"/>
              </g>
              <g transform="translate(302, 644) rotate(-18)">
                <rect x="-8" y="-4" width="16" height="8" rx="4"/>
                <line x1="-4" y1="-4" x2="-4" y2="4" stroke="#9ca3af" stroke-width="1"/>
                <line x1="0" y1="-4" x2="0" y2="4" stroke="#9ca3af" stroke-width="1"/>
                <line x1="4" y1="-4" x2="4" y2="4" stroke="#9ca3af" stroke-width="1"/>
              </g>
              <g transform="translate(342, 654) rotate(-14)">
                <rect x="-8" y="-4" width="16" height="8" rx="4"/>
                <line x1="-4" y1="-4" x2="-4" y2="4" stroke="#9ca3af" stroke-width="1"/>
                <line x1="0" y1="-4" x2="0" y2="4" stroke="#9ca3af" stroke-width="1"/>
                <line x1="4" y1="-4" x2="4" y2="4" stroke="#9ca3af" stroke-width="1"/>
              </g>
              <g transform="translate(382, 638) rotate(-10)">
                <rect x="-8" y="-4" width="16" height="8" rx="4"/>
                <line x1="-4" y1="-4" x2="-4" y2="4" stroke="#9ca3af" stroke-width="1"/>
                <line x1="0" y1="-4" x2="0" y2="4" stroke="#9ca3af" stroke-width="1"/>
                <line x1="4" y1="-4" x2="4" y2="4" stroke="#9ca3af" stroke-width="1"/>
              </g>
              <g transform="translate(422, 650) rotate(-6)">
                <rect x="-8" y="-4" width="16" height="8" rx="4"/>
                <line x1="-4" y1="-4" x2="-4" y2="4" stroke="#9ca3af" stroke-width="1"/>
                <line x1="0" y1="-4" x2="0" y2="4" stroke="#9ca3af" stroke-width="1"/>
                <line x1="4" y1="-4" x2="4" y2="4" stroke="#9ca3af" stroke-width="1"/>
              </g>
            </g>
          </svg>
        `;

      case 'volcano':
        return `
          <svg class="board-scene-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#3b1616"/>
                <stop offset="32%" stop-color="#2c181a"/>
                <stop offset="68%" stop-color="#231418"/>
                <stop offset="100%" stop-color="#190e12"/>
              </linearGradient>
              <linearGradient id="${id}_lava" x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stop-color="#dc2626"/>
                <stop offset="35%" stop-color="#f97316"/>
                <stop offset="65%" stop-color="#fde047"/>
                <stop offset="100%" stop-color="#ea580c"/>
              </linearGradient>
              <radialGradient id="${id}_heat" cx="50%" cy="0%" r="72%">
                <stop offset="0%" stop-color="#f97316" stop-opacity="0.34"/>
                <stop offset="55%" stop-color="#dc2626" stop-opacity="0.14"/>
                <stop offset="100%" stop-color="#1c1917" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="1200" height="700" fill="url(#${id}_g)"/>
            <rect width="1200" height="700" fill="url(#${id}_heat)"/>
            <path d="M0 120 Q280 80 600 125 T1200 105 L1200 700 L0 700 Z" fill="#29161a" opacity="0.72"/>
            <path d="M0 335 Q330 285 680 345 T1200 310 L1200 700 L0 700 Z" fill="#1e1216" opacity="0.65"/>
            <path d="M0 535 Q360 490 740 545 T1200 515 L1200 700 L0 700 Z" fill="#160d11" opacity="0.6"/>
            <path d="M-20 155 Q210 115 390 195 T840 165 T1220 215" fill="none" stroke="#dc2626" stroke-width="26" stroke-linecap="round" opacity="0.32"/>
            <path d="M-20 155 Q210 115 390 195 T840 165 T1220 215" fill="none" stroke="url(#${id}_lava)" stroke-width="11" stroke-linecap="round" opacity="0.88"/>
            <path d="M-20 155 Q210 115 390 195 T840 165 T1220 215" fill="none" stroke="#fef9c3" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
            <path d="M-20 475 Q270 420 540 490 T1010 430 T1220 465" fill="none" stroke="#dc2626" stroke-width="28" stroke-linecap="round" opacity="0.32"/>
            <path d="M-20 475 Q270 420 540 490 T1010 430 T1220 465" fill="none" stroke="url(#${id}_lava)" stroke-width="12" stroke-linecap="round" opacity="0.86"/>
            <path d="M-20 475 Q270 420 540 490 T1010 430 T1220 465" fill="none" stroke="#fef9c3" stroke-width="3.2" stroke-linecap="round" opacity="0.78"/>
            <path d="M390 195 Q425 320 540 490" fill="none" stroke="url(#${id}_lava)" stroke-width="6.5" opacity="0.72"/>
            <path d="M840 165 Q910 300 1010 430" fill="none" stroke="url(#${id}_lava)" stroke-width="5.5" opacity="0.65"/>
            <g fill="#1c1917" stroke="#f97316" stroke-width="1.5" stroke-opacity="0.45">
              <polygon points="0,700 32,610 72,665 110,635 145,700"/>
              <polygon points="1200,700 1165,605 1122,662 1085,630 1050,700"/>
              <polygon points="0,0 70,0 38,54 0,72"/>
              <polygon points="1200,0 1125,0 1162,56 1200,74"/>
            </g>
          </svg>
        `;

      case 'summer':
      default:
        return `
          <svg class="board-scene-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#86efac"/>
                <stop offset="28%" stop-color="#4ade80"/>
                <stop offset="72%" stop-color="#22c55e"/>
                <stop offset="100%" stop-color="#15803d"/>
              </linearGradient>
              <linearGradient id="${id}_ray" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.32"/>
                <stop offset="100%" stop-color="#fef08a" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <rect width="1200" height="700" fill="url(#${id}_g)"/>
            <!-- Warm summer sunlight rays -->
            <polygon points="840,0 1120,0 640,700 320,700" fill="url(#${id}_ray)"/>
            <!-- Rolling contoured sunlit meadow waves -->
            <path d="M0 155 Q320 105 660 160 T1200 135 L1200 700 L0 700 Z" fill="#4ade80" opacity="0.42"/>
            <path d="M0 370 Q350 320 710 378 T1200 345 L1200 700 L0 700 Z" fill="#22c55e" opacity="0.34"/>
            <path d="M0 565 Q340 520 740 572 T1200 545 L1200 700 L0 700 Z" fill="#15803d" opacity="0.26"/>
            <!-- Subtle rustic wooden pasture fence along very top rim -->
            <g opacity="0.36" fill="#92400e">
              <rect x="0" y="18" width="1200" height="5" rx="2"/>
              <rect x="0" y="34" width="1200" height="5" rx="2"/>
              <rect x="44" y="6" width="11" height="44" rx="3"/>
              <rect x="194" y="6" width="11" height="44" rx="3"/>
              <rect x="344" y="6" width="11" height="44" rx="3"/>
              <rect x="844" y="6" width="11" height="44" rx="3"/>
              <rect x="994" y="6" width="11" height="44" rx="3"/>
              <rect x="1144" y="6" width="11" height="44" rx="3"/>
            </g>
            <!-- Soft meadow foliage accents tucked in corners -->
            <g opacity="0.44" fill="#15803d">
              <circle cx="24" cy="672" r="42"/><circle cx="72" cy="686" r="32"/>
              <circle cx="1176" cy="672" r="44"/><circle cx="1124" cy="686" r="32"/>
            </g>
          </svg>
        `;
    }
  }

  // ============================================================================
  // 3. SHOP BANNER MINI ILLUSTRATED POSTCARD (replaces emoji preview banner)
  //    viewBox="0 0 360 100"
  // ============================================================================
  function getShopBannerSVG(seasonId = 'summer') {
    const id = nid(`shop_${seasonId}`);
    switch (seasonId) {
      case 'spring':
        return `
          <svg class="season-banner-svg" viewBox="0 0 360 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f9a8d4"/>
                <stop offset="52%" stop-color="#fce7f3"/>
                <stop offset="100%" stop-color="#86efac"/>
              </linearGradient>
            </defs>
            <rect width="360" height="100" fill="url(#${id}_bg)"/>
            <circle cx="308" cy="24" r="15" fill="#fff1f2" opacity="0.9"/>
            <path d="M0 74 Q90 48 185 66 T360 60 L360 100 L0 100 Z" fill="#86efac"/>
            <path d="M0 84 Q120 68 235 84 T360 76 L360 100 L0 100 Z" fill="#22c55e"/>
            <!-- Sakura tree left -->
            <path d="M44 86 L44 54 L66 44" stroke="#7c3a3a" stroke-width="5" stroke-linecap="round" fill="none"/>
            <circle cx="34" cy="42" r="20" fill="#fbcfe8"/><circle cx="58" cy="36" r="22" fill="#f472b6" opacity="0.88"/>
            <circle cx="76" cy="48" r="16" fill="#fce7f3"/>
            <!-- Falling petals -->
            <g fill="#fbcfe8">
              <ellipse cx="145" cy="28" rx="4" ry="2.2" transform="rotate(24 145 28)"/>
              <ellipse cx="205" cy="40" rx="3.5" ry="2" transform="rotate(-18 205 40)"/>
              <ellipse cx="255" cy="22" rx="4" ry="2.2" transform="rotate(32 255 22)"/>
            </g>
          </svg>
        `;

      case 'autumn':
        return `
          <svg class="season-banner-svg" viewBox="0 0 360 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#ea580c"/>
                <stop offset="52%" stop-color="#fde68a"/>
                <stop offset="100%" stop-color="#b45309"/>
              </linearGradient>
            </defs>
            <rect width="360" height="100" fill="url(#${id}_bg)"/>
            <circle cx="298" cy="30" r="18" fill="#fef3c7" opacity="0.92"/>
            <path d="M0 70 Q105 44 215 66 T360 56 L360 100 L0 100 Z" fill="#d97706"/>
            <path d="M0 84 Q130 68 250 84 T360 76 L360 100 L0 100 Z" fill="#92400e"/>
            <rect x="44" y="60" width="6" height="28" fill="#5c2d0c"/>
            <circle cx="47" cy="46" r="20" fill="#dc2626"/>
            <circle cx="64" cy="54" r="15" fill="#f59e0b"/>
            <circle cx="30" cy="54" r="14" fill="#ea580c"/>
          </svg>
        `;

      case 'winter':
        return `
          <svg class="season-banner-svg" viewBox="0 0 360 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0284c7"/>
                <stop offset="55%" stop-color="#bae6fd"/>
                <stop offset="100%" stop-color="#e0f2fe"/>
              </linearGradient>
            </defs>
            <rect width="360" height="100" fill="url(#${id}_bg)"/>
            <polygon points="40,80 120,24 200,80" fill="#cbd5e1"/><polygon points="120,24 146,48 124,42 100,48" fill="#ffffff"/>
            <polygon points="155,80 250,18 345,80" fill="#94a3b8"/><polygon points="250,18 280,45 254,38 224,45" fill="#ffffff"/>
            <path d="M0 76 Q110 60 220 76 T360 68 L360 100 L0 100 Z" fill="#ffffff"/>
            <polygon points="44,44 28,82 60,82" fill="#0f766e"/><polygon points="44,44 36,60 44,56 52,60" fill="#ffffff"/>
            <polygon points="316,46 300,82 332,82" fill="#0f766e"/><polygon points="316,46 308,62 316,58 324,62" fill="#ffffff"/>
          </svg>
        `;

      case 'mucangchai':
        return `
          <svg class="season-banner-svg" viewBox="0 0 360 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#38bdf8"/>
                <stop offset="48%" stop-color="#fef9c3"/>
                <stop offset="100%" stop-color="#eab308"/>
              </linearGradient>
            </defs>
            <rect width="360" height="100" fill="url(#${id}_bg)"/>
            <path d="M0 54 L70 20 L145 46 L235 16 L310 44 L360 26 L360 100 L0 100 Z" fill="#65a30d" opacity="0.45"/>
            <!-- Mini Đồi Mâm Xôi -->
            <g transform="translate(180, 96)">
              <ellipse cx="0" cy="0" rx="160" ry="62" fill="#ca8a04" stroke="#4d7c0f" stroke-width="2.5"/>
              <ellipse cx="0" cy="-7" rx="132" ry="50" fill="#fde047" stroke="#65a30d" stroke-width="2.2"/>
              <ellipse cx="0" cy="-14" rx="104" ry="39" fill="#84cc16" stroke="#4d7c0f" stroke-width="2"/>
              <ellipse cx="0" cy="-21" rx="76" ry="28" fill="#eab308" stroke="#713f12" stroke-width="1.8"/>
              <ellipse cx="0" cy="-27" rx="48" ry="18" fill="#fef08a" stroke="#65a30d" stroke-width="1.5"/>
              <ellipse cx="0" cy="-32" rx="22" ry="8.5" fill="#84cc16"/>
              <circle cx="0" cy="-38" r="6" fill="#15803d"/>
            </g>
          </svg>
        `;

      case 'sahara':
        return `
          <svg class="season-banner-svg" viewBox="0 0 360 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0284c7"/>
                <stop offset="42%" stop-color="#fb923c"/>
                <stop offset="100%" stop-color="#fbbf24"/>
              </linearGradient>
            </defs>
            <rect width="360" height="100" fill="url(#${id}_bg)"/>
            <circle cx="294" cy="24" r="16" fill="#fffbeb"/>
            <path d="M0 68 Q95 36 185 60 Q275 34 360 58 L360 100 L0 100 Z" fill="#fde68a"/>
            <path d="M95 48 Q140 54 185 60 L165 92 L78 92 Z" fill="#d97706" opacity="0.55"/>
            <path d="M0 84 Q120 64 245 84 T360 76 L360 100 L0 100 Z" fill="#d97706"/>
            <!-- Mini Saguaro Cacti -->
            <g transform="translate(56, 38) scale(0.42)" fill="#15803d">
              <rect x="-12" y="0" width="24" height="115" rx="12"/>
              <path d="M-10 56 L-30 56 Q-40 56 -40 44 L-40 20 Q-40 12 -31 12 Q-22 12 -22 20 L-22 40 L-10 40 Z"/>
              <path d="M10 70 L30 70 Q40 70 40 58 L40 32 Q40 24 31 24 Q22 24 22 32 L22 54 L10 54 Z"/>
            </g>
            <g transform="translate(310, 46) scale(0.36)" fill="#166534">
              <rect x="-12" y="0" width="24" height="115" rx="12"/>
              <path d="M-10 58 L-30 58 Q-40 58 -40 46 L-40 24 Q-40 16 -31 16 Q-22 16 -22 24 L-22 42 L-10 42 Z"/>
            </g>
          </svg>
        `;

      case 'ocean':
        return `
          <svg class="season-banner-svg" viewBox="0 0 360 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#a5f3fc"/>
                <stop offset="32%" stop-color="#38bdf8"/>
                <stop offset="72%" stop-color="#06b6d4"/>
                <stop offset="100%" stop-color="#0284c7"/>
              </linearGradient>
              <radialGradient id="${id}_sun" cx="50%" cy="0%" r="55%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
                <stop offset="55%" stop-color="#bae6fd" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
              </radialGradient>
              <linearGradient id="${id}_sand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fef08a"/>
                <stop offset="55%" stop-color="#fdba74"/>
                <stop offset="100%" stop-color="#fb923c"/>
              </linearGradient>
            </defs>
            <rect width="360" height="100" fill="url(#${id}_bg)"/>
            <!-- Wavy turquoise water layers + centered sun burst & fan god rays -->
            <path d="M0 0 L360 0 L360 22 Q270 32 180 22 T0 24 Z" fill="#e0f2fe" opacity="0.3"/>
            <ellipse cx="180" cy="0" rx="105" ry="38" fill="url(#${id}_sun)"/>
            <polygon points="150,0 168,0 105,86 68,86" fill="#ffffff" opacity="0.26"/>
            <polygon points="172,0 190,0 202,86 164,86" fill="#ffffff" opacity="0.28"/>
            <polygon points="194,0 212,0 294,86 254,86" fill="#ffffff" opacity="0.24"/>

            <!-- Tiny teal silhouette fish -->
            <g fill="#0e7490" opacity="0.52">
              <path d="M122 30 C127 26 133 27 136 30 C133 33 127 34 122 30 M123 30 L119 27 L119 33 Z"/>
              <path d="M142 22 C146 19 151 20 154 22 C151 24 146 25 142 22 M143 22 L139 20 L139 24 Z"/>
              <path d="M234 26 C229 22 223 23 220 26 C223 29 229 30 234 26 M233 26 L237 23 L237 29 Z"/>
              <path d="M252 36 C248 33 243 34 240 36 C243 38 248 39 252 36 M251 36 L255 34 L255 38 Z"/>
            </g>

            <!-- Mini Sculpted Lavender-Blue Stone Arch (left) & Terraced Rock + Purple-Gold Tubes (right) -->
            <path d="M28 84 L32 42 L44 26 L68 24 L76 34 L72 52 L92 46 L104 56 L104 84 L82 84 L80 64 Q72 56 64 64 L62 84 Z" fill="#818cf8"/>
            <path d="M44 26 L68 24 L64 46 L38 48 Z" fill="#e0e7ff" opacity="0.6"/>
            <path d="M228 82 L242 54 L276 52 L292 66 L282 84 Z" fill="#0284c7"/>
            <path d="M242 54 L276 52 L286 64 L256 68 L236 65 Z" fill="#bae6fd" opacity="0.72"/>
            <rect x="214" y="58" width="9" height="24" rx="4.5" fill="#9333ea"/>
            <ellipse cx="218.5" cy="59" rx="3.8" ry="2" fill="#fde047"/>
            <rect x="225" y="52" width="10" height="30" rx="5" fill="#a855f7"/>
            <ellipse cx="230" cy="53" rx="4.2" ry="2.2" fill="#fde047"/>

            <!-- Warm sunlit golden-peach seabed shelf -->
            <path d="M0 74 Q100 60 205 74 T360 68 L360 100 L0 100 Z" fill="url(#${id}_sand)"/>
            <path d="M24 84 Q120 75 220 84 T345 80" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.38"/>

            <!-- Starfish, Magenta Mushroom, Green Kelp & Red/Blue Corals -->
            <g transform="translate(116, 86) scale(0.55) rotate(-14)">
              <polygon points="0,-16 5,-5 16,-4 7,3 10,14 0,8 -10,14 -7,3 -16,-4 -5,-5" fill="#6366f1"/>
              <circle cx="0" cy="-1" r="2" fill="#e0e7ff"/>
            </g>
            <ellipse cx="164" cy="78" rx="10" ry="6.5" fill="#ec4899"/>
            <circle cx="161" cy="77" r="1.4" fill="#ffffff"/>
            <circle cx="167" cy="78" r="1.3" fill="#ffffff"/>
            <path d="M188 100 Q180 82 190 66 Q198 80 195 100 Z" fill="#16a34a"/>
            <path d="M196 100 Q204 84 196 70 Q189 84 192 100 Z" fill="#4ade80"/>
            <path d="M294 98 C292 80 296 66 304 56 C308 52 312 56 310 66 C314 68 318 56 324 52 C328 50 330 58 326 70 C324 80 326 90 328 98 Z" fill="#f43f5e"/>
            <rect x="334" y="70" width="9" height="28" rx="4.5" fill="#0284c7"/>
            <ellipse cx="338.5" cy="71" rx="3.8" ry="2" fill="#bae6fd"/>
            <rect x="345" y="76" width="9" height="22" rx="4.5" fill="#38bdf8"/>
            <ellipse cx="349.5" cy="77" rx="3.8" ry="2" fill="#e0f2fe"/>

            <!-- Crisp bubbles -->
            <circle cx="160" cy="40" r="4" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.78"/>
            <circle cx="170" cy="26" r="2.5" fill="#ffffff" opacity="0.65"/>
            <circle cx="218" cy="44" r="3.5" fill="none" stroke="#e0f2fe" stroke-width="1.2" opacity="0.78"/>
            <circle cx="230" cy="36" r="2.8" fill="#ffffff" opacity="0.58"/>
          </svg>
        `;

      case 'moon':
        return `
          <svg class="season-banner-svg" viewBox="0 0 360 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#020308"/>
                <stop offset="56%" stop-color="#090d16"/>
                <stop offset="100%" stop-color="#2c313b"/>
              </linearGradient>
              <radialGradient id="${id}_eO" cx="62%" cy="38%" r="68%">
                <stop offset="0%" stop-color="#e0f2fe"/>
                <stop offset="30%" stop-color="#38bdf8"/>
                <stop offset="68%" stop-color="#1d4ed8"/>
                <stop offset="100%" stop-color="#060c1f"/>
              </radialGradient>
              <clipPath id="${id}_eC"><circle cx="255" cy="32" r="24"/></clipPath>
            </defs>
            <rect width="360" height="100" fill="url(#${id}_bg)"/>
            <g fill="#ffffff">
              <circle cx="34" cy="18" r="1.2"/><circle cx="88" cy="28" r="1"/>
              <circle cx="145" cy="16" r="1.3"/><circle cx="195" cy="24" r="1"/>
              <circle cx="328" cy="18" r="1.3"/>
            </g>
            <!-- Photorealistic Mini Earth in Pitch-Black Space -->
            <circle cx="255" cy="32" r="32" fill="#38bdf8" opacity="0.16"/>
            <g clip-path="url(#${id}_eC)">
              <circle cx="255" cy="32" r="24" fill="url(#${id}_eO)"/>
              <path d="M248 18 Q260 16 268 28 Q262 40 248 38 Z" fill="#4d7c0f" opacity="0.9"/>
              <path d="M256 36 Q268 35 274 48 Q262 56 254 48 Z" fill="#15803d" opacity="0.9"/>
              <path d="M234 26 Q256 18 280 28" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.78"/>
              <circle cx="238" cy="36" r="24" fill="#020308" opacity="0.72"/>
            </g>
            <path d="M254 8 A24 24 0 0 1 271 50" fill="none" stroke="#bae6fd" stroke-width="1.6"/>
            <!-- Sunlit undulating lunar ridge -->
            <path d="M0 68 Q120 56 220 62 Q295 52 360 60 L360 100 L0 100 Z" fill="#9ca3af"/>
            <path d="M0 74 Q180 64 360 72 L360 100 L0 100 Z" fill="#525b6b"/>
            <!-- Mini ESA Regolith Habitat Dome Left -->
            <g transform="translate(88, 66) scale(0.32)">
              <path d="M-120 56 C-116 -18, -56 -64, 14 -60 C84 -56, 130 -6, 136 56 Z" fill="#6b7280"/>
              <rect x="86" y="-4" width="66" height="58" rx="14" fill="#cbd5e1"/>
            </g>
            <!-- Sculpted Chiaroscuro Impact Crater Center-Right -->
            <g transform="translate(210, 86)">
              <path d="M-36 1 C-32 -10, -14 -13, 0 -12 C14 -13, 32 -10, 36 1 C32 10, 14 13, 0 13 C-14 13, -32 10, -36 1 Z" fill="#cbd5e1"/>
              <ellipse cx="0" cy="0" rx="24" ry="7.5" fill="#090d16"/>
              <path d="M-22 1 C-16 -5, -4 -7, 8 -6" fill="none" stroke="#e2e8f0" stroke-width="1.6" opacity="0.7"/>
            </g>
          </svg>
        `;

      case 'volcano':
        return `
          <svg class="season-banner-svg" viewBox="0 0 360 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#1c1117"/>
                <stop offset="48%" stop-color="#7f1d1d"/>
                <stop offset="100%" stop-color="#ea580c"/>
              </linearGradient>
              <linearGradient id="${id}_lv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fef08a"/>
                <stop offset="50%" stop-color="#f97316"/>
                <stop offset="100%" stop-color="#dc2626"/>
              </linearGradient>
            </defs>
            <rect width="360" height="100" fill="url(#${id}_bg)"/>
            <circle cx="206" cy="28" r="38" fill="#fb923c" opacity="0.32"/>
            <path d="M88 100 L176 26 L236 26 L326 100 Z" fill="#29171c"/>
            <ellipse cx="206" cy="27" rx="30" ry="6" fill="#fde047"/>
            <path d="M196 29 Q182 54 166 78 T146 100 L160 100 Q180 76 196 52 L204 30 Z" fill="url(#${id}_lv)"/>
            <path d="M216 29 Q232 56 248 76 T268 100 L254 100 Q236 74 218 52 L210 30 Z" fill="url(#${id}_lv)"/>
            <path d="M0 78 Q90 62 180 76 T360 68 L360 100 L0 100 Z" fill="#181115"/>
            <path d="M0 88 Q95 80 190 90 T360 84" fill="none" stroke="url(#${id}_lv)" stroke-width="5"/>
            <g fill="#fef08a">
              <circle cx="186" cy="14" r="2.2"/><circle cx="218" cy="10" r="2.5"/><circle cx="242" cy="18" r="1.8"/><circle cx="156" cy="20" r="1.6"/>
            </g>
          </svg>
        `;

      case 'summer':
      default:
        return `
          <svg class="season-banner-svg" viewBox="0 0 360 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="${id}_bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#38bdf8"/>
                <stop offset="52%" stop-color="#bae6fd"/>
                <stop offset="100%" stop-color="#4ade80"/>
              </linearGradient>
            </defs>
            <rect width="360" height="100" fill="url(#${id}_bg)"/>
            <circle cx="304" cy="24" r="15" fill="#fde047"/>
            <path d="M0 72 Q95 44 195 66 T360 58 L360 100 L0 100 Z" fill="#4ade80"/>
            <path d="M0 84 Q125 68 245 84 T360 76 L360 100 L0 100 Z" fill="#16a34a"/>
            <g fill="#ffffff" opacity="0.88">
              <ellipse cx="86" cy="26" rx="22" ry="8"/><circle cx="78" cy="20" r="8"/><circle cx="92" cy="21" r="7"/>
            </g>
          </svg>
        `;
    }
  }

  // ============================================================================
  // 4. DUAL-LAYER THEMED BURROWS / FOLIAGE / CRATERS / CORAL / RICE
  //    Both Back (z-index: 1) & Front (z-index: 5) share viewBox="0 0 200 100"
  //    Burrow mouth sits cleanly centered at (cx=100, cy=68) so critters pop
  //    directly out of the exact center on both desktop and mobile!
  // ============================================================================
  function getBushBackSVG(variant = 0, seasonId = 'summer') {
    const id = nid(`back_${seasonId}_${variant}`);

    // --- 4 SPECIAL STRUCTURAL ENVIRONMENTS ---
    if (seasonId === 'mucangchai') {
      // Vietnamese Golden Rice Clump — Back tall arching rice leaves & high golden stalks + paddy water shadow
      return `
        <svg viewBox="0 0 200 100" class="bush-back-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_mud" cx="50%" cy="55%" r="55%">
              <stop offset="0%" stop-color="#1a2e05"/>
              <stop offset="65%" stop-color="#365314"/>
              <stop offset="100%" stop-color="#4d7c0f" stop-opacity="0.9"/>
            </radialGradient>
            <linearGradient id="${id}_stalk" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stop-color="#4d7c0f"/>
              <stop offset="55%" stop-color="#a3e635"/>
              <stop offset="100%" stop-color="#fde047"/>
            </linearGradient>
          </defs>
          <!-- Wet paddy soil & shadow base -->
          <ellipse cx="100" cy="80" rx="80" ry="18" fill="url(#${id}_mud)"/>
          <!-- Tall arching green-gold rice leaves behind critter -->
          <path d="M52 76 Q34 38 14 22 Q42 36 62 72 Z" fill="#4d7c0f"/>
          <path d="M68 74 Q54 28 38 12 Q64 28 78 72 Z" fill="#65a30d"/>
          <path d="M90 72 Q86 24 78 8 Q98 26 102 72 Z" fill="#4d7c0f"/>
          <path d="M112 72 Q116 24 126 10 Q124 30 120 72 Z" fill="#65a30d"/>
          <path d="M132 74 Q146 30 164 14 Q148 36 142 74 Z" fill="#4d7c0f"/>
          <path d="M148 76 Q168 38 188 22 Q168 42 156 76 Z" fill="#65a30d"/>
          <!-- Back golden drooping rice panicles framing behind critter -->
          <path d="M44 74 Q36 32 16 28" stroke="url(#${id}_stalk)" stroke-width="3.2" fill="none" stroke-linecap="round"/>
          <path d="M156 74 Q164 32 184 28" stroke="url(#${id}_stalk)" stroke-width="3.2" fill="none" stroke-linecap="round"/>
          <g fill="#eab308" stroke="#a16207" stroke-width="0.6">
            <ellipse cx="22" cy="27" rx="4.5" ry="2.4" transform="rotate(-24 22 27)"/>
            <ellipse cx="15" cy="31" rx="4.5" ry="2.4" transform="rotate(-48 15 31)"/>
            <ellipse cx="10" cy="37" rx="4" ry="2.2" transform="rotate(-68 10 37)"/>
            <ellipse cx="178" cy="27" rx="4.5" ry="2.4" transform="rotate(24 178 27)"/>
            <ellipse cx="185" cy="31" rx="4.5" ry="2.4" transform="rotate(48 185 31)"/>
            <ellipse cx="190" cy="37" rx="4" ry="2.2" transform="rotate(68 190 37)"/>
          </g>
        </svg>
      `;
    }

    if (seasonId === 'sahara') {
      // Organic Desert Hideout (Ocean-style, NO fake dome!) — 4 varied silhouettes: saguaro, sandstone boulders, dry shrubs, desert palms
      const v = variant % 4;
      let backProps = '';
      if (v === 0) {
        // Tall Saguaro Cactus left + golden dry grass sprays behind
        backProps = `
          <g fill="#15803d">
            <rect x="26" y="16" width="16" height="62" rx="8"/>
            <path d="M26 42 Q12 42 12 30 L12 24 Q12 20 16 20 Q20 20 20 24 L20 30 Q20 34 26 34 Z"/>
            <path d="M42 48 Q56 48 56 36 L56 31 Q56 27 52 27 Q48 27 48 31 L48 36 Q48 40 42 40 Z"/>
          </g>
          <path d="M32 22 L32 68 M36 22 L36 68" stroke="#4ade80" stroke-width="1.3" opacity="0.45"/>
          <g fill="#ca8a04" opacity="0.88">
            <path d="M144 74 Q146 44 156 22 Q158 46 154 74 Z"/>
            <path d="M156 75 Q168 48 180 30 Q172 54 164 76 Z"/>
            <path d="M134 74 Q128 48 134 30 Q140 50 142 74 Z"/>
          </g>
        `;
      } else if (v === 1) {
        // Layered Terracotta Sandstone Boulder Stack right + dry desert shrub left
        backProps = `
          <g>
            <path d="M132 78 L142 32 L166 26 L186 42 L188 78 Z" fill="#c2410c"/>
            <path d="M142 32 L166 26 L172 44 L144 46 Z" fill="#fb923c" opacity="0.65"/>
            <path d="M140 56 Q162 50 184 56" fill="none" stroke="#7c2d12" stroke-width="2" opacity="0.45"/>
            <path d="M118 78 L124 48 L142 44 L148 78 Z" fill="#ea580c"/>
          </g>
          <g fill="#a16207" opacity="0.86">
            <path d="M36 74 Q18 52 22 30 Q34 46 44 72 Z"/>
            <path d="M46 72 Q42 44 52 22 Q56 46 54 72 Z"/>
            <path d="M56 74 Q64 50 74 34 Q68 56 64 74 Z"/>
          </g>
        `;
      } else if (v === 2) {
        // Twin Desert Yucca / Agave Palms flanking + low warm mesa boulder behind
        backProps = `
          <g fill="#4d7c0f" opacity="0.9">
            <path d="M38 76 Q22 50 18 26 Q32 42 46 74 Z"/>
            <path d="M42 74 Q38 42 44 16 Q50 42 50 74 Z"/>
            <path d="M46 76 Q56 48 66 28 Q58 52 54 76 Z"/>
            <path d="M162 76 Q178 50 182 26 Q168 42 154 74 Z"/>
            <path d="M158 74 Q162 42 156 16 Q150 42 150 74 Z"/>
            <path d="M154 76 Q144 48 134 28 Q142 52 146 76 Z"/>
          </g>
          <path d="M72 74 L84 44 L116 40 L128 74 Z" fill="#d97706" opacity="0.72"/>
        `;
      } else {
        // Sculpted Red-Ochre Desert Spire left + Saguaro Arm right + Scrub
        backProps = `
          <g>
            <path d="M16 78 L24 34 L46 24 L62 44 L66 78 Z" fill="#b45309"/>
            <path d="M24 34 L46 24 L50 42 L26 46 Z" fill="#f59e0b" opacity="0.62"/>
          </g>
          <g fill="#16a34a">
            <rect x="156" y="20" width="15" height="58" rx="7.5"/>
            <path d="M171 44 Q184 44 184 32 L184 27 Q184 23 180 23 Q176 23 176 27 L176 32 Q176 36 171 36 Z"/>
            <circle cx="163.5" cy="19" r="3.6" fill="#fb7185"/>
          </g>
          <g stroke="#b45309" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.75">
            <path d="M100 72 L100 38 M100 54 L86 40 M100 50 L114 38"/>
          </g>
        `;
      }
      return `
        <svg viewBox="0 0 200 100" class="bush-back-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_cav" cx="50%" cy="60%" r="55%">
              <stop offset="0%" stop-color="#451a03"/>
              <stop offset="68%" stop-color="#78350f"/>
              <stop offset="100%" stop-color="#92400e" stop-opacity="0.78"/>
            </radialGradient>
          </defs>
          ${backProps}
          <!-- Grounded flat desert burrow shadow hollow (Ocean-style, NO fake arch!) -->
          <ellipse cx="100" cy="79" rx="72" ry="16" fill="url(#${id}_cav)"/>
        </svg>
      `;
    }

    if (seasonId === 'ocean') {
      // Coral Reef Grotto — Back dark seabed hollow + tall swaying kelp & sea-fan coral silhouettes
      const fanPal = [
        { fan: '#e879f9', kelp: '#14b8a6' },
        { fan: '#fb7185', kelp: '#2dd4bf' },
        { fan: '#f59e0b', kelp: '#10b981' },
      ][variant % 3];
      return `
        <svg viewBox="0 0 200 100" class="bush-back-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_cav" cx="50%" cy="60%" r="55%">
              <stop offset="0%" stop-color="#042f2e"/>
              <stop offset="65%" stop-color="#0f766e"/>
              <stop offset="100%" stop-color="#115e59" stop-opacity="0.85"/>
            </radialGradient>
          </defs>
          <!-- Tall swaying underwater kelp fronds behind critter -->
          <path d="M40 76 Q22 48 34 20 Q42 12 46 24 Q38 48 54 74 Z" fill="${fanPal.kelp}" opacity="0.85"/>
          <path d="M160 76 Q178 48 166 20 Q158 12 154 24 Q162 48 146 74 Z" fill="${fanPal.kelp}" opacity="0.85"/>
          <path d="M62 72 Q52 44 60 22 Q68 34 72 70 Z" fill="#0d9488" opacity="0.8"/>
          <path d="M138 72 Q148 44 140 22 Q132 34 128 70 Z" fill="#0d9488" opacity="0.8"/>
          <!-- Sea-fan coral silhouette behind -->
          <g stroke="${fanPal.fan}" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.72">
            <path d="M100 72 L100 30"/>
            <path d="M100 54 Q84 42 74 30"/>
            <path d="M100 54 Q116 42 126 30"/>
            <path d="M100 44 Q90 32 86 20"/>
            <path d="M100 44 Q110 32 114 20"/>
          </g>
          <!-- Deep reef rock grotto hollow -->
          <ellipse cx="100" cy="76" rx="76" ry="20" fill="url(#${id}_cav)"/>
        </svg>
      `;
    }

    if (seasonId === 'moon') {
      // Organic Lunar Surface Hideout (Ocean-style, NO fake circular crater dome!) — 4 varied sci-fi/geology silhouettes
      const v = variant % 4;
      let backProps = '';
      if (v === 0) {
        // Tall Moon Basalt Monoliths + Glowing Cyan Crystal Spires behind
        backProps = `
          <g>
            <polygon points="18,78 28,28 50,22 64,46 66,78" fill="#475569"/>
            <polygon points="28,28 50,22 48,46 28,48" fill="#cbd5e1" opacity="0.72"/>
            <polygon points="18,78 28,28 34,54 24,78" fill="#1e293b" opacity="0.7"/>
          </g>
          <g opacity="0.9">
            <polygon points="140,76 149,22 162,32 156,76" fill="#0284c7"/>
            <polygon points="149,22 162,32 153,76 148,76" fill="#7dd3fc" opacity="0.72"/>
            <polygon points="158,76 170,36 180,44 172,76" fill="#38bdf8" opacity="0.85"/>
          </g>
        `;
      } else if (v === 1) {
        // Cute Lunar Science Outpost: Mini Dish Antenna left + Solar Panel right behind rocks
        backProps = `
          <g>
            <!-- Mini Lunar Relay Antenna -->
            <line x1="36" y1="74" x2="36" y2="28" stroke="#cbd5e1" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M22 28 Q36 40 50 28" fill="#94a3b8" stroke="#f8fafc" stroke-width="1.8"/>
            <line x1="36" y1="28" x2="40" y2="18" stroke="#e2e8f0" stroke-width="2"/>
            <circle cx="40" cy="17" r="3.2" fill="#38bdf8"/>
            <!-- Mini Angled Solar Panel -->
            <line x1="162" y1="74" x2="162" y2="42" stroke="#94a3b8" stroke-width="3"/>
            <g transform="translate(162, 34) rotate(-14)">
              <rect x="-22" y="-12" width="44" height="22" rx="3" fill="#1d4ed8" stroke="#e2e8f0" stroke-width="2"/>
              <line x1="-22" y1="-1" x2="22" y2="-1" stroke="#93c5fd" stroke-width="1.1"/>
              <line x1="-7" y1="-12" x2="-7" y2="10" stroke="#93c5fd" stroke-width="1.1"/>
              <line x1="7" y1="-12" x2="7" y2="10" stroke="#93c5fd" stroke-width="1.1"/>
            </g>
          </g>
        `;
      } else if (v === 2) {
        // Twin Amethyst Space Crystal Cluster + Faceted Lunar Rock right
        backProps = `
          <g opacity="0.92">
            <polygon points="28,76 38,20 50,30 46,76" fill="#7c3aed"/>
            <polygon points="38,20 50,30 43,76 38,76" fill="#ddd6fe" opacity="0.65"/>
            <polygon points="16,76 22,38 33,44 30,76" fill="#a855f7"/>
          </g>
          <g>
            <polygon points="134,78 144,30 170,24 186,48 184,78" fill="#334155"/>
            <polygon points="144,30 170,24 172,48 146,48" fill="#e2e8f0" opacity="0.68"/>
            <polygon points="104,74 114,42 128,48 124,74" fill="#c084fc" opacity="0.72"/>
          </g>
        `;
      } else {
        // Charred Meteorite Chunk + Tiny Lunar Flag / Beacon Post
        backProps = `
          <g>
            <polygon points="20,78 28,36 48,26 68,40 70,78" fill="#1e293b"/>
            <polygon points="28,36 48,26 54,44 32,48" fill="#64748b" opacity="0.7"/>
            <path d="M36 46 L46 56 L42 68" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
          </g>
          <g>
            <!-- Cute Space Flagpole -->
            <line x1="158" y1="76" x2="158" y2="20" stroke="#e2e8f0" stroke-width="2.8" stroke-linecap="round"/>
            <path d="M159 22 L185 26 L182 40 L159 38 Z" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.2"/>
            <circle cx="171" cy="31" r="3" fill="#ffffff"/>
            <polygon points="128,76 138,44 154,50 150,76" fill="#475569"/>
          </g>
        `;
      }
      return `
        <svg viewBox="0 0 200 100" class="bush-back-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_cav" cx="50%" cy="60%" r="55%">
              <stop offset="0%" stop-color="#020617"/>
              <stop offset="68%" stop-color="#1e293b"/>
              <stop offset="100%" stop-color="#334155" stop-opacity="0.75"/>
            </radialGradient>
          </defs>
          ${backProps}
          <!-- Grounded flat lunar surface shadow hollow (Ocean-style, NO fake bowl rim!) -->
          <ellipse cx="100" cy="79" rx="72" ry="16" fill="url(#${id}_cav)"/>
        </svg>
      `;
    }

    // --- 4 SEASONAL GRASS BACK LAYERS ---
    const seasonBack = {
      summer: {
        hole1: '#052e16', hole2: '#14532d', leaf1: '#15803d', leaf2: '#16a34a', tip: '#4ade80',
      },
      spring: {
        hole1: '#14532d', hole2: '#166534', leaf1: '#22c55e', leaf2: '#4ade80', tip: '#fbcfe8',
      },
      autumn: {
        hole1: '#451a03', hole2: '#78350f', leaf1: '#b45309', leaf2: '#ea580c', tip: '#fde047',
      },
      winter: {
        hole1: '#083344', hole2: '#155e75', leaf1: '#0f766e', leaf2: '#115e59', tip: '#e0f2fe',
      },
      volcano: {
        hole1: '#140a0e', hole2: '#450a0a', leaf1: '#292524', leaf2: '#44403c', tip: '#f97316',
      },
    }[seasonId] || {
      hole1: '#052e16', hole2: '#14532d', leaf1: '#15803d', leaf2: '#16a34a', tip: '#4ade80',
    };

    const extraBackAccent =
      seasonId === 'spring'
        ? `<circle cx="38" cy="34" r="5" fill="#fbcfe8"/><circle cx="162" cy="36" r="4.5" fill="#f9a8d4"/><circle cx="100" cy="24" r="4" fill="#fce7f3"/>`
        : seasonId === 'winter'
        ? `<path d="M32 42 Q44 30 56 42 Z" fill="#ffffff" opacity="0.88"/><path d="M144 42 Q156 30 168 42 Z" fill="#ffffff" opacity="0.88"/>`
        : '';

    return `
      <svg viewBox="0 0 200 100" class="bush-back-svg" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <radialGradient id="${id}_h" cx="50%" cy="60%" r="55%">
            <stop offset="0%" stop-color="${seasonBack.hole1}"/>
            <stop offset="68%" stop-color="${seasonBack.hole2}"/>
            <stop offset="100%" stop-color="${seasonBack.leaf1}" stop-opacity="0.9"/>
          </radialGradient>
        </defs>
        <!-- Layered back foliage silhouette behind critter -->
        <path d="M18 76 C16 50, 26 30, 40 24 C42 40, 48 46, 56 48 C60 28, 72 18, 84 18 C86 36, 92 44, 100 46 C108 26, 118 16, 130 18 C130 36, 138 44, 146 48 C154 32, 166 24, 176 28 C178 46, 184 58, 182 76 Z" fill="${seasonBack.leaf1}"/>
        <path d="M30 76 C32 54, 44 38, 56 34 C58 48, 66 54, 76 54 C84 36, 96 28, 108 28 C108 46, 116 54, 126 54 C136 38, 148 32, 160 36 C162 52, 168 62, 170 76 Z" fill="${seasonBack.leaf2}" opacity="0.88"/>
        ${extraBackAccent}
        <!-- Dark burrow shadow oval -->
        <ellipse cx="100" cy="76" rx="76" ry="20" fill="url(#${id}_h)"/>
      </svg>
    `;
  }

  function getBushFrontSVG(variant = 0, seasonId = 'summer') {
    const id = nid(`front_${seasonId}_${variant}`);

    // ========================================================================
    // SPECIAL 1: MÙ CANG CHẢI — BÔNG LÚA VIỆT NAM CHÍN VÀNG TRĨU HẠT
    // ========================================================================
    if (seasonId === 'mucangchai') {
      const flip = variant % 2 === 1 ? 'transform="translate(200,0) scale(-1,1)"' : '';
      return `
        <svg viewBox="0 0 200 100" class="bush-front-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_leaf" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#a3e635"/>
              <stop offset="55%" stop-color="#65a30d"/>
              <stop offset="100%" stop-color="#365314"/>
            </linearGradient>
            <linearGradient id="${id}_gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="55%" stop-color="#eab308"/>
              <stop offset="100%" stop-color="#a16207"/>
            </linearGradient>
          </defs>
          <g ${flip}>
            <!-- Subtle paddy mud & golden water shimmer rim at base -->
            <ellipse cx="100" cy="91" rx="82" ry="9" fill="#3f6212" opacity="0.88"/>
            <path d="M30 92 Q100 98 170 92" fill="none" stroke="#fef08a" stroke-width="1.8" opacity="0.45"/>

            <!-- Dense base tuft of slender Vietnamese rice leaves with soft curved root base -->
            <path d="M18 89 C16 68, 26 48, 42 42 C36 62, 42 74, 52 78 C54 58, 66 44, 78 40 C74 62, 82 74, 94 76 C102 56, 114 42, 126 40 C122 62, 130 74, 142 76 C150 58, 162 46, 174 44 C172 64, 180 76, 182 89 Q100 100 18 89 Z" fill="url(#${id}_leaf)"/>
            <!-- Narrow sharp arching rice leaf highlights -->
            <path d="M34 89 C36 74, 48 58, 62 52 C56 70, 62 80, 74 82 C84 66, 98 54, 112 52 C106 70, 114 82, 128 82 C140 66, 152 58, 166 56 C164 74, 168 84, 166 89 Q100 96 34 89 Z" fill="#bef264" opacity="0.38"/>

            <!-- Arching Golden Rice Stalks (Thân lúa mảnh uốn cong vì bông nặng hạt) -->
            <g fill="none" stroke="#ca8a04" stroke-width="2.6" stroke-linecap="round">
              <path d="M56 90 Q36 62 12 54"/>
              <path d="M74 90 Q58 58 34 44"/>
              <path d="M96 90 Q92 64 74 52"/>
              <path d="M108 90 Q116 62 138 50"/>
              <path d="M128 90 Q144 58 168 44"/>
              <path d="M146 90 Q166 64 188 56"/>
            </g>

            <!-- 6 Heavy Drooping Golden Rice Panicles (Bông lúa xếp hạt vàng óng trĩu xuống) -->
            <!-- Left outer drooping panicle -->
            <g fill="url(#${id}_gold)" stroke="#854d0e" stroke-width="0.65">
              <ellipse cx="26" cy="54" rx="5.2" ry="2.7" transform="rotate(-15 26 54)"/>
              <ellipse cx="20" cy="56" rx="5.2" ry="2.7" transform="rotate(-32 20 56)"/>
              <ellipse cx="14" cy="60" rx="5" ry="2.6" transform="rotate(-52 14 60)"/>
              <ellipse cx="10" cy="66" rx="4.6" ry="2.4" transform="rotate(-70 10 66)"/>
              <ellipse cx="22" cy="50" rx="4.6" ry="2.3" transform="rotate(-12 22 50)"/>
              <ellipse cx="15" cy="53" rx="4.6" ry="2.3" transform="rotate(-38 15 53)"/>
            </g>
            <!-- Left upper drooping panicle -->
            <g fill="url(#${id}_gold)" stroke="#854d0e" stroke-width="0.65">
              <ellipse cx="48" cy="45" rx="5.4" ry="2.8" transform="rotate(-18 48 45)"/>
              <ellipse cx="40" cy="46" rx="5.4" ry="2.8" transform="rotate(-34 40 46)"/>
              <ellipse cx="33" cy="50" rx="5.2" ry="2.7" transform="rotate(-50 33 50)"/>
              <ellipse cx="27" cy="56" rx="4.8" ry="2.5" transform="rotate(-68 27 56)"/>
              <ellipse cx="44" cy="41" rx="4.6" ry="2.4" transform="rotate(-20 44 41)"/>
              <ellipse cx="36" cy="43" rx="4.6" ry="2.4" transform="rotate(-42 36 43)"/>
            </g>
            <!-- Center-left panicle -->
            <g fill="url(#${id}_gold)" stroke="#854d0e" stroke-width="0.65">
              <ellipse cx="86" cy="54" rx="5.2" ry="2.7" transform="rotate(-22 86 54)"/>
              <ellipse cx="78" cy="55" rx="5.2" ry="2.7" transform="rotate(-38 78 55)"/>
              <ellipse cx="71" cy="59" rx="5" ry="2.6" transform="rotate(-56 71 59)"/>
              <ellipse cx="66" cy="65" rx="4.5" ry="2.4" transform="rotate(-72 66 65)"/>
              <ellipse cx="80" cy="50" rx="4.5" ry="2.3" transform="rotate(-26 80 50)"/>
            </g>
            <!-- Center-right panicle -->
            <g fill="url(#${id}_gold)" stroke="#854d0e" stroke-width="0.65">
              <ellipse cx="122" cy="52" rx="5.2" ry="2.7" transform="rotate(20 122 52)"/>
              <ellipse cx="130" cy="53" rx="5.2" ry="2.7" transform="rotate(36 130 53)"/>
              <ellipse cx="137" cy="57" rx="5" ry="2.6" transform="rotate(54 137 57)"/>
              <ellipse cx="142" cy="63" rx="4.6" ry="2.4" transform="rotate(72 142 63)"/>
              <ellipse cx="128" cy="48" rx="4.5" ry="2.3" transform="rotate(24 128 48)"/>
            </g>
            <!-- Right upper drooping panicle -->
            <g fill="url(#${id}_gold)" stroke="#854d0e" stroke-width="0.65">
              <ellipse cx="154" cy="45" rx="5.4" ry="2.8" transform="rotate(18 154 45)"/>
              <ellipse cx="162" cy="46" rx="5.4" ry="2.8" transform="rotate(34 162 46)"/>
              <ellipse cx="169" cy="50" rx="5.2" ry="2.7" transform="rotate(50 169 50)"/>
              <ellipse cx="175" cy="56" rx="4.8" ry="2.5" transform="rotate(68 175 56)"/>
              <ellipse cx="158" cy="41" rx="4.6" ry="2.4" transform="rotate(20 158 41)"/>
              <ellipse cx="166" cy="43" rx="4.6" ry="2.4" transform="rotate(42 166 43)"/>
            </g>
            <!-- Right outer drooping panicle -->
            <g fill="url(#${id}_gold)" stroke="#854d0e" stroke-width="0.65">
              <ellipse cx="174" cy="56" rx="5.2" ry="2.7" transform="rotate(15 174 56)"/>
              <ellipse cx="180" cy="58" rx="5.2" ry="2.7" transform="rotate(32 180 58)"/>
              <ellipse cx="186" cy="62" rx="5" ry="2.6" transform="rotate(52 186 62)"/>
              <ellipse cx="190" cy="68" rx="4.6" ry="2.4" transform="rotate(70 190 68)"/>
              <ellipse cx="178" cy="52" rx="4.6" ry="2.3" transform="rotate(12 178 52)"/>
            </g>
            <!-- Bright sunlit rice grain highlights -->
            <g fill="#fef9c3" opacity="0.88">
              <circle cx="42" cy="44" r="1.8"/><circle cx="160" cy="44" r="1.8"/>
              <circle cx="80" cy="53" r="1.6"/><circle cx="128" cy="51" r="1.6"/>
            </g>
          </g>
        </svg>
      `;
    }

    // ========================================================================
    // SPECIAL 2: SA MẠC SAHARA — HANG HÓC CÁT & ĐÁ SA THẠCH
    // ========================================================================
    if (seasonId === 'sahara') {
      // Organic Desert Foreground (Ocean-style, NO fake circular lip!) — 4 varied mixes of rocks, cacti, agave & desert bushes
      const v = variant % 4;
      const flower = ['#fb7185', '#fde047', '#f97316', '#f472b6'][v];
      let frontCluster = '';

      if (v === 0) {
        // Prickly-pear cactus left + spiky agave center + warm sandstone boulders right
        frontCluster = `
          <!-- Left Prickly-Pear Cactus Cluster -->
          <g transform="translate(38, 66)">
            <ellipse cx="0" cy="4" rx="14" ry="20" transform="rotate(-10)" fill="url(#${id}_cactus)" stroke="#14532d" stroke-width="1.2"/>
            <ellipse cx="-16" cy="10" rx="9.5" ry="13.5" transform="rotate(-26 -16 10)" fill="url(#${id}_cactus)" stroke="#14532d" stroke-width="1"/>
            <ellipse cx="14" cy="12" rx="9" ry="13" transform="rotate(20 14 12)" fill="#22c55e" stroke="#14532d" stroke-width="1"/>
            <circle cx="-2" cy="-16" r="5" fill="${flower}" stroke="#9f1239" stroke-width="0.8"/><circle cx="-2" cy="-16" r="2" fill="#fef08a"/>
            <g fill="#fef9c3" opacity="0.8"><circle cx="-4" cy="0" r="1.1"/><circle cx="4" cy="6" r="1.1"/><circle cx="-15" cy="8" r="1"/></g>
          </g>
          <!-- Center Desert Agave Rosette -->
          <g fill="url(#${id}_agave)" stroke="#365314" stroke-width="1" stroke-linejoin="round">
            <path d="M98 90 C84 74, 72 62, 62 58 C76 62, 86 74, 92 90 Z"/>
            <path d="M100 90 C92 68, 86 52, 84 42 C94 52, 100 68, 103 90 Z"/>
            <path d="M102 90 C104 66, 110 50, 118 40 C116 56, 111 72, 107 90 Z"/>
            <path d="M105 90 C116 74, 128 64, 140 60 C128 68, 118 78, 110 90 Z"/>
          </g>
          <!-- Right Sculpted Terracotta Sandstone Boulders -->
          <g>
            <path d="M132 90 L142 60 L166 52 L184 68 L186 90 Z" fill="url(#${id}_rock)"/>
            <path d="M142 60 L166 52 L170 66 L144 68 Z" fill="#fde68a" opacity="0.55"/>
            <ellipse cx="132" cy="86" rx="14" ry="8" fill="#b45309"/>
            <ellipse cx="131" cy="84" rx="10" ry="5" fill="#f59e0b"/>
          </g>
        `;
      } else if (v === 1) {
        // Chunky sandstone rocks flanking + lush desert scrub bush & flowering barrel cactus center
        frontCluster = `
          <!-- Left Sandstone Boulder -->
          <path d="M14 90 L22 56 L46 48 L66 64 L68 90 Z" fill="url(#${id}_rock)"/>
          <path d="M22 56 L46 48 L50 64 L24 66 Z" fill="#fef3c7" opacity="0.52"/>
          <!-- Center-Left Round Desert Scrub Bush -->
          <path d="M56 90 C54 70, 66 56, 80 62 C88 46, 108 46, 114 64 C126 58, 138 72, 134 90 Z" fill="#ca8a04" stroke="#854d0e" stroke-width="1"/>
          <path d="M68 88 C68 74, 78 64, 88 68 C94 56, 108 58, 112 72 C120 70, 126 78, 124 88 Z" fill="#eab308" opacity="0.72"/>
          <!-- Center-Right Ribbed Barrel Cactus with Crown Bloom -->
          <g transform="translate(132, 74)">
            <ellipse cx="0" cy="4" rx="17" ry="18" fill="url(#${id}_cactus)" stroke="#14532d" stroke-width="1.2"/>
            <path d="M-7 -12 Q-10 4 -6 20 M0 -14 L0 21 M7 -12 Q10 4 6 20" fill="none" stroke="#14532d" stroke-width="1.3" opacity="0.65"/>
            <circle cx="-5" cy="-13" r="4" fill="#fb7185"/><circle cx="0" cy="-15" r="4.5" fill="#fde047"/><circle cx="5" cy="-13" r="4" fill="#fb7185"/>
          </g>
          <!-- Right Warm Rock & Scrub Grass -->
          <path d="M150 90 L160 66 L178 62 L188 88 Z" fill="url(#${id}_rock)"/>
          <path d="M168 66 Q176 50 186 44 M164 66 Q166 48 170 40" stroke="#a16207" stroke-width="2.6" stroke-linecap="round" fill="none"/>
        `;
      } else if (v === 2) {
        // Lush Desert Cactus Garden + Dry Golden Grass + Desert Pebbles
        frontCluster = `
          <!-- Left Dry Grass & Golden Scrub -->
          <g fill="#d97706" stroke="#92400e" stroke-width="0.8">
            <path d="M24 90 C18 70, 18 54, 24 44 C28 58, 32 72, 34 90 Z"/>
            <path d="M36 90 C36 66, 44 48, 54 40 C50 58, 48 74, 46 90 Z"/>
            <path d="M46 90 C54 72, 62 58, 72 52 C66 66, 60 78, 56 90 Z"/>
          </g>
          <!-- Center Barrel Cactus + Rock -->
          <path d="M62 90 L70 68 L94 64 L106 90 Z" fill="url(#${id}_rock)"/>
          <g transform="translate(106, 74)">
            <ellipse cx="0" cy="4" rx="16" ry="17" fill="url(#${id}_cactus)" stroke="#14532d" stroke-width="1.2"/>
            <path d="M-6 -11 Q-9 4 -5 19 M0 -13 L0 20 M6 -11 Q9 4 5 19" fill="none" stroke="#14532d" stroke-width="1.2" opacity="0.65"/>
            <circle cx="0" cy="-14" r="4.5" fill="${flower}"/><circle cx="0" cy="-14" r="1.8" fill="#fef08a"/>
          </g>
          <!-- Right Tall Flowering Prickly-Pear -->
          <g transform="translate(158, 66)">
            <ellipse cx="0" cy="4" rx="13" ry="19" transform="rotate(12)" fill="url(#${id}_cactus)" stroke="#14532d" stroke-width="1.2"/>
            <ellipse cx="-14" cy="11" rx="9" ry="12.5" transform="rotate(-20 -14 11)" fill="#22c55e" stroke="#14532d" stroke-width="1"/>
            <circle cx="3" cy="-15" r="4.8" fill="#fde047" stroke="#ca8a04" stroke-width="0.8"/>
            <circle cx="3" cy="-15" r="1.8" fill="#ea580c"/>
          </g>
        `;
      } else {
        // Desert Oasis Boulders + Leafy Green Bush + Mini Saguaro + Wildflowers
        frontCluster = `
          <!-- Left Layered Desert Boulders -->
          <path d="M16 90 L24 62 L44 54 L60 72 L62 90 Z" fill="url(#${id}_rock)"/>
          <path d="M24 62 L44 54 L46 68 L24 70 Z" fill="#fde68a" opacity="0.55"/>
          <!-- Center-Left Green Oasis Shrub -->
          <path d="M54 90 C50 70, 62 52, 78 56 C86 44, 106 46, 112 62 C122 58, 132 72, 128 90 Z" fill="url(#${id}_agave)" stroke="#365314" stroke-width="1"/>
          <circle cx="72" cy="70" r="3.6" fill="#fef08a"/><circle cx="102" cy="64" r="3.8" fill="#fb7185"/><circle cx="116" cy="76" r="3.2" fill="#ffffff"/>
          <!-- Right Mini Saguaro & Sandstone Chunk -->
          <g fill="url(#${id}_cactus)" stroke="#14532d" stroke-width="1">
            <rect x="132" y="48" width="14" height="42" rx="7"/>
            <path d="M146 68 Q158 68 158 58 L158 54 Q158 50 154 50 Q150 50 150 54 L150 58 Q150 61 146 61 Z"/>
          </g>
          <path d="M154 90 L162 68 L182 64 L188 90 Z" fill="url(#${id}_rock)"/>
        `;
      }

      return `
        <svg viewBox="0 0 200 100" class="bush-front-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_rock" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fbbf24"/>
              <stop offset="48%" stop-color="#d97706"/>
              <stop offset="100%" stop-color="#92400e"/>
            </linearGradient>
            <linearGradient id="${id}_cactus" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#22c55e"/>
              <stop offset="100%" stop-color="#15803d"/>
            </linearGradient>
            <linearGradient id="${id}_agave" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#84cc16"/>
              <stop offset="100%" stop-color="#4d7c0f"/>
            </linearGradient>
          </defs>
          <!-- Subtle grounded sand base hugging the bottom (NO circular dome lip!) -->
          <path d="M14 89 C32 82, 66 80, 100 80 C134 80, 168 82, 186 89 Q100 98 14 89 Z" fill="#b45309" opacity="0.58"/>
          ${frontCluster}
          <!-- Small grounded desert pebbles -->
          <ellipse cx="66" cy="91" rx="7" ry="3.4" fill="#92400e"/>
          <ellipse cx="136" cy="91" rx="8" ry="3.6" fill="#78350f"/>
          <ellipse cx="98" cy="93" rx="5.5" ry="2.6" fill="#b45309"/>
        </svg>
      `;
    }

    // ========================================================================
    // SPECIAL 3: ĐẠI DƯƠNG XANH THẲM — RẶNG SAN HÔ ĐA SẮC
    // ========================================================================
    if (seasonId === 'ocean') {
      const reefPalettes = [
        { stag1: '#fb7185', stag2: '#e11d48', brain: '#c084fc', brainLine: '#f3e8ff', tube: '#fbbf24', tubeTop: '#fef08a', star: '#fb923c' },
        { stag1: '#fb923c', stag2: '#ea580c', brain: '#38bdf8', brainLine: '#e0f2fe', tube: '#f472b6', tubeTop: '#fbcfe8', star: '#fde047' },
        { stag1: '#f472b6', stag2: '#db2777', brain: '#fbbf24', brainLine: '#fef9c3', tube: '#2dd4bf', tubeTop: '#ccfbf1', star: '#fb7185' },
      ];
      const p = reefPalettes[variant % reefPalettes.length];
      return `
        <svg viewBox="0 0 200 100" class="bush-front-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_rock" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#14b8a6"/>
              <stop offset="55%" stop-color="#0f766e"/>
              <stop offset="100%" stop-color="#042f2e"/>
            </linearGradient>
            <linearGradient id="${id}_stag" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${p.stag1}"/>
              <stop offset="100%" stop-color="${p.stag2}"/>
            </linearGradient>
          </defs>
          <!-- Reef rock base hugging bottom of burrow with rounded organic base -->
          <path d="M14 88 C14 74, 36 68, 66 72 C88 75, 112 75, 136 71 C166 67, 186 74, 186 88 Q100 100 14 88 Z" fill="url(#${id}_rock)"/>

          <!-- Left Branching Staghorn Coral (San hô sừng hươu) -->
          <path d="M22 90 C18 72, 16 56, 22 44 C26 40, 30 44, 28 54 C30 58, 34 58, 36 46 C38 36, 44 36, 44 46 C44 56, 46 62, 52 54 C56 48, 62 52, 58 62 C54 72, 54 80, 56 90 Z" fill="url(#${id}_stag)"/>
          <path d="M24 52 L24 68 M40 44 L40 66 M54 58 L48 72" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.38"/>

          <!-- Center-Left Textured Brain Coral (San hô não) -->
          <ellipse cx="76" cy="83" rx="22" ry="13" fill="${p.brain}"/>
          <path d="M60 83 Q66 76 72 82 T84 82 T94 83" fill="none" stroke="${p.brainLine}" stroke-width="2" stroke-linecap="round" opacity="0.72"/>
          <path d="M64 88 Q72 84 80 88 T90 88" fill="none" stroke="${p.brainLine}" stroke-width="1.7" stroke-linecap="round" opacity="0.58"/>

          <!-- Center-Right Tube Sponge Coral Cluster (San hô ống) -->
          <g>
            <rect x="108" y="64" width="11" height="26" rx="5" fill="${p.tube}"/>
            <ellipse cx="113.5" cy="65" rx="4.5" ry="2.4" fill="${p.tubeTop}"/>
            <ellipse cx="113.5" cy="65" rx="2.4" ry="1.2" fill="#0f172a" opacity="0.55"/>

            <rect x="121" y="56" width="12" height="34" rx="5.5" fill="${p.tube}"/>
            <ellipse cx="127" cy="57" rx="5" ry="2.6" fill="${p.tubeTop}"/>
            <ellipse cx="127" cy="57" rx="2.6" ry="1.3" fill="#0f172a" opacity="0.55"/>

            <rect x="135" y="67" width="10" height="23" rx="4.5" fill="${p.tube}"/>
            <ellipse cx="140" cy="68" rx="4" ry="2.2" fill="${p.tubeTop}"/>
            <ellipse cx="140" cy="68" rx="2.1" ry="1.1" fill="#0f172a" opacity="0.55"/>
          </g>

          <!-- Right Branching Reef Coral & Seaweed frond -->
          <path d="M148 90 C148 76, 152 62, 158 52 C162 46, 166 50, 164 60 C168 62, 172 52, 176 42 C180 36, 186 42, 182 54 C180 64, 184 76, 186 90 Z" fill="url(#${id}_stag)"/>
          <path d="M98 92 Q96 78 102 68 Q106 78 104 92 Z" fill="#5eead4" opacity="0.88"/>

          <!-- Cute Starfish perched on foreground reef rock -->
          <g transform="translate(154, 86) scale(0.85)">
            <polygon points="0,-10 2.8,-3.2 10,-3 4.2,1.6 6.2,8.8 0,4.6 -6.2,8.8 -4.2,1.6 -10,-3 -2.8,-3.2" fill="${p.star}" stroke="#ffffff" stroke-width="0.8"/>
            <circle cx="0" cy="0" r="1.8" fill="#fef9c3"/>
          </g>
          <!-- Mini Pearl Scallop Shell left -->
          <g transform="translate(46, 88)">
            <path d="M-8 3 C-9 -4, -4 -8, 0 -8 C4 -8, 9 -4, 8 3 Z" fill="#fef3c7" stroke="#f59e0b" stroke-width="0.8"/>
            <path d="M0 -8 L0 3 M-4 -7 L-2 3 M4 -7 L2 3" stroke="#f59e0b" stroke-width="0.7" opacity="0.65"/>
          </g>
        </svg>
      `;
    }

    // ========================================================================
    // SPECIAL 4: BỀ MẶT MẶT TRĂNG — HỐ THIÊN THẠCH KHOÁNG SẢN 3D CHÂN THỰC (1500g PRESTIGE)
    // ========================================================================
    if (seasonId === 'moon') {
      // Organic Lunar Surface Foreground (Ocean-style, NO fake circular crater rim!) — 4 varied rock/crystal/sci-fi clusters
      const v = variant % 4;
      const cryPals = [
        { hi: '#e0f2fe', mid: '#38bdf8', dark: '#0369a1' },
        { hi: '#cffafe', mid: '#2dd4bf', dark: '#0f766e' },
        { hi: '#f3e8ff', mid: '#c084fc', dark: '#7e22ce' },
        { hi: '#fef3c7', mid: '#fbbf24', dark: '#b45309' },
      ];
      const cp = cryPals[v];
      let frontCluster = '';

      if (v === 0) {
        // Faceted Lunar Boulders flanking + Glowing Cyan Crystal Cluster center
        frontCluster = `
          <!-- Left Angular Moon Boulder -->
          <polygon points="14,90 22,56 44,48 64,66 66,90" fill="url(#${id}_boulder)"/>
          <polygon points="22,56 44,48 48,66 26,68" fill="#f1f5f9" opacity="0.78"/>
          <polygon points="14,90 22,56 30,74 22,90" fill="#0f172a" opacity="0.7"/>
          <!-- Center Glowing Lunar Crystal Cluster -->
          <g>
            <polygon points="72,90 79,52 90,58 88,90" fill="url(#${id}_cry)" stroke="${cp.hi}" stroke-width="0.9"/>
            <polygon points="90,90 100,40 112,48 108,90" fill="url(#${id}_cry)" stroke="${cp.hi}" stroke-width="1"/>
            <polygon points="100,40 112,48 104,90 99,90" fill="#ffffff" opacity="0.35"/>
            <polygon points="110,90 120,56 130,63 124,90" fill="url(#${id}_cry)" stroke="${cp.hi}" stroke-width="0.8"/>
          </g>
          <!-- Right Moon Rock Pair -->
          <polygon points="132,90 144,58 168,50 186,68 184,90" fill="url(#${id}_boulder)"/>
          <polygon points="144,58 168,50 172,66 148,68" fill="#f8fafc" opacity="0.76"/>
        `;
      } else if (v === 1) {
        // Mini Lunar Science Outpost: Moon Rocks + Glowing Beacon + Supply Crate + Crystal
        frontCluster = `
          <!-- Left Moon Rock + Glowing Beacon Pod -->
          <polygon points="18,90 28,60 52,54 66,74 64,90" fill="url(#${id}_boulder)"/>
          <polygon points="28,60 52,54 52,70 30,72" fill="#e2e8f0" opacity="0.72"/>
          <!-- Center Sci-Fi Lunar Supply Crate / Sensor Box -->
          <g transform="translate(68, 56)">
            <rect x="0" y="6" width="44" height="28" rx="6" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
            <rect x="4" y="10" width="36" height="9" rx="3" fill="#f8fafc"/>
            <rect x="10" y="23" width="12" height="5" rx="2" fill="#0ea5e9"/>
            <circle cx="32" cy="25.5" r="3" fill="#22c55e"/>
            <line x1="22" y1="6" x2="22" y2="-8" stroke="#e2e8f0" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="22" cy="-10" r="4.2" fill="#38bdf8" stroke="#ffffff" stroke-width="1"/>
          </g>
          <!-- Right Glowing Teal Crystals & Pebble Rock -->
          <polygon points="120,90 128,50 140,56 136,90" fill="url(#${id}_cry)" stroke="${cp.hi}" stroke-width="0.9"/>
          <polygon points="136,90 144,62 154,67 148,90" fill="url(#${id}_cry)" stroke="${cp.hi}" stroke-width="0.8"/>
          <polygon points="148,90 160,64 180,60 186,90" fill="url(#${id}_boulder)"/>
        `;
      } else if (v === 2) {
        // Amethyst Crystal Geode Rocks & Glowing Space Shards
        frontCluster = `
          <!-- Left Amethyst Crystal Spires -->
          <polygon points="24,90 32,46 44,54 42,90" fill="url(#${id}_cry)" stroke="${cp.hi}" stroke-width="0.95"/>
          <polygon points="32,46 44,54 38,90 33,90" fill="#ffffff" opacity="0.34"/>
          <polygon points="44,90 54,58 64,66 60,90" fill="url(#${id}_cry)" stroke="${cp.hi}" stroke-width="0.8"/>
          <!-- Center Sculpted Basalt Geode Boulder -->
          <polygon points="62,90 74,58 102,52 126,64 130,90" fill="url(#${id}_boulder)"/>
          <polygon points="74,58 102,52 104,68 78,70" fill="#f1f5f9" opacity="0.72"/>
          <circle cx="88" cy="76" r="4.5" fill="#c084fc"/><circle cx="106" cy="72" r="3.5" fill="#e9d5ff"/>
          <!-- Right Tall Amethyst Crystal & Rock -->
          <polygon points="130,90 142,42 156,50 150,90" fill="url(#${id}_cry)" stroke="${cp.hi}" stroke-width="1"/>
          <polygon points="142,42 156,50 148,90 143,90" fill="#ffffff" opacity="0.38"/>
          <polygon points="154,90 164,66 184,64 186,90" fill="url(#${id}_boulder)"/>
        `;
      } else {
        // Meteorite Chunks with Glowing Gold Veins + Moon Boulders
        frontCluster = `
          <!-- Left Glowing Meteorite Chunk -->
          <polygon points="16,90 26,52 52,46 70,66 68,90" fill="#1e293b" stroke="#475569" stroke-width="1"/>
          <polygon points="26,52 52,46 54,62 30,66" fill="#64748b" opacity="0.78"/>
          <path d="M32 62 L44 72 L40 84 M48 56 L58 68" fill="none" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Center Amber Space Crystals -->
          <polygon points="76,90 86,48 98,55 94,90" fill="url(#${id}_cry)" stroke="${cp.hi}" stroke-width="0.9"/>
          <polygon points="96,90 108,56 118,62 114,90" fill="url(#${id}_cry)" stroke="${cp.hi}" stroke-width="0.85"/>
          <!-- Right Sleek Silver Moon Boulders -->
          <polygon points="122,90 134,54 162,48 184,66 184,90" fill="url(#${id}_boulder)"/>
          <polygon points="134,54 162,48 166,66 138,68" fill="#ffffff" opacity="0.8"/>
          <ellipse cx="148" cy="78" rx="6" ry="3.2" fill="#0f172a" opacity="0.55"/>
        `;
      }

      return `
        <svg viewBox="0 0 200 100" class="bush-front-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_boulder" x1="0.1" y1="0.85" x2="0.88" y2="0.12">
              <stop offset="0%" stop-color="#1e293b"/>
              <stop offset="52%" stop-color="#64748b"/>
              <stop offset="100%" stop-color="#e2e8f0"/>
            </linearGradient>
            <linearGradient id="${id}_cry" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stop-color="${cp.hi}"/>
              <stop offset="45%" stop-color="${cp.mid}"/>
              <stop offset="100%" stop-color="${cp.dark}"/>
            </linearGradient>
          </defs>
          <!-- Subtle grounded lunar dust shadow base (NO fake circular crater rim!) -->
          <path d="M14 89 C34 82, 66 80, 100 80 C134 80, 166 82, 186 89 Q100 98 14 89 Z" fill="#0f172a" opacity="0.56"/>
          ${frontCluster}
          <!-- Small scattered lunar pebbles & subtle specular dust -->
          <ellipse cx="64" cy="91" rx="7" ry="3.2" fill="#475569"/>
          <ellipse cx="134" cy="91" rx="8" ry="3.4" fill="#334155"/>
          <circle cx="96" cy="92" r="2.2" fill="#cbd5e1" opacity="0.8"/>
        </svg>
      `;
    }

    // ========================================================================
    // SEASONAL 1: MÙA HẠ — KHÓM CỎ XANH, HOA CÚC, CỎ 4 LÁ & BỌ RÙA NHỎ
    // ========================================================================
    if (seasonId === 'summer') {
      const fPal = [
        { c1: '#ffffff', m1: '#facc15', c2: '#fde047', m2: '#ea580c', c3: '#fb7185', m3: '#fef08a' },
        { c1: '#fde047', m1: '#f97316', c2: '#ffffff', m2: '#facc15', c3: '#38bdf8', m3: '#fef08a' },
        { c1: '#ffffff', m1: '#f59e0b', c2: '#f472b6', m2: '#fde047', c3: '#ffffff', m3: '#fb7185' },
      ][variant % 3];
      const hasLadybug = variant % 3 === 0;
      return `
        <svg viewBox="0 0 200 100" class="bush-front-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#4ade80"/>
              <stop offset="55%" stop-color="#22c55e"/>
              <stop offset="100%" stop-color="#15803d"/>
            </linearGradient>
          </defs>
          <!-- Lush layered grass blades with organic curved root base -->
          <path d="M12 88 C10 66, 18 46, 30 40 C28 58, 34 66, 42 68 C44 48, 56 36, 68 34 C64 54, 72 66, 82 68 C86 46, 98 34, 110 34 C106 54, 114 66, 124 68 C130 48, 142 36, 152 38 C148 56, 156 66, 164 68 C170 50, 180 42, 188 46 C186 64, 190 76, 188 88 Q100 101 12 88 Z" fill="url(#${id}_g)"/>
          <!-- Sunlit grass highlight layer -->
          <path d="M26 89 C28 72, 38 56, 48 52 C46 68, 54 76, 64 76 C72 58, 84 48, 96 46 C94 64, 102 76, 114 76 C124 58, 136 50, 148 52 C146 68, 154 76, 168 74 C174 80, 174 86, 172 89 Q100 97 26 89 Z" fill="#86efac" opacity="0.42"/>
          <!-- 4-leaf clover cluster bottom-left -->
          <g transform="translate(56, 84)" fill="#16a34a" stroke="#bbf7d0" stroke-width="0.6">
            <circle cx="-3.6" cy="-2.2" r="3.2"/><circle cx="3.6" cy="-2.2" r="3.2"/>
            <circle cx="-3.6" cy="2.6" r="3.2"/><circle cx="3.6" cy="2.6" r="3.2"/>
          </g>
          <!-- Detailed 6-petal summer daisy left -->
          <g transform="translate(34, 70)">
            <ellipse cx="0" cy="-6" rx="2.6" ry="4.8" fill="${fPal.c1}"/>
            <ellipse cx="0" cy="6" rx="2.6" ry="4.8" fill="${fPal.c1}"/>
            <ellipse cx="-5.2" cy="-3" rx="2.6" ry="4.8" transform="rotate(-60 -5.2 -3)" fill="${fPal.c1}"/>
            <ellipse cx="5.2" cy="3" rx="2.6" ry="4.8" transform="rotate(-60 5.2 3)" fill="${fPal.c1}"/>
            <ellipse cx="5.2" cy="-3" rx="2.6" ry="4.8" transform="rotate(60 5.2 -3)" fill="${fPal.c1}"/>
            <ellipse cx="-5.2" cy="3" rx="2.6" ry="4.8" transform="rotate(60 -5.2 3)" fill="${fPal.c1}"/>
            <circle cx="0" cy="0" r="3.4" fill="${fPal.m1}"/>
          </g>
          <!-- Detailed 6-petal flower right -->
          <g transform="translate(160, 74) scale(0.9)">
            <ellipse cx="0" cy="-5.8" rx="2.5" ry="4.6" fill="${fPal.c2}"/>
            <ellipse cx="0" cy="5.8" rx="2.5" ry="4.6" fill="${fPal.c2}"/>
            <ellipse cx="-5" cy="-2.9" rx="2.5" ry="4.6" transform="rotate(-60 -5 -2.9)" fill="${fPal.c2}"/>
            <ellipse cx="5" cy="2.9" rx="2.5" ry="4.6" transform="rotate(-60 5 2.9)" fill="${fPal.c2}"/>
            <ellipse cx="5" cy="-2.9" rx="2.5" ry="4.6" transform="rotate(60 5 -2.9)" fill="${fPal.c2}"/>
            <ellipse cx="-5" cy="2.9" rx="2.5" ry="4.6" transform="rotate(60 -5 2.9)" fill="${fPal.c2}"/>
            <circle cx="0" cy="0" r="3.2" fill="${fPal.m2}"/>
          </g>
          <!-- Small center wildflower -->
          <g transform="translate(106, 80) scale(0.76)">
            <circle cx="-4" cy="0" r="3.6" fill="${fPal.c3}"/><circle cx="4" cy="0" r="3.6" fill="${fPal.c3}"/>
            <circle cx="0" cy="-4" r="3.6" fill="${fPal.c3}"/><circle cx="0" cy="4" r="3.6" fill="${fPal.c3}"/>
            <circle cx="0" cy="0" r="2.8" fill="${fPal.m3}"/>
          </g>
          ${
            hasLadybug
              ? `
            <!-- Tiny cute ladybug perched on blade -->
            <g transform="translate(132, 66) rotate(18)">
              <ellipse cx="0" cy="0" rx="5.2" ry="4" fill="#ef4444"/>
              <circle cx="4.5" cy="0" r="2.2" fill="#1f2937"/>
              <line x1="-5" y1="0" x2="3.5" y2="0" stroke="#1f2937" stroke-width="0.9"/>
              <circle cx="-1.5" cy="-1.6" r="0.9" fill="#1f2937"/>
              <circle cx="1.2" cy="-1.6" r="0.9" fill="#1f2937"/>
              <circle cx="-1.5" cy="1.6" r="0.9" fill="#1f2937"/>
              <circle cx="1.2" cy="1.6" r="0.9" fill="#1f2937"/>
            </g>`
              : `
            <!-- Sparkling morning dewdrops -->
            <circle cx="84" cy="58" r="2.2" fill="#e0f2fe" opacity="0.9"/>
            <circle cx="136" cy="64" r="1.8" fill="#ffffff" opacity="0.85"/>`
          }
        </svg>
      `;
    }

    // ========================================================================
    // SEASONAL 2: MÙA XUÂN — CỎ NON, HOA ANH ĐÀO 5 CÁNH & NỤ TULIP
    // ========================================================================
    if (seasonId === 'spring') {
      return `
        <svg viewBox="0 0 200 100" class="bush-front-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#86efac"/>
              <stop offset="55%" stop-color="#4ade80"/>
              <stop offset="100%" stop-color="#16a34a"/>
            </linearGradient>
          </defs>
          <!-- Fresh tender spring grass blades with organic curved root base -->
          <path d="M12 88 C10 66, 20 48, 32 42 C30 60, 36 68, 44 70 C46 50, 58 38, 70 36 C66 56, 74 68, 84 70 C88 48, 100 36, 112 36 C108 56, 116 68, 126 70 C132 50, 144 38, 154 40 C150 58, 158 68, 166 70 C172 52, 182 44, 190 48 C188 66, 190 78, 188 88 Q100 101 12 88 Z" fill="url(#${id}_g)"/>
          <path d="M26 89 C28 74, 40 58, 52 54 C50 70, 58 78, 70 78 C78 60, 90 50, 102 48 C100 66, 108 78, 120 78 C130 60, 142 52, 154 54 C152 70, 160 78, 174 76 L174 89 Q100 97 26 89 Z" fill="#dcfce7" opacity="0.45"/>

          <!-- 5-Petal Cherry Blossom (Hoa Anh Đào) Left -->
          <g transform="translate(38, 70)">
            <g fill="#fbcfe8" stroke="#f472b6" stroke-width="0.6">
              <path d="M0 0 C-3 -5, -4 -10, 0 -10.5 C4 -10, 3 -5, 0 0 Z"/>
              <path d="M0 0 C-3 -5, -4 -10, 0 -10.5 C4 -10, 3 -5, 0 0 Z" transform="rotate(72)"/>
              <path d="M0 0 C-3 -5, -4 -10, 0 -10.5 C4 -10, 3 -5, 0 0 Z" transform="rotate(144)"/>
              <path d="M0 0 C-3 -5, -4 -10, 0 -10.5 C4 -10, 3 -5, 0 0 Z" transform="rotate(216)"/>
              <path d="M0 0 C-3 -5, -4 -10, 0 -10.5 C4 -10, 3 -5, 0 0 Z" transform="rotate(288)"/>
            </g>
            <circle cx="0" cy="0" r="2.8" fill="#ec4899"/>
            <circle cx="-1" cy="-1" r="1.1" fill="#fef08a"/>
            <circle cx="1.2" cy="0.8" r="1" fill="#fef08a"/>
          </g>

          <!-- 5-Petal Cherry Blossom Right -->
          <g transform="translate(158, 72) scale(0.92)">
            <g fill="#fce7f3" stroke="#f472b6" stroke-width="0.6">
              <path d="M0 0 C-3 -5, -4 -10, 0 -10.5 C4 -10, 3 -5, 0 0 Z"/>
              <path d="M0 0 C-3 -5, -4 -10, 0 -10.5 C4 -10, 3 -5, 0 0 Z" transform="rotate(72)"/>
              <path d="M0 0 C-3 -5, -4 -10, 0 -10.5 C4 -10, 3 -5, 0 0 Z" transform="rotate(144)"/>
              <path d="M0 0 C-3 -5, -4 -10, 0 -10.5 C4 -10, 3 -5, 0 0 Z" transform="rotate(216)"/>
              <path d="M0 0 C-3 -5, -4 -10, 0 -10.5 C4 -10, 3 -5, 0 0 Z" transform="rotate(288)"/>
            </g>
            <circle cx="0" cy="0" r="2.6" fill="#f43f5e"/>
            <circle cx="0" cy="-1" r="1" fill="#fef08a"/>
          </g>

          <!-- Spring Tulip Bud Center -->
          <g transform="translate(102, 74)">
            <path d="M0 14 L0 2" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M-6 2 C-7 -6, -3 -10, 0 -7 C3 -10, 7 -6, 6 2 C4 5, -4 5, -6 2 Z" fill="${variant % 2 === 0 ? '#f43f5e' : '#fb923c'}"/>
            <path d="M-2.5 2 C-3 -5, 0 -9, 2.5 2 Z" fill="#fda4af" opacity="0.72"/>
          </g>

          <!-- Fallen Sakura Petals resting on grass -->
          <ellipse cx="72" cy="85" rx="4.8" ry="2.6" transform="rotate(-20 72 85)" fill="#fbcfe8"/>
          <ellipse cx="132" cy="86" rx="4.5" ry="2.5" transform="rotate(24 132 86)" fill="#f9a8d4"/>
          <ellipse cx="18" cy="84" rx="4" ry="2.2" transform="rotate(16 18 84)" fill="#fce7f3"/>
        </svg>
      `;
    }

    // ========================================================================
    // SEASONAL 3: MÙA THU — CỎ VÀNG CAM, LÁ PHONG 5 THÙY, QUẢ SỒI & NẤM RỪNG
    // ========================================================================
    if (seasonId === 'autumn') {
      return `
        <svg viewBox="0 0 200 100" class="bush-front-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fbbf24"/>
              <stop offset="55%" stop-color="#d97706"/>
              <stop offset="100%" stop-color="#92400e"/>
            </linearGradient>
          </defs>
          <!-- Warm golden-amber autumn grass blades with organic curved base -->
          <path d="M12 88 C10 66, 18 46, 30 40 C28 58, 34 66, 42 68 C44 48, 56 36, 68 34 C64 54, 72 66, 82 68 C86 46, 98 34, 110 34 C106 54, 114 66, 124 68 C130 48, 142 36, 152 38 C148 56, 156 66, 164 68 C170 50, 180 42, 188 46 C186 64, 190 76, 188 88 Q100 101 12 88 Z" fill="url(#${id}_g)"/>
          <path d="M26 89 C28 72, 38 56, 48 52 C46 68, 54 76, 64 76 C72 58, 84 48, 96 46 C94 64, 102 76, 114 76 C124 58, 136 50, 148 52 C146 68, 154 76, 168 74 L172 89 Q100 97 26 89 Z" fill="#fde68a" opacity="0.34"/>

          <!-- Detailed 5-Lobed Crimson Maple Leaf Left -->
          <g transform="translate(38, 74) rotate(-18)">
            <path d="M0 10 L0 3 L-9 5 L-6 0 L-12 -4 L-4 -5 L0 -13 L4 -5 L12 -4 L6 0 L9 5 L0 3" fill="#dc2626" stroke="#7f1d1d" stroke-width="0.7"/>
            <path d="M0 9 L0 -10 M0 0 L-7 -3 M0 0 L7 -3" stroke="#fca5a5" stroke-width="0.7" opacity="0.65"/>
          </g>

          <!-- Detailed Orange Maple Leaf Right -->
          <g transform="translate(158, 72) rotate(22) scale(0.92)">
            <path d="M0 10 L0 3 L-9 5 L-6 0 L-12 -4 L-4 -5 L0 -13 L4 -5 L12 -4 L6 0 L9 5 L0 3" fill="#ea580c" stroke="#7c2d12" stroke-width="0.7"/>
            <path d="M0 9 L0 -10 M0 0 L-7 -3 M0 0 L7 -3" stroke="#fed7aa" stroke-width="0.7" opacity="0.65"/>
          </g>

          <!-- Cute Acorn (Quả Sồi) Center-Left -->
          <g transform="translate(86, 82) rotate(-12)">
            <path d="M-5 -2 C-5 5, -3 8, 0 9.5 C3 8, 5 5, 5 -2 Z" fill="#b45309" stroke="#78350f" stroke-width="0.7"/>
            <path d="M-6.5 -2 C-6.5 -6, 6.5 -6, 6.5 -2 Z" fill="#78350f"/>
            <line x1="0" y1="-5.5" x2="1.5" y2="-9" stroke="#451a03" stroke-width="1.5" stroke-linecap="round"/>
            <ellipse cx="-1.8" cy="2" rx="1.2" ry="2.6" fill="#fde68a" opacity="0.45"/>
          </g>

          <!-- Tiny Autumn Forest Mushroom Center-Right -->
          <g transform="translate(122, 84)">
            <rect x="-2.8" y="-1" width="5.6" height="8" rx="2" fill="#fef3c7"/>
            <path d="M-8 0 C-8 -7, 8 -7, 8 0 Z" fill="#dc2626"/>
            <circle cx="-3" cy="-3.2" r="1.2" fill="#fef9c3"/>
            <circle cx="2.6" cy="-4" r="1.1" fill="#fef9c3"/>
            <circle cx="0.2" cy="-1.6" r="0.9" fill="#fef9c3"/>
          </g>
        </svg>
      `;
    }

    // ========================================================================
    // SEASONAL 4: MÙA ĐÔNG — CÀNH THÔNG PHỦ TUYẾT PHỒNG, BĂNG PHA LÊ & QUẢ ĐỎ
    // ========================================================================
    if (seasonId === 'winter') {
      return `
        <svg viewBox="0 0 200 100" class="bush-front-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_pine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#14b8a6"/>
              <stop offset="55%" stop-color="#0f766e"/>
              <stop offset="100%" stop-color="#134e4a"/>
            </linearGradient>
            <linearGradient id="${id}_snow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="68%" stop-color="#e0f2fe"/>
              <stop offset="100%" stop-color="#93c5fd"/>
            </linearGradient>
          </defs>
          <!-- Frosted evergreen pine bough needles with curved mound base -->
          <path d="M14 88 L22 66 L14 68 L30 46 L42 64 L54 44 L66 64 L82 46 L94 64 L106 44 L118 64 L134 46 L146 64 L162 44 L174 64 L186 52 L188 88 Q100 100 14 88 Z" fill="url(#${id}_pine)"/>
          <!-- Thick puffy snowdrift mound resting organically over the pine boughs -->
          <path d="M14 88 C12 76, 22 68, 38 70 C44 58, 62 56, 74 66 C84 58, 102 56, 114 66 C126 56, 146 58, 156 68 C172 66, 186 74, 186 88 Q100 100 14 88 Z" fill="url(#${id}_snow)"/>
          <!-- Snow caps on upper pine peaks -->
          <path d="M30 46 L23 56 L30 53 L37 56 Z M54 44 L47 54 L54 51 L61 54 Z M106 44 L99 54 L106 51 L113 54 Z M162 44 L155 54 L162 51 L169 54 Z" fill="#ffffff" opacity="0.92"/>
          <!-- Soft icy blue snow crease shadows -->
          <path d="M24 88 Q62 82 98 89 T174 87" fill="none" stroke="#93c5fd" stroke-width="2" opacity="0.55"/>

          <!-- Vivid Crimson Winter Holly Berries & Leaves (left & right) -->
          <g transform="translate(46, 78)">
            <ellipse cx="-7" cy="2" rx="6" ry="3.2" transform="rotate(-24 -7 2)" fill="#15803d"/>
            <ellipse cx="7" cy="2" rx="6" ry="3.2" transform="rotate(24 7 2)" fill="#16a34a"/>
            <circle cx="-3" cy="1" r="3.4" fill="#dc2626"/>
            <circle cx="3" cy="1" r="3.4" fill="#ef4444"/>
            <circle cx="0" cy="-3.2" r="3.4" fill="#dc2626"/>
            <circle cx="-3.8" cy="0" r="1" fill="#fecaca"/>
            <circle cx="-0.8" cy="-4.2" r="1" fill="#fecaca"/>
          </g>
          <g transform="translate(152, 79) scale(0.92)">
            <ellipse cx="-7" cy="2" rx="6" ry="3.2" transform="rotate(-22 -7 2)" fill="#15803d"/>
            <ellipse cx="7" cy="2" rx="6" ry="3.2" transform="rotate(22 7 2)" fill="#16a34a"/>
            <circle cx="-3" cy="1" r="3.4" fill="#dc2626"/>
            <circle cx="3" cy="1" r="3.4" fill="#ef4444"/>
            <circle cx="0" cy="-3.2" r="3.4" fill="#dc2626"/>
            <circle cx="-0.8" cy="-4.2" r="1" fill="#fecaca"/>
          </g>

          <!-- Sparkling 6-point ice crystal center -->
          <g transform="translate(100, 76)" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round">
            <line x1="0" y1="-7" x2="0" y2="7"/>
            <line x1="-6" y1="-3.5" x2="6" y2="3.5"/>
            <line x1="-6" y1="3.5" x2="6" y2="-3.5"/>
            <circle cx="0" cy="0" r="2.2" fill="#ffffff" stroke="none"/>
          </g>
        </svg>
      `;
    }

    // ========================================================================
    // SPECIAL 6: NÚI LỬA DUNG NHAM — 4 CỤM ĐÁ BAZAN, OBSIDIAN & KHE NHAM THẠCH
    // ========================================================================
    if (seasonId === 'volcano') {
      const v = Math.abs(variant) % 4;
      const accent =
        v === 0
          ? `<polygon points="44,78 52,48 62,76" fill="#ef4444" stroke="#fef08a" stroke-width="1.3"/>
             <polygon points="142,78 152,52 160,78" fill="#f97316" stroke="#fef08a" stroke-width="1.3"/>`
          : v === 1
          ? `<polygon points="32,82 42,40 56,82" fill="#1c1917" stroke="#f97316" stroke-width="1.4"/>
             <circle cx="150" cy="70" r="7" fill="#f97316" opacity="0.85"/><circle cx="150" cy="70" r="3.2" fill="#fef08a"/>`
          : v === 2
          ? `<polygon points="56,74 68,54 80,74" fill="#dc2626" stroke="#fde047" stroke-width="1.3"/>
             <polygon points="122,76 134,50 146,76" fill="#ea580c" stroke="#fde047" stroke-width="1.3"/>`
          : `<polygon points="28,84 40,46 54,84" fill="#292524" stroke="#fb923c" stroke-width="1.4"/>
             <polygon points="146,84 160,44 174,84" fill="#292524" stroke="#fb923c" stroke-width="1.4"/>`;

      return `
        <svg viewBox="0 0 200 100" class="bush-front-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_rock" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#57534e"/>
              <stop offset="45%" stop-color="#292524"/>
              <stop offset="100%" stop-color="#1c1917"/>
            </linearGradient>
            <linearGradient id="${id}_crack" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#dc2626"/>
              <stop offset="50%" stop-color="#fde047"/>
              <stop offset="100%" stop-color="#f97316"/>
            </linearGradient>
          </defs>
          <path d="M12 88 L26 56 L48 64 L66 52 L88 66 L104 54 L126 66 L146 50 L170 62 L188 88 Q100 99 12 88 Z" fill="url(#${id}_rock)" stroke="#0c0a09" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M28 82 L52 72 L78 83 L104 71 L132 82 L166 74" fill="none" stroke="url(#${id}_crack)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M52 72 L62 60 M104 71 L112 60 M132 82 L144 64" fill="none" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round" opacity="0.88"/>
          ${accent}
        </svg>
      `;
    }

    return getBushFrontSVG(variant, 'summer');
  }

  function getNightBoardOverlaySVG(seasonId) {
    const id = nid('night');
    if (seasonId === 'winter') {
      // Đêm Cực Quang (Aurora Borealis Night)
      return `
        <svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" class="night-overlay-svg" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#020617" stop-opacity="0.88"/>
              <stop offset="32%" stop-color="#0f172a" stop-opacity="0.62"/>
              <stop offset="56%" stop-color="#134e4a" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#0f172a" stop-opacity="0.24"/>
            </linearGradient>
            <linearGradient id="${id}_aur1" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stop-color="#34d399" stop-opacity="0"/>
              <stop offset="28%" stop-color="#34d399" stop-opacity="0.62"/>
              <stop offset="58%" stop-color="#22d3ee" stop-opacity="0.54"/>
              <stop offset="82%" stop-color="#a855f7" stop-opacity="0.48"/>
              <stop offset="100%" stop-color="#a855f7" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <rect width="1200" height="720" fill="url(#${id}_sky)"/>
          <!-- Shimmering Aurora Borealis Ribbon Curtains -->
          <path d="M-40 160 Q220 40 480 120 T1020 80 T1260 150 L1260 250 Q1000 175 740 225 T240 190 T-40 240 Z" fill="url(#${id}_aur1)"/>
          <path d="M60 110 Q340 15 640 90 T1180 55 L1180 140 Q860 115 580 150 T60 170 Z" fill="url(#${id}_aur1)" opacity="0.65"/>
          <!-- Twinkling Arctic Stars -->
          <g fill="#f8fafc">
            <circle cx="120" cy="48" r="2.2"/><circle cx="240" cy="82" r="1.6"/><circle cx="410" cy="36" r="2.5"/>
            <circle cx="620" cy="54" r="1.8"/><circle cx="790" cy="32" r="2.4"/><circle cx="960" cy="68" r="2"/>
            <circle cx="1090" cy="44" r="2.6"/><circle cx="315" cy="28" r="1.5"/><circle cx="880" cy="96" r="1.6"/>
          </g>
        </svg>
      `;
    }
    if (seasonId === 'mucangchai') {
      // Đêm Đom Đóm Ruộng Bậc Thang (Harvest Full Moon & Glowing Fireflies over Terraces)
      return `
        <svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" class="night-overlay-svg" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0f172a" stop-opacity="0.88"/>
              <stop offset="34%" stop-color="#1e1b4b" stop-opacity="0.64"/>
              <stop offset="60%" stop-color="#3f3f16" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#1a2e05" stop-opacity="0.36"/>
            </linearGradient>
            <radialGradient id="${id}_ff" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95"/>
              <stop offset="50%" stop-color="#facc15" stop-opacity="0.45"/>
              <stop offset="100%" stop-color="#facc15" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="1200" height="720" fill="url(#${id}_sky)"/>
          <!-- Glowing Golden Harvest Full Moon -->
          <g transform="translate(960, 96)">
            <circle cx="0" cy="0" r="68" fill="#fde047" opacity="0.2"/>
            <circle cx="0" cy="0" r="42" fill="#fef08a" opacity="0.95"/>
            <circle cx="-12" cy="-8" r="7" fill="#facc15" opacity="0.45"/>
            <circle cx="14" cy="10" r="5" fill="#facc15" opacity="0.38"/>
          </g>
          <!-- Highland Stars -->
          <g fill="#fef9c3" opacity="0.85">
            <circle cx="130" cy="52" r="2.2"/><circle cx="290" cy="76" r="1.8"/><circle cx="460" cy="40" r="2.4"/>
            <circle cx="640" cy="64" r="1.9"/><circle cx="780" cy="36" r="2.3"/><circle cx="1100" cy="58" r="2"/>
          </g>
          <!-- Magical Glowing Fireflies (Đom Đóm) drifting over the Rice Terraces -->
          <g>
            <circle cx="180" cy="310" r="18" fill="url(#${id}_ff)"/><circle cx="180" cy="310" r="3.5" fill="#fef9c3"/>
            <circle cx="340" cy="440" r="22" fill="url(#${id}_ff)"/><circle cx="340" cy="440" r="4" fill="#fef9c3"/>
            <circle cx="520" cy="270" r="16" fill="url(#${id}_ff)"/><circle cx="520" cy="270" r="3" fill="#fef9c3"/>
            <circle cx="690" cy="480" r="20" fill="url(#${id}_ff)"/><circle cx="690" cy="480" r="3.8" fill="#fef9c3"/>
            <circle cx="840" cy="340" r="18" fill="url(#${id}_ff)"/><circle cx="840" cy="340" r="3.4" fill="#fef9c3"/>
            <circle cx="1020" cy="450" r="22" fill="url(#${id}_ff)"/><circle cx="1020" cy="450" r="4" fill="#fef9c3"/>
            <circle cx="260" cy="590" r="16" fill="url(#${id}_ff)"/><circle cx="260" cy="590" r="3" fill="#fef9c3"/>
            <circle cx="910" cy="580" r="19" fill="url(#${id}_ff)"/><circle cx="910" cy="580" r="3.6" fill="#fef9c3"/>
          </g>
        </svg>
      `;
    }
    if (seasonId === 'sahara') {
      // Sa Mạc Đêm Đầy Sao (Starry Desert Night)
      return `
        <svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" class="night-overlay-svg" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0f172a" stop-opacity="0.9"/>
              <stop offset="30%" stop-color="#312e81" stop-opacity="0.72"/>
              <stop offset="52%" stop-color="#581c87" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0.34"/>
            </linearGradient>
          </defs>
          <rect width="1200" height="720" fill="url(#${id}_sky)"/>
          <!-- Glowing Golden Crescent Moon -->
          <g transform="translate(980, 92)">
            <circle cx="0" cy="0" r="46" fill="#fde047" opacity="0.18"/>
            <path d="M12 -32 A34 34 0 1 0 12 32 A26 26 0 1 1 12 -32 Z" fill="#fef08a"/>
          </g>
          <!-- Desert Starfield -->
          <g fill="#fef9c3">
            <circle cx="96" cy="46" r="2.2"/><circle cx="210" cy="86" r="1.7"/><circle cx="340" cy="40" r="2.4"/>
            <circle cx="490" cy="66" r="1.8"/><circle cx="640" cy="32" r="2.5"/><circle cx="770" cy="78" r="1.6"/>
            <circle cx="860" cy="42" r="2.2"/><circle cx="1110" cy="64" r="2"/><circle cx="160" cy="118" r="1.5"/>
          </g>
        </svg>
      `;
    }
    if (seasonId === 'ocean') {
      // Biển Đêm Phát Quang (Bioluminescent Deep Night Reef)
      return `
        <svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" class="night-overlay-svg" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#020617" stop-opacity="0.72"/>
              <stop offset="45%" stop-color="#0c4a6e" stop-opacity="0.48"/>
              <stop offset="100%" stop-color="#042f2e" stop-opacity="0.44"/>
            </linearGradient>
            <radialGradient id="${id}_glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.8"/>
              <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="1200" height="720" fill="url(#${id}_water)"/>
          <!-- Bioluminescent floating plankton orbs -->
          <circle cx="160" cy="180" r="26" fill="url(#${id}_glow)"/>
          <circle cx="440" cy="120" r="20" fill="url(#${id}_glow)"/>
          <circle cx="820" cy="160" r="28" fill="url(#${id}_glow)"/>
          <circle cx="1050" cy="240" r="22" fill="url(#${id}_glow)"/>
          <circle cx="320" cy="480" r="24" fill="url(#${id}_glow)" opacity="0.65"/>
          <circle cx="900" cy="520" r="26" fill="url(#${id}_glow)" opacity="0.65"/>
          <g fill="#a5f3fc" opacity="0.85">
            <circle cx="160" cy="180" r="3.5"/><circle cx="440" cy="120" r="3"/><circle cx="820" cy="160" r="4"/>
            <circle cx="1050" cy="240" r="3.2"/><circle cx="620" cy="260" r="2.6"/><circle cx="260" cy="340" r="2.8"/>
          </g>
        </svg>
      `;
    }
    if (seasonId === 'volcano') {
      // Đêm Dung Nham Tím Huyền Ảo (Amethyst Plasma Volcano Night)
      return `
        <svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" class="night-overlay-svg" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#090314" stop-opacity="0.86"/>
              <stop offset="40%" stop-color="#3b0764" stop-opacity="0.56"/>
              <stop offset="75%" stop-color="#701a75" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#1e062c" stop-opacity="0.46"/>
            </linearGradient>
            <radialGradient id="${id}_orb" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#f0abfc" stop-opacity="0.9"/>
              <stop offset="50%" stop-color="#c026d3" stop-opacity="0.4"/>
              <stop offset="100%" stop-color="#701a75" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="1200" height="720" fill="url(#${id}_sky)"/>
          <g>
            <circle cx="190" cy="240" r="24" fill="url(#${id}_orb)"/><circle cx="190" cy="240" r="3.6" fill="#fae8ff"/>
            <circle cx="460" cy="160" r="28" fill="url(#${id}_orb)"/><circle cx="460" cy="160" r="4" fill="#fae8ff"/>
            <circle cx="760" cy="220" r="26" fill="url(#${id}_orb)"/><circle cx="760" cy="220" r="3.8" fill="#fae8ff"/>
            <circle cx="1020" cy="175" r="24" fill="url(#${id}_orb)"/><circle cx="1020" cy="175" r="3.5" fill="#fae8ff"/>
            <circle cx="310" cy="520" r="22" fill="url(#${id}_orb)" opacity="0.7"/><circle cx="880" cy="510" r="26" fill="url(#${id}_orb)" opacity="0.7"/>
          </g>
        </svg>
      `;
    }
    if (seasonId === 'moon') {
      // Trăng Máu Vũ Trụ (Blood Moon Crimson Eclipse)
      return `
        <svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" class="night-overlay-svg" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_red" cx="76%" cy="22%" r="56%">
              <stop offset="0%" stop-color="#ef4444" stop-opacity="0.58"/>
              <stop offset="38%" stop-color="#991b1b" stop-opacity="0.38"/>
              <stop offset="76%" stop-color="#450a0a" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#1c0409" stop-opacity="0.22"/>
            </radialGradient>
          </defs>
          <rect width="1200" height="720" fill="url(#${id}_red)"/>
          <!-- Crimson Nebula Streaks -->
          <path d="M0 95 Q380 25 760 110 T1200 70 L1200 180 Q760 220 380 140 T0 190 Z" fill="#dc2626" opacity="0.16"/>
          <g fill="#fecaca">
            <circle cx="140" cy="52" r="2"/><circle cx="320" cy="78" r="2.2"/><circle cx="540" cy="40" r="2.5"/>
            <circle cx="710" cy="64" r="1.8"/><circle cx="1090" cy="56" r="2.4"/>
          </g>
        </svg>
      `;
    }
    return '';
  }

  return {
    getSkyBackdropSVG,
    getBoardBackgroundSVG,
    getShopBannerSVG,
    getBushBackSVG,
    getBushFrontSVG,
    getNightBoardOverlaySVG,
  };
})();
