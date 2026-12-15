import {
  INK,
  drawArchPath,
  drawBrassFrame,
  drawPlateBorder,
  drawSoftShadow,
  drawWindowBeam,
} from './palette.js';

export const concoursePlate = {
  id: 'concourse',
  roman: 'II',
  title: 'Grand Concourse 08:15',
  tier: 'Inspector',
  activeCount: 9,
  timeLimit: 125,
  differences: [
    { id: 'skylight_sun', label: 'Skylight Sky', x: 112, y: 84, radius: 28, category: 'sky', quadrant: 'TL' },
    { id: 'station_clock', label: 'Station Clock', x: 234, y: 108, radius: 30, category: 'clock', quadrant: 'TL' },
    { id: 'newsstand_awning', label: 'Kiosk Awning', x: 86, y: 224, radius: 30, category: 'sign', quadrant: 'TL' },
    { id: 'departure_board', label: 'Departure Board', x: 438, y: 120, radius: 34, category: 'sign', quadrant: 'TR' },
    { id: 'locomotive_headlamp', label: 'Locomotive Nose', x: 524, y: 232, radius: 30, category: 'train', quadrant: 'TR' },
    { id: 'signal_banner', label: 'Platform Banner', x: 340, y: 212, radius: 26, category: 'sign', quadrant: 'TR' },
    { id: 'umbrella_stand', label: 'Umbrella Stand', x: 86, y: 368, radius: 28, category: 'prop', quadrant: 'BL' },
    { id: 'bistro_table', label: 'Bistro Table', x: 216, y: 404, radius: 32, category: 'food', quadrant: 'BL' },
    { id: 'travertine_pigeons', label: 'Concourse Pigeons', x: 114, y: 464, radius: 28, category: 'creature', quadrant: 'BL' },
    { id: 'stationmaster', label: 'Stationmaster', x: 354, y: 344, radius: 32, category: 'character', quadrant: 'BR' },
    { id: 'luggage_trolley', label: 'Luggage Trolley', x: 498, y: 396, radius: 34, category: 'prop', quadrant: 'BR' },
    { id: 'platform_bench', label: 'Briefcase & Bench', x: 378, y: 460, radius: 28, category: 'prop', quadrant: 'BR' },
  ],

  render(ctx, diffSet) {
    const has = (id) => diffSet.has(id);

    // 1. Sunlit morning sky through soaring glass train-shed vault
    const sky = ctx.createLinearGradient(0, 0, 0, 260);
    sky.addColorStop(0, '#729eb5');
    sky.addColorStop(0.55, '#c6d9d8');
    sky.addColorStop(1, '#f4dfb8');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 600, 270);

    // DIFF #1: skylight_sun (112, 84)
    ctx.save();
    if (has('skylight_sun')) {
      // Vintage striped hot-air balloon + 1 bird
      ctx.fillStyle = '#cf4c32';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(114, 78, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f5dfb1';
      ctx.beginPath();
      ctx.ellipse(114, 78, 7, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#6b4728';
      ctx.fillRect(110, 96, 8, 6);
      ctx.strokeRect(110, 96, 8, 6);
    } else {
      // Three soaring silhouette birds across morning sky
      ctx.strokeStyle = '#2d3b48';
      ctx.lineWidth = 2;
      const birds = [
        [92, 76, 8],
        [114, 88, 9],
        [134, 72, 7],
      ];
      for (const [bx, by, bs] of birds) {
        ctx.beginPath();
        ctx.moveTo(bx - bs, by + 2);
        ctx.quadraticCurveTo(bx - bs * 0.4, by - 5, bx, by);
        ctx.quadraticCurveTo(bx + bs * 0.4, by - 5, bx + bs, by + 2);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Wrought-iron vault ribs & Art-Deco limestone concourse wall
    ctx.strokeStyle = '#3c4a4c';
    ctx.lineWidth = 4;
    for (const cx of [120, 300, 480]) {
      ctx.beginPath();
      ctx.arc(cx, 170, 140, Math.PI, 0);
      ctx.stroke();

      // Subtle iron rivets along the curved concourse arches
      for (let step = 1; step <= 11; step++) {
        const a = Math.PI + (step * Math.PI) / 12;
        const rx = cx + Math.cos(a) * 140;
        const ry = 170 + Math.sin(a) * 140;
        ctx.fillStyle = '#232d2f';
        ctx.beginPath();
        ctx.arc(rx, ry, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(244, 228, 194, 0.45)';
        ctx.beginPath();
        ctx.arc(rx - 0.5, ry - 0.5, 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.strokeStyle = '#3c4a4c';
    ctx.lineWidth = 1.4;
    for (let y = 38; y <= 145; y += 26) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(600, y);
      ctx.stroke();
    }

    // Sandstone concourse back arcade
    const wallGrad = ctx.createLinearGradient(0, 150, 0, 310);
    wallGrad.addColorStop(0, '#dcc7a1');
    wallGrad.addColorStop(1, '#bda074');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 162, 600, 156);

    // Arched platform tunnel openings
    for (const ax of [185, 315, 455]) {
      drawArchPath(ctx, ax, 178, 102, 138);
      ctx.fillStyle = ax === 455 ? '#263033' : '#505b5e';
      ctx.fill();
      ctx.strokeStyle = '#6c563c';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // Warm diagonal morning sunbeams streaming down from the vaulted glass skylight
    drawWindowBeam(ctx, 24, 18, 112, 18, 256, 488, 128, 488, 'rgba(255, 242, 198, 0.20)', 'rgba(255, 242, 198, 0)');
    drawWindowBeam(ctx, 138, 22, 244, 22, 408, 496, 232, 496, 'rgba(255, 238, 188, 0.26)', 'rgba(255, 238, 188, 0)');
    drawWindowBeam(ctx, 324, 16, 420, 16, 578, 444, 434, 444, 'rgba(255, 234, 178, 0.22)', 'rgba(255, 234, 178, 0)');

    // 2. Checkered Travertine Concourse Floor (perspective grid + gentle specular tile reflections)
    ctx.save();
    ctx.fillStyle = '#e8d9be';
    ctx.fillRect(0, 312, 600, 208);

    const rows = 7;
    const cols = 10;
    for (let r = 0; r < rows; r++) {
      const y0 = 312 + (r * 208) / rows;
      const y1 = 312 + ((r + 1) * 208) / rows;
      const th = y1 - y0;
      for (let c = 0; c < cols; c++) {
        const x0 = (c * 600) / cols;
        const x1 = ((c + 1) * 600) / cols;
        const tw = x1 - x0;
        if ((r + c) % 2 !== 0) {
          ctx.fillStyle = '#cab491';
          ctx.fillRect(x0, y0, tw, th);
        }
        // Subtle specular travertine reflection glint on sunlit tiles
        if ((r + c * 2) % 3 === 0) {
          const tileSheen = ctx.createLinearGradient(x0, y0, x1, y1);
          tileSheen.addColorStop(0, 'rgba(255, 250, 234, 0.22)');
          tileSheen.addColorStop(0.55, 'rgba(255, 248, 228, 0.05)');
          tileSheen.addColorStop(1, 'rgba(255, 248, 228, 0)');
          ctx.fillStyle = tileSheen;
          ctx.fillRect(x0 + 2, y0 + 2, tw - 4, th * 0.48);
        }
      }
    }

    // Soft sunlit floor bounce pools beneath the skylight shafts
    drawWindowBeam(ctx, 162, 314, 304, 314, 412, 514, 242, 514, 'rgba(255, 246, 212, 0.18)', 'rgba(255, 246, 212, 0)');
    drawWindowBeam(ctx, 410, 314, 520, 314, 588, 496, 466, 496, 'rgba(255, 244, 206, 0.14)', 'rgba(255, 244, 206, 0)');

    ctx.strokeStyle = 'rgba(72, 54, 34, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 312);
    ctx.lineTo(600, 312);
    ctx.stroke();
    ctx.restore();

    // 3. DIFF #2: station_clock (234, 108)
    ctx.save();
    ctx.strokeStyle = '#332b24';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(234, 0);
    ctx.lineTo(234, 80);
    ctx.stroke();

    ctx.fillStyle = has('station_clock') ? '#2a6f56' : '#c63b26';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(234, 108, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#e5be6c';
    ctx.beginPath();
    ctx.arc(234, 108, 23.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#faf2e1';
    ctx.beginPath();
    ctx.arc(234, 108, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Clock numerals & hands (08:15 vs 11:40)
    const hrAngle = has('station_clock') ? -1.9 : 2.55;
    const minAngle = has('station_clock') ? 2.55 : 0.0;
    ctx.strokeStyle = '#1f1812';
    ctx.lineCap = 'round';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(234, 108);
    ctx.lineTo(234 + Math.cos(hrAngle) * 11, 108 + Math.sin(hrAngle) * 11);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(234, 108);
    ctx.lineTo(234 + Math.cos(minAngle) * 16, 108 + Math.sin(minAngle) * 16);
    ctx.stroke();
    ctx.restore();

    // 4. DIFF #4: departure_board (438, 120)
    ctx.save();
    drawBrassFrame(ctx, 356, 78, 166, 84, '#1b1d20');

    // Header strip
    ctx.fillStyle = '#cfa24e';
    ctx.font = '700 10px "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('DEPARTURES · GRAND LINE', 368, 96);

    // Split-flap boxes
    ctx.fillStyle = '#292d33';
    ctx.fillRect(366, 104, 72, 26);
    ctx.fillRect(444, 104, 68, 26);
    ctx.fillRect(366, 134, 146, 20);

    ctx.fillStyle = '#f8e6b8';
    ctx.font = '700 18px "Consolas", monospace';
    ctx.fillText(has('departure_board') ? '08:45' : '08:15', 376, 123);
    ctx.fillStyle = '#e8c474';
    ctx.font = '700 14px "Consolas", monospace';
    ctx.fillText(has('departure_board') ? 'PLAT 7' : 'PLAT 4', 452, 122);

    ctx.fillStyle = '#d4cab5';
    ctx.font = '600 10.5px "Consolas", monospace';
    ctx.fillText('VIENNA EXPRESS · ON TIME', 374, 148);

    // Status bulb on top right corner
    ctx.fillStyle = has('departure_board') ? '#e03c2c' : '#f4ba42';
    ctx.beginPath();
    ctx.arc(506, 92, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    // 5. DIFF #6: signal_banner (340, 212)
    ctx.save();
    ctx.fillStyle = '#403226';
    ctx.fillRect(320, 184, 40, 5);
    ctx.fillStyle = has('signal_banner') ? '#264f78' : '#8f2920';
    ctx.strokeStyle = '#e5be6c';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(324, 189);
    ctx.lineTo(356, 189);
    ctx.lineTo(356, 226);
    ctx.lineTo(340, 238);
    ctx.lineTo(324, 226);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f8e7be';
    ctx.font = '700 10px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.fillText('EXP', 340, 212);
    if (has('signal_banner')) {
      ctx.fillStyle = '#f2cc6c';
      ctx.beginPath();
      ctx.arc(340, 241, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 6. DIFF #5: locomotive_headlamp (524, 232) — Steam locomotive nose at platform
    ctx.save();
    // Soft steam plumes curling upward and behind the emerald locomotive
    const steamPuffs = [
      [536, 174, 13, 0.34],
      [552, 162, 17, 0.3],
      [568, 148, 21, 0.25],
      [584, 134, 23, 0.2],
      [562, 198, 16, 0.18],
    ];
    for (const [sx, sy, sr, sa] of steamPuffs) {
      const sg = ctx.createRadialGradient(sx - sr * 0.2, sy - sr * 0.2, sr * 0.15, sx, sy, sr);
      sg.addColorStop(0, `rgba(255, 251, 240, ${sa})`);
      sg.addColorStop(1, 'rgba(244, 238, 224, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Smokestack
    ctx.fillStyle = '#252b2d';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.fillRect(512, 174, 20, 22);
    ctx.strokeRect(512, 174, 20, 22);
    ctx.fillStyle = '#3a4245';
    ctx.fillRect(509, 172, 26, 4.5);
    ctx.strokeRect(509, 172, 26, 4.5);

    // Locomotive boiler cylinder
    const locoGrad = ctx.createLinearGradient(468, 188, 578, 282);
    locoGrad.addColorStop(0, '#2e6e58');
    locoGrad.addColorStop(0.5, '#1d4c3c');
    locoGrad.addColorStop(1, '#122e24');
    ctx.fillStyle = locoGrad;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(522, 238, 47, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Brass boiler band
    ctx.strokeStyle = '#e0b864';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(522, 238, 40, 0, Math.PI * 2);
    ctx.stroke();

    // Cowcatcher & red buffer beam
    ctx.fillStyle = '#b43424';
    ctx.fillRect(466, 282, 112, 18);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(466, 282, 112, 18);

    // Headlamp (golden vs icy blue)
    ctx.fillStyle = has('locomotive_headlamp') ? '#9be0ff' : '#ffd86b';
    ctx.beginPath();
    ctx.arc(522, 211, 11.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Number plate emblem (#42 gold vs #19 crimson shield)
    ctx.fillStyle = has('locomotive_headlamp') ? '#c43222' : '#d9ad50';
    ctx.beginPath();
    ctx.roundRect(504, 227, 36, 20, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = has('locomotive_headlamp') ? '#fff5df' : '#241a13';
    ctx.font = '700 13px "Consolas", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(has('locomotive_headlamp') ? '#19' : '#42', 522, 241.5);
    ctx.restore();

    // 7. Newsstand Kiosk (DIFF #3 newsstand_awning at 86,224 & DIFF #7 umbrella_stand at 86,368)
    ctx.save();
    // Wooden kiosk cabinet
    ctx.fillStyle = '#5c3c26';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.fillRect(16, 212, 142, 146);
    ctx.strokeRect(16, 212, 142, 146);

    // Newspaper display racks
    ctx.fillStyle = '#efe2c7';
    for (let i = 0; i < 3; i++) {
      ctx.fillRect(28 + i * 38, 256, 30, 38);
      ctx.strokeRect(28 + i * 38, 256, 30, 38);
      ctx.fillStyle = '#3b2b1d';
      ctx.fillRect(32 + i * 38, 262, 22, 4);
      ctx.fillStyle = '#efe2c7';
    }

    // Awning stripes (vermilion vs emerald) + Sign text ("PRESS" vs "BOOKS")
    const stripeColor = has('newsstand_awning') ? '#2a6f56' : '#c83e28';
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = i % 2 === 0 ? stripeColor : '#f4ebda';
      ctx.fillRect(12 + i * 21.5, 208, 21.5, 28);
      ctx.beginPath();
      ctx.arc(22.75 + i * 21.5, 236, 10.75, 0, Math.PI);
      ctx.fill();
    }
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(12, 208, 150.5, 28);

    // Sign header board
    ctx.fillStyle = '#241a13';
    ctx.fillRect(34, 186, 104, 22);
    ctx.strokeStyle = '#e5be6c';
    ctx.strokeRect(34, 186, 104, 22);
    ctx.fillStyle = '#f6e4ba';
    ctx.font = '700 12px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.fillText(has('newsstand_awning') ? 'BOOKS' : 'PRESS', 86, 201);

    // DIFF #7: umbrella_stand (86, 368)
    drawSoftShadow(ctx, 86, 404, 26, 8, 0.35);
    // Umbrellas sticking out
    const umbColors = has('umbrella_stand')
      ? ['#e8be3e', '#26476b', '#567846']
      : ['#c93822', '#26476b', '#7b4c34'];

    umbColors.forEach((col, i) => {
      const ux = 74 + i * 12;
      ctx.strokeStyle = col;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(ux, 376);
      ctx.lineTo(ux + (i - 1) * 5, 342);
      ctx.stroke();

      // Curved J-handle
      ctx.strokeStyle = '#52341c';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(ux + (i - 1) * 5 + 4, 342, 4.5, Math.PI, 0);
      ctx.stroke();
    });

    if (has('umbrella_stand')) {
      // Brass-knobbed walking cane
      ctx.strokeStyle = '#382214';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(98, 376);
      ctx.lineTo(110, 336);
      ctx.stroke();
      ctx.fillStyle = '#f0cc74';
      ctx.beginPath();
      ctx.arc(110, 334, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Brass cylinder stand
    const standGrad = ctx.createLinearGradient(64, 366, 108, 404);
    standGrad.addColorStop(0, '#e8c474');
    standGrad.addColorStop(0.5, '#a87d34');
    standGrad.addColorStop(1, '#6b4b18');
    ctx.fillStyle = standGrad;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(66, 368, 40, 36, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // 8. DIFF #8: bistro_table (216, 404)
    ctx.save();
    drawSoftShadow(ctx, 216, 466, 42, 12, 0.34);

    // Cast-iron pedestal leg
    ctx.fillStyle = '#2d2926';
    ctx.fillRect(212, 412, 8, 52);
    ctx.beginPath();
    ctx.ellipse(216, 464, 24, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Marble tabletop
    ctx.fillStyle = '#f4ede0';
    ctx.strokeStyle = '#c89b4b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(216, 408, 46, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Plate & croissants
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(196, 406, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Croissant 1
    ctx.fillStyle = '#d9933c';
    ctx.beginPath();
    ctx.ellipse(192, 404, 8, 4.5, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (!has('bistro_table')) {
      // Second croissant (original only)
      ctx.beginPath();
      ctx.ellipse(203, 406, 7.5, 4, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Coffee cup vs Cobalt teapot
    if (has('bistro_table')) {
      ctx.fillStyle = '#2a5f8f';
      ctx.beginPath();
      ctx.arc(236, 401, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e5be6c';
      ctx.beginPath();
      ctx.arc(236, 390, 3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#faf5ea';
      ctx.fillRect(228, 396, 14, 12);
      ctx.strokeRect(228, 396, 14, 12);
    }

    // Bud vase with red rose vs yellow tulip
    ctx.fillStyle = '#b9d4d4';
    ctx.fillRect(213, 388, 6, 14);
    ctx.strokeRect(213, 388, 6, 14);
    ctx.strokeStyle = '#2b6b46';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(216, 388);
    ctx.lineTo(216, 374);
    ctx.stroke();
    ctx.fillStyle = has('bistro_table') ? '#f2c83b' : '#cf3426';
    ctx.beginPath();
    ctx.arc(216, 372, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    // 9. DIFF #9: travertine_pigeons (114, 464)
    ctx.save();
    const drawPigeon = (px, py, bodyCol, dir = 1) => {
      ctx.save();
      ctx.translate(px, py);
      ctx.scale(dir, 1);
      drawSoftShadow(ctx, 0, 10, 14, 4, 0.25);
      ctx.fillStyle = bodyCol;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 2, 12, 7.5, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(9, -5, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Beak
      ctx.fillStyle = '#e0a23b';
      ctx.beginPath();
      ctx.moveTo(14, -5);
      ctx.lineTo(19, -3.5);
      ctx.lineTo(14, -2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    drawPigeon(96, 466, '#87939c', 1);
    drawPigeon(128, 458, '#737f88', 1);
    if (has('travertine_pigeons')) {
      drawPigeon(116, 478, '#f5f1e6', -1);
    } else {
      // Dropped crimson train ticket
      ctx.fillStyle = '#e8c474';
      ctx.strokeStyle = '#9c2d1d';
      ctx.lineWidth = 1.2;
      ctx.save();
      ctx.translate(116, 480);
      ctx.rotate(-0.2);
      ctx.fillRect(-10, -4, 20, 8);
      ctx.strokeRect(-10, -4, 20, 8);
      ctx.restore();
    }
    ctx.restore();

    // 10. DIFF #10: stationmaster (354, 344)
    ctx.save();
    drawSoftShadow(ctx, 354, 408, 28, 8, 0.35);

    // Legs & boots
    ctx.fillStyle = '#1e2836';
    ctx.fillRect(344, 366, 8, 38);
    ctx.fillRect(356, 366, 8, 38);

    // Tailored navy double-breasted coat
    ctx.fillStyle = '#24344a';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(336, 326, 36, 48, 8);
    ctx.fill();
    ctx.stroke();

    // Brass coat buttons
    ctx.fillStyle = '#e8c16d';
    for (let by = 336; by <= 360; by += 10) {
      ctx.beginPath();
      ctx.arc(348, by, 2.2, 0, Math.PI * 2);
      ctx.arc(360, by, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // White whistle lanyard (altered only)
    if (has('stationmaster')) {
      ctx.strokeStyle = '#f8f2e4';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(344, 328);
      ctx.quadraticCurveTo(354, 348, 364, 328);
      ctx.stroke();
    }

    // Head & moustache
    ctx.fillStyle = '#efd0b0';
    ctx.beginPath();
    ctx.arc(354, 314, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4a3222';
    ctx.fillRect(348, 316, 12, 3);

    // Uniform cap (brass band vs crimson band)
    ctx.fillStyle = '#1e2c40';
    ctx.beginPath();
    ctx.roundRect(342, 297, 24, 11, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = has('stationmaster') ? '#d43c2a' : '#e5be6c';
    ctx.fillRect(342, 304, 24, 4);

    // Signal lantern in hand (glowing emerald vs unlit slate)
    ctx.fillStyle = has('stationmaster') ? '#6a747d' : '#40c98d';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(374, 346, 15, 22, 3);
    ctx.fill();
    ctx.stroke();
    if (!has('stationmaster')) {
      const lg = ctx.createRadialGradient(381, 357, 2, 381, 357, 22);
      lg.addColorStop(0, 'rgba(64, 220, 148, 0.55)');
      lg.addColorStop(1, 'rgba(64, 220, 148, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(381, 357, 22, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 11. DIFF #11: luggage_trolley (498, 396)
    ctx.save();
    drawSoftShadow(ctx, 500, 464, 64, 14, 0.38);

    // Brass trolley frame & wheels
    ctx.strokeStyle = '#d9ae54';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(448, 452);
    ctx.lineTo(556, 452);
    ctx.moveTo(454, 452);
    ctx.lineTo(454, 336);
    ctx.arc(504, 336, 50, Math.PI, 0);
    ctx.lineTo(554, 452);
    ctx.stroke();

    // Wheels
    ctx.fillStyle = '#2d241e';
    ctx.strokeStyle = '#e5be6c';
    ctx.lineWidth = 2;
    for (const wx of [466, 540]) {
      ctx.beginPath();
      ctx.arc(wx, 458, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Leather steamer trunk
    ctx.fillStyle = '#734424';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.fillRect(464, 404, 80, 44);
    ctx.strokeRect(464, 404, 80, 44);
    ctx.fillStyle = '#d9ae54';
    ctx.fillRect(474, 404, 6, 44);
    ctx.fillRect(528, 404, 6, 44);

    // Travel stickers (2 vs 4 + padlock)
    ctx.fillStyle = '#d8452a';
    ctx.fillRect(488, 414, 14, 10);
    ctx.fillStyle = '#388565';
    ctx.fillRect(508, 424, 14, 10);
    if (has('luggage_trolley')) {
      ctx.fillStyle = '#f2c84b';
      ctx.beginPath();
      ctx.arc(496, 434, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2f659c';
      ctx.fillRect(506, 412, 16, 9);
    }

    // Stacked hatbox on top (striped cream-vermilion vs polka-dot teal)
    ctx.fillStyle = has('luggage_trolley') ? '#2a7c76' : '#f4e8d1';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(476, 362, 54, 42, 6);
    ctx.fill();
    ctx.stroke();

    if (has('luggage_trolley')) {
      ctx.fillStyle = '#f6df98';
      for (const [dx, dy] of [
        [488, 376],
        [504, 374],
        [518, 378],
        [494, 392],
        [512, 392],
      ]) {
        ctx.beginPath();
        ctx.arc(dx, dy, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.fillStyle = '#c83c26';
      for (let sx = 482; sx <= 522; sx += 12) {
        ctx.fillRect(sx, 364, 5, 38);
      }
    }
    ctx.restore();

    // 12. DIFF #12: platform_bench (378, 460)
    ctx.save();
    drawSoftShadow(ctx, 376, 492, 54, 10, 0.34);

    // Oak & iron foreground bench
    ctx.fillStyle = '#6c472a';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.fillRect(326, 468, 102, 12);
    ctx.strokeRect(326, 468, 102, 12);
    ctx.fillStyle = '#2a2420';
    ctx.fillRect(334, 480, 6, 14);
    ctx.fillRect(414, 480, 6, 14);

    // Briefcase (tan leather + newspaper vs burgundy satchel + draped red scarf)
    ctx.fillStyle = has('platform_bench') ? '#87242c' : '#a06c3b';
    ctx.beginPath();
    ctx.roundRect(350, 444, 46, 26, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e5be6c';
    ctx.fillRect(360, 452, 5, 8);
    ctx.fillRect(381, 452, 5, 8);

    if (has('platform_bench')) {
      // Draped crimson scarf
      ctx.fillStyle = '#d93d2b';
      ctx.beginPath();
      ctx.moveTo(394, 448);
      ctx.quadraticCurveTo(412, 454, 408, 484);
      ctx.lineTo(396, 484);
      ctx.quadraticCurveTo(398, 464, 386, 454);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // Folded newspaper on bench
      ctx.fillStyle = '#f2e8d4';
      ctx.fillRect(400, 458, 22, 10);
      ctx.strokeRect(400, 458, 22, 10);
    }
    ctx.restore();

    drawPlateBorder(ctx, 600, 520);
  },
};
