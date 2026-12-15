// Scene 3: Rooftop Garden in the morning. Planters, a clothesline, bees
// and a little windmill above the city. The palette flips bright after two
// night scenes, and the differences hide in flowers, laundry and insects.

import {
  PANEL, bird, circle, cloud, ellipse, fillRounded, glowDisc, leafyTree,
  polygon, pottedPlant, strokeLine, verticalGradient, windowGrid,
} from './paint-kit.js';
import { seededRandom } from './rng.js';

export const gardenScene = {
  id: 'rooftop-garden',
  name: 'Rooftop Garden',
  place: 'Six floors up, early',
  tagline: 'Tomatoes, laundry and one busy bee.',
  differences: [
    { id: 'missing-cloud', x: 128, y: 84, r: 52, label: 'A cloud drifted away' },
    { id: 'windmill-blades', x: 508, y: 150, r: 48, label: 'The windmill turned' },
    { id: 'shirt-color', x: 212, y: 214, r: 44, label: 'A shirt changed color' },
    { id: 'extra-bee', x: 392, y: 300, r: 38, label: 'Another bee joined in' },
    { id: 'flower-bed', x: 118, y: 452, r: 50, label: 'The flower bed changed color' },
    { id: 'watering-can', x: 318, y: 508, r: 44, label: 'The watering can changed color' },
    { id: 'tomato-count', x: 452, y: 452, r: 46, label: 'A tomato ripened early' },
    { id: 'missing-pot', x: 540, y: 540, r: 42, label: 'A flower pot vanished' },
  ],
  paint(ctx, flags, t) {
    paintMorningSky(ctx, flags, t);
    paintCityBehind(ctx);
    paintRoof(ctx, flags, t);
  },
};

function paintMorningSky(ctx, flags, t) {
  ctx.fillStyle = verticalGradient(ctx, 0, 360, [
    [0, '#7ec8e8'], [0.55, '#b8e2f2'], [1, '#fdf0d0'],
  ]);
  ctx.fillRect(0, 0, PANEL, 400);
  // Sun with soft rays, top right.
  glowDisc(ctx, 522, 66, 96, '#ffd977', 0.55);
  circle(ctx, 522, 66, 34, '#ffdf7e');
  circle(ctx, 522, 66, 27, '#ffeeb0');
  ctx.save();
  ctx.strokeStyle = 'rgba(255,200,90,0.65)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + t * 0.05;
    strokeLine(ctx,
      522 + Math.cos(angle) * 44, 66 + Math.sin(angle) * 44,
      522 + Math.cos(angle) * 58, 66 + Math.sin(angle) * 58, 5, 'rgba(255,200,90,0.65)');
  }
  ctx.restore();
  if (!flags.has('missing-cloud')) cloud(ctx, 128, 84, 1.05, 'rgba(255,255,255,0.95)');
  cloud(ctx, 330, 60, 0.8, 'rgba(255,255,255,0.9)');
  cloud(ctx, 452, 128, 0.62, 'rgba(255,255,255,0.85)');
  cloud(ctx, 84, 168, 0.66, 'rgba(255,255,255,0.8)');
  bird(ctx, 210, 116, 13, '#3a5a78');
  bird(ctx, 258, 96, 10, '#3a5a78');
  bird(ctx, 160, 140, 9, '#4a6e8e', -1);
}

function paintCityBehind(ctx) {
  const towers = [
    { x: -10, w: 84, top: 238, wall: '#9db8cc', seed: 41 },
    { x: 78, w: 64, top: 276, wall: '#b3c6d4', seed: 42 },
    { x: 404, w: 72, top: 258, wall: '#a8bfd0', seed: 43 },
    { x: 528, w: 82, top: 226, wall: '#93aec4', seed: 44 },
  ];
  for (const tower of towers) {
    ctx.fillStyle = tower.wall;
    ctx.fillRect(tower.x, tower.top, tower.w, 392 - tower.top);
    fillRounded(ctx, tower.x - 3, tower.top - 8, tower.w + 6, 12, 4, '#7d99b0');
    windowGrid(ctx, tower.x + 12, tower.top + 16, 2, 3, (tower.w - 18) / 2, 34,
      tower.seed * 77, { litColor: '#eaf6ff', darkColor: '#6e8aa2', litChance: 0.55, frameColor: 'rgba(70,100,130,0.5)' });
  }
  // Water tower silhouette between the buildings.
  fillRounded(ctx, 322, 252, 52, 44, 8, '#8aa6ba');
  polygon(ctx, [[318, 254], [348, 228], [378, 254]], '#6e8aa2');
  strokeLine(ctx, 330, 296, 322, 344, 6, '#6e8aa2');
  strokeLine(ctx, 366, 296, 374, 344, 6, '#6e8aa2');
  strokeLine(ctx, 324, 322, 372, 322, 4, '#6e8aa2');
}

