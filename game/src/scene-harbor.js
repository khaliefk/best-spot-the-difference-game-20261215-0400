// Scene 1: Lantern Harbor at dusk. The cover scene, so it carries the
// game's whole promise in one frame: a lighthouse, lit harbor houses,
// sailboats on reflective water, a dock cat and a string of bulbs, with
// nine differences tucked into objects a player naturally studies.

import {
  PANEL, bird, catSilhouette, circle, crescentMoon, ellipse, fillRounded,
  glowDisc, hangingSign, paperLantern, polygon, sailBoat, sparkleStar,
  starField, stringLights, strokeLine, verticalGradient, windowGrid,
  woodenCrate, barrel,
} from './paint-kit.js';
import { seededRandom } from './rng.js';

export const harborScene = {
  id: 'lantern-harbor',
  name: 'Lantern Harbor',
  place: 'Pier 9 at dusk',
  tagline: 'Boats, bulbs and one very patient cat.',
  differences: [
    { id: 'moon-phase', x: 498, y: 82, r: 44, label: 'The moon filled in' },
    { id: 'extra-star', x: 118, y: 64, r: 34, label: 'A bright star appeared' },
    { id: 'lighthouse-beam', x: 140, y: 206, r: 48, label: 'The lighthouse beam went out' },
    { id: 'dark-window', x: 414, y: 330, r: 36, label: 'A harbor window went dark' },
    { id: 'sail-color', x: 224, y: 418, r: 50, label: 'The big sail changed color' },
    { id: 'small-boat-shift', x: 476, y: 494, r: 52, label: 'The little boat drifted' },
    { id: 'dock-lantern', x: 546, y: 452, r: 42, label: 'The dock lantern turned red' },
    { id: 'cat-gone', x: 98, y: 522, r: 44, label: 'The dock cat slipped away' },
    { id: 'pier-sign', x: 310, y: 556, r: 46, label: 'The pier number changed' },
  ],
  paint(ctx, flags, t) {
    paintDuskSky(ctx, flags);
    paintFarShore(ctx);
    paintLighthouse(ctx, flags, t);
    paintHarborHouses(ctx, flags);
    paintWater(ctx, t);
    paintBoats(ctx, flags, t);
    paintDock(ctx, flags);
  },
};

function paintDuskSky(ctx, flags) {
  ctx.fillStyle = verticalGradient(ctx, 0, 400, [
    [0, '#17224f'], [0.45, '#3d346e'], [0.78, '#9a5578'], [1, '#e8905f'],
  ]);
  ctx.fillRect(0, 0, PANEL, 400);
  starField(ctx, 1101, 90, 210);
  sparkleStar(ctx, 252, 52, 11, 'rgba(255,246,201,0.8)');
  if (flags.has('extra-star')) sparkleStar(ctx, 118, 64, 17);
  sparkleStar(ctx, 392, 96, 9, 'rgba(255,246,201,0.65)');
  // Moon: a crescent normally, full when the difference is switched on.
  if (flags.has('moon-phase')) crescentMoon(ctx, 498, 82, 34, '#ffeeb8', null);
  else crescentMoon(ctx, 498, 82, 34, '#ffeeb8', '#2c2c5e');
  bird(ctx, 168, 118, 15, 'rgba(24,20,48,0.85)');
  bird(ctx, 214, 96, 11, 'rgba(24,20,48,0.8)');
  bird(ctx, 330, 140, 13, 'rgba(24,20,48,0.75)', -1);
  // Low dusk clouds catching the last light.
  for (const [x, y, w, color] of [
    [90, 176, 150, 'rgba(88,62,112,0.75)'], [330, 196, 190, 'rgba(122,74,110,0.7)'],
    [520, 168, 130, 'rgba(88,62,112,0.7)'], [210, 232, 170, 'rgba(190,106,96,0.55)'],
  ]) {
    ellipse(ctx, x, y, w / 2, 13, color);
    ellipse(ctx, x - w * 0.22, y - 9, w * 0.3, 11, color);
    ellipse(ctx, x + w * 0.2, y - 7, w * 0.28, 10, color);
  }
}

