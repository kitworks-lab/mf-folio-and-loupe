import { resetEffects, spawnFindEffect } from './effects.js';
import { getPlateIndexById } from './scenes/registry.js';
import { loadPlate, markDifferenceFound, recordMistake } from './state.js';

export const SHOT_MODES = Object.freeze(['cover', 'loupe', 'urgency', 'cleared']);

export function parseShotParams(search = '') {
  const params = new URLSearchParams(search);
  const rawShot = (params.get('shot') || '').trim().toLowerCase();
  const shot = SHOT_MODES.includes(rawShot) ? rawShot : null;
  const parsedSeed = Number.parseInt(params.get('seed') || '1', 10);
  const seed = Number.isFinite(parsedSeed) && parsedSeed > 0 ? parsedSeed : 1;
  const plateParam = (params.get('plate') || '').trim().toLowerCase();
  return { shot, seed, plateParam };
}

function pickDiffsByIds(activeDiffs, preferredIds, count) {
  const chosen = [];
  const used = new Set();
  for (const id of preferredIds) {
    if (chosen.length >= count) break;
    const match = activeDiffs.find((d) => d.id === id);
    if (match && !used.has(match.id)) {
      chosen.push(match);
      used.add(match.id);
    }
  }
  for (const diff of activeDiffs) {
    if (chosen.length >= count) break;
    if (!used.has(diff.id)) {
      chosen.push(diff);
      used.add(diff.id);
    }
  }
  return chosen;
}

/**
 * Configures a deterministic, publication-grade game + effects state for ?shot=...
 * Returns { nowSec } so the renderer draws at an ideal deterministic pulse phase.
 */
