import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  INITIAL_HINTS,
  MIN_DIFF_SEPARATION,
  MISTAKE_TIME_PENALTY,
} from '../game/src/config.js';
import {
  distanceBetween,
  selectBalancedDifferences,
} from '../game/src/differences.js';
import { createEffectsStore } from '../game/src/effects.js';
import { PLATES, getPlateById } from '../game/src/scenes/registry.js';
import { applyShotState, parseShotParams } from '../game/src/shots.js';
import {
  activateHint,
  createGameState,
  inspectAt,
  isLoupeActive,
  tickTimer,
  toggleLoupe,
} from '../game/src/state.js';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const gameRoot = join(repoRoot, 'game');

function collectFiles(dir, predicate) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      results.push(...collectFiles(full, predicate));
    } else if (predicate(full)) {
      results.push(full);
    }
  }
  return results;
}

describe('Archival Plates Registry & Geometry', () => {
  it('registers all 5 plates in order I–V with escalating active counts 8..12 and >= 12 authored candidates each', () => {
    assert.equal(PLATES.length, 5);
    assert.deepEqual(
      PLATES.map((p) => p.roman),
      ['I', 'II', 'III', 'IV', 'V'],
    );
    assert.deepEqual(
      PLATES.map((p) => p.activeCount),
      [8, 9, 10, 11, 12],
    );
    assert.equal(getPlateById('bookshop').title, 'Harbor Bookshop at Dusk');
    assert.equal(getPlateById('patisserie').title, 'Midnight Patisserie');

    for (const plate of PLATES) {
      assert.ok(
        plate.differences.length >= 12,
        `${plate.id} must have >= 12 authored differences (got ${plate.differences.length})`,
      );
      assert.ok(
        plate.differences.length >= plate.activeCount,
        `${plate.id} authored candidates must cover activeCount`,
      );
      assert.equal(typeof plate.render, 'function', `${plate.id} must expose render()`);
    }
  });

  it('keeps every authored candidate in bounds [36..564] x [36..484] with non-empty labels and unique ids', () => {
    for (const plate of PLATES) {
      const seenIds = new Set();
      for (const d of plate.differences) {
        assert.ok(!seenIds.has(d.id), `duplicate diff id "${d.id}" in ${plate.id}`);
        seenIds.add(d.id);
        assert.ok(
          typeof d.label === 'string' && d.label.trim().length > 0,
          `empty label for ${plate.id}:${d.id}`,
        );
        assert.ok(
          d.x >= 36 && d.x <= CANVAS_WIDTH - 36,
          `${plate.id}:${d.id} x=${d.x} out of [36..564]`,
        );
        assert.ok(
          d.y >= 36 && d.y <= CANVAS_HEIGHT - 36,
          `${plate.id}:${d.id} y=${d.y} out of [36..484]`,
        );
        assert.ok(d.radius >= 20 && d.radius <= 42, `${plate.id}:${d.id} radius=${d.radius} invalid`);
      }
    }
  });

  it('maintains exact activeCount and pairwise separation >= 76px across seeds 1, 42, 99 and shuffled modes', () => {
    const configs = [
      { seed: 1, shuffled: false },
      { seed: 42, shuffled: false },
      { seed: 99, shuffled: false },
      { seed: 1, shuffled: true },
      { seed: 42, shuffled: true },
      { seed: 99, shuffled: true },
    ];

    for (const plate of PLATES) {
      for (const { seed, shuffled } of configs) {
        const selected = selectBalancedDifferences(
          plate.differences,
          plate.activeCount,
          seed,
          shuffled,
        );
        assert.equal(
          selected.length,
          plate.activeCount,
          `${plate.id} (seed=${seed}, shuffled=${shuffled}) selected ${selected.length} != ${plate.activeCount}`,
        );
        for (let i = 0; i < selected.length; i++) {
          for (let j = i + 1; j < selected.length; j++) {
            const dist = distanceBetween(selected[i], selected[j]);
            assert.ok(
              dist >= 76 && dist >= MIN_DIFF_SEPARATION,
              `${plate.id} pair ${selected[i].id} & ${selected[j].id} too close: ${dist.toFixed(1)}px < ${MIN_DIFF_SEPARATION}px`,
            );
          }
        }
      }
    }
  });
});