function paintFarShore(ctx) {
  polygon(ctx, [
    [0, 356], [70, 292], [150, 330], [238, 278], [330, 332], [420, 292],
    [505, 338], [600, 306], [600, 402], [0, 402],
  ], '#2c2a55');
  polygon(ctx, [
    [0, 384], [110, 340], [230, 376], [360, 338], [480, 378], [600, 352],
    [600, 402], [0, 402],
  ], '#232046');
  // Tiny far-shore lights.
  const rand = seededRandom(2202);
  for (let i = 0; i < 26; i++) {
    ctx.save();
    ctx.globalAlpha = rand.range(0.5, 1);
    circle(ctx, rand.range(8, 592), rand.range(352, 392), rand.range(1.4, 2.6), '#ffd977');
    ctx.restore();
  }
}

function paintLighthouse(ctx, flags, t) {
  const sway = Math.sin(t * 0.7) * 4;
  // Rocky point.
  polygon(ctx, [[6, 402], [34, 356], [74, 342], [112, 362], [128, 402]], '#1d1b3d');
  polygon(ctx, [[22, 402], [52, 368], [88, 376], [104, 402]], '#272452');
  // Beam first, so the tower paints over its root.
  if (!flags.has('lighthouse-beam')) {
    ctx.save();
    ctx.globalAlpha = 0.34;
    polygon(ctx, [[72, 204], [300, 168 + sway], [300, 248 + sway]], '#ffe9a8');
    ctx.globalAlpha = 0.2;
    polygon(ctx, [[72, 204], [330, 150 + sway], [330, 262 + sway]], '#ffe9a8');
    ctx.restore();
  }
  // Striped tower, slightly tapered.
  const bands = ['#e8e2d4', '#c94f3d', '#e8e2d4', '#c94f3d', '#e8e2d4'];
  bands.forEach((color, i) => {
    const y = 356 - (i + 1) * 27;
    const inset = i * 1.6;
    polygon(ctx, [
      [44 + inset, y + 27], [100 - inset, y + 27], [97 - inset, y], [47 + inset, y],
    ], color);
  });
  fillRounded(ctx, 62, 318, 20, 38, 8, '#3a2c1c'); // door
  circle(ctx, 78, 338, 2.6, '#ffd977');
  fillRounded(ctx, 64, 262, 16, 20, 4, '#ffd977'); // tower window
  strokeLine(ctx, 72, 262, 72, 282, 2, '#8a6a3a');
  // Gallery and lamp room.
  fillRounded(ctx, 40, 216, 64, 9, 4, '#2c2a55');
  for (let i = 0; i < 7; i++) strokeLine(ctx, 46 + i * 9, 200, 46 + i * 9, 216, 2.4, '#2c2a55');
  glowDisc(ctx, 72, 196, 44, '#ffd977', flags.has('lighthouse-beam') ? 0.1 : 0.55);
  fillRounded(ctx, 54, 182, 36, 30, 5, flags.has('lighthouse-beam') ? '#4a4a66' : '#ffd977');
  strokeLine(ctx, 72, 182, 72, 212, 3, '#2c2a55');
  polygon(ctx, [[48, 184], [72, 160], [96, 184]], '#8e3b2e');
  circle(ctx, 72, 156, 5, '#e8b64c');
}

const HOUSES = [
  { x: 138, w: 74, top: 300, wall: '#4a3a6e', roof: '#2c2450', cols: 2, rows: 2, seed: 31 },
  { x: 216, w: 86, top: 278, wall: '#5d4470', roof: '#33254e', cols: 3, rows: 3, seed: 32 },
  { x: 306, w: 70, top: 308, wall: '#43386b', roof: '#2a2148', cols: 2, rows: 2, seed: 33 },
  { x: 380, w: 92, top: 288, wall: '#634a72', roof: '#372a52', cols: 3, rows: 3, seed: 34 },
  { x: 476, w: 76, top: 304, wall: '#4a3a6e', roof: '#2c2450', cols: 2, rows: 2, seed: 35 },
  { x: 552, w: 56, top: 322, wall: '#3d3468', roof: '#28204a', cols: 1, rows: 2, seed: 36 },
];