function clothesline(ctx, flags, t) {
  strokeLine(ctx, 84, 150, 84, 330, 7, '#7c5227');
  strokeLine(ctx, 420, 142, 420, 330, 7, '#7c5227');
  const sag = 26 + Math.sin(t * 0.8) * 2;
  ctx.strokeStyle = '#5a6e7e';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(84, 158);
  ctx.quadraticCurveTo(252, 158 + sag * 2, 420, 150);
  ctx.stroke();
  const items = [
    { x: 128, kind: 'sheet', color: '#fdf6e8' },
    { x: 206, kind: 'shirt', color: flags.has('shirt-color') ? '#e25822' : '#2e8b84' },
    { x: 282, kind: 'towel', color: '#ffb3c9' },
    { x: 348, kind: 'shirt', color: '#e8b64c' },
  ];
  for (const item of items) {
    const tLine = (item.x - 84) / 336;
    const y = (1 - tLine) * (1 - tLine) * 158
      + 2 * (1 - tLine) * tLine * (158 + sag * 2) + tLine * tLine * 150;
    const sway = Math.sin(t * 1.4 + item.x * 0.05) * 3;
    ctx.save();
    ctx.translate(item.x, y);
    ctx.rotate(sway * 0.008);
    if (item.kind === 'shirt') {
      polygon(ctx, [
        [-24, 6], [-10, 0], [10, 0], [24, 6], [30, 24], [16, 28],
        [16, 58], [-16, 58], [-16, 28], [-30, 24],
      ], item.color);
      ellipse(ctx, 0, 2, 9, 5, 'rgba(0,0,0,0.18)');
    } else {
      const h = item.kind === 'sheet' ? 66 : 48;
      fillRounded(ctx, -26, 0, 52, h, 4, item.color);
      for (let i = 0; i < 3; i++) {
        strokeLine(ctx, -26, 14 + i * 16, 26, 14 + i * 16, 3, 'rgba(0,0,0,0.08)');
      }
      if (item.kind === 'towel') fillRounded(ctx, -26, h - 12, 52, 7, 3, '#e2587e');
    }
    fillRounded(ctx, -20, -7, 7, 12, 2, '#e8b64c');
    fillRounded(ctx, 13, -7, 7, 12, 2, '#e8b64c');
    ctx.restore();
  }
}

function windmill(ctx, flags, t) {
  strokeLine(ctx, 508, 330, 508, 196, 8, '#8a93a8');
  strokeLine(ctx, 488, 330, 508, 250, 5, '#8a93a8');
  strokeLine(ctx, 528, 330, 508, 250, 5, '#8a93a8');
  const baseAngle = flags.has('windmill-blades') ? Math.PI / 4 : 0;
  const spin = baseAngle + Math.sin(t * 0.6) * 0.06;
  for (let i = 0; i < 4; i++) {
    const angle = spin + (i / 4) * Math.PI * 2;
    ctx.save();
    ctx.translate(508, 150);
    ctx.rotate(angle);
    polygon(ctx, [[0, 0], [13, -52], [-13, -52]], i % 2 ? '#e25822' : '#f2e8d5');
    ctx.restore();
  }
  circle(ctx, 508, 150, 10, '#5b6e82');
  circle(ctx, 508, 150, 4.5, '#e8b64c');
  polygon(ctx, [[508, 196], [544, 186], [544, 206]], '#2e8b84'); // tail vane
}

