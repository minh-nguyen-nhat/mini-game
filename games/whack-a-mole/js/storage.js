// Player Profile Persistence (up to 5 players saved in localStorage)

window.ProfileStorage = (function () {
  const { STORAGE_KEY, MAX_PLAYERS, HAMMERS, SEASONS, AVATARS, CHARMS, MAX_EQUIPPED_CHARMS, MAX_CHARM_STACK } = window.GAME_CONFIG;

  function loadAll() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.slice(0, MAX_PLAYERS).map(normalizeProfile);
    } catch (e) {
      console.warn('Could not load profiles:', e);
      return [];
    }
  }

  function saveAll(profiles) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles.slice(0, MAX_PLAYERS)));
      return true;
    } catch (e) {
      console.warn('Could not save profiles:', e);
      return false;
    }
  }

  const SKIN_FIELD_MAP = {
    bubble: { ownedKey: 'ownedBubbleSkins', styleKey: 'bubbleStyle' },
    frost: { ownedKey: 'ownedFrostSkins', styleKey: 'frostStyle' },
    diamond: { ownedKey: 'ownedDiamondSkins', styleKey: 'diamondStyle' },
    rainbow: { ownedKey: 'ownedRainbowSkins', styleKey: 'rainbowStyle' },
    thunder: { ownedKey: 'ownedThunderSkins', styleKey: 'thunderStyle' },
    phoenix: { ownedKey: 'ownedPhoenixSkins', styleKey: 'phoenixStyle' },
    cosmic: { ownedKey: 'ownedCosmicSkins', styleKey: 'cosmicStyle' },
    magma: { ownedKey: 'ownedMagmaSkins', styleKey: 'magmaStyle' },
  };

  function getSkinMeta(hammerId) {
    const hammer = HAMMERS.find((h) => h.id === hammerId);
    if (!hammer || !Array.isArray(hammer.variants) || hammer.variants.length === 0) return null;
    const fields = SKIN_FIELD_MAP[hammerId] || {
      ownedKey: `owned${hammerId.charAt(0).toUpperCase()}${hammerId.slice(1)}Skins`,
      styleKey: `${hammerId}Style`,
    };
    const validIds = hammer.variants.map((v) => v.id);
    return {
      hammer,
      ownedKey: fields.ownedKey,
      styleKey: fields.styleKey,
      validIds,
      defaultId: validIds[0],
      extraPrice: hammer.extraSkinPrice || 800,
    };
  }

  function normalizeHammerSkins(p, ownedHammers, hammerId) {
    const meta = getSkinMeta(hammerId);
    if (!meta) return { ownedSkins: [], activeStyle: null };
    const { ownedKey, styleKey, validIds, defaultId } = meta;
    let ownedSkins = [];
    if (ownedHammers.includes(hammerId)) {
      if (Array.isArray(p[ownedKey]) && p[ownedKey].length > 0) {
        ownedSkins = Array.from(new Set(p[ownedKey].filter((id) => validIds.includes(id))));
      }
      if (ownedSkins.length === 0) {
        const fallback = validIds.includes(p[styleKey]) ? p[styleKey] : defaultId;
        ownedSkins = [fallback];
      }
    }
    const preferred = validIds.includes(p[styleKey]) ? p[styleKey] : defaultId;
    const activeStyle =
      ownedSkins.length > 0 && !ownedSkins.includes(preferred) ? ownedSkins[0] : preferred;
    return { ownedSkins, activeStyle };
  }

  function normalizeProfile(p) {
    const owned = Array.isArray(p.ownedHammers) && p.ownedHammers.length > 0
      ? Array.from(new Set(['wood', ...p.ownedHammers]))
      : ['wood'];
    const equipped = owned.includes(p.equippedHammer) ? p.equippedHammer : 'wood';

    const bubbleNorm = normalizeHammerSkins(p, owned, 'bubble');
    const frostNorm = normalizeHammerSkins(p, owned, 'frost');
    const diamondNorm = normalizeHammerSkins(p, owned, 'diamond');
    const rainbowNorm = normalizeHammerSkins(p, owned, 'rainbow');
    const thunderNorm = normalizeHammerSkins(p, owned, 'thunder');
    const phoenixNorm = normalizeHammerSkins(p, owned, 'phoenix');
    const cosmicNorm = normalizeHammerSkins(p, owned, 'cosmic');
    const magmaNorm = normalizeHammerSkins(p, owned, 'magma');

    const ownedSeasons = Array.isArray(p.ownedSeasons) && p.ownedSeasons.length > 0
      ? Array.from(new Set(['summer', ...p.ownedSeasons]))
      : ['summer'];
    const equippedSeason = ownedSeasons.includes(p.equippedSeason) ? p.equippedSeason : 'summer';

    // Map Critter Packs & Scene Skins (for 5 premium maps: winter, mucangchai, sahara, ocean, moon)
    const premiumSeasonIds = SEASONS.filter((s) => s.critterPack).map((s) => s.id);
    const ownedMapCritterPacks = Array.from(
      new Set(
        (Array.isArray(p.ownedMapCritterPacks) ? p.ownedMapCritterPacks : []).filter(
          (id) => premiumSeasonIds.includes(id) && ownedSeasons.includes(id)
        )
      )
    );
    const rawActivePacks =
      p.activeMapCritterPacks && typeof p.activeMapCritterPacks === 'object' ? p.activeMapCritterPacks : {};
    const activeMapCritterPacks = {};
    ownedMapCritterPacks.forEach((sId) => {
      activeMapCritterPacks[sId] = rawActivePacks[sId] !== false;
    });

    const rawOwnedMapSkins =
      p.ownedMapSkins && typeof p.ownedMapSkins === 'object' ? p.ownedMapSkins : {};
    const rawMapSkinStyles =
      p.mapSkinStyles && typeof p.mapSkinStyles === 'object' ? p.mapSkinStyles : {};
    const ownedMapSkins = {};
    const mapSkinStyles = {};
    SEASONS.forEach((s) => {
      if (!Array.isArray(s.sceneSkins) || s.sceneSkins.length === 0) return;
      const validIds = s.sceneSkins.map((sk) => sk.id);
      if (ownedSeasons.includes(s.id)) {
        const saved = Array.isArray(rawOwnedMapSkins[s.id]) ? rawOwnedMapSkins[s.id] : [];
        ownedMapSkins[s.id] = Array.from(new Set(['day', ...saved].filter((id) => validIds.includes(id))));
      } else {
        ownedMapSkins[s.id] = [];
      }
      const pref = rawMapSkinStyles[s.id];
      mapSkinStyles[s.id] = ownedMapSkins[s.id].includes(pref) ? pref : 'day';
    });

    // Normalize owned hammer skills: every owned hammer with skills automatically unlocks its free default Skill 1
    const rawSkills = p.ownedHammerSkills && typeof p.ownedHammerSkills === 'object' ? p.ownedHammerSkills : {};
    const ownedHammerSkills = {};
    owned.forEach((hId) => {
      const hammerCfg = HAMMERS.find((h) => h.id === hId);
      if (!hammerCfg || !Array.isArray(hammerCfg.skills) || hammerCfg.skills.length === 0) return;
      const validIds = new Set(hammerCfg.skills.map((s) => s.id));
      const freeIds = hammerCfg.skills.filter((s) => !s.price).map((s) => s.id);
      const saved = Array.isArray(rawSkills[hId]) ? rawSkills[hId].filter((id) => validIds.has(id)) : [];
      ownedHammerSkills[hId] = Array.from(new Set([...freeIds, ...saved]));
    });

    const validDifficulties = ['easy', 'normal', 'hard'];
    const selectedDifficulty = validDifficulties.includes(p.selectedDifficulty) ? p.selectedDifficulty : 'normal';

    // Normalize Consumable Charms inventory & equipped loadout (max 2 equipped)
    const charmList = Array.isArray(CHARMS) ? CHARMS : [];
    const maxStack = Number(MAX_CHARM_STACK) || 9;
    const maxEquipped = Number(MAX_EQUIPPED_CHARMS) || 2;
    const rawCharmInv = p.charmInventory && typeof p.charmInventory === 'object' ? p.charmInventory : {};
    const charmInventory = {};
    charmList.forEach((c) => {
      const qty = Math.max(0, Math.min(maxStack, Math.floor(Number(rawCharmInv[c.id]) || 0)));
      charmInventory[c.id] = qty;
    });
    const validCharmIds = new Set(charmList.map((c) => c.id));
    const equippedCharms = Array.from(
      new Set(
        (Array.isArray(p.equippedCharms) ? p.equippedCharms : []).filter(
          (id) => validCharmIds.has(id) && (charmInventory[id] || 0) > 0
        )
      )
    ).slice(0, maxEquipped);

    return {
      id: p.id || ('player_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7)),
      name: String(p.name || 'Người chơi').trim().slice(0, 18) || 'Người chơi',
      avatarId: AVATARS.some((a) => a.id === p.avatarId) ? p.avatarId : AVATARS[0].id,
      gold: Math.max(0, Number(p.gold) || 0),
      selectedDifficulty,
      ownedHammers: owned,
      equippedHammer: equipped,
      ownedHammerSkills,
      ownedBubbleSkins: bubbleNorm.ownedSkins,
      bubbleStyle: bubbleNorm.activeStyle,
      ownedFrostSkins: frostNorm.ownedSkins,
      frostStyle: frostNorm.activeStyle,
      ownedDiamondSkins: diamondNorm.ownedSkins,
      diamondStyle: diamondNorm.activeStyle,
      ownedRainbowSkins: rainbowNorm.ownedSkins,
      rainbowStyle: rainbowNorm.activeStyle,
      ownedThunderSkins: thunderNorm.ownedSkins,
      thunderStyle: thunderNorm.activeStyle,
      ownedPhoenixSkins: phoenixNorm.ownedSkins,
      phoenixStyle: phoenixNorm.activeStyle,
      ownedCosmicSkins: cosmicNorm.ownedSkins,
      cosmicStyle: cosmicNorm.activeStyle,
      ownedMagmaSkins: magmaNorm.ownedSkins,
      magmaStyle: magmaNorm.activeStyle,
      ownedSeasons,
      equippedSeason,
      ownedMapCritterPacks,
      activeMapCritterPacks,
      ownedMapSkins,
      mapSkinStyles,
      charmInventory,
      equippedCharms,
      createdAt: p.createdAt || Date.now(),
      lastPlayedAt: p.lastPlayedAt || Date.now(),
      stats: {
        gamesPlayed: Number(p.stats?.gamesPlayed) || 0,
        bestRoundGold: Number(p.stats?.bestRoundGold) || 0,
        totalGoldEarned: Number(p.stats?.totalGoldEarned) || 0,
        totalMolesHit: Number(p.stats?.totalMolesHit) || 0,
        totalSpecialHit: Number(p.stats?.totalSpecialHit) || 0,
        totalWrongHit: Number(p.stats?.totalWrongHit) || 0,
        bestCombo: Number(p.stats?.bestCombo) || 0,
        perfectRounds: Number(p.stats?.perfectRounds) || 0,
        bestBlitzGold: Number(p.stats?.bestBlitzGold) || 0,
        bestSurvivalSec: Number(p.stats?.bestSurvivalSec) || 0,
        bestGoldenHuntGold: Number(p.stats?.bestGoldenHuntGold) || 0,
        bossesDefeated: Number(p.stats?.bossesDefeated) || 0,
        puzzlesSolved: Number(p.stats?.puzzlesSolved) || 0,
        stormSurvivorRounds: Number(p.stats?.stormSurvivorRounds) || 0,
        charmsUsed: Number(p.stats?.charmsUsed) || 0,
        bestBossRushCleared: Number(p.stats?.bestBossRushCleared) || 0,
        bossRushClears: Number(p.stats?.bossRushClears) || 0,
        bestBossRushTimeSec: Number(p.stats?.bestBossRushTimeSec) || 0,
        modesPlayed: Array.isArray(p.stats?.modesPlayed)
          ? Array.from(new Set(p.stats.modesPlayed))
          : [],
      },
    };
  }

  function createProfile(name, avatarId) {
    const profiles = loadAll();
    if (profiles.length >= MAX_PLAYERS) {
      return { ok: false, error: `Chỉ có thể lưu tối đa ${MAX_PLAYERS} người chơi.` };
    }
    const cleanName = String(name || '').trim().slice(0, 18);
    if (!cleanName) {
      return { ok: false, error: 'Vui lòng nhập tên nhân vật.' };
    }
    const profile = normalizeProfile({
      name: cleanName,
      avatarId,
      gold: 0,
      ownedHammers: ['wood'],
      equippedHammer: 'wood',
    });
    profiles.push(profile);
    saveAll(profiles);
    return { ok: true, profile };
  }

  function updateProfile(updated) {
    const profiles = loadAll();
    const idx = profiles.findIndex((p) => p.id === updated.id);
    if (idx === -1) return null;
    updated.lastPlayedAt = Date.now();
    profiles[idx] = normalizeProfile(updated);
    saveAll(profiles);
    return profiles[idx];
  }

  function deleteProfile(profileId) {
    const profiles = loadAll().filter((p) => p.id !== profileId);
    saveAll(profiles);
    return profiles;
  }

  function getProfile(profileId) {
    return loadAll().find((p) => p.id === profileId) || null;
  }

  function buyHammer(profileId, hammerId, initialSkinId = 'indigo') {
    const hammer = HAMMERS.find((h) => h.id === hammerId);
    if (!hammer) return { ok: false, error: 'Không tìm thấy búa.' };
    const profile = getProfile(profileId);
    if (!profile) return { ok: false, error: 'Không tìm thấy người chơi.' };
    if (profile.ownedHammers.includes(hammerId)) {
      profile.equippedHammer = hammerId;
      return { ok: true, profile: updateProfile(profile), alreadyOwned: true };
    }
    if (profile.gold < hammer.price) {
      return { ok: false, error: `Bạn cần thêm ${hammer.price - profile.gold} vàng nữa!` };
    }
    profile.gold -= hammer.price;
    profile.ownedHammers.push(hammerId);
    profile.equippedHammer = hammerId;
    const skinMeta = getSkinMeta(hammerId);
    if (skinMeta) {
      const chosenSkin = skinMeta.validIds.includes(initialSkinId)
        ? initialSkinId
        : skinMeta.defaultId;
      profile[skinMeta.ownedKey] = [chosenSkin];
      profile[skinMeta.styleKey] = chosenSkin;
    }
    return { ok: true, profile: updateProfile(profile), purchased: true };
  }

  function buyHammerSkin(profileId, hammerId, skinId) {
    const meta = getSkinMeta(hammerId);
    if (!meta) return { ok: false, error: 'Búa này không có skin mở thêm.' };
    const validSkin = meta.validIds.includes(skinId) ? skinId : meta.defaultId;
    const price = meta.extraPrice;
    const profile = getProfile(profileId);
    if (!profile) return { ok: false, error: 'Không tìm thấy người chơi.' };
    if (!profile.ownedHammers.includes(hammerId)) {
      return { ok: false, error: `Bạn cần sở hữu ${meta.hammer.name} trước!` };
    }
    const currentOwned = Array.isArray(profile[meta.ownedKey]) ? profile[meta.ownedKey] : [];
    if (currentOwned.includes(validSkin)) {
      profile[meta.styleKey] = validSkin;
      return { ok: true, profile: updateProfile(profile), alreadyOwned: true };
    }
    if (profile.gold < price) {
      return { ok: false, error: `Bạn cần thêm ${price - profile.gold} vàng để mở khóa skin này!` };
    }
    profile.gold -= price;
    profile[meta.ownedKey] = [...currentOwned, validSkin];
    profile[meta.styleKey] = validSkin;
    return { ok: true, profile: updateProfile(profile), purchased: true };
  }

  function equipHammerSkin(profileId, hammerId, skinId) {
    const meta = getSkinMeta(hammerId);
    if (!meta) return { ok: false };
    const validSkin = meta.validIds.includes(skinId) ? skinId : meta.defaultId;
    const profile = getProfile(profileId);
    if (!profile) return { ok: false };
    const currentOwned = Array.isArray(profile[meta.ownedKey]) ? profile[meta.ownedKey] : [];
    if (!currentOwned.includes(validSkin)) return { ok: false };
    profile[meta.styleKey] = validSkin;
    return { ok: true, profile: updateProfile(profile) };
  }

  function buyCosmicSkin(profileId, skinId) {
    return buyHammerSkin(profileId, 'cosmic', skinId);
  }

  function equipCosmicSkin(profileId, skinId) {
    return equipHammerSkin(profileId, 'cosmic', skinId);
  }

  function equipHammer(profileId, hammerId) {
    const profile = getProfile(profileId);
    if (!profile) return { ok: false };
    if (!profile.ownedHammers.includes(hammerId)) return { ok: false };
    profile.equippedHammer = hammerId;
    return { ok: true, profile: updateProfile(profile) };
  }

  function buyHammerSkill(profileId, hammerId, skillId) {
    const hammer = HAMMERS.find((h) => h.id === hammerId);
    if (!hammer || !Array.isArray(hammer.skills)) {
      return { ok: false, error: 'Búa này không có kỹ năng.' };
    }
    const skill = hammer.skills.find((s) => s.id === skillId);
    if (!skill) return { ok: false, error: 'Không tìm thấy kỹ năng.' };
    const profile = getProfile(profileId);
    if (!profile) return { ok: false, error: 'Không tìm thấy người chơi.' };
    if (!profile.ownedHammers.includes(hammerId)) {
      return { ok: false, error: `Bạn cần sở hữu ${hammer.name} trước!` };
    }
    const currentList = Array.isArray(profile.ownedHammerSkills?.[hammerId])
      ? profile.ownedHammerSkills[hammerId]
      : [];
    if (currentList.includes(skillId)) {
      return { ok: true, profile, alreadyOwned: true };
    }
    const price = Number(skill.price) || 0;
    if (profile.gold < price) {
      return { ok: false, error: `Bạn cần thêm ${price - profile.gold} vàng để mở kỹ năng này!` };
    }
    profile.gold -= price;
    profile.ownedHammerSkills = {
      ...(profile.ownedHammerSkills || {}),
      [hammerId]: [...currentList, skillId],
    };
    return { ok: true, profile: updateProfile(profile), purchased: true };
  }

  function buySeason(profileId, seasonId) {
    const season = SEASONS.find((s) => s.id === seasonId);
    if (!season) return { ok: false, error: 'Không tìm thấy bản đồ này.' };
    const profile = getProfile(profileId);
    if (!profile) return { ok: false, error: 'Không tìm thấy người chơi.' };
    if (profile.ownedSeasons.includes(seasonId)) {
      profile.equippedSeason = seasonId;
      return { ok: true, profile: updateProfile(profile), alreadyOwned: true };
    }
    if (profile.gold < season.price) {
      return { ok: false, error: `Bạn cần thêm ${season.price - profile.gold} vàng nữa!` };
    }
    profile.gold -= season.price;
    profile.ownedSeasons.push(seasonId);
    profile.equippedSeason = seasonId;
    return { ok: true, profile: updateProfile(profile), purchased: true };
  }

  function equipSeason(profileId, seasonId) {
    const profile = getProfile(profileId);
    if (!profile) return { ok: false };
    if (!profile.ownedSeasons.includes(seasonId)) return { ok: false };
    profile.equippedSeason = seasonId;
    return { ok: true, profile: updateProfile(profile) };
  }

  function buyMapCritterPack(profileId, seasonId) {
    const season = SEASONS.find((s) => s.id === seasonId);
    if (!season || !season.critterPack) return { ok: false, error: 'Bản đồ này không có gói thú bản địa.' };
    const profile = getProfile(profileId);
    if (!profile) return { ok: false, error: 'Không tìm thấy người chơi.' };
    if (!profile.ownedSeasons.includes(seasonId)) {
      return { ok: false, error: `Bạn cần mở khóa bản đồ ${season.shortName} trước!` };
    }
    const owned = Array.isArray(profile.ownedMapCritterPacks) ? profile.ownedMapCritterPacks : [];
    if (owned.includes(seasonId)) {
      profile.activeMapCritterPacks = { ...(profile.activeMapCritterPacks || {}), [seasonId]: true };
      return { ok: true, profile: updateProfile(profile), alreadyOwned: true };
    }
    const price = Number(season.critterPack.price) || 0;
    if (profile.gold < price) {
      return { ok: false, error: `Bạn cần thêm ${price - profile.gold} vàng để mở ${season.critterPack.name}!` };
    }
    profile.gold -= price;
    profile.ownedMapCritterPacks = [...owned, seasonId];
    profile.activeMapCritterPacks = { ...(profile.activeMapCritterPacks || {}), [seasonId]: true };
    return { ok: true, profile: updateProfile(profile), purchased: true };
  }

  function toggleMapCritterPack(profileId, seasonId) {
    const profile = getProfile(profileId);
    if (!profile) return { ok: false };
    const owned = Array.isArray(profile.ownedMapCritterPacks) ? profile.ownedMapCritterPacks : [];
    if (!owned.includes(seasonId)) return { ok: false };
    const current = profile.activeMapCritterPacks?.[seasonId] !== false;
    profile.activeMapCritterPacks = { ...(profile.activeMapCritterPacks || {}), [seasonId]: !current };
    return { ok: true, enabled: !current, profile: updateProfile(profile) };
  }

  function buyMapSkin(profileId, seasonId, skinId) {
    const season = SEASONS.find((s) => s.id === seasonId);
    if (!season || !Array.isArray(season.sceneSkins)) return { ok: false, error: 'Bản đồ này không có khung cảnh mở thêm.' };
    const skin = season.sceneSkins.find((sk) => sk.id === skinId);
    if (!skin) return { ok: false, error: 'Không tìm thấy khung cảnh.' };
    const profile = getProfile(profileId);
    if (!profile) return { ok: false, error: 'Không tìm thấy người chơi.' };
    if (!profile.ownedSeasons.includes(seasonId)) {
      return { ok: false, error: `Bạn cần mở khóa bản đồ ${season.shortName} trước!` };
    }
    const ownedSkins = Array.isArray(profile.ownedMapSkins?.[seasonId]) ? profile.ownedMapSkins[seasonId] : ['day'];
    if (ownedSkins.includes(skinId)) {
      profile.mapSkinStyles = { ...(profile.mapSkinStyles || {}), [seasonId]: skinId };
      return { ok: true, profile: updateProfile(profile), alreadyOwned: true };
    }
    const price = skinId === 'day' ? 0 : Number(season.extraScenePrice) || 1500;
    if (profile.gold < price) {
      return { ok: false, error: `Bạn cần thêm ${price - profile.gold} vàng để mở ${skin.label}!` };
    }
    profile.gold -= price;
    profile.ownedMapSkins = { ...(profile.ownedMapSkins || {}), [seasonId]: [...ownedSkins, skinId] };
    profile.mapSkinStyles = { ...(profile.mapSkinStyles || {}), [seasonId]: skinId };
    return { ok: true, profile: updateProfile(profile), purchased: true };
  }

  function equipMapSkin(profileId, seasonId, skinId) {
    const profile = getProfile(profileId);
    if (!profile) return { ok: false };
    const ownedSkins = Array.isArray(profile.ownedMapSkins?.[seasonId]) ? profile.ownedMapSkins[seasonId] : ['day'];
    if (!ownedSkins.includes(skinId)) return { ok: false };
    profile.mapSkinStyles = { ...(profile.mapSkinStyles || {}), [seasonId]: skinId };
    return { ok: true, profile: updateProfile(profile) };
  }

  function setDifficulty(profileId, difficultyId) {
    const profile = getProfile(profileId);
    if (!profile) return { ok: false };
    const valid = ['easy', 'normal', 'hard'];
    if (!valid.includes(difficultyId)) return { ok: false };
    profile.selectedDifficulty = difficultyId;
    return { ok: true, profile: updateProfile(profile) };
  }

  function buyCharm(profileId, charmId, qty = 1) {
    const charmList = Array.isArray(CHARMS) ? CHARMS : [];
    const charm = charmList.find((c) => c.id === charmId);
    if (!charm) return { ok: false, error: 'Không tìm thấy bùa này.' };
    const profile = getProfile(profileId);
    if (!profile) return { ok: false, error: 'Không tìm thấy người chơi.' };

    const maxStack = Number(MAX_CHARM_STACK) || 9;
    const maxEquipped = Number(MAX_EQUIPPED_CHARMS) || 2;
    const buyCount = qty === 3 ? 3 : 1;
    const curQty = Number(profile.charmInventory?.[charmId]) || 0;
    if (curQty >= maxStack) {
      return { ok: false, error: `Kho ${charm.shortName} đã đầy (${maxStack}/${maxStack})!` };
    }
    const actualCount = Math.min(buyCount, maxStack - curQty);
    const totalPrice = actualCount === 3 && charm.bundlePrice ? charm.bundlePrice : charm.price * actualCount;
    if (profile.gold < totalPrice) {
      return { ok: false, error: `Bạn cần thêm ${totalPrice - profile.gold} vàng nữa!` };
    }

    profile.gold -= totalPrice;
    profile.charmInventory = {
      ...(profile.charmInventory || {}),
      [charmId]: curQty + actualCount,
    };
    const equipped = Array.isArray(profile.equippedCharms) ? [...profile.equippedCharms] : [];
    if (!equipped.includes(charmId) && equipped.length < maxEquipped) {
      equipped.push(charmId);
      profile.equippedCharms = equipped;
    }
    return { ok: true, profile: updateProfile(profile), purchased: true, count: actualCount };
  }

  function toggleEquipCharm(profileId, charmId) {
    const charmList = Array.isArray(CHARMS) ? CHARMS : [];
    const charm = charmList.find((c) => c.id === charmId);
    if (!charm) return { ok: false, error: 'Không tìm thấy bùa này.' };
    const profile = getProfile(profileId);
    if (!profile) return { ok: false, error: 'Không tìm thấy người chơi.' };

    const curQty = Number(profile.charmInventory?.[charmId]) || 0;
    if (curQty <= 0) {
      return { ok: false, error: `Bạn chưa có ${charm.shortName} trong túi!` };
    }
    const maxEquipped = Number(MAX_EQUIPPED_CHARMS) || 2;
    const equipped = Array.isArray(profile.equippedCharms) ? [...profile.equippedCharms] : [];
    const idx = equipped.indexOf(charmId);
    let nowEquipped = false;
    if (idx !== -1) {
      equipped.splice(idx, 1);
      nowEquipped = false;
    } else {
      if (equipped.length >= maxEquipped) {
        equipped.shift();
      }
      equipped.push(charmId);
      nowEquipped = true;
    }
    profile.equippedCharms = equipped;
    return { ok: true, equipped: nowEquipped, profile: updateProfile(profile) };
  }

  function consumeCharm(profileId, charmId) {
    const profile = getProfile(profileId);
    if (!profile) return { ok: false };
    const curQty = Number(profile.charmInventory?.[charmId]) || 0;
    if (curQty <= 0) return { ok: false };
    const nextQty = Math.max(0, curQty - 1);
    profile.charmInventory = {
      ...(profile.charmInventory || {}),
      [charmId]: nextQty,
    };
    if (nextQty <= 0 && Array.isArray(profile.equippedCharms)) {
      profile.equippedCharms = profile.equippedCharms.filter((id) => id !== charmId);
    }
    profile.stats.charmsUsed = (Number(profile.stats.charmsUsed) || 0) + 1;
    return { ok: true, remaining: nextQty, profile: updateProfile(profile) };
  }

  return {
    loadAll,
    createProfile,
    updateProfile,
    deleteProfile,
    getProfile,
    setDifficulty,
    buyHammer,
    buyHammerSkill,
    buyHammerSkin,
    equipHammerSkin,
    buyCosmicSkin,
    equipCosmicSkin,
    equipHammer,
    buySeason,
    equipSeason,
    buyMapCritterPack,
    toggleMapCritterPack,
    buyMapSkin,
    equipMapSkin,
    buyCharm,
    toggleEquipCharm,
    consumeCharm,
  };
})();
