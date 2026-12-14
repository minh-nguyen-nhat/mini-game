// Player Profile Persistence (up to 5 players saved in localStorage)

window.ProfileStorage = (function () {
  const { STORAGE_KEY, MAX_PLAYERS, HAMMERS, SEASONS, AVATARS } = window.GAME_CONFIG;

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

  function normalizeProfile(p) {
    const owned = Array.isArray(p.ownedHammers) && p.ownedHammers.length > 0
      ? Array.from(new Set(['wood', ...p.ownedHammers]))
      : ['wood'];
    const equipped = owned.includes(p.equippedHammer) ? p.equippedHammer : 'wood';

    const validThunderSkins = ['storm', 'violet'];
    let ownedThunderSkins = [];
    if (owned.includes('thunder')) {
      if (Array.isArray(p.ownedThunderSkins) && p.ownedThunderSkins.length > 0) {
        ownedThunderSkins = Array.from(
          new Set(p.ownedThunderSkins.filter((id) => validThunderSkins.includes(id)))
        );
      }
      if (ownedThunderSkins.length === 0) {
        ownedThunderSkins = [p.thunderStyle === 'violet' ? 'violet' : 'storm'];
      }
    }
    const preferredThunder = p.thunderStyle === 'violet' ? 'violet' : 'storm';
    const thunderStyle =
      ownedThunderSkins.length > 0 && !ownedThunderSkins.includes(preferredThunder)
        ? ownedThunderSkins[0]
        : preferredThunder;

    const validPhoenixSkins = ['crimson', 'azure'];
    let ownedPhoenixSkins = [];
    if (owned.includes('phoenix')) {
      if (Array.isArray(p.ownedPhoenixSkins) && p.ownedPhoenixSkins.length > 0) {
        ownedPhoenixSkins = Array.from(
          new Set(p.ownedPhoenixSkins.filter((id) => validPhoenixSkins.includes(id)))
        );
      }
      if (ownedPhoenixSkins.length === 0) {
        ownedPhoenixSkins = [p.phoenixStyle === 'azure' ? 'azure' : 'crimson'];
      }
    }
    const preferredPhoenix = p.phoenixStyle === 'azure' ? 'azure' : 'crimson';
    const phoenixStyle =
      ownedPhoenixSkins.length > 0 && !ownedPhoenixSkins.includes(preferredPhoenix)
        ? ownedPhoenixSkins[0]
        : preferredPhoenix;

    const validCosmicSkins = ['indigo', 'obsidian'];
    let ownedCosmicSkins = [];
    if (owned.includes('cosmic')) {
      if (Array.isArray(p.ownedCosmicSkins) && p.ownedCosmicSkins.length > 0) {
        ownedCosmicSkins = Array.from(
          new Set(p.ownedCosmicSkins.filter((id) => validCosmicSkins.includes(id)))
        );
      }
      if (ownedCosmicSkins.length === 0) {
        ownedCosmicSkins = [p.cosmicStyle === 'obsidian' ? 'obsidian' : 'indigo'];
      }
    }
    const preferredCosmic = p.cosmicStyle === 'obsidian' ? 'obsidian' : 'indigo';
    const cosmicStyle =
      ownedCosmicSkins.length > 0 && !ownedCosmicSkins.includes(preferredCosmic)
        ? ownedCosmicSkins[0]
        : preferredCosmic;

    const ownedSeasons = Array.isArray(p.ownedSeasons) && p.ownedSeasons.length > 0
      ? Array.from(new Set(['summer', ...p.ownedSeasons]))
      : ['summer'];
    const equippedSeason = ownedSeasons.includes(p.equippedSeason) ? p.equippedSeason : 'summer';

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

    return {
      id: p.id || ('player_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7)),
      name: String(p.name || 'Người chơi').trim().slice(0, 18) || 'Người chơi',
      avatarId: AVATARS.some((a) => a.id === p.avatarId) ? p.avatarId : AVATARS[0].id,
      gold: Math.max(0, Number(p.gold) || 0),
      ownedHammers: owned,
      equippedHammer: equipped,
      ownedHammerSkills,
      ownedThunderSkins,
      thunderStyle,
      ownedPhoenixSkins,
      phoenixStyle,
      ownedCosmicSkins,
      cosmicStyle,
      ownedSeasons,
      equippedSeason,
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
        stormSurvivorRounds: Number(p.stats?.stormSurvivorRounds) || 0,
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
    if (hammerId === 'thunder') {
      const chosenSkin = initialSkinId === 'violet' ? 'violet' : 'storm';
      profile.ownedThunderSkins = [chosenSkin];
      profile.thunderStyle = chosenSkin;
    }
    if (hammerId === 'phoenix') {
      const chosenSkin = initialSkinId === 'azure' ? 'azure' : 'crimson';
      profile.ownedPhoenixSkins = [chosenSkin];
      profile.phoenixStyle = chosenSkin;
    }
    if (hammerId === 'cosmic') {
      const chosenSkin = initialSkinId === 'obsidian' ? 'obsidian' : 'indigo';
      profile.ownedCosmicSkins = [chosenSkin];
      profile.cosmicStyle = chosenSkin;
    }
    return { ok: true, profile: updateProfile(profile), purchased: true };
  }

  function buyHammerSkin(profileId, hammerId, skinId) {
    if (hammerId === 'cosmic') return buyCosmicSkin(profileId, skinId);
    if (hammerId === 'thunder') {
      const thunder = HAMMERS.find((h) => h.id === 'thunder');
      const validSkin = skinId === 'violet' ? 'violet' : 'storm';
      const price = thunder?.extraSkinPrice || 600;
      const profile = getProfile(profileId);
      if (!profile) return { ok: false, error: 'Không tìm thấy người chơi.' };
      if (!profile.ownedHammers.includes('thunder')) {
        return { ok: false, error: 'Bạn cần sở hữu Búa Sấm Sét trước!' };
      }
      if (profile.ownedThunderSkins.includes(validSkin)) {
        profile.thunderStyle = validSkin;
        return { ok: true, profile: updateProfile(profile), alreadyOwned: true };
      }
      if (profile.gold < price) {
        return { ok: false, error: `Bạn cần thêm ${price - profile.gold} vàng để mở khóa skin này!` };
      }
      profile.gold -= price;
      profile.ownedThunderSkins.push(validSkin);
      profile.thunderStyle = validSkin;
      return { ok: true, profile: updateProfile(profile), purchased: true };
    }
    if (hammerId === 'phoenix') {
      const phoenix = HAMMERS.find((h) => h.id === 'phoenix');
      const validSkin = skinId === 'azure' ? 'azure' : 'crimson';
      const price = phoenix?.extraSkinPrice || 800;
      const profile = getProfile(profileId);
      if (!profile) return { ok: false, error: 'Không tìm thấy người chơi.' };
      if (!profile.ownedHammers.includes('phoenix')) {
        return { ok: false, error: 'Bạn cần sở hữu Búa Phượng Hoàng trước!' };
      }
      if (profile.ownedPhoenixSkins.includes(validSkin)) {
        profile.phoenixStyle = validSkin;
        return { ok: true, profile: updateProfile(profile), alreadyOwned: true };
      }
      if (profile.gold < price) {
        return { ok: false, error: `Bạn cần thêm ${price - profile.gold} vàng để mở khóa skin này!` };
      }
      profile.gold -= price;
      profile.ownedPhoenixSkins.push(validSkin);
      profile.phoenixStyle = validSkin;
      return { ok: true, profile: updateProfile(profile), purchased: true };
    }
    return { ok: false, error: 'Búa này không có skin mở thêm.' };
  }

  function equipHammerSkin(profileId, hammerId, skinId) {
    if (hammerId === 'cosmic') return equipCosmicSkin(profileId, skinId);
    if (hammerId === 'thunder') {
      const validSkin = skinId === 'violet' ? 'violet' : 'storm';
      const profile = getProfile(profileId);
      if (!profile) return { ok: false };
      if (!profile.ownedThunderSkins.includes(validSkin)) return { ok: false };
      profile.thunderStyle = validSkin;
      return { ok: true, profile: updateProfile(profile) };
    }
    if (hammerId === 'phoenix') {
      const validSkin = skinId === 'azure' ? 'azure' : 'crimson';
      const profile = getProfile(profileId);
      if (!profile) return { ok: false };
      if (!profile.ownedPhoenixSkins.includes(validSkin)) return { ok: false };
      profile.phoenixStyle = validSkin;
      return { ok: true, profile: updateProfile(profile) };
    }
    return { ok: false };
  }

  function buyCosmicSkin(profileId, skinId) {
    const cosmic = HAMMERS.find((h) => h.id === 'cosmic');
    const validSkin = skinId === 'obsidian' ? 'obsidian' : 'indigo';
    const price = cosmic?.extraSkinPrice || 1100;
    const profile = getProfile(profileId);
    if (!profile) return { ok: false, error: 'Không tìm thấy người chơi.' };
    if (!profile.ownedHammers.includes('cosmic')) {
      return { ok: false, error: 'Bạn cần sở hữu Búa Vũ Trụ trước!' };
    }
    if (profile.ownedCosmicSkins.includes(validSkin)) {
      profile.cosmicStyle = validSkin;
      return { ok: true, profile: updateProfile(profile), alreadyOwned: true };
    }
    if (profile.gold < price) {
      return { ok: false, error: `Bạn cần thêm ${price - profile.gold} vàng để mở khóa skin này!` };
    }
    profile.gold -= price;
    profile.ownedCosmicSkins.push(validSkin);
    profile.cosmicStyle = validSkin;
    return { ok: true, profile: updateProfile(profile), purchased: true };
  }

  function equipCosmicSkin(profileId, skinId) {
    const validSkin = skinId === 'obsidian' ? 'obsidian' : 'indigo';
    const profile = getProfile(profileId);
    if (!profile) return { ok: false };
    if (!profile.ownedCosmicSkins.includes(validSkin)) return { ok: false };
    profile.cosmicStyle = validSkin;
    return { ok: true, profile: updateProfile(profile) };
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
    if (!season) return { ok: false, error: 'Không tìm thấy môi trường này.' };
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

  return {
    loadAll,
    createProfile,
    updateProfile,
    deleteProfile,
    getProfile,
    buyHammer,
    buyHammerSkill,
    buyHammerSkin,
    equipHammerSkin,
    buyCosmicSkin,
    equipCosmicSkin,
    equipHammer,
    buySeason,
    equipSeason,
  };
})();
