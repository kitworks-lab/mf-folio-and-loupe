import { createRng } from '../random.js';

export const INK = '#241a13';

/**
 * Generates a subtle cached archival rag-paper grain canvas overlaid at low alpha
 * so illustrations feel printed on warm museum stock.
 */
export function createPaperGrainCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const rng = createRng(1889);

  for (let i = 0; i < 2400; i++) {
    const x = rng() * width;
    const y = rng() * height;
    const warm = rng() > 0.45;
    ctx.fillStyle = warm ? 'rgba(255, 245, 224, 0.16)' : 'rgba(42, 28, 18, 0.12)';
    ctx.fillRect(x, y, 1 + rng() * 1.6, 1 + rng() * 1.2);
  }

  // Subtle horizontal laid-paper fibers
  ctx.strokeStyle = 'rgba(130, 102, 70, 0.08)';
  ctx.lineWidth = 0.7;
  for (let y = 4; y < height; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Gentle vignette around plate edges
  const vig = ctx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    Math.min(width, height) * 0.36,
    width * 0.5,
    height * 0.5,
    width * 0.66,
  );
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(34, 22, 14, 0.24)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);

  return canvas;
}

export function drawSoftShadow(ctx, x, y, rx, ry, alpha = 0.3) {
  ctx.save();
  const grad = ctx.createRadialGradient(x, y, rx * 0.12, x, y, rx);
  grad.addColorStop(0, `rgba(18, 12, 8, ${alpha})`);
  grad.addColorStop(1, 'rgba(18, 12, 8, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawWoodGrain(ctx, x, y, w, h, baseA, baseB, plankCount = 5) {
  ctx.save();
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, baseA);
  grad.addColorStop(1, baseB);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);

  ctx.strokeStyle = 'rgba(26, 15, 8, 0.22)';
  ctx.lineWidth = 1;
  const step = h / Math.max(1, plankCount);
  for (let i = 1; i < plankCount; i++) {
    const py = y + i * step;
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + w, py);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(255, 226, 182, 0.08)';
  for (let i = 0; i < plankCount * 3; i++) {
    const gy = y + ((i * 19.3) % h);
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.bezierCurveTo(x + w * 0.33, gy + 2.5, x + w * 0.66, gy - 2.5, x + w, gy);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawWindowBeam(ctx, x1, y1, x2, y2, x3, y3, x4, y4, colorTop, colorBot) {
  ctx.save();
  const grad = ctx.createLinearGradient(x1, y1, x3, y3);
  grad.addColorStop(0, colorTop);
  grad.addColorStop(1, colorBot);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.lineTo(x4, y4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawBrassFrame(ctx, x, y, w, h, fill = '#f4ead2') {
  ctx.save();
  ctx.fillStyle = '#3a291a';
  ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
  const frameGrad = ctx.createLinearGradient(x, y, x + w, y + h);
  frameGrad.addColorStop(0, '#e8c474');
  frameGrad.addColorStop(0.5, '#a87d35');
  frameGrad.addColorStop(1, '#dfc074');
  ctx.fillStyle = frameGrad;
  ctx.fillRect(x - 1.5, y - 1.5, w + 3, h + 3);
  ctx.fillStyle = fill;
  ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.1;
  ctx.strokeRect(x - 3, y - 3, w + 6, h + 6);
  ctx.restore();
}

export function drawBookSpine(ctx, x, y, w, h, color, accent = '#e0be72', bands = 2) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.fillRect(x + 1, y, Math.max(2, w * 0.22), h);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
  ctx.fillRect(x + w - Math.max(2, w * 0.2), y, Math.max(2, w * 0.2), h);

  ctx.fillStyle = accent;
  for (let i = 1; i <= bands; i++) {
    const by = y + (h * i) / (bands + 1);
    ctx.fillRect(x + 1.5, by, w - 3, 2);
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, w, h);
  ctx.restore();
}

export function drawSteamCurl(ctx, x, y, height = 26, color = 'rgba(248, 240, 224, 0.72)') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x - 7, y - height * 0.35, x + 7, y - height * 0.65, x - 2, y - height);
  ctx.stroke();
  ctx.restore();
}

export function drawWaxSeal(ctx, x, y, r = 9, color = '#c93822') {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12;
    const rr = r + (i % 2 === 0 ? 1.3 : -0.6);
    const px = x + Math.cos(a) * rr;
    const py = y + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#6f180b';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 228, 190, 0.6)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.56, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawGear(ctx, x, y, radius, teeth = 10, fill = '#d6ab56', holeRatio = 0.34) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.1;

  ctx.beginPath();
  const outer = radius;
  const inner = radius * 0.78;
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i * Math.PI) / teeth;
    const r = i % 2 === 0 ? outer : inner;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#33251a';
  ctx.beginPath();
  ctx.arc(0, 0, radius * holeRatio, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function drawSleepingCat(ctx, x, y, coatColor = '#b7622c', stripeColor = '#5e2c12', collarColor = '#c83d28', tailUp = false) {
  ctx.save();
  ctx.translate(x, y);

  // Curled body
  ctx.fillStyle = coatColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(0, 4, 28, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Stripes on back
  ctx.strokeStyle = stripeColor;
  ctx.lineWidth = 2.4;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.arc(i * 9 - 2, 1, 7, -Math.PI * 0.7, -Math.PI * 0.25);
    ctx.stroke();
  }

  // Tail
  ctx.strokeStyle = coatColor;
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (tailUp) {
    ctx.moveTo(22, 6);
    ctx.bezierCurveTo(36, -4, 34, -22, 22, -20);
  } else {
    ctx.moveTo(22, 8);
    ctx.bezierCurveTo(32, 16, 18, 22, 6, 18);
  }
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Head
  ctx.fillStyle = coatColor;
  ctx.beginPath();
  ctx.arc(-18, -2, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Ears
  ctx.beginPath();
  ctx.moveTo(-27, -10);
  ctx.lineTo(-24, -22);
  ctx.lineTo(-16, -13);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-14, -13);
  ctx.lineTo(-9, -22);
  ctx.lineTo(-6, -10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Collar + bell
  if (collarColor) {
    ctx.strokeStyle = collarColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-14, 4, 10, 0.2, 1.35);
    ctx.stroke();
    ctx.fillStyle = '#f2cc6c';
    ctx.beginPath();
    ctx.arc(-10, 12, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  // Sleeping eyes & tiny pink nose
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(-22, -2, 2.6, 0.2, Math.PI - 0.2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-14, -2, 2.6, 0.2, Math.PI - 0.2);
  ctx.stroke();

  ctx.fillStyle = '#df8d84';
  ctx.beginPath();
  ctx.arc(-18, 2.5, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawArchPath(ctx, x, y, w, h) {
  const r = w / 2;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + r);
  ctx.arc(x + r, y + r, r, Math.PI, 0, false);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
}

export function drawPlateBorder(ctx, width, height) {
  ctx.save();
  ctx.strokeStyle = 'rgba(42, 29, 18, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, width - 2, height - 2);
  ctx.strokeStyle = 'rgba(232, 198, 124, 0.45)';
  ctx.lineWidth = 1;
  ctx.strokeRect(4, 4, width - 8, height - 8);
  ctx.restore();
}
