// Scene 2: Ember Lane Night Market. A narrow lane of food stalls under
// paper lanterns. The differences hide in the things markets are full of:
// fruit piles, sign boards, awning stripes and stacked bowls.

import {
  PANEL, barrel, brickWall, catSilhouette, circle, cobblestones, ellipse,
  fillRounded, glowDisc, hangingSign, paperLantern, polygon, starField,
  stringLights, strokeLine, verticalGradient, woodenCrate,
} from './paint-kit.js';
import { seededRandom } from './rng.js';

export const marketScene = {
  id: 'ember-lane-market',
  name: 'Ember Lane Market',
  place: 'Behind the old theater',
  tagline: 'Noodles, lanterns and suspiciously tidy fruit.',
  differences: [
    { id: 'dark-bulb', x: 300, y: 118, r: 40, label: 'One string bulb went dark' },
    { id: 'tea-sign', x: 452, y: 196, r: 46, label: 'The tea sign changed color' },
    { id: 'awning-stripe', x: 128, y: 238, r: 48, label: 'An awning stripe changed color' },
    { id: 'fruit-swap', x: 118, y: 428, r: 46, label: 'The oranges became apples' },
    { id: 'chili-string', x: 502, y: 352, r: 40, label: 'A chili string vanished' },
    { id: 'bowl-stack', x: 300, y: 452, r: 42, label: 'The bowl stack grew' },
    { id: 'parasol', x: 452, y: 402, r: 48, label: 'The parasol changed color' },
    { id: 'alley-cat', x: 238, y: 540, r: 42, label: 'A cat appeared under the stall' },
  ],
  paint(ctx, flags, t) {
    paintLane(ctx, flags);
    paintLeftStall(ctx, flags);
    paintRightStall(ctx, flags, t);
    paintCenterCounter(ctx, flags);
    paintLaneFloor(ctx, flags);
  },
};

function paintLane(ctx, flags) {
  ctx.fillStyle = verticalGradient(ctx, 0, PANEL, [
    [0, '#141033'], [0.5, '#2c1e4e'], [1, '#241a3e'],
  ]);
  ctx.fillRect(0, 0, PANEL, PANEL);
  starField(ctx, 6606, 46, 120);
  // Brick facades closing in on both sides.
  brickWall(ctx, 0, 60, 92, 420, 71, '#4a2c3d', 'rgba(0,0,0,0.35)');
  brickWall(ctx, 508, 60, 92, 420, 72, '#42304a', 'rgba(0,0,0,0.35)');
  // Lit windows high on the facades.
  for (const [x, y] of [[22, 96], [22, 168], [536, 110], [536, 196], [22, 252], [536, 282]]) {
    glowDisc(ctx, x + 24, y + 26, 42, '#ffd977', 0.28);
    fillRounded(ctx, x, y, 48, 54, 6, '#ffd977');
    strokeLine(ctx, x + 24, y, x + 24, y + 54, 3, '#5b3a24');
    strokeLine(ctx, x, y + 27, x + 48, y + 27, 3, '#5b3a24');
    fillRounded(ctx, x - 4, y + 54, 56, 8, 3, '#33220f');
  }
  // Distant end of the lane: a glowing arch.
  fillRounded(ctx, 238, 196, 124, 190, 60, '#241a44');
  fillRounded(ctx, 254, 214, 92, 172, 44, '#6e3a52');
  glowDisc(ctx, 300, 300, 90, '#ff9d5c', 0.35);
  paperLantern(ctx, 300, 262, 40, 50, '#ff6b5c', 'rgba(140,40,30,0.55)');
  strokeLine(ctx, 300, 214, 300, 236, 2.5, '#1d1433');
  // Overhead strings; the middle bulb of the top string is a difference.
  stringLights(ctx, 40, 74, 560, 66, 58, 13,
    ['#ffd977', '#ff8fa3', '#8ce6c9', '#ffb84d'],
    { darkIndex: flags.has('dark-bulb') ? 6 : -1, bulbRadius: 7 });
  stringLights(ctx, 60, 158, 540, 150, 44, 11,
    ['#8ce6c9', '#ffd977', '#ff8fa3'], { bulbRadius: 6 });
  // Big hanging lanterns framing the lane.
  for (const [x, y, color, rib] of [
    [118, 132, '#ff6b5c', 'rgba(140,40,30,0.55)'],
    [482, 126, '#ffb84d', 'rgba(170,100,20,0.55)'],
    [196, 96, '#ff8fa3', 'rgba(150,60,90,0.5)'],
    [404, 92, '#7fd8c9', 'rgba(30,110,100,0.5)'],
  ]) {
    strokeLine(ctx, x, y - 58, x, y - 26, 2.5, '#1d1433');
    paperLantern(ctx, x, y, 46, 56, color, rib);
  }
}

