import { CANVAS_HEIGHT, CANVAS_WIDTH, URGENT_TIME_THRESHOLD } from './config.js';

export function createEffectsStore() {
  return {
    foundMarks: new Map(), // diffId -> { x, y, radius, age, label }
    sparks: [],
    callouts: [],
    mistakes: [],
    time: 0,
  };
}

export function resetEffects(effects) {
  effects.foundMarks.clear();
  effects.sparks.length = 0;
  effects.callouts.length = 0;
  effects.mistakes.length = 0;
}

export function spawnFindEffect(effects, diff, gained, multiplier, options = {}) {
  const initialAge = options.age ?? 0;
  effects.foundMarks.set(diff.id, {
    id: diff.id,
    x: diff.x,
    y: diff.y,
    radius: diff.radius,
    age: initialAge,
    label: diff.label,
  });

  if (!options.skipSparks) {
    const sparkCount = 14;
    for (let i = 0; i < sparkCount; i++) {
      const angle = (Math.PI * 2 * i) / sparkCount + (i % 2) * 0.14;
      const speed = 42 + (i % 4) * 24;
      effects.sparks.push({
        x: diff.x + Math.cos(angle) * (diff.radius * 0.65),
        y: diff.y + Math.sin(angle) * (diff.radius * 0.65),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 12,
        age: initialAge,
        life: 0.72 + (i % 3) * 0.14,
        size: 2.2 + (i % 3) * 1.1,
        gold: i % 2 === 0,
      });
    }
  }

  if (!options.skipCallout) {
    const text = `+${gained} · ${diff.label} · ×${multiplier}`;
    effects.callouts.push({
      x: diff.x,
      y: diff.y - diff.radius - 14,
      text,
      age: initialAge,
      life: options.persist ? 999 : 2.2,
      kind: 'find',
    });
  }
}

export function spawnMistakeEffect(effects, x, y, penaltySeconds = 5) {
  effects.mistakes.push({
    x,
    y,
    age: 0,
    life: 0.95,
    penaltyText: `-${penaltySeconds}s`,
  });
}

export function updateEffects(effects, dt) {
  effects.time += dt;
  for (const mark of effects.foundMarks.values()) {
    mark.age += dt;
  }
  for (let i = effects.sparks.length - 1; i >= 0; i--) {
    const s = effects.sparks[i];
    s.age += dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.vx *= 0.94;
    s.vy = s.vy * 0.94 + 28 * dt;
    if (s.age >= s.life) effects.sparks.splice(i, 1);
  }
  for (let i = effects.callouts.length - 1; i >= 0; i--) {
    const c = effects.callouts[i];
    c.age += dt;
    if (c.life < 100) {
      c.y -= 10 * dt;
    }
    if (c.age >= c.life) effects.callouts.splice(i, 1);
  }
  for (let i = effects.mistakes.length - 1; i >= 0; i--) {
    const m = effects.mistakes[i];
    m.age += dt;
    if (m.age >= m.life) effects.mistakes.splice(i, 1);
  }
}

