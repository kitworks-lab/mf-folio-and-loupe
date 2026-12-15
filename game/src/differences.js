import { CANVAS_HEIGHT, CANVAS_WIDTH, HIT_PADDING_PX, MIN_DIFF_SEPARATION } from './config.js';
import { createRng, hashSeed, shuffleWithRng } from './random.js';

export function distanceBetween(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

/**
 * Maps DOM client coordinates on either canvas into logical [0..600] x [0..520] coordinates.
 */
export function clientToLogical(clientX, clientY, rect) {
  if (!rect || rect.width <= 0 || rect.height <= 0) {
    return { x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2 };
  }
  const nx = (clientX - rect.left) / rect.width;
  const ny = (clientY - rect.top) / rect.height;
  return {
    x: Math.max(0, Math.min(CANVAS_WIDTH, nx * CANVAS_WIDTH)),
    y: Math.max(0, Math.min(CANVAS_HEIGHT, ny * CANVAS_HEIGHT)),
  };
}

/**
 * Quadrant-balanced deterministic subset selection enforcing minimum center-to-center
 * separation >= MIN_DIFF_SEPARATION (78px) so discovery rings never collide,
 * with graceful fallback only if a candidate pool has fewer spaced options.
 */
export function selectBalancedDifferences(candidates, targetCount, seed = 1, shuffled = false) {
  const count = Math.min(targetCount, candidates.length);
  const fallbackThresholds = [MIN_DIFF_SEPARATION, 64, 0];

  if (!shuffled && seed === 1) {
    const chosen = [];
    const byQuad = groupByQuadrant(candidates);
    const quadOrder = ['TL', 'TR', 'BL', 'BR'];
    let round = 0;
    while (chosen.length < count && round < 16) {
      let progressed = false;
      for (const q of quadOrder) {
        if (chosen.length >= count) break;
        const list = byQuad[q];
        const candidate = list[round];
        if (candidate && fitsSeparation(candidate, chosen, MIN_DIFF_SEPARATION)) {
          chosen.push(candidate);
          progressed = true;
        }
      }
      round++;
      if (!progressed) break;
    }
    for (const minDist of fallbackThresholds) {
      if (chosen.length >= count) break;
      for (const cand of candidates) {
        if (chosen.length >= count) break;
        if (!chosen.includes(cand) && fitsSeparation(cand, chosen, minDist)) {
          chosen.push(cand);
        }
      }
    }
    return chosen;
  }

  const rng = createRng(hashSeed(seed, shuffled ? 7919 : 313));
  const byQuad = groupByQuadrant(candidates);
  for (const key of Object.keys(byQuad)) {
    byQuad[key] = shuffleWithRng(byQuad[key], rng);
  }
  const quadOrder = shuffleWithRng(['TL', 'TR', 'BL', 'BR'], rng);
  const chosen = [];

  let round = 0;
  while (chosen.length < count && round < 16) {
    let progressed = false;
    for (const q of quadOrder) {
      if (chosen.length >= count) break;
      const cand = byQuad[q][round];
      if (cand && fitsSeparation(cand, chosen, MIN_DIFF_SEPARATION)) {
        chosen.push(cand);
        progressed = true;
      }
    }
    round++;
    if (!progressed) break;
  }

  if (chosen.length < count) {
    const remaining = shuffleWithRng(
      candidates.filter((c) => !chosen.includes(c)),
      rng,
    );
    for (const minDist of fallbackThresholds) {
      if (chosen.length >= count) break;
      for (const cand of remaining) {
        if (chosen.length >= count) break;
        if (!chosen.includes(cand) && fitsSeparation(cand, chosen, minDist)) {
          chosen.push(cand);
        }
      }
    }
  }
  return chosen;
}

function groupByQuadrant(candidates) {
  const groups = { TL: [], TR: [], BL: [], BR: [] };
  for (const c of candidates) {
    const q = c.quadrant || inferQuadrant(c.x, c.y);
    groups[q].push(c);
  }
  return groups;
}

export function inferQuadrant(x, y) {
  if (x < CANVAS_WIDTH / 2) return y < CANVAS_HEIGHT / 2 ? 'TL' : 'BL';
  return y < CANVAS_HEIGHT / 2 ? 'TR' : 'BR';
}

function fitsSeparation(candidate, chosen, minDist) {
  for (const existing of chosen) {
    if (distanceBetween(candidate, existing) < minDist) {
      return false;
    }
  }
  return true;
}

/**
 * Fair dual-panel hit test.
 * Returns:
 * - { type: 'hit', diff } if click lands on an unfound difference (closest match wins)
 * - { type: 'already-found', diff } if click lands on an already discovered difference (no penalty!)
 * - { type: 'miss' } otherwise
 */
export function evaluateInspection(x, y, activeDiffs, foundIds) {
  let bestUnfound = null;
  let bestUnfoundDist = Infinity;
  let matchedFound = null;

  for (const diff of activeDiffs) {
    const dist = Math.hypot(x - diff.x, y - diff.y);
    const effectiveRadius = diff.radius + HIT_PADDING_PX;
    if (dist <= effectiveRadius) {
      if (foundIds.has(diff.id)) {
        if (!matchedFound) matchedFound = diff;
      } else if (dist < bestUnfoundDist) {
        bestUnfound = diff;
        bestUnfoundDist = dist;
      }
    }
  }

  if (bestUnfound) return { type: 'hit', diff: bestUnfound };
  if (matchedFound) return { type: 'already-found', diff: matchedFound };
  return { type: 'miss', diff: null };
}

/**
 * Smart Hint selector:
 * - If an active hinted difference is still unfound, re-highlights it WITHOUT consuming another hint charge.
 * - Otherwise picks the unfound difference farthest from the current cursor (or deterministic next) to maximize usefulness.
 */
export function pickSmartHint(activeDiffs, foundIds, currentHintId, cursor) {
  if (currentHintId && !foundIds.has(currentHintId)) {
    const existing = activeDiffs.find((d) => d.id === currentHintId);
    if (existing) {
      return { diff: existing, consumedCharge: false };
    }
  }

  const unfound = activeDiffs.filter((d) => !foundIds.has(d.id));
  if (unfound.length === 0) {
    return { diff: null, consumedCharge: false };
  }

  if (cursor && Number.isFinite(cursor.x) && Number.isFinite(cursor.y)) {
    let chosen = unfound[0];
    let bestScore = -1;
    for (const d of unfound) {
      const dist = Math.hypot(d.x - cursor.x, d.y - cursor.y);
      if (dist > bestScore) {
        bestScore = dist;
        chosen = d;
      }
    }
    return { diff: chosen, consumedCharge: true };
  }

  return { diff: unfound[0], consumedCharge: true };
}