describe('Game State Transitions', () => {
  it('marks found differences, ignores duplicate clicks safely, and handles mistake -5s penalty & streak reset', () => {
    const state = createGameState(PLATES, 0, 1);
    const first = state.activeDiffs[0];
    const second = state.activeDiffs[1];

    const hit1 = inspectAt(state, first.x, first.y);
    assert.equal(hit1.type, 'hit');
    assert.equal(state.foundIds.size, 1);
    assert.equal(state.streak, 1);
    const scoreAfterFirst = state.score;
    assert.ok(scoreAfterFirst > 0);

    // Duplicate click on already-found difference must NOT penalize time, mistakes, or streak
    const timeBeforeDup = state.timeLeft;
    const dup = inspectAt(state, first.x, first.y);
    assert.equal(dup.type, 'already-found');
    assert.equal(state.mistakes, 0);
    assert.equal(state.streak, 1);
    assert.equal(state.timeLeft, timeBeforeDup);

    // Second consecutive hit grows streak
    const hit2 = inspectAt(state, second.x, second.y);
    assert.equal(hit2.type, 'hit');
    assert.equal(state.streak, 2);

    // Find a guaranteed miss point far from all active diffs
    let missPt = { x: 10, y: 10 };
    outer: for (let y = 20; y <= CANVAS_HEIGHT - 20; y += 20) {
      for (let x = 20; x <= CANVAS_WIDTH - 20; x += 20) {
        if (state.activeDiffs.every((d) => Math.hypot(x - d.x, y - d.y) > d.radius + 20)) {
          missPt = { x, y };
          break outer;
        }
      }
    }

    const timeBeforeMiss = state.timeLeft;
    const miss = inspectAt(state, missPt.x, missPt.y);
    assert.equal(miss.type, 'miss');
    assert.equal(state.mistakes, 1);
    assert.equal(state.streak, 0);
    assert.equal(state.timeLeft, timeBeforeMiss - MISTAKE_TIME_PENALTY);
  });

  it('activates smart hints without double-charging an already-active unfound hint', () => {
    const state = createGameState(PLATES, 1, 42);
    assert.equal(state.hintsRemaining, INITIAL_HINTS);

    const h1 = activateHint(state);
    assert.equal(h1.ok, true);
    assert.equal(h1.consumedCharge, true);
    assert.equal(state.hintsRemaining, INITIAL_HINTS - 1);
    assert.equal(state.activeHintId, h1.diff.id);

    // Calling hint again while the same hinted diff is still unfound does not consume a charge
    const h2 = activateHint(state);
    assert.equal(h2.ok, true);
    assert.equal(h2.consumedCharge, false);
    assert.equal(h2.diff.id, h1.diff.id);
    assert.equal(state.hintsRemaining, INITIAL_HINTS - 1);

    // Finding the hinted diff clears activeHintId; next hint consumes a new charge
    inspectAt(state, h1.diff.x, h1.diff.y);
    assert.equal(state.activeHintId, null);

    const h3 = activateHint(state);
    assert.equal(h3.ok, true);
    assert.equal(h3.consumedCharge, true);
    assert.equal(state.hintsRemaining, INITIAL_HINTS - 2);
  });

  it('handles timer expiration and full plate completion cleanly', () => {
    // Timer expiration
    const timeoutState = createGameState(PLATES, 2, 1);
    tickTimer(timeoutState, timeoutState.timeLimit - 10);
    assert.equal(timeoutState.status, 'playing');
    const exp = tickTimer(timeoutState, 15);
    assert.equal(exp.timedOut, true);
    assert.equal(timeoutState.timeLeft, 0);
    assert.equal(timeoutState.status, 'timeout');

    // Plate completion on Plate V
    const clearState = createGameState(PLATES, 4, 99);
    assert.equal(clearState.activeDiffs.length, 12);
    assert.equal(isLoupeActive(clearState), false);
    toggleLoupe(clearState, true);
    assert.equal(isLoupeActive(clearState), true);

    for (const diff of clearState.activeDiffs) {
      const res = inspectAt(clearState, diff.x, diff.y);
      assert.equal(res.type, 'hit');
    }
    assert.equal(clearState.status, 'cleared');
    assert.equal(clearState.foundIds.size, 12);
    assert.ok(clearState.lastStars >= 1 && clearState.lastStars <= 3);
    assert.ok(clearState.clearedPlates.has('patisserie'));
  });
});