export function renderEffectsOnPanel(ctx, state, effects, nowSec) {
  // 1. Found double hand-inked vermilion/gold discovery rings
  for (const diff of state.activeDiffs) {
    if (!state.foundIds.has(diff.id)) continue;
    const mark = effects.foundMarks.get(diff.id) || {
      x: diff.x,
      y: diff.y,
      radius: diff.radius,
      age: 1.0,
    };
    drawFoundInkRing(ctx, mark);
  }

  // 2. Active Golden Hint Ring (dashed pulsing halo)
  if (state.activeHintId && state.status === 'playing') {
    const hinted = state.activeDiffs.find((d) => d.id === state.activeHintId);
    if (hinted && !state.foundIds.has(hinted.id)) {
      drawHintHalo(ctx, hinted, nowSec);
    }
  }

  // 3. Golden compass-spark burst particles
  for (const s of effects.sparks) {
    const t = Math.max(0, 1 - s.age / s.life);
    ctx.save();
    ctx.globalAlpha = t;
    ctx.translate(s.x, s.y);
    ctx.rotate(s.age * 4.5);
    ctx.fillStyle = s.gold ? '#f6d27a' : '#f26b4e';
    ctx.beginPath();
    ctx.moveTo(0, -s.size * 1.5);
    ctx.lineTo(s.size * 0.55, -s.size * 0.55);
    ctx.lineTo(s.size * 1.5, 0);
    ctx.lineTo(s.size * 0.55, s.size * 0.55);
    ctx.lineTo(0, s.size * 1.5);
    ctx.lineTo(-s.size * 0.55, s.size * 0.55);
    ctx.lineTo(-s.size * 1.5, 0);
    ctx.lineTo(-s.size * 0.55, -s.size * 0.55);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 4. Mistake crimson X pulse + -5s tag
  for (const m of effects.mistakes) {
    const t = Math.max(0, 1 - m.age / m.life);
    const scale = 0.8 + (1 - t) * 0.35;
    ctx.save();
    ctx.globalAlpha = Math.min(1, t * 1.35);
    ctx.translate(m.x, m.y);
    ctx.scale(scale, scale);

    ctx.strokeStyle = 'rgba(217, 52, 38, 0.92)';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, -10);
    ctx.lineTo(10, 10);
    ctx.moveTo(10, -10);
    ctx.lineTo(-10, 10);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 16 + (1 - t) * 12, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(217, 52, 38, ${0.55 * t})`;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.font = 'bold 12px "Consolas", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#2b100d';
    ctx.fillText(m.penaltyText, 1, -17);
    ctx.fillStyle = '#ff8c80';
    ctx.fillText(m.penaltyText, 0, -18);
    ctx.restore();
  }

  // 5. Floating callout badges
  for (const c of effects.callouts) {
    const alpha = c.life > 100 ? 1 : Math.min(1, Math.max(0, (c.life - c.age) / 0.55));
    drawCalloutBadge(ctx, c.x, c.y, c.text, alpha);
  }

  // 6. Low-time crimson vignette heartbeat
  if (state.status === 'playing' && state.timeLeft <= URGENT_TIME_THRESHOLD) {
    const urgencyRatio = 1 - state.timeLeft / URGENT_TIME_THRESHOLD;
    const pulse = 0.55 + 0.45 * Math.sin(nowSec * 6.2);
    const intensity = (0.22 + urgencyRatio * 0.28) * (0.75 + pulse * 0.35);

    ctx.save();
    const grad = ctx.createRadialGradient(
      CANVAS_WIDTH * 0.5,
      CANVAS_HEIGHT * 0.5,
      Math.min(CANVAS_WIDTH, CANVAS_HEIGHT) * 0.3,
      CANVAS_WIDTH * 0.5,
      CANVAS_HEIGHT * 0.5,
      CANVAS_WIDTH * 0.65,
    );
    grad.addColorStop(0, 'rgba(217, 52, 38, 0)');
    grad.addColorStop(0.7, `rgba(180, 26, 18, ${intensity * 0.35})`);
    grad.addColorStop(1, `rgba(217, 52, 38, ${intensity})`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    ctx.strokeStyle = `rgba(235, 64, 52, ${0.45 + pulse * 0.4})`;
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, CANVAS_WIDTH - 4, CANVAS_HEIGHT - 4);
    ctx.restore();
  }
}

function drawFoundInkRing(ctx, mark) {
  const pop = mark.age < 0.28 ? 0.65 + 0.48 * Math.sin((mark.age / 0.28) * (Math.PI * 0.65)) : 1;
  const r = (mark.radius + 3) * pop;

  ctx.save();
  ctx.translate(mark.x, mark.y);

  // Soft warm seal glow
  const glow = ctx.createRadialGradient(0, 0, r * 0.45, 0, 0, r + 9);
  glow.addColorStop(0, 'rgba(212, 68, 42, 0.04)');
  glow.addColorStop(0.75, 'rgba(212, 68, 42, 0.22)');
  glow.addColorStop(1, 'rgba(212, 68, 42, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, r + 9, 0, Math.PI * 2);
  ctx.fill();

  // Outer brass-gold hairline ring
  ctx.beginPath();
  ctx.arc(0, 0, r + 2.6, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(244, 212, 134, 0.92)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Primary hand-inked vermilion ring (slight organic double stroke)
  ctx.beginPath();
  ctx.arc(0, 0, r, -0.2, Math.PI * 1.92);
  ctx.strokeStyle = '#d4442a';
  ctx.lineWidth = 3.1;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0.6, -0.5, r - 2.3, 0.35, Math.PI * 2.1);
  ctx.strokeStyle = 'rgba(244, 236, 220, 0.85)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Crisp check-pip seal on top-right rim
  const px = Math.cos(-Math.PI / 4) * (r + 1);
  const py = Math.sin(-Math.PI / 4) * (r + 1);
  ctx.beginPath();
  ctx.arc(px, py, 7.5, 0, Math.PI * 2);
  ctx.fillStyle = '#c9381f';
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = '#f4e3b8';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(px - 3.2, py + 0.2);
  ctx.lineTo(px - 0.8, py + 2.6);
  ctx.lineTo(px + 3.6, py - 2.4);
  ctx.strokeStyle = '#fff6e4';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();

  ctx.restore();
}

function drawHintHalo(ctx, diff, nowSec) {
  const pulse = 0.5 + 0.5 * Math.sin(nowSec * 5.2);
  const baseR = diff.radius + 8 + pulse * 5;

  ctx.save();
  ctx.translate(diff.x, diff.y);

  const glow = ctx.createRadialGradient(0, 0, baseR * 0.4, 0, 0, baseR + 14);
  glow.addColorStop(0, 'rgba(246, 206, 102, 0.05)');
  glow.addColorStop(0.7, `rgba(246, 206, 102, ${0.28 + pulse * 0.22})`);
  glow.addColorStop(1, 'rgba(246, 206, 102, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, baseR + 14, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(nowSec * 0.7);
  ctx.setLineDash([8, 5]);
  ctx.beginPath();
  ctx.arc(0, 0, baseR, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd978';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(0, 0, baseR - 4.5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255, 244, 204, 0.85)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Four brass compass ticks
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (baseR + 2), Math.sin(a) * (baseR + 2));
    ctx.lineTo(Math.cos(a) * (baseR + 9), Math.sin(a) * (baseR + 9));
    ctx.strokeStyle = '#ffe394';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  ctx.restore();
}

function drawCalloutBadge(ctx, rawX, rawY, text, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = '700 11.5px "Segoe UI", "Helvetica Neue", sans-serif';
  const padX = 10;
  const h = 23;
  const w = Math.ceil(ctx.measureText(text).width) + padX * 2;
  const x = Math.max(8 + w / 2, Math.min(CANVAS_WIDTH - 8 - w / 2, rawX));
  const y = Math.max(18, Math.min(CANVAS_HEIGHT - 16, rawY));
  const left = x - w / 2;
  const top = y - h / 2;

  ctx.fillStyle = 'rgba(27, 21, 17, 0.92)';
  ctx.strokeStyle = '#e6bf72';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(left, top, w, h, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f8efd9';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 0.5);
  ctx.restore();
}