export function applyShotState(state, effects, shot, seed = 1) {
  resetEffects(effects);
  state.loupePinned = false;
  state.loupeRightHold = false;
  state.clearedPlates.clear();

  if (shot === 'cover') {
    loadPlate(state, getPlateIndexById('horologist'), { seed, shuffled: false });
    const toFind = pickDiffsByIds(
      state.activeDiffs,
      ['moon_phase', 'atelier_cat', 'wall_clock'],
      3,
    );
    toFind.forEach((diff, idx) => {
      const res = markDifferenceFound(state, diff);
      const isLatest = idx === toFind.length - 1;
      spawnFindEffect(effects, diff, res.gained, res.multiplier, {
        age: isLatest ? 0.24 : 1.2,
        skipSparks: !isLatest,
        skipCallout: !isLatest,
        persist: isLatest,
      });
    });

    state.timeLeft = 88; // 01:28 remaining
    const unfoundFocus =
      state.activeDiffs.find((d) => d.id === 'pocket_watch' && !state.foundIds.has(d.id)) ||
      state.activeDiffs.find((d) => !state.foundIds.has(d.id));
    if (unfoundFocus) {
      state.cursor = {
        x: Math.min(580, unfoundFocus.x + 14),
        y: Math.min(500, unfoundFocus.y + 10),
        active: true,
        panel: 'right',
      };
    }
    state.lastMessage = `Found "${toFind[toFind.length - 1].label}" · 5 discrepancies remaining.`;
    return { nowSec: 1.4 };
  }

  if (shot === 'loupe') {
    loadPlate(state, getPlateIndexById('concourse'), { seed, shuffled: false });
    const loupeTarget =
      state.activeDiffs.find((d) => d.id === 'locomotive_headlamp') ||
      state.activeDiffs.find((d) => d.id === 'departure_board') ||
      state.activeDiffs[1];
    const hintTarget =
      state.activeDiffs.find((d) => d.id === 'bistro_table' && d.id !== loupeTarget.id) ||
      state.activeDiffs.find((d) => d.id === 'station_clock' && d.id !== loupeTarget.id) ||
      state.activeDiffs.find((d) => d.id !== loupeTarget.id);

    const reserved = new Set([loupeTarget.id, hintTarget.id]);
    const candidatesToFind = state.activeDiffs.filter((d) => !reserved.has(d.id));
    const toFind = pickDiffsByIds(
      candidatesToFind,
      ['skylight_sun', 'umbrella_stand', 'stationmaster', 'luggage_trolley'],
      4,
    );

    for (const diff of toFind) {
      const res = markDifferenceFound(state, diff);
      spawnFindEffect(effects, diff, res.gained, res.multiplier, {
        age: 1.2,
        skipSparks: true,
        skipCallout: true,
      });
    }

    state.timeLeft = 74; // 01:14 remaining
    state.loupePinned = true;
    state.cursor = {
      x: loupeTarget.id === 'locomotive_headlamp' ? 522 : loupeTarget.x,
      y: loupeTarget.id === 'locomotive_headlamp' ? 214 : loupeTarget.y,
      active: true,
      panel: 'right',
    };
    state.activeHintId = hintTarget.id;
    state.hintsRemaining = Math.max(0, state.hintsRemaining - 1);
    state.hintsUsed = 1;
    state.hintPulseTime = 0.35;
    state.lastMessage = `2.2× Brass Loupe active · Hint illuminated near "${hintTarget.label}".`;
    return { nowSec: 0.3 };
  }

  if (shot === 'urgency') {
    loadPlate(state, getPlateIndexById('glasshouse'), { seed, shuffled: false });
    const ordered = pickDiffsByIds(
      state.activeDiffs,
      [
        'dome_bird',
        'dome_sun',
        'garden_sundial',
        'watering_can',
        'hanging_lantern',
        'specimen_jars',
        'koi_pond',
      ],
      7,
    );

    // 3 finds -> 1 mistake -> 4 consecutive finds => 7 found, 3 remaining, x4 STREAK
    for (let i = 0; i < 3; i++) {
      const res = markDifferenceFound(state, ordered[i]);
      spawnFindEffect(effects, ordered[i], res.gained, res.multiplier, {
        age: 1.4,
        skipSparks: true,
        skipCallout: true,
      });
    }
    recordMistake(state, 290, 260);
    state.penaltyFlashTimer = 0;

    for (let i = 3; i < 7; i++) {
      const res = markDifferenceFound(state, ordered[i]);
      const isLatest = i === 6;
      spawnFindEffect(effects, ordered[i], res.gained, res.multiplier, {
        age: isLatest ? 0.25 : 1.1,
        skipSparks: !isLatest,
        skipCallout: !isLatest,
        persist: isLatest,
      });
    }

    state.timeLeft = 14; // 00:14 crimson urgency!
    const nextUnfound = state.activeDiffs.find((d) => !state.foundIds.has(d.id));
    if (nextUnfound) {
      state.cursor = {
        x: Math.max(24, nextUnfound.x - 16),
        y: Math.max(24, nextUnfound.y - 12),
        active: true,
        panel: 'left',
      };
    }
    state.lastMessage = '14s left on chronometer · ×4 STREAK · 3 discrepancies remaining!';
    return { nowSec: 1.25 }; // sin(1.25 * 6.2) ≈ +0.994 peak crimson pulse
  }

  if (shot === 'cleared') {
    state.clearedPlates.add('horologist');
    state.clearedPlates.add('concourse');
    state.clearedPlates.add('glasshouse');

    loadPlate(state, getPlateIndexById('bookshop'), { seed, shuffled: false });
    state.timeLeft = 64; // High remaining time for crisp 3-star completion bonus
    for (const diff of state.activeDiffs) {
      const res = markDifferenceFound(state, diff);
      spawnFindEffect(effects, diff, res.gained, res.multiplier, {
        age: 1.2,
        skipSparks: true,
        skipCallout: true,
      });
    }
    state.cursor = { x: 300, y: 260, active: false, panel: 'left' };
    return { nowSec: 1.6 };
  }

  return { nowSec: 0 };
}
