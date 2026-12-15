import {
  INK,
  drawArchPath,
  drawBookSpine,
  drawBrassFrame,
  drawGear,
  drawPlateBorder,
  drawSleepingCat,
  drawSoftShadow,
  drawSteamCurl,
  drawWaxSeal,
  drawWindowBeam,
  drawWoodGrain,
} from './palette.js';

export const horologistPlate = {
  id: 'horologist',
  roman: 'I',
  title: "The Horologist's Atelier",
  tier: 'Apprentice',
  activeCount: 8,
  timeLimit: 120,
  differences: [
    { id: 'moon_phase', label: 'Window Moon', x: 95, y: 92, radius: 28, category: 'sky', quadrant: 'TL' },
    { id: 'window_lantern', label: 'Porch Lantern', x: 168, y: 174, radius: 26, category: 'light', quadrant: 'TL' },
    { id: 'barometer_needle', label: 'Brass Barometer', x: 256, y: 118, radius: 28, category: 'instrument', quadrant: 'TL' },
    { id: 'wall_clock', label: 'Wall Clock', x: 368, y: 108, radius: 32, category: 'clock', quadrant: 'TR' },
    { id: 'clock_pendulum', label: 'Pendulum Disc', x: 368, y: 212, radius: 28, category: 'clock', quadrant: 'TR' },
    { id: 'gear_blueprint', label: 'Gear Blueprint', x: 506, y: 134, radius: 30, category: 'paper', quadrant: 'TR' },
    { id: 'banker_lamp', label: "Banker's Lamp", x: 96, y: 314, radius: 32, category: 'light', quadrant: 'BL' },
    { id: 'pocket_watch', label: 'Pocket Watch', x: 214, y: 382, radius: 30, category: 'clock', quadrant: 'BL' },
    { id: 'teacup_steam', label: 'Porcelain Teacup', x: 94, y: 444, radius: 30, category: 'prop', quadrant: 'BL' },
    { id: 'inkwell_quill', label: 'Inkwell & Quill', x: 342, y: 364, radius: 28, category: 'prop', quadrant: 'BR' },
    { id: 'atelier_cat', label: 'Atelier Cat', x: 486, y: 442, radius: 34, category: 'creature', quadrant: 'BR' },
    { id: 'apothecary_bottles', label: 'Oil Bottles', x: 516, y: 298, radius: 30, category: 'prop', quadrant: 'BR' },
  ],

  render(ctx, diffSet) {
    const has = (id) => diffSet.has(id);

    // 1. Warm paneled oak study wall backdrop
    drawWoodGrain(ctx, 0, 0, 600, 325, '#4c3525', '#322217', 7);

    // Crown cornice trim along top wall
    ctx.fillStyle = '#2c1d13';
    ctx.fillRect(0, 0, 600, 10);
    ctx.fillStyle = '#6f4e34';
    ctx.fillRect(0, 9, 600, 2.5);

    // Architectural wainscoting recessed panels & molding rails
    ctx.strokeStyle = 'rgba(20, 12, 7, 0.28)';
    ctx.lineWidth = 1.2;
    for (let x = 32; x < 600; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 12);
      ctx.lineTo(x, 294);
      ctx.stroke();

      // Recessed wainscot beveled panel box between stiles
      if (x + 56 < 600) {
        ctx.strokeStyle = 'rgba(20, 12, 7, 0.34)';
        ctx.strokeRect(x + 8, 22, 48, 258);
        ctx.strokeStyle = 'rgba(245, 212, 162, 0.09)';
        ctx.strokeRect(x + 10, 24, 44, 254);
        ctx.strokeStyle = 'rgba(20, 12, 7, 0.28)';
      }
    }

    // Wainscot chair rail molding
    ctx.fillStyle = '#2a1c13';
    ctx.fillRect(0, 292, 600, 14);
    ctx.fillStyle = '#7c583b';
    ctx.fillRect(0, 293, 600, 3);
    ctx.fillStyle = 'rgba(246, 216, 166, 0.18)';
    ctx.fillRect(0, 293, 600, 1);

    // Soft ambient corner vignetting on oak walls
    ctx.save();
    const wallVig = ctx.createRadialGradient(300, 170, 120, 300, 170, 360);
    wallVig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    wallVig.addColorStop(1, 'rgba(18, 10, 6, 0.38)');
    ctx.fillStyle = wallVig;
    ctx.fillRect(0, 0, 600, 306);
    ctx.restore();

    // 2. Arched Twilight Leaded Window (left wall)
    ctx.save();
    drawArchPath(ctx, 36, 30, 162, 232);
    ctx.fillStyle = '#251a12';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#6c4d35';
    ctx.stroke();

    ctx.save();
    drawArchPath(ctx, 44, 38, 146, 218);
    ctx.clip();

    const skyGrad = ctx.createLinearGradient(0, 38, 0, 256);
    skyGrad.addColorStop(0, '#131d33');
    skyGrad.addColorStop(0.55, '#25395c');
    skyGrad.addColorStop(1, '#5d4c54');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(44, 38, 146, 218);

    // Distant twilight rooftops
    ctx.fillStyle = '#181c2b';
    ctx.beginPath();
    ctx.moveTo(44, 256);
    ctx.lineTo(44, 212);
    ctx.lineTo(74, 194);
    ctx.lineTo(104, 212);
    ctx.lineTo(126, 204);
    ctx.lineTo(154, 188);
    ctx.lineTo(190, 210);
    ctx.lineTo(190, 256);
    ctx.closePath();
    ctx.fill();

    // Warm lit attic windows on skyline
    ctx.fillStyle = '#f2bf64';
    ctx.fillRect(68, 216, 6, 8);
    ctx.fillRect(148, 210, 6, 8);
    ctx.fillRect(160, 216, 6, 8);

    // Stars
    ctx.fillStyle = '#f8ebc8';
    const stars = [
      [64, 72, 1.4],
      [138, 66, 1.6],
      [164, 96, 1.3],
      [126, 122, 1.2],
      [74, 134, 1.1],
    ];
    for (const [sx, sy, sr] of stars) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // DIFF #1: moon_phase (95, 92)
    ctx.save();
    if (has('moon_phase')) {
      // Full bright harvest moon + ringed halo + extra bright stars
      const mg = ctx.createRadialGradient(95, 92, 6, 95, 92, 26);
      mg.addColorStop(0, 'rgba(255, 224, 140, 0.72)');
      mg.addColorStop(1, 'rgba(255, 224, 140, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(95, 92, 26, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffdf88';
      ctx.beginPath();
      ctx.arc(95, 92, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(180, 126, 54, 0.35)';
      ctx.beginPath();
      ctx.arc(90, 88, 4, 0, Math.PI * 2);
      ctx.arc(101, 96, 3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Slim silver crescent moon
      ctx.fillStyle = '#f6ecc8';
      ctx.beginPath();
      ctx.arc(95, 92, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1b2a47';
      ctx.beginPath();
      ctx.arc(102, 88, 13.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // DIFF #2: window_lantern (168, 174)
    ctx.save();
    ctx.strokeStyle = '#382a1e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(168, 140);
    ctx.lineTo(168, 158);
    ctx.stroke();

    if (!has('window_lantern')) {
      const lg = ctx.createRadialGradient(168, 174, 3, 168, 174, 26);
      lg.addColorStop(0, 'rgba(255, 210, 110, 0.78)');
      lg.addColorStop(1, 'rgba(255, 210, 110, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(168, 174, 26, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = has('window_lantern') ? '#546478' : '#ffd166';
    ctx.strokeStyle = '#251a12';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(159, 161, 18, 22, 4);
    ctx.fill();
    ctx.stroke();

    // Lantern cap & base
    ctx.fillStyle = '#7f5e2c';
    ctx.beginPath();
    ctx.moveTo(156, 162);
    ctx.lineTo(168, 154);
    ctx.lineTo(180, 162);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!has('window_lantern')) {
      // Crimson lantern tassel hanging below
      ctx.strokeStyle = '#d4442a';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(168, 183);
      ctx.lineTo(168, 196);
      ctx.stroke();
      ctx.fillStyle = '#e8c472';
      ctx.beginPath();
      ctx.arc(168, 185, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Soft diagonal glass sheen across leaded panes
    drawWindowBeam(
      ctx,
      58,
      44,
      94,
      44,
      166,
      252,
      128,
      252,
      'rgba(216, 234, 255, 0.14)',
      'rgba(216, 234, 255, 0.02)',
    );

    // Leaded mullion grid
    ctx.strokeStyle = '#332419';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(117, 38);
    ctx.lineTo(117, 256);
    ctx.moveTo(44, 146);
    ctx.lineTo(190, 146);
    ctx.moveTo(44, 204);
    ctx.lineTo(190, 204);
    ctx.stroke();
    ctx.restore();

    // Moulded wooden window sill shelf + carved corbel brackets
    ctx.fillStyle = '#4e3522';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.fillRect(42, 269, 14, 14);
    ctx.strokeRect(42, 269, 14, 14);
    ctx.fillRect(178, 269, 14, 14);
    ctx.strokeRect(178, 269, 14, 14);

    ctx.fillStyle = '#755338';
    ctx.lineWidth = 1.5;
    ctx.fillRect(26, 255, 182, 15);
    ctx.strokeRect(26, 255, 182, 15);
    ctx.fillStyle = 'rgba(255, 232, 192, 0.24)';
    ctx.fillRect(28, 256.5, 178, 3);
    ctx.restore();

    // Rich diagonal twilight moonlight pouring from arched window into the atelier
    drawWindowBeam(
      ctx,
      52,
      110,
      188,
      138,
      306,
      348,
      146,
      348,
      'rgba(182, 212, 248, 0.14)',
      'rgba(182, 212, 248, 0)',
    );

    // 3. DIFF #3: barometer_needle (256, 118)
    ctx.save();
    drawSoftShadow(ctx, 258, 122, 30, 30, 0.35);
    const baroGrad = ctx.createLinearGradient(232, 92, 280, 144);
    baroGrad.addColorStop(0, '#ebd088');
    baroGrad.addColorStop(0.5, '#b68637');
    baroGrad.addColorStop(1, '#7a551c');
    ctx.fillStyle = baroGrad;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(256, 118, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f5ecd8';
    ctx.beginPath();
    ctx.arc(256, 118, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ticks
    ctx.strokeStyle = '#4a3624';
    ctx.lineWidth = 1.1;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      ctx.beginPath();
      ctx.moveTo(256 + Math.cos(a) * 14, 118 + Math.sin(a) * 14);
      ctx.lineTo(256 + Math.cos(a) * 18.5, 118 + Math.sin(a) * 18.5);
      ctx.stroke();
    }

    // Needle direction & center jewel
    const needleAngle = has('barometer_needle') ? 0.65 : -2.45;
    ctx.strokeStyle = has('barometer_needle') ? '#1e5c45' : '#b8321c';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(256 - Math.cos(needleAngle) * 6, 118 - Math.sin(needleAngle) * 6);
    ctx.lineTo(256 + Math.cos(needleAngle) * 15, 118 + Math.sin(needleAngle) * 15);
    ctx.stroke();

    ctx.fillStyle = has('barometer_needle') ? '#2c8a66' : '#d4442a';
    ctx.beginPath();
    ctx.arc(256, 118, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    // 4. Ornate Brass Pendulum Wall Clock (DIFF #4 wall_clock at 368,108 & DIFF #5 clock_pendulum at 368,212)
    ctx.save();
    drawSoftShadow(ctx, 372, 164, 46, 118, 0.35);

    // Carved walnut clock case with subtle wood beveling
    const caseGrad = ctx.createLinearGradient(334, 62, 402, 254);
    caseGrad.addColorStop(0, '#5d3b24');
    caseGrad.addColorStop(0.5, '#462a19');
    caseGrad.addColorStop(1, '#311c10');
    ctx.fillStyle = caseGrad;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(334, 62, 68, 192, 10);
    ctx.fill();
    ctx.stroke();

    // Subtle wood bevel highlight & inner moulding
    ctx.strokeStyle = 'rgba(240, 206, 148, 0.28)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.roundRect(337.5, 65.5, 61, 185, 8);
    ctx.stroke();

    // Inner bevel & pendulum glass box
    ctx.fillStyle = '#24150d';
    ctx.fillRect(344, 154, 48, 86);
    ctx.strokeStyle = '#c89b4b';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(344, 154, 48, 86);

    // Top crown finial (part of DIFF #4)
    if (!has('wall_clock')) {
      ctx.fillStyle = '#e5be6c';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(352, 62);
      ctx.lineTo(368, 42);
      ctx.lineTo(384, 62);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(368, 40, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = '#5c3a23';
      ctx.fillRect(352, 55, 32, 7);
      ctx.strokeRect(352, 55, 32, 7);
    }

    // Clock face bezel
    ctx.fillStyle = '#d9b05c';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(368, 108, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f8f0dc';
    ctx.beginPath();
    ctx.arc(368, 108, 25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Subtle inner chapter ring & hour ticks (non-cardinal hours)
    ctx.strokeStyle = 'rgba(62, 44, 28, 0.35)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.arc(368, 108, 16.5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#2b1e14';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 12; i++) {
      if (i % 3 === 0) continue;
      const a = (i * Math.PI * 2) / 12;
      ctx.beginPath();
      ctx.moveTo(368 + Math.cos(a) * 19, 108 + Math.sin(a) * 19);
      ctx.lineTo(368 + Math.cos(a) * 23, 108 + Math.sin(a) * 23);
      ctx.stroke();
    }

    // Delicate Roman numerals (XII, III, VI, IX)
    ctx.fillStyle = '#241810';
    ctx.font = '700 6.5px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('XII', 368, 89.5);
    ctx.fillText('III', 387.5, 108.5);
    ctx.fillText('VI', 368, 127);
    ctx.fillText('IX', 349, 108.5);

    // Clock hands (DIFF #4)
    const hrA = has('wall_clock') ? 0.55 : -2.6;
    const minA = has('wall_clock') ? 2.15 : -0.52;
    ctx.strokeStyle = '#1d140e';
    ctx.lineCap = 'round';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(368, 108);
    ctx.lineTo(368 + Math.cos(hrA) * 12, 108 + Math.sin(hrA) * 12);
    ctx.stroke();

    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(368, 108);
    ctx.lineTo(368 + Math.cos(minA) * 17.5, 108 + Math.sin(minA) * 17.5);
    ctx.stroke();

    if (!has('wall_clock')) {
      ctx.strokeStyle = '#d4442a';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(368, 108);
      ctx.lineTo(368, 125);
      ctx.stroke();
    }

    ctx.fillStyle = '#c89b4b';
    ctx.beginPath();
    ctx.arc(368, 108, 3, 0, Math.PI * 2);
    ctx.fill();

    // DIFF #5: clock_pendulum (368, 212)
    const swingX = has('clock_pendulum') ? 380 : 356;
    ctx.strokeStyle = '#cfa24e';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(368, 156);
    ctx.lineTo(swingX, 212);
    ctx.stroke();

    ctx.fillStyle = has('clock_pendulum') ? '#b9c6d6' : '#e8be62';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(swingX, 212, 11.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Center emblem on pendulum bob
    ctx.fillStyle = has('clock_pendulum') ? '#354961' : '#c94326';
    ctx.beginPath();
    ctx.arc(swingX, 212, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 5. DIFF #6: gear_blueprint (506, 134) — Archival Prussian blue on BOTH panels; mechanical & design-embedded difference
    ctx.save();
    drawSoftShadow(ctx, 508, 138, 56, 62, 0.3);
    drawBrassFrame(ctx, 454, 78, 104, 112, '#1f3d5a');

    // Technical blueprint grid lines
    ctx.strokeStyle = 'rgba(222, 238, 252, 0.18)';
    ctx.lineWidth = 0.8;
    for (let gx = 466; gx < 552; gx += 14) {
      ctx.beginPath();
      ctx.moveTo(gx, 84);
      ctx.lineTo(gx, 184);
      ctx.stroke();
    }
    for (let gy = 92; gy < 184; gy += 14) {
      ctx.beginPath();
      ctx.moveTo(460, gy);
      ctx.lineTo(552, gy);
      ctx.stroke();
    }

    if (has('gear_blueprint')) {
      // Altered: 6-tooth warm gold main gear + meshed lower-right brass pinion + angled blueprint annotations
      drawGear(ctx, 496, 134, 22, 6, '#f2cf7c', 0.36);
      drawGear(ctx, 530, 158, 12.5, 7, '#e2ac5a', 0.32);

      // Angled dimension annotation & drafting arc at upper-right
      ctx.strokeStyle = 'rgba(246, 226, 168, 0.88)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(508, 112);
      ctx.lineTo(526, 94);
      ctx.lineTo(548, 94);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(496, 134, 29, -Math.PI * 0.48, -Math.PI * 0.12);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(220, 238, 252, 0.72)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(528, 100);
      ctx.lineTo(546, 100);
      ctx.moveTo(466, 168);
      ctx.lineTo(488, 178);
      ctx.stroke();
    } else {
      // Original: crisp 8-tooth silver/white main gear + 6-tooth upper-right pinion + horizontal caliper rule
      drawGear(ctx, 496, 134, 22, 8, '#dfeefb', 0.38);
      drawGear(ctx, 529, 108, 11, 6, '#cde2f6', 0.34);

      // Center drafting crosshairs on main gear
      ctx.strokeStyle = 'rgba(222, 238, 252, 0.65)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(470, 134);
      ctx.lineTo(522, 134);
      ctx.moveTo(496, 108);
      ctx.lineTo(496, 160);
      ctx.stroke();

      // Horizontal caliper rule at bottom of blueprint
      ctx.strokeStyle = '#e4f1fc';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(466, 172);
      ctx.lineTo(544, 172);
      ctx.moveTo(466, 166);
      ctx.lineTo(466, 178);
      ctx.moveTo(544, 166);
      ctx.lineTo(544, 178);
      ctx.stroke();
      ctx.lineWidth = 1;
      for (let tx = 479; tx < 540; tx += 13) {
        ctx.beginPath();
        ctx.moveTo(tx, 169);
        ctx.lineTo(tx, 175);
        ctx.stroke();
      }
    }

    // Wax corner pins
    drawWaxSeal(ctx, 464, 88, 5, '#d4442a');
    drawWaxSeal(ctx, 548, 88, 5, '#d4442a');
    if (!has('gear_blueprint')) {
      drawWaxSeal(ctx, 548, 178, 5, '#d4442a');
    }
    ctx.restore();

    // 6. Warm Oak Clockmaker's Workbench (foreground surface)
    drawWoodGrain(ctx, 0, 306, 600, 214, '#7d5536', '#4a301d', 6);
    ctx.fillStyle = '#9a6d48';
    ctx.fillRect(0, 306, 600, 6);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 306);
    ctx.lineTo(600, 306);
    ctx.stroke();

    // Green wool/leather work mat on center desk with brass corner protectors
    ctx.fillStyle = '#254a3c';
    ctx.strokeStyle = '#c99c4c';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(148, 336, 248, 148, 6);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(244, 236, 220, 0.22)';
    ctx.strokeRect(154, 342, 236, 136);

    // Brass corner protectors on all 4 corners of the desk blotter
    ctx.save();
    const cornerProtectors = [
      [148, 336, 1, 1],
      [396, 336, -1, 1],
      [148, 484, 1, -1],
      [396, 484, -1, -1],
    ];
    for (const [cx, cy, dx, dy] of cornerProtectors) {
      ctx.fillStyle = '#dfb762';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + dx * 16, cy);
      ctx.lineTo(cx, cy + dy * 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#6c4918';
      ctx.beginPath();
      ctx.arc(cx + dx * 4.5, cy + dy * 4.5, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 7. DIFF #7: banker_lamp (96, 314) — Classic emerald glass on BOTH panels; crafted physical detail difference
    ctx.save();
    drawWindowBeam(
      ctx,
      62,
      324,
      130,
      324,
      195,
      462,
      12,
      462,
      'rgba(255, 226, 136, 0.24)',
      'rgba(255, 210, 110, 0)',
    );
    drawSoftShadow(ctx, 96, 382, 34, 10, 0.4);

    // Brass stand & stem
    ctx.fillStyle = '#c89844';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(96, 380, 28, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Subtly shifted brass base plaque (Altered only) vs centered stepped collar (Original)
    if (has('banker_lamp')) {
      ctx.fillStyle = '#f5da8c';
      ctx.strokeStyle = '#5c3c12';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(72, 377.5, 18, 5.5, 2.5);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = '#e5be6c';
      ctx.beginPath();
      ctx.ellipse(96, 376.5, 16, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.fillStyle = '#c89844';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.fillRect(91, 316, 10, 60);
    ctx.strokeRect(91, 316, 10, 60);

    // Classic emerald glass lamp shade on BOTH panels
    const shadeGrad = ctx.createLinearGradient(58, 290, 134, 326);
    shadeGrad.addColorStop(0, '#42a87f');
    shadeGrad.addColorStop(0.55, '#257556');
    shadeGrad.addColorStop(1, '#164935');
    ctx.fillStyle = shadeGrad;
    ctx.beginPath();
    ctx.moveTo(64, 294);
    ctx.quadraticCurveTo(96, 282, 128, 294);
    ctx.lineTo(136, 324);
    ctx.lineTo(56, 324);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Specular shine on glass shade
    ctx.strokeStyle = 'rgba(255, 250, 232, 0.5)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(72, 299);
    ctx.lineTo(116, 299);
    ctx.stroke();

    if (has('banker_lamp')) {
      // Altered: round pearl cap finial on top + gold band & diamond emblem on shade rim (no pull-chain)
      ctx.fillStyle = '#d9ae54';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.1;
      ctx.fillRect(91, 284, 10, 4);
      ctx.strokeRect(91, 284, 10, 4);

      ctx.fillStyle = '#faf3e0';
      ctx.beginPath();
      ctx.arc(96, 279.5, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Gold trim band + central diamond emblem along lower shade rim
      ctx.fillStyle = '#e8c168';
      ctx.fillRect(58, 318.5, 76, 4.5);
      ctx.strokeStyle = '#5c3c12';
      ctx.lineWidth = 0.9;
      ctx.strokeRect(58, 318.5, 76, 4.5);

      ctx.fillStyle = '#fce39c';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(96, 311);
      ctx.lineTo(103, 318);
      ctx.lineTo(96, 325);
      ctx.lineTo(89, 318);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // Original: tall brass spire finial on top + brass pull-chain & acorn tassel
      ctx.fillStyle = '#e8c26e';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(91, 288);
      ctx.lineTo(96, 270);
      ctx.lineTo(101, 288);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#e6c274';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(115, 324);
      ctx.lineTo(115, 353);
      ctx.stroke();
      ctx.fillStyle = '#f2cf7c';
      ctx.beginPath();
      ctx.arc(115, 356, 4.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();

    // 8. DIFF #8: pocket_watch (214, 382) + scattered watchmaker tools
    ctx.save();
    drawSoftShadow(ctx, 214, 392, 34, 14, 0.35);

    // Watchmaker tweezers & screwdriver below watch
    ctx.strokeStyle = '#d4d8de';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(176, 446);
    ctx.lineTo(256, 434);
    ctx.stroke();
    ctx.fillStyle = '#8b3a24';
    ctx.fillRect(166, 443, 24, 7);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.strokeRect(166, 443, 24, 7);

    // Open pocket watch body
    ctx.fillStyle = '#e0b356';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(204, 384, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fbf4e3';
    ctx.beginPath();
    ctx.arc(204, 384, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Watch hands
    ctx.strokeStyle = has('pocket_watch') ? '#c93822' : '#1e4268';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(204, 384);
    ctx.lineTo(204, 372);
    ctx.moveTo(204, 384);
    ctx.lineTo(214, 387);
    ctx.stroke();

    // Open hinged cover on right (gold vs crimson enamel)
    ctx.fillStyle = has('pocket_watch') ? '#bf3122' : '#d5a447';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(234, 384, 14, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Loose brass gears beside watch
    drawGear(ctx, 224, 358, 9, 7, '#e2b963');
    drawGear(ctx, 182, 360, 8, 6, '#c89242');
    if (has('pocket_watch')) {
      drawGear(ctx, 242, 362, 8.5, 7, '#d4d9df');
    }
    ctx.restore();

    // 9. DIFF #9: teacup_steam (94, 444) — Refined cream-and-cobalt porcelain on BOTH panels
    ctx.save();
    drawSoftShadow(ctx, 94, 464, 36, 12, 0.36);

    // Saucer with subtle cobalt hairline rim
    ctx.fillStyle = '#f5efe2';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(94, 460, 32, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(42, 86, 138, 0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(94, 460, 26, 7.2, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Silver spoon (right on Original -> left on Altered)
    ctx.strokeStyle = '#cfd6dd';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    if (has('teacup_steam')) {
      ctx.beginPath();
      ctx.moveTo(64, 461);
      ctx.lineTo(44, 466);
      ctx.stroke();
      ctx.fillStyle = '#dde4eb';
      ctx.beginPath();
      ctx.ellipse(42, 466.5, 5, 2.6, -0.22, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(124, 461);
      ctx.lineTo(144, 466);
      ctx.stroke();
      ctx.fillStyle = '#dde4eb';
      ctx.beginPath();
      ctx.ellipse(146, 466.5, 5, 2.6, 0.22, 0, Math.PI * 2);
      ctx.fill();
    }

    // Cream porcelain cup body on BOTH panels
    ctx.fillStyle = '#f8f2e6';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(74, 434);
    ctx.lineTo(78, 456);
    ctx.quadraticCurveTo(94, 464, 110, 456);
    ctx.lineTo(114, 434);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Decorative motif: double cobalt band (Original) vs floral gold medallion (Altered)
    if (has('teacup_steam')) {
      // Floral gold medallion with cobalt petals
      ctx.fillStyle = '#2a568a';
      for (let p = 0; p < 6; p++) {
        const a = (p * Math.PI * 2) / 6;
        ctx.beginPath();
        ctx.arc(94 + Math.cos(a) * 5.2, 447 + Math.sin(a) * 4.4, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#e0b04c';
      ctx.strokeStyle = '#755118';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(94, 447, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Delicate gold trim line below rim
      ctx.strokeStyle = '#d4a342';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(76, 439.5);
      ctx.lineTo(112, 439.5);
      ctx.stroke();
    } else {
      // Double cobalt blue rim stripes
      ctx.fillStyle = '#2a568a';
      ctx.fillRect(75.5, 440, 37, 3.6);
      ctx.fillRect(76.8, 446.5, 34.4, 2.4);
    }

    // Cream porcelain cup handle
    ctx.strokeStyle = '#f4ecdc';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(114, 445, 7, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Tea surface
    ctx.fillStyle = '#5c3118';
    ctx.beginPath();
    ctx.ellipse(94, 434, 19, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rising steam curls (3 wisps on Original -> none on Altered)
    if (!has('teacup_steam')) {
      drawSteamCurl(ctx, 86, 428, 22);
      drawSteamCurl(ctx, 96, 426, 28);
      drawSteamCurl(ctx, 106, 429, 20);
    }
    ctx.restore();

    // 10. DIFF #10: inkwell_quill (342, 364)
    ctx.save();
    drawSoftShadow(ctx, 342, 386, 28, 9, 0.35);

    // Parchment letter under inkwell
    ctx.fillStyle = '#f2e5c7';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.roundRect(284, 376, 86, 76, 3);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(72, 52, 34, 0.45)';
    ctx.lineWidth = 1;
    for (let ly = 392; ly <= 432; ly += 10) {
      ctx.beginPath();
      ctx.moveTo(294, ly);
      ctx.lineTo(356, ly);
      ctx.stroke();
    }

    // Wax seal on letter
    drawWaxSeal(ctx, 346, 434, 8, has('inkwell_quill') ? '#267857' : '#cc3822');

    // Crystal inkwell bottle
    ctx.fillStyle = '#2d2638';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(330, 364, 24, 22, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#d6ab56';
    ctx.fillRect(336, 358, 12, 7);
    ctx.strokeRect(336, 358, 12, 7);

    // Feather quill (cream-gold leaning right vs vermilion leaning left)
    ctx.save();
    ctx.translate(342, 360);
    ctx.rotate(has('inkwell_quill') ? -0.45 : 0.42);
    ctx.fillStyle = has('inkwell_quill') ? '#d8452a' : '#f4e6c4';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-9, -18, 0, has('inkwell_quill') ? -30 : -42);
    ctx.quadraticCurveTo(10, -18, 0, 0);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#c89b4b';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.lineTo(0, has('inkwell_quill') ? -28 : -40);
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    // 11. DIFF #12: apothecary_bottles (516, 298) + stacked leather ledgers with gold foil bands
    ctx.save();
    // Stacked horizontal ledgers under bottles
    drawBookSpine(ctx, 434, 330, 146, 18, '#6e2820', '#e8c472', 3);
    drawBookSpine(ctx, 444, 314, 132, 16, '#274c3e', '#e8c472', 2);

    // Vertical gold foil spine bands & raised leather hubs on stacked books
    ctx.fillStyle = '#efd07e';
    for (const bx of [452, 488, 526, 560]) {
      ctx.fillRect(bx, 331, 3, 16);
    }
    for (const bx of [460, 502, 548]) {
      ctx.fillRect(bx, 315, 3, 14);
    }
    ctx.fillStyle = '#f2e5c6';
    ctx.fillRect(574, 332, 5, 14);
    ctx.fillRect(570, 316, 5, 12);

    // Bottle 1: tall apothecary bottle (emerald vs ruby)
    ctx.fillStyle = has('apothecary_bottles') ? '#bd3024' : '#2a7358';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(472, 266, 22, 48, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f4ebd4';
    ctx.fillRect(476, 282, 14, 16);
    ctx.fillStyle = '#c88c34';
    ctx.fillRect(478, 258, 10, 9);
    ctx.strokeRect(478, 258, 10, 9);

    // Bottle 2: round amber oil flask (corked vs uncorked)
    ctx.fillStyle = '#d48d2a';
    ctx.beginPath();
    ctx.arc(518, 296, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(513, 273, 10, 10);
    ctx.strokeRect(513, 273, 10, 10);
    if (!has('apothecary_bottles')) {
      ctx.fillStyle = '#8d5b32';
      ctx.fillRect(514, 266, 8, 8);
      ctx.strokeRect(514, 266, 8, 8);
    }
    ctx.fillStyle = '#f6ecd6';
    ctx.fillRect(509, 290, 18, 12);
    ctx.fillStyle = has('apothecary_bottles') ? '#266d53' : '#b8321c';
    ctx.beginPath();
    ctx.arc(518, 296, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Bottle 3: small glass phial
    ctx.fillStyle = '#9bb5c7';
    ctx.beginPath();
    ctx.roundRect(546, 284, 16, 30, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#c93822';
    ctx.fillRect(549, 278, 10, 7);
    ctx.strokeRect(549, 278, 10, 7);
    ctx.restore();

    // 12. DIFF #11: atelier_cat (486, 442) on burgundy velvet cushion
    ctx.save();
    drawSoftShadow(ctx, 488, 466, 62, 20, 0.42);

    // Velvet cushion
    const cushGrad = ctx.createRadialGradient(478, 444, 10, 488, 456, 62);
    cushGrad.addColorStop(0, '#96323e');
    cushGrad.addColorStop(1, '#581922');
    ctx.fillStyle = cushGrad;
    ctx.strokeStyle = '#d4a852';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(488, 456, 58, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Gold corner tassels on cushion
    ctx.fillStyle = '#e5be6c';
    ctx.beginPath();
    ctx.arc(432, 456, 4.5, 0, Math.PI * 2);
    ctx.arc(544, 456, 4.5, 0, Math.PI * 2);
    ctx.fill();

    drawSleepingCat(
      ctx,
      488,
      442,
      '#9c5429',
      '#2e1b12',
      has('atelier_cat') ? '#278772' : '#d4442a',
      has('atelier_cat'),
    );

    // Subtle tortoiseshell amber patches, forehead tabby stripes & delicate whiskers
    ctx.save();
    ctx.translate(488, 442);
    ctx.fillStyle = 'rgba(232, 164, 78, 0.42)';
    ctx.beginPath();
    ctx.ellipse(6, 5, 7, 4.5, 0.3, 0, Math.PI * 2);
    ctx.ellipse(-6, 9, 5.5, 3.5, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Forehead tabby ticks
    ctx.strokeStyle = '#3d2213';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-21, -10);
    ctx.lineTo(-20, -6.5);
    ctx.moveTo(-18, -11);
    ctx.lineTo(-18, -6.5);
    ctx.moveTo(-15, -10);
    ctx.lineTo(-16, -6.5);
    ctx.stroke();

    // Fine ivory whiskers on both cheeks
    ctx.strokeStyle = 'rgba(248, 238, 218, 0.78)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(-25, 2);
    ctx.lineTo(-34, 0);
    ctx.moveTo(-25, 4);
    ctx.lineTo(-34, 5.5);
    ctx.moveTo(-11, 2);
    ctx.lineTo(-2, 0.5);
    ctx.moveTo(-11, 4);
    ctx.lineTo(-3, 5.5);
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    drawPlateBorder(ctx, 600, 520);
  },
};
