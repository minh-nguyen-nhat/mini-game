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

    return {
      id: p.id || ('player_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7)),
      name: String(p.name || 'Người chơi').trim().slice(0, 18) || 'Người chơi',
      avatarId: AVATARS.some((a) => a.id === p.avatarId) ? p.avatarId : AVATARS[0].id,
      gold: Math.max(0, Number(p.gold) || 0),
      ownedHammers: owned,
      equippedHammer: equipped,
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
    if (hammerId === 'cosmic') {
      const chosenSkin = initialSkinId === 'obsidian' ? 'obsidian' : 'indigo';
      profile.ownedCosmicSkins = [chosenSkin];
      profile.cosmicStyle = chosenSkin;
    }
    return { ok: true, profile: updateProfile(profile), purchased: true };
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

  function buySeason(profileId, seasonId) {
    const season = SEASONS.find((s) => s.id === seasonId);
    if (!season) return { ok: false, error: 'Không tìm thấy cảnh vật mùa này.' };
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
    buyCosmicSkin,
    equipCosmicSkin,
    equipHammer,
    buySeason,
    equipSeason,
  };
})();
