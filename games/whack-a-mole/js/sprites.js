// High-craft SVG Artwork for Critters, Hammers, Splat, and Lush Grass Bushes
// Every SVG instance gets unique gradient IDs so hidden screens/modals never break url(#id) fills.

window.GameSprites = (function () {
  let uidCounter = 1;
  function nextId(prefix) {
    return `${prefix}_${uidCounter++}`;
  }

  function getCritterSVG(type, whacked = false, extra = null) {
    // Native Map Critter Packs (Winter, Sahara, Ocean, Moon) for all 6 regular critters
    const pack = extra && extra.themePack;
    if (
      pack &&
      type !== 'king_mole' &&
      !(extra.mathLabel !== undefined && extra.mathLabel !== null) &&
      !extra.hatColor
    ) {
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

  function themedCritterSVG(pack, type, whacked, extra = null) {
    const id = nextId(`th_${pack}_${type}`);
    const frozenArmor = extra && extra.frozenArmor ? extra.frozenArmor : 0;
    const iceCls = frozenArmor > 0 ? ' ice-encased-svg' : '';
    const dizzy = whacked ? `<g class="dizzy-stars"><text x="24" y="18" font-size="15">⭐</text><text x="82" y="16" font-size="13">💫</text></g>` : '';
    const goldCrown = `
      <g transform="translate(0, -3)">
        <path d="M40 30 L44 12 L53 21 L60 8 L67 21 L76 12 L80 30 Z" fill="#fde047" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="60" cy="21" r="3" fill="#ec4899"/><circle cx="48" cy="23" r="2.2" fill="#38bdf8"/><circle cx="72" cy="23" r="2.2" fill="#38bdf8"/>
      </g>
    `;

    // ==================== 1. OCEAN PACK ====================
    if (pack === 'ocean') {
      if (type === 'mole') {
        // Cute Red Crab
        return `<svg viewBox="0 -14 120 134" class="critter-svg${iceCls}" aria-hidden="true">
          <defs><radialGradient id="${id}_b" cx="45%" cy="35%" r="65%"><stop offset="0%" stop-color="#fb7185"/><stop offset="65%" stop-color="#ef4444"/><stop offset="100%" stop-color="#991b1b"/></radialGradient></defs>
          ${dizzy}
          <!-- Raised cute pincers -->
          <path d="M26 70 Q10 56 14 36 C16 26, 28 24, 30 34 L22 38 L30 42 C28 50, 22 54, 32 64 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <path d="M94 70 Q110 56 106 36 C104 26, 92 24, 90 34 L98 38 L90 42 C92 50, 98 54, 88 64 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <!-- Stalk eyes -->
          <line x1="44" y1="42" x2="42" y2="28" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
          <line x1="76" y1="42" x2="78" y2="28" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
          <circle cx="42" cy="25" r="8" fill="#ffffff" stroke="#991b1b" stroke-width="1.8"/>
          <circle cx="78" cy="25" r="8" fill="#ffffff" stroke="#991b1b" stroke-width="1.8"/>
          ${whacked
            ? `<path d="M38 21 L46 29 M46 21 L38 29 M74 21 L82 29 M82 21 L74 29" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>`
            : `<circle cx="43" cy="25" r="4" fill="#0f172a"/><circle cx="41.5" cy="23.5" r="1.4" fill="#fff"/><circle cx="77" cy="25" r="4" fill="#0f172a"/><circle cx="75.5" cy="23.5" r="1.4" fill="#fff"/>`
          }
          <!-- Plump crab shell -->
          <ellipse cx="60" cy="76" rx="40" ry="34" fill="url(#${id}_b)" stroke="#991b1b" stroke-width="2"/>
          <ellipse cx="60" cy="92" rx="26" ry="18" fill="#fecdd3" opacity="0.82"/>
          <ellipse cx="36" cy="72" rx="7" ry="4" fill="#fda4af" opacity="0.8"/>
          <ellipse cx="84" cy="72" rx="7" ry="4" fill="#fda4af" opacity="0.8"/>
          ${whacked ? `<circle cx="60" cy="74" r="4.5" fill="#7f1d1d"/>` : `<path d="M49 72 Q60 82 71 72" fill="none" stroke="#7f1d1d" stroke-width="2.8" stroke-linecap="round"/>`}
          ${iceArmorOverlay(id, frozenArmor)}
        </svg>`;
      }
      if (type === 'special_mole') {
        // Golden Crown Clownfish
        return `<svg viewBox="-8 -6 136 132" class="critter-svg special-glow" aria-hidden="true">
          <defs><radialGradient id="${id}_g" cx="44%" cy="34%" r="65%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="55%" stop-color="#facc15"/><stop offset="100%" stop-color="#ea580c"/></radialGradient></defs>
          <circle cx="60" cy="66" r="54" fill="#fef08a" opacity="0.34"/>
          ${goldCrown}
          <!-- Side fins -->
          <ellipse cx="18" cy="76" rx="14" ry="10" transform="rotate(-22 18 76)" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
          <ellipse cx="102" cy="76" rx="14" ry="10" transform="rotate(22 102 76)" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
          <path d="M22 114 C20 54, 34 30, 60 30 C86 30, 100 54, 98 114 Z" fill="url(#${id}_g)" stroke="#fef08a" stroke-width="2.2"/>
          <!-- Iconic white tropical stripes -->
          <path d="M26 78 Q60 66 94 78 L96 90 Q60 78 24 90 Z" fill="#ffffff" opacity="0.92"/>
          ${eyesBlock(whacked, 54, 16, '#451a03')}
          <ellipse cx="60" cy="68" rx="7" ry="4.5" fill="#fb7185"/>
          <ellipse cx="36" cy="66" rx="6" ry="3.6" fill="#fda4af" opacity="0.8"/>
          <ellipse cx="84" cy="66" rx="6" ry="3.6" fill="#fda4af" opacity="0.8"/>
        </svg>`;
      }
      if (type === 'bear') {
        // Coral-Red Reef Shark (matches Red Crab's coral-crimson color family — watch the shark fins & fangs!)
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          <defs><linearGradient id="${id}_s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f87171"/><stop offset="58%" stop-color="#dc2626"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient></defs>
          ${whacked ? `<text x="86" y="24" font-size="18">💢</text>` : ''}
          <path d="M52 28 Q60 4 74 28 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
          <path d="M22 82 L6 96 L24 98 Z M98 82 L114 96 L96 98 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
          <path d="M20 116 C20 48, 34 24, 60 24 C86 24, 100 48, 100 116 Z" fill="url(#${id}_s)" stroke="#7f1d1d" stroke-width="2"/>
          <path d="M32 116 C32 80, 44 68, 60 68 C76 68, 88 80, 88 116 Z" fill="#fecdd3"/>
          ${eyesBlock(whacked, 52, 18, '#450a0a')}
          <path d="M34 42 L50 47 M86 42 L70 47" stroke="#450a0a" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M39 74 Q60 88 81 74 Q60 70 39 74 Z" fill="#450a0a" stroke="#450a0a" stroke-width="1.8"/>
          <path d="M44 74 L48 80 L52 74 L56 80 L60 74 L64 80 L68 74 L72 80 L76 74" fill="#ffffff"/>
        </svg>`;
      }
      if (type === 'sparrow') {
        // Golden-Amber Ink Squid (matches Golden Clownfish's yellow-gold family — tricky decoy!)
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          <defs><radialGradient id="${id}_q" cx="45%" cy="30%" r="65%"><stop offset="0%" stop-color="#fef08a"/><stop offset="58%" stop-color="#facc15"/><stop offset="100%" stop-color="#ca8a04"/></radialGradient></defs>
          <path d="M34 38 L20 22 L46 24 Z M86 38 L100 22 L74 24 Z" fill="#eab308" stroke="#854d0e" stroke-width="2" stroke-linejoin="round"/>
          <path d="M26 96 C22 48, 36 16, 60 16 C84 16, 98 48, 94 96 Q84 114 74 98 Q66 114 60 98 Q54 114 46 98 Q36 114 26 96 Z" fill="url(#${id}_q)" stroke="#a16207" stroke-width="2"/>
          <circle cx="42" cy="40" r="5" fill="#fef9c3" opacity="0.6"/><circle cx="78" cy="36" r="4" fill="#fef9c3" opacity="0.6"/>
          ${eyesBlock(whacked, 62, 16, '#451a03')}
          <ellipse cx="60" cy="78" rx="8" ry="6" fill="#78350f"/>
          <circle cx="60" cy="78" r="3.5" fill="#fb923c"/>
        </svg>`;
      }
      if (type === 'hedgehog') {
        // Coral-Red Spiky Pufferfish (matches Red Crab's coral-red color family — spot the spines!)
        return `<svg viewBox="0 0 120 122" class="critter-svg friendly-animal" aria-hidden="true">
          <defs><radialGradient id="${id}_p" cx="44%" cy="36%" r="64%"><stop offset="0%" stop-color="#fda4af"/><stop offset="58%" stop-color="#ef4444"/><stop offset="100%" stop-color="#991b1b"/></radialGradient></defs>
          <path d="M16 86 L4 74 L18 64 L8 46 L24 44 L22 24 L40 30 L48 12 L60 24 L72 12 L80 30 L98 24 L96 44 L112 46 L102 64 L116 74 L104 86 Z" fill="#fecaca" stroke="#991b1b" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="60" cy="68" r="38" fill="url(#${id}_p)" stroke="#7f1d1d" stroke-width="2"/>
          <ellipse cx="60" cy="84" rx="28" ry="20" fill="#ffe4e6" opacity="0.9"/>
          ${eyesBlock(whacked, 58, 16, '#450a0a')}
          <circle cx="60" cy="74" r="5.5" fill="#fb923c" stroke="#7c2d12" stroke-width="1.8"/>
          <ellipse cx="36" cy="70" rx="6" ry="4" fill="#f43f5e" opacity="0.65"/>
          <ellipse cx="84" cy="70" rx="6" ry="4" fill="#f43f5e" opacity="0.65"/>
        </svg>`;
      }
      if (type === 'bee') {
        // Golden Electric Jellyfish (matches Golden Clownfish's luminous yellow family!)
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          <defs><radialGradient id="${id}_j" cx="45%" cy="32%" r="65%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="55%" stop-color="#facc15"/><stop offset="100%" stop-color="#d97706"/></radialGradient></defs>
          <g stroke="#f59e0b" stroke-width="3.2" fill="none" stroke-linecap="round">
            <path d="M36 74 L30 90 L38 102 L32 114"/>
            <path d="M52 76 L58 92 L50 104 L56 116"/>
            <path d="M68 76 L62 92 L70 104 L64 116"/>
            <path d="M84 74 L90 90 L82 102 L88 114"/>
          </g>
          <path d="M18 76 C18 32, 34 18, 60 18 C86 18, 102 32, 102 76 Q88 86 74 76 Q60 86 46 76 Q32 86 18 76 Z" fill="url(#${id}_j)" stroke="#fef08a" stroke-width="2.2"/>
          <circle cx="42" cy="36" r="5" fill="#ffffff" opacity="0.55"/><circle cx="76" cy="34" r="4" fill="#ffffff" opacity="0.55"/>
          ${eyesBlock(whacked, 54, 15, '#451a03')}
          <path d="M54 66 Q60 70 66 66" fill="none" stroke="#451a03" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`;
      }
    }

    // ==================== 2. SAHARA PACK ====================
    if (pack === 'sahara') {
      if (type === 'mole') {
        // Sand-Ochre Desert Lizard (shares warm ochre-brown family with Lion & Scorpion — true focus challenge!)
        return `<svg viewBox="0 -14 120 134" class="critter-svg${iceCls}" aria-hidden="true">
          <defs><radialGradient id="${id}_l" cx="44%" cy="32%" r="65%"><stop offset="0%" stop-color="#fbbf24"/><stop offset="58%" stop-color="#d97706"/><stop offset="100%" stop-color="#92400e"/></radialGradient></defs>
          ${dizzy}
          <path d="M46 28 L52 14 L58 24 L62 12 L68 24 L74 16 L76 28 Z" fill="#f59e0b" stroke="#78350f" stroke-width="1.6"/>
          <path d="M24 114 C24 48, 34 24, 60 24 C86 24, 96 48, 96 114 Z" fill="url(#${id}_l)" stroke="#78350f" stroke-width="2"/>
          <ellipse cx="60" cy="96" rx="24" ry="20" fill="#fef3c7" opacity="0.92"/>
          <circle cx="42" cy="48" r="10.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.8"/>
          <circle cx="78" cy="48" r="10.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.8"/>
          ${eyesBlock(whacked, 48, 18, '#451a03')}
          <ellipse cx="36" cy="68" rx="6.5" ry="4" fill="#fb7185" opacity="0.65"/>
          <ellipse cx="84" cy="68" rx="6.5" ry="4" fill="#fb7185" opacity="0.65"/>
          ${whacked ? `<circle cx="60" cy="72" r="4.5" fill="#7f1d1d"/>` : `<path d="M48 68 Q60 78 72 68" fill="none" stroke="#451a03" stroke-width="2.6" stroke-linecap="round"/>`}
          ${iceArmorOverlay(id, frozenArmor)}
        </svg>`;
      }
      if (type === 'special_mole') {
        // Golden Egyptian Scarab Beetle
        return `<svg viewBox="-8 -6 136 132" class="critter-svg special-glow" aria-hidden="true">
          <defs><radialGradient id="${id}_sc" cx="45%" cy="32%" r="65%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="50%" stop-color="#facc15"/><stop offset="100%" stop-color="#b45309"/></radialGradient></defs>
          <circle cx="60" cy="66" r="54" fill="#fef08a" opacity="0.38"/>
          ${goldCrown}
          <!-- Gleaming scarab wings -->
          <ellipse cx="20" cy="72" rx="14" ry="22" transform="rotate(24 20 72)" fill="#fde047" stroke="#b45309" stroke-width="2"/>
          <ellipse cx="100" cy="72" rx="14" ry="22" transform="rotate(-24 100 72)" fill="#fde047" stroke="#b45309" stroke-width="2"/>
          <path d="M26 114 C24 56, 36 32, 60 32 C84 32, 96 56, 94 114 Z" fill="url(#${id}_sc)" stroke="#fef08a" stroke-width="2.2"/>
          <!-- Turquoise Egyptian collar gem -->
          <path d="M36 80 Q60 94 84 80" fill="none" stroke="#06b6d4" stroke-width="5" stroke-linecap="round"/>
          <circle cx="60" cy="88" r="5" fill="#38bdf8" stroke="#ffffff" stroke-width="1.4"/>
          ${eyesBlock(whacked, 56, 15, '#451a03')}
          <path d="M52 70 Q60 76 68 70" fill="none" stroke="#78350f" stroke-width="2.4" stroke-linecap="round"/>
        </svg>`;
      }
      if (type === 'bear') {
        // Desert Lion
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          ${whacked ? `<text x="86" y="24" font-size="18">💢</text>` : ''}
          <!-- Fluffy spiky lion mane -->
          <path d="M16 96 L10 72 L18 56 L14 38 L30 32 L36 16 L52 22 L60 10 L68 22 L84 16 L90 32 L106 38 L102 56 L110 72 L104 96 Z" fill="#9a3412" stroke="#431407" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="34" cy="36" r="10" fill="#d97706" stroke="#78350f" stroke-width="2"/>
          <circle cx="86" cy="36" r="10" fill="#d97706" stroke="#78350f" stroke-width="2"/>
          <path d="M26 114 C26 56, 36 32, 60 32 C84 32, 94 56, 94 114 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
          <ellipse cx="60" cy="72" rx="19" ry="13" fill="#fef3c7"/>
          <polygon points="52,62 68,62 60,70" fill="#451a03"/>
          ${eyesBlock(whacked, 52, 15, '#1c1917')}
          <path d="M36 43 L50 47 M84 43 L70 47" stroke="#451a03" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M51 76 Q60 72 69 76" fill="none" stroke="#451a03" stroke-width="2.5"/>
          <path d="M53 75 L55 80 L57 75 M63 75 L65 80 L67 75" fill="#ffffff"/>
        </svg>`;
      }
      if (type === 'sparrow') {
        // Golden-Buff Desert Vulture (matches Golden Scarab's yellow-gold family!)
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          <ellipse cx="20" cy="80" rx="14" ry="22" transform="rotate(20 20 80)" fill="#ca8a04" stroke="#854d0e" stroke-width="2"/>
          <ellipse cx="100" cy="80" rx="14" ry="22" transform="rotate(-20 100 80)" fill="#ca8a04" stroke="#854d0e" stroke-width="2"/>
          <path d="M26 114 C26 54, 38 30, 60 30 C82 30, 94 54, 94 114 Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>
          <path d="M28 76 Q42 88 60 84 Q78 88 92 76 Q82 66 60 70 Q38 66 28 76 Z" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.5"/>
          <ellipse cx="60" cy="48" rx="22" ry="20" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>
          ${eyesBlock(whacked, 48, 12, '#451a03')}
          <path d="M52 56 L68 56 L60 70 Z" fill="#f97316" stroke="#9a3412" stroke-width="1.8"/>
        </svg>`;
      }
      if (type === 'hedgehog') {
        // Ochre-Brown Desert Scorpion (shares warm sand-brown family with Lizard & Lion!)
        return `<svg viewBox="0 0 120 122" class="critter-svg friendly-animal" aria-hidden="true">
          <path d="M60 44 C60 12, 86 10, 84 26" fill="none" stroke="#92400e" stroke-width="9" stroke-linecap="round"/>
          <polygon points="78,24 92,26 82,36" fill="#fde047" stroke="#78350f" stroke-width="1.5"/>
          <path d="M24 72 Q10 56 16 38 C22 30, 30 34, 28 44 L22 44 L28 50 Z" fill="#b45309" stroke="#451a03" stroke-width="1.8"/>
          <path d="M96 72 Q110 56 104 38 C98 30, 90 34, 92 44 L98 44 L92 50 Z" fill="#b45309" stroke="#451a03" stroke-width="1.8"/>
          <path d="M26 114 C26 56, 36 36, 60 36 C84 36, 94 56, 94 114 Z" fill="#d97706" stroke="#78350f" stroke-width="2"/>
          <path d="M32 76 Q60 84 88 76 M30 92 Q60 100 90 92" fill="none" stroke="#78350f" stroke-width="2.2" opacity="0.65"/>
          ${eyesBlock(whacked, 56, 14, '#451a03')}
        </svg>`;
      }
      if (type === 'bee') {
        // Golden-Yellow Desert Rattlesnake (matches Golden Scarab's bright yellow family!)
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          <g fill="#fef08a" stroke="#a16207" stroke-width="1.5">
            <ellipse cx="96" cy="48" rx="6" ry="5"/><ellipse cx="98" cy="39" rx="5" ry="4"/><ellipse cx="96" cy="31" rx="4" ry="3.5"/>
          </g>
          <path d="M24 114 C16 66, 28 28, 60 28 C92 28, 104 66, 96 114 Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>
          <ellipse cx="60" cy="96" rx="22" ry="20" fill="#fef9c3" opacity="0.9"/>
          <path d="M34 56 L42 62 L34 68 M86 56 L78 62 L86 68" fill="none" stroke="#a16207" stroke-width="2.5"/>
          ${eyesBlock(whacked, 50, 14, '#7c2d12')}
          <path d="M60 66 L60 80 L55 86 M60 80 L65 86" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
        </svg>`;
      }
    }

    // ==================== 3. MOON PACK ====================
    if (pack === 'moon') {
      if (type === 'mole') {
        // Friendly Green Mini-Alien
        return `<svg viewBox="0 -14 120 134" class="critter-svg${iceCls}" aria-hidden="true">
          <defs><radialGradient id="${id}_a" cx="44%" cy="32%" r="65%"><stop offset="0%" stop-color="#bef264"/><stop offset="60%" stop-color="#4ade80"/><stop offset="100%" stop-color="#15803d"/></radialGradient></defs>
          ${dizzy}
          <!-- Twin bouncy antennas -->
          <line x1="42" y1="30" x2="32" y2="10" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/>
          <circle cx="31" cy="8" r="6" fill="#fef08a" stroke="#15803d" stroke-width="1.8"/>
          <line x1="78" y1="30" x2="88" y2="10" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/>
          <circle cx="89" cy="8" r="6" fill="#fef08a" stroke="#15803d" stroke-width="1.8"/>
          <path d="M22 114 C22 48, 32 24, 60 24 C88 24, 98 48, 98 114 Z" fill="url(#${id}_a)" stroke="#14532d" stroke-width="2"/>
          <!-- Space suit collar -->
          <path d="M32 94 Q60 106 88 94 L92 114 L28 114 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
          ${eyesBlock(whacked, 54, 17, '#0f172a')}
          <!-- Cute tiny 3rd forehead eye -->
          <circle cx="60" cy="39" r="4.2" fill="#0f172a"/><circle cx="59" cy="38" r="1.4" fill="#ffffff"/>
          ${whacked ? `<circle cx="60" cy="74" r="4.5" fill="#14532d"/>` : `<path d="M50 72 Q60 80 70 72" fill="none" stroke="#14532d" stroke-width="2.6" stroke-linecap="round"/>`}
          ${iceArmorOverlay(id, frozenArmor)}
        </svg>`;
      }
      if (type === 'special_mole') {
        // Golden Cosmic Alien
        return `<svg viewBox="-8 -6 136 132" class="critter-svg special-glow" aria-hidden="true">
          <defs><radialGradient id="${id}_ga" cx="44%" cy="32%" r="65%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="50%" stop-color="#facc15"/><stop offset="100%" stop-color="#ca8a04"/></radialGradient></defs>
          <circle cx="60" cy="66" r="54" fill="#fef08a" opacity="0.38"/>
          ${goldCrown}
          <path d="M22 114 C22 52, 32 30, 60 30 C88 30, 98 52, 98 114 Z" fill="url(#${id}_ga)" stroke="#fef08a" stroke-width="2.2"/>
          <!-- Mini UFO ring collar -->
          <ellipse cx="60" cy="96" rx="42" ry="12" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2"/>
          <circle cx="38" cy="96" r="3" fill="#fef08a"/><circle cx="60" cy="99" r="3" fill="#f472b6"/><circle cx="82" cy="96" r="3" fill="#fef08a"/>
          ${eyesBlock(whacked, 58, 16, '#451a03')}
          <path d="M52 74 Q60 80 68 74" fill="none" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`;
      }
      if (type === 'bear') {
        // Emerald-Teal Guard Robot (shares Alien's emerald-green color family — check blocky head & red visor!)
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          ${whacked ? `<text x="86" y="24" font-size="18">💥</text>` : ''}
          <line x1="60" y1="26" x2="60" y2="12" stroke="#10b981" stroke-width="4"/>
          <circle cx="60" cy="10" r="5" fill="#ef4444"/>
          <rect x="22" y="26" width="76" height="88" rx="16" fill="#10b981" stroke="#065f46" stroke-width="2.4"/>
          <rect x="30" y="34" width="60" height="36" rx="10" fill="#a7f3d0"/>
          <rect x="34" y="44" width="52" height="16" rx="6" fill="#064e3b"/>
          <rect x="40" y="48" width="14" height="8" rx="3" fill="#ef4444"/>
          <rect x="66" y="48" width="14" height="8" rx="3" fill="#ef4444"/>
          <rect x="40" y="78" width="40" height="14" rx="4" fill="#064e3b"/>
          <line x1="50" y1="78" x2="50" y2="92" stroke="#6ee7b7" stroke-width="2"/>
          <line x1="60" y1="78" x2="60" y2="92" stroke="#6ee7b7" stroke-width="2"/>
          <line x1="70" y1="78" x2="70" y2="92" stroke="#6ee7b7" stroke-width="2"/>
        </svg>`;
      }
      if (type === 'sparrow') {
        // Golden Star Slime (matches Golden Alien's bright gold family!)
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          <defs><radialGradient id="${id}_sl" cx="42%" cy="30%" r="68%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="55%" stop-color="#facc15"/><stop offset="100%" stop-color="#ca8a04"/></radialGradient></defs>
          <path d="M18 114 C14 66, 26 24, 60 22 C94 24, 106 66, 102 114 Z" fill="url(#${id}_sl)" stroke="#fef08a" stroke-width="2"/>
          <circle cx="38" cy="38" r="6" fill="#ffffff" opacity="0.55"/><circle cx="80" cy="46" r="4" fill="#fef9c3" opacity="0.5"/>
          ${eyesBlock(whacked, 58, 16, '#451a03')}
          <ellipse cx="60" cy="78" rx="11" ry="7" fill="#78350f"/>
          <ellipse cx="60" cy="81" rx="6" ry="3.5" fill="#fb7185"/>
        </svg>`;
      }
      if (type === 'hedgehog') {
        // Emerald-Green Spiky Plasma Mine (shares Alien's emerald-green family — spot the spikes!)
        return `<svg viewBox="0 0 120 122" class="critter-svg friendly-animal" aria-hidden="true">
          <path d="M60 10 L66 30 L88 18 L82 38 L108 42 L92 58 L112 72 L92 78 L100 100 L80 90 L60 112 L40 90 L20 100 L28 78 L8 72 L28 58 L12 42 L38 38 L32 18 L54 30 Z" fill="#4ade80" stroke="#065f46" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="60" cy="64" r="32" fill="#059669" stroke="#a7f3d0" stroke-width="2.4"/>
          <circle cx="60" cy="64" r="14" fill="#064e3b"/>
          <text x="60" y="71" text-anchor="middle" font-size="19">⚡</text>
        </svg>`;
      }
      if (type === 'bee') {
        // Gold-Plated Solar Laser Drone (matches Golden Alien's bright solar-gold family!)
        return `<svg viewBox="0 0 120 120" class="critter-svg friendly-animal" aria-hidden="true">
          <rect x="6" y="48" width="26" height="18" rx="4" fill="#eab308" stroke="#854d0e" stroke-width="2"/>
          <rect x="88" y="48" width="26" height="18" rx="4" fill="#eab308" stroke="#854d0e" stroke-width="2"/>
          <circle cx="60" cy="62" r="32" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>
          <circle cx="60" cy="62" r="18" fill="#451a03" stroke="#fef08a" stroke-width="2.5"/>
          <circle cx="60" cy="62" r="9" fill="#ef4444"/>
          <circle cx="57" cy="59" r="3" fill="#fef08a"/>
        </svg>`;
      }
    }

    // ==================== 4. WINTER PACK (6 Authentic Polar Animals!) ====================
    if (pack === 'winter') {
      if (type === 'mole') {
        // Hải Cẩu Băng (Cute White/Frost-Blue Baby Harp Seal — Target +1!)
        return `<svg viewBox="0 -14 120 134" class="critter-svg${iceCls}" aria-hidden="true">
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
        return `<svg viewBox="0 -14 120 134" class="critter-svg${iceCls}" aria-hidden="true">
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
        return `
          <svg viewBox="-8 -8 126 126" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="32%" stop-color="#a5f3fc"/>
                <stop offset="72%" stop-color="#06b6d4"/>
                <stop offset="100%" stop-color="#0369a1"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#ecfeff"/>
                <stop offset="48%" stop-color="#38bdf8"/>
                <stop offset="100%" stop-color="#0c4a6e"/>
              </linearGradient>
              <linearGradient id="${shardId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="50%" stop-color="#67e8f9"/>
                <stop offset="100%" stop-color="#0284c7"/>
              </linearGradient>
              <linearGradient id="${iceTailId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="45%" stop-color="#a5f3fc"/>
                <stop offset="100%" stop-color="#0284c7"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Frosted Glacier Handle with Silver Wraps -->
              <rect x="49.5" y="46" width="11" height="42" rx="5" fill="url(#${handleId})" stroke="#0c4a6e" stroke-width="2"/>
              <path d="M50 58 L60 61 M50 67 L60 70 M50 76 L60 79" stroke="#e0f2fe" stroke-width="1.8" stroke-linecap="round"/>

              <!-- Silver Frost Collar + 3-Icicle Spear Tail Pommel -->
              <polygon points="45,83 65,83 62,89 48,89" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6" stroke-linejoin="round"/>
              <polygon points="51,88 41,105 51,95" fill="url(#${iceTailId})" stroke="#0369a1" stroke-width="1.2" stroke-linejoin="round"/>
              <polygon points="59,88 69,105 59,95" fill="url(#${iceTailId})" stroke="#0369a1" stroke-width="1.2" stroke-linejoin="round"/>
              <polygon points="50,88 60,88 55,114" fill="url(#${iceTailId})" stroke="#0284c7" stroke-width="1.4" stroke-linejoin="round"/>
              <polygon points="55,90 58,96 55,103 52,96" fill="#ffffff" opacity="0.85"/>

              <!-- Twin Jagged 3-Spike Ice Crystal Wings -->
              <g stroke="#0284c7" stroke-width="1.5" stroke-linejoin="round">
                <polygon points="22,20 5,15 15,27 3,31 15,35 7,44 22,40" fill="url(#${shardId})"/>
                <polygon points="88,20 105,15 95,27 107,31 95,35 103,44 88,40" fill="url(#${shardId})"/>
              </g>

              <!-- Faceted Hexagonal Glacier Head -->
              <polygon points="26,12 84,12 94,31 84,50 26,50 16,31" fill="url(#${headId})" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round"/>
              <polygon points="28,15 82,15 73,27 37,27" fill="#ffffff" opacity="0.55"/>
              <polygon points="28,47 82,47 73,36 37,36" fill="#0369a1" opacity="0.24"/>

              <!-- Ornate 6-Point Royal Snowflake Emblem -->
              <g stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" transform="translate(55, 31)">
                <line x1="0" y1="-12" x2="0" y2="12"/>
                <line x1="-10.4" y1="-6" x2="10.4" y2="6"/>
                <line x1="-10.4" y1="6" x2="10.4" y2="-6"/>
                <!-- V-branches on top & bottom arms -->
                <path d="M-3 -8.5 L0 -6 L3 -8.5 M-3 8.5 L0 6 L3 8.5" fill="none" stroke-width="1.5"/>
                <circle cx="0" cy="0" r="3.4" fill="#ffffff" stroke="#06b6d4" stroke-width="1.2"/>
              </g>
            </g>
          </svg>
        `;
      }

      case 'bubble': {
        const finId = nextId('bubbleFin');
        const pearlId = nextId('bubblePearl');
        return `
          <svg viewBox="-8 -8 126 126" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <radialGradient id="${headId}" cx="35%" cy="28%" r="72%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="32%" stop-color="#bae6fd"/>
                <stop offset="70%" stop-color="#38bdf8"/>
                <stop offset="100%" stop-color="#0284c7"/>
              </radialGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#e0f2fe"/>
                <stop offset="50%" stop-color="#38bdf8"/>
                <stop offset="100%" stop-color="#0369a1"/>
              </linearGradient>
              <linearGradient id="${finId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#e0f2fe"/>
                <stop offset="45%" stop-color="#67e8f9"/>
                <stop offset="100%" stop-color="#0284c7"/>
              </linearGradient>
              <radialGradient id="${pearlId}" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="55%" stop-color="#fbcfe8"/>
                <stop offset="100%" stop-color="#7dd3fc"/>
              </radialGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Aqua Crystal Handle with Wave Spirals -->
              <rect x="49.5" y="46" width="11" height="42" rx="5.5" fill="url(#${handleId})" stroke="#0369a1" stroke-width="2"/>
              <path d="M50 58 Q55 61 60 58 M50 68 Q55 71 60 68 M50 77 Q55 80 60 77" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>

              <!-- Golden Shell Collar + Mermaid Fin Tail Pommel -->
              <path d="M46 86 Q55 80 64 86 Q55 91 46 86 Z" fill="#fef08a" stroke="#0284c7" stroke-width="1.5"/>
              <path d="M55 88 C47 93, 41 101, 39 109 C46 108, 52 103, 55 96 C58 103, 64 108, 71 109 C69 101, 63 93, 55 88 Z" fill="url(#${finId})" stroke="#0369a1" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M55 91 L46 104 M55 91 L64 104" stroke="#ffffff" stroke-width="1.2" opacity="0.8" stroke-linecap="round"/>
              <circle cx="55" cy="108" r="2.6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.1"/>

              <!-- Twin Translucent Ocean Wave-Fin Wings -->
              <g stroke="#0284c7" stroke-width="1.5" stroke-linejoin="round">
                <path d="M22 22 C13 15, 6 17, 4 24 C9 25, 13 27, 16 29 C10 30, 7 33, 8 37 C13 38, 17 37, 22 36 Z" fill="url(#${finId})"/>
                <path d="M88 22 C97 15, 104 17, 106 24 C101 25, 97 27, 94 29 C100 30, 103 33, 102 37 C97 38, 93 37, 88 36 Z" fill="url(#${finId})"/>
              </g>

              <!-- Iridescent Crystal Bubble Tank Head -->
              <rect x="20" y="13" width="70" height="36" rx="18" fill="url(#${headId})" stroke="#ffffff" stroke-width="2.6"/>
              <!-- Center Iridescent Pearl Bubble + Orbiting Mini Bubbles -->
              <circle cx="55" cy="31" r="10.5" fill="url(#${pearlId})" stroke="#ffffff" stroke-width="1.8"/>
              <ellipse cx="51.5" cy="27" rx="3.4" ry="1.8" transform="rotate(-30 51.5 27)" fill="#ffffff" opacity="0.9"/>
              <circle cx="34" cy="30" r="5.2" fill="#ffffff" fill-opacity="0.45" stroke="#ffffff" stroke-width="1.4"/>
              <circle cx="76" cy="29" r="5.2" fill="#fbcfe8" fill-opacity="0.48" stroke="#ffffff" stroke-width="1.4"/>
              <circle cx="40" cy="40" r="2.6" fill="#fef08a" opacity="0.8"/>
              <circle cx="71" cy="40" r="2.4" fill="#ffffff" opacity="0.85"/>
              <!-- Glossy Top Glass Highlight -->
              <path d="M32 18.5 Q55 14.5 78 18.5" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity="0.88"/>
              <!-- Floating Soap Bubbles -->
              <circle cx="13" cy="14" r="3.6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.2"/>
              <circle cx="97" cy="15" r="3" fill="#fbcfe8" stroke="#38bdf8" stroke-width="1.1"/>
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
        return `
          <svg viewBox="-8 -8 126 126" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="28%" stop-color="#bae6fd"/>
                <stop offset="62%" stop-color="#38bdf8"/>
                <stop offset="100%" stop-color="#6366f1"/>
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
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="45%" stop-color="#7dd3fc"/>
                <stop offset="100%" stop-color="#4f46e5"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Royal Solid Gold Scepter Handle with Diamond Filigree -->
              <rect x="49.5" y="48" width="11" height="40" rx="5" fill="url(#${handleId})" stroke="#92400e" stroke-width="2"/>
              <polygon points="55,58 58,62 55,66 52,62" fill="#e0f2fe" stroke="#0284c7" stroke-width="0.9"/>
              <polygon points="55,70 58,74 55,78 52,74" fill="#e0f2fe" stroke="#0284c7" stroke-width="0.9"/>

              <!-- Royal Collar + 3-Pronged Diamond Scepter Tail -->
              <polygon points="45,83 65,83 62,89 48,89" fill="#fde047" stroke="#92400e" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M50 88 C44 93, 41 99, 41 106 C45 104, 49 100, 51 94 Z" fill="url(#${wingId})" stroke="#92400e" stroke-width="1.2"/>
              <path d="M60 88 C66 93, 69 99, 69 106 C65 104, 61 100, 59 94 Z" fill="url(#${wingId})" stroke="#92400e" stroke-width="1.2"/>
              <polygon points="55,114 48,98 55,88 62,98" fill="url(#${gemTailId})" stroke="#0284c7" stroke-width="1.5" stroke-linejoin="round"/>
              <polygon points="55,91 58.5,98 55,107 51.5,98" fill="#ffffff" opacity="0.65"/>

              <!-- Twin Royal Gold & Sapphire Wings -->
              <g stroke="#92400e" stroke-width="1.5" stroke-linejoin="round">
                <path d="M22 21 C13 15, 6 16, 3 21 C8 24, 12 25, 16 27 C10 28, 7 31, 6 34 C12 35, 16 35, 22 33 Z" fill="url(#${wingId})"/>
                <path d="M88 21 C97 15, 104 16, 107 21 C102 24, 98 25, 94 27 C100 28, 103 31, 104 34 C98 35, 94 35, 88 33 Z" fill="url(#${wingId})"/>
              </g>
              <circle cx="14" cy="24" r="2.2" fill="#38bdf8" stroke="#ffffff" stroke-width="0.9"/>
              <circle cx="96" cy="24" r="2.2" fill="#38bdf8" stroke="#ffffff" stroke-width="0.9"/>

              <!-- Golden Crown Collar Supporting Diamond -->
              <path d="M39 51 L43 42 L49.5 47 L55 39 L60.5 47 L67 42 L71 51 Z" fill="#fde047" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round"/>
              <circle cx="55" cy="46.5" r="2.2" fill="#ec4899"/>

              <!-- Giant Faceted Royal Diamond Head -->
              <polygon points="30,11 80,11 93,28 55,53 17,28" fill="url(#${headId})" stroke="#ffffff" stroke-width="2.6" stroke-linejoin="round"/>
              <!-- Crisp Multi-Facet Reflections -->
              <polygon points="30,11 80,11 69,28 41,28" fill="#ffffff" opacity="0.68"/>
              <polygon points="41,28 69,28 55,53" fill="#e0f2fe" opacity="0.52"/>
              <line x1="17" y1="28" x2="93" y2="28" stroke="#ffffff" stroke-width="1.8" opacity="0.9"/>
              <line x1="41" y1="28" x2="30" y2="11" stroke="#ffffff" stroke-width="1.5" opacity="0.85"/>
              <line x1="69" y1="28" x2="80" y2="11" stroke="#ffffff" stroke-width="1.5" opacity="0.85"/>
              <line x1="55" y1="11" x2="41" y2="28" stroke="#bae6fd" stroke-width="1.2" opacity="0.7"/>
              <line x1="55" y1="11" x2="69" y2="28" stroke="#bae6fd" stroke-width="1.2" opacity="0.7"/>

              <!-- Brilliant Royal 8-Point Diamond Glint -->
              <path d="M35 19 L37.2 12 L39.4 19 L46.4 21.2 L39.4 23.4 L37.2 30.4 L35 23.4 L28 21.2 Z" fill="#fef9c3"/>
              <circle cx="72" cy="21" r="2.3" fill="#ffffff" opacity="0.9"/>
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
