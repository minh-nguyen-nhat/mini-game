(function () {
const STORAGE_KEY = 'duong_dua_tu_quy_records_v1';
const LEGACY_STORAGE_KEY = 'nam_vuong_tu_quy_records_v1';

function loadRecords() {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      raw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (raw) {
        localStorage.setItem(STORAGE_KEY, raw);
      }
    }
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveRecords(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore private browsing quota errors
  }
}

function getSoloRecord(modeId) {
  const all = loadRecords();
  return all[modeId] || null;
}

/**
 * Updates Solo personal record for a mode.
 * Returns { isNewRecord: boolean, record: object }
 */
function updateSoloRecord(modeId, runner, completedGoal = false) {
  const all = loadRecords();
  const prev = all[modeId] || null;
  let isNewRecord = false;
  let next = prev;

  if (modeId === 'survival') {
    const dist = runner.distance;
    const time = Number((runner.koTime ?? runner.elapsed).toFixed(1));
    if (!prev || dist > (prev.distance || 0)) {
      isNewRecord = true;
      next = { distance: dist, time, coins: runner.coins };
    }
  } else if (modeId === 'time60') {
    const score = runner.getTimeAttackScore();
    if (!prev || score > (prev.score || 0)) {
      isNewRecord = true;
      next = { score, coins: runner.coins, distance: runner.distance };
    }
  } else if (modeId === 'race500') {
    if (completedGoal) {
      const time = Number((runner.finishTime ?? runner.elapsed).toFixed(2));
      if (!prev || !prev.time || time < prev.time) {
        isNewRecord = true;
        next = { time, coins: runner.coins };
      }
    }
  }

  if (isNewRecord && next) {
    all[modeId] = next;
    saveRecords(all);
  }

  return { isNewRecord, record: next };
}

function formatSoloRecordLabel(modeId) {
  const rec = getSoloRecord(modeId);
  if (!rec) return 'Chưa có';
  if (modeId === 'survival') return `${rec.distance}m`;
  if (modeId === 'time60') return `${rec.score} đ`;
  if (modeId === 'race500') return rec.time ? `${rec.time.toFixed(1)}s` : 'Chưa có';
  return '—';
}

window.MarioDuel = window.MarioDuel || {};
window.MarioDuel.storage = {
  getSoloRecord,
  updateSoloRecord,
  formatSoloRecordLabel,
};
})();
