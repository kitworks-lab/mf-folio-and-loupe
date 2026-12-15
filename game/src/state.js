import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  INITIAL_HINTS,
  MISTAKE_TIME_PENALTY,
  SCORING,
} from './config.js';
import { evaluateInspection, pickSmartHint, selectBalancedDifferences } from './differences.js';

export function createGameState(plates, initialPlateIndex = 0, seed = 1) {
  const state = {
    plates,
    plateIndex: 0,
    plate: null,
    seed,
    shuffled: false,
    activeDiffs: [],
    activeDiffSet: new Set(),
    foundIds: new Set(),
    foundOrder: [],
    status: 'playing', // 'playing' | 'paused' | 'cleared' | 'timeout'
    timeLimit: 120,
    timeLeft: 120,
    score: 0,
    streak: 0,
    bestStreak: 0,
    mistakes: 0,
    correctClicks: 0,
    hintsRemaining: INITIAL_HINTS,
    hintsUsed: 0,
    activeHintId: null,
    hintPulseTime: 0,
    loupePinned: false,
    loupeRightHold: false,
    audioMuted: false,
    cursor: { x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2, active: false, panel: 'left' },
    clearedPlates: new Set(),
    lastTimeBonus: 0,
    lastStars: 0,
    lastMessage: 'Inspect either plate to mark archival discrepancies.',
    penaltyFlashTimer: 0,
    urgentTickSecond: null,
  };

  loadPlate(state, initialPlateIndex, { seed, shuffled: false });
  return state;
}

export function loadPlate(state, plateIndex, options = {}) {
  const clamped = ((plateIndex % state.plates.length) + state.plates.length) % state.plates.length;
  const plate = state.plates[clamped];
  const shuffled = options.shuffled !== undefined ? Boolean(options.shuffled) : state.shuffled;
  const seed = options.seed !== undefined ? options.seed : state.seed;

  const activeDiffs = selectBalancedDifferences(
    plate.differences,
    plate.activeCount,
    seed,
    shuffled,
  );

  state.plateIndex = clamped;
  state.plate = plate;
  state.seed = seed;
  state.shuffled = shuffled;
  state.activeDiffs = activeDiffs;
  state.activeDiffSet = new Set(activeDiffs.map((d) => d.id));
  state.foundIds = new Set();
  state.foundOrder = [];
  state.status = 'playing';
  state.timeLimit = plate.timeLimit;
  state.timeLeft = plate.timeLimit;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.mistakes = 0;
  state.correctClicks = 0;
  state.hintsRemaining = INITIAL_HINTS;
  state.hintsUsed = 0;
  state.activeHintId = null;
  state.hintPulseTime = 0;
  state.lastTimeBonus = 0;
  state.lastStars = 0;
  state.penaltyFlashTimer = 0;
  state.urgentTickSecond = null;
  state.lastMessage = `Examining Plate ${plate.roman}: ${plate.title} (${activeDiffs.length} differences).`;

  return state;
}

export function isLoupeActive(state) {
  return Boolean(state.loupePinned || state.loupeRightHold);
}

export function toggleLoupe(state, explicitValue) {
  state.loupePinned = explicitValue !== undefined ? Boolean(explicitValue) : !state.loupePinned;
  state.lastMessage = state.loupePinned
    ? '2.2× Brass Magnifier Loupe engaged across both plates.'
    : 'Brass Magnifier Loupe stowed.';
  return state.loupePinned;
}

export function togglePause(state) {
  if (state.status === 'playing') {
    state.status = 'paused';
    state.lastMessage = 'Inspection paused. Press P or click Resume to continue.';
  } else if (state.status === 'paused') {
    state.status = 'playing';
    state.lastMessage = 'Inspection resumed.';
  }
  return state.status;
}

export function computeAccuracy(state) {
  const attempts = state.correctClicks + state.mistakes;
  if (attempts === 0) return 100;
  return Math.round((state.correctClicks / attempts) * 100);
}

export function computeStars(state) {
  if (state.status !== 'cleared') return 0;
  const accuracy = computeAccuracy(state);
  const timeRatio = state.timeLeft / Math.max(1, state.timeLimit);
  if (accuracy >= 88 && state.hintsUsed <= 1 && timeRatio >= 0.25) return 3;
  if (accuracy >= 70 && timeRatio >= 0.1) return 2;
  return 1;
}

