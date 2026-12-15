import {
  INK,
  drawArchPath,
  drawBrassFrame,
  drawPlateBorder,
  drawSoftShadow,
  drawSteamCurl,
  drawWindowBeam,
  drawWoodGrain,
} from './palette.js';

export const patisseriePlate = {
  id: 'patisserie',
  roman: 'V',
  title: 'Midnight Patisserie',
  tier: 'Grandmaster',
  activeCount: 12,
  timeLimit: 150,
  differences: [
    { id: 'cafe_awning', label: 'Striped Awning', x: 130, y: 66, radius: 28, category: 'awning', quadrant: 'TL' },
    { id: 'midnight_moon', label: 'Midnight Sky', x: 84, y: 146, radius: 26, category: 'sky', quadrant: 'TL' },
    { id: 'street_lamp', label: 'Parisian Streetlamp', x: 192, y: 174, radius: 28, category: 'light', quadrant: 'TL' },
    { id: 'copper_pans', label: 'Copper Pans & Whisk', x: 326, y: 84, radius: 32, category: 'cookware', quadrant: 'TR' },
    { id: 'chalkboard_menu', label: 'Chalkboard Menu', x: 504, y: 108, radius: 34, category: 'sign', quadrant: 'TR' },
    { id: 'espresso_machine', label: 'Espresso Machine', x: 312, y: 214, radius: 32, category: 'machine', quadrant: 'TR' },
    { id: 'pastry_boxes', label: 'Pastry Boxes', x: 422, y: 234, radius: 28, category: 'prop', quadrant: 'TR' },
    { id: 'flour_jar', label: 'Flour Jar & Pin', x: 528, y: 274, radius: 28, category: 'prop', quadrant: 'BR' },
    { id: 'berry_tart', label: 'Glazed Berry Tart', x: 92, y: 344, radius: 30, category: 'pastry', quadrant: 'BL' },
    { id: 'cherry_cake', label: 'Frosted Layer Cake', x: 218, y: 334, radius: 32, category: 'pastry', quadrant: 'BL' },
    { id: 'chocolate_eclairs', label: 'Chocolate Éclairs', x: 104, y: 452, radius: 30, category: 'pastry', quadrant: 'BL' },
    { id: 'mille_feuille', label: 'Mille-Feuille', x: 234, y: 454, radius: 30, category: 'pastry', quadrant: 'BL' },
    { id: 'macaron_pyramid', label: 'Macaron Pyramid', x: 356, y: 354, radius: 32, category: 'pastry', quadrant: 'BR' },
    { id: 'cafe_tray', label: 'Service Tray & Bell', x: 492, y: 426, radius: 34, category: 'prop', quadrant: 'BR' },
  ],

  render(ctx, diffSet) {
    const has = (id) => diffSet.has(id);

    // 1. Warm Viennese/Parisian cream-and-walnut tiled bakery wall
    const wallGrad = ctx.createLinearGradient(0, 0, 0, 300);
    wallGrad.addColorStop(0, '#4f3528');
    wallGrad.addColorStop(0.55, '#6a4936');
    wallGrad.addColorStop(1, '#4b3326');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, 600, 305);

    // Subtle cream subway tile backsplash behind counter
    ctx.fillStyle = '#e7dac0';
    ctx.fillRect(236, 174, 356, 122);
    ctx.strokeStyle = 'rgba(130, 102, 74, 0.25)';
    ctx.lineWidth = 1;
    for (let ty = 190; ty < 296; ty += 16) {
      ctx.beginPath();
      ctx.moveTo(236, ty);
      ctx.lineTo(592, ty);
      ctx.stroke();
    }
    for (let row = 0; row < 8; row++) {
      const offset = (row % 2) * 18;
      for (let tx = 236 + offset; tx < 592; tx += 36) {
        ctx.beginPath();
        ctx.moveTo(tx, 174 + row * 16);
        ctx.lineTo(tx, 174 + (row + 1) * 16);
        ctx.stroke();
      }
    }

    // Brass trim rail above tile
    ctx.fillStyle = '#d4a64e';
    ctx.fillRect(236, 170, 356, 5);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(236, 170, 356, 5);

    // 2. Tall Arched Café Window (left wall, x: 34..226, y: 24..274)
    ctx.save();
    drawArchPath(ctx, 32, 22, 196, 252);
    ctx.fillStyle = '#2c1d14';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#755238';
    ctx.stroke();

    ctx.save();
    drawArchPath(ctx, 40, 30, 180, 236);
    ctx.clip();

    // Midnight Parisian sky
    const sky = ctx.createLinearGradient(0, 30, 0, 266);
    sky.addColorStop(0, '#0d162c');
    sky.addColorStop(0.58, '#1e3054');
    sky.addColorStop(1, '#3d405e');
    ctx.fillStyle = sky;
    ctx.fillRect(40, 30, 180, 236);

    // Distant Mansard rooftops
    ctx.fillStyle = '#141928';
    ctx.beginPath();
    ctx.moveTo(40, 266);
    ctx.lineTo(40, 224);
    ctx.lineTo(74, 206);
    ctx.lineTo(106, 218);
    ctx.lineTo(142, 202);
    ctx.lineTo(176, 216);
    ctx.lineTo(220, 204);
    ctx.lineTo(220, 266);
    ctx.closePath();
    ctx.fill();

    // Lit Parisian dormer windows
    ctx.fillStyle = '#f3c162';
    ctx.fillRect(66, 226, 6, 9);
    ctx.fillRect(138, 222, 6, 9);
    ctx.fillRect(150, 226, 6, 9);

    // Stars
    ctx.fillStyle = '#f8eccb';
    for (const [sx, sy, sr] of [
      [58, 120, 1.3],
      [128, 114, 1.5],
      [158, 126, 1.2],
      [112, 166, 1.1],
    ]) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // DIFF #2: midnight_moon (84, 146)
    ctx.save();
    if (has('midnight_moon')) {
      // Full pale silver moon + trailing mist cloud
      const mg = ctx.createRadialGradient(84, 144, 5, 84, 144, 24);
      mg.addColorStop(0, 'rgba(232, 240, 255, 0.72)');
      mg.addColorStop(1, 'rgba(232, 240, 255, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(84, 144, 24, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#edf2fc';
      ctx.beginPath();
      ctx.arc(84, 144, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(182, 198, 224, 0.45)';
      ctx.beginPath();
      ctx.ellipse(92, 156, 22, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Warm golden crescent moon + bright companion star
      ctx.fillStyle = '#fae39c';
      ctx.beginPath();
      ctx.arc(84, 146, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#192a4a';
      ctx.beginPath();
      ctx.arc(91, 142, 12.5, 0, Math.PI * 2);
      ctx.fill();

      // 4-point star beside crescent
      ctx.fillStyle = '#fff1be';
      ctx.beginPath();
      ctx.moveTo(104, 134);
      ctx.lineTo(106, 139);
      ctx.lineTo(111, 141);
      ctx.lineTo(106, 143);
      ctx.lineTo(104, 148);
      ctx.lineTo(102, 143);
      ctx.lineTo(97, 141);
      ctx.lineTo(102, 139);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // DIFF #3: street_lamp (192, 174)
    ctx.save();
    // Wrought-iron post & scroll bracket
    ctx.strokeStyle = '#1b1d24';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(192, 266);
    ctx.lineTo(192, 186);
    ctx.stroke();

    if (has('street_lamp')) {
      // Cool unlit pale-blue globe with dual side scrolls (no golden halo or flower basket)
      ctx.strokeStyle = '#1b1d24';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(178, 196, 8, -0.4, Math.PI);
      ctx.arc(206, 196, 8, 0, Math.PI + 0.4);
      ctx.stroke();

      ctx.fillStyle = '#9bb8d4';
      ctx.strokeStyle = '#1b1d24';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(192, 170, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Warm amber glowing hexagonal streetlamp + hanging red geranium basket
      const lg = ctx.createRadialGradient(192, 170, 4, 192, 170, 32);
      lg.addColorStop(0, 'rgba(255, 224, 132, 0.88)');
      lg.addColorStop(1, 'rgba(255, 224, 132, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(192, 170, 32, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffe082';
      ctx.strokeStyle = '#1b1d24';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(182, 160);
      ctx.lineTo(202, 160);
      ctx.lineTo(198, 184);
      ctx.lineTo(186, 184);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Lamp crown cap
      ctx.fillStyle = '#1b1d24';
      ctx.beginPath();
      ctx.moveTo(178, 160);
      ctx.lineTo(192, 148);
      ctx.lineTo(206, 160);
      ctx.closePath();
      ctx.fill();

      // Hanging flower basket on left bracket
      ctx.strokeStyle = '#1b1d24';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(192, 196);
      ctx.lineTo(172, 196);
      ctx.stroke();
      ctx.fillStyle = '#6c4224';
      ctx.beginPath();
      ctx.arc(172, 204, 9, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = '#2d7d4e';
      ctx.beginPath();
      ctx.ellipse(172, 202, 10, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e04234';
      ctx.beginPath();
      ctx.arc(168, 200, 3, 0, Math.PI * 2);
      ctx.arc(175, 199, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Window mullions behind awning
    ctx.strokeStyle = '#332419';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(130, 74);
    ctx.lineTo(130, 266);
    ctx.moveTo(40, 190);
    ctx.lineTo(220, 190);
    ctx.stroke();

    // DIFF #1: cafe_awning (130, 66) — Scalloped Striped Café Awning
    ctx.save();
    const stripeCount = 8;
    const stripeW = 180 / stripeCount;
    const awningColor = has('cafe_awning') ? '#1f6d58' : '#b83226';
    for (let i = 0; i < stripeCount; i++) {
      const sx = 40 + i * stripeW;
      ctx.fillStyle = i % 2 === 0 ? awningColor : '#f4ead2';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.1;
      ctx.fillRect(sx, 30, stripeW, 44);
      ctx.strokeRect(sx, 30, stripeW, 44);

      // Scalloped hem
      ctx.beginPath();
      ctx.arc(sx + stripeW / 2, 74, stripeW / 2, 0, Math.PI);
      ctx.fill();
      ctx.stroke();

      // Gold trim bobbles on altered awning only
      if (has('cafe_awning')) {
        ctx.fillStyle = '#f2cc72';
        ctx.beginPath();
        ctx.arc(sx + stripeW / 2, 85, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.restore();
    ctx.restore();

    // Window sill
    ctx.fillStyle = '#6f4e34';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.fillRect(26, 266, 208, 12);
    ctx.strokeRect(26, 266, 208, 12);
    ctx.restore();

    // 3. DIFF #4: copper_pans (326, 84) — Hanging Copper Pans & Pastry Whisks
    ctx.save();
    // Wrought iron hanging bar
    ctx.strokeStyle = '#231b16';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(250, 44);
    ctx.lineTo(410, 44);
    ctx.stroke();
    ctx.fillStyle = '#e2ba64';
    ctx.beginPath();
    ctx.arc(250, 44, 4.5, 0, Math.PI * 2);
    ctx.arc(410, 44, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Pan 1 (large copper skillet)
    drawCopperPan(ctx, 282, 44, 24, '#d97a42', '#8f3f19');
    // Pan 2 (medium copper pan — rose-copper vs brass-gold in altered)
    drawCopperPan(
      ctx,
      336,
      44,
      19,
      has('copper_pans') ? '#e8c468' : '#cf6f38',
      has('copper_pans') ? '#9a7122' : '#853815',
    );

    // Right tool: Balloon whisk vs small copper saucepan + wooden spoon
    if (has('copper_pans')) {
      drawCopperPan(ctx, 384, 44, 15, '#d97a42', '#8f3f19');
    } else {
      // Brass balloon pastry whisk
      ctx.strokeStyle = '#d4a64c';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(384, 44);
      ctx.lineTo(384, 78);
      ctx.stroke();
      ctx.strokeStyle = '#d6dce2';
      ctx.lineWidth = 1.5;
      for (const rx of [6, 11, 15]) {
        ctx.beginPath();
        ctx.ellipse(384, 96, rx, 19, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();

    // 4. DIFF #5: chalkboard_menu (504, 108) — Hand-Lettered Chalkboard Menu
    ctx.save();
    drawSoftShadow(ctx, 506, 112, 66, 62, 0.34);
    drawBrassFrame(ctx, 442, 44, 124, 116, '#232826');

    // Chalk border ornament
    ctx.strokeStyle = 'rgba(244, 236, 214, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(451, 53, 106, 98);

    ctx.fillStyle = '#f5ecd4';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 11px "Georgia", serif';
    ctx.fillText('— MENU —', 504, 67);

    ctx.font = '700 14px "Georgia", serif';
    ctx.fillText(has('chalkboard_menu') ? 'TARTE  5€' : 'TARTE  4€', 504, 92);
    ctx.fillText(has('chalkboard_menu') ? 'CAFÉ   2€' : 'CAFÉ   3€', 504, 115);

    // Bottom chalk doodle (croissant vs steaming teacup)
    ctx.strokeStyle = '#f3d488';
    ctx.lineWidth = 1.8;
    if (has('chalkboard_menu')) {
      // Teacup chalk doodle
      ctx.beginPath();
      ctx.arc(504, 134, 8, 0, Math.PI);
      ctx.moveTo(496, 134);
      ctx.lineTo(512, 134);
      ctx.moveTo(492, 143);
      ctx.lineTo(516, 143);
      ctx.stroke();
    } else {
      // Croissant chalk doodle
      ctx.beginPath();
      ctx.arc(504, 139, 12, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(504, 139, 7, Math.PI * 1.2, Math.PI * 1.8);
      ctx.stroke();
    }
    ctx.restore();

    // 5. Back Counter Shelf Surface (y: 256..298)
    drawWoodGrain(ctx, 234, 256, 360, 44, '#6d472d', '#492d1b', 3);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(234, 256, 360, 44);

    // 6. DIFF #6: espresso_machine (312, 214) — Brass Espresso Machine & Cups
    ctx.save();
    drawSoftShadow(ctx, 312, 262, 52, 10, 0.35);

    // Brass machine body
    const machGrad = ctx.createLinearGradient(270, 184, 354, 260);
    machGrad.addColorStop(0, '#f2d38a');
    machGrad.addColorStop(0.45, '#c2903b');
    machGrad.addColorStop(1, '#7a521b');
    ctx.fillStyle = machGrad;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(272, 188, 78, 70, 8);
    ctx.fill();
    ctx.stroke();

    // Top boiler dome + eagle/orb finial
    ctx.beginPath();
    ctx.arc(311, 188, 22, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    if (!has('espresso_machine')) {
      ctx.fillStyle = '#fae094';
      ctx.beginPath();
      ctx.arc(311, 161, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Pressure gauge dial
    ctx.fillStyle = '#fbf4e2';
    ctx.beginPath();
    ctx.arc(311, 208, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = has('espresso_machine') ? '#1e6c50' : '#c43622';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(311, 208);
    ctx.lineTo(has('espresso_machine') ? 319 : 302, 202);
    ctx.stroke();

    // Drip recess & porcelain espresso cup
    ctx.fillStyle = '#2d1e15';
    ctx.fillRect(284, 228, 54, 24);
    ctx.strokeRect(284, 228, 54, 24);

    // Porcelain cup (crimson band + steam vs cobalt band, no steam)
    ctx.fillStyle = '#f8f2e6';
    ctx.beginPath();
    ctx.roundRect(302, 236, 18, 15, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = has('espresso_machine') ? '#265c96' : '#c93824';
    ctx.fillRect(303, 240, 16, 4);

    if (!has('espresso_machine')) {
      drawSteamCurl(ctx, 308, 234, 15);
      drawSteamCurl(ctx, 315, 234, 13);
    }
    ctx.restore();

    // 7. DIFF #7: pastry_boxes (422, 234) — Ribboned Pastel Pastry Boxes
    ctx.save();
    drawSoftShadow(ctx, 422, 264, 42, 8, 0.3);

    // Bottom cream box
    ctx.fillStyle = '#f4ead0';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.fillRect(386, 238, 72, 24);
    ctx.strokeRect(386, 238, 72, 24);
    ctx.fillStyle = has('pastry_boxes') ? '#2c7e5d' : '#d65e68';
    ctx.fillRect(418, 238, 8, 24);

    // Top gift box (blush pink + gold ribbon vs pistachio green + vermilion ribbon)
    ctx.fillStyle = has('pastry_boxes') ? '#96c9a2' : '#ebb2b6';
    ctx.fillRect(394, 212, 56, 26);
    ctx.strokeRect(394, 212, 56, 26);
    ctx.fillStyle = has('pastry_boxes') ? '#c93824' : '#e5b856';
    ctx.fillRect(418, 212, 8, 26);
    ctx.fillRect(394, 221, 56, 6);

    // Satin ribbon bow on top
    ctx.beginPath();
    ctx.ellipse(414, 208, 9, 5, -0.3, 0, Math.PI * 2);
    ctx.ellipse(430, 208, 9, 5, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // 8. DIFF #8: flour_jar (528, 274) — Glass Flour Jar & Rolling Pin
    ctx.save();
    drawSoftShadow(ctx, 528, 294, 44, 8, 0.32);

    // Glass apothecary flour jar
    ctx.fillStyle = 'rgba(232, 242, 244, 0.45)';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(506, 222, 42, 54, 8);
    ctx.fill();
    ctx.stroke();

    // White flour fill inside jar (full vs half-full)
    ctx.fillStyle = '#faf5e8';
    const flourY = has('flour_jar') ? 252 : 234;
    ctx.fillRect(508, flourY, 38, 274 - flourY);

    // Label
    ctx.fillStyle = '#efe2c2';
    ctx.fillRect(509, 244, 36, 14);
    ctx.strokeRect(509, 244, 36, 14);
    ctx.fillStyle = '#3c281a';
    ctx.font = '700 6.5px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FARINE', 527, 251.5, 31);

    // Jar lid (wooden cork knob vs crimson cloth tie)
    if (has('flour_jar')) {
      ctx.fillStyle = '#c83828';
      ctx.beginPath();
      ctx.roundRect(502, 214, 50, 12, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f2d07e';
      ctx.fillRect(504, 224, 46, 3);
    } else {
      ctx.fillStyle = '#9b683b';
      ctx.fillRect(512, 214, 30, 9);
      ctx.strokeRect(512, 214, 30, 9);
      ctx.beginPath();
      ctx.arc(527, 211, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Wooden rolling pin in front of jar (warm beechwood with red handles vs omitted/vertical scoop)
    if (!has('flour_jar')) {
      ctx.fillStyle = '#d4a36a';
      ctx.fillRect(492, 278, 72, 12);
      ctx.strokeRect(492, 278, 72, 12);
      ctx.fillStyle = '#b83224';
      ctx.fillRect(480, 280, 12, 8);
      ctx.strokeRect(480, 280, 12, 8);
      ctx.fillRect(564, 280, 12, 8);
      ctx.strokeRect(564, 280, 12, 8);
    } else {
      // Short brass flour scoop angled on counter
      ctx.fillStyle = '#e0b55c';
      ctx.beginPath();
      ctx.roundRect(496, 278, 34, 11, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#6f4224';
      ctx.fillRect(530, 281, 24, 6);
      ctx.strokeRect(530, 281, 24, 6);
    }
    ctx.restore();

    // 9. Foreground Carrara Marble Bakery Counter & Brass Glass Vitrine (y: 294..520)
    const marble = ctx.createLinearGradient(0, 294, 0, 520);
    marble.addColorStop(0, '#f4ede0');
    marble.addColorStop(0.55, '#e2d5bf');
    marble.addColorStop(1, '#c4b296');
    ctx.fillStyle = marble;
    ctx.fillRect(0, 294, 600, 226);

    // Subtle marble veining
    ctx.strokeStyle = 'rgba(128, 114, 98, 0.2)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(14, 318);
    ctx.bezierCurveTo(140, 340, 260, 306, 440, 336);
    ctx.moveTo(410, 480);
    ctx.bezierCurveTo(480, 456, 530, 492, 592, 466);
    ctx.stroke();

    // Glass pastry vitrine interior backdrop (x: 24..424, y: 298..500)
    ctx.fillStyle = '#382419';
    ctx.fillRect(26, 300, 396, 198);
    const vitrineBg = ctx.createLinearGradient(0, 300, 0, 498);
    vitrineBg.addColorStop(0, '#5a3c29');
    vitrineBg.addColorStop(0.5, '#472e1f');
    vitrineBg.addColorStop(1, '#311e14');
    ctx.fillStyle = vitrineBg;
    ctx.fillRect(30, 304, 388, 190);

    // Warm display light wash inside vitrine
    drawWindowBeam(
      ctx,
      44,
      304,
      404,
      304,
      416,
      494,
      32,
      494,
      'rgba(255, 226, 152, 0.2)',
      'rgba(255, 212, 130, 0.02)',
    );

    // Glass middle shelf bar inside vitrine
    ctx.fillStyle = 'rgba(218, 238, 240, 0.28)';
    ctx.fillRect(30, 392, 388, 7);
    ctx.strokeStyle = '#d4a852';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(30, 392, 388, 7);

    // 10. DIFF #9: berry_tart (92, 344) — Glazed Berry Tart on Brass Pedestal
    ctx.save();
    drawCakeStand(ctx, 92, 386, 38);
    // Golden fluted pastry shell
    ctx.fillStyle = '#cf9246';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(92, 356, 30, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(64, 346, 56, 10);
    ctx.strokeRect(64, 346, 56, 10);

    if (has('berry_tart')) {
      // Golden glazed apricot slices + central blackberry & powdered sugar ring
      ctx.fillStyle = '#f2a438';
      ctx.beginPath();
      ctx.ellipse(92, 346, 26, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f7d16c';
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI * 2) / 6;
        ctx.beginPath();
        ctx.arc(92 + Math.cos(a) * 14, 345 + Math.sin(a) * 4.5, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#2d2248';
      ctx.beginPath();
      ctx.arc(92, 344, 5.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Ruby strawberries, cobalt blueberries & twin emerald mint leaves
      ctx.fillStyle = '#f8e6bd';
      ctx.beginPath();
      ctx.ellipse(92, 346, 26, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      for (const [bx, by, col] of [
        [76, 344, '#d43228'],
        [86, 341, '#264488'],
        [98, 341, '#d43228'],
        [108, 345, '#264488'],
        [92, 347, '#d43228'],
        [81, 348, '#264488'],
      ]) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(bx, by, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
      // Twin mint leaves on top
      ctx.fillStyle = '#2e9158';
      ctx.beginPath();
      ctx.ellipse(88, 333, 7, 3.5, -0.4, 0, Math.PI * 2);
      ctx.ellipse(98, 333, 7, 3.5, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // 11. DIFF #10: cherry_cake (218, 334) — Frosted Layer Cake with Cherries
    ctx.save();
    drawCakeStand(ctx, 218, 386, 44);
    const cakeBody = has('cherry_cake') ? '#f2b8c4' : '#f8f0dc';
    const dripColor = has('cherry_cake') ? '#e8bc54' : '#4a2618';

    // Sponge/frosting cylinder
    ctx.fillStyle = cakeBody;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(184, 324, 68, 42, 6);
    ctx.fill();
    ctx.stroke();

    // Mid-layer ribbon stripe
    ctx.fillStyle = has('cherry_cake') ? '#c93c54' : '#d49a52';
    ctx.fillRect(185, 344, 66, 5);

    // Top glaze & drips
    ctx.fillStyle = dripColor;
    ctx.beginPath();
    ctx.ellipse(218, 326, 34, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    for (const [dx, dh] of [
      [194, 14],
      [208, 10],
      [224, 16],
      [238, 11],
    ]) {
      ctx.beginPath();
      ctx.roundRect(dx - 3.5, 326, 7, dh, 3);
      ctx.fill();
    }

    // Cherries on top (3 ruby cherries vs 5 cherries with gold stars)
    const cherryXs = has('cherry_cake') ? [196, 207, 218, 229, 240] : [202, 218, 234];
    for (const cx of cherryXs) {
      ctx.fillStyle = '#cc2622';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, 319, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#3b6a2c';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(cx, 314);
      ctx.quadraticCurveTo(cx + 3, 308, cx + 6, 307);
      ctx.stroke();
    }
    ctx.restore();

    // 12. DIFF #13: macaron_pyramid (356, 354) — Pastel Macaron Pyramid
    ctx.save();
    drawCakeStand(ctx, 356, 386, 40);
    const tierColors = has('macaron_pyramid')
      ? ['#9b7ec4', '#d85b7c', '#f4e8c6', '#4a2618']
      : ['#eb94a4', '#8cc996', '#f6dc7a', '#e8be5a'];

    const rows = [
      { y: 360, count: 4, color: tierColors[0] },
      { y: 346, count: 3, color: tierColors[1] },
      { y: 332, count: 2, color: tierColors[2] },
      { y: 318, count: 1, color: tierColors[3] },
    ];
    for (const row of rows) {
      const startX = 356 - ((row.count - 1) * 16) / 2;
      for (let i = 0; i < row.count; i++) {
        const mx = startX + i * 16;
        ctx.fillStyle = row.color;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(mx, row.y, 8, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Cream filling band
        ctx.fillStyle = '#fff6e4';
        ctx.fillRect(mx - 7, row.y - 1, 14, 2.2);
      }
    }
    ctx.restore();

    // 13. DIFF #11: chocolate_eclairs (104, 452) — Glazed Chocolate Éclairs Platter
    ctx.save();
    // Porcelain platter with lace rim
    ctx.fillStyle = '#f6efe0';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(104, 464, 54, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const eclairSpecs = has('chocolate_eclairs')
      ? [
          { x: 104, y: 444, glaze: '#66a868', drizzle: '#f7f0dc' },
          { x: 96, y: 458, glaze: '#3d1f12', drizzle: '#f2cc6c' },
          { x: 112, y: 472, glaze: '#3d1f12', drizzle: '#f2cc6c' },
        ]
      : [
          { x: 104, y: 444, glaze: '#3d1f12', drizzle: '#f2cc6c' },
          { x: 96, y: 458, glaze: '#3d1f12', drizzle: '#f2cc6c' },
          { x: 112, y: 472, glaze: '#3d1f12', drizzle: '#f2cc6c' },
        ];

    for (const e of eclairSpecs) {
      // Choux pastry base
      ctx.fillStyle = '#d49a54';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(e.x - 28, e.y - 6, 56, 13, 6);
      ctx.fill();
      ctx.stroke();
      // Glaze top
      ctx.fillStyle = e.glaze;
      ctx.beginPath();
      ctx.roundRect(e.x - 26, e.y - 7, 52, 8, 4);
      ctx.fill();
      ctx.stroke();
      // Gold flecks / drizzle
      ctx.fillStyle = e.drizzle;
      ctx.fillRect(e.x - 14, e.y - 5, 7, 2.5);
      ctx.fillRect(e.x + 6, e.y - 5, 7, 2.5);
    }
    ctx.restore();

    // 14. DIFF #12: mille_feuille (234, 454) — Layered Mille-Feuille Platter
    ctx.save();
    ctx.fillStyle = '#f6efe0';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(234, 466, 52, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Two crisp Napoleon / mille-feuille rectangles
    for (const [mx, my] of [
      [204, 438],
      [238, 446],
    ]) {
      // Puff pastry & custard layers
      ctx.fillStyle = '#c9883c';
      ctx.fillRect(mx, my, 32, 24);
      ctx.fillStyle = '#fae8b6';
      ctx.fillRect(mx + 1, my + 6, 30, 5);
      ctx.fillRect(mx + 1, my + 15, 30, 5);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(mx, my, 32, 24);

      // Top icing (feathered ivory/espresso vs warm amber caramel + berry vs violet)
      ctx.fillStyle = has('mille_feuille') ? '#d88b34' : '#f8f2e4';
      ctx.fillRect(mx, my - 4, 32, 6);
      ctx.strokeRect(mx, my - 4, 32, 6);

      ctx.strokeStyle = has('mille_feuille') ? '#f8f2e4' : '#4a2818';
      ctx.lineWidth = 1.2;
      for (let sx = mx + 5; sx < mx + 30; sx += 7) {
        ctx.beginPath();
        ctx.moveTo(sx, my - 3);
        ctx.lineTo(sx + 2, my + 1);
        ctx.stroke();
      }

      // Garnish
      ctx.fillStyle = has('mille_feuille') ? '#7d4ea8' : '#cc2c2c';
      ctx.beginPath();
      ctx.arc(mx + 16, my - 6, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
    ctx.restore();

    // Small decorative tartlets on right lower vitrine (static, well clear of differences)
    ctx.save();
    ctx.fillStyle = '#f4ead2';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(364, 466, 38, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    for (const tx of [348, 364, 380]) {
      ctx.fillStyle = '#d49446';
      ctx.beginPath();
      ctx.arc(tx, 460, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f8e6b4';
      ctx.beginPath();
      ctx.arc(tx, 458, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Vitrine brass frame & glass specular streaks
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 250, 236, 0.2)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(64, 304);
    ctx.lineTo(36, 380);
    ctx.moveTo(270, 304);
    ctx.lineTo(234, 404);
    ctx.stroke();

    ctx.strokeStyle = '#d9ac54';
    ctx.lineWidth = 5;
    ctx.strokeRect(26, 300, 396, 198);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(23.5, 297.5, 401, 203);
    ctx.restore();

    // 15. DIFF #14: cafe_tray (492, 426) — Marble Counter Service Tray, Croissant & Brass Bell
    ctx.save();
    drawSoftShadow(ctx, 506, 464, 68, 22, 0.34);

    // Oval brass-rimmed serving tray
    ctx.fillStyle = '#5d3422';
    ctx.strokeStyle = '#e5be6a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(504, 444, 64, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Porcelain café plate & pastry
    ctx.fillStyle = '#faf3e4';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(480, 446, 26, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (has('cafe_tray')) {
      // Dusted rectangular pain au chocolat
      ctx.fillStyle = '#b97834';
      ctx.beginPath();
      ctx.roundRect(464, 434, 32, 18, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#482414';
      ctx.fillRect(466, 442, 28, 3);
      ctx.fillStyle = 'rgba(255, 252, 244, 0.85)';
      ctx.fillRect(470, 436, 20, 4);
    } else {
      // Curved golden butter croissant
      ctx.fillStyle = '#df9a3c';
      ctx.beginPath();
      ctx.ellipse(480, 442, 20, 10, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#8d5318';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(474, 442, 8, -1.1, 1.1);
      ctx.arc(486, 442, 8, -1.1, 1.1);
      ctx.stroke();
    }

    // Café cup on right of tray (emerald saucer vs ruby cup)
    ctx.fillStyle = has('cafe_tray') ? '#b63226' : '#f8f1e4';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(514, 424, 24, 20, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#6e4024';
    ctx.beginPath();
    ctx.ellipse(526, 425, 11, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    drawSteamCurl(ctx, 526, 420, 16);

    // Vintage brass counter bell (above tray, original) vs silver sugar bowl (altered)
    if (has('cafe_tray')) {
      // Silver lidded sugar bowl
      ctx.fillStyle = '#cfd8e2';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(504, 384, 18, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(504, 370, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Gleaming brass service bell with button
      ctx.fillStyle = '#362418';
      ctx.beginPath();
      ctx.ellipse(504, 392, 20, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e8c062';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(504, 390, 17, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f8e096';
      ctx.fillRect(500, 368, 8, 5);
      ctx.strokeRect(500, 368, 8, 5);
    }
    ctx.restore();

    drawPlateBorder(ctx, 600, 520);
  },
};

function drawCopperPan(ctx, x, barY, radius, lightColor, darkColor) {
  ctx.save();
  // Iron hook & handle
  ctx.strokeStyle = '#2d2219';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, barY);
  ctx.lineTo(x, barY + 26);
  ctx.stroke();

  const grad = ctx.createRadialGradient(x - radius * 0.25, barY + 26 + radius * 0.65, 3, x, barY + 26 + radius, radius);
  grad.addColorStop(0, lightColor);
  grad.addColorStop(1, darkColor);
  ctx.fillStyle = grad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(x, barY + 26 + radius, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Concentric spun-copper specular ring
  ctx.strokeStyle = 'rgba(255, 232, 194, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x, barY + 26 + radius, radius * 0.62, -Math.PI * 0.85, -Math.PI * 0.2);
  ctx.stroke();
  ctx.restore();
}

function drawCakeStand(ctx, cx, baseY, plateHalfW) {
  ctx.save();
  ctx.fillStyle = '#d9ad54';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  // Base foot
  ctx.beginPath();
  ctx.ellipse(cx, baseY, plateHalfW * 0.52, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Pedestal stem
  ctx.fillRect(cx - 4, baseY - 16, 8, 16);
  ctx.strokeRect(cx - 4, baseY - 16, 8, 16);
  // Porcelain dish top
  ctx.fillStyle = '#f6efe0';
  ctx.beginPath();
  ctx.ellipse(cx, baseY - 18, plateHalfW, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
