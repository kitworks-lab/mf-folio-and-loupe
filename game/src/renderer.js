import { CANVAS_HEIGHT, CANVAS_WIDTH, LOUPE_RADIUS, LOUPE_ZOOM } from './config.js';
import { renderEffectsOnPanel } from './effects.js';
import { createRng } from './random.js';
import { createPaperGrainCanvas } from './scenes/palette.js';
import { isLoupeActive } from './state.js';

export function createDualRenderer(leftCanvas, rightCanvas) {
  const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));

  function configureCanvas(canvas) {
    canvas.width = Math.round(CANVAS_WIDTH * dpr);
    canvas.height = Math.round(CANVAS_HEIGHT * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  const leftCtx = configureCanvas(leftCanvas);
  const rightCtx = configureCanvas(rightCanvas);

  // Offscreen cached plate buffers (rendered at high-DPI so 2.2x loupe stays razor crisp)
  const offLeft = document.createElement('canvas');
  offLeft.width = Math.round(CANVAS_WIDTH * dpr);
  offLeft.height = Math.round(CANVAS_HEIGHT * dpr);
  const offLeftCtx = offLeft.getContext('2d');

  const offRight = document.createElement('canvas');
  offRight.width = Math.round(CANVAS_WIDTH * dpr);
  offRight.height = Math.round(CANVAS_HEIGHT * dpr);
  const offRightCtx = offRight.getContext('2d');

  const paperGrain = createPaperGrainCanvas(CANVAS_WIDTH, CANVAS_HEIGHT);

  // Gentle ambient dust motes (deterministic, faint so they never obscure differences)
  const moteRng = createRng(4099);
  const motes = Array.from({ length: 18 }, () => ({
    x: moteRng() * CANVAS_WIDTH,
    y: moteRng() * CANVAS_HEIGHT,
    r: 0.9 + moteRng() * 1.4,
    speedX: 3 + moteRng() * 5,
    speedY: -2 - moteRng() * 4,
    phase: moteRng() * Math.PI * 2,
  }));

  let cacheSignature = '';

  function ensurePlateCache(state) {
    const activeIds = state.activeDiffs.map((d) => d.id).join(',');
    const sig = `${state.plate.id}|${activeIds}`;
    if (sig === cacheSignature) return;
    cacheSignature = sig;

    // Render Original plate (empty diffSet)
    offLeftCtx.save();
    offLeftCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    offLeftCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    state.plate.render(offLeftCtx, new Set(), false);
    offLeftCtx.globalAlpha = 0.22;
    offLeftCtx.drawImage(paperGrain, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    offLeftCtx.restore();

    // Render Altered plate (active diffSet)
    offRightCtx.save();
    offRightCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    offRightCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    state.plate.render(offRightCtx, state.activeDiffSet, true);
    offRightCtx.globalAlpha = 0.22;
    offRightCtx.drawImage(paperGrain, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    offRightCtx.restore();
  }

  function drawAmbientMotes(ctx, nowSec) {
    ctx.save();
    for (const m of motes) {
      const mx = (m.x + nowSec * m.speedX) % CANVAS_WIDTH;
      const my = ((m.y + nowSec * m.speedY) % CANVAS_HEIGHT + CANVAS_HEIGHT) % CANVAS_HEIGHT;
      const alpha = 0.08 + 0.08 * Math.sin(nowSec * 1.3 + m.phase);
      ctx.fillStyle = `rgba(255, 241, 205, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(mx, my, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSyncCrosshair(ctx, cursor) {
    if (!cursor.active) return;
    const { x, y } = cursor;
    ctx.save();
    ctx.translate(x, y);

    ctx.strokeStyle = 'rgba(27, 21, 17, 0.55)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#f2cc7c';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.moveTo(-19, 0);
    ctx.lineTo(-7, 0);
    ctx.moveTo(7, 0);
    ctx.lineTo(19, 0);
    ctx.moveTo(0, -19);
    ctx.lineTo(0, -7);
    ctx.moveTo(0, 7);
    ctx.lineTo(0, 19);
    ctx.stroke();

    ctx.fillStyle = '#d4442a';
    ctx.beginPath();
    ctx.arc(0, 0, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawBrassLoupe(ctx, sourceOffscreen, cursor) {
    const cx = Math.max(LOUPE_RADIUS + 6, Math.min(CANVAS_WIDTH - LOUPE_RADIUS - 6, cursor.x));
    const cy = Math.max(LOUPE_RADIUS + 6, Math.min(CANVAS_HEIGHT - LOUPE_RADIUS - 6, cursor.y));
    const sxLogical = cursor.x;
    const syLogical = cursor.y;
    const r = LOUPE_RADIUS;

    ctx.save();

    // Soft cast shadow beneath brass lens
    ctx.save();
    ctx.shadowColor = 'rgba(12, 8, 5, 0.62)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
    ctx.fillStyle = '#2c2014';
    ctx.fill();
    ctx.restore();

    // Brass handle extending down-right
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI * 0.27);
    const handleGrad = ctx.createLinearGradient(r + 2, -7, r + 32, 7);
    handleGrad.addColorStop(0, '#a67b36');
    handleGrad.addColorStop(0.45, '#e8c47a');
    handleGrad.addColorStop(1, '#5a3d16');
    ctx.fillStyle = handleGrad;
    ctx.strokeStyle = '#33210d';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(r + 3, -6, 26, 12, 5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Clipped magnified view from high-DPI offscreen plate
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = '#1b1511';
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    const srcSpan = (r * 2) / LOUPE_ZOOM;
    const srcX = (sxLogical - srcSpan / 2) * dpr;
    const srcY = (syLogical - srcSpan / 2) * dpr;
    const srcW = srcSpan * dpr;
    const srcH = srcSpan * dpr;

    ctx.drawImage(sourceOffscreen, srcX, srcY, srcW, srcH, cx - r, cy - r, r * 2, r * 2);

    // Subtle lens optical shading & specular glass arc
    const glassGrad = ctx.createRadialGradient(cx - r * 0.32, cy - r * 0.34, r * 0.08, cx, cy, r);
    glassGrad.addColorStop(0, 'rgba(255, 252, 240, 0.24)');
    glassGrad.addColorStop(0.55, 'rgba(255, 252, 240, 0.02)');
    glassGrad.addColorStop(1, 'rgba(20, 14, 8, 0.28)');
    ctx.fillStyle = glassGrad;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    ctx.strokeStyle = 'rgba(255, 250, 232, 0.42)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, r - 9, -Math.PI * 0.82, -Math.PI * 0.46);
    ctx.stroke();

    // Precision optical center reticule inside lens
    ctx.strokeStyle = 'rgba(230, 191, 114, 0.72)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy);
    ctx.lineTo(cx - 3, cy);
    ctx.moveTo(cx + 3, cy);
    ctx.lineTo(cx + 10, cy);
    ctx.moveTo(cx, cy - 10);
    ctx.lineTo(cx, cy - 3);
    ctx.moveTo(cx, cy + 3);
    ctx.lineTo(cx, cy + 10);
    ctx.stroke();
    ctx.restore();

    // Antique machined brass bezel ring
    const bezelGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    bezelGrad.addColorStop(0, '#f3d48c');
    bezelGrad.addColorStop(0.35, '#c49341');
    bezelGrad.addColorStop(0.7, '#755320');
    bezelGrad.addColorStop(1, '#e6be70');

    ctx.beginPath();
    ctx.arc(cx, cy, r + 3.5, 0, Math.PI * 2);
    ctx.strokeStyle = bezelGrad;
    ctx.lineWidth = 7;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, r + 7, 0, Math.PI * 2);
    ctx.strokeStyle = '#2d1e0e';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(54, 36, 15, 0.75)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Tiny magnification stamp pill at bottom of bezel
    ctx.fillStyle = '#251a10';
    ctx.strokeStyle = '#e5be72';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.roundRect(cx - 20, cy + r - 6, 40, 15, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f8e6bd';
    ctx.font = '700 9.5px "Consolas", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${LOUPE_ZOOM.toFixed(1)}×`, cx, cy + r + 1.8);

    ctx.restore();
  }

  function renderPanel(ctx, offscreen, state, effects, nowSec) {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.drawImage(offscreen, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    drawAmbientMotes(ctx, nowSec);
    renderEffectsOnPanel(ctx, state, effects, nowSec);

    if (isLoupeActive(state) && state.status === 'playing') {
      drawBrassLoupe(ctx, offscreen, state.cursor);
    } else if (state.status === 'playing') {
      drawSyncCrosshair(ctx, state.cursor);
    }
    ctx.restore();
  }

  return {
    invalidateCache() {
      cacheSignature = '';
    },
    render(state, effects, nowSec) {
      ensurePlateCache(state);
      renderPanel(leftCtx, offLeft, state, effects, nowSec);
      renderPanel(rightCtx, offRight, state, effects, nowSec);
    },
  };
}