function bee(ctx, x, y, t, phase) {
  const bob = Math.sin(t * 6 + phase) * 3;
  ctx.save();
  ctx.translate(x, y + bob);
  ellipse(ctx, 0, 0, 13, 9, '#f2c53d');
  fillRounded(ctx, -6, -8, 5, 16, 2, '#33302a');
  fillRounded(ctx, 3, -8, 5, 16, 2, '#33302a');
  ellipse(ctx, -2, -11, 10, 5, 'rgba(220,240,255,0.85)', -0.5);
  ellipse(ctx, 6, -10, 8, 4, 'rgba(220,240,255,0.7)', 0.4);
  circle(ctx, 12, -1, 2, '#33302a');
  ctx.restore();
  // Dotted flight trail.
  ctx.save();
  ctx.fillStyle = 'rgba(90,110,126,0.55)';
  for (let i = 1; i <= 5; i++) {
    circle(ctx, x - i * 13, y + Math.sin(i * 1.2 + phase) * 7, 2.2, 'rgba(90,110,126,0.55)');
  }
  ctx.restore();
}

function flowerBed(ctx, x, y, w, petalColor, centerColor, seed) {
  fillRounded(ctx, x, y, w, 44, 8, '#7c4a2a');
  fillRounded(ctx, x, y, w, 14, 7, '#96603a');
  const rand = seededRandom(seed);
  for (let i = 0; i < 26; i++) {
    const fx = x + 14 + rand.range(0, w - 28);
    const fy = y - rand.range(6, 40);
    strokeLine(ctx, fx, y + 6, fx + rand.range(-4, 4), fy, 3, '#3e7d3a');
    ellipse(ctx, fx - 7, fy + 12, 8, 4, '#4c9448', -0.6);
    for (let p = 0; p < 5; p++) {
      const angle = (p / 5) * Math.PI * 2;
      circle(ctx, fx + Math.cos(angle) * 6.5, fy + Math.sin(angle) * 6.5, 5.5, petalColor);
    }
    circle(ctx, fx, fy, 4.5, centerColor);
  }
  for (let i = 0; i < 14; i++) {
    ellipse(ctx, x + rand.range(8, w - 8), y - rand.range(0, 16),
      rand.range(9, 15), rand.range(5, 8), '#4c9448');
  }
}

function tomatoPlant(ctx, x, groundY, flags) {
  strokeLine(ctx, x, groundY, x, groundY - 128, 6, '#7c5227');
  strokeLine(ctx, x - 34, groundY - 96, x + 34, groundY - 96, 4, '#7c5227');
  strokeLine(ctx, x - 30, groundY - 52, x + 30, groundY - 52, 4, '#7c5227');
  const rand = seededRandom(1212);
  for (let i = 0; i < 22; i++) {
    const lx = x + rand.range(-46, 46);
    const ly = groundY - rand.range(24, 132);
    ellipse(ctx, lx, ly, rand.range(11, 18), rand.range(6, 10),
      rand.pick(['#3e7d3a', '#4c9448', '#5aa854']), rand.range(-0.8, 0.8));
  }
  const tomatoes = [
    [-30, -108, '#e23b2e'], [24, -88, '#e23b2e'], [-8, -64, '#f08a2e'],
    [34, -44, '#e23b2e'], [-36, -34, '#f2c53d'],
  ];
  tomatoes.forEach(([dx, dy, color], i) => {
    const ripe = flags.has('tomato-count') && i === 4;
    circle(ctx, x + dx, groundY + dy, 12, ripe ? '#e23b2e' : color);
    circle(ctx, x + dx - 4, groundY + dy - 4, 3.6, 'rgba(255,255,255,0.55)');
    polygon(ctx, [
      [x + dx - 7, groundY + dy - 10], [x + dx + 7, groundY + dy - 10],
      [x + dx, groundY + dy - 17],
    ], '#3e7d3a');
  });
  fillRounded(ctx, x - 40, groundY - 6, 80, 34, 7, '#a85f36');
  fillRounded(ctx, x - 44, groundY - 14, 88, 13, 5, '#bf7040');
}

