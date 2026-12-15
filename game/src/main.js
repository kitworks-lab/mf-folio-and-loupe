import { createAudioEngine } from './audio.js';
import { CANVAS_HEIGHT, CANVAS_WIDTH, HIT_PADDING_PX } from './config.js';
import {
  createEffectsStore,
  resetEffects,
  spawnFindEffect,
  spawnMistakeEffect,
  updateEffects,
} from './effects.js';
import { createHudController } from './hud.js';
import { createInputController } from './input.js';
import { createDualRenderer } from './renderer.js';
import { PLATES, getPlateIndexById } from './scenes/registry.js';
import { applyShotState, parseShotParams } from './shots.js';
import {
  activateHint,
  createGameState,
  inspectAt,
  isLoupeActive,
  loadPlate,
  tickTimer,
  toggleLoupe,
  togglePause,
} from './state.js';

function bootstrap() {
  const leftCanvas = document.getElementById('canvas-left');
  const rightCanvas = document.getElementById('canvas-right');
  if (!leftCanvas || !rightCanvas) return;

  const { shot, seed, plateParam } = parseShotParams(window.location.search);
  const initialPlateIndex = plateParam ? getPlateIndexById(plateParam) : 0;

  const state = createGameState(PLATES, initialPlateIndex, seed);
  const effects = createEffectsStore();
  const audio = createAudioEngine();
  const renderer = createDualRenderer(leftCanvas, rightCanvas);

  let frozenShotNowSec = null;

  function renderFrameNow(nowSec) {
    hud.sync(state);
    renderer.render(state, effects, nowSec);
  }

  function handleInspect(x, y) {
    const result = inspectAt(state, x, y);
    if (result.type === 'hit' && result.ok) {
      spawnFindEffect(effects, result.diff, result.gained, result.multiplier);
      if (result.cleared) {
        audio.playPlateFanfare();
      } else {
        audio.playFindChime(state.streak);
      }
    } else if (result.type === 'miss' && result.ok) {
      spawnMistakeEffect(effects, result.x, result.y, result.penaltySeconds);
      audio.playMistakeThud();
    }
    return result;
  }

  function handleHint() {
    const result = activateHint(state);
    if (result.ok) {
      audio.playHintPing();
    }
    return result;
  }

  function handleToggleLoupe(explicitValue) {
    const next = toggleLoupe(state, explicitValue);
    audio.playLoupeClick(next);
    return next;
  }

  function handleSelectPlate(plateIndex, options = {}) {
    frozenShotNowSec = null;
    resetEffects(effects);
    loadPlate(state, plateIndex, options);
    renderer.invalidateCache();
    renderFrameNow(performance.now() * 0.001);
  }

  function handleToggleShuffle() {
    const nextShuffled = !state.shuffled;
    const nextSeed = nextShuffled ? ((state.seed * 37 + 11) % 997) + 1 : 1;
    handleSelectPlate(state.plateIndex, { shuffled: nextShuffled, seed: nextSeed });
  }

  function handleToggleAudio() {
    state.audioMuted = !state.audioMuted;
    audio.setMuted(state.audioMuted);
    state.lastMessage = state.audioMuted
      ? 'Escapement audio muted.'
      : 'Escapement audio enabled.';
  }

  function handleTogglePause() {
    togglePause(state);
  }

  function handleRestart() {
    handleSelectPlate(state.plateIndex, { shuffled: state.shuffled, seed: state.seed });
  }

  function handleNextPlate() {
    handleSelectPlate((state.plateIndex + 1) % PLATES.length, {
      shuffled: state.shuffled,
      seed: state.seed,
    });
  }

  function handleReplayShuffled() {
    const nextSeed = ((state.seed * 53 + 17) % 997) + 1;
    handleSelectPlate(state.plateIndex, { shuffled: true, seed: nextSeed });
  }

  const hud = createHudController({
    onHint: handleHint,
    onToggleLoupe: () => handleToggleLoupe(),
    onToggleShuffle: handleToggleShuffle,
    onToggleAudio: handleToggleAudio,
    onTogglePause: handleTogglePause,
    onRestart: handleRestart,
    onSelectPlate: (idx) => handleSelectPlate(idx),
    onNextPlate: handleNextPlate,
    onReplayShuffled: handleReplayShuffled,
  });
  hud.init(PLATES);

  const input = createInputController({
    leftCanvas,
    rightCanvas,
    state,
    onInspect: handleInspect,
    onHint: handleHint,
    onToggleLoupe: () => handleToggleLoupe(),
    onLoupeHoldChange: (active) => audio.playLoupeClick(active),
    onSelectPlate: (idx) => handleSelectPlate(idx),
    onToggleShuffle: handleToggleShuffle,
    onTogglePause: handleTogglePause,
    onToggleAudio: handleToggleAudio,
    onRestart: handleRestart,
  });

  function findGuaranteedMissPoint() {
    for (let y = 40; y <= CANVAS_HEIGHT - 40; y += 24) {
      for (let x = 40; x <= CANVAS_WIDTH - 40; x += 24) {
        const clear = state.activeDiffs.every(
          (d) => Math.hypot(x - d.x, y - d.y) > d.radius + HIT_PADDING_PX + 14,
        );
        if (clear) return { x, y };
      }
    }
    return { x: 14, y: 14 };
  }

  function getDebugState() {
    return {
      plateId: state.plate.id,
      plateTitle: state.plate.title,
      plates: state.plates.map((p) => ({
        id: p.id,
        roman: p.roman,
        title: p.title,
        tier: p.tier,
        activeCount: p.activeCount,
        timeLimit: p.timeLimit,
      })),
      differences: state.activeDiffs.map((d) => ({
        id: d.id,
        label: d.label,
        x: d.x,
        y: d.y,
        radius: d.radius,
        found: state.foundIds.has(d.id),
      })),
      foundCount: state.foundIds.size,
      remaining: Math.max(0, state.activeDiffs.length - state.foundIds.size),
      hintsLeft: state.hintsRemaining,
      activeHintId: state.activeHintId,
      loupeActive: isLoupeActive(state),
      score: state.score,
      streak: state.streak,
      mistakes: state.mistakes,
      timeLeft: state.timeLeft,
      status: state.status,
    };
  }

  window.__GAME_DEBUG = {
    getState: getDebugState,
    clickDiff(idOrIndex) {
      let target = null;
      if (typeof idOrIndex === 'string') {
        target = state.activeDiffs.find((d) => d.id === idOrIndex) || null;
      } else if (typeof idOrIndex === 'number') {
        target = state.activeDiffs[idOrIndex] || null;
      } else {
        target = state.activeDiffs.find((d) => !state.foundIds.has(d.id)) || null;
      }
      if (!target) return { type: 'not-found' };
      state.cursor.x = target.x;
      state.cursor.y = target.y;
      state.cursor.active = true;
      const res = handleInspect(target.x, target.y);
      renderFrameNow(frozenShotNowSec ?? performance.now() * 0.001);
      return res;
    },
    clickWrong(x, y) {
      const pt =
        Number.isFinite(x) && Number.isFinite(y) ? { x, y } : findGuaranteedMissPoint();
      state.cursor.x = pt.x;
      state.cursor.y = pt.y;
      state.cursor.active = true;
      const res = handleInspect(pt.x, pt.y);
      renderFrameNow(frozenShotNowSec ?? performance.now() * 0.001);
      return res;
    },
    triggerHint() {
      const res = handleHint();
      renderFrameNow(frozenShotNowSec ?? performance.now() * 0.001);
      return res;
    },
    toggleLoupe(explicitValue) {
      const active = handleToggleLoupe(explicitValue);
      renderFrameNow(frozenShotNowSec ?? performance.now() * 0.001);
      return active;
    },
    selectPlate(idOrIndex, options = {}) {
      const idx =
        typeof idOrIndex === 'string'
          ? getPlateIndexById(idOrIndex)
          : Number.isFinite(idOrIndex)
            ? idOrIndex
            : 0;
      handleSelectPlate(idx, options);
      return getDebugState();
    },
  };

  if (shot) {
    const { nowSec } = applyShotState(state, effects, shot, seed);
    frozenShotNowSec = nowSec;
    renderer.invalidateCache();
    renderFrameNow(nowSec);
    window.__SHOT_READY = true;
    return;
  }

  let lastTs = performance.now();
  function frame(ts) {
    const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;

    input.update(dt);
    const tick = tickTimer(state, dt);
    if (tick.urgentTick) {
      audio.playUrgentTick();
    }
    updateEffects(effects, dt);
    renderFrameNow(ts * 0.001);
    window.requestAnimationFrame(frame);
  }

  renderFrameNow(lastTs * 0.001);
  window.requestAnimationFrame(frame);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