function paintHarborHouses(ctx, flags) {
  for (const house of HOUSES) {
    const base = 402;
    ctx.fillStyle = house.wall;
    ctx.fillRect(house.x, house.top, house.w, base - house.top);
    polygon(ctx, [
      [house.x - 7, house.top + 4], [house.x + house.w / 2, house.top - 30],
      [house.x + house.w + 7, house.top + 4],
    ], house.roof);
    fillRounded(ctx, house.x + house.w - 20, house.top - 34, 12, 24, 2, house.roof); // chimney
    const forceDark = new Set();
    const forceLit = new Set();
    if (house.seed === 34) {
      // The watched window: lit on the left panel, dark on the right.
      if (flags.has('dark-window')) forceDark.add('1,1');
      else forceLit.add('1,1');
    }
    windowGrid(ctx, house.x + 13, house.top + 14, house.cols, house.rows,
      (house.w - 20) / house.cols, 30, house.seed * 101,
      { forceDark, forceLit, litChance: 0.72, darkColor: '#241f42' });
  }
  // Awning shops along the quay.
  for (const [x, color] of [[150, '#c94f3d'], [252, '#2e8b84'], [398, '#e8b64c'], [500, '#c94f3d']]) {
    for (let i = 0; i < 6; i++) {
      polygon(ctx, [
        [x + i * 13, 378], [x + i * 13 + 13, 378], [x + i * 13 + 9, 394], [x + i * 13 - 4, 394],
      ], i % 2 ? '#f2e8d5' : color);
    }
    fillRounded(ctx, x + 6, 394, 66, 8, 3, 'rgba(0,0,0,0.35)');
  }
  stringLights(ctx, 132, 392, 330, 386, 26, 11, ['#ffd977', '#ff9d76', '#8ce6c9', '#ffb3c9']);
  stringLights(ctx, 330, 386, 596, 394, 24, 12, ['#8ce6c9', '#ffd977', '#ffb3c9', '#ff9d76']);
}

function paintWater(ctx, t) {
  ctx.fillStyle = verticalGradient(ctx, 402, PANEL, [
    [0, '#274b6e'], [0.4, '#1d3a5e'], [1, '#122740'],
  ]);
  ctx.fillRect(0, 402, PANEL, PANEL - 402);
  // Moon glitter path.
  const rand = seededRandom(3303);
  for (let i = 0; i < 42; i++) {
    const y = 410 + i * 4.4;
    const spread = 12 + i * 1.5;
    const x = 498 + rand.range(-spread, spread) + Math.sin(t * 1.6 + i) * 3;
    ctx.save();
    ctx.globalAlpha = rand.range(0.25, 0.75);
    fillRounded(ctx, x, y, rand.range(9, 30), 3, 2, '#ffe9a8');
    ctx.restore();
  }
  // Lantern reflections under the quay.
  const streaks = seededRandom(4404);
  for (let i = 0; i < 70; i++) {
    const x = streaks.range(10, 590);
    const y = streaks.range(408, 585);
    ctx.save();
    ctx.globalAlpha = streaks.range(0.12, 0.4);
    fillRounded(ctx, x + Math.sin(t * 1.3 + y * 0.05) * 4, y,
      streaks.range(10, 38), 2.6, 2, streaks.pick(['#ffd977', '#8ce6c9', '#ffb3c9', '#bcd8ff']));
    ctx.restore();
  }
  // Gentle wave dashes.
  const waves = seededRandom(5505);
  ctx.strokeStyle = 'rgba(190,220,255,0.35)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (let i = 0; i < 34; i++) {
    const x = waves.range(8, 560);
    const y = waves.range(414, 590);
    const w = waves.range(16, 34);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 4, x + w, y);
    ctx.stroke();
  }
}