describe('Offline Compliance & Static Syntax Verification', () => {
  it('contains zero external http:// or https:// URLs across all files in game/', () => {
    const allGameFiles = collectFiles(gameRoot, (f) => /\.(js|mjs|html|css|json)$/i.test(f));
    assert.ok(allGameFiles.length >= 16, `expected >= 16 game files, got ${allGameFiles.length}`);

    for (const file of allGameFiles) {
      const content = readFileSync(file, 'utf8');
      assert.equal(
        /https?:\/\//i.test(content),
        false,
        `external URL detected in ${file}`,
      );
    }
  });

  it('imports and parses every .js module under game/ cleanly with node --check and ESM import', async () => {
    const jsFiles = collectFiles(gameRoot, (f) => f.endsWith('.js'));
    assert.ok(jsFiles.length >= 14, `expected >= 14 JS modules, got ${jsFiles.length}`);

    for (const file of jsFiles) {
      execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
      if (!file.endsWith('main.js')) {
        const mod = await import(pathToFileURL(file).href);
        assert.ok(mod && typeof mod === 'object', `failed to import ${file}`);
      }
    }
  });

  it('renders all 5 plates cleanly (original & altered) against a mock Canvas 2D context', () => {
    function createMockCtx() {
      const grad = { addColorStop() {} };
      return new Proxy(
        {
          createLinearGradient: () => grad,
          createRadialGradient: () => grad,
          measureText: (txt) => ({ width: String(txt).length * 7 }),
        },
        {
          get(target, prop) {
            if (prop in target) return target[prop];
            return () => {};
          },
          set() {
            return true;
          },
        },
      );
    }

    for (const plate of PLATES) {
      const ctx = createMockCtx();
      plate.render(ctx, new Set(), false);
      plate.render(ctx, new Set(plate.differences.map((d) => d.id)), true);
    }
  });

  it('configures deterministic screenshot harness modes (cover, loupe, urgency, cleared)', () => {
    assert.deepEqual(parseShotParams('?shot=loupe&seed=42'), {
      shot: 'loupe',
      seed: 42,
      plateParam: '',
    });

    const state = createGameState(PLATES, 0, 1);
    const effects = createEffectsStore();

    applyShotState(state, effects, 'cover', 1);
    assert.equal(state.plate.id, 'horologist');
    assert.equal(state.foundIds.size, 3);
    assert.equal(state.activeDiffs.length - state.foundIds.size, 5);
    assert.equal(state.timeLeft, 88);
    assert.equal(state.status, 'playing');

    applyShotState(state, effects, 'loupe', 1);
    assert.equal(state.plate.id, 'concourse');
    assert.equal(state.foundIds.size, 4);
    assert.equal(state.activeDiffs.length - state.foundIds.size, 5);
    assert.equal(state.timeLeft, 74);
    assert.equal(isLoupeActive(state), true);
    assert.ok(state.activeHintId && !state.foundIds.has(state.activeHintId));

    applyShotState(state, effects, 'urgency', 1);
    assert.equal(state.plate.id, 'glasshouse');
    assert.equal(state.foundIds.size, 7);
    assert.equal(state.activeDiffs.length - state.foundIds.size, 3);
    assert.equal(state.timeLeft, 14);
    assert.equal(state.streak, 4);

    applyShotState(state, effects, 'cleared', 1);
    assert.equal(state.plate.id, 'bookshop');
    assert.equal(state.foundIds.size, 11);
    assert.equal(state.status, 'cleared');
    assert.equal(state.lastStars, 3);
  });
  });
