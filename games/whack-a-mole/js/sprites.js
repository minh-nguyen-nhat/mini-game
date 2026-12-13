// High-craft SVG Artwork for Critters, Hammers, Splat, and Lush Grass Bushes
// Every SVG instance gets unique gradient IDs so hidden screens/modals never break url(#id) fills.

window.GameSprites = (function () {
  let uidCounter = 1;
  function nextId(prefix) {
    return `${prefix}_${uidCounter++}`;
  }

  function getCritterSVG(type, whacked = false) {
    switch (type) {
      case 'mole':
        return moleSVG(whacked);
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
      case 'diamond':
        return `
          <svg viewBox="0 0 110 110" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="30%" stop-color="#bae6fd"/>
                <stop offset="65%" stop-color="#38bdf8"/>
                <stop offset="100%" stop-color="#6366f1"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#fef9c3"/>
                <stop offset="50%" stop-color="#facc15"/>
                <stop offset="100%" stop-color="#b45309"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Royal Solid Gold Scepter Handle -->
              <rect x="49" y="47" width="12" height="53" rx="6" fill="url(#${handleId})" stroke="#92400e" stroke-width="2.2"/>
              <polygon points="55,105 47,96 55,89 63,96" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
              <!-- Golden Crown Collar -->
              <path d="M40 50 L44 42 L50 47 L55 40 L60 47 L66 42 L70 50 Z" fill="#fde047" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round"/>
              <!-- Giant Faceted Royal Diamond Head -->
              <polygon points="28,12 82,12 96,29 55,54 14,29" fill="url(#${headId})" stroke="#ffffff" stroke-width="2.6" stroke-linejoin="round"/>
              <!-- Diamond Cut Facets -->
              <polygon points="28,12 82,12 70,29 40,29" fill="#ffffff" opacity="0.65"/>
              <polygon points="40,29 70,29 55,54" fill="#e0f2fe" opacity="0.5"/>
              <line x1="14" y1="29" x2="96" y2="29" stroke="#ffffff" stroke-width="1.8" opacity="0.85"/>
              <line x1="40" y1="29" x2="28" y2="12" stroke="#ffffff" stroke-width="1.5" opacity="0.8"/>
              <line x1="70" y1="29" x2="82" y2="12" stroke="#ffffff" stroke-width="1.5" opacity="0.8"/>
              <!-- Brilliant Star Glint -->
              <path d="M31 19 L33 13 L35 19 L41 21 L35 23 L33 29 L31 23 L25 21 Z" fill="#fef08a"/>
            </g>
          </svg>
        `;

      default:
        return moleSVG(whacked);
    }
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

  function moleSVG(whacked) {
    const furId = nextId('moleFur');
    return `
      <svg viewBox="0 0 120 120" class="critter-svg" aria-hidden="true">
        <defs>
          <radialGradient id="${furId}" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#c08a5b"/>
            <stop offset="70%" stop-color="#8d5b34"/>
            <stop offset="100%" stop-color="#6b4022"/>
          </radialGradient>
        </defs>
        ${whacked ? `<g class="dizzy-stars"><text x="26" y="24" font-size="16">⭐</text><text x="80" y="20" font-size="14">💫</text></g>` : ''}
        <circle cx="28" cy="40" r="11" fill="#8d5b34"/>
        <circle cx="28" cy="40" r="6" fill="#f7b7c1"/>
        <circle cx="92" cy="40" r="11" fill="#8d5b34"/>
        <circle cx="92" cy="40" r="6" fill="#f7b7c1"/>
        <path d="M22 114 C22 50, 32 24, 60 24 C88 24, 98 50, 98 114 Z" fill="url(#${furId})"/>
        <ellipse cx="60" cy="96" rx="24" ry="20" fill="#f5deb3" opacity="0.88"/>
        <path d="M56 26 Q60 12 65 25 Q69 17 70 27" fill="none" stroke="#6b4022" stroke-width="3.5" stroke-linecap="round"/>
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
        ${whacked
          ? `<circle cx="60" cy="76" r="4.5" fill="#7f1d1d"/>`
          : `<path d="M53 74 Q60 80 67 74" fill="none" stroke="#5c361c" stroke-width="2.4" stroke-linecap="round"/>
             <rect x="57.5" y="75" width="5" height="5" rx="1.5" fill="#ffffff"/>`
        }
        <ellipse cx="33" cy="96" rx="10" ry="7" fill="#f7b7c1" stroke="#8d5b34" stroke-width="2"/>
        <ellipse cx="87" cy="96" rx="10" ry="7" fill="#f7b7c1" stroke="#8d5b34" stroke-width="2"/>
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

  function getHammerSVG(hammerId, sizeClass = '') {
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

      case 'sakura':
        return `
          <svg viewBox="0 0 110 110" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fdf2f8"/>
                <stop offset="50%" stop-color="#f9a8d4"/>
                <stop offset="100%" stop-color="#ec4899"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#a16207"/>
                <stop offset="50%" stop-color="#713f12"/>
                <stop offset="100%" stop-color="#451a03"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Cherry-wood lacquer handle with silk tassel -->
              <rect x="49" y="45" width="12" height="54" rx="6" fill="url(#${handleId})" stroke="#451a03" stroke-width="2"/>
              <path d="M55 96 L48 106 M55 96 L55 107 M55 96 L62 106" stroke="#f472b6" stroke-width="2.2" stroke-linecap="round"/>
              <circle cx="55" cy="95" r="5" fill="#fbcfe8" stroke="#db2777" stroke-width="1.8"/>
              <!-- Sakura Blossom Mallet Head -->
              <rect x="17" y="15" width="76" height="36" rx="16" fill="url(#${headId})" stroke="#be185d" stroke-width="2.4"/>
              <!-- Gold sakura rim bands -->
              <rect x="24" y="15" width="5" height="36" fill="#fde68a" opacity="0.85"/>
              <rect x="81" y="15" width="5" height="36" fill="#fde68a" opacity="0.85"/>
              <!-- 5-petal Sakura emblem in center -->
              <g transform="translate(55, 33)">
                <ellipse cx="0" cy="-8" rx="4.6" ry="7.2" fill="#ffffff"/>
                <ellipse cx="0" cy="-8" rx="4.6" ry="7.2" transform="rotate(72)" fill="#ffffff"/>
                <ellipse cx="0" cy="-8" rx="4.6" ry="7.2" transform="rotate(144)" fill="#ffffff"/>
                <ellipse cx="0" cy="-8" rx="4.6" ry="7.2" transform="rotate(216)" fill="#ffffff"/>
                <ellipse cx="0" cy="-8" rx="4.6" ry="7.2" transform="rotate(288)" fill="#ffffff"/>
                <circle cx="0" cy="0" r="3.8" fill="#facc15"/>
              </g>
              <!-- Tiny floating petals -->
              <ellipse cx="14" cy="18" rx="4.5" ry="2.6" transform="rotate(-30 14 18)" fill="#fbcfe8" stroke="#f472b6" stroke-width="1"/>
              <ellipse cx="96" cy="46" rx="4" ry="2.4" transform="rotate(25 96 46)" fill="#fbcfe8" stroke="#f472b6" stroke-width="1"/>
            </g>
          </svg>
        `;

      case 'heart':
        return `
          <svg viewBox="0 0 110 110" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fbcfe8"/>
                <stop offset="45%" stop-color="#f472b6"/>
                <stop offset="100%" stop-color="#db2777"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#fef08a"/>
                <stop offset="50%" stop-color="#facc15"/>
                <stop offset="100%" stop-color="#f59e0b"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <rect x="49" y="45" width="12" height="54" rx="6" fill="url(#${handleId})" stroke="#b45309" stroke-width="2.2"/>
              <circle cx="55" cy="95" r="7" fill="#f472b6" stroke="#be185d" stroke-width="2"/>
              <path d="M22 34 C8 24, 8 44, 24 44 Z" fill="#ffffff" stroke="#f9a8d4" stroke-width="2"/>
              <path d="M88 34 C102 24, 102 44, 86 44 Z" fill="#ffffff" stroke="#f9a8d4" stroke-width="2"/>
              <path d="M55 56 C55 56, 20 40, 20 23 C20 12, 31 6, 41 11 C48 14, 53 20, 55 24 C57 20, 62 14, 69 11 C79 6, 90 12, 90 23 C90 40, 55 56, 55 56 Z" fill="url(#${headId})" stroke="#9d174d" stroke-width="2.6"/>
              <path d="M31 20 C31 15, 38 14, 42 18" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>
              <circle cx="74" cy="21" r="3" fill="#ffffff" opacity="0.7"/>
            </g>
          </svg>
        `;

      case 'frost':
        return `
          <svg viewBox="0 0 110 110" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="35%" stop-color="#a5f3fc"/>
                <stop offset="75%" stop-color="#06b6d4"/>
                <stop offset="100%" stop-color="#0369a1"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#e0f2fe"/>
                <stop offset="50%" stop-color="#38bdf8"/>
                <stop offset="100%" stop-color="#0369a1"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Frosted Ice Crystal Handle -->
              <rect x="48" y="45" width="14" height="54" rx="6" fill="url(#${handleId})" stroke="#0c4a6e" stroke-width="2.2"/>
              <polygon points="55,104 47,94 55,88 63,94" fill="#cffafe" stroke="#0284c7" stroke-width="1.8"/>
              <!-- Faceted Ice Crystal Head -->
              <polygon points="24,14 86,14 96,32 86,50 24,50 14,32" fill="url(#${headId})" stroke="#0284c7" stroke-width="2.6" stroke-linejoin="round"/>
              <!-- Crystal facet highlight -->
              <polygon points="26,16 84,16 74,28 36,28" fill="#ffffff" opacity="0.55"/>
              <!-- 6-point Snowflake core -->
              <g stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" transform="translate(55, 32)">
                <line x1="0" y1="-11" x2="0" y2="11"/>
                <line x1="-9.5" y1="-5.5" x2="9.5" y2="5.5"/>
                <line x1="-9.5" y1="5.5" x2="9.5" y2="-5.5"/>
                <circle cx="0" cy="0" r="3" fill="#ecfeff" stroke="none"/>
              </g>
            </g>
          </svg>
        `;

      case 'bubble':
        return `
          <svg viewBox="0 0 110 110" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <radialGradient id="${headId}" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="35%" stop-color="#bae6fd"/>
                <stop offset="75%" stop-color="#38bdf8"/>
                <stop offset="100%" stop-color="#0284c7"/>
              </radialGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#e0f2fe"/>
                <stop offset="50%" stop-color="#7dd3fc"/>
                <stop offset="100%" stop-color="#0284c7"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <rect x="48" y="45" width="14" height="54" rx="7" fill="url(#${handleId})" stroke="#0369a1" stroke-width="2.2"/>
              <circle cx="55" cy="96" r="7.5" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
              <rect x="18" y="14" width="74" height="38" rx="19" fill="url(#${headId})" stroke="#0284c7" stroke-width="2.5"/>
              <circle cx="34" cy="30" r="6.5" fill="#ffffff" fill-opacity="0.45" stroke="#ffffff" stroke-width="1.5"/>
              <circle cx="55" cy="35" r="8" fill="#e0f2fe" fill-opacity="0.4" stroke="#ffffff" stroke-width="1.5"/>
              <circle cx="75" cy="27" r="5.5" fill="#ffffff" fill-opacity="0.5" stroke="#ffffff" stroke-width="1.5"/>
              <path d="M29 22 Q55 17 81 22" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>
              <circle cx="14" cy="14" r="4" fill="#bae6fd" stroke="#38bdf8" stroke-width="1.2"/>
              <circle cx="96" cy="18" r="3" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.2"/>
            </g>
          </svg>
        `;

      case 'thunder':
        return `
          <svg viewBox="0 0 110 110" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#60a5fa"/>
                <stop offset="45%" stop-color="#1d4ed8"/>
                <stop offset="100%" stop-color="#1e1b4b"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#fde047"/>
                <stop offset="50%" stop-color="#eab308"/>
                <stop offset="100%" stop-color="#a16207"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Lightning Gold Handle -->
              <rect x="48" y="45" width="14" height="54" rx="5" fill="url(#${handleId})" stroke="#713f12" stroke-width="2.2"/>
              <rect x="46" y="74" width="18" height="16" rx="3" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.5"/>
              <!-- Mjolnir Storm Block Head -->
              <polygon points="22,13 88,13 94,21 94,43 88,51 22,51 16,43 16,21" fill="url(#${headId})" stroke="#fde047" stroke-width="2.6" stroke-linejoin="round"/>
              <!-- Glowing Lightning Bolt Emblem -->
              <polygon points="58,18 44,33 54,33 50,47 67,30 57,30" fill="#fef08a" stroke="#f59e0b" stroke-width="1.4" stroke-linejoin="round"/>
              <!-- Electric Sparks around head -->
              <path d="M10 26 L15 22 L12 31" fill="none" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M98 24 L103 29 L96 34" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
          </svg>
        `;

      case 'rainbow':
        return `
          <svg viewBox="0 0 110 110" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#fb7185"/>
                <stop offset="20%" stop-color="#fb923c"/>
                <stop offset="40%" stop-color="#facc15"/>
                <stop offset="60%" stop-color="#4ade80"/>
                <stop offset="80%" stop-color="#38bdf8"/>
                <stop offset="100%" stop-color="#c084fc"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="50%" stop-color="#fde68a"/>
                <stop offset="100%" stop-color="#f472b6"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <rect x="48" y="45" width="14" height="55" rx="7" fill="url(#${handleId})" stroke="#7c3aed" stroke-width="2.2"/>
              <g fill="#ffffff" stroke="#c4b5fd" stroke-width="1.8">
                <circle cx="44" cy="52" r="7"/>
                <circle cx="55" cy="54" r="8"/>
                <circle cx="66" cy="52" r="7"/>
              </g>
              <rect x="16" y="13" width="78" height="36" rx="14" fill="url(#${headId})" stroke="#ffffff" stroke-width="2.8"/>
              <path d="M55 20 L58 28 L66 28 L60 33 L62 41 L55 36 L48 41 L50 33 L44 28 L52 28 Z" fill="#ffffff" opacity="0.95"/>
              <path d="M24 21 L40 21" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
            </g>
          </svg>
        `;

      case 'phoenix':
        return `
          <svg viewBox="0 0 110 110" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fef08a"/>
                <stop offset="38%" stop-color="#f97316"/>
                <stop offset="80%" stop-color="#dc2626"/>
                <stop offset="100%" stop-color="#7f1d1d"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#fde047"/>
                <stop offset="55%" stop-color="#ea580c"/>
                <stop offset="100%" stop-color="#7f1d1d"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Fiery Gold Handle -->
              <rect x="49" y="45" width="12" height="55" rx="6" fill="url(#${handleId})" stroke="#7f1d1d" stroke-width="2.2"/>
              <circle cx="55" cy="96" r="7" fill="#facc15" stroke="#b91c1c" stroke-width="2"/>
              <!-- Blazing Phoenix Flame Wings -->
              <path d="M20 26 C4 14, 4 38, 18 44 C10 34, 14 30, 22 33 Z" fill="#f97316" stroke="#fde047" stroke-width="1.6"/>
              <path d="M90 26 C106 14, 106 38, 92 44 C100 34, 96 30, 88 33 Z" fill="#f97316" stroke="#fde047" stroke-width="1.6"/>
              <!-- Phoenix Flame Head -->
              <rect x="18" y="14" width="74" height="36" rx="14" fill="url(#${headId})" stroke="#fef08a" stroke-width="2.5"/>
              <!-- Rising flame crest in center -->
              <path d="M55 17 C62 24, 65 30, 62 38 C60 43, 50 43, 48 38 C45 30, 48 24, 55 17 Z" fill="#fef08a"/>
              <path d="M55 24 C59 29, 60 33, 58 38 C56 41, 54 41, 52 38 C50 33, 51 29, 55 24 Z" fill="#ffffff" opacity="0.9"/>
            </g>
          </svg>
        `;

      case 'cosmic':
        return `
          <svg viewBox="0 0 110 110" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <radialGradient id="${headId}" cx="45%" cy="40%" r="65%">
                <stop offset="0%" stop-color="#e879f9"/>
                <stop offset="35%" stop-color="#6366f1"/>
                <stop offset="72%" stop-color="#312e81"/>
                <stop offset="100%" stop-color="#0f172a"/>
              </radialGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#c084fc"/>
                <stop offset="50%" stop-color="#4338ca"/>
                <stop offset="100%" stop-color="#1e1b4b"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <rect x="48" y="45" width="14" height="56" rx="7" fill="url(#${handleId})" stroke="#e879f9" stroke-width="2"/>
              <circle cx="55" cy="97" r="7.5" fill="#fde047" stroke="#7c3aed" stroke-width="2"/>
              <rect x="15" y="13" width="80" height="38" rx="16" fill="url(#${headId})" stroke="#c084fc" stroke-width="2.6"/>
              <ellipse cx="55" cy="32" rx="46" ry="9" fill="none" stroke="#fde047" stroke-width="2.4" opacity="0.88" transform="rotate(-12 55 32)"/>
              <circle cx="55" cy="32" r="9" fill="#f0abfc" opacity="0.45"/>
              <path d="M55 22 L57 29 L64 31 L57 33 L55 40 L53 33 L46 31 L53 29 Z" fill="#fef08a"/>
              <circle cx="29" cy="24" r="2.2" fill="#38bdf8"/>
              <circle cx="80" cy="23" r="2.5" fill="#ffffff"/>
              <circle cx="34" cy="40" r="1.8" fill="#fde047"/>
              <circle cx="74" cy="41" r="2" fill="#f472b6"/>
            </g>
          </svg>
        `;

      case 'diamond':
        return `
          <svg viewBox="0 0 110 110" class="hammer-svg ${sizeClass}" aria-hidden="true">
            <defs>
              <linearGradient id="${headId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="30%" stop-color="#bae6fd"/>
                <stop offset="65%" stop-color="#38bdf8"/>
                <stop offset="100%" stop-color="#6366f1"/>
              </linearGradient>
              <linearGradient id="${handleId}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#fef9c3"/>
                <stop offset="50%" stop-color="#facc15"/>
                <stop offset="100%" stop-color="#b45309"/>
              </linearGradient>
            </defs>
            <g transform="rotate(-35 55 55)">
              <!-- Royal Solid Gold Scepter Handle -->
              <rect x="49" y="47" width="12" height="53" rx="6" fill="url(#${handleId})" stroke="#92400e" stroke-width="2.2"/>
              <polygon points="55,105 47,96 55,89 63,96" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
              <!-- Golden Crown Collar -->
              <path d="M40 50 L44 42 L50 47 L55 40 L60 47 L66 42 L70 50 Z" fill="#fde047" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round"/>
              <!-- Giant Faceted Royal Diamond Head -->
              <polygon points="28,12 82,12 96,29 55,54 14,29" fill="url(#${headId})" stroke="#ffffff" stroke-width="2.6" stroke-linejoin="round"/>
              <!-- Diamond Cut Facets -->
              <polygon points="28,12 82,12 70,29 40,29" fill="#ffffff" opacity="0.65"/>
              <polygon points="40,29 70,29 55,54" fill="#e0f2fe" opacity="0.5"/>
              <line x1="14" y1="29" x2="96" y2="29" stroke="#ffffff" stroke-width="1.8" opacity="0.85"/>
              <line x1="40" y1="29" x2="28" y2="12" stroke="#ffffff" stroke-width="1.5" opacity="0.8"/>
              <line x1="70" y1="29" x2="82" y2="12" stroke="#ffffff" stroke-width="1.5" opacity="0.8"/>
              <!-- Brilliant Star Glint -->
              <path d="M31 19 L33 13 L35 19 L41 21 L35 23 L33 29 L31 23 L25 21 Z" fill="#fef08a"/>
            </g>
          </svg>
        `;

      default:
        return getHammerSVG('wood', sizeClass);
    }
  }

  function getBushFrontSVG(variant = 0, seasonId = 'summer') {
    const grassId = nextId('grassFront');
    const seasonThemes = {
      summer: {
        g1: '#4ade80', g2: '#22c55e', g3: '#15803d', hi: '#86efac',
        palettes: [
          { c1: '#fb7185', c2: '#fde047', c3: '#ffffff' },
          { c1: '#facc15', c2: '#ffffff', c3: '#c084fc' },
          { c1: '#f472b6', c2: '#38bdf8', c3: '#fef08a' },
          { c1: '#ffffff', c2: '#fb923c', c3: '#fde047' },
        ],
      },
      spring: {
        g1: '#86efac', g2: '#4ade80', g3: '#16a34a', hi: '#dcfce7',
        palettes: [
          { c1: '#fbcfe8', c2: '#f472b6', c3: '#ffffff' },
          { c1: '#f9a8d4', c2: '#fef08a', c3: '#fbcfe8' },
          { c1: '#ffffff', c2: '#f472b6', c3: '#fda4af' },
        ],
      },
      autumn: {
        g1: '#f59e0b', g2: '#d97706', g3: '#92400e', hi: '#fde68a',
        palettes: [
          { c1: '#ef4444', c2: '#fde047', c3: '#fb923c' },
          { c1: '#fb923c', c2: '#dc2626', c3: '#fef08a' },
          { c1: '#facc15', c2: '#ea580c', c3: '#ffffff' },
        ],
      },
      winter: {
        g1: '#e0f2fe', g2: '#67e8f9', g3: '#0e7490', hi: '#ffffff',
        palettes: [
          { c1: '#ffffff', c2: '#bae6fd', c3: '#e0f2fe' },
          { c1: '#cffafe', c2: '#ffffff', c3: '#7dd3fc' },
          { c1: '#ffffff', c2: '#a5f3fc', c3: '#ffffff' },
        ],
      },
      mucangchai: {
        g1: '#fde047', g2: '#eab308', g3: '#65a30d', hi: '#fef9c3',
        palettes: [
          { c1: '#fef08a', c2: '#ffffff', c3: '#facc15' },
          { c1: '#facc15', c2: '#fb923c', c3: '#fef9c3' },
          { c1: '#ffffff', c2: '#fde047', c3: '#84cc16' },
        ],
      },
      sahara: {
        g1: '#84cc16', g2: '#ca8a04', g3: '#92400e', hi: '#fde68a',
        palettes: [
          { c1: '#fb7185', c2: '#fde047', c3: '#f97316' },
          { c1: '#facc15', c2: '#f43f5e', c3: '#fef08a' },
          { c1: '#fb923c', c2: '#ffffff', c3: '#facc15' },
        ],
      },
      ocean: {
        g1: '#2dd4bf', g2: '#0d9488', g3: '#115e59', hi: '#99f6e4',
        palettes: [
          { c1: '#fb7185', c2: '#fde047', c3: '#f472b6' },
          { c1: '#f97316', c2: '#e879f9', c3: '#bae6fd' },
          { c1: '#f472b6', c2: '#38bdf8', c3: '#fef08a' },
        ],
      },
      moon: {
        g1: '#cbd5e1', g2: '#64748b', g3: '#334155', hi: '#e2e8f0',
        palettes: [
          { c1: '#38bdf8', c2: '#e879f9', c3: '#fef08a' },
          { c1: '#c084fc', c2: '#7dd3fc', c3: '#ffffff' },
          { c1: '#fde047', c2: '#a78bfa', c3: '#38bdf8' },
        ],
      },
    };
    const theme = seasonThemes[seasonId] || seasonThemes.summer;
    const p = theme.palettes[variant % theme.palettes.length];
    return `
      <svg viewBox="0 0 180 78" class="bush-front-svg" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="${grassId}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${theme.g1}"/>
            <stop offset="55%" stop-color="${theme.g2}"/>
            <stop offset="100%" stop-color="${theme.g3}"/>
          </linearGradient>
        </defs>
        <path d="M6 76 C4 48, 12 24, 24 18 C22 36, 26 44, 34 46 C34 28, 45 14, 56 12 C52 32, 58 44, 68 46 C72 24, 84 12, 94 10 C92 30, 98 44, 108 46 C114 26, 124 14, 134 15 C132 34, 138 44, 146 46 C152 28, 162 20, 170 22 C168 42, 176 54, 174 76 Z" fill="url(#${grassId})"/>
        <path d="M20 74 C22 50, 32 34, 42 30 C40 48, 46 54, 56 54 C62 36, 74 26, 86 24 C84 44, 92 54, 104 54 C112 36, 124 28, 136 30 C134 48, 142 56, 156 54 C162 60, 164 68, 162 74 Z" fill="${theme.hi}" opacity="${seasonId === 'winter' ? '0.68' : '0.35'}"/>
        <g transform="translate(28, 49)">
          <circle cx="-4" cy="0" r="3.6" fill="${p.c1}"/>
          <circle cx="4" cy="0" r="3.6" fill="${p.c1}"/>
          <circle cx="0" cy="-4" r="3.6" fill="${p.c1}"/>
          <circle cx="0" cy="4" r="3.6" fill="${p.c1}"/>
          <circle cx="0" cy="0" r="2.6" fill="#fef08a"/>
        </g>
        <g transform="translate(144, 53)">
          <circle cx="-3.5" cy="0" r="3.2" fill="${p.c2}"/>
          <circle cx="3.5" cy="0" r="3.2" fill="${p.c2}"/>
          <circle cx="0" cy="-3.5" r="3.2" fill="${p.c2}"/>
          <circle cx="0" cy="3.5" r="3.2" fill="${p.c2}"/>
          <circle cx="0" cy="0" r="2.2" fill="#f59e0b"/>
        </g>
        <g transform="translate(92, 58)">
          <circle cx="-3" cy="0" r="2.8" fill="${p.c3}"/>
          <circle cx="3" cy="0" r="2.8" fill="${p.c3}"/>
          <circle cx="0" cy="-3" r="2.8" fill="${p.c3}"/>
          <circle cx="0" cy="3" r="2.8" fill="${p.c3}"/>
          <circle cx="0" cy="0" r="2" fill="#fb7185"/>
        </g>
      </svg>
    `;
  }

  return {
    getCritterSVG,
    getBirdSplatSVG,
    getBearClawSVG,
    getHammerSVG,
    getBushFrontSVG,
  };
})();