function paintBoats(ctx, flags, t) {
  const bob = Math.sin(t * 1.1) * 2.4;
  const bob2 = Math.sin(t * 1.35 + 2) * 2;
  // Distant boat silhouettes.
  sailBoat(ctx, 356, 438 + bob2 * 0.5, 0.55, '#232046', '#4a4478', 1, '#8a5a8e');
  sailBoat(ctx, 96, 452 + bob * 0.5, 0.62, '#2c2450', '#5d548e', -1, '#c94f3d');
  // The big boat everyone looks at first.
  ellipse(ctx, 224, 492 + bob, 74, 9, 'rgba(255,217,119,0.18)');
  sailBoat(ctx, 224, 478 + bob, 1.28, '#8e3b2e',
    flags.has('sail-color') ? '#2e8b84' : '#f2e8d5', 1, '#e8b64c');
  // The little boat that drifts.
  const drift = flags.has('small-boat-shift') ? 30 : 0;
  ellipse(ctx, 476 + drift, 528 + bob2, 56, 8, 'rgba(140,230,201,0.16)');
  sailBoat(ctx, 476 + drift, 516 + bob2, 0.95, '#2e6e8b', '#ffd9a8', -1, '#c94f3d');
  // Rowboat tied near the dock.
  ctx.save();
  ctx.translate(352, 566);
  polygon(ctx, [[-52, 0], [52, 0], [38, 17], [-36, 17]], '#6e4a2a');
  fillRounded(ctx, -54, -6, 108, 9, 4, '#8a5a33');
  fillRounded(ctx, -30, -3, 60, 6, 3, '#a9743f');
  strokeLine(ctx, 18, -4, 52, -22, 4, '#a9743f');
  ellipse(ctx, 56, -24, 9, 5, '#a9743f', -0.6);
  ctx.restore();
  // Buoy.
  const buoyBob = Math.sin(t * 1.8 + 1) * 2.5;
  polygon(ctx, [[118, 556 + buoyBob], [138, 556 + buoyBob], [132, 574 + buoyBob], [124, 574 + buoyBob]], '#c94f3d');
  fillRounded(ctx, 121, 562 + buoyBob, 14, 5, 2, '#f2e8d5');
  circle(ctx, 128, 550 + buoyBob, 5, '#ffd977');
  glowDisc(ctx, 128, 550 + buoyBob, 18, '#ffd977', 0.4);
}

function paintDock(ctx, flags) {
  // Foreground pier across the bottom-left.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(0, 552, 300, 48);
  for (let x = 0; x < 300; x += 42) {
    strokeLine(ctx, x, 552, x, 600, 3, '#33220f');
    circle(ctx, x + 8, 562, 2.2, '#2a1c0c');
    circle(ctx, x + 34, 590, 2.2, '#2a1c0c');
  }
  strokeLine(ctx, 0, 552, 300, 552, 5, '#6e4a2a');
  for (const x of [26, 150, 272]) fillRounded(ctx, x, 552, 14, 48, 3, '#33220f');
  // Crates, barrel and the cat who supervises them.
  woodenCrate(ctx, 58, 500, 52);
  woodenCrate(ctx, 112, 516, 38, '#96683a', '#6e4a24');
  barrel(ctx, 168, 496, 40, 56);
  if (!flags.has('cat-gone')) catSilhouette(ctx, 84, 500, 1.22, '#d98a44', true);
  paperLantern(ctx, 196, 470, 34, 42, '#ff9d5c', 'rgba(160,70,30,0.55)');
  strokeLine(ctx, 196, 428, 196, 447, 2.5, '#2c2450');
  // Pier sign: the number is the difference.
  fillRounded(ctx, 302, 512, 10, 88, 3, '#33220f');
  hangingSign(ctx, 262, 532, 96, 40, '#f2e8d5',
    flags.has('pier-sign') ? 'PIER 6' : 'PIER 9', '#43301d', 24);
  // Lamp post at the right edge.
  strokeLine(ctx, 546, 600, 546, 470, 7, '#232046');
  strokeLine(ctx, 546, 470, 546, 452, 5, '#232046');
  paperLantern(ctx, 546, 436, 40, 50,
    flags.has('dock-lantern') ? '#e23b3b' : '#ffb84d',
    flags.has('dock-lantern') ? 'rgba(120,20,20,0.55)' : 'rgba(170,100,20,0.55)');
  ellipse(ctx, 546, 596, 34, 6, 'rgba(0,0,0,0.3)');
}