export function markDifferenceFound(state, diff) {
  if (state.status !== 'playing') {
    return { ok: false, reason: 'inactive' };
  }
  if (!diff || !state.activeDiffSet.has(diff.id)) {
    return { ok: false, reason: 'unknown' };
  }
  if (state.foundIds.has(diff.id)) {
    return { ok: false, reason: 'already-found', diff };
  }

  state.foundIds.add(diff.id);
  state.foundOrder.push(diff.id);
  state.correctClicks += 1;
  state.streak += 1;
  if (state.streak > state.bestStreak) state.bestStreak = state.streak;

  const multiplier = Math.min(SCORING.maxStreakMultiplier, state.streak);
  const gained = SCORING.baseFindPoints + (multiplier - 1) * SCORING.streakStepBonus;
  state.score += gained;

  if (state.activeHintId === diff.id) {
    state.activeHintId = null;
    state.hintPulseTime = 0;
  }

  const remaining = state.activeDiffs.length - state.foundIds.size;
  let cleared = false;
  if (remaining === 0) {
    cleared = true;
    state.status = 'cleared';
    const timeBonus = Math.ceil(state.timeLeft) * SCORING.timeBonusPerSecond;
    const perfectBonus = state.mistakes === 0 ? SCORING.perfectAccuracyBonus : 0;
    state.lastTimeBonus = timeBonus + perfectBonus;
    state.score += state.lastTimeBonus;
    state.lastStars = computeStars(state);
    state.clearedPlates.add(state.plate.id);
    state.lastMessage = `Plate ${state.plate.roman} cleared! +${state.lastTimeBonus} completion bonus.`;
  } else {
    state.lastMessage = `Found "${diff.label}" (+${gained} · ×${multiplier}). ${remaining} remaining.`;
  }

  return {
    ok: true,
    diff,
    gained,
    multiplier,
    remaining,
    cleared,
  };
}

export function recordMistake(state, x, y) {
  if (state.status !== 'playing') {
    return { ok: false, reason: 'inactive' };
  }
  state.mistakes += 1;
  state.streak = 0;
  state.score = Math.max(0, state.score - SCORING.mistakePenaltyPoints);
  state.timeLeft = Math.max(0, state.timeLeft - MISTAKE_TIME_PENALTY);
  state.penaltyFlashTimer = 0.7;
  state.lastMessage = `No discrepancy there (-${MISTAKE_TIME_PENALTY}s chronometer penalty).`;

  let timedOut = false;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.status = 'timeout';
    state.lastStars = 0;
    state.lastMessage = 'Chronometer expired! Review missed details or retry the plate.';
    timedOut = true;
  }

  return {
    ok: true,
    x,
    y,
    penaltySeconds: MISTAKE_TIME_PENALTY,
    timedOut,
  };
}

export function inspectAt(state, x, y) {
  if (state.status !== 'playing') {
    return { type: 'inactive' };
  }
  const result = evaluateInspection(x, y, state.activeDiffs, state.foundIds);
  if (result.type === 'hit') {
    const found = markDifferenceFound(state, result.diff);
    return { type: 'hit', ...found };
  }
  if (result.type === 'already-found') {
    state.lastMessage = `"${result.diff.label}" is already cataloged.`;
    return { type: 'already-found', diff: result.diff };
  }
  const miss = recordMistake(state, x, y);
  return { type: 'miss', ...miss };
}

export function activateHint(state) {
  if (state.status !== 'playing') {
    return { ok: false, reason: 'inactive' };
  }
  const selection = pickSmartHint(
    state.activeDiffs,
    state.foundIds,
    state.activeHintId,
    state.cursor,
  );
  if (!selection.diff) {
    return { ok: false, reason: 'none-remaining' };
  }
  if (selection.consumedCharge && state.hintsRemaining <= 0) {
    state.lastMessage = 'No hint charges remaining for this plate.';
    return { ok: false, reason: 'no-charges' };
  }

  if (selection.consumedCharge) {
    state.hintsRemaining -= 1;
    state.hintsUsed += 1;
    state.activeHintId = selection.diff.id;
    state.hintPulseTime = 0;
    state.lastMessage = `Hint illuminated: examine around "${selection.diff.label}" (${state.hintsRemaining} left).`;
  } else {
    state.hintPulseTime = 0;
    state.lastMessage = `Re-pulsing active hint near "${selection.diff.label}" (no extra charge used).`;
  }

  return {
    ok: true,
    diff: selection.diff,
    consumedCharge: selection.consumedCharge,
    hintsRemaining: state.hintsRemaining,
  };
}

export function tickTimer(state, dtSeconds) {
  if (state.penaltyFlashTimer > 0) {
    state.penaltyFlashTimer = Math.max(0, state.penaltyFlashTimer - dtSeconds);
  }
  if (state.status !== 'playing') {
    return { timedOut: false, urgentTick: false };
  }

  state.timeLeft = Math.max(0, state.timeLeft - dtSeconds);
  if (state.activeHintId) {
    state.hintPulseTime += dtSeconds;
  }

  let urgentTick = false;
  if (state.timeLeft > 0 && state.timeLeft <= 22) {
    const wholeSec = Math.ceil(state.timeLeft);
    if (state.urgentTickSecond !== wholeSec) {
      state.urgentTickSecond = wholeSec;
      urgentTick = true;
    }
  }

  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.status = 'timeout';
    state.lastStars = 0;
    state.lastMessage = 'Chronometer expired! Review missed details or retry the plate.';
    return { timedOut: true, urgentTick: false };
  }

  return { timedOut: false, urgentTick };
}