function stripedAwning(ctx, x, y, w, colors, stripeCount = 8) {
  const stripeW = w / stripeCount;
  for (let i = 0; i < stripeCount; i++) {
    polygon(ctx, [
      [x + i * stripeW, y], [x + (i + 1) * stripeW, y],
      [x + (i + 1) * stripeW - 6, y + 44], [x + i * stripeW - 6, y + 44],
    ], colors[i % colors.length]);
    ellipse(ctx, x + i * stripeW + stripeW / 2 - 6, y + 44, stripeW / 2, 8, colors[i % colors.length]);
  }
  strokeLine(ctx, x - 6, y + 44, x + w - 6, y + 44, 3, 'rgba(0,0,0,0.3)');
}

function fruitCrate(ctx, x, y, fruitColor, leafColor) {
  woodenCrate(ctx, x, y, 84, '#96683a', '#6e4a24');
  const rand = seededRandom(Math.round(x + y));
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 5 - row; i++) {
      const fx = x + 14 + i * 16 + row * 8 + rand.range(-1.5, 1.5);
      const fy = y - 4 - row * 13;
      circle(ctx, fx, fy, 9.5, fruitColor);
      circle(ctx, fx - 3, fy - 3.5, 3, 'rgba(255,255,255,0.5)');
      ellipse(ctx, fx + 4, fy - 9, 5, 2.6, leafColor, -0.5);
    }
  }
}

function paintLeftStall(ctx, flags) {
  // Stall frame and counter.
  fillRounded(ctx, 58, 300, 196, 170, 8, '#3a2440');
  fillRounded(ctx, 70, 316, 172, 96, 6, '#54304a');
  glowDisc(ctx, 156, 362, 110, '#ffb84d', 0.3);
  // The awning: red and cream, teal and cream when changed.
  stripedAwning(ctx, 44, 214, 228,
    flags.has('awning-stripe') ? ['#2e8b84', '#f2e8d5'] : ['#c94f3d', '#f2e8d5']);
  strokeLine(ctx, 58, 258, 58, 470, 7, '#33220f');
  strokeLine(ctx, 254, 258, 254, 470, 7, '#33220f');
  hangingSign(ctx, 96, 268, 122, 38, '#f2e8d5', 'NOODLES', '#8e3b2e', 24);
  // Steaming pots on the counter.
  for (const [x, color] of [[104, '#8a93a8'], [168, '#a8b0c2']]) {
    fillRounded(ctx, x - 26, 386, 52, 34, 8, color);
    ellipse(ctx, x, 388, 26, 7, '#c7cede');
    ellipse(ctx, x, 388, 19, 4.5, '#e8a34c');
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    for (const dx of [-11, 0, 11]) {
      ctx.beginPath();
      ctx.moveTo(x + dx, 376);
      ctx.quadraticCurveTo(x + dx - 6, 362, x + dx + 2, 348);
      ctx.stroke();
    }
  }
  // Hanging dried goods beside the sign.
  for (let i = 0; i < 4; i++) {
    const x = 222 + (i % 2) * 18;
    const y = 322 + Math.floor(i / 2) * 30;
    circle(ctx, x, y, 10, i % 2 ? '#e8b64c' : '#c94f3d');
    circle(ctx, x - 3, y - 3, 3, 'rgba(255,255,255,0.45)');
  }
  // Fruit crates in front: oranges, or green apples when changed.
  fruitCrate(ctx, 76, 428, flags.has('fruit-swap') ? '#7fb84c' : '#f08a2e', '#3e7d3a');
  fruitCrate(ctx, 172, 444, '#c94f6e', '#3e7d3a');
  barrel(ctx, 258, 428, 38, 52);
}

function chiliString(ctx, x, y, count) {
  strokeLine(ctx, x, y - 26, x, y + count * 17, 2.5, '#5b3a24');
  for (let i = 0; i < count; i++) {
    const cy = y + i * 17;
    const lean = i % 2 ? 7 : -7;
    ctx.save();
    ctx.translate(x + lean, cy);
    ctx.rotate(lean * 0.03);
    ellipse(ctx, 0, 8, 6, 13, '#d63b2e');
    ellipse(ctx, -2, 3, 2, 6, 'rgba(255,255,255,0.4)');
    polygon(ctx, [[-5, -4], [5, -4], [0, -11]], '#3e7d3a');
    ctx.restore();
  }
}