function paintRoof(ctx, flags, t) {
  // Parapet and roof deck.
  ctx.fillStyle = '#c9a37e';
  ctx.fillRect(0, 392, PANEL, 208);
  ctx.fillStyle = '#b28a5e';
  ctx.fillRect(0, 392, PANEL, 26);
  for (let x = 0; x < PANEL; x += 60) strokeLine(ctx, x, 392, x, 418, 3, 'rgba(90,60,30,0.4)');
  const rand = seededRandom(1313);
  for (let i = 0; i < 90; i++) {
    ctx.save();
    ctx.globalAlpha = rand.range(0.08, 0.2);
    ellipse(ctx, rand.range(6, 594), rand.range(428, 594),
      rand.range(8, 22), rand.range(3, 6), '#7c5a36');
    ctx.restore();
  }
  // Grass rug patch.
  fillRounded(ctx, 196, 470, 210, 104, 18, '#6aa854');
  fillRounded(ctx, 196, 470, 210, 104, 18, 'rgba(255,255,255,0.06)');
  const blades = seededRandom(1414);
  ctx.strokeStyle = '#4c9448';
  ctx.lineWidth = 2;
  for (let i = 0; i < 70; i++) {
    const x = blades.range(206, 396);
    const y = blades.range(484, 566);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + blades.range(-3, 3), y - blades.range(6, 12));
    ctx.stroke();
  }
  clothesline(ctx, flags, t);
  windmill(ctx, flags, t);
  leafyTree(ctx, 96, 448, 0.92, '#6e4a2a', ['#3e7d3a', '#4c9448', '#5aa854'], 1515);
  // Hanging ornaments in the tree.
  for (const [x, y, color] of [[62, 356, '#e2587e'], [128, 344, '#e8b64c'], [96, 386, '#7ec8e8']]) {
    strokeLine(ctx, x, y - 18, x, y, 2, '#5b3a24');
    circle(ctx, x, y + 6, 7, color);
    circle(ctx, x - 2.5, y + 3.5, 2.2, 'rgba(255,255,255,0.7)');
  }
  flowerBed(ctx, 36, 478, 168,
    flags.has('flower-bed') ? '#8a6ee8' : '#e2587e', '#ffeeb0', 1616);
  flowerBed(ctx, 424, 520, 140, '#f2c53d', '#8a5a1e', 1717);
  tomatoPlant(ctx, 478, 496, flags);
  // Bees over the beds; a second one is the difference.
  bee(ctx, 150, 414, t, 0);
  if (flags.has('extra-bee')) bee(ctx, 392, 300, t, 2.4);
  bee(ctx, 500, 356, t, 4.1);
  // Watering can on the grass.
  const canColor = flags.has('watering-can') ? '#e2587e' : '#2e8b84';
  ctx.save();
  ctx.translate(318, 522);
  fillRounded(ctx, -30, -26, 60, 44, 10, canColor);
  ellipse(ctx, 0, -26, 30, 8, canColor);
  circle(ctx, 0, -30, 9, 'rgba(0,0,0,0.22)');
  polygon(ctx, [[28, -12], [64, -34], [70, -24], [30, 4]], canColor);
  ellipse(ctx, 68, -29, 10, 6, canColor, -0.6);
  ctx.strokeStyle = canColor;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(-36, -8, 17, Math.PI * 0.35, Math.PI * 1.55);
  ctx.stroke();
  fillRounded(ctx, -30, -6, 60, 8, 4, 'rgba(255,255,255,0.35)');
  ctx.restore();
  // Pots along the front edge; the last one can vanish.
  pottedPlant(ctx, 60, 592, 0.9, '#a85f36', '#3e7d3a', '#e2587e');
  pottedPlant(ctx, 150, 594, 0.75, '#2e8b84', '#4c9448', '#f2c53d');
  pottedPlant(ctx, 452, 594, 0.8, '#7a4a9e', '#3e7d3a', '#ffb3c9');
  if (!flags.has('missing-pot')) {
    pottedPlant(ctx, 540, 592, 0.95, '#c94f3d', '#4c9448', '#ffeeb0');
  }
  // Garden gnome keeping watch.
  ctx.save();
  ctx.translate(238, 560);
  polygon(ctx, [[-15, -34], [15, -34], [0, -72]], '#c94f3d');
  circle(ctx, 0, -28, 13, '#f2c9a0');
  ellipse(ctx, 0, -12, 14, 16, '#f2ede2');
  fillRounded(ctx, -16, -8, 32, 26, 9, '#2e6e8b');
  fillRounded(ctx, -16, 4, 32, 7, 3, '#43301d');
  fillRounded(ctx, -7, 3, 14, 9, 2, '#e8b64c');
  circle(ctx, -4.5, -30, 2, '#33302a');
  circle(ctx, 4.5, -30, 2, '#33302a');
  ctx.restore();
}
