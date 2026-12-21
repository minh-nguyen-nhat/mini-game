// High-craft SVG Artwork for Critters, Hammers, Splat, and Lush Grass Bushes
// Every SVG instance gets unique gradient IDs so hidden screens/modals never break url(#id) fills.

window.GameSprites = (function () {
  let uidCounter = 1;
  function nextId(prefix) {
    return `${prefix}_${uidCounter++}`;
  }

  function getCritterSVG(type, whacked = false, extra = null) {
    // Native Map Critter Packs (Winter, Mù Cang Chải, Sahara, Ocean, Moon) including custom Pack Bosses & Puzzle overlays!
    const pack = extra && extra.themePack;
    if (pack) {
      const themed = themedCritterSVG(pack, type, whacked, extra);
      if (themed) return themed;
    }

    switch (type) {
      case 'mole':
        return moleSVG(whacked, extra);
      case 'special_mole':
        return specialMoleSVG(whacked);
      case 'bear':
        return bearSVG(whacked);
      case 'sparrow':
        return sparrowSVG(whacked);
      case 'hedgehog':
        return hedgehogSVG(whacked);
      case 'bee':
        return beeSVG(whacked);
      case 'king_mole':
        return kingMoleSVG(whacked);
      default:
        return moleSVG(whacked, extra);
    }
  }

  function iceArmorOverlay(id, frozenArmor) {
    if (!frozenArmor || frozenArmor <= 0) return '';
    return `
      <g>
        <polygon points="18,112 14,50 32,18 60,10 88,18 106,50 102,112" fill="rgba(56,189,248,0.42)" stroke="#bae6fd" stroke-width="2.8" stroke-linejoin="round"/>
        <polyline points="26,44 46,24 64,34 86,24" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.8"/>
        <line x1="30" y1="62" x2="48" y2="48" stroke="#ffffff" stroke-width="2.4" opacity="0.72" stroke-linecap="round"/>
        <text x="60" y="28" text-anchor="middle" font-size="16">❄️</text>
      </g>
    `;
  }

  function puzzleOverlay(extra, hatY = 0, signY = 6) {
    if (!extra) return '';
    const hatColors = {
      red: { main: '#ef4444', dark: '#991b1b', brim: '#fca5a5', icon: '★' },
      blue: { main: '#2563eb', dark: '#1e3a8a', brim: '#93c5fd', icon: '⚡' },
      yellow: { main: '#eab308', dark: '#854d0e', brim: '#fef08a', icon: '👑' },
      green: { main: '#16a34a', dark: '#14532d', brim: '#86efac', icon: '🍀' },
    };
    const hatCfg = extra.hatColor ? hatColors[extra.hatColor] : null;
    const hasMath = extra.mathLabel !== undefined && extra.mathLabel !== null;
    let out = '';
    if (hatCfg) {
      out += `
        <g transform="translate(0, ${hatY})">
          <path d="M24 34 C28 2, 92 2, 96 34 Z" fill="${hatCfg.main}" stroke="${hatCfg.dark}" stroke-width="2.6"/>
          <ellipse cx="60" cy="34" rx="40" ry="7.5" fill="${hatCfg.dark}"/>
          <ellipse cx="60" cy="32.5" rx="37" ry="5.5" fill="${hatCfg.brim}"/>
          <circle cx="60" cy="17" r="9.5" fill="#ffffff" stroke="${hatCfg.dark}" stroke-width="1.8"/>
          <text x="60" y="21.5" text-anchor="middle" font-size="11.5" font-weight="900" fill="${hatCfg.dark}">${hatCfg.icon}</text>
        </g>
      `;
    }
    if (hasMath) {
      out += `
        <g transform="translate(60, ${signY})">
          <rect x="-32" y="-22" width="64" height="34" rx="11" fill="#fffbeb" stroke="#d97706" stroke-width="3.4"/>
          <rect x="-28" y="-18" width="56" height="26" rx="8" fill="#fef3c7"/>
          <text x="0" y="3" text-anchor="middle" font-family="'Baloo 2', 'Nunito', sans-serif" font-size="24" font-weight="800" fill="#0f172a">${extra.mathLabel}</text>
        </g>
      `;
    }
    return out;
  }

  function themedCritterSVG(pack, type, whacked, extra = null) {
    const id = nextId(`th_${pack}_${type}`);
    const frozenArmor = extra && extra.frozenArmor ? extra.frozenArmor : 0;
    const hasPuzzle = Boolean(
      extra && ((extra.mathLabel !== undefined && extra.mathLabel !== null) || extra.hatColor)
    );
    const iceCls = (frozenArmor > 0 ? ' ice-encased-svg' : '') + (hasPuzzle ? ' puzzle-mole-svg' : '');
    const dizzy = whacked ? `<g class="dizzy-stars"><text x="24" y="18" font-size="15">⭐</text><text x="82" y="16" font-size="13">💫</text></g>` : '';
    const goldCrown = `
      <g transform="translate(0, -3)">
        <path d="M40 30 L44 12 L53 21 L60 8 L67 21 L76 12 L80 30 Z" fill="#fde047" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="60" cy="21" r="3" fill="#ec4899"/><circle cx="48" cy="23" r="2.2" fill="#38bdf8"/><circle cx="72" cy="23" r="2.2" fill="#38bdf8"/>
      </g>
    `;

    // ==================== 1. OCEAN PACK (Authentic Rich Reef Creatures) ====================
    if (pack === 'ocean') {
      if (type === 'mole') {
        // Cua Biển (Detailed Coral-Red Crab with big articulated claws, 6 side legs, glossy scalloped shell & bubbles)
        return `<svg viewBox="${hasPuzzle ? '-12 -24 144 144' : '-12 -14 144 134'}" class="critter-svg${iceCls}" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_b" cx="42%" cy="30%" r="68%">
              <stop offset="0%" stop-color="#fda4af"/>
              <stop offset="48%" stop-color="#ef4444"/>
              <stop offset="100%" stop-color="#991b1b"/>
            </radialGradient>
            <linearGradient id="${id}_cl" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fb7185"/>
              <stop offset="60%" stop-color="#dc2626"/>
              <stop offset="100%" stop-color="#7f1d1d"/>
            </linearGradient>
          </defs>
          ${dizzy}
          <!-- Tiny underwater bubbles -->
          <circle cx="106" cy="14" r="3.5" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.2" opacity="0.85"/>
          <circle cx="113" cy="24" r="2.2" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1" opacity="0.8"/>
          <!-- 3 pairs of jointed crab walking legs -->
          <g fill="none" stroke="#991b1b" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M24 82 L6 80 L2 92"/>
            <path d="M26 94 L8 96 L4 108"/>
            <path d="M32 104 L16 108 L14 116"/>
            <path d="M96 82 L114 80 L118 92"/>
            <path d="M94 94 L112 96 L116 108"/>
            <path d="M88 104 L104 108 L106 116"/>
          </g>
          <g fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M24 82 L6 80 L2 92"/>
            <path d="M26 94 L8 96 L4 108"/>
            <path d="M96 82 L114 80 L118 92"/>
            <path d="M94 94 L112 96 L116 108"/>
          </g>
          <!-- Articulated arms & big chunky crab pincers -->
          <path d="M26 70 L12 58 L12 42" fill="none" stroke="#b91c1c" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M12 48 C-6 42, -6 18, 12 12 C18 10, 22 18, 14 24 C10 28, 12 34, 19 35 C23 30, 22 23, 28 21 C35 26, 32 44, 18 48 Z" fill="url(#${id}_cl)" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
          <path d="M94 70 L108 58 L108 42" fill="none" stroke="#b91c1c" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M108 48 C126 42, 126 18, 108 12 C102 10, 98 18, 106 24 C110 28, 108 34, 101 35 C97 30, 98 23, 92 21 C85 26, 88 44, 102 48 Z" fill="url(#${id}_cl)" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
          <!-- Tall expressive stalk eyes -->
          <line x1="44" y1="48" x2="40" y2="28" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>
          <line x1="76" y1="48" x2="80" y2="28" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>
          <circle cx="40" cy="24" r="9" fill="#ffffff" stroke="#991b1b" stroke-width="2"/>
          <circle cx="80" cy="24" r="9" fill="#ffffff" stroke="#991b1b" stroke-width="2"/>
          ${whacked
            ? `<path d="M36 20 L44 28 M44 20 L36 28 M76 20 L84 28 M84 20 L76 28" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>`
            : `<circle cx="41" cy="24" r="4.5" fill="#0f172a"/><circle cx="39.5" cy="22.5" r="1.6" fill="#ffffff"/><circle cx="79" cy="24" r="4.5" fill="#0f172a"/><circle cx="77.5" cy="22.5" r="1.6" fill="#ffffff"/>`
          }
          <!-- Plump scalloped crab carapace with shine & speckles -->
          <path d="M20 78 C18 52, 36 40, 60 40 C84 40, 102 52, 100 78 C98 102, 82 114, 60 114 C38 114, 22 102, 20 78 Z" fill="url(#${id}_b)" stroke="#991b1b" stroke-width="2.2"/>
          <!-- Scalloped shell crown ridge & gloss -->
          <path d="M38 45 L44 39 L52 43 L60 37 L68 43 L76 39 L82 45" fill="none" stroke="#991b1b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M34 56 C40 48, 52 46, 62 47" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.5"/>
          <circle cx="78" cy="54" r="2.6" fill="#fecdd3" opacity="0.65"/>
          <circle cx="84" cy="60" r="2" fill="#fecdd3" opacity="0.55"/>
          <ellipse cx="60" cy="94" rx="28" ry="17" fill="#fecdd3" opacity="0.88"/>
          <ellipse cx="34" cy="74" rx="7" ry="4" fill="#fda4af" opacity="0.85"/>
          <ellipse cx="86" cy="74" rx="7" ry="4" fill="#fda4af" opacity="0.85"/>
          ${whacked ? `<circle cx="60" cy="76" r="4.5" fill="#7f1d1d"/>` : `<path d="M48 73 Q60 84 72 73" fill="none" stroke="#7f1d1d" stroke-width="2.8" stroke-linecap="round"/>`}
          ${puzzleOverlay(extra, 6, 0)}
          ${iceArmorOverlay(id, frozenArmor)}
        </svg>`;
      }
      if (type === 'special_mole') {
        // Cá Hề Hoàng Gia (Royal Clownfish with vibrant orange-gold body, crisp black-bordered white tropical bands, veined dorsal/pectoral/tail fins & royal crown!)
        return `<svg viewBox="-12 -10 144 134" class="critter-svg special-glow" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_g" cx="42%" cy="32%" r="68%">
              <stop offset="0%" stop-color="#fde047"/>
              <stop offset="48%" stop-color="#f97316"/>
              <stop offset="100%" stop-color="#c2410c"/>
            </radialGradient>
            <linearGradient id="${id}_fn" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fdba74"/>
              <stop offset="70%" stop-color="#f97316"/>
              <stop offset="100%" stop-color="#7c2d12"/>
            </linearGradient>
          </defs>
          <circle cx="60" cy="64" r="56" fill="#fef08a" opacity="0.34"/>
          <!-- Rising water bubbles -->
          <circle cx="14" cy="30" r="4" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.2" opacity="0.85"/>
          <circle cx="106" cy="26" r="3" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.2" opacity="0.85"/>
          <!-- Fluttering veined dorsal fin behind crown -->
          <path d="M36 34 C42 16, 78 16, 84 34 Z" fill="url(#${id}_fn)" stroke="#431407" stroke-width="2"/>
          ${goldCrown}
          <!-- Swaying fan tail peeking behind right -->
          <path d="M88 94 C104 82, 118 82, 116 98 C114 110, 102 114, 88 108 Z" fill="url(#${id}_fn)" stroke="#431407" stroke-width="2"/>
          <path d="M94 98 L111 94 M94 103 L110 104" stroke="#431407" stroke-width="1.4" opacity="0.65"/>
          <!-- Veined pectoral side fins with classic dark clownfish rim -->
          <path d="M26 70 C6 60, -2 72, 6 86 C12 94, 24 90, 28 82 Z" fill="url(#${id}_fn)" stroke="#431407" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M94 70 C114 60, 122 72, 114 86 C108 94, 96 90, 92 82 Z" fill="url(#${id}_fn)" stroke="#431407" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M22 76 L8 74 M22 80 L10 83" stroke="#7c2d12" stroke-width="1.3" opacity="0.65"/>
          <path d="M98 76 L112 74 M98 80 L110 83" stroke="#7c2d12" stroke-width="1.3" opacity="0.65"/>
          <!-- Plump tropical clownfish body -->
          <path d="M24 114 C20 56, 34 28, 60 28 C86 28, 100 56, 96 114 Z" fill="url(#${id}_g)" stroke="#431407" stroke-width="2.2"/>
          <!-- Iconic black-bordered white clownfish bands -->
          <path d="M26 76 Q60 62 94 76 L96 90 Q60 76 24 90 Z" fill="#ffffff" stroke="#1e293b" stroke-width="2.2"/>
          <path d="M26 102 Q60 94 94 102 L95 112 Q60 105 25 112 Z" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
          <!-- Subtle shimmering golden scale arcs -->
          <path d="M46 40 Q52 44 58 40 M62 40 Q68 44 74 40" fill="none" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
          ${eyesBlock(whacked, 52, 16, '#1e293b')}
          <!-- Cute puckered fish lips & rosy cheeks -->
          <ellipse cx="60" cy="64" rx="7.5" ry="4.5" fill="#fb7185" stroke="#9f1239" stroke-width="1.4"/>
          <ellipse cx="60" cy="64" rx="3.2" ry="1.8" fill="#881337"/>
          <ellipse cx="35" cy="61" rx="6" ry="3.5" fill="#fda4af" opacity="0.78"/>
          <ellipse cx="85" cy="61" rx="6" ry="3.5" fill="#fda4af" opacity="0.78"/>
        </svg>`;
      }
      if (type === 'bear') {
        // Cá Mập Xanh (Authentic Steel-Blue Great White Shark with notched dorsal fin, gill slits, pectoral fins, pure white belly & double row of sharp teeth!)
        return `<svg viewBox="-10 -6 140 126" class="critter-svg friendly-animal" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_s" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#93c5fd"/>
              <stop offset="45%" stop-color="#3b82f6"/>
              <stop offset="100%" stop-color="#1e3a8a"/>
            </linearGradient>
          </defs>
          ${whacked ? `<text x="88" y="22" font-size="18">💢</text>` : ''}
          <!-- Iconic curved tall dorsal fin with battle notch -->
          <path d="M48 28 C52 6, 68 2, 76 16 L71 20 L76 28 Z" fill="#2563eb" stroke="#172554" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Swept hydro-dynamic pectoral fins -->
          <path d="M24 78 C6 82, -4 96, 4 104 C12 106, 22 100, 26 94 Z" fill="#2563eb" stroke="#172554" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M96 78 C114 82, 124 96, 116 104 C108 106, 98 100, 94 94 Z" fill="#2563eb" stroke="#172554" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Sleek ocean-blue shark body -->
          <path d="M20 116 C18 52, 34 22, 60 22 C86 22, 102 52, 100 116 Z" fill="url(#${id}_s)" stroke="#172554" stroke-width="2.2"/>
          <!-- Subtle underwater light highlight on forehead -->
          <path d="M42 32 Q60 26 78 32" fill="none" stroke="#dbeafe" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
          <!-- Crisp white shark underbelly -->
          <path d="M30 116 C30 78, 42 64, 60 64 C78 64, 90 78, 90 116 Z" fill="#f8fafc" stroke="#93c5fd" stroke-width="1.5"/>
          <!-- 3 iconic shark gill slits on both cheeks -->
          <g stroke="#172554" stroke-width="2" stroke-linecap="round" opacity="0.72">
            <path d="M24 64 Q27 68 24 72"/><path d="M29 66 Q32 70 29 74"/><path d="M34 68 Q36 71 34 74"/>
            <path d="M96 64 Q93 68 96 72"/><path d="M91 66 Q88 70 91 74"/><path d="M86 68 Q84 71 86 74"/>
          </g>
          <!-- Nostrils & fierce angled shark eyes -->
          <circle cx="53" cy="56" r="1.8" fill="#172554"/>
          <circle cx="67" cy="56" r="1.8" fill="#172554"/>
          ${eyesBlock(whacked, 48, 18, '#0f172a')}
          <path d="M33 38 L51 44 M87 38 L69 44" stroke="#0f172a" stroke-width="3.4" stroke-linecap="round"/>
          <!-- Wide toothy shark grin with pink inner mouth & sharp jagged teeth -->
          <path d="M36 72 Q60 94 84 72 Q60 66 36 72 Z" fill="#7f1d1d" stroke="#172554" stroke-width="2" stroke-linejoin="round"/>
          <ellipse cx="60" cy="83" rx="12" ry="4.5" fill="#fb7185"/>
          <!-- Upper sharp white teeth -->
          <path d="M40 72 L44 80 L48 71 L52 80 L56 70 L60 80 L64 70 L68 80 L72 71 L76 80 L80 72 Z" fill="#ffffff"/>
          <!-- Lower mini teeth -->
          <path d="M47 84 L50 79 L53 85 M67 85 L70 79 L73 84" fill="#ffffff"/>
        </svg>`;
      }
      if (type === 'sparrow') {
        // Mực Ống Hồng (Authentic Coral-Pink/Rose Reef Squid with arrow mantle fins, speckled chromatophores, curling sucker tentacles & ink puff!)
        return `<svg viewBox="-10 -6 140 128" class="critter-svg friendly-animal" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_q" cx="42%" cy="28%" r="68%">
              <stop offset="0%" stop-color="#fbcfe8"/>
              <stop offset="50%" stop-color="#ec4899"/>
              <stop offset="100%" stop-color="#9d174d"/>
            </radialGradient>
          </defs>
          <!-- Arrowhead torpedo squid mantle fins on top -->
          <path d="M38 36 L14 22 C14 14, 34 12, 54 18 Z" fill="#db2777" stroke="#831843" stroke-width="2" stroke-linejoin="round"/>
          <path d="M82 36 L106 22 C106 14, 86 12, 66 18 Z" fill="#db2777" stroke="#831843" stroke-width="2" stroke-linejoin="round"/>
          <!-- Curling squid tentacles with cute pale suction cups -->
          <path d="M34 88 C20 96, 10 92, 8 104 C8 112, 22 114, 32 104" fill="none" stroke="#be185d" stroke-width="8.5" stroke-linecap="round"/>
          <path d="M34 88 C20 96, 10 92, 8 104 C8 112, 22 114, 32 104" fill="none" stroke="#f472b6" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M86 88 C100 96, 110 92, 112 104 C112 112, 98 114, 88 104" fill="none" stroke="#be185d" stroke-width="8.5" stroke-linecap="round"/>
          <path d="M86 88 C100 96, 110 92, 112 104 C112 112, 98 114, 88 104" fill="none" stroke="#f472b6" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M46 92 Q42 108 36 116 M60 94 L60 116 M74 92 Q78 108 84 116" fill="none" stroke="#be185d" stroke-width="7.5" stroke-linecap="round"/>
          <path d="M46 92 Q42 108 36 116 M60 94 L60 116 M74 92 Q78 108 84 116" fill="none" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
          <!-- Suction cup dots -->
          <circle cx="16" cy="106" r="2.2" fill="#fce7f3"/><circle cx="24" cy="107" r="2.2" fill="#fce7f3"/>
          <circle cx="104" cy="106" r="2.2" fill="#fce7f3"/><circle cx="96" cy="107" r="2.2" fill="#fce7f3"/>
          <!-- Sleek bullet-shaped squid mantle & head -->
          <path d="M28 84 C24 44, 38 12, 60 12 C82 12, 96 44, 92 84 C90 96, 78 100, 60 100 C42 100, 30 96, 28 84 Z" fill="url(#${id}_q)" stroke="#831843" stroke-width="2.2"/>
          <!-- Speckled reef chromatophore spots & gloss -->
          <path d="M40 34 C44 22, 52 18, 60 18" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.55"/>
          <circle cx="75" cy="30" r="4.5" fill="#fbcfe8" opacity="0.65"/>
          <circle cx="82" cy="40" r="3" fill="#fbcfe8" opacity="0.55"/>
          <circle cx="42" cy="44" r="3" fill="#be185d" opacity="0.4"/>
          <!-- Big glossy squid eyes & cheeky ink-puffing O-mouth -->
          <circle cx="44" cy="62" r="10" fill="#ffffff" stroke="#831843" stroke-width="1.8"/>
          <circle cx="76" cy="62" r="10" fill="#ffffff" stroke="#831843" stroke-width="1.8"/>
          ${whacked
            ? `<path d="M40 58 L48 66 M48 58 L40 66 M72 58 L80 66 M80 58 L72 66" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>`
            : `<circle cx="45" cy="62" r="5" fill="#0f172a"/><circle cx="43.2" cy="60" r="1.8" fill="#ffffff"/><circle cx="75" cy="62" r="5" fill="#0f172a"/><circle cx="73.2" cy="60" r="1.8" fill="#ffffff"/>`}
          <ellipse cx="32" cy="74" rx="5.5" ry="3.2" fill="#f9a8d4" opacity="0.8"/>
          <ellipse cx="88" cy="74" rx="5.5" ry="3.2" fill="#f9a8d4" opacity="0.8"/>
          <!-- Siphon mouth + mini ink puff droplet -->
          <ellipse cx="60" cy="79" rx="7.5" ry="6" fill="#500724" stroke="#f9a8d4" stroke-width="1.4"/>
          <circle cx="60" cy="79" r="3.2" fill="#0f172a"/>
          <path d="M98 76 C104 70, 114 74, 110 82 C106 86, 98 83, 98 76 Z" fill="#1e293b" stroke="#475569" stroke-width="1.2"/>
          <circle cx="115" cy="70" r="2.6" fill="#1e293b"/>
        </svg>`;
      }
      if (type === 'hedgehog') {
        // Cá Nóc Gai (Authentic Sandy-Ochre / Olive-Gold Spotted Pufferfish with cream belly, sharp ivory spines, fluttering mini fins & bubble!)
        return `<svg viewBox="-12 -8 144 130" class="critter-svg friendly-animal" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_p" cx="42%" cy="32%" r="68%">
              <stop offset="0%" stop-color="#fde68a"/>
              <stop offset="52%" stop-color="#d97706"/>
              <stop offset="100%" stop-color="#78350f"/>
            </radialGradient>
          </defs>
          <!-- Sharp ivory radial pufferfish spines all around -->
          <g fill="#fef9c3" stroke="#78350f" stroke-width="2" stroke-linejoin="round">
            <polygon points="54,28 60,6 66,28"/>
            <polygon points="34,36 22,14 44,28"/>
            <polygon points="86,36 98,14 76,28"/>
            <polygon points="22,52 4,38 28,42"/>
            <polygon points="98,52 116,38 92,42"/>
            <polygon points="20,72 0,68 22,62"/>
            <polygon points="100,72 120,68 98,62"/>
            <polygon points="24,90 8,98 30,82"/>
            <polygon points="96,90 112,98 90,82"/>
            <polygon points="40,104 30,118 50,102"/>
            <polygon points="80,104 90,118 70,102"/>
          </g>
          <!-- Translucent fluttering side puffer fins -->
          <ellipse cx="14" cy="68" rx="11" ry="7" transform="rotate(-18 14 68)" fill="#fef08a" stroke="#92400e" stroke-width="1.8" opacity="0.9"/>
          <ellipse cx="106" cy="68" rx="11" ry="7" transform="rotate(18 106 68)" fill="#fef08a" stroke="#92400e" stroke-width="1.8" opacity="0.9"/>
          <!-- Puffed-up round sandy-ochre pufferfish body -->
          <circle cx="60" cy="66" r="40" fill="url(#${id}_p)" stroke="#78350f" stroke-width="2.2"/>
          <!-- Cream-white lower puffer belly -->
          <path d="M23 76 C28 96, 42 106, 60 106 C78 106, 92 96, 97 76 Q60 66 23 76 Z" fill="#fef3c7" opacity="0.95"/>
          <!-- Natural leopard/polka pufferfish reef spots on upper back -->
          <g fill="#78350f" opacity="0.55">
            <circle cx="46" cy="36" r="4"/><circle cx="60" cy="33" r="3.5"/><circle cx="74" cy="37" r="4.2"/>
            <circle cx="34" cy="48" r="3.2"/><circle cx="86" cy="48" r="3.2"/>
          </g>
          <!-- Mini white spine studs on body surface -->
          <circle cx="38" cy="86" r="2.2" fill="#d97706" opacity="0.5"/>
          <circle cx="60" cy="96" r="2.2" fill="#d97706" opacity="0.5"/>
          <circle cx="82" cy="86" r="2.2" fill="#d97706" opacity="0.5"/>
          <!-- Wide startled puffer eyes -->
          <circle cx="43" cy="56" r="9.5" fill="#ffffff" stroke="#78350f" stroke-width="1.8"/>
          <circle cx="77" cy="56" r="9.5" fill="#ffffff" stroke="#78350f" stroke-width="1.8"/>
          ${whacked
            ? `<path d="M39 52 L47 60 M47 52 L39 60 M73 52 L81 60 M81 52 L73 60" stroke="#451a03" stroke-width="2.5" stroke-linecap="round"/>`
            : `<circle cx="44" cy="56" r="4.5" fill="#1c1917"/><circle cx="42.5" cy="54.2" r="1.6" fill="#ffffff"/><circle cx="76" cy="56" r="4.5" fill="#1c1917"/><circle cx="74.5" cy="54.2" r="1.6" fill="#ffffff"/>`}
          <ellipse cx="34" cy="69" rx="6" ry="3.5" fill="#fb923c" opacity="0.6"/>
          <ellipse cx="86" cy="69" rx="6" ry="3.5" fill="#fb923c" opacity="0.6"/>
          <!-- Cute puckered pouty O-lips + little bubble -->
          <ellipse cx="60" cy="72" rx="7.5" ry="5.5" fill="#fb7185" stroke="#9f1239" stroke-width="1.8"/>
          <circle cx="60" cy="72" r="2.5" fill="#881337"/>
          <circle cx="74" cy="76" r="3.2" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.2"/>
        </svg>`;
      }
      if (type === 'bee') {
        // Sứa Phát Quang (Authentic Translucent Aqua-Violet Bioluminescent Electric Jellyfish with lacy oral arms & electric sparks!)
        return `<svg viewBox="-10 -8 140 130" class="critter-svg friendly-animal" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_j" cx="42%" cy="28%" r="72%">
              <stop offset="0%" stop-color="#f0f9ff"/>
              <stop offset="42%" stop-color="#38bdf8" stop-opacity="0.92"/>
              <stop offset="82%" stop-color="#8b5cf6" stop-opacity="0.92"/>
              <stop offset="100%" stop-color="#4c1d95"/>
            </radialGradient>
          </defs>
          <!-- Flowing translucent lacy oral arms + curling electric tentacles -->
          <path d="M44 74 C38 88, 48 96, 42 114" fill="none" stroke="#c4b5fd" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
          <path d="M60 76 C66 90, 54 100, 60 116" fill="none" stroke="#a5f3fc" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
          <path d="M76 74 C82 88, 72 96, 78 114" fill="none" stroke="#c4b5fd" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
          <g stroke="#0284c7" stroke-width="2.8" fill="none" stroke-linecap="round">
            <path d="M28 74 L20 88 L28 100 L22 114"/>
            <path d="M92 74 L100 88 L92 100 L98 114"/>
            <path d="M48 76 L42 92 L50 104 L45 116"/>
            <path d="M72 76 L78 92 L70 104 L75 116"/>
          </g>
          <!-- Mini yellow electric zaps crackling around tentacles -->
          <polygon points="10,74 4,84 10,84 8,92 16,81 10,81" fill="#fef08a" stroke="#ca8a04" stroke-width="0.9"/>
          <polygon points="110,74 104,84 110,84 108,92 116,81 110,81" fill="#fef08a" stroke="#ca8a04" stroke-width="0.9"/>
          <!-- Translucent scalloped crystal jellyfish bell -->
          <path d="M14 72 C12 28, 32 12, 60 12 C88 12, 108 28, 106 72 Q94 84 82 74 Q71 84 60 74 Q49 84 38 74 Q26 84 14 72 Z" fill="url(#${id}_j)" stroke="#4c1d95" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Glowing internal bioluminescent radial lobes & neon spots -->
          <ellipse cx="60" cy="36" rx="22" ry="12" fill="#e0f2fe" opacity="0.32"/>
          <path d="M30 42 C34 26, 46 20, 58 20" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.72"/>
          <circle cx="78" cy="28" r="4.5" fill="#a5f3fc" opacity="0.8"/>
          <circle cx="88" cy="38" r="3" fill="#e9d5ff" opacity="0.8"/>
          <circle cx="32" cy="36" r="3.2" fill="#a5f3fc" opacity="0.75"/>
          <!-- Cute sparkling jellyfish eyes & tiny smile -->
          ${eyesBlock(whacked, 52, 15, '#1e1b4b')}
          <ellipse cx="36" cy="61" rx="5.5" ry="3.2" fill="#f0abfc" opacity="0.75"/>
          <ellipse cx="84" cy="61" rx="5.5" ry="3.2" fill="#f0abfc" opacity="0.75"/>
          <path d="M54 63 Q60 68 66 63" fill="none" stroke="#1e1b4b" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`;
      }
    }

    // ==================== 2. SAHARA PACK ====================
    if (pack === 'sahara') {
      if (type === 'mole') {
        // Sand-Ochre Desert Horned Lizard (shares warm sand-ochre family with Lion & Scorpion)
        return `<svg viewBox="${hasPuzzle ? '-6 -24 132 144' : '-6 -14 132 134'}" class="critter-svg${iceCls}" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_l" cx="44%" cy="32%" r="68%">
              <stop offset="0%" stop-color="#fcd34d"/>
              <stop offset="56%" stop-color="#d97706"/>
              <stop offset="100%" stop-color="#92400e"/>
            </radialGradient>
          </defs>
          ${dizzy}
          <!-- Curled spotted lizard tail peeking up on right -->
          <path d="M84 108 C108 104, 118 82, 112 64 C108 54, 96 52, 94 61 C92 68, 100 71, 103 66" fill="none" stroke="#b45309" stroke-width="11" stroke-linecap="round"/>
          <path d="M84 108 C108 104, 118 82, 112 64 C108 54, 96 52, 94 61 C92 68, 100 71, 103 66" fill="none" stroke="#f59e0b" stroke-width="7" stroke-linecap="round"/>
          <!-- Narrower lizard torso/neck -->
          <path d="M34 114 C32 88, 38 72, 46 66 L74 66 C82 72, 88 88, 86 114 Z" fill="url(#${id}_l)" stroke="#78350f" stroke-width="2"/>
          <ellipse cx="60" cy="96" rx="19" ry="18" fill="#fef3c7" opacity="0.92"/>
          <!-- Dorsal crest spines on crown -->
          <path d="M44 26 L49 13 L55 22 L60 9 L65 22 L71 13 L76 26 Z" fill="#f59e0b" stroke="#78350f" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Cheek frill horns -->
          <path d="M24 52 L12 48 L22 60 L14 66 L28 66 Z" fill="#f59e0b" stroke="#78350f" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M96 52 L108 48 L98 60 L106 66 L92 66 Z" fill="#f59e0b" stroke="#78350f" stroke-width="1.6" stroke-linejoin="round"/>
          <!-- Broad diamond-shaped gecko/agama head -->
          <path d="M60 22 C80 22, 98 36, 98 54 C98 68, 80 76, 60 76 C40 76, 22 68, 22 54 C22 36, 40 22, 60 22 Z" fill="url(#${id}_l)" stroke="#78350f" stroke-width="2.2"/>
          <!-- Desert speckles on forehead -->
          <circle cx="60" cy="34" r="3" fill="#92400e" opacity="0.55"/>
          <circle cx="51" cy="38" r="2.2" fill="#92400e" opacity="0.5"/>
          <circle cx="69" cy="38" r="2.2" fill="#92400e" opacity="0.5"/>
          <!-- Raised reptilian eye ridges -->
          <circle cx="40" cy="44" r="11" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>
          <circle cx="80" cy="44" r="11" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>
          ${eyesBlock(whacked, 44, 20, '#451a03')}
          <!-- Little lizard nostrils -->
          <circle cx="55" cy="56" r="1.8" fill="#451a03"/>
          <circle cx="65" cy="56" r="1.8" fill="#451a03"/>
          <!-- Wide cheeky grin + tiny pink tongue -->
          ${whacked ? `<circle cx="60" cy="66" r="4.5" fill="#7f1d1d"/>` : `<path d="M38 62 Q60 73 82 62" fill="none" stroke="#451a03" stroke-width="2.6" stroke-linecap="round"/><path d="M68 66 Q74 75 70 79 Q66 76 65 68 Z" fill="#fb7185" stroke="#9f1239" stroke-width="1.2"/>`}
          <!-- Two tiny 3-toed lizard hands gripping front -->
          <path d="M30 88 L22 84 M30 88 L21 90 M30 88 L24 95" stroke="#92400e" stroke-width="3" stroke-linecap="round"/>
          <path d="M90 88 L98 84 M90 88 L99 90 M90 88 L96 95" stroke="#92400e" stroke-width="3" stroke-linecap="round"/>
          ${puzzleOverlay(extra, -4, 0)}
          ${iceArmorOverlay(id, frozenArmor)}
        </svg>`;
      }
      if (type === 'special_mole') {
        // Golden Egyptian Scarab Beetle (horned beetle head, 6 jointed legs, spread golden wings, split elytra carapace!)
        return `<svg viewBox="-12 -10 144 134" class="critter-svg special-glow" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_sc" cx="44%" cy="30%" r="68%">
              <stop offset="0%" stop-color="#fef9c3"/>
              <stop offset="48%" stop-color="#facc15"/>
              <stop offset="100%" stop-color="#b45309"/>
            </radialGradient>
            <linearGradient id="${id}_sw" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="60%" stop-color="#fbbf24"/>
              <stop offset="100%" stop-color="#d97706"/>
            </linearGradient>
          </defs>
          <circle cx="60" cy="64" r="56" fill="#fef08a" opacity="0.34"/>
          <!-- Spread gleaming scarab wings -->
          <path d="M40 56 C14 40, -6 48, 2 72 C8 88, 28 84, 42 74 Z" fill="url(#${id}_sw)" stroke="#92400e" stroke-width="2"/>
          <path d="M80 56 C106 40, 126 48, 118 72 C112 88, 92 84, 78 74 Z" fill="url(#${id}_sw)" stroke="#92400e" stroke-width="2"/>
          <path d="M36 62 Q16 58 8 68 M38 68 Q22 72 14 78" fill="none" stroke="#92400e" stroke-width="1.4" opacity="0.55"/>
          <path d="M84 62 Q104 58 112 68 M82 68 Q98 72 106 78" fill="none" stroke="#92400e" stroke-width="1.4" opacity="0.55"/>
          <!-- 6 jointed golden-bronze beetle legs -->
          <g fill="none" stroke="#78350f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
            <path d="M36 48 L18 36 L10 24"/>
            <path d="M84 48 L102 36 L110 24"/>
            <path d="M30 74 L12 76 L6 88"/>
            <path d="M90 74 L108 76 L114 88"/>
            <path d="M34 94 L18 100 L14 112"/>
            <path d="M86 94 L102 100 L106 112"/>
          </g>
          <g fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M36 48 L18 36 L10 24"/>
            <path d="M84 48 L102 36 L110 24"/>
            <path d="M30 74 L12 76 L6 88"/>
            <path d="M90 74 L108 76 L114 88"/>
            <path d="M34 94 L18 100 L14 112"/>
            <path d="M86 94 L102 100 L106 112"/>
          </g>
          <!-- Glowing solar orb / pharaoh disc held between beetle mandibles -->
          <circle cx="60" cy="10" r="10" fill="#fde047" stroke="#b45309" stroke-width="2"/>
          <circle cx="57" cy="7" r="3.2" fill="#ffffff" opacity="0.8"/>
          <!-- Curved scarab mandibles/horns framing the sun disc -->
          <path d="M44 30 C32 20, 34 8, 48 12 C42 16, 44 22, 50 26 Z" fill="#d97706" stroke="#78350f" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M76 30 C88 20, 86 8, 72 12 C78 16, 76 22, 70 26 Z" fill="#d97706" stroke="#78350f" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Ovoid split beetle carapace (elytra) -->
          <path d="M26 74 C24 52, 38 42, 60 42 C82 42, 96 52, 94 74 C93 98, 80 114, 60 114 C40 114, 27 98, 26 74 Z" fill="url(#${id}_sc)" stroke="#78350f" stroke-width="2.2"/>
          <!-- Center split seam of beetle wing-cases + glossy ribbed grooves -->
          <line x1="60" y1="62" x2="60" y2="113" stroke="#78350f" stroke-width="2.6"/>
          <path d="M44 68 Q40 88 46 106 M76 68 Q80 88 74 106" fill="none" stroke="#92400e" stroke-width="1.6" opacity="0.45"/>
          <ellipse cx="45" cy="80" rx="6" ry="14" transform="rotate(-8 45 80)" fill="#ffffff" opacity="0.28"/>
          <!-- Curved thoracic shield (pronotum) + turquoise Egyptian collar gem -->
          <path d="M30 58 C34 40, 44 34, 60 34 C76 34, 86 40, 90 58 Q60 68 30 58 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
          <path d="M38 56 Q60 65 82 56" fill="none" stroke="#06b6d4" stroke-width="4" stroke-linecap="round"/>
          <polygon points="60,54 66,61 60,68 54,61" fill="#38bdf8" stroke="#ffffff" stroke-width="1.3"/>
          <!-- Armored beetle head plate -->
          <ellipse cx="60" cy="36" rx="20" ry="13" fill="#eab308" stroke="#78350f" stroke-width="2"/>
          ${eyesBlock(whacked, 37, 11, '#451a03')}
        </svg>`;
      }
      if (type === 'bear') {
        // Desert Lion (polished layered mane, ears, muzzle & whiskers)
        return `<svg viewBox="-4 -4 128 124" class="critter-svg friendly-animal" aria-hidden="true">
          ${whacked ? `<text x="88" y="22" font-size="18">💢</text>` : ''}
          <!-- Fluffy multi-tuft spiky lion mane -->
          <path d="M16 104 L8 80 L16 64 L10 44 L24 34 L26 16 L44 20 L60 6 L76 20 L94 16 L96 34 L110 44 L104 64 L112 80 L104 104 Z" fill="#9a3412" stroke="#431407" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M22 96 L18 74 L24 58 L22 42 L36 34 L42 22 L60 16 L78 22 L84 34 L98 42 L96 58 L102 74 L98 96 Z" fill="#b45309" opacity="0.65"/>
          <!-- Rounded lion ears peeking out -->
          <circle cx="32" cy="32" r="10.5" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
          <circle cx="32" cy="32" r="5" fill="#fde68a"/>
          <circle cx="88" cy="32" r="10.5" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
          <circle cx="88" cy="32" r="5" fill="#fde68a"/>
          <!-- Lion head & chest -->
          <path d="M28 114 C28 60, 34 30, 60 30 C86 30, 92 60, 92 114 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
          <ellipse cx="60" cy="100" rx="22" ry="16" fill="#fef3c7" opacity="0.88"/>
          <!-- Pronounced lion snout/muzzle -->
          <ellipse cx="51" cy="72" rx="11" ry="9" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
          <ellipse cx="69" cy="72" rx="11" ry="9" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
          <polygon points="51,60 69,60 60,69" fill="#451a03"/>
          <!-- Whiskers -->
          <path d="M36 69 L24 66 M36 74 L24 75 M84 69 L96 66 M84 74 L96 75" stroke="#451a03" stroke-width="1.8" stroke-linecap="round"/>
          ${eyesBlock(whacked, 49, 14, '#1c1917')}
          <path d="M37 40 L51 45 M83 40 L69 45" stroke="#451a03" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M51 77 Q60 73 69 77" fill="none" stroke="#451a03" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M53 76 L55 82 L57 76 M63 76 L65 82 L67 76" fill="#ffffff"/>
        </svg>`;
      }
      if (type === 'sparrow') {
        // Desert Vulture (bald head + hooked raptor beak + fluffy jagged neck ruff + broad hunched dark-gold feathered wings!)
        return `<svg viewBox="-8 -6 136 126" class="critter-svg friendly-animal" aria-hidden="true">
          <!-- Broad hunched layered vulture wings curving high behind shoulders -->
          <path d="M36 58 C12 46, -2 62, 4 94 C10 110, 26 114, 38 110 Z" fill="#92400e" stroke="#451a03" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M84 58 C108 46, 122 62, 116 94 C110 110, 94 114, 82 110 Z" fill="#92400e" stroke="#451a03" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Scalloped wing feather layers -->
          <path d="M12 72 Q22 76 30 70 M10 86 Q20 90 29 84 M14 100 Q24 102 32 97" fill="none" stroke="#facc15" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
          <path d="M108 72 Q98 76 90 70 M110 86 Q100 90 91 84 M106 100 Q96 102 88 97" fill="none" stroke="#facc15" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
          <!-- Vulture golden-bronze body -->
          <path d="M28 114 C28 74, 36 56, 60 56 C84 56, 92 74, 92 114 Z" fill="#eab308" stroke="#78350f" stroke-width="2"/>
          <ellipse cx="60" cy="96" rx="22" ry="18" fill="#fef08a" opacity="0.72"/>
          <!-- Iconic fluffy jagged cream neck ruff/collar -->
          <path d="M26 62 L34 52 L42 60 L50 50 L60 58 L70 50 L78 60 L86 52 L94 62 L88 74 L76 68 L68 78 L60 70 L52 78 L44 68 L32 74 Z" fill="#fef9c3" stroke="#a16207" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Hunched bald neck -->
          <path d="M46 56 C46 42, 48 36, 60 36 C72 36, 74 42, 74 56 Z" fill="#fed7aa" stroke="#9a3412" stroke-width="1.8"/>
          <!-- Bald peach-tan vulture head + tiny wispy top feathers -->
          <path d="M56 16 Q52 8 47 11 M60 15 Q62 6 67 10 M64 17 Q70 11 73 15" fill="none" stroke="#92400e" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="58" cy="32" rx="20" ry="16" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>
          <!-- Head wrinkle line -->
          <path d="M48 22 Q58 19 67 22" fill="none" stroke="#c2410c" stroke-width="1.4" opacity="0.5"/>
          <!-- Sly half-lidded vulture eyes -->
          ${whacked
            ? eyesBlock(true, 31, 10, '#451a03')
            : `<circle cx="48" cy="31" r="5.2" fill="#ffffff" stroke="#451a03" stroke-width="1.4"/><circle cx="49" cy="32" r="2.6" fill="#1c1917"/><circle cx="67" cy="31" r="5.2" fill="#ffffff" stroke="#451a03" stroke-width="1.4"/><circle cx="68" cy="32" r="2.6" fill="#1c1917"/><path d="M41 26 L54 30 M74 26 L61 30" stroke="#7c2d12" stroke-width="3" stroke-linecap="round"/>`}
          <!-- Big prominent curved hooked raptor beak -->
          <path d="M51 37 C58 35, 75 36, 82 46 C85 52, 82 61, 74 63 C75 56, 70 50, 56 49 Z" fill="#facc15" stroke="#78350f" stroke-width="2.1" stroke-linejoin="round"/>
          <path d="M55 44 Q70 45 77 54" fill="none" stroke="#92400e" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="63" cy="40" r="1.6" fill="#78350f"/>
        </svg>`;
      }
      if (type === 'hedgehog') {
        // Desert Scorpion (HUGE raised lobster-like pincers + arched beaded tail with glowing stinger + plated carapace!)
        return `<svg viewBox="-12 -8 144 128" class="critter-svg friendly-animal" aria-hidden="true">
          <!-- Arched segmented scorpion tail curving high over head with sharp stinger -->
          <circle cx="60" cy="44" r="9" fill="#92400e" stroke="#451a03" stroke-width="2"/>
          <circle cx="65" cy="31" r="8.2" fill="#b45309" stroke="#451a03" stroke-width="2"/>
          <circle cx="75" cy="20" r="7.6" fill="#d97706" stroke="#451a03" stroke-width="2"/>
          <circle cx="88" cy="14" r="7" fill="#f59e0b" stroke="#451a03" stroke-width="2"/>
          <!-- Venom bulb (telson) + curved sharp stinger + glowing venom drop -->
          <ellipse cx="99" cy="20" rx="8.5" ry="6.5" transform="rotate(28 99 20)" fill="#facc15" stroke="#78350f" stroke-width="2"/>
          <path d="M105 24 C112 31, 108 42, 95 41 C100 36, 100 31, 96 27 Z" fill="#451a03"/>
          <circle cx="93" cy="44" r="2.8" fill="#fde047" stroke="#92400e" stroke-width="1"/>
          <!-- 3 pairs of curved jointed scorpion legs along lower sides -->
          <g fill="none" stroke="#78350f" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M34 80 L16 84 L10 96"/>
            <path d="M36 94 L18 100 L14 112"/>
            <path d="M86 80 L104 84 L110 96"/>
            <path d="M84 94 L102 100 L106 112"/>
          </g>
          <!-- HUGE raised LEFT scorpion pincer (arm + wide C-shaped claw) -->
          <path d="M36 74 L16 66 L14 48" fill="none" stroke="#92400e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M14 52 C-4 46, -6 22, 12 14 C16 12, 20 18, 13 24 C8 29, 10 36, 17 37 C22 33, 21 26, 26 22 C34 26, 32 46, 18 52 Z" fill="#d97706" stroke="#451a03" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- HUGE raised RIGHT scorpion pincer (arm + wide C-shaped claw) -->
          <path d="M84 74 L104 66 L106 48" fill="none" stroke="#92400e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M106 52 C124 46, 126 22, 108 14 C104 12, 100 18, 107 24 C112 29, 110 36, 103 37 C98 33, 99 26, 94 22 C86 26, 88 46, 102 52 Z" fill="#d97706" stroke="#451a03" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Segmented armored scorpion torso -->
          <path d="M34 114 C32 70, 40 48, 60 48 C80 48, 88 70, 86 114 Z" fill="#d97706" stroke="#451a03" stroke-width="2.2"/>
          <!-- Overlapping chitin armor plates -->
          <path d="M36 74 Q60 82 84 74" fill="none" stroke="#78350f" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M34 89 Q60 97 86 89" fill="none" stroke="#78350f" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M34 103 Q60 110 86 103" fill="none" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse cx="60" cy="62" rx="22" ry="12" fill="#f59e0b" stroke="#78350f" stroke-width="1.6"/>
          <!-- Fierce scorpion eyes & tiny mouth pinchers -->
          ${eyesBlock(whacked, 60, 11, '#1c1917')}
          <path d="M43 52 L55 56 M77 52 L65 56" stroke="#451a03" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M53 69 L56 75 L59 69 M61 69 L64 75 L67 69" fill="#451a03"/>
        </svg>`;
      }
      if (type === 'bee') {
        // Golden Desert Rattlesnake (coiled diamondback body + slender S-neck + triangular viper head + fangs/forked tongue + shaking rattle tail!)
        return `<svg viewBox="-10 -6 140 126" class="critter-svg friendly-animal" aria-hidden="true">
          <!-- Raised tail stalk on the right ending in stacked rattle beads -->
          <path d="M84 96 C100 94, 108 78, 104 54" fill="none" stroke="#ca8a04" stroke-width="11" stroke-linecap="round"/>
          <path d="M84 96 C100 94, 108 78, 104 54" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round"/>
          <!-- Stacked interlocking rattle segments -->
          <g fill="#fef08a" stroke="#854d0e" stroke-width="1.8">
            <ellipse cx="104" cy="52" rx="7.5" ry="5.5"/>
            <ellipse cx="105" cy="43" rx="6.8" ry="5"/>
            <ellipse cx="104" cy="34" rx="6" ry="4.5"/>
            <ellipse cx="102" cy="26" rx="5" ry="4"/>
            <ellipse cx="99" cy="19" rx="3.8" ry="3.2"/>
          </g>
          <!-- Rattle shake motion arcs -->
          <path d="M115 24 Q122 34 116 45 M121 28 Q126 35 122 42" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M90 22 Q85 31 89 40" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
          <!-- Thick coiled diamondback snake base -->
          <ellipse cx="54" cy="104" rx="40" ry="13" fill="#eab308" stroke="#854d0e" stroke-width="2.2"/>
          <ellipse cx="54" cy="89" rx="33" ry="12" fill="#facc15" stroke="#854d0e" stroke-width="2.2"/>
          <!-- Diamondback scale markings on coils -->
          <g fill="#a16207" opacity="0.82">
            <polygon points="30,89 36,84 42,89 36,94"/>
            <polygon points="50,89 56,84 62,89 56,94"/>
            <polygon points="70,89 76,84 82,89 76,94"/>
            <polygon points="24,104 30,99 36,104 30,109"/>
            <polygon points="46,104 52,99 58,104 52,109"/>
            <polygon points="68,104 74,99 80,104 74,109"/>
          </g>
          <!-- Slender S-curved snake neck rising to the viper head -->
          <path d="M40 86 C30 74, 34 56, 48 48 L60 48 C52 60, 56 72, 66 86 Z" fill="#facc15" stroke="#854d0e" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Pale ribbed belly lines on neck -->
          <path d="M42 74 Q49 76 55 73 M40 64 Q47 66 53 63" fill="none" stroke="#fef9c3" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Distinct angular triangular/diamond viper head -->
          <path d="M52 14 C68 14, 82 26, 80 38 C78 49, 64 56, 52 56 C40 56, 26 49, 24 38 C22 26, 36 14, 52 14 Z" fill="#fde047" stroke="#854d0e" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Forehead diamond scale -->
          <polygon points="52,19 58,25 52,31 46,25" fill="#b45309" opacity="0.8"/>
          <!-- Fierce slit reptile eyes + angry brow -->
          ${whacked
            ? eyesBlock(true, 34, 12, '#7c2d12')
            : `<ellipse cx="39" cy="34" rx="5.5" ry="5.5" fill="#fef9c3" stroke="#78350f" stroke-width="1.6"/><ellipse cx="39" cy="34" rx="1.8" ry="4.5" fill="#1c1917"/><ellipse cx="65" cy="34" rx="5.5" ry="5.5" fill="#fef9c3" stroke="#78350f" stroke-width="1.6"/><ellipse cx="65" cy="34" rx="1.8" ry="4.5" fill="#1c1917"/><path d="M31 27 L46 31 M73 27 L58 31" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>`}
          <!-- Nostrils, mouth, two sharp white fangs & flickering forked red tongue -->
          <circle cx="47" cy="43" r="1.5" fill="#78350f"/>
          <circle cx="57" cy="43" r="1.5" fill="#78350f"/>
          <path d="M36 48 Q52 53 68 48" fill="none" stroke="#78350f" stroke-width="2.2" stroke-linecap="round"/>
          <polygon points="41,49 44,57 47,50" fill="#ffffff" stroke="#78350f" stroke-width="1"/>
          <polygon points="57,50 60,57 63,49" fill="#ffffff" stroke="#78350f" stroke-width="1"/>
          <path d="M52 51 L52 66 L46 73 M52 66 L58 73" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      }
    }

    // ==================== 3. MOON PACK (Premium Sci-Fi Cosmic Collection) ====================
    if (pack === 'moon') {
      if (type === 'mole') {
        // Astro-Alien (Pear-shaped emerald Martian inside translucent crystal space helmet + glowing dual antennae + astro-suit!)
        return `<svg viewBox="${hasPuzzle ? '-10 -28 140 148' : '-10 -14 140 134'}" class="critter-svg${iceCls}" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_a" cx="42%" cy="30%" r="68%">
              <stop offset="0%" stop-color="#d9f99d"/>
              <stop offset="52%" stop-color="#4ade80"/>
              <stop offset="100%" stop-color="#15803d"/>
            </radialGradient>
            <radialGradient id="${id}_gl" cx="32%" cy="22%" r="72%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.58"/>
              <stop offset="45%" stop-color="#bae6fd" stop-opacity="0.16"/>
              <stop offset="85%" stop-color="#38bdf8" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#0284c7" stop-opacity="0.45"/>
            </radialGradient>
            <linearGradient id="${id}_su" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#f8fafc"/>
              <stop offset="100%" stop-color="#cbd5e1"/>
            </linearGradient>
          </defs>
          ${dizzy}
          <!-- Twin glowing antennae poking out of helmet micro-ports -->
          <path d="M40 24 Q30 12 24 6" fill="none" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
          <circle cx="23" cy="5" r="6.5" fill="#bef264" stroke="#15803d" stroke-width="1.8"/>
          <circle cx="21" cy="3" r="2.2" fill="#ffffff"/>
          <path d="M80 24 Q90 12 96 6" fill="none" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
          <circle cx="97" cy="5" r="6.5" fill="#bef264" stroke="#15803d" stroke-width="1.8"/>
          <circle cx="95" cy="3" r="2.2" fill="#ffffff"/>
          <!-- Back half of crystal space helmet -->
          <circle cx="60" cy="50" r="39" fill="#0f172a" opacity="0.18"/>
          <!-- Sleek white-and-emerald astronaut suit torso -->
          <path d="M22 114 C22 90, 32 80, 60 80 C88 80, 98 90, 98 114 Z" fill="url(#${id}_su)" stroke="#334155" stroke-width="2"/>
          <!-- Emerald shoulder pads & glowing cyan chest reactor -->
          <ellipse cx="28" cy="96" rx="10" ry="7" transform="rotate(-18 28 96)" fill="#10b981" stroke="#065f46" stroke-width="1.8"/>
          <ellipse cx="92" cy="96" rx="10" ry="7" transform="rotate(18 92 96)" fill="#10b981" stroke="#065f46" stroke-width="1.8"/>
          <rect x="44" y="92" width="32" height="16" rx="5" fill="#0f172a" stroke="#475569" stroke-width="1.6"/>
          <circle cx="53" cy="100" r="4" fill="#38bdf8"/>
          <rect x="61" y="97" width="11" height="2.6" rx="1.2" fill="#4ade80"/>
          <rect x="61" y="102" width="8" height="2.4" rx="1.2" fill="#facc15"/>
          <!-- Classic pear/teardrop Martian alien head -->
          <path d="M60 18 C82 18, 92 34, 88 52 C84 68, 73 78, 60 78 C47 78, 36 68, 32 52 C28 34, 38 18, 60 18 Z" fill="url(#${id}_a)" stroke="#14532d" stroke-width="2"/>
          <!-- Cute glowing 3rd forehead eye -->
          <ellipse cx="60" cy="32" rx="6.5" ry="4.8" fill="#0f172a" stroke="#bbf7d0" stroke-width="1.3"/>
          <circle cx="58.8" cy="31" r="1.9" fill="#38bdf8"/>
          <!-- Big expressive slanted cosmic alien eyes -->
          ${whacked
            ? eyesBlock(true, 49, 15, '#0f172a')
            : `<ellipse cx="45" cy="50" rx="8.5" ry="10.5" transform="rotate(-14 45 50)" fill="#0f172a"/><ellipse cx="43" cy="46.5" rx="3" ry="3.8" transform="rotate(-14 43 46.5)" fill="#ffffff"/><circle cx="48" cy="54" r="1.6" fill="#67e8f9"/>
               <ellipse cx="75" cy="50" rx="8.5" ry="10.5" transform="rotate(14 75 50)" fill="#0f172a"/><ellipse cx="73" cy="46.5" rx="3" ry="3.8" transform="rotate(14 73 46.5)" fill="#ffffff"/><circle cx="78" cy="54" r="1.6" fill="#67e8f9"/>`}
          <!-- Cheeky alien smile & rosy emerald blush -->
          <ellipse cx="36" cy="60" rx="4.5" ry="2.6" fill="#34d399" opacity="0.65"/>
          <ellipse cx="84" cy="60" rx="4.5" ry="2.6" fill="#34d399" opacity="0.65"/>
          ${whacked ? `<circle cx="60" cy="66" r="4.2" fill="#14532d"/>` : `<path d="M51 64 Q60 71 69 64" fill="none" stroke="#14532d" stroke-width="2.4" stroke-linecap="round"/>`}
          <!-- Translucent glass astronaut helmet dome + specular reflection -->
          <circle cx="60" cy="50" r="39" fill="url(#${id}_gl)" stroke="#7dd3fc" stroke-width="2.4"/>
          <path d="M32 34 C38 22, 52 17, 64 18" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.72"/>
          <circle cx="29" cy="43" r="2.6" fill="#ffffff" opacity="0.65"/>
          <!-- Titanium helmet collar ring -->
          <path d="M27 79 Q60 91 93 79" fill="none" stroke="#475569" stroke-width="7.5" stroke-linecap="round"/>
          <path d="M28 79 Q60 90 92 79" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
          <!-- Cute 3-finger alien hand waving on left -->
          <circle cx="16" cy="86" r="7.5" fill="#4ade80" stroke="#14532d" stroke-width="1.8"/>
          <line x1="11" y1="80" x2="8" y2="74" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="16" y1="79" x2="15" y2="72" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="21" y1="80" x2="23" y2="74" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round"/>
          ${puzzleOverlay(extra, -14, -4)}
          ${iceArmorOverlay(id, frozenArmor)}
        </svg>`;
      }
      if (type === 'special_mole') {
        // Golden Cosmic Emperor Alien riding a sleek UFO Saucer + floating Saturn Halo + Crown!
        return `<svg viewBox="-14 -12 148 136" class="critter-svg special-glow" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_ga" cx="42%" cy="28%" r="68%">
              <stop offset="0%" stop-color="#fef9c3"/>
              <stop offset="50%" stop-color="#facc15"/>
              <stop offset="100%" stop-color="#b45309"/>
            </radialGradient>
            <linearGradient id="${id}_ufo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="45%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#78350f"/>
            </linearGradient>
            <linearGradient id="${id}_beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.65"/>
              <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.06"/>
            </linearGradient>
          </defs>
          <!-- Soft golden nebula aura + sparkle stars -->
          <circle cx="60" cy="62" r="56" fill="#fef08a" opacity="0.32"/>
          <polygon points="10,24 12,18 14,24 20,26 14,28 12,34 10,28 4,26" fill="#fef08a"/>
          <polygon points="108,20 110,15 112,20 117,22 112,24 110,29 108,24 103,22" fill="#38bdf8"/>
          <!-- Back half of tilted golden orbital ring -->
          <ellipse cx="60" cy="46" rx="54" ry="13" transform="rotate(-14 60 46)" fill="none" stroke="#fde047" stroke-width="3" opacity="0.65"/>
          <!-- Glowing cyan tractor beam underneath UFO -->
          <polygon points="34,94 86,94 100,118 20,118" fill="url(#${id}_beam)"/>
          <!-- Glass UFO cockpit dome (back) -->
          <path d="M24 76 C24 30, 96 30, 96 76 Z" fill="#0284c7" opacity="0.22"/>
          <!-- Floating Royal Star Crown -->
          <polygon points="44,18 49,4 56,13 60,1 64,13 71,4 76,18" fill="#fef08a" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="60" cy="11" r="2.6" fill="#38bdf8"/>
          <!-- Sculpted Golden Emperor Alien inside cockpit -->
          <path d="M60 20 C79 20, 88 34, 84 52 C80 65, 71 74, 60 74 C49 74, 40 65, 36 52 C32 34, 41 20, 60 20 Z" fill="url(#${id}_ga)" stroke="#92400e" stroke-width="2"/>
          <!-- Forehead star gem -->
          <polygon points="60,26 64,32 60,38 56,32" fill="#38bdf8" stroke="#ffffff" stroke-width="1.2"/>
          <!-- Gleaming cosmic eyes -->
          ${whacked
            ? eyesBlock(true, 49, 13, '#451a03')
            : `<ellipse cx="47" cy="49" rx="7.5" ry="9" transform="rotate(-12 47 49)" fill="#451a03"/><circle cx="45" cy="46" r="2.8" fill="#ffffff"/><circle cx="49" cy="52" r="1.4" fill="#fde047"/>
               <ellipse cx="73" cy="49" rx="7.5" ry="9" transform="rotate(12 73 49)" fill="#451a03"/><circle cx="71" cy="46" r="2.8" fill="#ffffff"/><circle cx="75" cy="52" r="1.4" fill="#fde047"/>`}
          <path d="M52 62 Q60 68 68 62" fill="none" stroke="#92400e" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Crystal glass UFO dome specular highlight -->
          <path d="M24 76 C24 28, 96 28, 96 76 Z" fill="#bae6fd" opacity="0.22" stroke="#e0f2fe" stroke-width="2"/>
          <path d="M35 44 C41 34, 52 30, 62 30" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity="0.72"/>
          <!-- Sleek metallic Golden UFO Saucer body -->
          <ellipse cx="60" cy="86" rx="54" ry="16" fill="url(#${id}_ufo)" stroke="#78350f" stroke-width="2.2"/>
          <ellipse cx="60" cy="82" rx="46" ry="11" fill="#fef08a" opacity="0.45"/>
          <ellipse cx="60" cy="96" rx="26" ry="7" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.8"/>
          <!-- Glowing multicolored saucer perimeter beacons -->
          <circle cx="22" cy="85" r="4.2" fill="#38bdf8" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="40" cy="91" r="4.4" fill="#f472b6" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="60" cy="93" r="4.6" fill="#4ade80" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="80" cy="91" r="4.4" fill="#f472b6" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="98" cy="85" r="4.2" fill="#38bdf8" stroke="#ffffff" stroke-width="1.2"/>
          <!-- Tiny orbiting satellite moon on halo -->
          <circle cx="111" cy="34" r="5" fill="#38bdf8" stroke="#ffffff" stroke-width="1.4"/>
        </svg>`;
      }
      if (type === 'bear') {
        // Armored Emerald-Titanium Mecha Guardian Robot (sculpted helmet, crimson visor, shoulder pauldrons, hydraulic fists & chest reactor!)
        return `<svg viewBox="-12 -8 144 128" class="critter-svg friendly-animal" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_rb" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#34d399"/>
              <stop offset="55%" stop-color="#059669"/>
              <stop offset="100%" stop-color="#064e3b"/>
            </linearGradient>
            <linearGradient id="${id}_ch" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#e2e8f0"/>
              <stop offset="100%" stop-color="#64748b"/>
            </linearGradient>
          </defs>
          ${whacked ? `<text x="90" y="20" font-size="18">💥</text>` : ''}
          <!-- Top warning radar fin & glowing crimson beacon -->
          <polygon points="56,22 60,4 64,22" fill="#047857" stroke="#022c22" stroke-width="1.8"/>
          <circle cx="60" cy="5" r="5.2" fill="#ef4444" stroke="#fecaca" stroke-width="1.6"/>
          <!-- Side mecha comms ear-pods / winged fins -->
          <polygon points="22,42 8,30 12,56 22,58" fill="#10b981" stroke="#022c22" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="98,42 112,30 108,56 98,58" fill="#10b981" stroke="#022c22" stroke-width="2" stroke-linejoin="round"/>
          <!-- Armored broad shoulder pauldrons -->
          <path d="M12 108 L12 80 C12 72, 22 68, 34 70 L34 112 Z" fill="#059669" stroke="#022c22" stroke-width="2.2"/>
          <path d="M108 108 L108 80 C108 72, 98 68, 86 70 L86 112 Z" fill="#059669" stroke="#022c22" stroke-width="2.2"/>
          <line x1="16" y1="80" x2="30" y2="80" stroke="#6ee7b7" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="90" y1="80" x2="104" y2="80" stroke="#6ee7b7" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Armored chest chassis + glowing crimson arc reactor -->
          <path d="M30 70 L90 70 L94 114 L26 114 Z" fill="url(#${id}_ch)" stroke="#1e293b" stroke-width="2.2"/>
          <polygon points="44,76 76,76 80,104 40,104" fill="#064e3b" stroke="#10b981" stroke-width="1.8"/>
          <circle cx="60" cy="90" r="10" fill="#0f172a" stroke="#34d399" stroke-width="2"/>
          <circle cx="60" cy="90" r="5.5" fill="#ef4444"/>
          <circle cx="58.5" cy="88.5" r="2" fill="#fecaca"/>
          <!-- Sculpted angled Mecha Sentinel Helmet -->
          <path d="M24 36 C24 22, 36 16, 60 16 C84 16, 96 22, 96 36 L92 64 C90 71, 80 74, 60 74 C40 74, 30 71, 28 64 Z" fill="url(#${id}_rb)" stroke="#022c22" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Forehead metallic crest V-plate -->
          <polygon points="46,18 60,29 74,18 68,16 60,22 52,16" fill="#a7f3d0" stroke="#065f46" stroke-width="1.3"/>
          <!-- Recessed dark cyber-visor with scanning crimson laser eyes -->
          <path d="M30 40 L90 40 L86 58 L34 58 Z" fill="#020617" stroke="#6ee7b7" stroke-width="2" stroke-linejoin="round"/>
          <path d="M36 45 L55 48 L52 54 L38 52 Z" fill="#ef4444"/>
          <path d="M84 45 L65 48 L68 54 L82 52 Z" fill="#ef4444"/>
          <line x1="38" y1="44" x2="82" y2="44" stroke="#ffffff" stroke-width="1.2" opacity="0.35"/>
          <!-- Steel jaw vent grill -->
          <rect x="44" y="62" width="32" height="8" rx="3" fill="#022c22"/>
          <line x1="52" y1="62" x2="52" y2="70" stroke="#34d399" stroke-width="2"/>
          <line x1="60" y1="62" x2="60" y2="70" stroke="#34d399" stroke-width="2"/>
          <line x1="68" y1="62" x2="68" y2="70" stroke="#34d399" stroke-width="2"/>
          <!-- Raised hydraulic clamp fists on both sides -->
          <rect x="-4" y="64" width="18" height="22" rx="6" fill="#10b981" stroke="#022c22" stroke-width="2"/>
          <line x1="2" y1="64" x2="2" y2="74" stroke="#022c22" stroke-width="2"/>
          <line x1="8" y1="64" x2="8" y2="74" stroke="#022c22" stroke-width="2"/>
          <rect x="106" y="64" width="18" height="22" rx="6" fill="#10b981" stroke="#022c22" stroke-width="2"/>
          <line x1="112" y1="64" x2="112" y2="74" stroke="#022c22" stroke-width="2"/>
          <line x1="118" y1="64" x2="118" y2="74" stroke="#022c22" stroke-width="2"/>
        </svg>`;
      }
      if (type === 'sparrow') {
        // Golden Star Nebula Slime (translucent wavy crystal jelly, zero-G floating droplets, suspended mini stars & orbiting star swirl!)
        return `<svg viewBox="-12 -10 144 130" class="critter-svg friendly-animal" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_sl" cx="38%" cy="26%" r="72%">
              <stop offset="0%" stop-color="#fef9c3"/>
              <stop offset="48%" stop-color="#facc15" stop-opacity="0.95"/>
              <stop offset="85%" stop-color="#eab308" stop-opacity="0.92"/>
              <stop offset="100%" stop-color="#b45309"/>
            </radialGradient>
          </defs>
          <!-- Zero-gravity floating slime droplets & sparkle stars around body -->
          <circle cx="14" cy="42" r="7.5" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>
          <circle cx="12" cy="40" r="2.4" fill="#ffffff" opacity="0.8"/>
          <circle cx="108" cy="34" r="6" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>
          <circle cx="106" cy="32" r="2" fill="#ffffff" opacity="0.8"/>
          <circle cx="104" cy="64" r="4.5" fill="#fef08a" stroke="#a16207" stroke-width="1.5"/>
          <circle cx="18" cy="70" r="4" fill="#fef08a" stroke="#a16207" stroke-width="1.5"/>
          <!-- Orbiting stardust crown swirl -->
          <ellipse cx="60" cy="20" rx="34" ry="8" transform="rotate(-8 60 20)" fill="none" stroke="#fef08a" stroke-width="2.4" stroke-dasharray="6 4"/>
          <polygon points="88,12 91,5 94,12 101,15 94,18 91,25 88,18 81,15" fill="#fef08a" stroke="#b45309" stroke-width="1.2"/>
          <!-- Wavy, gooey, multi-lobed cosmic jelly body -->
          <path d="M16 112 C6 106, 8 88, 18 78 C16 54, 30 22, 60 20 C90 22, 104 54, 102 78 C112 88, 114 106, 104 112 C94 117, 84 108, 74 113 C64 117, 56 117, 46 113 C36 108, 26 117, 16 112 Z" fill="url(#${id}_sl)" stroke="#a16207" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Inner glowing golden-nebula jelly core & suspended mini stars -->
          <ellipse cx="60" cy="78" rx="30" ry="22" fill="#fef08a" opacity="0.45"/>
          <polygon points="36,86 38,81 40,86 45,88 40,90 38,95 36,90 31,88" fill="#ffffff" opacity="0.85"/>
          <polygon points="82,82 83.5,78 85,82 89,83.5 85,85 83.5,89 82,85 78,83.5" fill="#ffffff" opacity="0.85"/>
          <circle cx="46" cy="96" r="3.5" fill="#ffffff" opacity="0.5"/>
          <circle cx="74" cy="94" r="2.8" fill="#ffffff" opacity="0.5"/>
          <!-- Glossy curved jelly specular highlights -->
          <path d="M32 46 C36 33, 46 28, 56 28" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.72"/>
          <circle cx="28" cy="56" r="3.2" fill="#ffffff" opacity="0.65"/>
          <!-- Squishy expressive cosmic eyes & bubbly goo mouth -->
          ${eyesBlock(whacked, 56, 16, '#451a03')}
          <ellipse cx="36" cy="67" rx="6" ry="3.4" fill="#fb923c" opacity="0.6"/>
          <ellipse cx="84" cy="67" rx="6" ry="3.4" fill="#fb923c" opacity="0.6"/>
          <path d="M48 73 Q60 85 72 73 Q60 70 48 73 Z" fill="#78350f"/>
          <ellipse cx="60" cy="77" rx="5.5" ry="3" fill="#fb7185"/>
        </svg>`;
      }
      if (type === 'hedgehog') {
        // High-Tech Emerald Plasma Orbital Mine (riveted sphere, 8 glowing plasma-capacitor prongs, orbiting containment ring & live SVG lightning core!)
        return `<svg viewBox="-12 -8 144 132" class="critter-svg friendly-animal" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_pm" cx="38%" cy="30%" r="70%">
              <stop offset="0%" stop-color="#6ee7b7"/>
              <stop offset="50%" stop-color="#059669"/>
              <stop offset="100%" stop-color="#022c22"/>
            </radialGradient>
            <radialGradient id="${id}_pc" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="38%" stop-color="#67e8f9"/>
              <stop offset="100%" stop-color="#0284c7"/>
            </radialGradient>
          </defs>
          <!-- Tilted glowing energy containment ring (back) -->
          <ellipse cx="60" cy="62" rx="58" ry="18" transform="rotate(-22 60 62)" fill="none" stroke="#34d399" stroke-width="2.5" stroke-dasharray="8 5" opacity="0.7"/>
          <!-- 8 sculpted conical plasma emitter prongs tipped with glowing cyan orbs -->
          <g stroke="#022c22" stroke-width="2" stroke-linejoin="round">
            <polygon points="54,28 60,6 66,28" fill="#10b981"/>
            <polygon points="54,96 60,118 66,96" fill="#10b981"/>
            <polygon points="26,56 4,62 26,68" fill="#10b981"/>
            <polygon points="94,56 116,62 94,68" fill="#10b981"/>
            <polygon points="34,38 18,18 42,32" fill="#34d399"/>
            <polygon points="86,38 102,18 78,32" fill="#34d399"/>
            <polygon points="34,86 18,106 42,92" fill="#34d399"/>
            <polygon points="86,86 102,106 78,92" fill="#34d399"/>
          </g>
          <!-- Glowing plasma capacitor bulbs at prong tips -->
          <g fill="#67e8f9" stroke="#065f46" stroke-width="1.5">
            <circle cx="60" cy="7" r="5"/>
            <circle cx="60" cy="117" r="4.5"/>
            <circle cx="5" cy="62" r="5"/>
            <circle cx="115" cy="62" r="5"/>
            <circle cx="19" cy="19" r="4.8"/>
            <circle cx="101" cy="19" r="4.8"/>
            <circle cx="19" cy="105" r="4.5"/>
            <circle cx="101" cy="105" r="4.5"/>
          </g>
          <!-- Heavy riveted armored emerald-metallic mine hull -->
          <circle cx="60" cy="62" r="36" fill="url(#${id}_pm)" stroke="#022c22" stroke-width="2.6"/>
          <!-- Outer armor seam & steel rivets -->
          <circle cx="60" cy="62" r="29" fill="none" stroke="#a7f3d0" stroke-width="1.6" stroke-dasharray="10 4" opacity="0.7"/>
          <circle cx="60" cy="33" r="2.2" fill="#d1fae5"/><circle cx="60" cy="91" r="2.2" fill="#d1fae5"/>
          <circle cx="31" cy="62" r="2.2" fill="#d1fae5"/><circle cx="89" cy="62" r="2.2" fill="#d1fae5"/>
          <!-- Recessed hexagonal plasma glass core window -->
          <polygon points="60,40 79,51 79,73 60,84 41,73 41,51" fill="#020617" stroke="#6ee7b7" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="60" cy="62" r="15" fill="url(#${id}_pc)"/>
          <!-- Crisp crackling SVG plasma bolt inside core -->
          <polygon points="63,46 51,63 59,63 56,78 70,59 61,59" fill="#fef08a" stroke="#0284c7" stroke-width="1.2" stroke-linejoin="round"/>
          <!-- Specular glass arc -->
          <path d="M47 52 Q53 45 62 45" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>
        </svg>`;
      }
      if (type === 'bee') {
        // Sleek Gold-Plated Orbital Laser Recon Drone (angled solar wings, twin ion thrusters, mechanical aperture ruby laser eye & targeting beam!)
        return `<svg viewBox="-14 -8 148 128" class="critter-svg friendly-animal" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_dr" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="50%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#92400e"/>
            </linearGradient>
            <radialGradient id="${id}_eye" cx="38%" cy="34%" r="65%">
              <stop offset="0%" stop-color="#fecaca"/>
              <stop offset="38%" stop-color="#ef4444"/>
              <stop offset="100%" stop-color="#7f1d1d"/>
            </radialGradient>
          </defs>
          <!-- Twin hovering blue ion-thruster jets underneath -->
          <polygon points="36,92 48,92 42,114" fill="#38bdf8" opacity="0.8"/>
          <polygon points="72,92 84,92 78,114" fill="#38bdf8" opacity="0.8"/>
          <rect x="34" y="84" width="16" height="10" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="70" y="84" width="16" height="10" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Dual angled sci-fi solar panel wings with grid lines -->
          <polygon points="28,46 -8,32 -10,66 26,72" fill="#eab308" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="92,46 128,32 130,66 94,72" fill="#eab308" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M-4 49 L24 56 M8 38 L6 67 M18 42 L16 69" stroke="#fef08a" stroke-width="1.5" opacity="0.78"/>
          <path d="M124 49 L96 56 M112 38 L114 67 M102 42 L104 69" stroke="#fef08a" stroke-width="1.5" opacity="0.78"/>
          <!-- Wingtip cyan plasma emitters -->
          <circle cx="-9" cy="49" r="4" fill="#38bdf8" stroke="#0f172a" stroke-width="1.4"/>
          <circle cx="129" cy="49" r="4" fill="#38bdf8" stroke="#0f172a" stroke-width="1.4"/>
          <!-- Twin top telemetry antennae -->
          <line x1="46" y1="26" x2="36" y2="8" stroke="#ca8a04" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="35" cy="7" r="3.8" fill="#ef4444" stroke="#78350f" stroke-width="1.4"/>
          <line x1="74" y1="26" x2="84" y2="8" stroke="#ca8a04" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="85" cy="7" r="3.8" fill="#38bdf8" stroke="#78350f" stroke-width="1.4"/>
          <!-- Sculpted golden metallic central orb chassis -->
          <circle cx="60" cy="58" r="34" fill="url(#${id}_dr)" stroke="#78350f" stroke-width="2.5"/>
          <!-- Upper & lower armored metallic cowling plates -->
          <path d="M31 44 Q60 28 89 44" fill="none" stroke="#78350f" stroke-width="2.6"/>
          <path d="M31 72 Q60 88 89 72" fill="none" stroke="#78350f" stroke-width="2.6"/>
          <path d="M40 33 Q60 25 80 33" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
          <!-- Mechanical camera aperture & glowing crimson laser eye -->
          <circle cx="60" cy="58" r="20" fill="#0f172a" stroke="#fef08a" stroke-width="2.6"/>
          <circle cx="60" cy="58" r="15" fill="none" stroke="#475569" stroke-width="1.8" stroke-dasharray="5 3"/>
          <circle cx="60" cy="58" r="11" fill="url(#${id}_eye)"/>
          <!-- Targeting reticle ticks & glossy lens glint -->
          <path d="M60 40 L60 45 M60 71 L60 76 M42 58 L47 58 M73 58 L78 58" stroke="#ef4444" stroke-width="2" stroke-linecap="round"/>
          <circle cx="56" cy="54" r="3.4" fill="#ffffff" opacity="0.88"/>
          <circle cx="64" cy="62" r="1.5" fill="#fef08a"/>
        </svg>`;
      }
    }

    // ==================== 4. WINTER PACK (6 Authentic Polar Animals!) ====================
    if (pack === 'winter') {
      if (type === 'mole') {
        // Hải Cẩu Băng (Cute White/Frost-Blue Baby Harp Seal — Target +1!)
        return `<svg viewBox="${hasPuzzle ? '0 -24 120 144' : '0 -14 120 134'}" class="critter-svg${iceCls}" aria-hidden="true">
          <defs><radialGradient id="${id}_sl" cx="44%" cy="32%" r="68%"><stop offset="0%" stop-color="#ffffff"/><stop offset="62%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#7dd3fc"/></radialGradient></defs>
          ${dizzy}
          <!-- Cute stubby seal flippers -->
          <ellipse cx="18" cy="92" rx="13" ry="8" transform="rotate(-24 18 92)" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
          <ellipse cx="102" cy="92" rx="13" ry="8" transform="rotate(24 102 92)" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
          <!-- Smooth round harp seal body (no ears!) -->
          <path d="M22 114 C20 50, 32 24, 60 24 C88 24, 100 50, 98 114 Z" fill="url(#${id}_sl)" stroke="#0284c7" stroke-width="2"/>
          <!-- Cute puffy seal muzzle & whiskers -->
          <ellipse cx="52" cy="69" rx="10" ry="7.5" fill="#ffffff" stroke="#bae6fd" stroke-width="1.4"/>
          <ellipse cx="68" cy="69" rx="10" ry="7.5" fill="#ffffff" stroke="#bae6fd" stroke-width="1.4"/>
          <ellipse cx="60" cy="63" rx="6.5" ry="4.5" fill="#0f172a"/>
          <ellipse cx="58.5" cy="61.8" rx="2" ry="1.1" fill="#ffffff" opacity="0.65"/>
          <g stroke="#0369a1" stroke-width="1.8" stroke-linecap="round" opacity="0.72">
            <line x1="28" y1="66" x2="43" y2="68"/><line x1="27" y1="73" x2="43" y2="72"/>
            <line x1="92" y1="66" x2="77" y2="68"/><line x1="93" y1="73" x2="77" y2="72"/>
          </g>
          <ellipse cx="34" cy="64" rx="6.5" ry="4" fill="#fda4af" opacity="0.78"/>
          <ellipse cx="86" cy="64" rx="6.5" ry="4" fill="#fda4af" opacity="0.78"/>
          ${eyesBlock(whacked, 51, 16, '#0f172a')}
          ${whacked ? `<circle cx="60" cy="77" r="4.5" fill="#7f1d1d"/>` : `<path d="M53 74 Q60 80 67 74" fill="none" stroke="#0369a1" stroke-width="2.4" stroke-linecap="round"/>`}
          ${puzzleOverlay(extra, -2, 2)}
          ${iceArmorOverlay(id, frozenArmor)}
        </svg>`;
      }
      if (type === 'special_mole') {
        // Cánh Cụt Hoàng Đế (Majestic Emperor Penguin with golden collar & royal crown — Rare +3!)
        return `<svg viewBox="-8 -6 136 132" class="critter-svg special-glow" aria-hidden="true">
          <circle cx="60" cy="66" r="54" fill="#fef08a" opacity="0.38"/>
          ${goldCrown}
          <!-- Tuxedo navy-gold Emperor Penguin body -->
          <path d="M22 116 C20 52, 34 28, 60 28 C86 28, 100 52, 98 116 Z" fill="#0f172a" stroke="#fde047" stroke-width="2.4"/>
          <ellipse cx="18" cy="84" rx="10" ry="20" transform="rotate(18 18 84)" fill="#1e293b" stroke="#facc15" stroke-width="1.5"/>
          <ellipse cx="102" cy="84" rx="10" ry="20" transform="rotate(-18 102 84)" fill="#1e293b" stroke="#facc15" stroke-width="1.5"/>
          <!-- Iconic natural golden-orange Emperor Penguin neck/ear patches + white belly -->
          <path d="M32 116 C30 78, 36 52, 60 52 C84 52, 90 78, 88 116 Z" fill="#ffffff"/>
          <path d="M32 62 C34 46, 46 42, 60 46 C74 42, 86 46, 88 62 C78 72, 42 72, 32 62 Z" fill="#facc15"/>
          <ellipse cx="42" cy="54" rx="8" ry="6" fill="#fde047"/>
          <ellipse cx="78" cy="54" rx="8" ry="6" fill="#fde047"/>
          ${eyesBlock(whacked, 48, 14, '#fef08a')}
          <!-- Sleek orange-gold Emperor Penguin beak -->
          <path d="M52 58 L68 58 L60 72 Z" fill="#f97316" stroke="#fde047" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>`;
      }
      if (type === 'bear') {
        // Gấu Tuyết (Polar Bear — natural icy white/frost-blue!)
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          ${whacked ? `<text x="86" y="24" font-size="18">💢</text>` : ''}
          <circle cx="26" cy="36" r="14" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
          <circle cx="26" cy="36" r="7" fill="#f0f9ff"/>
          <circle cx="94" cy="36" r="14" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
          <circle cx="94" cy="36" r="7" fill="#f0f9ff"/>
          <path d="M16 116 C16 48, 28 22, 60 22 C92 22, 104 48, 104 116 Z" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
          <ellipse cx="60" cy="72" rx="21" ry="15" fill="#e0f2fe"/>
          <ellipse cx="60" cy="64" rx="9.5" ry="6.2" fill="#0f172a"/>
          ${eyesBlock(whacked, 52, 16, '#0f172a')}
          <path d="M35 44 L50 47 M85 44 L70 47" stroke="#0c4a6e" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M51 76 Q60 72 69 76" fill="none" stroke="#0c4a6e" stroke-width="2.5"/>
          <path d="M54 75 L56 79 L58 75 M62 75 L64 79 L66 75" fill="#ffffff"/>
        </svg>`;
      }
      if (type === 'sparrow') {
        // Cú Tuyết (Authentic Snow-White & Silvery-Grey Speckled Snowy Owl!)
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          <ellipse cx="20" cy="82" rx="13" ry="20" transform="rotate(20 20 82)" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
          <ellipse cx="100" cy="82" rx="13" ry="20" transform="rotate(-20 100 82)" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
          <path d="M24 114 C22 50, 34 24, 60 24 C86 24, 98 50, 96 114 Z" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
          <polygon points="30,36 24,18 44,28" fill="#e2e8f0" stroke="#64748b" stroke-width="1.6"/>
          <polygon points="90,36 96,18 76,28" fill="#e2e8f0" stroke="#64748b" stroke-width="1.6"/>
          <!-- Iconic golden-amber Snowy Owl eyes -->
          <circle cx="44" cy="54" r="12" fill="#fde047" stroke="#475569" stroke-width="2"/>
          <circle cx="76" cy="54" r="12" fill="#fde047" stroke="#475569" stroke-width="2"/>
          ${eyesBlock(whacked, 54, 16, '#0f172a')}
          <polygon points="54,62 66,62 60,72" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Natural snowy owl dark plumage speckles -->
          <path d="M36 86 Q42 91 48 86 M54 94 Q60 99 66 94 M72 86 Q78 91 84 86 M42 102 Q48 106 54 102 M66 102 Q72 106 78 102" fill="none" stroke="#64748b" stroke-width="2.4" stroke-linecap="round"/>
        </svg>`;
      }
      if (type === 'hedgehog') {
        // Hải Mã Ngà Băng (Arctic Walrus with two sharp ivory tusks — stuns hammer for 1.5s!)
        return `<svg viewBox="0 0 120 122" class="critter-svg friendly-animal" aria-hidden="true">
          <defs><radialGradient id="${id}_wr" cx="45%" cy="32%" r="68%"><stop offset="0%" stop-color="#93c5fd"/><stop offset="55%" stop-color="#64748b"/><stop offset="100%" stop-color="#334155"/></radialGradient></defs>
          <path d="M18 116 C16 50, 30 24, 60 24 C90 24, 104 50, 102 116 Z" fill="url(#${id}_wr)" stroke="#1e293b" stroke-width="2"/>
          <!-- Two iconic long sharp ivory tusks! -->
          <path d="M42 74 L38 106 L50 76 Z" fill="#f8fafc" stroke="#475569" stroke-width="2" stroke-linejoin="round"/>
          <path d="M78 74 L82 106 L70 76 Z" fill="#f8fafc" stroke="#475569" stroke-width="2" stroke-linejoin="round"/>
          <!-- Big bristly walrus mustache pads -->
          <ellipse cx="48" cy="69" rx="15" ry="11" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
          <ellipse cx="72" cy="69" rx="15" ry="11" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
          <g fill="#475569"><circle cx="42" cy="67" r="1.4"/><circle cx="48" cy="71" r="1.4"/><circle cx="53" cy="67" r="1.4"/><circle cx="67" cy="67" r="1.4"/><circle cx="72" cy="71" r="1.4"/><circle cx="78" cy="67" r="1.4"/></g>
          <ellipse cx="60" cy="61" rx="7" ry="4.5" fill="#1e293b"/>
          ${eyesBlock(whacked, 48, 16, '#0f172a')}
          <path d="M36 39 L51 43 M84 39 L69 43" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
        </svg>`;
      }
      if (type === 'bee') {
        // Cáo Tuyết (Sleek Snow-White Arctic Fox with tall pointy ears & fluffy frost tail!)
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          <!-- Fluffy curling arctic fox tail peeking right -->
          <path d="M84 108 Q114 96 112 64 Q102 58 92 78 Q88 94 84 108 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
          <!-- Tall pointy Arctic Fox ears -->
          <polygon points="24,48 20,12 48,30" fill="#f8fafc" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="28,42 26,22 42,32" fill="#bae6fd"/>
          <polygon points="96,48 100,12 72,30" fill="#f8fafc" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="92,42 94,22 78,32" fill="#bae6fd"/>
          <!-- Sleek snow-white fox body & cheeky triangular snout -->
          <path d="M24 114 C24 54, 34 28, 60 28 C86 28, 96 54, 96 114 Z" fill="#ffffff" stroke="#38bdf8" stroke-width="2"/>
          <path d="M28 62 Q60 88 92 62 Q84 96 60 100 Q36 96 28 62 Z" fill="#e0f2fe" opacity="0.65"/>
          <polygon points="53,64 67,64 60,72" fill="#0f172a"/>
          ${eyesBlock(whacked, 52, 16, '#0f172a')}
          <path d="M52 76 Q60 81 68 76" fill="none" stroke="#0369a1" stroke-width="2.2" stroke-linecap="round"/>
          <ellipse cx="36" cy="64" rx="6" ry="3.5" fill="#93c5fd" opacity="0.65"/>
          <ellipse cx="84" cy="64" rx="6" ry="3.5" fill="#93c5fd" opacity="0.65"/>
        </svg>`;
      }
    }

    // ==================== 5. MÙ CANG CHẢI PACK (6 Authentic Rice-Terrace Species!) ====================
    if (pack === 'mucangchai') {
      if (type === 'mole') {
        // Ếch Đồng Xanh (Cute Rice-Field Green Frog — shares lush rice-green family with Turtle & Mantis!)
        return `<svg viewBox="${hasPuzzle ? '0 -24 120 144' : '0 -14 120 134'}" class="critter-svg${iceCls}" aria-hidden="true">
          <defs><radialGradient id="${id}_fr" cx="44%" cy="34%" r="66%"><stop offset="0%" stop-color="#86efac"/><stop offset="60%" stop-color="#22c55e"/><stop offset="100%" stop-color="#15803d"/></radialGradient></defs>
          ${dizzy}
          <!-- Iconic raised frog eye domes -->
          <circle cx="36" cy="34" r="15" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
          <circle cx="84" cy="34" r="15" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
          <circle cx="36" cy="34" r="9.5" fill="#ffffff"/>
          <circle cx="84" cy="34" r="9.5" fill="#ffffff"/>
          ${whacked
            ? `<path d="M31 29 L41 39 M41 29 L31 39 M79 29 L89 39 M89 29 L79 39" stroke="#14532d" stroke-width="2.8" stroke-linecap="round"/>`
            : `<circle cx="37" cy="34" r="5" fill="#0f172a"/><circle cx="35" cy="32" r="1.8" fill="#fff"/>
               <circle cx="83" cy="34" r="5" fill="#0f172a"/><circle cx="81" cy="32" r="1.8" fill="#fff"/>`
          }
          <!-- Plump frog body & cream belly -->
          <path d="M18 114 C16 54, 30 34, 60 34 C90 34, 104 54, 102 114 Z" fill="url(#${id}_fr)" stroke="#14532d" stroke-width="2"/>
          <ellipse cx="60" cy="96" rx="28" ry="20" fill="#fef9c3" opacity="0.92"/>
          <!-- Rosy cheeks & wide happy frog grin -->
          <ellipse cx="32" cy="64" rx="7.5" ry="4.5" fill="#fda4af" opacity="0.82"/>
          <ellipse cx="88" cy="64" rx="7.5" ry="4.5" fill="#fda4af" opacity="0.82"/>
          <circle cx="53" cy="54" r="2" fill="#14532d"/><circle cx="67" cy="54" r="2" fill="#14532d"/>
          ${whacked ? `<circle cx="60" cy="69" r="5" fill="#7f1d1d"/>` : `<path d="M40 64 Q60 77 80 64" fill="none" stroke="#14532d" stroke-width="2.8" stroke-linecap="round"/>`}
          <!-- Cute webbed hands -->
          <ellipse cx="28" cy="96" rx="10" ry="6.5" fill="#4ade80" stroke="#14532d" stroke-width="1.8"/>
          <ellipse cx="92" cy="96" rx="10" ry="6.5" fill="#4ade80" stroke="#14532d" stroke-width="1.8"/>
          ${puzzleOverlay(extra, -6, 0)}
          ${iceArmorOverlay(id, frozenArmor)}
        </svg>`;
      }
      if (type === 'special_mole') {
        // Cá Chép Ruộng Vàng (Golden Terraced-Rice Carp — Mù Cang Chải specialty with royal crown & whiskers!)
        return `<svg viewBox="-8 -6 136 132" class="critter-svg special-glow" aria-hidden="true">
          <defs><radialGradient id="${id}_cp" cx="44%" cy="32%" r="65%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="50%" stop-color="#facc15"/><stop offset="100%" stop-color="#ea580c"/></radialGradient></defs>
          <circle cx="60" cy="66" r="54" fill="#fef08a" opacity="0.4"/>
          ${goldCrown}
          <!-- Flowing koi/carp pectoral fins -->
          <path d="M22 76 Q4 66 8 86 Q14 96 26 90 Z" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
          <path d="M98 76 Q116 66 112 86 Q106 96 94 90 Z" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
          <path d="M22 116 C20 54, 34 30, 60 30 C86 30, 100 54, 98 116 Z" fill="url(#${id}_cp)" stroke="#fef08a" stroke-width="2.2"/>
          <!-- Golden carp scales pattern -->
          <path d="M38 90 Q46 98 54 90 Q62 98 70 90 Q78 98 86 90" fill="none" stroke="#fffbeb" stroke-width="2" opacity="0.72"/>
          <path d="M44 102 Q52 110 60 102 Q68 110 76 102" fill="none" stroke="#fffbeb" stroke-width="2" opacity="0.65"/>
          <!-- Iconic carp whiskers (râu cá chép) -->
          <path d="M44 74 Q32 78 26 70 M76 74 Q88 78 94 70" fill="none" stroke="#b45309" stroke-width="2.4" stroke-linecap="round"/>
          ${eyesBlock(whacked, 54, 17, '#451a03')}
          <ellipse cx="60" cy="72" rx="7.5" ry="5" fill="#fb7185" stroke="#b45309" stroke-width="1.5"/>
        </svg>`;
      }
      if (type === 'bear') {
        // Rùa Rêu Ruộng (Grumpy Mossy Rice-Field Turtle — shares lush green family with Frog & Mantis!)
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          <defs><radialGradient id="${id}_tt" cx="44%" cy="34%" r="68%"><stop offset="0%" stop-color="#4ade80"/><stop offset="60%" stop-color="#15803d"/><stop offset="100%" stop-color="#14532d"/></radialGradient></defs>
          ${whacked ? `<text x="86" y="24" font-size="18">💢</text>` : ''}
          <!-- Hexagonal mossy turtle shell peeking behind shoulders -->
          <path d="M12 116 C10 64, 24 44, 60 44 C96 44, 110 64, 108 116 Z" fill="#166534" stroke="#052e16" stroke-width="2.4"/>
          <path d="M22 86 L40 72 L60 80 L80 72 L98 86 M40 72 L40 114 M80 72 L80 114" fill="none" stroke="#86efac" stroke-width="2" opacity="0.45"/>
          <!-- Sturdy turtle head -->
          <ellipse cx="60" cy="54" rx="28" ry="26" fill="url(#${id}_tt)" stroke="#14532d" stroke-width="2"/>
          <ellipse cx="60" cy="64" rx="20" ry="11" fill="#bbf7d0" opacity="0.72"/>
          ${eyesBlock(whacked, 48, 13, '#052e16')}
          <!-- Grumpy eyebrows & snapping beak mouth -->
          <path d="M38 38 L52 43 M82 38 L68 43" stroke="#052e16" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M46 66 Q60 60 74 66" fill="none" stroke="#052e16" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M51 64 L54 70 L57 64 M63 64 L66 70 L69 64" fill="#ffffff"/>
        </svg>`;
      }
      if (type === 'sparrow') {
        // Vịt Đồng Vàng (Plump Golden Duckling — real rice-paddy duckling sharing bright yellow with Golden Carp!)
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          <defs><radialGradient id="${id}_dk" cx="44%" cy="32%" r="66%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="56%" stop-color="#facc15"/><stop offset="100%" stop-color="#eab308"/></radialGradient></defs>
          <!-- Fluffy duckling head tuft -->
          <path d="M56 26 Q52 12 60 18 Q65 10 66 26" fill="#facc15" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Flapping yellow wings -->
          <ellipse cx="20" cy="84" rx="12" ry="18" transform="rotate(24 20 84)" fill="#eab308" stroke="#a16207" stroke-width="2"/>
          <ellipse cx="100" cy="84" rx="12" ry="18" transform="rotate(-24 100 84)" fill="#eab308" stroke="#a16207" stroke-width="2"/>
          <path d="M24 114 C24 52, 34 26, 60 26 C86 26, 96 52, 96 114 Z" fill="url(#${id}_dk)" stroke="#ca8a04" stroke-width="2"/>
          <ellipse cx="60" cy="96" rx="24" ry="18" fill="#fffbeb" opacity="0.9"/>
          ${eyesBlock(whacked, 52, 15, '#1c1917')}
          <!-- Wide rounded flat duck bill -->
          <ellipse cx="60" cy="68" rx="15" ry="7.5" fill="#f97316" stroke="#9a3412" stroke-width="2"/>
          <path d="M47 68 Q60 73 73 68" fill="none" stroke="#9a3412" stroke-width="1.6"/>
          <ellipse cx="36" cy="64" rx="6" ry="3.6" fill="#fb7185" opacity="0.65"/>
          <ellipse cx="84" cy="64" rx="6" ry="3.6" fill="#fb7185" opacity="0.65"/>
        </svg>`;
      }
      if (type === 'hedgehog') {
        // Bọ Ngựa Gai (Spiky Green Praying Mantis — shares bright green family with Frog & Turtle!)
        return `<svg viewBox="0 0 120 122" class="critter-svg friendly-animal" aria-hidden="true">
          <!-- Long mantis feelers -->
          <path d="M46 28 Q30 6 14 14 M74 28 Q90 6 106 14" fill="none" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
          <!-- Spiky serrated raptorial mantis forelegs! -->
          <path d="M28 96 L8 62 L24 44 L36 66 Z" fill="#22c55e" stroke="#14532d" stroke-width="2" stroke-linejoin="round"/>
          <path d="M12 58 L20 58 M16 50 L24 50 M18 66 L26 64" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M92 96 L112 62 L96 44 L84 66 Z" fill="#22c55e" stroke="#14532d" stroke-width="2" stroke-linejoin="round"/>
          <path d="M108 58 L100 58 M104 50 L96 50 M102 66 L94 64" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Slender torso & triangular mantis head -->
          <path d="M36 116 C36 74, 44 60, 60 60 C76 60, 84 74, 84 116 Z" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
          <path d="M28 40 C28 24, 44 20, 60 22 C76 20, 92 24, 92 40 L60 70 Z" fill="#4ade80" stroke="#14532d" stroke-width="2" stroke-linejoin="round"/>
          <!-- Big side compound eyes -->
          <circle cx="34" cy="38" r="10.5" fill="#84cc16" stroke="#14532d" stroke-width="2"/>
          <circle cx="86" cy="38" r="10.5" fill="#84cc16" stroke="#14532d" stroke-width="2"/>
          <circle cx="35" cy="37" r="4" fill="#0f172a"/><circle cx="85" cy="37" r="4" fill="#0f172a"/>
          <path d="M53 56 Q60 61 67 56" fill="none" stroke="#14532d" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`;
      }
      if (type === 'bee') {
        // Châu Chấu Vàng (Golden Harvest Grasshopper — shares golden-yellow with Carp & Duckling!)
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          <!-- Bent grasshopper jumping legs peeking up -->
          <path d="M24 94 L8 46 L26 62 M96 94 L112 46 L94 62" fill="none" stroke="#a16207" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M24 94 L8 46 L26 62 M96 94 L112 46 L94 62" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Antennas -->
          <path d="M48 30 Q36 10 24 12 M72 30 Q84 10 96 12" fill="none" stroke="#854d0e" stroke-width="3" stroke-linecap="round"/>
          <!-- Segmented golden body & wings -->
          <path d="M28 114 C26 56, 36 28, 60 28 C84 28, 94 56, 92 114 Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>
          <path d="M32 76 Q60 84 88 76 M32 94 Q60 102 88 94" fill="none" stroke="#ca8a04" stroke-width="2.2"/>
          <ellipse cx="60" cy="48" rx="22" ry="18" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>
          ${eyesBlock(whacked, 48, 13, '#451a03')}
          <path d="M52 60 Q60 65 68 60" fill="none" stroke="#78350f" stroke-width="2.2"/>
        </svg>`;
      }
    }

    // ==================== PACK BOSSES (5 Custom Ecosystem Bosses!) ====================
    if (type === 'king_mole') {
      if (pack === 'winter') {
        // 👑 Vua Hải Cẩu Băng Giáp (Armored Frost Seal Emperor with crystal ice crown, jagged frost cape & sapphire aura)
        return `<svg viewBox="-14 -14 148 140" class="critter-svg boss-glow" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_bw" cx="44%" cy="32%" r="68%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="52%" stop-color="#bae6fd"/>
              <stop offset="100%" stop-color="#0284c7"/>
            </radialGradient>
            <radialGradient id="${id}_ba" cx="50%" cy="54%" r="54%">
              <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.82"/>
              <stop offset="55%" stop-color="#38bdf8" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="60" cy="62" r="64" fill="url(#${id}_ba)"/>
          <!-- Jagged Royal Ice Crystal Cape & Shoulder Spikes -->
          <path d="M12 118 L2 84 L18 72 L10 52 L34 58 L86 58 L110 52 L102 72 L118 84 L108 118 Z" fill="#0369a1" stroke="#bae6fd" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Crystal Ice Crown -->
          <polygon points="32,34 36,6 49,22 60,-2 71,22 84,6 88,34" fill="#7dd3fc" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/>
          <polygon points="44,34 60,4 76,34" fill="#e0f2fe" opacity="0.7"/>
          <circle cx="60" cy="20" r="4.5" fill="#fde047" stroke="#ffffff" stroke-width="1.4"/>
          <!-- Armored Frost Seal Body -->
          <path d="M18 118 C16 52, 30 28, 60 28 C90 28, 104 52, 102 118 Z" fill="url(#${id}_bw)" stroke="#0369a1" stroke-width="2.4"/>
          <!-- Royal Crystal Chest Plate -->
          <path d="M28 84 L60 100 L92 84 L96 116 L24 116 Z" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/>
          <polygon points="60,88 70,98 60,110 50,98" fill="#38bdf8" stroke="#ffffff" stroke-width="1.6"/>
          <!-- Thick snowy emperor mustache + twin frost tusks -->
          <ellipse cx="48" cy="74" rx="14" ry="9" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.6"/>
          <ellipse cx="72" cy="74" rx="14" ry="9" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.6"/>
          <polygon points="40,78 46,96 52,78" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          <polygon points="68,78 74,96 80,78" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
          <ellipse cx="60" cy="67" rx="8.5" ry="5.5" fill="#0f172a"/>
          ${eyesBlock(whacked, 52, 18, '#0c4a6e')}
          <path d="M35 42 L51 47 M85 42 L69 47" stroke="#0c4a6e" stroke-width="3.6" stroke-linecap="round"/>
        </svg>`;
      }
      if (pack === 'mucangchai') {
        // 👑 Vua Cá Chép Hóa Rồng (Imperial Golden Dragon-Carp with antlers, flowing dragon whiskers & jade aura)
        return `<svg viewBox="-14 -14 148 140" class="critter-svg boss-glow" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_bm" cx="44%" cy="30%" r="68%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="48%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#b91c1c"/>
            </radialGradient>
            <radialGradient id="${id}_ma" cx="50%" cy="54%" r="54%">
              <stop offset="0%" stop-color="#fef08a" stop-opacity="0.88"/>
              <stop offset="55%" stop-color="#f97316" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#dc2626" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="60" cy="62" r="64" fill="url(#${id}_ma)"/>
          <!-- Sweeping Golden Dragon Fins / Mane -->
          <path d="M22 76 C-4 58, -4 88, 18 104 Z M98 76 C124 58, 124 88, 102 104 Z" fill="#dc2626" stroke="#fde047" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Imperial Dragon Antlers -->
          <path d="M38 30 L24 4 M30 16 L16 14 M82 30 L96 4 M90 16 L104 14" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Royal Crown with Jade Pearl -->
          <path d="M36 32 L42 10 L52 22 L60 4 L68 22 L78 10 L84 32 Z" fill="#fde047" stroke="#92400e" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="60" cy="20" r="4.8" fill="#10b981" stroke="#ffffff" stroke-width="1.5"/>
          <!-- Dragon-Carp Golden Scaled Body -->
          <path d="M18 118 C16 54, 30 28, 60 28 C90 28, 104 54, 102 118 Z" fill="url(#${id}_bm)" stroke="#fef08a" stroke-width="2.4"/>
          <path d="M32 88 Q46 98 60 88 Q74 98 88 88 M30 104 Q45 114 60 104 Q75 114 90 104" fill="none" stroke="#fef08a" stroke-width="2.2" opacity="0.72"/>
          <!-- Flowing Crimson-Gold Dragon Whiskers -->
          <path d="M40 72 C18 70, 6 54, 4 64 C2 74, 18 84, 36 82" fill="none" stroke="#fde047" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M80 72 C102 70, 114 54, 116 64 C118 74, 102 84, 84 82" fill="none" stroke="#fde047" stroke-width="3.6" stroke-linecap="round"/>
          ${eyesBlock(whacked, 52, 18, '#450a0a')}
          <path d="M34 42 L51 47 M86 42 L69 47" stroke="#7f1d1d" stroke-width="3.6" stroke-linecap="round"/>
          <ellipse cx="60" cy="74" rx="14" ry="8" fill="#7f1d1d" stroke="#fde047" stroke-width="1.8"/>
          <path d="M51 71 L54 78 L57 71 M63 71 L66 78 L69 71" fill="#ffffff"/>
        </svg>`;
      }
      if (pack === 'sahara') {
        // 👑 Pharaoh Bọ Hung Khổng Lồ (Ancient Scarab Pharaoh with striped blue-gold Nemes headdress, cobra uraeus & golden wings)
        return `<svg viewBox="-14 -14 148 140" class="critter-svg boss-glow" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_bs" cx="44%" cy="30%" r="68%">
              <stop offset="0%" stop-color="#fef9c3"/>
              <stop offset="48%" stop-color="#eab308"/>
              <stop offset="100%" stop-color="#92400e"/>
            </radialGradient>
            <radialGradient id="${id}_sa" cx="50%" cy="54%" r="54%">
              <stop offset="0%" stop-color="#fef08a" stop-opacity="0.9"/>
              <stop offset="55%" stop-color="#f59e0b" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#b45309" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="60" cy="62" r="64" fill="url(#${id}_sa)"/>
          <!-- Spread Royal Golden Scarab Wings -->
          <path d="M32 62 C2 42, -12 58, 0 84 C8 98, 24 94, 34 86 Z" fill="#facc15" stroke="#78350f" stroke-width="2.2"/>
          <path d="M88 62 C118 42, 132 58, 120 84 C112 98, 96 94, 86 86 Z" fill="#facc15" stroke="#78350f" stroke-width="2.2"/>
          <!-- Iconic Blue-and-Gold Striped Pharaoh Nemes Headdress -->
          <path d="M10 108 L18 32 C22 14, 40 8, 60 8 C80 8, 98 14, 102 32 L110 108 L86 100 L86 58 L34 58 L34 100 Z" fill="#1d4ed8" stroke="#fde047" stroke-width="2.4" stroke-linejoin="round"/>
          <g stroke="#fde047" stroke-width="3.2">
            <line x1="16" y1="48" x2="34" y2="48"/><line x1="14" y1="66" x2="32" y2="66"/><line x1="12" y1="84" x2="32" y2="84"/>
            <line x1="86" y1="48" x2="104" y2="48"/><line x1="88" y1="66" x2="106" y2="66"/><line x1="88" y1="84" x2="108" y2="84"/>
          </g>
          <!-- Glowing Sun Disc & Golden Cobra Crest -->
          <circle cx="60" cy="4" r="11" fill="#fde047" stroke="#b45309" stroke-width="2"/>
          <path d="M54 24 C50 12, 70 12, 66 24 Z" fill="#f59e0b" stroke="#78350f" stroke-width="1.8"/>
          <!-- Golden Pharaoh Scarab Body & Split Armored Carapace -->
          <path d="M26 118 C24 54, 34 32, 60 32 C86 32, 96 54, 94 118 Z" fill="url(#${id}_bs)" stroke="#78350f" stroke-width="2.4"/>
          <line x1="60" y1="84" x2="60" y2="117" stroke="#78350f" stroke-width="2.8"/>
          <!-- Turquoise Pharaoh Collar & Striped Beard -->
          <path d="M30 82 Q60 96 90 82" fill="none" stroke="#06b6d4" stroke-width="6" stroke-linecap="round"/>
          <polygon points="60,82 67,90 60,98 53,90" fill="#38bdf8" stroke="#ffffff" stroke-width="1.5"/>
          <rect x="54" y="72" width="12" height="14" rx="4" fill="#1d4ed8" stroke="#fde047" stroke-width="1.6"/>
          ${eyesBlock(whacked, 54, 15, '#1c1917')}
          <path d="M36 44 L51 49 M84 44 L69 49" stroke="#451a03" stroke-width="3.6" stroke-linecap="round"/>
        </svg>`;
      }
      if (pack === 'ocean') {
        // 👑 Vua Bạch Tuộc Kraken (Colossal Sea-King Kraken with golden crown, Poseidon Trident & massive curling tentacles!)
        return `<svg viewBox="-14 -14 148 140" class="critter-svg boss-glow" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_bo" cx="44%" cy="30%" r="68%">
              <stop offset="0%" stop-color="#f472b6"/>
              <stop offset="48%" stop-color="#9333ea"/>
              <stop offset="100%" stop-color="#4c1d95"/>
            </radialGradient>
            <radialGradient id="${id}_oa" cx="50%" cy="54%" r="54%">
              <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.82"/>
              <stop offset="55%" stop-color="#9333ea" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#312e81" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="60" cy="62" r="64" fill="url(#${id}_oa)"/>
          <!-- Poseidon's Golden Trident held aloft on right -->
          <line x1="112" y1="116" x2="112" y2="12" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
          <path d="M98 28 L98 8 L104 16 M126 28 L126 8 L120 16 M98 28 Q112 36 126 28 M112 28 L112 0" fill="none" stroke="#fde047" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Massive Curling Kraken Tentacles -->
          <path d="M24 88 C2 78, -6 56, 8 46 C18 40, 24 52, 16 58" fill="none" stroke="#6b21a8" stroke-width="13" stroke-linecap="round"/>
          <path d="M24 88 C2 78, -6 56, 8 46 C18 40, 24 52, 16 58" fill="none" stroke="#c084fc" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M92 92 C110 88, 122 72, 114 60" fill="none" stroke="#6b21a8" stroke-width="12" stroke-linecap="round"/>
          <path d="M92 92 C110 88, 122 72, 114 60" fill="none" stroke="#c084fc" stroke-width="6" stroke-linecap="round"/>
          <!-- Sea-King Royal Golden Crown -->
          <path d="M32 32 L38 6 L50 20 L60 0 L70 20 L82 6 L88 32 Z" fill="#fde047" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="60" cy="18" r="4.8" fill="#38bdf8" stroke="#ffffff" stroke-width="1.4"/>
          <!-- Giant Bulbous Kraken Mantle & Head -->
          <path d="M18 98 C14 48, 30 22, 60 22 C90 22, 106 48, 102 98 C98 114, 82 118, 60 118 C38 118, 22 114, 18 98 Z" fill="url(#${id}_bo)" stroke="#3b0764" stroke-width="2.4"/>
          <!-- Suction cups along front tentacles -->
          <circle cx="28" cy="108" r="4" fill="#fbcfe8"/><circle cx="44" cy="112" r="4.2" fill="#fbcfe8"/>
          <circle cx="76" cy="112" r="4.2" fill="#fbcfe8"/><circle cx="92" cy="108" r="4" fill="#fbcfe8"/>
          <!-- Fierce Glowing Amber Boss Eyes -->
          ${whacked
            ? eyesBlock(true, 62, 18, '#fef08a')
            : `<circle cx="42" cy="62" r="9.5" fill="#fef08a" stroke="#3b0764" stroke-width="2"/><ellipse cx="43" cy="62" rx="3" ry="6" fill="#0f172a"/>
               <circle cx="78" cy="62" r="9.5" fill="#fef08a" stroke="#3b0764" stroke-width="2"/><ellipse cx="77" cy="62" rx="3" ry="6" fill="#0f172a"/>
               <path d="M30 48 L52 56 M90 48 L68 56" stroke="#1e1b4b" stroke-width="4" stroke-linecap="round"/>`}
          <!-- Kraken Beak Mouth -->
          <path d="M46 84 Q60 96 74 84 Q60 78 46 84 Z" fill="#1e1b4b" stroke="#f472b6" stroke-width="1.8"/>
          <polygon points="56,82 64,82 60,91" fill="#fde047"/>
        </svg>`;
      }
      if (pack === 'moon') {
        // 👑 Đại Đế UFO Vũ Trụ (Colossal Galactic Dreadnought Boss UFO with twin plasma cannons, crimson-gold armor & cosmic Emperor!)
        return `<svg viewBox="-16 -14 152 140" class="critter-svg boss-glow" aria-hidden="true">
          <defs>
            <radialGradient id="${id}_bu" cx="44%" cy="28%" r="68%">
              <stop offset="0%" stop-color="#f0abfc"/>
              <stop offset="52%" stop-color="#9333ea"/>
              <stop offset="100%" stop-color="#3b0764"/>
            </radialGradient>
            <linearGradient id="${id}_dh" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="45%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#7c2d12"/>
            </linearGradient>
          </defs>
          <!-- Galactic Energy Halo -->
          <ellipse cx="60" cy="62" rx="64" ry="22" transform="rotate(-12 60 62)" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="10 5" opacity="0.72"/>
          <!-- Twin Wing-Mounted Plasma Cannons -->
          <rect x="-12" y="66" width="24" height="14" rx="5" fill="#475569" stroke="#0f172a" stroke-width="2"/>
          <circle cx="-11" cy="73" r="5" fill="#ef4444" stroke="#fecaca" stroke-width="1.6"/>
          <rect x="108" y="66" width="24" height="14" rx="5" fill="#475569" stroke="#0f172a" stroke-width="2"/>
          <circle cx="131" cy="73" r="5" fill="#ef4444" stroke="#fecaca" stroke-width="1.6"/>
          <!-- Floating Royal Hologram Crown -->
          <path d="M36 18 L42 0 L52 12 L60 -4 L68 12 L78 0 L84 18 Z" fill="#fde047" stroke="#92400e" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="60" cy="8" r="4" fill="#ef4444" stroke="#ffffff" stroke-width="1.2"/>
          <!-- Galactic Emperor Alien inside Command Dome -->
          <path d="M22 76 C22 22, 98 22, 98 76 Z" fill="#0f172a" opacity="0.32"/>
          <path d="M60 18 C82 18, 92 34, 88 54 C84 68, 73 74, 60 74 C47 74, 36 68, 32 54 C28 34, 38 18, 60 18 Z" fill="url(#${id}_bu)" stroke="#f5d0fe" stroke-width="2"/>
          ${whacked
            ? eyesBlock(true, 48, 15, '#fef08a')
            : `<ellipse cx="45" cy="48" rx="8" ry="10" transform="rotate(-14 45 48)" fill="#ef4444" stroke="#fecaca" stroke-width="1.5"/><circle cx="44" cy="46" r="2.6" fill="#ffffff"/>
               <ellipse cx="75" cy="48" rx="8" ry="10" transform="rotate(14 75 48)" fill="#ef4444" stroke="#fecaca" stroke-width="1.5"/><circle cx="74" cy="46" r="2.6" fill="#ffffff"/>`}
          <path d="M48 63 Q60 58 72 63" fill="none" stroke="#fef08a" stroke-width="2.6" stroke-linecap="round"/>
          <!-- Armored Crystal Command Dome -->
          <path d="M20 78 C20 20, 100 20, 100 78 Z" fill="#38bdf8" opacity="0.22" stroke="#7dd3fc" stroke-width="2.4"/>
          <path d="M34 40 C42 28, 54 24, 64 24" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" opacity="0.72"/>
          <!-- Colossal Dreadnought Warship Saucer Hull -->
          <ellipse cx="60" cy="88" rx="60" ry="19" fill="url(#${id}_dh)" stroke="#451a03" stroke-width="2.6"/>
          <ellipse cx="60" cy="100" rx="32" ry="9" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
          <circle cx="16" cy="87" r="4.6" fill="#ef4444" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="38" cy="94" r="4.8" fill="#38bdf8" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="60" cy="96" r="5" fill="#fef08a" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="82" cy="94" r="4.8" fill="#38bdf8" stroke="#ffffff" stroke-width="1.2"/>
          <circle cx="104" cy="87" r="4.6" fill="#ef4444" stroke="#ffffff" stroke-width="1.2"/>
        </svg>`;
      }
    }

    // ==================== 6. VOLCANO PACK (NÚI LỬA DUNG NHAM) ====================
    if (pack === 'volcano') {
      if (type === 'mole') {
        // Kỳ Nhông Lửa (Fire Salamander — bright molten orange with flame crest!)
        const puz = puzzleOverlay(extra, 14, 16);
        const vb = puz ? '0 -12 120 132' : '0 0 120 120';
        return `<svg viewBox="${vb}" class="critter-svg" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_vb" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fb923c"/><stop offset="55%" stop-color="#ea580c"/><stop offset="100%" stop-color="#9a3412"/>
            </linearGradient>
          </defs>
          <!-- Fiery head crest -->
          <path d="M44 30 Q48 10 56 24 Q60 6 66 24 Q74 10 76 30 Z" fill="#facc15" stroke="#dc2626" stroke-width="2" stroke-linejoin="round"/>
          <!-- Salamander rounded body -->
          <path d="M22 114 C22 52, 34 28, 60 28 C86 28, 98 52, 98 114 Z" fill="url(#${id}_vb)" stroke="#7c2d12" stroke-width="2.4"/>
          <ellipse cx="60" cy="86" rx="22" ry="20" fill="#fed7aa" opacity="0.88"/>
          <!-- Cheek ember spots -->
          <circle cx="34" cy="68" r="5" fill="#fde047" opacity="0.72"/>
          <circle cx="86" cy="68" r="5" fill="#fde047" opacity="0.72"/>
          ${eyesBlock(whacked, 56, 17, '#1c1917')}
          <path d="M49 72 Q60 80 71 72" fill="none" stroke="#431407" stroke-width="2.8" stroke-linecap="round"/>
          ${iceArmorOverlay(id, extra?.frozenArmor)}
          ${puz}
        </svg>`;
      }
      if (type === 'special_mole') {
        // Rồng Con Hoàng Kim (Golden Crowned Baby Dragon)
        return `<svg viewBox="0 -8 120 128" class="critter-svg" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_dg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fef08a"/><stop offset="55%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/>
            </linearGradient>
          </defs>
          <!-- Little dragon wings -->
          <path d="M24 68 C4 52, 4 36, 18 42 C16 52, 20 58, 28 60 Z" fill="#f97316" stroke="#92400e" stroke-width="2"/>
          <path d="M96 68 C116 52, 116 36, 102 42 C104 52, 100 58, 92 60 Z" fill="#f97316" stroke="#92400e" stroke-width="2"/>
          <!-- Golden horns & Royal Crown -->
          <path d="M36 32 L28 14 L44 26 Z" fill="#fde047" stroke="#92400e" stroke-width="1.8"/>
          <path d="M84 32 L92 14 L76 26 Z" fill="#fde047" stroke="#92400e" stroke-width="1.8"/>
          <path d="M40 28 L44 8 L53 19 L60 4 L67 19 L76 8 L80 28 Z" fill="#fde047" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="60" cy="18" r="3" fill="#ef4444"/>
          <path d="M24 114 C24 52, 36 26, 60 26 C84 26, 96 52, 96 114 Z" fill="url(#${id}_dg)" stroke="#b45309" stroke-width="2.4"/>
          <ellipse cx="60" cy="86" rx="22" ry="18" fill="#fef9c3"/>
          ${eyesBlock(whacked, 56, 16, '#451a03')}
          <path d="M50 72 Q60 79 70 72" fill="none" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M104 20 L107 12 L110 20 L118 23 L110 26 L107 34 L104 26 L96 23 Z" fill="#fef08a"/>
        </svg>`;
      }
      if (type === 'king_mole') {
        // Hỏa Long Vương (Ancient Fire Dragon Lord Boss!)
        return `<svg viewBox="-6 -14 132 134" class="critter-svg" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_dr" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ef4444"/><stop offset="48%" stop-color="#991b1b"/><stop offset="100%" stop-color="#291518"/>
            </linearGradient>
            <linearGradient id="${id}_cr" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fef08a"/><stop offset="60%" stop-color="#f97316"/><stop offset="100%" stop-color="#dc2626"/>
            </linearGradient>
          </defs>
          <!-- Sweeping Dragon Flame Wings -->
          <path d="M20 76 C-2 54, -4 26, 16 20 C14 34, 18 46, 26 52 Z" fill="#dc2626" stroke="#facc15" stroke-width="2"/>
          <path d="M100 76 C122 54, 124 26, 104 20 C106 34, 102 46, 94 52 Z" fill="#dc2626" stroke="#facc15" stroke-width="2"/>
          <!-- Giant Curved Dragon Horns -->
          <path d="M32 32 C16 14, 14 -2, 28 -10 C28 4, 34 14, 44 24 Z" fill="#fde047" stroke="#92400e" stroke-width="2.2"/>
          <path d="M88 32 C104 14, 106 -2, 92 -10 C92 4, 86 14, 76 24 Z" fill="#fde047" stroke="#92400e" stroke-width="2.2"/>
          <!-- Molten Dragon Lord Crown -->
          <path d="M36 26 L42 2 L52 16 L60 -4 L68 16 L78 2 L84 26 Z" fill="url(#${id}_cr)" stroke="#7f1d1d" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="60" cy="14" r="4" fill="#fef9c3" stroke="#dc2626" stroke-width="1.4"/>
          <!-- Armored Obsidian-Crimson Dragon Body -->
          <path d="M16 116 C16 48, 30 22, 60 22 C90 22, 104 48, 104 116 Z" fill="url(#${id}_dr)" stroke="#f97316" stroke-width="2.6"/>
          <!-- Molten Chest Plates -->
          <path d="M36 78 Q60 68 84 78 L80 112 L40 112 Z" fill="#f97316" stroke="#fef08a" stroke-width="1.8"/>
          <path d="M40 90 Q60 84 80 90 M42 102 Q60 96 78 102" fill="none" stroke="#fef08a" stroke-width="2" opacity="0.8"/>
          <!-- Fierce Glowing Dragon Eyes -->
          ${whacked
            ? eyesBlock(true, 50, 17, '#fef08a')
            : `<polygon points="34,44 52,50 38,56" fill="#fef08a" stroke="#7f1d1d" stroke-width="1.4"/>
               <polygon points="86,44 68,50 82,56" fill="#fef08a" stroke="#7f1d1d" stroke-width="1.4"/>
               <circle cx="43" cy="50" r="2.4" fill="#dc2626"/><circle cx="77" cy="50" r="2.4" fill="#dc2626"/>`}
          <!-- Snout & Fangs -->
          <path d="M44 66 Q60 60 76 66 Q60 76 44 66 Z" fill="#450a0a" stroke="#f97316" stroke-width="1.8"/>
          <polygon points="49,66 53,73 56,66" fill="#ffffff"/>
          <polygon points="71,66 67,73 64,66" fill="#ffffff"/>
        </svg>`;
      }
      if (type === 'bear') {
        // Khỉ Đột Lửa (Magma Gorilla)
        return `<svg viewBox="0 0 120 120" class="critter-svg" aria-hidden="true">
          <path d="M30 28 Q44 8 60 20 Q76 8 90 28 Z" fill="#f97316" stroke="#991b1b" stroke-width="2"/>
          <circle cx="24" cy="52" r="10" fill="#292524" stroke="#7f1d1d" stroke-width="2"/>
          <circle cx="96" cy="52" r="10" fill="#292524" stroke="#7f1d1d" stroke-width="2"/>
          <path d="M18 114 C18 46, 32 24, 60 24 C88 24, 102 46, 102 114 Z" fill="#292524" stroke="#ef4444" stroke-width="2.4"/>
          <ellipse cx="60" cy="64" rx="28" ry="22" fill="#44403c"/>
          <path d="M34 48 L52 54 M86 48 L68 54" stroke="#f97316" stroke-width="3.6" stroke-linecap="round"/>
          ${eyesBlock(whacked, 56, 15, '#fef08a')}
          <ellipse cx="60" cy="74" rx="14" ry="8" fill="#1c1917"/>
          <path d="M49 74 L53 80 L57 74 L63 74 L67 80 L71 74" fill="#ffffff"/>
        </svg>`;
      }
      if (type === 'sparrow') {
        // Quạ Tro Tàn (Ash Ember Crow)
        return `<svg viewBox="0 0 120 120" class="critter-svg" aria-hidden="true">
          <path d="M16 74 Q4 52 24 44 L34 68 Z" fill="#1c1917" stroke="#f97316" stroke-width="2"/>
          <path d="M104 74 Q116 52 96 44 L86 68 Z" fill="#1c1917" stroke="#f97316" stroke-width="2"/>
          <path d="M28 112 C28 54, 38 26, 60 26 C82 26, 92 54, 92 112 Z" fill="#27272a" stroke="#52525b" stroke-width="2.4"/>
          <path d="M46 28 L54 14 L60 24 L68 14 L74 28 Z" fill="#ef4444"/>
          ${eyesBlock(whacked, 52, 14, '#f97316')}
          <polygon points="50,62 70,62 60,78" fill="#f59e0b" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
        </svg>`;
      }
      if (type === 'hedgehog') {
        // Rùa Đá Gai (Spiky Basalt Magma Turtle)
        return `<svg viewBox="0 0 120 120" class="critter-svg" aria-hidden="true">
          <!-- Glowing volcanic spikes around shell -->
          <polygon points="18,62 6,46 26,48" fill="#f97316" stroke="#7f1d1d" stroke-width="1.8"/>
          <polygon points="28,40 20,20 42,32" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8"/>
          <polygon points="50,28 60,10 70,28" fill="#fde047" stroke="#9a3412" stroke-width="1.8"/>
          <polygon points="92,40 100,20 78,32" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8"/>
          <polygon points="102,62 114,46 94,48" fill="#f97316" stroke="#7f1d1d" stroke-width="1.8"/>
          <path d="M22 114 C22 54, 34 30, 60 30 C86 30, 98 54, 98 114 Z" fill="#44403c" stroke="#1c1917" stroke-width="2.5"/>
          <path d="M32 48 L52 60 L72 56 L88 46" fill="none" stroke="#f97316" stroke-width="2.6"/>
          <ellipse cx="60" cy="76" rx="28" ry="24" fill="#78716c"/>
          ${eyesBlock(whacked, 70, 14, '#1c1917')}
          <path d="M52 84 Q60 80 68 84" fill="none" stroke="#1c1917" stroke-width="2.6" stroke-linecap="round"/>
        </svg>`;
      }
      if (type === 'bee') {
        // Bọ Nham Thạch (Obsidian Lava Beetle)
        return `<svg viewBox="0 0 120 120" class="critter-svg" aria-hidden="true">
          <ellipse cx="26" cy="52" rx="16" ry="9" transform="rotate(-24 26 52)" fill="#fef08a" fill-opacity="0.72" stroke="#f97316" stroke-width="2"/>
          <ellipse cx="94" cy="52" rx="16" ry="9" transform="rotate(24 94 52)" fill="#fef08a" fill-opacity="0.72" stroke="#f97316" stroke-width="2"/>
          <path d="M46 30 Q40 14 32 16 M74 30 Q80 14 88 16" fill="none" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>
          <path d="M28 110 C28 56, 38 30, 60 30 C82 30, 92 56, 92 110 Z" fill="#1c1917" stroke="#f59e0b" stroke-width="2.6"/>
          <path d="M32 68 Q60 60 88 68 M30 86 Q60 78 90 86" fill="none" stroke="#facc15" stroke-width="4.5"/>
          ${eyesBlock(whacked, 50, 14, '#fde047')}
        </svg>`;
      }
    }

    return null;
  }

  function eyesBlock(whacked, y = 58, spread = 17, color = '#2b1810') {
    if (!whacked) {
      return `
        <circle cx="${60 - spread}" cy="${y}" r="6.2" fill="${color}"/>
        <circle cx="${60 - spread - 2}" cy="${y - 2}" r="2.2" fill="#ffffff"/>
        <circle cx="${60 - spread + 2}" cy="${y + 2}" r="1.1" fill="#ffffff"/>
        <circle cx="${60 + spread}" cy="${y}" r="6.2" fill="${color}"/>
        <circle cx="${60 + spread - 2}" cy="${y - 2}" r="2.2" fill="#ffffff"/>
        <circle cx="${60 + spread + 2}" cy="${y + 2}" r="1.1" fill="#ffffff"/>
      `;
    }
    return `
      <g stroke="${color}" stroke-width="3.2" stroke-linecap="round" fill="none">
        <path d="M${60 - spread - 5} ${y - 4} L${60 - spread + 5} ${y + 4} M${60 - spread + 5} ${y - 4} L${60 - spread - 5} ${y + 4}"/>
        <path d="M${60 + spread - 5} ${y - 4} L${60 + spread + 5} ${y + 4} M${60 + spread + 5} ${y - 4} L${60 + spread - 5} ${y + 4}"/>
      </g>
    `;
  }

  function moleSVG(whacked, extra = null) {
    const furId = nextId('moleFur');
    const iceId = nextId('moleIce');
    const hatColors = {
      red: { main: '#ef4444', dark: '#991b1b', brim: '#fca5a5', icon: '★' },
      blue: { main: '#2563eb', dark: '#1e3a8a', brim: '#93c5fd', icon: '⚡' },
      yellow: { main: '#eab308', dark: '#854d0e', brim: '#fef08a', icon: '👑' },
      green: { main: '#16a34a', dark: '#14532d', brim: '#86efac', icon: '🍀' },
    };
    const hatCfg = extra && extra.hatColor ? hatColors[extra.hatColor] : null;
    const hasMath = extra && extra.mathLabel !== undefined && extra.mathLabel !== null;
    const frozenArmor = extra && extra.frozenArmor ? extra.frozenArmor : 0;

    return `
      <svg viewBox="0 -14 120 134" class="critter-svg${frozenArmor > 0 ? ' ice-encased-svg' : ''}${hasMath || hatCfg ? ' puzzle-mole-svg' : ''}" aria-hidden="true">
        <defs>
          <radialGradient id="${furId}" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#c08a5b"/>
            <stop offset="70%" stop-color="#8d5b34"/>
            <stop offset="100%" stop-color="#6b4022"/>
          </radialGradient>
          ${frozenArmor > 0 ? `
          <linearGradient id="${iceId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.72"/>
            <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#0284c7" stop-opacity="0.62"/>
          </linearGradient>` : ''}
        </defs>
        ${whacked ? `<g class="dizzy-stars"><text x="26" y="18" font-size="16">⭐</text><text x="80" y="14" font-size="14">💫</text></g>` : ''}
        <circle cx="28" cy="40" r="11" fill="#8d5b34"/>
        <circle cx="28" cy="40" r="6" fill="#f7b7c1"/>
        <circle cx="92" cy="40" r="11" fill="#8d5b34"/>
        <circle cx="92" cy="40" r="6" fill="#f7b7c1"/>
        <path d="M22 114 C22 50, 32 24, 60 24 C88 24, 98 50, 98 114 Z" fill="url(#${furId})"/>
        <ellipse cx="60" cy="96" rx="24" ry="20" fill="#f5deb3" opacity="0.88"/>
        ${hatCfg ? `
          <!-- High-visibility colored focus hat above ears/foreground -->
          <g>
            <path d="M24 34 C28 2, 92 2, 96 34 Z" fill="${hatCfg.main}" stroke="${hatCfg.dark}" stroke-width="2.6"/>
            <ellipse cx="60" cy="34" rx="40" ry="7.5" fill="${hatCfg.dark}"/>
            <ellipse cx="60" cy="32.5" rx="37" ry="5.5" fill="${hatCfg.brim}"/>
            <circle cx="60" cy="17" r="9.5" fill="#ffffff" stroke="${hatCfg.dark}" stroke-width="1.8"/>
            <text x="60" y="21.5" text-anchor="middle" font-size="11.5" font-weight="900" fill="${hatCfg.dark}">${hatCfg.icon}</text>
          </g>
        ` : `<path d="M56 26 Q60 12 65 25 Q69 17 70 27" fill="none" stroke="#6b4022" stroke-width="3.5" stroke-linecap="round"/>`}
        <ellipse cx="60" cy="70" rx="18" ry="13" fill="#fde8cd"/>
        <ellipse cx="60" cy="64" rx="7.5" ry="5.5" fill="#fb7185"/>
        <ellipse cx="58" cy="62.5" rx="2.5" ry="1.4" fill="#ffffff" opacity="0.7"/>
        <g stroke="#5c361c" stroke-width="2" stroke-linecap="round" opacity="0.7">
          <line x1="28" y1="67" x2="43" y2="69"/>
          <line x1="27" y1="74" x2="43" y2="73"/>
          <line x1="92" y1="67" x2="77" y2="69"/>
          <line x1="93" y1="74" x2="77" y2="73"/>
        </g>
        <ellipse cx="35" cy="69" rx="7" ry="4.5" fill="#fda4af" opacity="0.75"/>
        <ellipse cx="85" cy="69" rx="7" ry="4.5" fill="#fda4af" opacity="0.75"/>
        ${eyesBlock(whacked, 54, 16, '#2b1810')}
        ${hasMath ? `
          <!-- Tiny scholar glasses -->
          <g fill="none" stroke="#1e293b" stroke-width="2.2">
            <circle cx="44" cy="54" r="9.5" fill="rgba(255,255,255,0.22)"/>
            <circle cx="76" cy="54" r="9.5" fill="rgba(255,255,255,0.22)"/>
            <line x1="53.5" y1="54" x2="66.5" y2="54"/>
          </g>
        ` : ''}
        ${whacked
          ? `<circle cx="60" cy="76" r="4.5" fill="#7f1d1d"/>`
          : `<path d="M53 74 Q60 80 67 74" fill="none" stroke="#5c361c" stroke-width="2.4" stroke-linecap="round"/>
             <rect x="57.5" y="75" width="5" height="5" rx="1.5" fill="#ffffff"/>`
        }
        <ellipse cx="33" cy="96" rx="10" ry="7" fill="#f7b7c1" stroke="#8d5b34" stroke-width="2"/>
        <ellipse cx="87" cy="96" rx="10" ry="7" fill="#f7b7c1" stroke="#8d5b34" stroke-width="2"/>
        ${hasMath ? `
          <!-- High-contrast Number Sign held ABOVE head so foreground bushes never hide it! -->
          <g transform="translate(60, 12)">
            <rect x="-32" y="-22" width="64" height="34" rx="11" fill="#fffbeb" stroke="#d97706" stroke-width="3.4"/>
            <rect x="-28" y="-18" width="56" height="26" rx="8" fill="#fef3c7"/>
            <text x="0" y="3" text-anchor="middle" font-family="'Baloo 2', 'Nunito', sans-serif" font-size="24" font-weight="800" fill="#0f172a">${extra.mathLabel}</text>
          </g>
        ` : ''}
        ${frozenArmor > 0 ? `
          <!-- Translucent Winter Frost Armor Shell (needs 2 rapid whacks!) -->
          <g>
            <polygon points="18,112 14,50 32,18 60,10 88,18 106,50 102,112" fill="url(#${iceId})" stroke="#bae6fd" stroke-width="2.8" stroke-linejoin="round"/>
            <polyline points="26,44 46,24 64,34 86,24" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.78"/>
            <line x1="30" y1="62" x2="48" y2="48" stroke="#ffffff" stroke-width="2.4" opacity="0.7" stroke-linecap="round"/>
            <text x="60" y="28" text-anchor="middle" font-size="16">❄️</text>
          </g>
        ` : ''}
      </svg>
    `;
  }

  function specialMoleSVG(whacked) {
    const furId = nextId('goldMoleFur');
    const auraId = nextId('goldAura');
    return `
      <svg viewBox="-8 -6 136 132" class="critter-svg special-glow" aria-hidden="true">
        <defs>
          <radialGradient id="${furId}" cx="42%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#fef9c3"/>
            <stop offset="45%" stop-color="#facc15"/>
            <stop offset="85%" stop-color="#eab308"/>
            <stop offset="100%" stop-color="#b45309"/>
          </radialGradient>
          <radialGradient id="${auraId}" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.75"/>
            <stop offset="68%" stop-color="#facc15" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="66" r="56" fill="url(#${auraId})"/>
        <g fill="#fef08a" class="sparkle-group">
          <path d="M14 32 L17 25 L20 32 L27 35 L20 38 L17 45 L14 38 L7 35 Z"/>
          <path d="M102 26 L104 20 L106 26 L112 28 L106 30 L104 36 L102 30 L96 28 Z"/>
          <path d="M106 68 L108 64 L110 68 L114 70 L110 72 L108 76 L106 72 L102 70 Z"/>
          <circle cx="14" cy="70" r="3" fill="#ffffff"/>
        </g>
        <g transform="translate(0, 2)">
          <path d="M40 32 L44 13 L53 23 L60 9 L67 23 L76 13 L80 32 Z" fill="#fde047" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="60" cy="23" r="3.2" fill="#ec4899"/>
          <circle cx="48" cy="25" r="2.3" fill="#38bdf8"/>
          <circle cx="72" cy="25" r="2.3" fill="#38bdf8"/>
        </g>
        <circle cx="28" cy="46" r="11" fill="#eab308"/>
        <circle cx="28" cy="46" r="6" fill="#fbcfe8"/>
        <circle cx="92" cy="46" r="11" fill="#eab308"/>
        <circle cx="92" cy="46" r="6" fill="#fbcfe8"/>
        <path d="M22 118 C22 54, 32 30, 60 30 C88 30, 98 54, 98 118 Z" fill="url(#${furId})" stroke="#fef08a" stroke-width="2"/>
        <ellipse cx="60" cy="100" rx="24" ry="20" fill="#fffbeb" opacity="0.92"/>
        <path d="M49 92 L60 97 L49 102 Z M71 92 L60 97 L71 102 Z" fill="#ec4899"/>
        <circle cx="60" cy="97" r="3.4" fill="#f472b6"/>
        <ellipse cx="60" cy="74" rx="18" ry="12.5" fill="#fffbeb"/>
        <ellipse cx="60" cy="68.5" rx="7" ry="5" fill="#f43f5e"/>
        <ellipse cx="58" cy="67" rx="2.3" ry="1.3" fill="#ffffff" opacity="0.8"/>
        <ellipse cx="35" cy="73" rx="7.5" ry="4.5" fill="#f9a8d4" opacity="0.85"/>
        <ellipse cx="85" cy="73" rx="7.5" ry="4.5" fill="#f9a8d4" opacity="0.85"/>
        ${whacked ? eyesBlock(true, 58, 16, '#78350f') : `
          <circle cx="44" cy="58" r="6.5" fill="#451a03"/>
          <circle cx="42" cy="56" r="2.6" fill="#fef08a"/>
          <circle cx="46" cy="60" r="1.3" fill="#ffffff"/>
          <circle cx="76" cy="58" r="6.5" fill="#451a03"/>
          <circle cx="74" cy="56" r="2.6" fill="#fef08a"/>
          <circle cx="78" cy="60" r="1.3" fill="#ffffff"/>
        `}
        ${whacked
          ? `<circle cx="60" cy="80" r="4.5" fill="#9f1239"/>`
          : `<path d="M52 78 Q60 85 68 78" fill="none" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/>`
        }
        <ellipse cx="32" cy="100" rx="10" ry="7" fill="#fef08a" stroke="#d97706" stroke-width="2"/>
        <ellipse cx="88" cy="100" rx="10" ry="7" fill="#fef08a" stroke="#d97706" stroke-width="2"/>
      </svg>
    `;
  }

  // Boss: Giant Royal King Mole (+25 gold jackpot after 7 hits!)
  function kingMoleSVG(whacked) {
    const furId = nextId('kingFur');
    const auraId = nextId('kingAura');
    const capeId = nextId('kingCape');
    return `
      <svg viewBox="-12 -12 144 138" class="critter-svg boss-glow" aria-hidden="true">
        <defs>
          <radialGradient id="${furId}" cx="44%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#fde68a"/>
            <stop offset="48%" stop-color="#f59e0b"/>
            <stop offset="85%" stop-color="#b45309"/>
            <stop offset="100%" stop-color="#78350f"/>
          </radialGradient>
          <radialGradient id="${auraId}" cx="50%" cy="54%" r="52%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.88"/>
            <stop offset="55%" stop-color="#f97316" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#dc2626" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="${capeId}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#dc2626"/>
            <stop offset="100%" stop-color="#7f1d1d"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="64" r="64" fill="url(#${auraId})"/>
        <path d="M16 118 Q10 74 28 60 L92 60 Q110 74 104 118 Z" fill="url(#${capeId})" stroke="#fde047" stroke-width="2.5"/>
        <g transform="translate(0, -4)">
          <path d="M32 34 L36 8 L49 22 L60 2 L71 22 L84 8 L88 34 Z" fill="#fde047" stroke="#92400e" stroke-width="2.6" stroke-linejoin="round"/>
          <rect x="31" y="30" width="58" height="8" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
          <circle cx="60" cy="21" r="4.8" fill="#ef4444" stroke="#ffffff" stroke-width="1.3"/>
          <circle cx="44" cy="24" r="3.4" fill="#38bdf8" stroke="#ffffff" stroke-width="1"/>
          <circle cx="76" cy="24" r="3.4" fill="#a855f7" stroke="#ffffff" stroke-width="1"/>
          <circle cx="60" cy="2" r="3.5" fill="#fef08a"/>
        </g>
        <circle cx="24" cy="48" r="12" fill="#d97706" stroke="#78350f" stroke-width="2"/>
        <circle cx="24" cy="48" r="6" fill="#fda4af"/>
        <circle cx="96" cy="48" r="12" fill="#d97706" stroke="#78350f" stroke-width="2"/>
        <circle cx="96" cy="48" r="6" fill="#fda4af"/>
        <path d="M18 120 C18 52, 29 30, 60 30 C91 30, 102 52, 102 120 Z" fill="url(#${furId})" stroke="#fef08a" stroke-width="2.5"/>
        <ellipse cx="60" cy="102" rx="28" ry="20" fill="#fffbeb"/>
        <path d="M27 84 Q60 98 93 84 L96 93 Q60 107 24 93 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
        <circle cx="42" cy="92" r="2.2" fill="#1e293b"/>
        <circle cx="60" cy="96" r="2.6" fill="#dc2626"/>
        <circle cx="78" cy="92" r="2.2" fill="#1e293b"/>
        <ellipse cx="60" cy="74" rx="20" ry="13" fill="#fef3c7"/>
        <ellipse cx="60" cy="67" rx="8" ry="5.5" fill="#e11d48"/>
        <path d="M60 73 Q49 71 38 77 Q46 82 58 77 M60 73 Q71 71 82 77 Q74 82 62 77" fill="#78350f"/>
        ${whacked ? eyesBlock(true, 56, 17, '#451a03') : `
          <circle cx="43" cy="56" r="6.8" fill="#1e1b4b"/>
          <circle cx="41" cy="54" r="2.6" fill="#fef08a"/>
          <circle cx="77" cy="56" r="6.8" fill="#1e1b4b"/>
          <circle cx="75" cy="54" r="2.6" fill="#fef08a"/>
          <path d="M34 45 L51 50 M86 45 L69 50" stroke="#78350f" stroke-width="3.6" stroke-linecap="round"/>
        `}
        <ellipse cx="30" cy="102" rx="11" ry="8" fill="#fde68a" stroke="#b45309" stroke-width="2.2"/>
        <ellipse cx="90" cy="102" rx="11" ry="8" fill="#fde68a" stroke="#b45309" stroke-width="2.2"/>
      </svg>
    `;
  }

  // Fierce Brown Bear (-2 gold! Roars angrily when whacked)
  function bearSVG(whacked) {
    const furId = nextId('bearFur');
    return `
      <svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
        <defs>
          <radialGradient id="${furId}" cx="46%" cy="34%" r="68%">
            <stop offset="0%" stop-color="#92400e"/>
            <stop offset="65%" stop-color="#78350f"/>
            <stop offset="100%" stop-color="#451a03"/>
          </radialGradient>
        </defs>
        ${whacked ? `<text x="86" y="25" font-size="20">💢</text>` : ''}
        <!-- Big round bear ears -->
        <circle cx="26" cy="36" r="14" fill="#78350f" stroke="#451a03" stroke-width="2"/>
        <circle cx="26" cy="36" r="7.5" fill="#d97706"/>
        <circle cx="94" cy="36" r="14" fill="#78350f" stroke="#451a03" stroke-width="2"/>
        <circle cx="94" cy="36" r="7.5" fill="#d97706"/>
        <!-- Broad sturdy bear body -->
        <path d="M16 116 C16 48, 28 22, 60 22 C92 22, 104 48, 104 116 Z" fill="url(#${furId})" stroke="#451a03" stroke-width="2"/>
        <!-- Light tan belly -->
        <ellipse cx="60" cy="102" rx="28" ry="20" fill="#d97706" opacity="0.45"/>
        <!-- Bear muzzle -->
        <ellipse cx="60" cy="72" rx="22" ry="15.5" fill="#fde68a"/>
        <!-- Big dark bear nose -->
        <ellipse cx="60" cy="64" rx="10" ry="6.5" fill="#1c1917"/>
        <ellipse cx="57" cy="62" rx="3" ry="1.6" fill="#ffffff" opacity="0.4"/>
        <!-- Eyes & fierce brows -->
        ${whacked ? `
          <circle cx="43" cy="54" r="5.5" fill="#dc2626"/>
          <circle cx="43" cy="54" r="2.5" fill="#1c1917"/>
          <circle cx="77" cy="54" r="5.5" fill="#dc2626"/>
          <circle cx="77" cy="54" r="2.5" fill="#1c1917"/>
          <path d="M33 44 L51 50 M87 44 L69 50" stroke="#1c1917" stroke-width="4" stroke-linecap="round"/>
          <!-- Roaring fang mouth -->
          <ellipse cx="60" cy="79" rx="12" ry="8.5" fill="#7f1d1d" stroke="#1c1917" stroke-width="2"/>
          <path d="M51 74 L54 79 L57 74 M63 74 L66 79 L69 74" fill="#ffffff"/>
        ` : `
          <circle cx="43" cy="53" r="5.5" fill="#1c1917"/>
          <circle cx="41.5" cy="51.5" r="2" fill="#ffffff"/>
          <circle cx="77" cy="53" r="5.5" fill="#1c1917"/>
          <circle cx="75.5" cy="51.5" r="2" fill="#ffffff"/>
          <!-- Subtle serious eyebrows so player spots the bear! -->
          <path d="M35 45 L50 47 M85 45 L70 47" stroke="#451a03" stroke-width="3" stroke-linecap="round"/>
          <path d="M51 76 Q60 72 69 76" fill="none" stroke="#451a03" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M54 75 L56 79 L58 75 M62 75 L64 79 L66 75" fill="#ffffff"/>
        `}
        <!-- Clawed bear paws -->
        <ellipse cx="27" cy="96" rx="11" ry="8" fill="#78350f" stroke="#451a03" stroke-width="2"/>
        <ellipse cx="93" cy="96" rx="11" ry="8" fill="#78350f" stroke="#451a03" stroke-width="2"/>
      </svg>
    `;
  }

  // Yellow Sparrow (-1 gold + splatters bird poop on center of screen for 2s!)
  function sparrowSVG(whacked) {
    const bodyId = nextId('sparrowBody');
    return `
      <svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
        <defs>
          <radialGradient id="${bodyId}" cx="45%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#fef9c3"/>
            <stop offset="55%" stop-color="#fde047"/>
            <stop offset="100%" stop-color="#eab308"/>
          </radialGradient>
        </defs>
        <!-- Sparrow head tuft -->
        <path d="M55 31 Q50 14 59 22 Q64 11 66 26 Q73 17 69 31" fill="#facc15" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- Flapping golden-brown sparrow wings -->
        <ellipse cx="21" cy="78" rx="13" ry="20" transform="rotate(25 21 78)" fill="#ca8a04" stroke="#854d0e" stroke-width="2"/>
        <path d="M16 74 L24 84 M19 68 L26 77" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="99" cy="78" rx="13" ry="20" transform="rotate(-25 99 78)" fill="#ca8a04" stroke="#854d0e" stroke-width="2"/>
        <path d="M104 74 L96 84 M101 68 L94 77" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/>
        <!-- Plump yellow body -->
        <path d="M24 114 C24 52, 34 29, 60 29 C86 29, 96 52, 96 114 Z" fill="url(#${bodyId})" stroke="#ca8a04" stroke-width="1.8"/>
        <!-- Sparrow chestnut cap stripe -->
        <path d="M36 42 Q60 24 84 42 Q60 35 36 42 Z" fill="#b45309" opacity="0.85"/>
        <!-- Soft cream belly -->
        <ellipse cx="60" cy="96" rx="25" ry="20" fill="#fffbeb" opacity="0.95"/>
        <!-- Characteristic sparrow cheek patches -->
        <ellipse cx="36" cy="68" rx="7" ry="4.5" fill="#d97706" opacity="0.65"/>
        <ellipse cx="84" cy="68" rx="7" ry="4.5" fill="#d97706" opacity="0.65"/>
        <!-- Eyes -->
        ${eyesBlock(whacked, 56, 16, '#1c1917')}
        <!-- Sharp orange sparrow beak -->
        <path d="M51 66 L69 66 L60 77 Z" fill="#f97316" stroke="#9a3412" stroke-width="1.8" stroke-linejoin="round"/>
        ${whacked ? `<path d="M53 70 L67 70" stroke="#7c2d12" stroke-width="2"/>` : ''}
      </svg>
    `;
  }

  // Brown Hedgehog (same brown fur palette as Mole! Spikes stun hammer for 1.5s + -1 gold)
  function hedgehogSVG(whacked) {
    const faceId = nextId('hedgeFace');
    return `
      <svg viewBox="0 0 120 122" class="critter-svg friendly-animal" aria-hidden="true">
        <defs>
          <radialGradient id="${faceId}" cx="45%" cy="38%" r="65%">
            <stop offset="0%" stop-color="#d6a57c"/>
            <stop offset="70%" stop-color="#a16c42"/>
            <stop offset="100%" stop-color="#6b4022"/>
          </radialGradient>
        </defs>
        <!-- Spiky brown quill halo! -->
        <path d="M14 96 L8 76 L20 72 L10 52 L25 52 L19 32 L36 37 L37 16 L51 28 L60 10 L69 28 L83 16 L84 37 L101 32 L95 52 L110 52 L100 72 L112 76 L106 96 Z"
              fill="#5c361c" stroke="#3b200f" stroke-width="2" stroke-linejoin="round"/>
        <!-- Highlight tips on quills -->
        <path d="M22 40 L32 42 M39 24 L48 33 M60 16 L60 28 M81 24 L72 33 M98 40 L88 42"
              stroke="#d6a57c" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
        <!-- Round ears peeking from quills -->
        <circle cx="31" cy="48" r="9.5" fill="#8d5b34"/>
        <circle cx="31" cy="48" r="5" fill="#f7b7c1"/>
        <circle cx="89" cy="48" r="9.5" fill="#8d5b34"/>
        <circle cx="89" cy="48" r="5" fill="#f7b7c1"/>
        <!-- Body & face (matching mole's warm brown) -->
        <path d="M24 116 C24 58, 34 36, 60 36 C86 36, 96 58, 96 116 Z" fill="url(#${faceId})"/>
        <ellipse cx="60" cy="96" rx="23" ry="20" fill="#fde8cd" opacity="0.92"/>
        <!-- Snout -->
        <ellipse cx="60" cy="72" rx="16" ry="11.5" fill="#fde8cd"/>
        <circle cx="60" cy="66.5" r="5.5" fill="#2b1810"/>
        <circle cx="58.5" cy="65" r="1.8" fill="#ffffff" opacity="0.6"/>
        <!-- Cheeks -->
        <ellipse cx="36" cy="72" rx="6.5" ry="4" fill="#fda4af" opacity="0.72"/>
        <ellipse cx="84" cy="72" rx="6.5" ry="4" fill="#fda4af" opacity="0.72"/>
        ${eyesBlock(whacked, 59, 15, '#2b1810')}
        ${whacked
          ? `<text x="48" y="22" font-size="18">💥</text>
             <circle cx="60" cy="79" r="4" fill="#7f1d1d"/>`
          : `<path d="M54 76 Q60 81 66 76" fill="none" stroke="#5c361c" stroke-width="2.2" stroke-linecap="round"/>`
        }
        <!-- Tiny paws -->
        <ellipse cx="36" cy="98" rx="8.5" ry="6" fill="#d6a57c" stroke="#6b4022" stroke-width="1.8"/>
        <ellipse cx="84" cy="98" rx="8.5" ry="6" fill="#d6a57c" stroke="#6b4022" stroke-width="1.8"/>
      </svg>
    `;
  }

  // Golden Bee (same bright golden-yellow as Golden Mole! Stings for -2s time + -1 gold)
  function beeSVG(whacked) {
    const bodyId = nextId('beeBody');
    return `
      <svg viewBox="0 0 120 122" class="critter-svg friendly-animal duck-sheen" aria-hidden="true">
        <defs>
          <radialGradient id="${bodyId}" cx="44%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#fef9c3"/>
            <stop offset="48%" stop-color="#facc15"/>
            <stop offset="88%" stop-color="#eab308"/>
            <stop offset="100%" stop-color="#ca8a04"/>
          </radialGradient>
        </defs>
        <!-- Translucent buzzing bee wings -->
        <ellipse cx="22" cy="62" rx="18" ry="13" transform="rotate(-24 22 62)" fill="#e0f2fe" fill-opacity="0.82" stroke="#38bdf8" stroke-width="2"/>
        <ellipse cx="98" cy="62" rx="18" ry="13" transform="rotate(24 98 62)" fill="#e0f2fe" fill-opacity="0.82" stroke="#38bdf8" stroke-width="2"/>
        <!-- Cute curly antennae -->
        <path d="M46 34 Q40 16 32 18" fill="none" stroke="#1c1917" stroke-width="3" stroke-linecap="round"/>
        <circle cx="31" cy="18" r="4.2" fill="#facc15" stroke="#1c1917" stroke-width="2"/>
        <path d="M74 34 Q80 16 88 18" fill="none" stroke="#1c1917" stroke-width="3" stroke-linecap="round"/>
        <circle cx="89" cy="18" r="4.2" fill="#facc15" stroke="#1c1917" stroke-width="2"/>
        <!-- Golden-yellow plump bee body -->
        <path d="M24 116 C24 54, 34 28, 60 28 C86 28, 96 54, 96 116 Z" fill="url(#${bodyId})" stroke="#ca8a04" stroke-width="2"/>
        <!-- Bold black bee stripes across torso -->
        <path d="M27 82 Q60 90 93 82 L94 93 Q60 101 26 93 Z" fill="#1c1917"/>
        <path d="M25 102 Q60 110 95 102 L96 112 Q60 118 24 112 Z" fill="#1c1917"/>
        <!-- Rosy cheeks -->
        <ellipse cx="36" cy="68" rx="6.5" ry="4" fill="#fb7185" opacity="0.72"/>
        <ellipse cx="84" cy="68" rx="6.5" ry="4" fill="#fb7185" opacity="0.72"/>
        <!-- Eyes -->
        ${whacked ? `
          <circle cx="44" cy="56" r="5.5" fill="#dc2626"/>
          <circle cx="76" cy="56" r="5.5" fill="#dc2626"/>
          <path d="M35 46 L52 52 M85 46 L68 52" stroke="#1c1917" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M52 72 Q60 66 68 72" fill="none" stroke="#1c1917" stroke-width="2.6" stroke-linecap="round"/>
          <text x="84" y="34" font-size="18">⚡</text>
        ` : `
          ${eyesBlock(false, 56, 16, '#1c1917')}
          <path d="M53 69 Q60 75 67 69" fill="none" stroke="#1c1917" stroke-width="2.4" stroke-linecap="round"/>
        `}
      </svg>
    `;
  }

  // Comical partial-screen bird splat SVG (2s overlay when whacking Yellow Sparrow)
  function getBirdSplatSVG() {
    const gradId = nextId('splatGrad');
    return `
      <svg viewBox="0 0 220 200" class="splat-svg" aria-hidden="true">
        <defs>
          <radialGradient id="${gradId}" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="68%" stop-color="#f5f5f4"/>
            <stop offset="100%" stop-color="#d6d3d1"/>
          </radialGradient>
        </defs>
        <!-- Main white cartoon splat blob -->
        <path d="M106 24 C122 18, 134 38, 148 34 C166 28, 178 46, 168 64 C186 72, 198 92, 182 108 C192 124, 176 144, 156 138 C154 158, 136 176, 118 164 C106 184, 82 180, 78 158 C56 168, 38 150, 48 130 C26 126, 20 100, 38 88 C26 70, 44 48, 64 56 C68 34, 90 28, 106 24 Z"
              fill="url(#${gradId})" stroke="#a8a29e" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Olive-brown center core & drips -->
        <path d="M98 72 C114 64, 132 76, 128 94 C138 106, 124 126, 106 122 C90 128, 76 112, 82 96 C78 82, 86 76, 98 72 Z"
              fill="#65532f" opacity="0.88"/>
        <ellipse cx="102" cy="88" rx="10" ry="6" fill="#8c7442" opacity="0.65"/>
        <!-- Small satellite splat drops -->
        <circle cx="28" cy="48" r="10" fill="#f5f5f4" stroke="#a8a29e" stroke-width="2.5"/>
        <circle cx="192" cy="52" r="8" fill="#f5f5f4" stroke="#a8a29e" stroke-width="2.5"/>
        <circle cx="186" cy="156" r="11" fill="#f5f5f4" stroke="#a8a29e" stroke-width="2.5"/>
        <circle cx="44" cy="168" r="7" fill="#65532f" opacity="0.78"/>
        <!-- Slow cartoon drip -->
        <path d="M116 160 C116 174, 126 188, 120 194 C114 198, 108 188, 110 162 Z" fill="#f5f5f4" stroke="#a8a29e" stroke-width="2.5"/>
        <!-- Glossy highlight -->
        <ellipse cx="78" cy="70" rx="14" ry="7" transform="rotate(-28 78 70)" fill="#ffffff" opacity="0.9"/>
      </svg>
    `;
  }

  // Dramatic 3-claw bear slash mark across center of screen (1s duration when whacking Bear)
  function getBearClawSVG() {
    const slashGrad = nextId('clawSlash');
    return `
      <svg viewBox="0 0 360 280" class="claw-svg" aria-hidden="true">
        <defs>
          <linearGradient id="${slashGrad}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fef2f2"/>
            <stop offset="35%" stop-color="#ef4444"/>
            <stop offset="100%" stop-color="#7f1d1d"/>
          </linearGradient>
        </defs>
        <!-- Outer dark crimson glow of 3 claw gashes -->
        <g fill="none" stroke="#991b1b" stroke-linecap="round" opacity="0.55">
          <path d="M44 48 Q152 104 268 232" stroke-width="24"/>
          <path d="M104 26 Q204 94 316 218" stroke-width="28"/>
          <path d="M168 20 Q254 88 338 188" stroke-width="22"/>
        </g>
        <!-- Main razor-sharp 3 parallel tapered claw slashes -->
        <path class="claw-gash gash-1" d="M36 42 C108 72, 198 142, 276 238 C202 162, 118 96, 48 56 Z" fill="url(#${slashGrad})" stroke="#450a0a" stroke-width="2"/>
        <path class="claw-gash gash-2" d="M96 20 C174 58, 254 128, 326 226 C248 150, 174 86, 108 38 Z" fill="url(#${slashGrad})" stroke="#450a0a" stroke-width="2"/>
        <path class="claw-gash gash-3" d="M162 16 C228 54, 294 114, 346 196 C284 134, 224 78, 172 32 Z" fill="url(#${slashGrad})" stroke="#450a0a" stroke-width="2"/>
        <!-- Bright inner slash highlights -->
        <path d="M58 56 Q156 112 248 210" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.88"/>
        <path d="M118 36 Q208 98 296 198" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.92"/>
        <path d="M182 32 Q256 90 322 172" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" opacity="0.85"/>
        <!-- Flying impact splatter sparks -->
        <circle cx="294" cy="242" r="5" fill="#ef4444"/>
        <circle cx="336" cy="222" r="4" fill="#fca5a5"/>
        <circle cx="76" cy="34" r="3.5" fill="#ef4444"/>
      </svg>
    `;
  }

  function getHammerSVG(hammerId, sizeClass = '', variant = null) {
    const headId = nextId(`hHead_${hammerId}`);
    const handleId = nextId(`hHandle_${hammerId}`);

    switch (hammerId) {
      case 'wood':
        return `
          <svg viewBox="0 0 110 110" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#d97706"/>
                <stop offset="50%" stop-color="#b45309"/>
                <stop offset="100%" stop-color="#78350f"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#f59e0b"/>
                <stop offset="50%" stop-color="#d97706"/>
                <stop offset="100%" stop-color="#92400e"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <rect x="48" y="42" width="14" height="58" rx="6" fill="url(#${handleId})" stroke="#78350f" stroke-width="2.5"/>
              <rect x="47" y="76" width="16" height="18" rx="4" fill="#92400e"/>
              <line x1="48" y1="82" x2="62" y2="82" stroke="#fde68a" stroke-width="2"/>
              <line x1="48" y1="88" x2="62" y2="88" stroke="#fde68a" stroke-width="2"/>
              <rect x="18" y="16" width="74" height="36" rx="12" fill="url(#${headId})" stroke="#451a03" stroke-width="2.8"/>
              <path d="M28 26 Q55 22 82 26" fill="none" stroke="#fde68a" stroke-width="2" opacity="0.45" stroke-linecap="round"/>
              <path d="M26 40 Q55 44 84 40" fill="none" stroke="#451a03" stroke-width="2" opacity="0.35" stroke-linecap="round"/>
              <rect x="26" y="16" width="8" height="36" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
              <rect x="76" y="16" width="8" height="36" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
            </g>
          </svg>
        `;

      case 'sakura': {
        const petalId = nextId('sakuraPetal');
        const tasselId = nextId('sakuraTassel');
        return `
          <svg viewBox="-8 -8 126 126" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fff1f2"/>
                <stop offset="45%" stop-color="#f9a8d4"/>
                <stop offset="85%" stop-color="#ec4899"/>
                <stop offset="100%" stop-color="#be185d"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#b45309"/>
                <stop offset="50%" stop-color="#78350f"/>
                <stop offset="100%" stop-color="#451a03"/>
              </linearGradient>
              <linearGradient id="${petalId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="55%" stop-color="#fbcfe8"/>
                <stop offset="100%" stop-color="#f472b6"/>
              </linearGradient>
              <linearGradient id="${tasselId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#fbcfe8"/>
                <stop offset="55%" stop-color="#f472b6"/>
                <stop offset="100%" stop-color="#db2777"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Cherry-Wood Lacquer Shaft with Gold Silk Cord -->
              <rect x="49.5" y="46" width="11" height="42" rx="5.5" fill="url(#${handleId})" stroke="#451a03" stroke-width="2"/>
              <path d="M50 58 L60 62 M50 66 L60 70 M50 74 L60 78" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round"/>

              <!-- Sakura Bow Collar & Flowing 3-Strand Silk Tassel Tail -->
              <circle cx="55" cy="86" r="5.5" fill="#fde68a" stroke="#be185d" stroke-width="1.6"/>
              <path d="M50 86 C45 83, 42 86, 44 90 C47 90, 49 88, 51 87 Z" fill="#f472b6" stroke="#be185d" stroke-width="1.2"/>
              <path d="M60 86 C65 83, 68 86, 66 90 C63 90, 61 88, 59 87 Z" fill="#f472b6" stroke="#be185d" stroke-width="1.2"/>
              <path d="M52 90 C46 96, 43 102, 41 108 C45 107, 49 102, 53 94 Z" fill="url(#${tasselId})" stroke="#9d174d" stroke-width="1.1"/>
              <path d="M58 90 C64 96, 67 102, 69 108 C65 107, 61 102, 57 94 Z" fill="url(#${tasselId})" stroke="#9d174d" stroke-width="1.1"/>
              <path d="M55 90 C50 97, 50 104, 55 113 C60 104, 60 97, 55 90 Z" fill="url(#${tasselId})" stroke="#9d174d" stroke-width="1.2"/>
              <circle cx="55" cy="105" r="2.2" fill="#fef08a"/>

              <!-- Twin Layered Sakura Petal Wings + Jade Leaves -->
              <g stroke="#be185d" stroke-width="1.4" stroke-linejoin="round">
                <path d="M22 23 C14 16, 7 16, 3 21 C8 24, 12 25, 16 27 C10 28, 7 30, 6 33 C11 34, 15 34, 18 33 C13 37, 11 39, 11 42 C16 42, 20 39, 23 36 Z" fill="url(#${petalId})"/>
                <path d="M88 23 C96 16, 103 16, 107 21 C102 24, 98 25, 94 27 C100 28, 103 30, 104 33 C99 34, 95 34, 92 33 C97 37, 99 39, 99 42 C94 42, 90 39, 87 36 Z" fill="url(#${petalId})"/>
              </g>
              <path d="M22 39 C16 42, 13 46, 15 49 C19 48, 22 44, 24 41 Z" fill="#4ade80" stroke="#15803d" stroke-width="1.1"/>
              <path d="M88 39 C94 42, 97 46, 95 49 C91 48, 88 44, 86 41 Z" fill="#4ade80" stroke="#15803d" stroke-width="1.1"/>

              <!-- Lacquered Sakura Mallet Head -->
              <rect x="20" y="13" width="70" height="36" rx="15" fill="url(#${headId})" stroke="#be185d" stroke-width="2.4"/>
              <rect x="27" y="14" width="4.5" height="34" fill="#fde68a" opacity="0.9"/>
              <rect x="78.5" y="14" width="4.5" height="34" fill="#fde68a" opacity="0.9"/>
              <!-- Crisp 5-Petal Notched Sakura Blossom Emblem -->
              <g transform="translate(55, 31)">
                <path d="M0 0 C-5 -5, -5 -12, -1.5 -14 L0 -11.5 L1.5 -14 C5 -12, 5 -5, 0 0 Z" fill="#ffffff" stroke="#f472b6" stroke-width="0.8"/>
                <path d="M0 0 C-5 -5, -5 -12, -1.5 -14 L0 -11.5 L1.5 -14 C5 -12, 5 -5, 0 0 Z" transform="rotate(72)" fill="#ffffff" stroke="#f472b6" stroke-width="0.8"/>
                <path d="M0 0 C-5 -5, -5 -12, -1.5 -14 L0 -11.5 L1.5 -14 C5 -12, 5 -5, 0 0 Z" transform="rotate(144)" fill="#ffffff" stroke="#f472b6" stroke-width="0.8"/>
                <path d="M0 0 C-5 -5, -5 -12, -1.5 -14 L0 -11.5 L1.5 -14 C5 -12, 5 -5, 0 0 Z" transform="rotate(216)" fill="#ffffff" stroke="#f472b6" stroke-width="0.8"/>
                <path d="M0 0 C-5 -5, -5 -12, -1.5 -14 L0 -11.5 L1.5 -14 C5 -12, 5 -5, 0 0 Z" transform="rotate(288)" fill="#ffffff" stroke="#f472b6" stroke-width="0.8"/>
                <circle cx="0" cy="0" r="3.6" fill="#facc15" stroke="#d97706" stroke-width="1"/>
              </g>
            </g>
          </svg>
        `;
      }

      case 'heart': {
        const wingId = nextId('heartWing');
        const tailId = nextId('heartTail');
        return `
          <svg viewBox="-8 -8 126 126" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fbcfe8"/>
                <stop offset="38%" stop-color="#f472b6"/>
                <stop offset="78%" stop-color="#db2777"/>
                <stop offset="100%" stop-color="#831843"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#fef08a"/>
                <stop offset="50%" stop-color="#facc15"/>
                <stop offset="100%" stop-color="#d97706"/>
              </linearGradient>
              <linearGradient id="${wingId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="65%" stop-color="#fce7f3"/>
                <stop offset="100%" stop-color="#f9a8d4"/>
              </linearGradient>
              <linearGradient id="${tailId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#f9a8d4"/>
                <stop offset="100%" stop-color="#db2777"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Golden Cupid Scepter Handle -->
              <rect x="49.5" y="48" width="11" height="40" rx="5.5" fill="url(#${handleId})" stroke="#b45309" stroke-width="2"/>
              <circle cx="55" cy="60" r="2.1" fill="#fce7f3"/>
              <circle cx="55" cy="70" r="2.1" fill="#fce7f3"/>
              <!-- Pearl Collar & Flowing Pink Ribbon + Mini Heart Charm Tail -->
              <rect x="46.5" y="83" width="17" height="6" rx="3" fill="#ffffff" stroke="#ec4899" stroke-width="1.6"/>
              <path d="M51 88 C44 94, 41 100, 40 107 C45 106, 49 101, 52 94 Z" fill="url(#${tailId})" stroke="#9d174d" stroke-width="1.2"/>
              <path d="M59 88 C66 94, 69 100, 70 107 C65 106, 61 101, 58 94 Z" fill="url(#${tailId})" stroke="#9d174d" stroke-width="1.2"/>
              <line x1="55" y1="89" x2="55" y2="99" stroke="#fde047" stroke-width="2"/>
              <path d="M55 113 C55 113, 46 107, 46 101.5 C46 98.5, 49 96.5, 51.8 98 C53.4 98.8, 54.5 100, 55 101 C55.5 100, 56.6 98.8, 58.2 98 C61 96.5, 64 98.5, 64 101.5 C64 107, 55 113, 55 113 Z" fill="#f472b6" stroke="#9d174d" stroke-width="1.4"/>
              <circle cx="51.5" cy="101" r="1.4" fill="#ffffff" opacity="0.85"/>

              <!-- Twin Layered Angel Wings -->
              <g stroke="#ec4899" stroke-width="1.5" stroke-linejoin="round">
                <path d="M25 25 C16 17, 8 17, 3 22 C8 26, 13 27, 17 29 C11 30, 8 32, 7 36 C12 37, 16 37, 20 36 C15 40, 14 43, 15 46 C20 45, 24 42, 28 38 Z" fill="url(#${wingId})"/>
                <path d="M85 25 C94 17, 102 17, 107 22 C102 26, 97 27, 93 29 C99 30, 102 32, 103 36 C98 37, 94 37, 90 36 C95 40, 96 43, 95 46 C90 45, 86 42, 82 38 Z" fill="url(#${wingId})"/>
              </g>
              <path d="M22 28 C16 24, 11 23, 7 24 M88 28 C94 24, 99 23, 103 24" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>

              <!-- Mini Gold Crown Resting on Heart Crest -->
              <path d="M46 17 L48 9 L52.5 14 L55 8 L57.5 14 L62 9 L64 17 Z" fill="#fde047" stroke="#b45309" stroke-width="1.5" stroke-linejoin="round"/>
              <!-- Crystal Ruby Heart Head -->
              <path d="M55 56 C55 56, 21 40, 21 24 C21 13, 32 8, 42 13 C48 16, 53 21, 55 25 C57 21, 62 16, 68 13 C78 8, 89 13, 89 24 C89 40, 55 56, 55 56 Z" fill="url(#${headId})" stroke="#fef08a" stroke-width="2.4"/>
              <!-- Inner Radiant Heart Crystal & Gloss -->
              <path d="M55 46 C55 46, 36 36, 36 27 C36 22, 41 19, 46 21.5 C50 23.5, 53.5 26.5, 55 29 C56.5 26.5, 60 23.5, 64 21.5 C69 19, 74 22, 74 27 C74 36, 55 46, 55 46 Z" fill="#ffffff" opacity="0.28"/>
              <path d="M31 21 C31 16.5, 37 15.5, 41 19" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.9"/>
              <path d="M55 29 L57 34 L62 36 L57 38 L55 43 L53 38 L48 36 L53 34 Z" fill="#fef9c3"/>
            </g>
          </svg>
        `;
      }

      case 'frost': {
        const shardId = nextId('frostShard');
        const iceTailId = nextId('frostTail');
        const fStyle = variant === 'amethyst' ? 'amethyst' : variant === 'sakura_ice' ? 'sakura_ice' : 'glacier';
        const fp =
          fStyle === 'amethyst'
            ? {
                h1: '#faf5ff', h2: '#d8b4fe', h3: '#a855f7', h4: '#581c87',
                s1: '#f3e8ff', s2: '#c084fc', s3: '#4c1d95',
                stroke: '#581c87', midStroke: '#7e22ce', acc: '#e9d5ff',
              }
            : fStyle === 'sakura_ice'
            ? {
                h1: '#fff1f2', h2: '#fecdd3', h3: '#f472b6', h4: '#be185d',
                s1: '#ffe4e6', s2: '#fb7185', s3: '#881337',
                stroke: '#881337', midStroke: '#db2777', acc: '#fce7f3',
              }
            : {
                h1: '#ffffff', h2: '#a5f3fc', h3: '#06b6d4', h4: '#0369a1',
                s1: '#ecfeff', s2: '#38bdf8', s3: '#0c4a6e',
                stroke: '#0c4a6e', midStroke: '#0284c7', acc: '#e0f2fe',
              };
        return `
          <svg viewBox="-8 -8 126 126" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${fp.h1}"/>
                <stop offset="32%" stop-color="${fp.h2}"/>
                <stop offset="72%" stop-color="${fp.h3}"/>
                <stop offset="100%" stop-color="${fp.h4}"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="${fp.s1}"/>
                <stop offset="48%" stop-color="${fp.s2}"/>
                <stop offset="100%" stop-color="${fp.s3}"/>
              </linearGradient>
              <linearGradient id="${shardId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${fp.h1}"/>
                <stop offset="50%" stop-color="${fp.h2}"/>
                <stop offset="100%" stop-color="${fp.midStroke}"/>
              </linearGradient>
              <linearGradient id="${iceTailId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="${fp.h1}"/>
                <stop offset="45%" stop-color="${fp.h2}"/>
                <stop offset="100%" stop-color="${fp.midStroke}"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <rect x="49.5" y="46" width="11" height="42" rx="5" fill="url(#${handleId})" stroke="${fp.stroke}" stroke-width="2"/>
              <path d="M50 58 L60 61 M50 67 L60 70 M50 76 L60 79" stroke="${fp.acc}" stroke-width="1.8" stroke-linecap="round"/>
              <polygon points="45,83 65,83 62,89 48,89" fill="${fp.acc}" stroke="${fp.midStroke}" stroke-width="1.6" stroke-linejoin="round"/>
              <polygon points="51,88 41,105 51,95" fill="url(#${iceTailId})" stroke="${fp.h4}" stroke-width="1.2" stroke-linejoin="round"/>
              <polygon points="59,88 69,105 59,95" fill="url(#${iceTailId})" stroke="${fp.h4}" stroke-width="1.2" stroke-linejoin="round"/>
              <polygon points="50,88 60,88 55,114" fill="url(#${iceTailId})" stroke="${fp.midStroke}" stroke-width="1.4" stroke-linejoin="round"/>
              <polygon points="55,90 58,96 55,103 52,96" fill="#ffffff" opacity="0.85"/>
              <g stroke="${fp.midStroke}" stroke-width="1.5" stroke-linejoin="round">
                <polygon points="22,20 5,15 15,27 3,31 15,35 7,44 22,40" fill="url(#${shardId})"/>
                <polygon points="88,20 105,15 95,27 107,31 95,35 103,44 88,40" fill="url(#${shardId})"/>
              </g>
              <polygon points="26,12 84,12 94,31 84,50 26,50 16,31" fill="url(#${headId})" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round"/>
              <polygon points="28,15 82,15 73,27 37,27" fill="#ffffff" opacity="0.55"/>
              <polygon points="28,47 82,47 73,36 37,36" fill="${fp.h4}" opacity="0.24"/>
              ${fStyle === 'amethyst' ? `
                <!-- Amethyst Crystal Crown Spires & Arcane Halo -->
                <polygon points="36,12 42,-2 48,12" fill="#e9d5ff" stroke="#581c87" stroke-width="1.4" stroke-linejoin="round"/>
                <polygon points="48,12 55,-9 62,12" fill="#c084fc" stroke="#581c87" stroke-width="1.5" stroke-linejoin="round"/>
                <polygon points="62,12 68,-2 74,12" fill="#e9d5ff" stroke="#581c87" stroke-width="1.4" stroke-linejoin="round"/>
                <circle cx="55" cy="31" r="14" fill="none" stroke="#f5d0fe" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.9"/>
              ` : fStyle === 'sakura_ice' ? `
                <!-- Sakura Ice Blossom Crown & Orbiting Petals -->
                <g transform="translate(55, 6)">
                  <ellipse cx="-8" cy="2" rx="6" ry="3.5" transform="rotate(-25 -8 2)" fill="#fbcfe8" stroke="#be185d" stroke-width="1.1"/>
                  <ellipse cx="8" cy="2" rx="6" ry="3.5" transform="rotate(25 8 2)" fill="#fbcfe8" stroke="#be185d" stroke-width="1.1"/>
                  <ellipse cx="0" cy="-2" rx="5.5" ry="3.8" fill="#fdf2f8" stroke="#be185d" stroke-width="1.1"/>
                  <circle cx="0" cy="2" r="2.6" fill="#fde047" stroke="#be185d" stroke-width="0.9"/>
                </g>
                <circle cx="24" cy="10" r="2.8" fill="#fbcfe8" opacity="0.9"/>
                <circle cx="86" cy="9" r="2.5" fill="#fbcfe8" opacity="0.9"/>
              ` : ''}
              <g stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" transform="translate(55, 31)">
                <line x1="0" y1="-12" x2="0" y2="12"/>
                <line x1="-10.4" y1="-6" x2="10.4" y2="6"/>
                <line x1="-10.4" y1="6" x2="10.4" y2="-6"/>
                <path d="M-3 -8.5 L0 -6 L3 -8.5 M-3 8.5 L0 6 L3 8.5" fill="none" stroke-width="1.5"/>
                <circle cx="0" cy="0" r="3.4" fill="#ffffff" stroke="${fp.h3}" stroke-width="1.2"/>
              </g>
            </g>
          </svg>
        `;
      }

      case 'bubble': {
        const finId = nextId('bubbleFin');
        const pearlId = nextId('bubblePearl');
        const isCoral = variant === 'coral';
        const bp = isCoral
          ? {
              h1: '#fff1f2', h2: '#fecdd3', h3: '#fb7185', h4: '#e11d48',
              s1: '#ffe4e6', s2: '#fb7185', s3: '#9f1239',
              f1: '#fff1f2', f2: '#fda4af', f3: '#e11d48',
              p2: '#fef08a', p3: '#fb7185',
              stroke: '#9f1239', mid: '#e11d48', b1: '#ffe4e6', b2: '#fef08a',
            }
          : {
              h1: '#ffffff', h2: '#bae6fd', h3: '#38bdf8', h4: '#0284c7',
              s1: '#e0f2fe', s2: '#38bdf8', s3: '#0369a1',
              f1: '#e0f2fe', f2: '#67e8f9', f3: '#0284c7',
              p2: '#fbcfe8', p3: '#7dd3fc',
              stroke: '#0369a1', mid: '#0284c7', b1: '#e0f2fe', b2: '#fbcfe8',
            };
        return `
          <svg viewBox="-8 -8 126 126" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <radialGradient id="${headId}" cx="35%" cy="28%" r="72%">
                <stop offset="0%" stop-color="${bp.h1}"/>
                <stop offset="32%" stop-color="${bp.h2}"/>
                <stop offset="70%" stop-color="${bp.h3}"/>
                <stop offset="100%" stop-color="${bp.h4}"/>
              </radialGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="${bp.s1}"/>
                <stop offset="50%" stop-color="${bp.s2}"/>
                <stop offset="100%" stop-color="${bp.s3}"/>
              </linearGradient>
              <linearGradient id="${finId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${bp.f1}"/>
                <stop offset="45%" stop-color="${bp.f2}"/>
                <stop offset="100%" stop-color="${bp.f3}"/>
              </linearGradient>
              <radialGradient id="${pearlId}" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="55%" stop-color="${bp.p2}"/>
                <stop offset="100%" stop-color="${bp.p3}"/>
              </radialGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <rect x="49.5" y="46" width="11" height="42" rx="5.5" fill="url(#${handleId})" stroke="${bp.stroke}" stroke-width="2"/>
              <path d="M50 58 Q55 61 60 58 M50 68 Q55 71 60 68 M50 77 Q55 80 60 77" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>
              <path d="M46 86 Q55 80 64 86 Q55 91 46 86 Z" fill="#fef08a" stroke="${bp.mid}" stroke-width="1.5"/>
              <path d="M55 88 C47 93, 41 101, 39 109 C46 108, 52 103, 55 96 C58 103, 64 108, 71 109 C69 101, 63 93, 55 88 Z" fill="url(#${finId})" stroke="${bp.stroke}" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M55 91 L46 104 M55 91 L64 104" stroke="#ffffff" stroke-width="1.2" opacity="0.8" stroke-linecap="round"/>
              <circle cx="55" cy="108" r="2.6" fill="${bp.b1}" stroke="${bp.mid}" stroke-width="1.1"/>
              <g stroke="${bp.mid}" stroke-width="1.5" stroke-linejoin="round">
                <path d="M22 22 C13 15, 6 17, 4 24 C9 25, 13 27, 16 29 C10 30, 7 33, 8 37 C13 38, 17 37, 22 36 Z" fill="url(#${finId})"/>
                <path d="M88 22 C97 15, 104 17, 106 24 C101 25, 97 27, 94 29 C100 30, 103 33, 102 37 C97 38, 93 37, 88 36 Z" fill="url(#${finId})"/>
              </g>
              <rect x="20" y="13" width="70" height="36" rx="18" fill="url(#${headId})" stroke="#ffffff" stroke-width="2.6"/>
              ${isCoral ? `
                <!-- Coral Reef Crown & Starfish Emblem -->
                <path d="M35 14 C31 4, 26 2, 24 6 M42 13 C41 3, 45 0, 48 4 M68 13 C69 3, 65 0, 62 4 M75 14 C79 4, 84 2, 86 6" fill="none" stroke="#fb7185" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M35 14 C31 4, 26 2, 24 6 M42 13 C41 3, 45 0, 48 4 M68 13 C69 3, 65 0, 62 4 M75 14 C79 4, 84 2, 86 6" fill="none" stroke="#fef08a" stroke-width="1.1" stroke-linecap="round"/>
                <circle cx="55" cy="31" r="13.5" fill="none" stroke="#fde047" stroke-width="1.6" stroke-dasharray="3 3" opacity="0.9"/>
                <path d="M55 21 L57.4 27.6 L64.5 28 L59 32.4 L60.8 39.2 L55 35.4 L49.2 39.2 L51 32.4 L45.5 28 L52.6 27.6 Z" fill="#fef08a" stroke="#be123c" stroke-width="1" opacity="0.92"/>
              ` : ''}
              <circle cx="55" cy="31" r="10.5" fill="url(#${pearlId})" stroke="#ffffff" stroke-width="1.8"/>
              <ellipse cx="51.5" cy="27" rx="3.4" ry="1.8" transform="rotate(-30 51.5 27)" fill="#ffffff" opacity="0.9"/>
              <circle cx="34" cy="30" r="5.2" fill="#ffffff" fill-opacity="0.45" stroke="#ffffff" stroke-width="1.4"/>
              <circle cx="76" cy="29" r="5.2" fill="${bp.b2}" fill-opacity="0.52" stroke="#ffffff" stroke-width="1.4"/>
              <circle cx="40" cy="40" r="2.6" fill="#fef08a" opacity="0.8"/>
              <circle cx="71" cy="40" r="2.4" fill="#ffffff" opacity="0.85"/>
              <path d="M32 18.5 Q55 14.5 78 18.5" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity="0.88"/>
              <circle cx="13" cy="14" r="3.6" fill="${bp.b1}" stroke="${bp.h3}" stroke-width="1.2"/>
              <circle cx="97" cy="15" r="3" fill="${bp.b2}" stroke="${bp.h3}" stroke-width="1.1"/>
            </g>
          </svg>
        `;
      }

      case 'thunder': {
        const boltId = nextId('thunderBolt');
        const arcId = nextId('thunderArc');
        const pal =
          variant === 'violet'
            ? {
                h0: '#c084fc', h1: '#7c3aed', h2: '#3b0764', h3: '#0f0720',
                s0: '#f5d0fe', s1: '#a855f7', s2: '#3b0764', sStroke: '#2e1065',
                gripBg: '#2e1065', gripStroke: '#e879f9', gripWrap: '#f0abfc',
                collarFill: '#e879f9', collarStroke: '#4c1d95',
                b0: '#ffffff', b1: '#f5d0fe', b2: '#d946ef', bStroke: '#701a75',
                a0: '#fae8ff', a1: '#e879f9', a2: '#7c3aed', aStroke: '#3b0764',
                wingStroke: '#f5d0fe', headStroke: '#e879f9', bevelStroke: '#c084fc',
                runeStroke: '#f0abfc', haloFill: '#e879f9',
              }
            : variant === 'crimson'
            ? {
                h0: '#52525b', h1: '#27272a', h2: '#18181b', h3: '#09090b',
                s0: '#fca5a5', s1: '#dc2626', s2: '#450a0a', sStroke: '#18181b',
                gripBg: '#18181b', gripStroke: '#ff4d6d', gripWrap: '#fda4af',
                collarFill: '#ef4444', collarStroke: '#450a0a',
                b0: '#ffffff', b1: '#fda4af', b2: '#e11d48', bStroke: '#881337',
                a0: '#ffe4e6', a1: '#ff4d6d', a2: '#b91c1c', aStroke: '#450a0a',
                wingStroke: '#fda4af', headStroke: '#ff4d6d', bevelStroke: '#ef4444',
                runeStroke: '#ff4d6d', haloFill: '#f43f5e',
              }
            : {
                h0: '#38bdf8', h1: '#1d4ed8', h2: '#1e1b4b', h3: '#0f172a',
                s0: '#fef08a', s1: '#eab308', s2: '#854d0e', sStroke: '#451a03',
                gripBg: '#1e3a8a', gripStroke: '#60a5fa', gripWrap: '#fde047',
                collarFill: '#fde047', collarStroke: '#713f12',
                b0: '#ffffff', b1: '#fef08a', b2: '#f59e0b', bStroke: '#b45309',
                a0: '#e0f2fe', a1: '#38bdf8', a2: '#2563eb', aStroke: '#1e3a8a',
                wingStroke: '#fef08a', headStroke: '#fde047', bevelStroke: '#60a5fa',
                runeStroke: '#38bdf8', haloFill: '#38bdf8',
              };
        return `
          <svg viewBox="-8 -8 126 126" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${pal.h0}"/>
                <stop offset="38%" stop-color="${pal.h1}"/>
                <stop offset="78%" stop-color="${pal.h2}"/>
                <stop offset="100%" stop-color="${pal.h3}"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="${pal.s0}"/>
                <stop offset="50%" stop-color="${pal.s1}"/>
                <stop offset="100%" stop-color="${pal.s2}"/>
              </linearGradient>
              <linearGradient id="${boltId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="${pal.b0}"/>
                <stop offset="45%" stop-color="${pal.b1}"/>
                <stop offset="100%" stop-color="${pal.b2}"/>
              </linearGradient>
              <linearGradient id="${arcId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${pal.a0}"/>
                <stop offset="50%" stop-color="${pal.a1}"/>
                <stop offset="100%" stop-color="${pal.a2}"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Armored Lightning Handle -->
              <rect x="49" y="46" width="12" height="42" rx="4.5" fill="url(#${handleId})" stroke="${pal.sStroke}" stroke-width="2"/>
              <!-- Storm Grip Wraps -->
              <rect x="48" y="61" width="14" height="18" rx="3" fill="${pal.gripBg}" stroke="${pal.gripStroke}" stroke-width="1.5"/>
              <path d="M49 65 L61 69 M49 71 L61 75" stroke="${pal.gripWrap}" stroke-width="1.6" stroke-linecap="round"/>
              <!-- Storm Collar -->
              <polygon points="45,83 65,83 62,89 48,89" fill="${pal.collarFill}" stroke="${pal.collarStroke}" stroke-width="1.6" stroke-linejoin="round"/>
              <!-- 3-Pronged Lightning Tail Pommel -->
              <polygon points="52,88 42,96 47,97 41,106 51,98 48,96" fill="url(#${arcId})" stroke="${pal.aStroke}" stroke-width="1.2" stroke-linejoin="round"/>
              <polygon points="58,88 68,96 63,97 69,106 59,98 62,96" fill="url(#${arcId})" stroke="${pal.aStroke}" stroke-width="1.2" stroke-linejoin="round"/>
              <polygon points="51,88 59,88 56,97 61,97 53,114 54,101 49,101" fill="url(#${boltId})" stroke="${pal.bStroke}" stroke-width="1.4" stroke-linejoin="round"/>

              <!-- Twin Electric Wing-Blades Flanking Head -->
              <polygon points="21,19 4,15 13,26 6,30 16,35 9,43 21,39" fill="url(#${arcId})" stroke="${pal.wingStroke}" stroke-width="1.5" stroke-linejoin="round"/>
              <polygon points="89,19 106,15 97,26 104,30 94,35 101,43 89,39" fill="url(#${arcId})" stroke="${pal.wingStroke}" stroke-width="1.5" stroke-linejoin="round"/>

              <!-- Forged Mjolnir Storm Block Head -->
              <polygon points="24,12 86,12 92,20 92,42 86,50 24,50 18,42 18,20" fill="url(#${headId})" stroke="${pal.headStroke}" stroke-width="2.6" stroke-linejoin="round"/>
              ${variant === 'violet' ? `
                <!-- Void Tesla Crown & Electric Halo Ring -->
                <ellipse cx="55" cy="31" rx="46" ry="11" fill="none" stroke="#d8b4fe" stroke-width="1.6" stroke-dasharray="5 3" opacity="0.9" transform="rotate(-8 55 31)"/>
                <polygon points="40,12 45,1 50,12 55,-5 60,12 65,1 70,12" fill="url(#${arcId})" stroke="${pal.aStroke}" stroke-width="1.4" stroke-linejoin="round"/>
              ` : variant === 'crimson' ? `
                <!-- Crimson Storm War-Horns & Crown Spike -->
                <path d="M26 12 C18 2, 12 -1, 10 3 C16 6, 20 10, 22 14 Z" fill="url(#${boltId})" stroke="${pal.bStroke}" stroke-width="1.4" stroke-linejoin="round"/>
                <path d="M84 12 C92 2, 98 -1, 100 3 C94 6, 90 10, 88 14 Z" fill="url(#${boltId})" stroke="${pal.bStroke}" stroke-width="1.4" stroke-linejoin="round"/>
                <polygon points="49,12 55,-4 61,12" fill="#fde047" stroke="#7f1d1d" stroke-width="1.4" stroke-linejoin="round"/>
              ` : ''}
              <!-- Inner Steel Bevel & Glowing Electric Runes -->
              <polygon points="27,16 83,16 88,22 88,40 83,46 27,46 22,40 22,22" fill="none" stroke="${pal.bevelStroke}" stroke-width="1.2" opacity="0.65"/>
              <path d="M29 22 L33 27 L29 31 L33 36 L29 40 M81 22 L77 27 L81 31 L77 36 L81 40" fill="none" stroke="${pal.runeStroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>

              <!-- Blazing Center Thunder Emblem + Electric Halo -->
              <circle cx="55" cy="31" r="13" fill="${pal.haloFill}" opacity="0.24"/>
              <polygon points="59,16 42,33 53,33 48,47 68,29 57,29" fill="url(#${boltId})" stroke="${pal.bStroke}" stroke-width="1.5" stroke-linejoin="round"/>
              <polygon points="57,21 47,31 54,31 51,41 63,30 56,30" fill="#ffffff" opacity="0.92"/>
            </g>
          </svg>
        `;
      }

      case 'rainbow': {
        const ribbonId = nextId('rainbowRibbon');
        const cloudId = nextId('rainbowCloud');
        const isAurora = variant === 'aurora';
        const isSunset = variant === 'sunset';
        const pal = isAurora
          ? {
              stops: ['#0f172a', '#134e4a', '#14b8a6', '#4ade80', '#38bdf8', '#8b5cf6'],
              s0: '#ccfbf1', s1: '#0f766e', s2: '#1e1b4b', sStroke: '#2dd4bf',
              r0: '#5eead4', r1: '#4ade80', r2: '#38bdf8', r3: '#a855f7',
              c0: '#ecfeff', c1: '#99f6e4',
              collarFill: '#1e1b4b', collarStroke: '#5eead4',
              tailL: '#14b8a6', tailLStroke: '#0f766e',
              tailR: '#8b5cf6', tailRStroke: '#4c1d95',
              tailCStroke: '#0f172a',
              starFill: '#5eead4', starStroke: '#0d9488',
              cloudStroke: '#5eead4', wingStroke: '#2dd4bf', wingHi: '#4ade80',
              headStroke: '#99f6e4', arcStroke: '#5eead4',
              emblemStroke: '#5eead4', emblemCore: '#99f6e4',
            }
          : isSunset
          ? {
              stops: ['#fef08a', '#fb923c', '#f43f5e', '#ec4899', '#a855f7', '#4c1d95'],
              s0: '#fef9c3', s1: '#fb7185', s2: '#581c87', sStroke: '#9d174d',
              r0: '#fde047', r1: '#fb923c', r2: '#f43f5e', r3: '#a855f7',
              c0: '#fffbeb', c1: '#fed7aa',
              collarFill: '#4c1d95', collarStroke: '#fde047',
              tailL: '#fb923c', tailLStroke: '#c2410c',
              tailR: '#a855f7', tailRStroke: '#581c87',
              tailCStroke: '#881337',
              starFill: '#fde047', starStroke: '#ea580c',
              cloudStroke: '#fdba74', wingStroke: '#f43f5e', wingHi: '#fde047',
              headStroke: '#fef08a', arcStroke: '#fde047',
              emblemStroke: '#fb923c', emblemCore: '#fef08a',
            }
          : {
              stops: ['#fb7185', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#c084fc'],
              s0: '#ffffff', s1: '#fef08a', s2: '#f472b6', sStroke: '#7c3aed',
              r0: '#fb7185', r1: '#facc15', r2: '#38bdf8', r3: '#a855f7',
              c0: '#ffffff', c1: '#e0e7ff',
              collarFill: '#ffffff', collarStroke: '#a855f7',
              tailL: '#fb7185', tailLStroke: '#be123c',
              tailR: '#38bdf8', tailRStroke: '#0369a1',
              tailCStroke: '#6d28d9',
              starFill: '#fef08a', starStroke: '#d97706',
              cloudStroke: '#c4b5fd', wingStroke: '#a855f7', wingHi: '#f472b6',
              headStroke: '#ffffff', arcStroke: '#ffffff',
              emblemStroke: '#fde047', emblemCore: '#fef08a',
            };
        return `
          <svg viewBox="-8 -8 126 126" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="${pal.stops[0]}"/>
                <stop offset="20%" stop-color="${pal.stops[1]}"/>
                <stop offset="40%" stop-color="${pal.stops[2]}"/>
                <stop offset="60%" stop-color="${pal.stops[3]}"/>
                <stop offset="80%" stop-color="${pal.stops[4]}"/>
                <stop offset="100%" stop-color="${pal.stops[5]}"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="${pal.s0}"/>
                <stop offset="48%" stop-color="${pal.s1}"/>
                <stop offset="100%" stop-color="${pal.s2}"/>
              </linearGradient>
              <linearGradient id="${ribbonId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${pal.r0}"/>
                <stop offset="33%" stop-color="${pal.r1}"/>
                <stop offset="66%" stop-color="${pal.r2}"/>
                <stop offset="100%" stop-color="${pal.r3}"/>
              </linearGradient>
              <linearGradient id="${cloudId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="${pal.c0}"/>
                <stop offset="100%" stop-color="${pal.c1}"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Pearl Prism Handle with Flowing Spiral Ribbon -->
              <rect x="49.5" y="46" width="11" height="42" rx="5.5" fill="url(#${handleId})" stroke="${pal.sStroke}" stroke-width="2"/>
              <path d="M50 58 L60 63 M50 67 L60 72 M50 76 L60 81" stroke="url(#${ribbonId})" stroke-width="2.4" stroke-linecap="round"/>

              <!-- Flowing Ribbon Tail Pommel (3 Ribbons + Star) -->
              <rect x="46.5" y="83" width="17" height="6" rx="3" fill="${pal.collarFill}" stroke="${pal.collarStroke}" stroke-width="1.6"/>
              <path d="M51 88 C44 94, 42 100, 39 107 C44 106, 48 102, 52 94 Z" fill="${pal.tailL}" stroke="${pal.tailLStroke}" stroke-width="1.2" stroke-linejoin="round"/>
              <path d="M59 88 C66 94, 68 100, 71 107 C66 106, 62 102, 58 94 Z" fill="${pal.tailR}" stroke="${pal.tailRStroke}" stroke-width="1.2" stroke-linejoin="round"/>
              <path d="M55 87 C50 96, 59 102, 55 112 C51 103, 60 96, 55 87 Z" fill="url(#${ribbonId})" stroke="${pal.tailCStroke}" stroke-width="1.3" stroke-linejoin="round"/>
              <!-- Hanging Prism Star Jewel -->
              <path d="M55 103 L57 107 L61.5 107.5 L58 110.5 L59 115 L55 112.5 L51 115 L52 110.5 L48.5 107.5 L53 107 Z" fill="${pal.starFill}" stroke="${pal.starStroke}" stroke-width="1.1"/>

              <!-- Fluffy Cloud/Crystal Collar Under Head -->
              <g fill="url(#${cloudId})" stroke="${pal.cloudStroke}" stroke-width="1.6">
                <circle cx="43" cy="51" r="6.5"/>
                <circle cx="55" cy="53" r="7.5"/>
                <circle cx="67" cy="51" r="6.5"/>
              </g>

              <!-- Pair of Mini Cloud/Aurora Wings -->
              <g stroke="${pal.wingStroke}" stroke-width="1.5" stroke-linejoin="round">
                <path d="M22 23 C14 16, 7 16, 3 21 C7 24, 12 25, 16 27 C10 28, 7 30, 6 33 C11 34, 15 34, 18 33 C13 37, 11 39, 11 42 C16 42, 20 39, 23 36 Z" fill="url(#${cloudId})"/>
                <path d="M88 23 C96 16, 103 16, 107 21 C103 24, 98 25, 94 27 C100 28, 103 30, 104 33 C99 34, 95 34, 92 33 C97 37, 99 39, 99 42 C94 42, 90 39, 87 36 Z" fill="url(#${cloudId})"/>
              </g>
              <path d="M20 26 C14 22, 10 21, 6 22 M90 26 C96 22, 100 21, 104 22" fill="none" stroke="${pal.wingHi}" stroke-width="1.4" stroke-linecap="round" opacity="0.88"/>

              <!-- Prismatic / Aurora Hammer Head -->
              <rect x="20" y="13" width="70" height="36" rx="14" fill="url(#${headId})" stroke="${pal.headStroke}" stroke-width="2.8"/>
              ${isAurora ? `
                <!-- Northern Lights Overhead Ribbon & Polar Star -->
                <path d="M22 13 C36 -5, 74 -5, 88 13" fill="none" stroke="url(#${ribbonId})" stroke-width="4.2" stroke-linecap="round" opacity="0.92"/>
                <path d="M26 13 C38 -1, 72 -1, 84 13" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.85"/>
                <path d="M55 -7 L57 -2 L62 0 L57 2 L55 7 L53 2 L48 0 L53 -2 Z" fill="#fef08a" stroke="#0f766e" stroke-width="0.9"/>
              ` : isSunset ? `
                <!-- Radiant Sunset Sun-Rays Crown -->
                <g stroke="#fde047" stroke-width="2.4" stroke-linecap="round" opacity="0.95">
                  <line x1="55" y1="11" x2="55" y2="-4"/>
                  <line x1="42" y1="12" x2="36" y2="0"/>
                  <line x1="68" y1="12" x2="74" y2="0"/>
                  <line x1="30" y1="13" x2="21" y2="5"/>
                  <line x1="80" y1="13" x2="89" y2="5"/>
                </g>
                <path d="M38 13 A17 17 0 0 1 72 13 Z" fill="#fef08a" stroke="#ea580c" stroke-width="1.4"/>
              ` : ''}
              <!-- Glossy Top Highlight & Facet Sheen -->
              <path d="M28 18 L48 18" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity="0.72"/>
              <path d="M68 18 L82 18" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/>

              <!-- Center Emblem: Glowing Prism Star + Arc -->
              <path d="M40 37 A15 15 0 0 1 70 37" fill="none" stroke="${pal.arcStroke}" stroke-width="2.2" opacity="0.78" stroke-linecap="round"/>
              <path d="M55 18 L57.8 27.5 L67.5 30.5 L57.8 33.5 L55 43 L52.2 33.5 L42.5 30.5 L52.2 27.5 Z" fill="#ffffff" stroke="${pal.emblemStroke}" stroke-width="1.2" stroke-linejoin="round"/>
              <circle cx="55" cy="30.5" r="3.4" fill="${pal.emblemCore}"/>
              <circle cx="33" cy="29" r="2" fill="#ffffff" opacity="0.9"/>
              <circle cx="77" cy="29" r="2" fill="#ffffff" opacity="0.9"/>
            </g>
          </svg>
        `;
      }

      case 'phoenix': {
        const wingId = nextId('phoenixWing');
        const tailId = nextId('phoenixTail');
        const pal =
          variant === 'azure'
            ? {
                h0: '#38bdf8', h1: '#2563eb', h2: '#1e3a8a', h3: '#0f172a',
                s0: '#e0f2fe', s1: '#0ea5e9', s2: '#1e3a8a', sStroke: '#1e3a8a',
                collarFill: '#bae6fd', collarStroke: '#0369a1',
                w0: '#ecfeff', w1: '#38bdf8', w2: '#1d4ed8', wStroke: '#0369a1',
                t0: '#e0f2fe', t1: '#38bdf8', t2: '#1d4ed8', tStroke: '#1e3a8a',
                eyeOuter: '#e0f2fe', eyeStroke: '#0284c7', eyeInner: '#1d4ed8', eyeDot: '#ecfeff',
                wingHi: '#ffffff', headStroke: '#7dd3fc', rimLine: '#bae6fd',
                flameOuter: '#38bdf8', flameStroke: '#e0f2fe', flameMid: '#e0f2fe',
              }
            : variant === 'jade'
            ? {
                h0: '#34d399', h1: '#059669', h2: '#065f46', h3: '#022c22',
                s0: '#fef08a', s1: '#10b981', s2: '#064e3b', sStroke: '#064e3b',
                collarFill: '#fde047', collarStroke: '#065f46',
                w0: '#fef9c3', w1: '#34d399', w2: '#047857', wStroke: '#065f46',
                t0: '#fef08a', t1: '#10b981', t2: '#065f46', tStroke: '#022c22',
                eyeOuter: '#fef08a', eyeStroke: '#059669', eyeInner: '#047857', eyeDot: '#fef9c3',
                wingHi: '#fef9c3', headStroke: '#fde047', rimLine: '#a7f3d0',
                flameOuter: '#34d399', flameStroke: '#fef08a', flameMid: '#fef9c3',
              }
            : {
                h0: '#fb923c', h1: '#dc2626', h2: '#991b1b', h3: '#450a0a',
                s0: '#fde047', s1: '#f97316', s2: '#991b1b', sStroke: '#7f1d1d',
                collarFill: '#fde047', collarStroke: '#9a3412',
                w0: '#fef08a', w1: '#f97316', w2: '#dc2626', wStroke: '#9a3412',
                t0: '#fde047', t1: '#f97316', t2: '#dc2626', tStroke: '#7f1d1d',
                eyeOuter: '#fef08a', eyeStroke: '#ea580c', eyeInner: '#dc2626', eyeDot: '#fef08a',
                wingHi: '#fef9c3', headStroke: '#fde047', rimLine: '#fde047',
                flameOuter: '#facc15', flameStroke: '#fef9c3', flameMid: '#fef9c3',
              };
        return `
          <svg viewBox="-8 -8 126 126" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${pal.h0}"/>
                <stop offset="42%" stop-color="${pal.h1}"/>
                <stop offset="82%" stop-color="${pal.h2}"/>
                <stop offset="100%" stop-color="${pal.h3}"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="${pal.s0}"/>
                <stop offset="45%" stop-color="${pal.s1}"/>
                <stop offset="100%" stop-color="${pal.s2}"/>
              </linearGradient>
              <linearGradient id="${wingId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${pal.w0}"/>
                <stop offset="48%" stop-color="${pal.w1}"/>
                <stop offset="100%" stop-color="${pal.w2}"/>
              </linearGradient>
              <linearGradient id="${tailId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="${pal.t0}"/>
                <stop offset="52%" stop-color="${pal.t1}"/>
                <stop offset="100%" stop-color="${pal.t2}"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Fiery Gold Shaft -->
              <rect x="49.5" y="46" width="11" height="42" rx="5" fill="url(#${handleId})" stroke="${pal.sStroke}" stroke-width="2"/>
              <!-- Golden Collar Above Tail -->
              <rect x="46.5" y="83" width="17" height="6" rx="3" fill="${pal.collarFill}" stroke="${pal.collarStroke}" stroke-width="1.6"/>
              <!-- Phoenix Tail Pommel (3 Flowing Tail Feathers) -->
              <g stroke="${pal.tStroke}" stroke-width="1.5" stroke-linejoin="round">
                <!-- Left curved tail feather -->
                <path d="M52 88 C45 94, 41 100, 39 107 C44 105, 48 101, 52 94 Z" fill="url(#${tailId})"/>
                <!-- Right curved tail feather -->
                <path d="M58 88 C65 94, 69 100, 71 107 C66 105, 62 101, 58 94 Z" fill="url(#${tailId})"/>
                <!-- Long center royal tail plume -->
                <path d="M55 87 C49 95, 49 104, 55 113 C61 104, 61 95, 55 87 Z" fill="url(#${tailId})"/>
              </g>
              <!-- Glowing Feather Eye-Spots on Tail -->
              <ellipse cx="55" cy="104" rx="3.2" ry="4.6" fill="${pal.eyeOuter}" stroke="${pal.eyeStroke}" stroke-width="1.2"/>
              <ellipse cx="55" cy="104.5" rx="1.4" ry="2.2" fill="${pal.eyeInner}"/>
              <circle cx="42.5" cy="103" r="2" fill="${pal.eyeDot}"/>
              <circle cx="67.5" cy="103" r="2" fill="${pal.eyeDot}"/>

              <!-- Pair of Small Layered Phoenix Wings (Left & Right) -->
              <g stroke="${pal.wStroke}" stroke-width="1.6" stroke-linejoin="round">
                <!-- Left mini wing (3 feathered tips) -->
                <path d="M23 23 C15 16, 8 15, 3 19 C8 22, 12 24, 17 26 C11 26, 7 28, 5 31 C10 32, 14 32, 18 32 C13 35, 10 37, 9 40 C15 40, 20 38, 24 35 Z" fill="url(#${wingId})"/>
                <!-- Right mini wing (3 feathered tips, symmetric) -->
                <path d="M87 23 C95 16, 102 15, 107 19 C102 22, 98 24, 93 26 C99 26, 103 28, 105 31 C100 32, 96 32, 92 32 C97 35, 100 37, 101 40 C95 40, 90 38, 86 35 Z" fill="url(#${wingId})"/>
              </g>
              <!-- Bright gold wing feather highlights -->
              <path d="M21 25 C15 21, 10 20, 6 20 M20 30 C15 29, 11 30, 8 31 M89 25 C95 21, 100 20, 104 20 M90 30 C95 29, 99 30, 102 31" fill="none" stroke="${pal.wingHi}" stroke-width="1.3" stroke-linecap="round" opacity="0.9"/>

              <!-- Phoenix Hammer Head -->
              <rect x="21" y="13" width="68" height="37" rx="13" fill="url(#${headId})" stroke="${pal.headStroke}" stroke-width="2.5"/>
              ${variant === 'azure' ? `
                <!-- Celestial Azure Crest Feathers & Ice Halo -->
                <path d="M55 13 C46 1, 34 -3, 28 3 C37 4, 44 8, 50 13 Z" fill="#67e8f9" stroke="#0c4a6e" stroke-width="1.3" stroke-linejoin="round"/>
                <path d="M55 13 C64 1, 76 -3, 82 3 C73 4, 66 8, 60 13 Z" fill="#67e8f9" stroke="#0c4a6e" stroke-width="1.3" stroke-linejoin="round"/>
                <circle cx="55" cy="31" r="16" fill="none" stroke="#bae6fd" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.9"/>
              ` : variant === 'jade' ? `
                <!-- Imperial Jade Lotus Crest & Ring -->
                <ellipse cx="55" cy="31" rx="22" ry="17" fill="none" stroke="#fef08a" stroke-width="1.6" opacity="0.85"/>
                <path d="M44 13 C44 4, 50 -2, 55 -4 C60 -2, 66 4, 66 13 Z" fill="#6ee7b7" stroke="#065f46" stroke-width="1.4" stroke-linejoin="round"/>
                <circle cx="55" cy="4" r="2.6" fill="#fef08a" stroke="#065f46" stroke-width="1"/>
              ` : ''}
              <!-- Subtle Golden Rim Caps -->
              <line x1="29" y1="15" x2="29" y2="48" stroke="${pal.rimLine}" stroke-width="2" opacity="0.55"/>
              <line x1="81" y1="15" x2="81" y2="48" stroke="${pal.rimLine}" stroke-width="2" opacity="0.55"/>

              <!-- Center Emblem: 3-Tongued Phoenix Flame -->
              <!-- Outer bright gold 3-ray flame -->
              <path d="M55 45 C44 45, 38 39, 40 31 C40.5 27, 42 24, 43.5 21.5 C45 25, 46.5 28, 49 29 C48.5 23.5, 51 18.5, 55 15.5 C59 18.5, 61.5 23.5, 61 29 C63.5 28, 65 25, 66.5 21.5 C68 24, 69.5 27, 70 31 C72 39, 66 45, 55 45 Z" fill="${pal.flameOuter}" stroke="${pal.flameStroke}" stroke-width="1.3" stroke-linejoin="round"/>
              <!-- Inner blazing white-yellow 3-ray flame core -->
              <path d="M55 43 C48 43, 44.5 39, 45.5 34 C46 31.5, 47 29.5, 48 28 C49 30.5, 50.5 32, 52 32.5 C51.8 28.5, 53 25, 55 22.5 C57 25, 58.2 28.5, 58 32.5 C59.5 32, 61 30.5, 62 28 C63 29.5, 64 31.5, 64.5 34 C65.5 39, 62 43, 55 43 Z" fill="${pal.flameMid}"/>
              <path d="M55 41.5 C51 41.5, 49.5 38.5, 50.5 35 C51.5 32, 53 29.5, 55 27.5 C57 29.5, 58.5 32, 59.5 35 C60.5 38.5, 59 41.5, 55 41.5 Z" fill="#ffffff" opacity="0.92"/>
            </g>
          </svg>
        `;
      }

      case 'cosmic': {
        const cometId = nextId('cosmicComet');
        const crescentId = nextId('cosmicCrescent');
        const pal =
          variant === 'obsidian'
            ? {
                h0: '#f59e0b', h1: '#78350f', h2: '#1c1917', h3: '#020617',
                s0: '#facc15', s1: '#292524', s2: '#020617', sStroke: '#f59e0b',
                c0: '#ffffff', c1: '#facc15', c2: '#78350f',
                crStroke: '#451a03',
                tLeft: '#b45309', tRight: '#292524', tStroke: '#1c1917',
                orbit2: '#fed7aa', p1: '#fef3c7', p3: '#fbbf24', coreGlow: '#f59e0b',
                stud2: '#fbbf24', speck3: '#fde68a', headStroke: '#fde047',
              }
            : variant === 'solar'
            ? {
                h0: '#ffffff', h1: '#e0f2fe', h2: '#38bdf8', h3: '#0369a1',
                s0: '#ffffff', s1: '#fde68a', s2: '#0284c7', sStroke: '#b45309',
                c0: '#ffffff', c1: '#fde047', c2: '#38bdf8',
                crStroke: '#b45309',
                tLeft: '#38bdf8', tRight: '#fbbf24', tStroke: '#0369a1',
                orbit2: '#ffffff', p1: '#fde047', p3: '#e0f2fe', coreGlow: '#fbbf24',
                stud2: '#38bdf8', speck3: '#ffffff', headStroke: '#f59e0b',
              }
            : {
                h0: '#8b5cf6', h1: '#4c1d95', h2: '#1e1b4b', h3: '#020617',
                s0: '#a78bfa', s1: '#312e81', s2: '#020617', sStroke: '#a78bfa',
                c0: '#fef08a', c1: '#7c3aed', c2: '#1e1b4b',
                crStroke: '#312e81',
                tLeft: '#6d28d9', tRight: '#4338ca', tStroke: '#1e1b4b',
                orbit2: '#a78bfa', p1: '#93c5fd', p3: '#c4b5fd', coreGlow: '#a78bfa',
                stud2: '#c4b5fd', speck3: '#c4b5fd', headStroke: '#fde047',
              };
        return `
          <svg viewBox="-8 -8 126 126" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <radialGradient id="${headId}" cx="45%" cy="38%" r="66%">
                <stop offset="0%" stop-color="${pal.h0}"/>
                <stop offset="34%" stop-color="${pal.h1}"/>
                <stop offset="70%" stop-color="${pal.h2}"/>
                <stop offset="100%" stop-color="${pal.h3}"/>
              </radialGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="${pal.s0}"/>
                <stop offset="48%" stop-color="${pal.s1}"/>
                <stop offset="100%" stop-color="${pal.s2}"/>
              </linearGradient>
              <linearGradient id="${cometId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="${pal.c0}"/>
                <stop offset="45%" stop-color="${pal.c1}"/>
                <stop offset="100%" stop-color="${pal.c2}"/>
              </linearGradient>
              <linearGradient id="${crescentId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fef9c3"/>
                <stop offset="55%" stop-color="#fde047"/>
                <stop offset="100%" stop-color="#d97706"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Starlight Scepter Shaft -->
              <rect x="49.5" y="46" width="11" height="42" rx="5.5" fill="url(#${handleId})" stroke="${pal.sStroke}" stroke-width="2"/>
              <circle cx="55" cy="60" r="1.8" fill="#fef08a"/>
              <circle cx="55" cy="69" r="1.5" fill="${pal.stud2}"/>
              <circle cx="55" cy="77" r="1.8" fill="#ffffff"/>

              <!-- Celestial Gold Collar + Comet Tail Pommel -->
              <ellipse cx="55" cy="86" rx="9" ry="3.5" fill="#fde047" stroke="${pal.crStroke}" stroke-width="1.5"/>
              <path d="M51 88 C44 95, 42 101, 40 108 C45 105, 49 101, 52 94 Z" fill="${pal.tLeft}" stroke="${pal.tStroke}" stroke-width="1.2" stroke-linejoin="round"/>
              <path d="M59 88 C66 95, 68 101, 70 108 C65 105, 61 101, 58 94 Z" fill="${pal.tRight}" stroke="${pal.tStroke}" stroke-width="1.2" stroke-linejoin="round"/>
              <path d="M55 87 C49 96, 49 105, 55 114 C61 105, 61 96, 55 87 Z" fill="url(#${cometId})" stroke="${pal.crStroke}" stroke-width="1.4" stroke-linejoin="round"/>
              <path d="M55 92 L57 97 L62 99 L57 101 L55 106 L53 101 L48 99 L53 97 Z" fill="#ffffff"/>
              <circle cx="43" cy="104" r="1.6" fill="#fef08a"/>
              <circle cx="67" cy="104" r="1.6" fill="#fef08a"/>

              <!-- Twin Celestial Gold Crescent Blades Flanking Head -->
              <path d="M22 17 C10 17, 4 24, 4 31 C4 38, 10 45, 22 45 C14 42, 11 37, 11 31 C11 25, 14 20, 22 17 Z" fill="url(#${crescentId})" stroke="${pal.crStroke}" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M88 17 C100 17, 106 24, 106 31 C106 38, 100 45, 88 45 C96 42, 99 37, 99 31 C99 25, 96 20, 88 17 Z" fill="url(#${crescentId})" stroke="${pal.crStroke}" stroke-width="1.5" stroke-linejoin="round"/>

              <!-- Cosmic Galaxy Head -->
              <rect x="20" y="13" width="70" height="36" rx="15" fill="url(#${headId})" stroke="${pal.headStroke || '#fde047'}" stroke-width="2.4"/>
              ${variant === 'obsidian' ? `
                <!-- Void Eclipse Crown Horns & Event Horizon Halo -->
                <path d="M27 13 C20 0, 14 -3, 12 2 C17 5, 22 9, 25 14 Z" fill="#0f172a" stroke="#c084fc" stroke-width="1.4" stroke-linejoin="round"/>
                <path d="M83 13 C90 0, 96 -3, 98 2 C93 5, 88 9, 85 14 Z" fill="#0f172a" stroke="#c084fc" stroke-width="1.4" stroke-linejoin="round"/>
                <circle cx="55" cy="31" r="14" fill="#020617" stroke="#e879f9" stroke-width="2.1" opacity="0.92"/>
              ` : variant === 'solar' ? `
                <!-- Solar Flare Corona Spikes -->
                <g fill="#fef08a" stroke="#ea580c" stroke-width="1.1" stroke-linejoin="round">
                  <polygon points="50,13 55,-5 60,13"/>
                  <polygon points="35,13 38,0 44,13"/>
                  <polygon points="66,13 72,0 75,13"/>
                </g>
                <circle cx="55" cy="31" r="15" fill="none" stroke="#fde047" stroke-width="1.8" stroke-dasharray="3 3" opacity="0.95"/>
              ` : ''}
              <ellipse cx="55" cy="31" rx="44" ry="9" fill="none" stroke="#fde047" stroke-width="2.1" opacity="0.92" transform="rotate(-14 55 31)"/>
              <ellipse cx="55" cy="31" rx="41" ry="8" fill="none" stroke="${pal.orbit2}" stroke-width="1.7" opacity="0.84" transform="rotate(14 55 31)"/>

              <!-- Orbiting Mini Planets on the Rings -->
              <circle cx="24" cy="24" r="3.4" fill="${pal.p1}" stroke="#ffffff" stroke-width="1"/>
              <g transform="translate(84, 24)">
                <ellipse cx="0" cy="0" rx="6.5" ry="2" fill="none" stroke="#fef08a" stroke-width="1.1" transform="rotate(-22)"/>
                <circle cx="0" cy="0" r="3.5" fill="#f59e0b" stroke="#fef08a" stroke-width="0.9"/>
              </g>
              <circle cx="77" cy="40" r="2.6" fill="${pal.p3}" stroke="#ffffff" stroke-width="0.8"/>

              <!-- Supernova 8-Point Star Core -->
              <circle cx="55" cy="31" r="10.5" fill="${pal.coreGlow}" opacity="0.32"/>
              <path d="M55 18 L57.5 27.5 L67 31 L57.5 34.5 L55 44 L52.5 34.5 L43 31 L52.5 27.5 Z" fill="#fef08a" stroke="#ffffff" stroke-width="1"/>
              <circle cx="55" cy="31" r="3.2" fill="#ffffff"/>
              <circle cx="34" cy="39" r="1.5" fill="#fef08a"/>
              <circle cx="40" cy="21" r="1.3" fill="#ffffff"/>
              <circle cx="70" cy="20" r="1.4" fill="${pal.speck3}"/>
            </g>
          </svg>
        `;
      }

      case 'diamond': {
        const wingId = nextId('diamondWing');
        const gemTailId = nextId('diamondTail');
        const dStyle = variant === 'ruby' ? 'ruby' : variant === 'obsidian' ? 'obsidian' : 'sapphire';
        const dp =
          dStyle === 'ruby'
            ? {
                h1: '#fff1f2', h2: '#fda4af', h3: '#e11d48', h4: '#881337',
                g1: '#fff1f2', g2: '#fb7185', g3: '#9f1239',
                facet: '#ffe4e6', gemDot: '#fb7185', gemStroke: '#be123c', rim: '#ffffff',
              }
            : dStyle === 'obsidian'
            ? {
                h1: '#cbd5e1', h2: '#475569', h3: '#1e293b', h4: '#020617',
                g1: '#e2e8f0', g2: '#334155', g3: '#020617',
                facet: '#94a3b8', gemDot: '#facc15', gemStroke: '#facc15', rim: '#fde047',
              }
            : {
                h1: '#ffffff', h2: '#bae6fd', h3: '#38bdf8', h4: '#6366f1',
                g1: '#ffffff', g2: '#7dd3fc', g3: '#4f46e5',
                facet: '#e0f2fe', gemDot: '#38bdf8', gemStroke: '#0284c7', rim: '#ffffff',
              };
        return `
          <svg viewBox="-8 -8 126 126" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${dp.h1}"/>
                <stop offset="28%" stop-color="${dp.h2}"/>
                <stop offset="62%" stop-color="${dp.h3}"/>
                <stop offset="100%" stop-color="${dp.h4}"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#fef9c3"/>
                <stop offset="50%" stop-color="#facc15"/>
                <stop offset="100%" stop-color="#b45309"/>
              </linearGradient>
              <linearGradient id="${wingId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fef9c3"/>
                <stop offset="52%" stop-color="#facc15"/>
                <stop offset="100%" stop-color="#d97706"/>
              </linearGradient>
              <linearGradient id="${gemTailId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="${dp.g1}"/>
                <stop offset="45%" stop-color="${dp.g2}"/>
                <stop offset="100%" stop-color="${dp.g3}"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <rect x="49.5" y="48" width="11" height="40" rx="5" fill="url(#${handleId})" stroke="#92400e" stroke-width="2"/>
              <polygon points="55,58 58,62 55,66 52,62" fill="${dp.facet}" stroke="${dp.gemStroke}" stroke-width="0.9"/>
              <polygon points="55,70 58,74 55,78 52,74" fill="${dp.facet}" stroke="${dp.gemStroke}" stroke-width="0.9"/>
              <polygon points="45,83 65,83 62,89 48,89" fill="#fde047" stroke="#92400e" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M50 88 C44 93, 41 99, 41 106 C45 104, 49 100, 51 94 Z" fill="url(#${wingId})" stroke="#92400e" stroke-width="1.2"/>
              <path d="M60 88 C66 93, 69 99, 69 106 C65 104, 61 100, 59 94 Z" fill="url(#${wingId})" stroke="#92400e" stroke-width="1.2"/>
              <polygon points="55,114 48,98 55,88 62,98" fill="url(#${gemTailId})" stroke="${dp.gemStroke}" stroke-width="1.5" stroke-linejoin="round"/>
              <polygon points="55,91 58.5,98 55,107 51.5,98" fill="#ffffff" opacity="0.55"/>
              <g stroke="#92400e" stroke-width="1.5" stroke-linejoin="round">
                <path d="M22 21 C13 15, 6 16, 3 21 C8 24, 12 25, 16 27 C10 28, 7 31, 6 34 C12 35, 16 35, 22 33 Z" fill="url(#${wingId})"/>
                <path d="M88 21 C97 15, 104 16, 107 21 C102 24, 98 25, 94 27 C100 28, 103 31, 104 34 C98 35, 94 35, 88 33 Z" fill="url(#${wingId})"/>
              </g>
              <circle cx="14" cy="24" r="2.2" fill="${dp.gemDot}" stroke="#ffffff" stroke-width="0.9"/>
              <circle cx="96" cy="24" r="2.2" fill="${dp.gemDot}" stroke="#ffffff" stroke-width="0.9"/>
              <path d="M39 51 L43 42 L49.5 47 L55 39 L60.5 47 L67 42 L71 51 Z" fill="#fde047" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round"/>
              <circle cx="55" cy="46.5" r="2.2" fill="${dp.gemDot}"/>
              <polygon points="30,11 80,11 93,28 55,53 17,28" fill="url(#${headId})" stroke="${dp.rim}" stroke-width="2.6" stroke-linejoin="round"/>
              ${dStyle === 'ruby' ? `
                <!-- Royal 3-Gem Crown Atop Ruby Head -->
                <path d="M36 11 L39 -2 L48 6 L55 -6 L62 6 L71 -2 L74 11 Z" fill="#fde047" stroke="#9f1239" stroke-width="1.6" stroke-linejoin="round"/>
                <circle cx="55" cy="3" r="2.6" fill="#fda4af" stroke="#ffffff" stroke-width="0.9"/>
                <circle cx="40" cy="4" r="1.8" fill="#ffffff"/>
                <circle cx="70" cy="4" r="1.8" fill="#ffffff"/>
              ` : dStyle === 'obsidian' ? `
                <!-- Floating Dark Monolith Ring & Twin Crown Shards -->
                <ellipse cx="55" cy="24" rx="45" ry="9" fill="none" stroke="#c084fc" stroke-width="1.6" stroke-dasharray="5 3" opacity="0.9" transform="rotate(-10 55 24)"/>
                <polygon points="38,11 43,-4 49,11" fill="#1e293b" stroke="#e879f9" stroke-width="1.3" stroke-linejoin="round"/>
                <polygon points="61,11 67,-4 72,11" fill="#1e293b" stroke="#e879f9" stroke-width="1.3" stroke-linejoin="round"/>
              ` : ''}
              <polygon points="30,11 80,11 69,28 41,28" fill="#ffffff" opacity="${dStyle === 'obsidian' ? '0.28' : '0.68'}"/>
              <polygon points="41,28 69,28 55,53" fill="${dp.facet}" opacity="${dStyle === 'obsidian' ? '0.26' : '0.52'}"/>
              <line x1="17" y1="28" x2="93" y2="28" stroke="${dp.rim}" stroke-width="1.8" opacity="0.85"/>
              <line x1="41" y1="28" x2="30" y2="11" stroke="${dp.rim}" stroke-width="1.5" opacity="0.8"/>
              <line x1="69" y1="28" x2="80" y2="11" stroke="${dp.rim}" stroke-width="1.5" opacity="0.8"/>
              <path d="M35 19 L37.2 12 L39.4 19 L46.4 21.2 L39.4 23.4 L37.2 30.4 L35 23.4 L28 21.2 Z" fill="#fef9c3"/>
              <circle cx="72" cy="21" r="2.3" fill="#ffffff" opacity="0.9"/>
            </g>
          </svg>
        `;
      }

      case 'magma': {
        const wingId = nextId('magmaWing');
        const coreId = nextId('magmaCore');
        const mStyle = variant === 'abyss' ? 'abyss' : variant === 'amethyst' ? 'amethyst' : 'molten';
        const mp =
          mStyle === 'abyss'
            ? {
                rock1: '#1e293b', rock2: '#0f172a', rock3: '#020617',
                lava1: '#e0f2fe', lava2: '#22d3ee', lava3: '#0284c7',
                wing1: '#a5f3fc', wing2: '#06b6d4', wing3: '#0c4a6e',
                handle1: '#38bdf8', handle2: '#0c4a6e', rim: '#67e8f9',
              }
            : mStyle === 'amethyst'
            ? {
                rock1: '#2e1065', rock2: '#1e0b36', rock3: '#090314',
                lava1: '#fae8ff', lava2: '#e879f9', lava3: '#a21caf',
                wing1: '#f5d0fe', wing2: '#c026d3', wing3: '#581c87',
                handle1: '#d946ef', handle2: '#4c1d95', rim: '#f0abfc',
              }
            : {
                rock1: '#44403c', rock2: '#292524', rock3: '#0c0a09',
                lava1: '#fef9c3', lava2: '#f97316', lava3: '#dc2626',
                wing1: '#fde047', wing2: '#f97316', wing3: '#991b1b',
                handle1: '#f59e0b', handle2: '#7c2d12', rim: '#fde047',
              };
        return `
          <svg viewBox="-10 -10 130 130" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${mp.rock1}"/>
                <stop offset="55%" stop-color="${mp.rock2}"/>
                <stop offset="100%" stop-color="${mp.rock3}"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="${mp.handle1}"/>
                <stop offset="55%" stop-color="${mp.rock2}"/>
                <stop offset="100%" stop-color="${mp.handle2}"/>
              </linearGradient>
              <linearGradient id="${wingId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${mp.wing1}"/>
                <stop offset="48%" stop-color="${mp.wing2}"/>
                <stop offset="100%" stop-color="${mp.wing3}"/>
              </linearGradient>
              <radialGradient id="${coreId}" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stop-color="${mp.lava1}"/>
                <stop offset="52%" stop-color="${mp.lava2}"/>
                <stop offset="100%" stop-color="${mp.lava3}"/>
              </radialGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Dragon-Scale Obsidian Handle -->
              <rect x="49" y="48" width="12" height="40" rx="5" fill="url(#${handleId})" stroke="${mp.rock3}" stroke-width="2"/>
              <path d="M50 58 L60 62 M50 67 L60 71 M50 76 L60 80" stroke="${mp.lava2}" stroke-width="2" stroke-linecap="round"/>
              <!-- Dragon Fang Tail Pommel -->
              <polygon points="44,84 66,84 62,91 48,91" fill="${mp.wing2}" stroke="${mp.rock3}" stroke-width="1.6"/>
              <polygon points="49,90 55,116 61,90" fill="url(#${wingId})" stroke="${mp.rock3}" stroke-width="1.5" stroke-linejoin="round"/>
              <polygon points="46,89 37,103 48,96" fill="${mp.lava2}" stroke="${mp.rock3}" stroke-width="1.2"/>
              <polygon points="64,89 73,103 62,96" fill="${mp.lava2}" stroke="${mp.rock3}" stroke-width="1.2"/>
              <!-- Twin Blazing Dragon-Scale Blade Wings -->
              <g stroke="${mp.rock3}" stroke-width="1.6" stroke-linejoin="round">
                <path d="M22 18 L2 8 L12 24 L0 32 L14 38 L5 48 L22 44 Z" fill="url(#${wingId})"/>
                <path d="M88 18 L108 8 L98 24 L110 32 L96 38 L105 48 L88 44 Z" fill="url(#${wingId})"/>
              </g>
              <!-- Jagged Cracked-Obsidian Dragon Head -->
              <polygon points="24,10 86,10 96,31 86,52 24,52 14,31" fill="url(#${headId})" stroke="${mp.rim}" stroke-width="2.4" stroke-linejoin="round"/>
              ${mStyle === 'abyss' ? `
                <!-- Abyssal Sea-Serpent Horns & Trident Crest -->
                <path d="M26 10 C17 -2, 10 -5, 6 1 C14 2, 19 6, 22 12 Z" fill="url(#${wingId})" stroke="#083344" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M84 10 C93 -2, 100 -5, 104 1 C96 2, 91 6, 88 12 Z" fill="url(#${wingId})" stroke="#083344" stroke-width="1.5" stroke-linejoin="round"/>
                <polygon points="48,10 55,-7 62,10" fill="#67e8f9" stroke="#083344" stroke-width="1.4" stroke-linejoin="round"/>
              ` : mStyle === 'amethyst' ? `
                <!-- Amethyst Dragon Halo & Floating Crystal Spikes -->
                <ellipse cx="55" cy="31" rx="46" ry="11" fill="none" stroke="#f0abfc" stroke-width="1.8" stroke-dasharray="6 3" opacity="0.92" transform="rotate(-9 55 31)"/>
                <polygon points="36,10 42,-5 48,10" fill="#e879f9" stroke="#3b0764" stroke-width="1.4" stroke-linejoin="round"/>
                <polygon points="50,10 55,-9 60,10" fill="#fae8ff" stroke="#3b0764" stroke-width="1.5" stroke-linejoin="round"/>
                <polygon points="62,10 68,-5 74,10" fill="#e879f9" stroke="#3b0764" stroke-width="1.4" stroke-linejoin="round"/>
              ` : ''}
              <!-- Glowing Molten Lava Fissure Cracks -->
              <path d="M22 24 L38 29 L46 22 M88 24 L72 29 L64 22 M26 42 L42 36 M84 42 L68 36" fill="none" stroke="${mp.lava2}" stroke-width="2.4" stroke-linecap="round"/>
              <path d="M25 25 L37 29 M85 25 L73 29" fill="none" stroke="${mp.lava1}" stroke-width="1.2" stroke-linecap="round"/>
              <!-- Blazing Dragon Heart Core -->
              <polygon points="55,16 66,31 55,46 44,31" fill="url(#${coreId})" stroke="${mp.lava1}" stroke-width="1.8" stroke-linejoin="round"/>
              <polygon points="55,22 60,31 55,40 50,31" fill="#ffffff" opacity="0.82"/>
            </g>
          </svg>
        `;
      }

      default:
        return getHammerSVG('wood', sizeClass);
    }
  }

  function getBushBackSVG(variant = 0, seasonId = 'summer') {
    if (window.GameEnvironments && window.GameEnvironments.getBushBackSVG) {
      return window.GameEnvironments.getBushBackSVG(variant, seasonId);
    }
    return '';
  }

  function getBushFrontSVG(variant = 0, seasonId = 'summer') {
    if (window.GameEnvironments && window.GameEnvironments.getBushFrontSVG) {
      return window.GameEnvironments.getBushFrontSVG(variant, seasonId);
    }
    return '';
  }

  function getGoldCoinSVG() {
    return `<svg class="gold-coin-svg" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="13" fill="#b45309"/><circle cx="14" cy="13.5" r="11.5" fill="#facc15"/><path d="M5.2 19.6 A11.2 11.2 0 0 0 23.6 9.2 A11.5 11.5 0 0 1 5.2 19.6 Z" fill="#eab308"/><circle cx="14" cy="13.5" r="8.8" fill="none" stroke="#b45309" stroke-width="1.35" opacity="0.58"/><circle cx="14" cy="13.5" r="7.9" fill="#fde047"/><path d="M14 7.7 L15.7 11.5 L19.8 12.1 L16.7 14.9 L17.5 19 L14 16.9 L10.5 19 L11.3 14.9 L8.2 12.1 L12.3 11.5 Z" fill="#b45309" opacity="0.88"/><path d="M14 8.2 L15.3 11.3 L18.7 11.8 L16.2 14.1 L16.8 17.4 L14 15.7 L11.2 17.4 L11.8 14.1 L9.3 11.8 L12.7 11.3 Z" fill="#fef9c3"/><ellipse cx="9.6" cy="8.1" rx="3.2" ry="1.5" transform="rotate(-32 9.6 8.1)" fill="#ffffff" opacity="0.78"/></svg>`;
  }

  return {
    getCritterSVG,
    getBirdSplatSVG,
    getBearClawSVG,
    getHammerSVG,
    getBushBackSVG,
    getBushFrontSVG,
    getGoldCoinSVG,
  };
})();