function paintRightStall(ctx, flags, t) {
  fillRounded(ctx, 356, 300, 196, 170, 8, '#2c2a4e');
  fillRounded(ctx, 368, 316, 172, 96, 6, '#3d3468');
  glowDisc(ctx, 454, 362, 110, '#8ce6c9', 0.22);
  stripedAwning(ctx, 342, 214, 228, ['#e8b64c', '#7a4a7e']);
  strokeLine(ctx, 356, 258, 356, 470, 7, '#33220f');
  strokeLine(ctx, 552, 258, 552, 470, 7, '#33220f');
  // Tea sign: cream board, or deep teal with cream letters.
  if (flags.has('tea-sign')) hangingSign(ctx, 396, 268, 112, 38, '#17615e', 'TEA', '#f2e8d5', 26);
  else hangingSign(ctx, 396, 268, 112, 38, '#f2e8d5', 'TEA', '#17615e', 26);
  // Teapots and cups on the counter.
  for (const [x, color] of [[414, '#2e8b84'], [478, '#c94f6e']]) {
    ellipse(ctx, x, 398, 27, 21, color);
    ellipse(ctx, x, 380, 13, 6, color);
    circle(ctx, x, 373, 5, '#33220f');
    polygon(ctx, [[x + 22, 390], [x + 40, 380], [x + 26, 402]], color);
    ctx.strokeStyle = color;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(x - 28, 396, 12, Math.PI * 0.4, Math.PI * 1.5);
    ctx.stroke();
  }
  for (let i = 0; i < 3; i++) {
    fillRounded(ctx, 398 + i * 34, 428, 26, 16, 5, '#f2e8d5');
    ellipse(ctx, 411 + i * 34, 429, 13, 4, '#b5762e');
  }
  // Chili strings at the stall edge; one whole string can vanish.
  chiliString(ctx, 530, 322, 5);
  if (!flags.has('chili-string')) chiliString(ctx, 494, 330, 4);
  // Paper parasol leaning by the counter.
  const sway = Math.sin(t * 0.9) * 2;
  strokeLine(ctx, 452, 486, 452 + sway, 402, 5, '#5b3a24');
  const parasolColor = flags.has('parasol') ? '#7a4a9e' : '#e25822';
  for (let i = 0; i < 6; i++) {
    const a0 = Math.PI + (i / 6) * Math.PI;
    const a1 = Math.PI + ((i + 1) / 6) * Math.PI;
    polygon(ctx, [
      [452 + sway, 402],
      [452 + sway + Math.cos(a0) * 62, 402 + Math.sin(a0) * 40],
      [452 + sway + Math.cos(a1) * 62, 402 + Math.sin(a1) * 40],
    ], i % 2 ? '#f2e8d5' : parasolColor);
  }
  circle(ctx, 452 + sway, 396, 5, '#e8b64c');
  fruitCrate(ctx, 372, 452, '#e8b64c', '#3e7d3a');
}

function bowlStack(ctx, x, groundY, count, colors) {
  for (let i = 0; i < count; i++) {
    const y = groundY - i * 15;
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(x - 30, y - 16);
    ctx.quadraticCurveTo(x, y + 8, x + 30, y - 16);
    ctx.closePath();
    ctx.fill();
    ellipse(ctx, x, y - 16, 30, 6, 'rgba(255,255,255,0.35)');
    fillRounded(ctx, x - 30, y - 19, 60, 5, 2.5, colors[i % colors.length]);
  }
}

function paintCenterCounter(ctx, flags) {
  // A low shared table down the middle of the lane.
  fillRounded(ctx, 238, 470, 150, 16, 6, '#6e4a2a');
  strokeLine(ctx, 256, 486, 248, 540, 8, '#4a3220');
  strokeLine(ctx, 370, 486, 378, 540, 8, '#4a3220');
  bowlStack(ctx, 292, 468, flags.has('bowl-stack') ? 6 : 4, ['#2e8b84', '#f2e8d5', '#c94f6e']);
  bowlStack(ctx, 356, 468, 3, ['#e8b64c', '#f2e8d5']);
  // Lantern on the table and scattered stools.
  paperLantern(ctx, 326, 432, 30, 38, '#ffd977', 'rgba(170,120,30,0.5)');
  for (const x of [212, 404]) {
    fillRounded(ctx, x, 512, 44, 12, 5, '#8a5a33');
    strokeLine(ctx, x + 8, 524, x + 4, 552, 6, '#5b3a24');
    strokeLine(ctx, x + 36, 524, x + 40, 552, 6, '#5b3a24');
  }
}

function paintLaneFloor(ctx, flags) {
  cobblestones(ctx, 0, 470, PANEL, 130, 8808, '#2c1e3e', '#453058', '#1d1433');
  // Warm pools of lantern light on the stones.
  for (const [x, color] of [[140, '#ffb84d'], [300, '#ff9d5c'], [460, '#8ce6c9']]) {
    ellipse(ctx, x, 540, 110, 26, 'rgba(255,170,80,0.13)');
    glowDisc(ctx, x, 528, 90, color, 0.12);
  }
  woodenCrate(ctx, 486, 516, 56);
  woodenCrate(ctx, 528, 536, 44, '#96683a', '#6e4a24');
  barrel(ctx, 24, 512, 42, 60);
  if (flags.has('alley-cat')) catSilhouette(ctx, 238, 552, 1.0, '#17122e', true);
  // Fallen petals and paper scraps.
  const rand = seededRandom(9909);
  for (let i = 0; i < 30; i++) {
    ellipse(ctx, rand.range(10, 590), rand.range(486, 592),
      rand.range(3, 6), rand.range(1.6, 3),
      rand.pick(['rgba(255,143,163,0.7)', 'rgba(255,217,119,0.6)', 'rgba(242,232,213,0.5)']),
      rand.range(0, 3));
  }
}
