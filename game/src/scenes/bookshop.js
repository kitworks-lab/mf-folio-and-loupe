import {
  INK,
  drawArchPath,
  drawBookSpine,
  drawBrassFrame,
  drawPlateBorder,
  drawSleepingCat,
  drawSoftShadow,
  drawSteamCurl,
  drawWaxSeal,
  drawWindowBeam,
  drawWoodGrain,
} from './palette.js';

export const bookshopPlate = {
  id: 'bookshop',
  roman: 'IV',
  title: 'Harbor Bookshop at Dusk',
  tier: 'Archivist',
  activeCount: 11,
  timeLimit: 140,
  differences: [
    { id: 'upper_folios', label: 'Upper Shelf Folio', x: 82, y: 84, radius: 28, category: 'book', quadrant: 'TL' },
    { id: 'rolling_ladder', label: 'Brass Library Ladder', x: 186, y: 154, radius: 30, category: 'prop', quadrant: 'TL' },
    { id: 'shelf_spyglass', label: 'Brass Spyglass', x: 86, y: 218, radius: 28, category: 'instrument', quadrant: 'TL' },
    { id: 'harbor_sky', label: 'Twilight Sky', x: 382, y: 76, radius: 28, category: 'sky', quadrant: 'TR' },
    { id: 'lighthouse_beam', label: 'Harbor Lighthouse', x: 306, y: 170, radius: 30, category: 'light', quadrant: 'TR' },
    { id: 'harbor_tugboat', label: 'Harbor Tugboat', x: 404, y: 222, radius: 30, category: 'vessel', quadrant: 'TR' },
    { id: 'compass_chart', label: 'Nautical Chart', x: 524, y: 120, radius: 32, category: 'paper', quadrant: 'TR' },
    { id: 'desk_lamp', label: 'Desk Oil Lamp', x: 80, y: 326, radius: 30, category: 'light', quadrant: 'BL' },
    { id: 'ship_bottle', label: 'Ship in a Bottle', x: 206, y: 366, radius: 30, category: 'curio', quadrant: 'BL' },
    { id: 'stacked_folios', label: 'Spectacles & Key', x: 108, y: 454, radius: 32, category: 'prop', quadrant: 'BL' },
    { id: 'brass_sextant', label: 'Brass Sextant', x: 318, y: 464, radius: 28, category: 'instrument', quadrant: 'BR' },
    { id: 'celestial_globe', label: 'Celestial Globe', x: 362, y: 362, radius: 32, category: 'instrument', quadrant: 'BR' },
    { id: 'ottoman_cat', label: 'Bookshop Cat', x: 500, y: 436, radius: 34, category: 'creature', quadrant: 'BR' },
  ],

  render(ctx, diffSet) {
    const has = (id) => diffSet.has(id);

    // 1. Deep walnut bookshop interior wall
    drawWoodGrain(ctx, 0, 0, 600, 326, '#432d20', '#2b1b13', 7);

    // Subtle wainscot molding & warm ambient dusk cast
    ctx.fillStyle = '#24160f';
    ctx.fillRect(0, 294, 600, 14);
    ctx.fillStyle = '#6c4b32';
    ctx.fillRect(0, 296, 600, 3);

    // 2. Towering Walnut Bookshelves on Left (x: 16..226, y: 18..296)
    ctx.save();
    ctx.fillStyle = '#2e1d13';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.fillRect(18, 20, 206, 276);
    ctx.strokeRect(18, 20, 206, 276);

    // Crown cornice
    ctx.fillStyle = '#5c3c26';
    ctx.fillRect(12, 16, 218, 14);
    ctx.strokeRect(12, 16, 218, 14);

    // Three shelf planks
    const shelfYs = [114, 182, 248];
    for (const sy of shelfYs) {
      ctx.fillStyle = '#5f3f29';
      ctx.fillRect(20, sy, 202, 10);
      ctx.strokeRect(20, sy, 202, 10);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      ctx.fillRect(20, sy + 10, 202, 4);
    }

    // Top shelf books (y: 44..114)
    drawBookSpine(ctx, 26, 48, 16, 66, '#7a2b22', '#e4bf72', 3);
    drawBookSpine(ctx, 43, 56, 14, 58, '#284a40', '#dfbb6f', 2);
    // DIFF #1: upper_folios (82, 84)
    if (has('upper_folios')) {
      // Teal wide folio with gold compass emblem + tilted amber book (no brass owl)
      drawBookSpine(ctx, 59, 44, 24, 70, '#1f6473', '#f2cf7c', 4);
      ctx.fillStyle = '#f2cf7c';
      ctx.beginPath();
      ctx.arc(71, 79, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.translate(96, 114);
      ctx.rotate(-0.2);
      drawBookSpine(ctx, 0, -56, 16, 56, '#c87e2d', '#f6e1ad', 2);
      ctx.restore();
    } else {
      // Crimson royal folio + brass owl bookend perched beside it
      drawBookSpine(ctx, 59, 44, 22, 70, '#962920', '#f0ca75', 3);
      // Brass owl bookend at x~96, y~86
      ctx.fillStyle = '#d9ae54';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(98, 94, 11, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Owl ear tufts & eyes
      ctx.beginPath();
      ctx.moveTo(89, 80);
      ctx.lineTo(86, 72);
      ctx.lineTo(95, 76);
      ctx.moveTo(107, 80);
      ctx.lineTo(110, 72);
      ctx.lineTo(101, 76);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#24170f';
      ctx.beginPath();
      ctx.arc(94, 86, 2.2, 0, Math.PI * 2);
      ctx.arc(102, 86, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#b97b22';
      ctx.beginPath();
      ctx.moveTo(98, 88);
      ctx.lineTo(95, 93);
      ctx.lineTo(101, 93);
      ctx.closePath();
      ctx.fill();
    }
    drawBookSpine(ctx, 118, 52, 15, 62, '#3a4a68', '#e2be70', 2);
    drawBookSpine(ctx, 134, 46, 18, 68, '#5a3228', '#e6c274', 3);
    drawBookSpine(ctx, 153, 58, 15, 56, '#2f5c43', '#dfbb6f', 2);
    drawBookSpine(ctx, 169, 50, 17, 64, '#7d4424', '#e8c478', 3);
    drawBookSpine(ctx, 188, 54, 15, 60, '#2a3d5a', '#e2be70', 2);
    drawBookSpine(ctx, 204, 48, 14, 66, '#873324', '#e6c274', 3);

    // Middle shelf books (y: 124..182)
    drawBookSpine(ctx, 26, 130, 16, 52, '#2d4b5e', '#e2be70', 2);
    drawBookSpine(ctx, 43, 136, 14, 46, '#803424', '#e2be70', 2);
    drawBookSpine(ctx, 58, 128, 18, 54, '#3a5738', '#e2be70', 3);
    drawBookSpine(ctx, 77, 134, 15, 48, '#663428', '#e2be70', 2);
    drawBookSpine(ctx, 93, 132, 16, 50, '#2b3e52', '#e2be70', 2);
    drawBookSpine(ctx, 110, 138, 15, 44, '#9a5a26', '#f0cf82', 2);
    drawBookSpine(ctx, 127, 128, 17, 54, '#59292b', '#e2be70', 3);
    drawBookSpine(ctx, 146, 134, 15, 48, '#2f544a', '#e2be70', 2);
    drawBookSpine(ctx, 162, 130, 16, 52, '#733824', '#e2be70', 2);
    drawBookSpine(ctx, 180, 136, 18, 46, '#3b4f69', '#e2be70', 2);
    drawBookSpine(ctx, 199, 128, 17, 54, '#6e2d24', '#e2be70', 3);

    // Third shelf: DIFF #3 shelf_spyglass (86, 218) + books on right
    ctx.save();
    // Wooden display cradle
    ctx.fillStyle = '#5e3c24';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.fillRect(46, 240, 82, 8);
    ctx.strokeRect(46, 240, 82, 8);

    if (has('shelf_spyglass')) {
      // Compact brass spyglass pointing left + cobalt apothecary bottle
      ctx.fillStyle = '#cfa048';
      ctx.fillRect(42, 224, 34, 11);
      ctx.strokeRect(42, 224, 34, 11);
      ctx.fillStyle = '#733e1e';
      ctx.fillRect(56, 223, 28, 13);
      ctx.strokeRect(56, 223, 28, 13);
      ctx.fillStyle = '#eac778';
      ctx.fillRect(84, 222, 8, 15);
      ctx.strokeRect(84, 222, 8, 15);

      // Cobalt glass bottle instead of hourglass
      ctx.fillStyle = '#25589c';
      ctx.beginPath();
      ctx.roundRect(104, 208, 18, 32, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f2e6cc';
      ctx.fillRect(107, 219, 12, 10);
      ctx.fillStyle = '#b47d3d';
      ctx.fillRect(109, 201, 8, 7);
      ctx.strokeRect(109, 201, 8, 7);
    } else {
      // Extended telescope spyglass pointing right + brass hourglass
      ctx.fillStyle = '#753e1e';
      ctx.fillRect(36, 220, 32, 14);
      ctx.strokeRect(36, 220, 32, 14);
      ctx.fillStyle = '#e5be6a';
      ctx.fillRect(68, 222, 22, 10);
      ctx.strokeRect(68, 222, 22, 10);
      ctx.fillStyle = '#c8983f';
      ctx.fillRect(90, 224, 18, 7);
      ctx.strokeRect(90, 224, 18, 7);

      // Brass sand hourglass on right of cradle
      ctx.fillStyle = '#d9af58';
      ctx.fillRect(110, 202, 20, 4);
      ctx.fillRect(110, 236, 20, 4);
      ctx.strokeRect(110, 202, 20, 4);
      ctx.strokeRect(110, 236, 20, 4);
      ctx.fillStyle = 'rgba(218, 238, 246, 0.72)';
      ctx.beginPath();
      ctx.moveTo(113, 206);
      ctx.lineTo(127, 206);
      ctx.lineTo(120, 221);
      ctx.lineTo(127, 236);
      ctx.lineTo(113, 236);
      ctx.lineTo(120, 221);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Golden sand cone
      ctx.fillStyle = '#e6b858';
      ctx.beginPath();
      ctx.moveTo(115, 236);
      ctx.lineTo(125, 236);
      ctx.lineTo(120, 226);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    drawBookSpine(ctx, 144, 198, 16, 50, '#7c2e24', '#e4be72', 2);
    drawBookSpine(ctx, 162, 194, 18, 54, '#274d44', '#e4be72', 3);
    drawBookSpine(ctx, 182, 202, 15, 46, '#43385c', '#e4be72', 2);
    drawBookSpine(ctx, 198, 196, 18, 52, '#8b4e24', '#e4be72', 2);

    // Bottom cubby books (y: 258..294)
    for (let bx = 26; bx < 210; bx += 18) {
      const palette = ['#6c2a24', '#2c4c42', '#334864', '#7d4b26', '#563038'];
      drawBookSpine(ctx, bx, 260, 15, 34, palette[(bx / 18) % palette.length | 0], '#dfba6e', 1);
    }

    // Brass rolling rail across top of bookcase
    ctx.strokeStyle = '#e5bf6c';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(16, 36);
    ctx.lineTo(226, 36);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.strokeRect(16, 34.5, 210, 3);

    // 3. DIFF #2: rolling_ladder (186, 154)
    ctx.save();
    // Ladder rails leaning slightly outward
    const railGrad = ctx.createLinearGradient(166, 36, 208, 294);
    railGrad.addColorStop(0, '#ebd088');
    railGrad.addColorStop(0.5, '#b88836');
    railGrad.addColorStop(1, '#7c581e');

    ctx.strokeStyle = INK;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(176, 36);
    ctx.lineTo(164, 296);
    ctx.moveTo(206, 36);
    ctx.lineTo(194, 296);
    ctx.stroke();

    ctx.strokeStyle = railGrad;
    ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.moveTo(176, 36);
    ctx.lineTo(164, 296);
    ctx.moveTo(206, 36);
    ctx.lineTo(194, 296);
    ctx.stroke();

    // Ladder rungs
    for (let i = 0; i < 6; i++) {
      const t = (i + 0.7) / 6.6;
      const lx = 176 - t * 12;
      const rx = 206 - t * 12;
      const ry = 36 + t * 260;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 5.2;
      ctx.beginPath();
      ctx.moveTo(lx, ry);
      ctx.lineTo(rx, ry);
      ctx.stroke();
      ctx.strokeStyle = '#e6c274';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(lx, ry);
      ctx.lineTo(rx, ry);
      ctx.stroke();
    }

    if (has('rolling_ladder')) {
      // Crimson silk bookmark ribbon tied to left rail + brass bell hanging at rung
      ctx.fillStyle = '#cf3b26';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(170, 146);
      ctx.lineTo(156, 174);
      ctx.lineTo(166, 170);
      ctx.lineTo(172, 182);
      ctx.lineTo(176, 150);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Small brass ship bell suspended from rung
      ctx.fillStyle = '#f0cc76';
      ctx.beginPath();
      ctx.moveTo(186, 144);
      ctx.lineTo(198, 144);
      ctx.lineTo(202, 162);
      ctx.lineTo(182, 162);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#7d561c';
      ctx.beginPath();
      ctx.arc(192, 164, 3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Emerald leather book-satchel hanging from ladder rung
      ctx.strokeStyle = '#5a351a';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(176, 134);
      ctx.lineTo(176, 148);
      ctx.moveTo(198, 134);
      ctx.lineTo(198, 148);
      ctx.stroke();

      ctx.fillStyle = '#256651';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(170, 146, 34, 28, 5);
      ctx.fill();
      ctx.stroke();

      // Satchel flap & brass buckle
      ctx.fillStyle = '#1d4f3f';
      ctx.beginPath();
      ctx.roundRect(170, 146, 34, 13, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f0cc76';
      ctx.fillRect(184, 155, 6, 6);
      ctx.strokeRect(184, 155, 6, 6);
    }
    ctx.restore();
    ctx.restore();

    // 4. Twilight Harbor Bay Window (x: 242..448, y: 24..264)
    ctx.save();
    drawArchPath(ctx, 240, 22, 210, 244);
    ctx.fillStyle = '#2a1c13';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#6c4d35';
    ctx.stroke();

    ctx.save();
    drawArchPath(ctx, 248, 30, 194, 228);
    ctx.clip();

    // Dusk twilight sky gradient
    const sky = ctx.createLinearGradient(0, 30, 0, 210);
    sky.addColorStop(0, '#0f1b33');
    sky.addColorStop(0.42, '#22385c');
    sky.addColorStop(0.76, '#6e4e5f');
    sky.addColorStop(1, '#d88c5c');
    ctx.fillStyle = sky;
    ctx.fillRect(248, 30, 194, 180);

    // Ambient twinkling stars
    ctx.fillStyle = '#f8ebc8';
    for (const [sx, sy, sr] of [
      [272, 68, 1.4],
      [304, 52, 1.6],
      [338, 62, 1.3],
      [288, 98, 1.1],
      [422, 92, 1.3],
    ]) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // DIFF #4: harbor_sky (382, 76)
    ctx.save();
    if (has('harbor_sky')) {
      // Bright golden shooting comet streaking across twilight sky + full pale moon
      const cg = ctx.createLinearGradient(352, 62, 412, 86);
      cg.addColorStop(0, 'rgba(255, 226, 134, 0)');
      cg.addColorStop(1, 'rgba(255, 232, 152, 0.95)');
      ctx.strokeStyle = cg;
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(354, 66);
      ctx.lineTo(404, 82);
      ctx.stroke();

      ctx.fillStyle = '#fff1b8';
      ctx.beginPath();
      ctx.arc(404, 82, 5.5, 0, Math.PI * 2);
      ctx.fill();

      // Silhouetted dusk gulls
      ctx.strokeStyle = '#1a243b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(364, 92, 5, Math.PI * 1.15, Math.PI * 1.85);
      ctx.arc(374, 92, 5, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    } else {
      // Glowing silver crescent moon with soft twilight cloud band
      ctx.fillStyle = 'rgba(246, 224, 190, 0.24)';
      ctx.beginPath();
      ctx.ellipse(384, 92, 28, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fae8b2';
      ctx.beginPath();
      ctx.arc(382, 74, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1c3152';
      ctx.beginPath();
      ctx.arc(389, 70, 13.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Dusk harbor water & reflection shimmer
    const sea = ctx.createLinearGradient(0, 198, 0, 258);
    sea.addColorStop(0, '#2a4160');
    sea.addColorStop(0.5, '#192a42');
    sea.addColorStop(1, '#101b2e');
    ctx.fillStyle = sea;
    ctx.fillRect(248, 198, 194, 62);

    // Water shimmer lines
    ctx.strokeStyle = 'rgba(245, 195, 126, 0.34)';
    ctx.lineWidth = 1.4;
    for (const [wx, wy, ww] of [
      [268, 212, 32],
      [320, 206, 44],
      [350, 238, 36],
      [278, 242, 46],
    ]) {
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.lineTo(wx + ww, wy);
      ctx.stroke();
    }

    // Rocky headland beneath lighthouse
    ctx.fillStyle = '#1f232e';
    ctx.beginPath();
    ctx.moveTo(248, 218);
    ctx.lineTo(278, 192);
    ctx.lineTo(324, 196);
    ctx.lineTo(344, 214);
    ctx.lineTo(248, 218);
    ctx.closePath();
    ctx.fill();

    // DIFF #5: lighthouse_beam (306, 170)
    ctx.save();
    if (has('lighthouse_beam')) {
      // Sweeping beam angled upward-left + indigo/white striped tower & emerald roof
      drawWindowBeam(
        ctx,
        304,
        142,
        304,
        150,
        248,
        104,
        248,
        136,
        'rgba(255, 224, 130, 0.65)',
        'rgba(255, 224, 130, 0.04)',
      );
    } else {
      // Sweeping golden beam angled right across the harbor + crimson/white stripes
      drawWindowBeam(
        ctx,
        312,
        142,
        312,
        150,
        442,
        118,
        442,
        166,
        'rgba(255, 224, 130, 0.68)',
        'rgba(255, 224, 130, 0.05)',
      );
    }

    // Lighthouse tapered tower
    ctx.fillStyle = '#f4ebd8';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(298, 198);
    ctx.lineTo(302, 150);
    ctx.lineTo(314, 150);
    ctx.lineTo(318, 198);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Stripes (crimson vs navy-teal)
    const stripeColor = has('lighthouse_beam') ? '#244d73' : '#cc3824';
    ctx.fillStyle = stripeColor;
    ctx.fillRect(301, 160, 14, 9);
    ctx.fillRect(300, 179, 16, 10);

    // Lantern gallery & glowing lamp
    ctx.fillStyle = '#ffe180';
    ctx.fillRect(303, 141, 10, 9);
    ctx.strokeRect(303, 141, 10, 9);

    // Lighthouse cap
    ctx.fillStyle = has('lighthouse_beam') ? '#267858' : '#b82c1a';
    ctx.beginPath();
    ctx.moveTo(300, 141);
    ctx.lineTo(308, 131);
    ctx.lineTo(316, 141);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // DIFF #6: harbor_tugboat (404, 222)
    ctx.save();
    if (has('harbor_tugboat')) {
      // Emerald hull tugboat facing left with tall black funnel & glowing bow lantern (no steam)
      ctx.fillStyle = '#256b54';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(374, 226);
      ctx.lineTo(432, 226);
      ctx.lineTo(426, 240);
      ctx.lineTo(382, 240);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // White stripe
      ctx.fillStyle = '#f2e6cf';
      ctx.fillRect(378, 229, 50, 3);

      // Cabin
      ctx.fillStyle = '#f2e8d4';
      ctx.fillRect(390, 211, 24, 15);
      ctx.strokeRect(390, 211, 24, 15);
      ctx.fillStyle = '#ffcf68';
      ctx.fillRect(394, 214, 6, 6);
      ctx.fillRect(404, 214, 6, 6);

      // Black funnel
      ctx.fillStyle = '#262933';
      ctx.fillRect(408, 198, 9, 13);
      ctx.strokeRect(408, 198, 9, 13);

      // Glowing golden bow lantern
      ctx.fillStyle = '#ffe078';
      ctx.beginPath();
      ctx.arc(376, 220, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Vermilion hull tugboat with golden smokestack & curling white steam puff
      ctx.fillStyle = '#c43b26';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(374, 226);
      ctx.lineTo(432, 226);
      ctx.lineTo(426, 240);
      ctx.lineTo(382, 240);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cabin
      ctx.fillStyle = '#f5ebd6';
      ctx.fillRect(390, 211, 24, 15);
      ctx.strokeRect(390, 211, 24, 15);
      ctx.fillStyle = '#ffcf68';
      ctx.fillRect(394, 214, 6, 6);
      ctx.fillRect(404, 214, 6, 6);

      // Yellow smokestack with red band
      ctx.fillStyle = '#e5b546';
      ctx.fillRect(406, 198, 10, 13);
      ctx.strokeRect(406, 198, 10, 13);
      ctx.fillStyle = '#b82e1c';
      ctx.fillRect(406, 202, 10, 3);

      // Fluffy white steam puffs
      ctx.fillStyle = 'rgba(244, 238, 224, 0.85)';
      ctx.beginPath();
      ctx.arc(415, 191, 5.5, 0, Math.PI * 2);
      ctx.arc(423, 185, 6.5, 0, Math.PI * 2);
      ctx.arc(432, 181, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Bay window mullions
    ctx.strokeStyle = '#332419';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(345, 30);
    ctx.lineTo(345, 258);
    ctx.moveTo(248, 132);
    ctx.lineTo(442, 132);
    ctx.moveTo(248, 200);
    ctx.lineTo(442, 200);
    ctx.stroke();
    ctx.restore();

    // Window sill
    ctx.fillStyle = '#6c4b32';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.fillRect(232, 258, 226, 14);
    ctx.strokeRect(232, 258, 226, 14);
    ctx.restore();

    // 5. DIFF #7: compass_chart (524, 120) — Framed Nautical Compass Rose Chart on Right Wall
    ctx.save();
    drawSoftShadow(ctx, 526, 124, 58, 66, 0.32);
    const chartBg = has('compass_chart') ? '#1e3a54' : '#efe1c0';
    drawBrassFrame(ctx, 470, 60, 108, 120, chartBg);

    // Rhumb lines radiating from compass rose
    ctx.strokeStyle = has('compass_chart')
      ? 'rgba(220, 236, 248, 0.24)'
      : 'rgba(104, 72, 42, 0.28)';
    ctx.lineWidth = 0.9;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(524, 120);
      ctx.lineTo(524 + Math.cos(a) * 48, 120 + Math.sin(a) * 52);
      ctx.stroke();
    }

    // Compass rose star
    ctx.save();
    ctx.translate(524, 120);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const len = i % 2 === 0 ? 28 : 17;
      ctx.fillStyle =
        i % 2 === 0
          ? has('compass_chart')
            ? '#f0ca72'
            : '#c43a24'
          : has('compass_chart')
            ? '#8ec0db'
            : '#2c4a6b';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a - 0.22) * 7, Math.sin(a - 0.22) * 7);
      ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
      ctx.lineTo(Math.cos(a + 0.22) * 7, Math.sin(a + 0.22) * 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#f5d484';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Decorative corner wax pins (original has 2 top red seals; altered adds bottom-right green seal)
    drawWaxSeal(ctx, 482, 72, 4.5, '#c93822');
    drawWaxSeal(ctx, 566, 72, 4.5, '#c93822');
    if (has('compass_chart')) {
      drawWaxSeal(ctx, 566, 168, 5, '#2b8a64');
    }
    ctx.restore();

    // Small decorative wall shelf below chart (y: 226..278)
    ctx.save();
    ctx.fillStyle = '#5c3c26';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.fillRect(468, 256, 114, 10);
    ctx.strokeRect(468, 256, 114, 10);
    drawBookSpine(ctx, 476, 212, 16, 44, '#7d2f24', '#e4bf70', 2);
    drawBookSpine(ctx, 494, 216, 15, 40, '#2a5248', '#e4bf70', 2);
    drawBookSpine(ctx, 511, 210, 17, 46, '#334a66', '#e4bf70', 2);
    // Brass anchor bookend
    ctx.strokeStyle = '#e5be6c';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(552, 224);
    ctx.lineTo(552, 252);
    ctx.moveTo(542, 232);
    ctx.lineTo(562, 232);
    ctx.arc(552, 243, 10, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.restore();

    // 6. Warm Oak Bookshop Desk & Wood Floor
    drawWoodGrain(ctx, 0, 308, 600, 212, '#6b472d', '#3e2718', 7);
    // Right floor area behind velvet ottoman
    ctx.fillStyle = '#332015';
    ctx.fillRect(430, 308, 170, 212);

    // Desk top plank
    drawWoodGrain(ctx, 10, 314, 422, 194, '#83593a', '#563823', 5);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(10, 314, 422, 194);

    // Tooled burgundy leather desk blotter
    ctx.fillStyle = '#5a2224';
    ctx.strokeStyle = '#d4a852';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(142, 336, 266, 156, 5);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(244, 224, 176, 0.22)';
    ctx.strokeRect(148, 342, 254, 144);

    // 7. DIFF #8: desk_lamp (80, 326) — Glowing Brass Desk Oil Lamp
    ctx.save();
    drawWindowBeam(
      ctx,
      54,
      332,
      106,
      332,
      166,
      432,
      16,
      432,
      has('desk_lamp') ? 'rgba(130, 230, 175, 0.22)' : 'rgba(255, 218, 128, 0.26)',
      'rgba(255, 218, 128, 0)',
    );
    drawSoftShadow(ctx, 80, 386, 30, 10, 0.38);

    // Brass oil reservoir base
    ctx.fillStyle = '#d6a84f';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(80, 382, 24, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(80, 366, 18, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (has('desk_lamp')) {
      // Opaline emerald bell shade + curved brass side handle
      const sg = ctx.createLinearGradient(54, 304, 106, 348);
      sg.addColorStop(0, '#44aa80');
      sg.addColorStop(1, '#1c5c43');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.moveTo(62, 312);
      ctx.quadraticCurveTo(80, 298, 98, 312);
      ctx.lineTo(108, 348);
      ctx.lineTo(52, 348);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Small curved brass finger ring on left
      ctx.strokeStyle = '#e8c470';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(58, 368, 7, Math.PI * 0.5, Math.PI * 1.6);
      ctx.stroke();
    } else {
      // Ribbed warm amber glass hurricane chimney + glowing flame + wick wheel
      const cg = ctx.createRadialGradient(80, 330, 4, 80, 330, 26);
      cg.addColorStop(0, 'rgba(255, 242, 182, 0.92)');
      cg.addColorStop(0.55, 'rgba(246, 178, 78, 0.72)');
      cg.addColorStop(1, 'rgba(180, 92, 28, 0.45)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.ellipse(80, 330, 21, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Inner flame teardrop
      ctx.fillStyle = '#fff5cc';
      ctx.beginPath();
      ctx.moveTo(80, 318);
      ctx.quadraticCurveTo(87, 330, 80, 338);
      ctx.quadraticCurveTo(73, 330, 80, 318);
      ctx.fill();

      // Brass chimney collar & adjustment wheel
      ctx.fillStyle = '#e5be6c';
      ctx.fillRect(68, 304, 24, 6);
      ctx.strokeRect(68, 304, 24, 6);
      ctx.beginPath();
      ctx.arc(104, 356, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // 8. DIFF #9: ship_bottle (206, 366) — Ship-in-a-Bottle on Wooden Cradle
    ctx.save();
    drawSoftShadow(ctx, 206, 392, 46, 11, 0.35);

    // Carved wooden cradle feet
    ctx.fillStyle = '#4e2f1c';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.fillRect(174, 384, 60, 8);
    ctx.strokeRect(174, 384, 60, 8);

    // Glass bottle silhouette
    ctx.fillStyle = 'rgba(196, 228, 224, 0.32)';
    ctx.strokeStyle = '#d4eae4';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(160, 344, 78, 42, 16);
    ctx.fill();
    ctx.stroke();
    // Bottle neck
    ctx.fillRect(236, 357, 16, 16);
    ctx.strokeRect(236, 357, 16, 16);

    // Bottle stopper (plain cork vs crimson wax seal)
    if (has('ship_bottle')) {
      ctx.fillStyle = '#c83422';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.1;
      ctx.fillRect(246, 355, 10, 20);
      ctx.strokeRect(246, 355, 10, 20);
    } else {
      ctx.fillStyle = '#b4824a';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.1;
      ctx.fillRect(248, 358, 8, 14);
      ctx.strokeRect(248, 358, 8, 14);
    }

    // Blue painted sea strip inside bottle
    ctx.fillStyle = '#255678';
    ctx.fillRect(166, 374, 66, 8);

    // Miniature ship hull
    ctx.fillStyle = '#4c2817';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(174, 370);
    ctx.lineTo(222, 370);
    ctx.lineTo(216, 377);
    ctx.lineTo(180, 377);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sails (3 cream sails + red pennant vs 2 crimson sails)
    if (has('ship_bottle')) {
      ctx.fillStyle = '#cf462f';
      for (const mx of [188, 208]) {
        ctx.beginPath();
        ctx.moveTo(mx, 350);
        ctx.quadraticCurveTo(mx + 9, 359, mx + 2, 368);
        ctx.lineTo(mx - 6, 368);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = '#f8eed6';
      for (const mx of [182, 198, 214]) {
        ctx.beginPath();
        ctx.moveTo(mx, 349);
        ctx.quadraticCurveTo(mx + 7, 358, mx + 1, 368);
        ctx.lineTo(mx - 5, 368);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      // Red masthead pennant
      ctx.fillStyle = '#d4442a';
      ctx.beginPath();
      ctx.moveTo(198, 349);
      ctx.lineTo(208, 347);
      ctx.lineTo(198, 352);
      ctx.closePath();
      ctx.fill();
    }

    // Bottle glass specular highlight
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(170, 349);
    ctx.lineTo(226, 349);
    ctx.stroke();
    ctx.restore();

    // 9. DIFF #10: stacked_folios (108, 454) — Stacked Leather Folios, Spectacles & Brass Key
    ctx.save();
    drawSoftShadow(ctx, 108, 484, 72, 14, 0.4);
    drawBookSpine(ctx, 34, 464, 144, 20, '#6e261f', '#e6c06e', 3);
    drawBookSpine(ctx, 44, 446, 128, 18, '#254f41', '#e6c06e', 2);

    // Top folio cover surface
    ctx.fillStyle = '#335c4b';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.fillRect(46, 434, 124, 14);
    ctx.strokeRect(46, 434, 124, 14);

    // Spectacles & Key
    if (has('stacked_folios')) {
      // Cobalt-tinted square spectacles + silver key with crimson tassel pointing left
      ctx.strokeStyle = '#3a2414';
      ctx.lineWidth = 2.2;
      ctx.fillStyle = 'rgba(110, 175, 215, 0.55)';
      ctx.fillRect(58, 424, 18, 13);
      ctx.strokeRect(58, 424, 18, 13);
      ctx.fillRect(84, 424, 18, 13);
      ctx.strokeRect(84, 424, 18, 13);
      ctx.beginPath();
      ctx.moveTo(76, 430);
      ctx.lineTo(84, 430);
      ctx.stroke();

      // Silver key pointing left + red tassel
      ctx.strokeStyle = '#d4dce6';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(146, 438, 6.5, 0, Math.PI * 2);
      ctx.moveTo(140, 438);
      ctx.lineTo(116, 438);
      ctx.moveTo(120, 438);
      ctx.lineTo(120, 444);
      ctx.moveTo(125, 438);
      ctx.lineTo(125, 443);
      ctx.stroke();
      ctx.strokeStyle = '#d4442a';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(152, 438);
      ctx.lineTo(164, 446);
      ctx.stroke();
    } else {
      // Round gold pince-nez spectacles + ornate brass key pointing right
      ctx.strokeStyle = '#f0ca72';
      ctx.lineWidth = 2.2;
      ctx.fillStyle = 'rgba(248, 240, 214, 0.42)';
      ctx.beginPath();
      ctx.arc(70, 432, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(94, 432, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(82, 431, 4, Math.PI, 0);
      ctx.stroke();

      // Ornate brass key pointing right
      ctx.strokeStyle = '#e8be60';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(118, 438, 6.5, 0, Math.PI * 2);
      ctx.moveTo(124, 438);
      ctx.lineTo(154, 438);
      ctx.moveTo(146, 438);
      ctx.lineTo(146, 444);
      ctx.moveTo(152, 438);
      ctx.lineTo(152, 444);
      ctx.stroke();
    }
    ctx.restore();

    // 10. DIFF #12: celestial_globe (362, 362) — Celestial Globe on Mahogany Stand
    ctx.save();
    drawSoftShadow(ctx, 362, 412, 34, 10, 0.38);

    // Turned mahogany tripod stand
    ctx.fillStyle = '#572d1d';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(362, 408, 26, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(357, 392, 10, 15);
    ctx.strokeRect(357, 392, 10, 15);

    // Brass meridian cradle ring
    ctx.strokeStyle = has('celestial_globe') ? '#c93a24' : '#e6be6a';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(362, 358, 34, -Math.PI * 0.65, Math.PI * 0.65);
    ctx.stroke();

    // Globe sphere (deep midnight star globe vs warm parchment antique globe)
    const gg = ctx.createRadialGradient(352, 348, 5, 362, 358, 29);
    if (has('celestial_globe')) {
      gg.addColorStop(0, '#f5e2b5');
      gg.addColorStop(0.65, '#cfa666');
      gg.addColorStop(1, '#855f2c');
    } else {
      gg.addColorStop(0, '#365e8c');
      gg.addColorStop(0.65, '#1d3657');
      gg.addColorStop(1, '#101d33');
    }
    ctx.fillStyle = gg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(362, 358, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ecliptic band & stars
    ctx.strokeStyle = has('celestial_globe') ? '#7d2820' : '#f2cf78';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(362, 358, 28, 9, has('celestial_globe') ? -0.32 : 0.32, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = has('celestial_globe') ? '#3a2514' : '#fae8b4';
    for (const [gx, gy] of [
      [352, 346],
      [370, 348],
      [356, 368],
      [374, 366],
      [362, 356],
    ]) {
      ctx.beginPath();
      ctx.arc(gx, gy, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Top brass finial (original only)
    if (!has('celestial_globe')) {
      ctx.fillStyle = '#f0cc76';
      ctx.beginPath();
      ctx.arc(362, 323, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // 11. DIFF #11: brass_sextant (318, 464) — Brass Sextant on Unrolled Parchment
    ctx.save();
    // Small parchment chart corner
    ctx.fillStyle = '#efe2c4';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(244, 434, 146, 52, 3);
    ctx.fill();
    ctx.stroke();

    // Dotted sea route on parchment
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = '#805232';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(254, 472);
    ctx.quadraticCurveTo(286, 444, 332, 462);
    ctx.stroke();
    ctx.setLineDash([]);

    // Sextant arc & frame
    ctx.save();
    ctx.translate(318, 464);
    ctx.strokeStyle = has('brass_sextant') ? '#4d5d6e' : '#dfa844';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, -10, 26, Math.PI * 0.18, Math.PI * 0.82);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, -10, 28.5, Math.PI * 0.18, Math.PI * 0.82);
    ctx.stroke();

    // Radial arms
    ctx.strokeStyle = has('brass_sextant') ? '#5d7084' : '#d69e3a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(-22, 6);
    ctx.moveTo(0, -10);
    ctx.lineTo(22, 6);
    ctx.stroke();

    // Moving index arm (crimson pointing right vs emerald pointing left)
    ctx.strokeStyle = has('brass_sextant') ? '#24805c' : '#cc3822';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(has('brass_sextant') ? -10 : 12, 16);
    ctx.stroke();

    // Pivot mirror knob
    ctx.fillStyle = '#f2d07e';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(0, -10, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Companion wax seal / brass compass token beside sextant
    if (has('brass_sextant')) {
      drawWaxSeal(ctx, -46, 0, 8, '#267d5a');
    } else {
      drawWaxSeal(ctx, -46, 0, 8, '#c93822');
    }
    ctx.restore();
    ctx.restore();

    // 12. DIFF #13: ottoman_cat (500, 436) — Sleeping Ginger Cat on Tufted Velvet Ottoman
    ctx.save();
    drawSoftShadow(ctx, 502, 488, 72, 18, 0.45);

    // Turned wooden ottoman legs
    ctx.fillStyle = '#4c2c1a';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.fillRect(452, 464, 12, 24);
    ctx.strokeRect(452, 464, 12, 24);
    ctx.fillRect(540, 464, 12, 24);
    ctx.strokeRect(540, 464, 12, 24);

    // Velvet ottoman cushion (burgundy vs teal)
    const otGrad = ctx.createRadialGradient(492, 440, 12, 502, 452, 72);
    if (has('ottoman_cat')) {
      otGrad.addColorStop(0, '#2e7d70');
      otGrad.addColorStop(1, '#16463f');
    } else {
      otGrad.addColorStop(0, '#9a303c');
      otGrad.addColorStop(1, '#581822');
    }
    ctx.fillStyle = otGrad;
    ctx.strokeStyle = '#dfb55f';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(436, 432, 132, 38, 18);
    ctx.fill();
    ctx.stroke();

    // Gold braided trim buttons
    ctx.fillStyle = '#f0cc76';
    for (const bx of [462, 502, 542]) {
      ctx.beginPath();
      ctx.arc(bx, 454, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Sleeping ginger cat on top
    drawSleepingCat(
      ctx,
      502,
      428,
      has('ottoman_cat') ? '#e0a25e' : '#c96828',
      has('ottoman_cat') ? '#874f1e' : '#6d2d0d',
      has('ottoman_cat') ? '#d4442a' : '#268566',
      has('ottoman_cat'),
    );

    // Cozy faint warm cup steam near desk edge for atmosphere
    drawSteamCurl(ctx, 272, 356, 14, 'rgba(248, 240, 224, 0.25)');
    ctx.restore();

    drawPlateBorder(ctx, 600, 520);
  },
};
