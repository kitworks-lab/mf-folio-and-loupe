import {
  INK,
  drawPlateBorder,
  drawSoftShadow,
  drawWindowBeam,
  drawWoodGrain,
} from './palette.js';

export const glasshousePlate = {
  id: 'glasshouse',
  roman: 'III',
  title: 'Glasshouse of Curiosities',
  tier: 'Curator',
  activeCount: 10,
  timeLimit: 130,
  differences: [
    { id: 'dome_bird', label: 'Perched Songbird', x: 126, y: 94, radius: 28, category: 'creature', quadrant: 'TL' },
    { id: 'hanging_lantern', label: 'Stained Lantern', x: 242, y: 128, radius: 30, category: 'light', quadrant: 'TL' },
    { id: 'fern_basket', label: 'Hanging Basket', x: 74, y: 214, radius: 28, category: 'flora', quadrant: 'TL' },
    { id: 'dome_sun', label: 'Conservatory Sky', x: 476, y: 84, radius: 28, category: 'sky', quadrant: 'TR' },
    { id: 'specimen_jars', label: 'Specimen Jars', x: 514, y: 204, radius: 30, category: 'curio', quadrant: 'TR' },
    { id: 'orchid_trellis', label: 'Climbing Orchids', x: 368, y: 178, radius: 28, category: 'flora', quadrant: 'TR' },
    { id: 'garden_sundial', label: 'Stone Sundial', x: 92, y: 344, radius: 30, category: 'statue', quadrant: 'BL' },
    { id: 'koi_pond', label: 'Stone Koi Pond', x: 216, y: 434, radius: 34, category: 'water', quadrant: 'BL' },
    { id: 'pond_frog', label: 'Pond Rim Curio', x: 86, y: 456, radius: 26, category: 'creature', quadrant: 'BL' },
    { id: 'watering_can', label: 'Watering Can', x: 352, y: 348, radius: 30, category: 'tool', quadrant: 'BR' },
    { id: 'seed_packets', label: 'Seed Packets', x: 504, y: 336, radius: 30, category: 'paper', quadrant: 'BR' },
    { id: 'pruning_shears', label: 'Pruning Bench', x: 446, y: 456, radius: 30, category: 'tool', quadrant: 'BR' },
  ],

  render(ctx, diffSet) {
    const has = (id) => diffSet.has(id);

    // 1. Sun-drenched Victorian glass conservatory dome
    const sky = ctx.createLinearGradient(0, 0, 0, 290);
    sky.addColorStop(0, '#99c4b8');
    sky.addColorStop(0.55, '#dcebd4');
    sky.addColorStop(1, '#f4ebd0');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 600, 310);

    // DIFF #4: dome_sun (476, 84)
    ctx.save();
    if (has('dome_sun')) {
      // Soft cloud band + large golden swallowtail butterfly
      ctx.fillStyle = 'rgba(255, 252, 244, 0.85)';
      ctx.beginPath();
      ctx.ellipse(474, 80, 34, 12, 0, 0, Math.PI * 2);
      ctx.ellipse(494, 86, 22, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // Swallowtail butterfly
      ctx.fillStyle = '#e89d2c';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(468, 84, 10, 7, -0.4, 0, Math.PI * 2);
      ctx.ellipse(484, 84, 10, 7, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Warm morning sun disc with soft halo
      const sg = ctx.createRadialGradient(476, 84, 8, 476, 84, 34);
      sg.addColorStop(0, '#fff2b0');
      sg.addColorStop(0.5, 'rgba(255, 222, 124, 0.55)');
      sg.addColorStop(1, 'rgba(255, 222, 124, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(476, 84, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffe585';
      ctx.beginPath();
      ctx.arc(476, 84, 16, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Lush botanical palm & monstera frond silhouettes with layered veining behind glass
    for (const [px, py, s] of [
      [84, 240, 1.1],
      [210, 232, 0.95],
      [340, 248, 1.15],
      [536, 240, 1.05],
    ]) {
      for (let i = -3; i <= 3; i++) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(i * 0.38);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(46, 98, 70, 0.38)' : 'rgba(66, 124, 88, 0.28)';
        ctx.beginPath();
        ctx.ellipse(0, -48 * s, 11 * s, 46 * s, 0, 0, Math.PI * 2);
        ctx.fill();

        // Delicate botanical frond midrib & lateral veining
        ctx.strokeStyle = 'rgba(186, 224, 186, 0.32)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -6 * s);
        ctx.lineTo(0, -88 * s);
        for (let v = -24; v >= -74; v -= 16) {
          ctx.moveTo(0, v * s);
          ctx.lineTo(-7 * s, (v - 7) * s);
          ctx.moveTo(0, v * s);
          ctx.lineTo(7 * s, (v - 7) * s);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    // Curved wrought-iron dome ribs
    ctx.strokeStyle = '#334d44';
    ctx.lineWidth = 3.5;
    for (const rx of [140, 300, 460]) {
      ctx.beginPath();
      ctx.arc(rx, 240, 210, Math.PI, 0);
      ctx.stroke();
    }
    ctx.lineWidth = 1.3;
    for (let y = 44; y <= 240; y += 38) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(600, y);
      ctx.stroke();
    }

    // Trailing ivy tendrils draping along the wrought-iron conservatory arch ribs
    ctx.save();
    const ivyRibs = [
      { cx: 140, aStart: Math.PI * 1.08, aEnd: Math.PI * 1.48 },
      { cx: 300, aStart: Math.PI * 1.18, aEnd: Math.PI * 1.62 },
      { cx: 460, aStart: Math.PI * 1.48, aEnd: Math.PI * 1.88 },
    ];
    for (const rib of ivyRibs) {
      ctx.strokeStyle = '#245c3c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rib.cx, 240, 208, rib.aStart, rib.aEnd);
      ctx.stroke();

      for (let t = 0; t <= 6; t++) {
        const a = rib.aStart + ((rib.aEnd - rib.aStart) * t) / 6;
        const ix = rib.cx + Math.cos(a) * 207;
        const iy = 240 + Math.sin(a) * 207;
        ctx.fillStyle = t % 2 === 0 ? '#2f7a4e' : '#3d8f5d';
        ctx.beginPath();
        ctx.ellipse(ix + (t % 2 === 0 ? -5 : 5), iy + 4, 4.6, 2.8, a + 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Warm sunlit rays angling through the curved glass conservatory panes
    drawWindowBeam(ctx, 415, 24, 545, 24, 340, 476, 152, 476, 'rgba(255, 245, 198, 0.24)', 'rgba(255, 245, 198, 0)');
    drawWindowBeam(ctx, 275, 22, 365, 22, 190, 442, 68, 442, 'rgba(255, 242, 194, 0.16)', 'rgba(255, 242, 194, 0)');
    drawWindowBeam(ctx, 520, 44, 594, 44, 548, 424, 416, 424, 'rgba(255, 244, 196, 0.16)', 'rgba(255, 244, 196, 0)');

    // Brick & flagstone conservatory floor
    ctx.fillStyle = '#b99c7c';
    ctx.fillRect(0, 296, 600, 224);
    ctx.strokeStyle = 'rgba(68, 48, 32, 0.25)';
    ctx.lineWidth = 1;
    for (let y = 314; y < 520; y += 26) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(600, y);
      ctx.stroke();
      const offset = ((y / 26) % 2) * 32;
      for (let x = offset; x < 600; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + 26);
        ctx.stroke();
      }
    }

    // Left iron conservatory pillar
    ctx.fillStyle = '#2d473e';
    ctx.fillRect(46, 0, 14, 320);
    ctx.fillRect(360, 0, 14, 320);

    // 2. DIFF #1: dome_bird (126, 94) perched on wrought-iron arch
    ctx.save();
    ctx.strokeStyle = '#334d44';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(90, 108);
    ctx.lineTo(164, 108);
    ctx.stroke();

    ctx.translate(126, 94);
    if (has('dome_bird')) ctx.scale(-1, 1);

    // Bird body (blue finch vs crimson cardinal)
    ctx.fillStyle = has('dome_bird') ? '#cc3226' : '#3a6ea5';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, 3, 14, 9, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tail
    ctx.beginPath();
    ctx.moveTo(-12, 5);
    ctx.lineTo(-24, 12);
    ctx.lineTo(-18, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Head & crest
    ctx.beginPath();
    ctx.arc(10, -4, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (has('dome_bird')) {
      ctx.beginPath();
      ctx.moveTo(7, -10);
      ctx.lineTo(4, -18);
      ctx.lineTo(13, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Beak + golden breast
    ctx.fillStyle = '#f2b838';
    ctx.beginPath();
    ctx.moveTo(16, -5);
    ctx.lineTo(23, -3);
    ctx.lineTo(16, -1);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 3. DIFF #2: hanging_lantern (242, 128)
    ctx.save();
    ctx.strokeStyle = '#332a20';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(242, 0);
    ctx.lineTo(242, 98);
    ctx.stroke();

    // Stained-glass body
    ctx.fillStyle = has('hanging_lantern') ? '#c43a4b' : '#e6a83c';
    ctx.strokeStyle = '#2d241b';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(222, 108);
    ctx.lineTo(262, 108);
    ctx.lineTo(254, 150);
    ctx.lineTo(230, 150);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Center diamond stained panel
    ctx.fillStyle = has('hanging_lantern') ? '#3569a6' : '#328c68';
    ctx.beginPath();
    ctx.moveTo(242, 114);
    ctx.lineTo(252, 129);
    ctx.lineTo(242, 144);
    ctx.lineTo(232, 129);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cap
    ctx.fillStyle = '#3d4f47';
    ctx.beginPath();
    ctx.moveTo(216, 108);
    ctx.lineTo(242, 94);
    ctx.lineTo(268, 108);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Hanging brass tassel (altered only)
    if (has('hanging_lantern')) {
      ctx.strokeStyle = '#e5be6c';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(242, 150);
      ctx.lineTo(242, 166);
      ctx.stroke();
      ctx.fillStyle = '#f2cc74';
      ctx.beginPath();
      ctx.arc(242, 168, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 4. DIFF #3: fern_basket (74, 214)
    ctx.save();
    ctx.strokeStyle = '#6c5136';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(74, 174);
    ctx.lineTo(54, 214);
    ctx.moveTo(74, 174);
    ctx.lineTo(94, 214);
    ctx.stroke();

    // Terracotta hanging bowl with collared rim & sunlit highlight
    ctx.fillStyle = '#ba5f3a';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(74, 214, 21, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#d3764d';
    ctx.fillRect(51, 212, 46, 5);
    ctx.strokeRect(51, 212, 46, 5);
    ctx.strokeStyle = 'rgba(255, 234, 205, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(55, 214);
    ctx.lineTo(78, 214);
    ctx.stroke();

    // Lush fern fronds with central midrib veining
    for (let i = -3; i <= 3; i++) {
      ctx.save();
      ctx.translate(74 + i * 5, 212);
      ctx.rotate(i * 0.35);
      ctx.fillStyle = i % 2 === 0 ? '#2d734b' : '#398a5b';
      ctx.beginPath();
      ctx.ellipse(0, -14, 5, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(196, 238, 196, 0.55)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(0, -1);
      ctx.lineTo(0, -27);
      ctx.stroke();
      ctx.restore();
    }

    // Blooms (3 white vs 5 bright marigold)
    const blooms = has('fern_basket')
      ? [
          [56, 204],
          [66, 196],
          [74, 206],
          [84, 196],
          [92, 206],
        ]
      : [
          [62, 202],
          [74, 195],
          [86, 202],
        ];
    ctx.fillStyle = has('fern_basket') ? '#f5a623' : '#fff8e8';
    for (const [bx, by] of blooms) {
      ctx.beginPath();
      ctx.arc(bx, by, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
    ctx.restore();

    // 5. DIFF #6: orchid_trellis (368, 178)
    ctx.save();
    ctx.strokeStyle = '#2b6b46';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(366, 270);
    ctx.bezierCurveTo(346, 224, 388, 186, 366, 134);
    ctx.stroke();

    const orchidPts = [
      [356, 156],
      [376, 170],
      [358, 192],
      [378, 204],
    ];
    for (const [ox, oy] of orchidPts) {
      ctx.fillStyle = has('orchid_trellis') ? '#8748a8' : '#cf3848';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      for (let p = 0; p < 5; p++) {
        const a = (p * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.ellipse(ox + Math.cos(a) * 5.5, oy + Math.sin(a) * 5.5, 4.8, 3.2, a, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = '#f5d264';
      ctx.beginPath();
      ctx.arc(ox, oy, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    if (has('orchid_trellis')) {
      ctx.fillStyle = '#e5be6c';
      ctx.fillRect(382, 174, 14, 10);
      ctx.strokeStyle = INK;
      ctx.strokeRect(382, 174, 14, 10);
    }
    ctx.restore();

    // 6. DIFF #5: specimen_jars (514, 204) — High wooden shelf with glass bell-jars
    ctx.save();
    // Wrought-iron shelf brackets
    ctx.strokeStyle = '#334d44';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(454, 240);
    ctx.lineTo(454, 256);
    ctx.lineTo(470, 240);
    ctx.moveTo(558, 240);
    ctx.lineTo(558, 256);
    ctx.lineTo(542, 240);
    ctx.stroke();

    drawWoodGrain(ctx, 438, 228, 136, 12, '#7d5434', '#563720', 2);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(438, 228, 136, 12);
    ctx.fillStyle = 'rgba(255, 232, 195, 0.22)';
    ctx.fillRect(440, 229.5, 132, 2.5);

    // Small static amber herbarium vial on left edge of shelf
    ctx.fillStyle = '#a86b28';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(448, 206, 14, 22, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#efe2c2';
    ctx.fillRect(450, 213, 10, 8);
    ctx.fillStyle = '#6c472a';
    ctx.fillRect(452, 201, 6, 5);
    ctx.strokeRect(452, 201, 6, 5);

    const drawBellJar = (jx, jy, specimenColor, isBeetle) => {
      // Wooden base
      ctx.fillStyle = '#4a2e1a';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.3;
      ctx.fillRect(jx - 18, jy + 17, 36, 7);
      ctx.strokeRect(jx - 18, jy + 17, 36, 7);

      // Specimen inside
      if (isBeetle) {
        ctx.fillStyle = specimenColor;
        ctx.beginPath();
        ctx.ellipse(jx, jy + 3, 8.5, 11.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = specimenColor;
        ctx.beginPath();
        ctx.ellipse(jx - 7.5, jy - 1, 8.5, 6.8, -0.3, 0, Math.PI * 2);
        ctx.ellipse(jx + 7.5, jy - 1, 8.5, 6.8, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Glass dome
      ctx.fillStyle = 'rgba(230, 246, 244, 0.28)';
      ctx.strokeStyle = '#3b4e4c';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(jx, jy - 6, 16.5, Math.PI, 0);
      ctx.lineTo(jx + 16.5, jy + 17);
      ctx.lineTo(jx - 16.5, jy + 17);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Glass glint
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.68)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(jx - 10.5, jy - 8);
      ctx.lineTo(jx - 10.5, jy + 9);
      ctx.stroke();
    };

    drawBellJar(494, 204, has('specimen_jars') ? '#d4442a' : '#2d8cd6', false);
    drawBellJar(534, 204, has('specimen_jars') ? '#269c64' : '#d6a434', true);
    ctx.restore();

    // 7. DIFF #7: garden_sundial (92, 344)
    ctx.save();
    drawSoftShadow(ctx, 92, 404, 34, 10, 0.34);

    // Stone pedestal
    ctx.fillStyle = '#cfc5b4';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.fillRect(74, 346, 36, 54);
    ctx.strokeRect(74, 346, 36, 54);
    ctx.fillRect(66, 394, 52, 12);
    ctx.strokeRect(66, 394, 52, 12);

    // Sundial plate
    ctx.fillStyle = '#dfd5c3';
    ctx.beginPath();
    ctx.ellipse(92, 346, 28, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Bronze gnomon (angled right vs left)
    ctx.fillStyle = '#9c7838';
    ctx.beginPath();
    if (has('garden_sundial')) {
      ctx.moveTo(92, 346);
      ctx.lineTo(74, 318);
      ctx.lineTo(96, 342);
    } else {
      ctx.moveTo(92, 346);
      ctx.lineTo(112, 318);
      ctx.lineTo(88, 342);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (has('garden_sundial')) {
      // Carved golden sun emblem + snail on base
      ctx.fillStyle = '#d49a35';
      ctx.beginPath();
      ctx.arc(92, 372, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Ivy vine wrapping pedestal
      ctx.strokeStyle = '#2c6e46';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(74, 392);
      ctx.bezierCurveTo(106, 380, 72, 364, 106, 354);
      ctx.stroke();
    }
    ctx.restore();

    // 8. Stone Koi Pond (DIFF #8 koi_pond at 216,434 & DIFF #9 pond_frog at 86,456)
    ctx.save();
    drawSoftShadow(ctx, 212, 444, 122, 54, 0.3);

    // Carved stone pond rim with subtle sunlit bevel
    ctx.fillStyle = '#cdc3b2';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(212, 438, 114, 50, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 248, 232, 0.45)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(212, 436, 108, 45, 0, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();

    // Pond water
    const waterGrad = ctx.createRadialGradient(204, 430, 12, 212, 438, 102);
    waterGrad.addColorStop(0, '#3a8482');
    waterGrad.addColorStop(1, '#1d4c52');
    ctx.fillStyle = waterGrad;
    ctx.beginPath();
    ctx.ellipse(212, 438, 100, 40, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Shimmering water ripple highlights & sunlight glints
    ctx.strokeStyle = 'rgba(214, 246, 238, 0.36)';
    ctx.lineWidth = 1.2;
    for (const [rx, ry, rw, rh] of [
      [188, 422, 24, 6],
      [234, 436, 28, 7],
      [178, 456, 22, 5.5],
      [252, 424, 16, 4.5],
    ]) {
      ctx.beginPath();
      ctx.ellipse(rx, ry, rw, rh, 0, 0.2, Math.PI * 0.92);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255, 252, 230, 0.48)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(186, 412);
    ctx.lineTo(206, 412);
    ctx.moveTo(222, 464);
    ctx.lineTo(246, 464);
    ctx.stroke();

    // Lilypads
    ctx.fillStyle = '#3b8c58';
    for (const [lx, ly, lr] of [
      [158, 432, 16],
      [266, 444, 18],
      [234, 412, 13],
    ]) {
      ctx.beginPath();
      ctx.arc(lx, ly, lr, 0.25, Math.PI * 2 - 0.1);
      ctx.lineTo(lx, ly);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Lotus blossoms (2 pink vs 1 white)
    const drawLotus = (lx, ly, col) => {
      ctx.fillStyle = col;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.ellipse(lx + i * 3.5, ly - Math.abs(i), 4, 8, i * 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    };
    drawLotus(158, 428, has('koi_pond') ? '#fff9ee' : '#e86f8c');
    if (!has('koi_pond')) {
      drawLotus(266, 440, '#e86f8c');
    }

    // Koi fish (2 swimming right vs 3 swimming left with golden koi)
    const drawKoi = (kx, ky, col, dir = 1) => {
      ctx.save();
      ctx.translate(kx, ky);
      ctx.scale(dir, 1);
      ctx.fillStyle = col;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-12, 0);
      ctx.lineTo(-20, -6);
      ctx.lineTo(-20, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    const koiDir = has('koi_pond') ? -1 : 1;
    drawKoi(206, 430, '#e85a2a', koiDir);
    drawKoi(228, 452, '#f5eee2', koiDir);
    if (has('koi_pond')) {
      drawKoi(196, 454, '#f5c238', -1);
    }

    // DIFF #9: pond_frog (86, 456)
    ctx.save();
    drawSoftShadow(ctx, 86, 468, 22, 8, 0.3);
    if (has('pond_frog')) {
      // Painted red-and-white toadstool cluster
      for (const [mx, my, mr] of [
        [78, 458, 12],
        [96, 462, 9],
      ]) {
        ctx.fillStyle = '#f2e8d4';
        ctx.fillRect(mx - 4, my, 8, 12);
        ctx.strokeRect(mx - 4, my, 8, 12);
        ctx.fillStyle = '#cf3426';
        ctx.beginPath();
        ctx.arc(mx, my, mr, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fff9ee';
        ctx.beginPath();
        ctx.arc(mx - 3, my - 5, 2.2, 0, Math.PI * 2);
        ctx.arc(mx + 4, my - 4, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Green frog perched on mossy stone
      ctx.fillStyle = '#3f8c46';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(86, 460, 14, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(78, 450, 4.5, 0, Math.PI * 2);
      ctx.arc(92, 450, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f8e68c';
      ctx.beginPath();
      ctx.arc(78, 450, 2, 0, Math.PI * 2);
      ctx.arc(92, 450, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.restore();

    // 9. Wooden Potting Workbench (right half foreground) with woodgrain & bevel highlights
    drawWoodGrain(ctx, 316, 366, 268, 18, '#8d603b', '#5e3d23', 4);
    ctx.fillStyle = 'rgba(255, 234, 198, 0.24)';
    ctx.fillRect(318, 367.5, 264, 3);
    ctx.strokeStyle = 'rgba(42, 24, 12, 0.35)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(324, 374);
    ctx.quadraticCurveTo(410, 371, 496, 375);
    ctx.moveTo(360, 380);
    ctx.quadraticCurveTo(465, 378, 574, 381);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(316, 366, 268, 18);

    // Bench legs, iron braces & lower shelf with woodgrain
    ctx.fillStyle = '#5c3c22';
    ctx.fillRect(332, 384, 14, 118);
    ctx.strokeRect(332, 384, 14, 118);
    ctx.fillRect(556, 384, 14, 118);
    ctx.strokeRect(556, 384, 14, 118);
    ctx.strokeStyle = '#334d44';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(346, 404);
    ctx.lineTo(366, 384);
    ctx.moveTo(556, 404);
    ctx.lineTo(536, 384);
    ctx.stroke();

    drawWoodGrain(ctx, 332, 466, 238, 14, '#7d5433', '#4f331d', 3);
    ctx.fillStyle = 'rgba(255, 232, 196, 0.2)';
    ctx.fillRect(334, 467.5, 234, 2.5);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(332, 466, 238, 14);

    // DIFF #10: watering_can (352, 348)
    ctx.save();
    ctx.translate(352, 348);
    if (has('watering_can')) ctx.scale(-1, 1);

    const canGrad = ctx.createLinearGradient(-18, -16, 18, 18);
    if (has('watering_can')) {
      canGrad.addColorStop(0, '#55a68e');
      canGrad.addColorStop(1, '#266150');
    } else {
      canGrad.addColorStop(0, '#e69b5a');
      canGrad.addColorStop(1, '#9c4e24');
    }
    ctx.fillStyle = canGrad;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-16, -14, 32, 32, 4);
    ctx.fill();
    ctx.stroke();

    // Spout
    ctx.beginPath();
    ctx.moveTo(-16, 8);
    ctx.lineTo(-36, -10);
    ctx.lineTo(-32, -15);
    ctx.lineTo(-16, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Brass nozzle rose
    ctx.fillStyle = '#e5be6c';
    ctx.beginPath();
    ctx.ellipse(-36, -13, 4, 7, -0.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Loop handle
    ctx.strokeStyle = has('watering_can') ? '#387d68' : '#b86234';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(16, 2, 11, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();
    ctx.restore();

    // DIFF #11: seed_packets (504, 336) + terracotta pots
    ctx.save();
    // Terracotta pot (plain vs cobalt striped) with sculpted collared rim & highlight
    ctx.fillStyle = has('seed_packets') ? '#2e6291' : '#c6643c';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(432, 328);
    ctx.lineTo(466, 328);
    ctx.lineTo(460, 366);
    ctx.lineTo(438, 366);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Collared rim & warm sunlit terracotta specular highlight
    ctx.fillStyle = has('seed_packets') ? '#3c77ac' : '#da784e';
    ctx.fillRect(429, 325, 40, 6);
    ctx.strokeRect(429, 325, 40, 6);
    ctx.strokeStyle = 'rgba(255, 238, 210, 0.5)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(433, 327.2);
    ctx.lineTo(454, 327.2);
    ctx.stroke();

    if (has('seed_packets')) {
      ctx.fillStyle = '#f2e6ce';
      ctx.fillRect(435, 342, 28, 6);
    }

    // Plant sprout in pot
    ctx.fillStyle = '#388754';
    ctx.beginPath();
    ctx.ellipse(442, 316, 7, 13, -0.4, 0, Math.PI * 2);
    ctx.ellipse(456, 316, 7, 13, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Seed packets (3 vs 2 with different colors/labels)
    const packets = has('seed_packets')
      ? [
          [488, 322, '#6a4ea0', 'IRIS'],
          [522, 322, '#3d8a64', 'SAGE'],
        ]
      : [
          [482, 322, '#d44842', 'ROSE'],
          [508, 322, '#e6b43c', 'LILY'],
          [534, 322, '#3d8a64', 'MINT'],
        ];
    for (const [px, py, pcol, label] of packets) {
      ctx.fillStyle = '#f6ecd6';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.fillRect(px, py, 24, 36);
      ctx.strokeRect(px, py, 24, 36);
      ctx.fillStyle = pcol;
      ctx.beginPath();
      ctx.arc(px + 12, py + 15, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = INK;
      ctx.font = '700 7px "Consolas", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, px + 12, py + 31);
    }
    ctx.restore();

    // DIFF #12: pruning_shears (444, 456) on lower bench shelf
    ctx.save();
    // Pruning shears (brass handles vs crimson handles)
    ctx.strokeStyle = '#cdd4dc';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(418, 458);
    ctx.lineTo(444, 444);
    ctx.moveTo(418, 448);
    ctx.lineTo(444, 462);
    ctx.stroke();

    ctx.strokeStyle = has('pruning_shears') ? '#c93822' : '#d6ab56';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(444, 450);
    ctx.lineTo(470, 440);
    ctx.moveTo(444, 456);
    ctx.lineTo(470, 464);
    ctx.stroke();

    if (has('pruning_shears')) {
      // Coiled green hose beside shears
      ctx.strokeStyle = '#2d8258';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(508, 448, 16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(508, 448, 9, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // Twine spool
      ctx.fillStyle = '#c9a672';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.3;
      ctx.fillRect(496, 434, 24, 30);
      ctx.strokeRect(496, 434, 24, 30);
      ctx.fillStyle = '#6c472a';
      ctx.fillRect(492, 432, 32, 5);
      ctx.fillRect(492, 461, 32, 5);
    }
    ctx.restore();

    drawPlateBorder(ctx, 600, 520);
  },
};
