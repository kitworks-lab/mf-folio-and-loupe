import { URGENT_TIME_THRESHOLD, WARNING_TIME_THRESHOLD } from './config.js';
import { computeAccuracy, isLoupeActive } from './state.js';

export function formatTime(seconds) {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function createHudController(handlers) {
  const el = {
    cabinet: document.getElementById('cabinet'),
    plateTitle: document.getElementById('hud-plate-title'),
    plateTier: document.getElementById('hud-plate-tier'),
    plateTabs: document.getElementById('plate-tabs'),
    remainingBadge: document.getElementById('remaining-badge'),
    remainingCount: document.getElementById('hud-remaining-count'),
    pips: document.getElementById('hud-pips'),
    timerBox: document.getElementById('timer-box'),
    timer: document.getElementById('hud-timer'),
    score: document.getElementById('hud-score'),
    streak: document.getElementById('hud-streak'),
    hintsLeft: document.getElementById('hud-hints-left'),
    btnHint: document.getElementById('btn-hint'),
    btnLoupe: document.getElementById('btn-loupe'),
    btnShuffle: document.getElementById('btn-shuffle'),
    btnAudio: document.getElementById('btn-audio'),
    btnPause: document.getElementById('btn-pause'),
    btnRestart: document.getElementById('btn-restart'),
    urgencyFill: document.getElementById('urgency-fill'),
    coordLeft: document.getElementById('coord-left'),
    coordRight: document.getElementById('coord-right'),
    statusMsg: document.getElementById('hud-status-msg'),
    seedTag: document.getElementById('hud-seed-tag'),
    overlay: document.getElementById('summary-overlay'),
    overlayEyebrow: document.getElementById('overlay-eyebrow'),
    overlayTitle: document.getElementById('overlay-title'),
    overlaySubtitle: document.getElementById('overlay-subtitle'),
    overlayStars: document.getElementById('overlay-stars'),
    overlayScore: document.getElementById('overlay-score'),
    overlayAccuracy: document.getElementById('overlay-accuracy'),
    overlayBonus: document.getElementById('overlay-bonus'),
    overlayFound: document.getElementById('overlay-found'),
    overlayChecklist: document.getElementById('overlay-checklist'),
    overlayFolioProgress: document.getElementById('overlay-folio-progress'),
    btnNextPlate: document.getElementById('btn-next-plate'),
    btnReplayShuffled: document.getElementById('btn-replay-shuffled'),
    btnResumePause: document.getElementById('btn-resume-pause'),
    btnRetryPlate: document.getElementById('btn-retry-plate'),
  };

  el.btnHint.addEventListener('click', () => handlers.onHint());
  el.btnLoupe.addEventListener('click', () => handlers.onToggleLoupe());
  el.btnShuffle.addEventListener('click', () => handlers.onToggleShuffle());
  el.btnAudio.addEventListener('click', () => handlers.onToggleAudio());
  el.btnPause.addEventListener('click', () => handlers.onTogglePause());
  el.btnRestart.addEventListener('click', () => handlers.onRestart());
  el.btnNextPlate.addEventListener('click', () => handlers.onNextPlate());
  el.btnReplayShuffled.addEventListener('click', () => handlers.onReplayShuffled());
  el.btnResumePause.addEventListener('click', () => handlers.onTogglePause());
  el.btnRetryPlate.addEventListener('click', () => handlers.onRestart());

  let renderedPlateId = null;
  let renderedPipCount = -1;
  let lastOverlaySignature = '';

  function buildPlateTabs(plates) {
    el.plateTabs.innerHTML = '';
    plates.forEach((plate, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'plate-tab';
      btn.textContent = plate.roman;
      btn.title = `Plate ${plate.roman}: ${plate.title} (${plate.tier})`;
      btn.dataset.plateIndex = String(idx);
      btn.addEventListener('click', () => handlers.onSelectPlate(idx));
      el.plateTabs.appendChild(btn);
    });
  }

  function ensurePips(total) {
    if (renderedPipCount === total) return;
    renderedPipCount = total;
    el.pips.innerHTML = '';
    const cols = total <= 8 ? 4 : total <= 10 ? 5 : 6;
    el.pips.style.gridTemplateColumns = `repeat(${cols}, 11px)`;
    for (let i = 0; i < total; i++) {
      const pip = document.createElement('span');
      pip.className = 'seal-pip';
      el.pips.appendChild(pip);
    }
  }

  function syncOverlay(state) {
    const show = state.status !== 'playing';
    el.overlay.hidden = !show;
    if (!show) {
      lastOverlaySignature = '';
      return;
    }

    const sig = `${state.status}|${state.plate.id}|${state.foundIds.size}|${state.score}|${state.clearedPlates.size}`;
    if (sig === lastOverlaySignature) return;
    lastOverlaySignature = sig;

    const total = state.activeDiffs.length;
    const found = state.foundIds.size;
    const accuracy = computeAccuracy(state);

    el.overlaySubtitle.textContent = `Plate ${state.plate.roman} · ${state.plate.title} (${state.plate.tier})`;
    el.overlayScore.textContent = state.score.toLocaleString('en-US');
    el.overlayAccuracy.textContent = `${accuracy}%`;
    el.overlayBonus.textContent = `+${state.lastTimeBonus}`;
    el.overlayFound.textContent = `${found}/${total}`;

    if (state.status === 'cleared') {
      el.overlayEyebrow.textContent = 'ARCHIVAL INSPECTION COMPLETE';
      el.overlayEyebrow.classList.remove('is-timeout');
      el.overlayTitle.textContent = 'Plate Cleared';
      el.btnNextPlate.hidden = false;
      el.btnReplayShuffled.hidden = false;
      el.btnResumePause.hidden = true;
      el.btnRetryPlate.hidden = true;
      el.btnNextPlate.textContent =
        state.plateIndex === state.plates.length - 1 ? 'Return to Plate I →' : 'Next Plate →';
    } else if (state.status === 'timeout') {
      el.overlayEyebrow.textContent = 'CHRONOMETER EXPIRED';
      el.overlayEyebrow.classList.add('is-timeout');
      el.overlayTitle.textContent = 'Time Up';
      el.btnNextPlate.hidden = true;
      el.btnReplayShuffled.hidden = false;
      el.btnResumePause.hidden = true;
      el.btnRetryPlate.hidden = false;
    } else {
      el.overlayEyebrow.textContent = 'INSPECTION SUSPENDED';
      el.overlayEyebrow.classList.remove('is-timeout');
      el.overlayTitle.textContent = 'Paused';
      el.btnNextPlate.hidden = true;
      el.btnReplayShuffled.hidden = true;
      el.btnResumePause.hidden = false;
      el.btnRetryPlate.hidden = false;
    }

    // Stars
    el.overlayStars.innerHTML = '';
    for (let i = 1; i <= 3; i++) {
      const s = document.createElement('span');
      s.className = i <= state.lastStars ? 'star-pip is-earned' : 'star-pip';
      s.textContent = '★';
      el.overlayStars.appendChild(s);
    }

    // Checklist
    el.overlayChecklist.innerHTML = '';
    for (const d of state.activeDiffs) {
      const li = document.createElement('li');
      const isFound = state.foundIds.has(d.id);
      li.className = isFound ? 'is-found' : 'is-missed';
      li.textContent = `${isFound ? '✓' : '○'} ${d.label}`;
      el.overlayChecklist.appendChild(li);
    }

    // Folio progress pills
    el.overlayFolioProgress.innerHTML = '';
    for (const p of state.plates) {
      const chip = document.createElement('span');
      chip.className = 'folio-chip';
      if (state.clearedPlates.has(p.id)) chip.classList.add('is-cleared');
      if (p.id === state.plate.id) chip.classList.add('is-current');
      chip.textContent = `Plate ${p.roman}`;
      el.overlayFolioProgress.appendChild(chip);
    }
  }

  return {
    init(plates) {
      buildPlateTabs(plates);
    },
    sync(state) {
      const total = state.activeDiffs.length;
      const found = state.foundIds.size;
      const remaining = Math.max(0, total - found);

      if (renderedPlateId !== state.plate.id) {
        renderedPlateId = state.plate.id;
        el.plateTitle.textContent = `Plate ${state.plate.roman} · ${state.plate.title}`;
        el.plateTier.textContent = state.plate.tier;
      }

      // Plate tab highlight
      const tabButtons = el.plateTabs.children;
      for (let i = 0; i < tabButtons.length; i++) {
        const btn = tabButtons[i];
        const plate = state.plates[i];
        btn.classList.toggle('is-active', i === state.plateIndex);
        btn.classList.toggle('is-cleared', state.clearedPlates.has(plate.id));
      }

      // Remaining count & wax seal pips
      el.remainingCount.textContent = String(remaining);
      el.remainingBadge.classList.toggle('is-complete', remaining === 0);
      ensurePips(total);
      for (let i = 0; i < el.pips.children.length; i++) {
        el.pips.children[i].classList.toggle('is-found', i < found);
      }

      // Timer & urgency state
      const isUrgent = state.status === 'playing' && state.timeLeft <= URGENT_TIME_THRESHOLD;
      const isWarning = !isUrgent && state.status === 'playing' && state.timeLeft <= WARNING_TIME_THRESHOLD;
      el.timer.textContent = formatTime(state.timeLeft);
      el.timerBox.classList.toggle('is-urgent', isUrgent);
      el.timerBox.classList.toggle('is-warning', isWarning);
      el.timerBox.classList.toggle('is-penalty', state.penaltyFlashTimer > 0);
      el.cabinet.classList.toggle('is-urgent', isUrgent);

      const pct = Math.max(0, Math.min(100, (state.timeLeft / Math.max(1, state.timeLimit)) * 100));
      el.urgencyFill.style.width = `${pct.toFixed(2)}%`;
      el.urgencyFill.classList.toggle('is-urgent', isUrgent);
      el.urgencyFill.classList.toggle('is-warning', isWarning);

      // Score & Streak
      el.score.textContent = state.score.toLocaleString('en-US');
      const mult = Math.max(1, state.streak);
      el.streak.textContent = mult >= 2 ? `×${mult} STREAK` : '×1';
      el.streak.dataset.active = mult >= 2 ? 'true' : 'false';

      // Buttons
      el.hintsLeft.textContent = String(state.hintsRemaining);
      const canHint = state.status === 'playing' && (state.hintsRemaining > 0 || Boolean(state.activeHintId));
      el.btnHint.disabled = !canHint;

      const loupeOn = isLoupeActive(state);
      el.btnLoupe.classList.toggle('is-active', loupeOn);
      el.btnLoupe.setAttribute('aria-pressed', String(loupeOn));

      el.btnShuffle.classList.toggle('is-active', state.shuffled);
      el.btnShuffle.setAttribute('aria-pressed', String(state.shuffled));

      el.btnAudio.classList.toggle('is-active', !state.audioMuted);
      el.btnAudio.textContent = state.audioMuted ? '✕' : '♪';
      el.btnAudio.setAttribute('aria-pressed', String(!state.audioMuted));

      el.btnPause.classList.toggle('is-active', state.status === 'paused');
      el.btnPause.setAttribute('aria-pressed', String(state.status === 'paused'));

      // Panel headers & bottom strip
      el.coordLeft.textContent = `X ${String(Math.round(state.cursor.x)).padStart(3, '0')} · Y ${String(Math.round(state.cursor.y)).padStart(3, '0')}`;
      el.coordRight.textContent = loupeOn ? '2.2× LOUPE ENGAGED' : '2.2× LOUPE READY';
      el.statusMsg.textContent = state.lastMessage;
      el.seedTag.textContent = state.shuffled ? `SHUFFLED #${state.seed}` : `EDITION #${state.seed}`;

      syncOverlay(state);
    },
  };
}
