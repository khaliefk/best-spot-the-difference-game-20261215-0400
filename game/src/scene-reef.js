// Scene 6: The Sunken Post Office. A reef has moved into a drowned mail
// room: fish sort letters, a turtle delivers parcels and the treasure is
// mostly stamps. The hardest scene, with ten differences.

import {
  PANEL, circle, ellipse, fillRounded, glowDisc, polygon, ring,
  strokeLine, verticalGradient,
} from './paint-kit.js';
import { seededRandom } from './rng.js';

export const reefScene = {
  id: 'sunken-post-office',
  name: 'Sunken Post Office',
  place: 'Forty feet down',
  tagline: 'Fish sort the letters. The turtle is late.',
  differences: [
    { id: 'jellyfish', x: 110, y: 104, r: 44, label: 'A jellyfish drifted in' },
    { id: 'fish-stripes', x: 330, y: 150, r: 46, label: 'A fish changed its stripes' },
    { id: 'bubble-column', x: 520, y: 240, r: 44, label: 'A bubble column appeared' },
    { id: 'turtle-parcel', x: 448, y: 322, r: 50, label: 'The turtle parcel changed color' },
    { id: 'seahorse-color', x: 96, y: 330, r: 42, label: 'The seahorse changed color' },
    { id: 'clam-pearl', x: 196, y: 512, r: 46, label: 'The clam opened its pearl' },
    { id: 'chest-gems', x: 368, y: 500, r: 50, label: 'The mail chest spilled gems' },
    { id: 'starfish', x: 512, y: 542, r: 42, label: 'A starfish wandered off' },
    { id: 'coral-color', x: 282, y: 438, r: 46, label: 'A coral branch changed color' },
    { id: 'mail-flag', x: 222, y: 230, r: 42, label: 'The mailbox flag flipped up' },
  ],
  paint(ctx, flags, t) {
    paintWaterColumn(ctx, t);
    paintRuinedPostOffice(ctx, flags);
    paintReefLife(ctx, flags, t);
    paintSeaFloor(ctx, flags, t);
  },
};

function paintWaterColumn(ctx, t) {
  ctx.fillStyle = verticalGradient(ctx, 0, PANEL, [
    [0, '#2e8bb8'], [0.45, '#1d6e9e'], [1, '#0f4a74'],
  ]);
  ctx.fillRect(0, 0, PANEL, PANEL);
  // Sun rays slanting through the surface.
  ctx.save();
  ctx.globalAlpha = 0.16;
  for (let i = 0; i < 6; i++) {
    const x = 40 + i * 104 + Math.sin(t * 0.4 + i) * 8;
    polygon(ctx, [[x, 0], [x + 44, 0], [x - 40, 470], [x - 96, 470]], '#c9f2ff');
  }
  ctx.restore();
  // Surface shimmer.
  const rand = seededRandom(3131);
  for (let i = 0; i < 36; i++) {
    ctx.save();
    ctx.globalAlpha = rand.range(0.2, 0.6);
    fillRounded(ctx, rand.range(0, 560) + Math.sin(t + i) * 6, rand.range(4, 34),
      rand.range(18, 52), 3.4, 2, '#dff7ff');
    ctx.restore();
  }
  // Plankton motes.
  const motes = seededRandom(3232);
  for (let i = 0; i < 80; i++) {
    ctx.save();
    ctx.globalAlpha = motes.range(0.15, 0.5);
    circle(ctx, motes.range(4, 596), motes.range(10, 560), motes.range(0.9, 2.2), '#dff7ff');
    ctx.restore();
  }
  // Distant fish school silhouettes.
  const school = seededRandom(3333);
  for (let i = 0; i < 14; i++) {
    const x = 380 + school.range(-90, 170) + Math.sin(t * 0.5 + i) * 5;
    const y = 70 + school.range(0, 66);
    smallFish(ctx, x, y, school.range(0.5, 0.8), 'rgba(16,74,116,0.65)', null, 1);
  }
}

function smallFish(ctx, x, y, scale, bodyColor, stripeColor, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * scale, scale);
  ellipse(ctx, 0, 0, 26, 14, bodyColor);
  polygon(ctx, [[-22, 0], [-40, -14], [-40, 14]], bodyColor);
  polygon(ctx, [[-2, -12], [10, -22], [14, -10]], bodyColor);
  if (stripeColor) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 14, 0, 0, Math.PI * 2);
    ctx.clip();
    fillRounded(ctx, -8, -15, 9, 30, 4, stripeColor);
    fillRounded(ctx, 8, -15, 8, 30, 4, stripeColor);
    ctx.restore();
  }
  circle(ctx, 15, -3, 3.4, '#ffffff');
  circle(ctx, 16, -3, 1.9, '#12303f');
  ctx.restore();
}

function paintRuinedPostOffice(ctx, flags) {
  // A stone arch and wall, half swallowed by the reef.
  ctx.fillStyle = '#3d6e86';
  ctx.fillRect(36, 190, 210, 300);
  ctx.fillStyle = '#35637c';
  for (let y = 190; y < 490; y += 42) {
    strokeLine(ctx, 36, y, 246, y, 3, 'rgba(10,40,60,0.45)');
    for (let x = 36 + ((y / 42) % 2) * 34; x < 246; x += 68) {
      strokeLine(ctx, x, y, x, y + 42, 3, 'rgba(10,40,60,0.45)');
    }
  }
  // Arched window with sorting shelves inside.
  ctx.fillStyle = '#123c5c';
  ctx.beginPath();
  ctx.moveTo(84, 430);
  ctx.lineTo(84, 300);
  ctx.arc(141, 300, 57, Math.PI, 0);
  ctx.lineTo(198, 430);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2c5a74';
  ctx.lineWidth = 9;
  ctx.stroke();
  for (const shelfY of [336, 382]) {
    fillRounded(ctx, 92, shelfY, 98, 9, 4, '#6e4a2a');
    const rand = seededRandom(shelfY);
    for (let i = 0; i < 5; i++) {
      const x = 100 + i * 18;
      ctx.save();
      ctx.translate(x, shelfY - 12);
      ctx.rotate(rand.range(-0.14, 0.14));
      fillRounded(ctx, -8, -11, 16, 22, 2, rand.pick(['#f2ede2', '#ffd9a8', '#ffb3c9', '#b8e2f2']));
      strokeLine(ctx, -8, -4, 8, -4, 1.6, 'rgba(90,60,30,0.5)');
      ctx.restore();
    }
  }
  // Faded POST sign over the arch.
  fillRounded(ctx, 78, 196, 126, 38, 8, '#f2ede2');
  ctx.fillStyle = '#1d5a7c';
  ctx.font = '800 27px "Trebuchet MS", "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('POST', 141, 216);
  for (const dx of [-52, 52]) circle(ctx, 141 + dx, 215, 4, '#8a5a33');
  // The mailbox on its post; its flag flips as a difference.
  strokeLine(ctx, 168, 330, 168, 262, 8, '#4a3a2a');
  fillRounded(ctx, 128, 222, 82, 44, 20, '#c94f3d');
  fillRounded(ctx, 128, 222, 82, 16, 8, '#e06a54');
  fillRounded(ctx, 140, 238, 58, 8, 4, '#7c2e22');
  circle(ctx, 196, 252, 5, '#e8b64c');
  const flagUp = flags.has('mail-flag');
  strokeLine(ctx, 214, 244, 214, flagUp ? 206 : 244, 5, '#8a93a8');
  if (flagUp) polygon(ctx, [[214, 206], [240, 214], [214, 224]], '#e8b64c');
  else polygon(ctx, [[214, 244], [238, 252], [214, 260]], '#e8b64c');
  // Seaweed draped over the wall.
  seaweed(ctx, 52, 500, 190, '#2e8b6e', 3434);
  seaweed(ctx, 232, 500, 150, '#3aa87e', 3535);
  seaweed(ctx, 96, 512, 110, '#2e8b6e', 3636);
}

function seaweed(ctx, x, groundY, height, color, seed) {
  const rand = seededRandom(seed);
  for (let blade = 0; blade < 5; blade++) {
    const bx = x + rand.range(-16, 16);
    const h = height * rand.range(0.65, 1.05);
    ctx.strokeStyle = color;
    ctx.lineWidth = rand.range(6, 10);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx, groundY);
    ctx.bezierCurveTo(
      bx + rand.range(-26, 26), groundY - h * 0.35,
      bx + rand.range(-26, 26), groundY - h * 0.7,
      bx + rand.range(-18, 18), groundY - h,
    );
    ctx.stroke();
  }
}

function jellyfish(ctx, x, y, t) {
  const pulse = 1 + Math.sin(t * 2.2) * 0.07;
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 0.9) * 6);
  ctx.scale(pulse, 2 - pulse);
  glowDisc(ctx, 0, 0, 58, '#ff8fa3', 0.4);
  ctx.fillStyle = 'rgba(255,170,200,0.88)';
  ctx.beginPath();
  ctx.arc(0, 4, 34, Math.PI, 0);
  ctx.quadraticCurveTo(20, 16, 0, 10);
  ctx.quadraticCurveTo(-20, 16, -34, 4);
  ctx.closePath();
  ctx.fill();
  ellipse(ctx, -10, -14, 13, 8, 'rgba(255,255,255,0.55)', -0.4);
  circle(ctx, 12, -8, 5, 'rgba(226,88,126,0.7)');
  circle(ctx, -18, -4, 4, 'rgba(226,88,126,0.7)');
  ctx.strokeStyle = 'rgba(255,170,200,0.85)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 13, 12);
    ctx.bezierCurveTo(i * 13 - 9, 34, i * 13 + 9, 52, i * 13 - 4, 78);
    ctx.stroke();
  }
  ctx.restore();
}

function seahorse(ctx, x, y, color, t) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.6) * 4);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(4, -44);
  ctx.quadraticCurveTo(26, -40, 24, -22);
  ctx.quadraticCurveTo(38, -8, 30, 14);
  ctx.quadraticCurveTo(24, 34, 6, 40);
  ctx.quadraticCurveTo(-16, 46, -14, 30);
  ctx.quadraticCurveTo(-12, 18, 2, 20);
  ctx.quadraticCurveTo(10, 22, 6, 12);
  ctx.quadraticCurveTo(-4, 2, -8, -16);
  ctx.quadraticCurveTo(-10, -36, 4, -44);
  ctx.closePath();
  ctx.fill();
  // Snout, coronet, belly ridges, dorsal fin.
  fillRounded(ctx, 20, -38, 24, 11, 5, color);
  circle(ctx, 44, -32, 4, color);
  for (let i = 0; i < 3; i++) circle(ctx, -2 + i * 8, -50 + Math.abs(i - 1) * 4, 5, color);
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(8, -14 + i * 14, 17, Math.PI * 0.25, Math.PI * 0.8);
    ctx.stroke();
  }
  ellipse(ctx, -14, -6, 13, 8, 'rgba(255,255,255,0.45)', -0.7);
  circle(ctx, 13, -34, 4.4, '#12303f');
  circle(ctx, 14.5, -35.5, 1.6, '#ffffff');
  ctx.restore();
}

function turtle(ctx, flags, t) {
  const x = 452;
  const y = 352 + Math.sin(t * 1.1) * 5;
  ctx.save();
  ctx.translate(x, y);
  // Flippers.
  ellipse(ctx, -34, 30, 26, 11, '#3a8a76', 0.65);
  ellipse(ctx, 40, 30, 26, 11, '#3a8a76', -0.65);
  ellipse(ctx, -48, -6, 24, 10, '#46a086', -0.5);
  // Shell with pattern.
  ellipse(ctx, 0, 0, 64, 44, '#2e7d64');
  ellipse(ctx, 0, -6, 54, 36, '#3a9a7c');
  for (const [dx, dy, r] of [[-26, -14, 15], [8, -20, 17], [34, -4, 13], [-6, 8, 15], [-38, 10, 11]]) {
    polygon(ctx, [
      [dx - r, dy], [dx - r * 0.4, dy - r * 0.8], [dx + r * 0.5, dy - r * 0.8],
      [dx + r, dy], [dx + r * 0.4, dy + r * 0.8], [dx - r * 0.5, dy + r * 0.8],
    ], 'rgba(20,80,60,0.55)');
  }
  ellipse(ctx, -18, -26, 22, 10, 'rgba(255,255,255,0.28)', -0.4);
  // Head with a determined expression.
  circle(ctx, 72, -12, 19, '#46a086');
  circle(ctx, 79, -17, 3.6, '#12303f');
  circle(ctx, 80.5, -18.5, 1.4, '#ffffff');
  ctx.strokeStyle = '#1d5a48';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(80, -6, 7, Math.PI * 0.1, Math.PI * 0.6);
  ctx.stroke();
  circle(ctx, 66, -4, 5, 'rgba(255,143,163,0.65)');
  // The parcel strapped to the shell; its color is a difference.
  const parcel = flags.has('turtle-parcel') ? '#7a4a9e' : '#c98a4c';
  ctx.save();
  ctx.translate(-6, -52);
  ctx.rotate(-0.08);
  fillRounded(ctx, -30, -20, 60, 40, 6, parcel);
  strokeLine(ctx, 0, -20, 0, 20, 6, 'rgba(0,0,0,0.28)');
  strokeLine(ctx, -30, 0, 30, 0, 6, 'rgba(0,0,0,0.28)');
  fillRounded(ctx, 8, -16, 18, 14, 3, '#f2ede2');
  fillRounded(ctx, 11, -13, 12, 3, 1.5, '#c94f3d');
  fillRounded(ctx, 11, -8, 12, 3, 1.5, '#8a93a8');
  ctx.restore();
  ctx.restore();
}

function bubbleColumn(ctx, x, baseY, t, seed) {
  const rand = seededRandom(seed);
  for (let i = 0; i < 12; i++) {
    const rise = (rand.range(0, 300) + t * rand.range(16, 30)) % 320;
    const bx = x + Math.sin(t * 2 + i * 1.9) * 7 + rand.range(-9, 9);
    const by = baseY - rise;
    const r = rand.range(3.5, 8.5);
    ctx.save();
    ctx.globalAlpha = 0.75;
    ring(ctx, bx, by, r, 1.8, 'rgba(220,245,255,0.9)');
    circle(ctx, bx - r * 0.35, by - r * 0.35, r * 0.28, 'rgba(255,255,255,0.9)');
    ctx.restore();
  }
}

function paintReefLife(ctx, flags, t) {
  jellyfish(ctx, 252, 84, t);
  if (flags.has('jellyfish')) jellyfish(ctx, 110, 104, t);
  // The striped mail fish and its friends.
  const stripes = flags.has('fish-stripes') ? '#2e8b84' : '#f2ede2';
  smallFish(ctx, 330 + Math.sin(t * 0.8) * 6, 150, 1.5, '#f08a2e', stripes, 1);
  smallFish(ctx, 196 + Math.sin(t * 0.9 + 2) * 7, 168, 1.05, '#e2587e', '#f2ede2', 1);
  smallFish(ctx, 486 + Math.sin(t * 0.7 + 4) * 6, 196, 1.15, '#7a6ee8', '#ffd977', -1);
  smallFish(ctx, 392 + Math.sin(t * 1.0 + 1) * 8, 262, 0.9, '#f2c53d', '#c94f3d', -1);
  // A letter in the mail fish's mouth.
  ctx.save();
  ctx.translate(374 + Math.sin(t * 0.8) * 6, 160);
  ctx.rotate(0.18);
  fillRounded(ctx, -16, -11, 32, 22, 3, '#f2ede2');
  polygon(ctx, [[-16, -11], [16, -11], [0, 3]], '#e3d9c4');
  fillRounded(ctx, 6, -8, 8, 8, 1.5, '#c94f3d');
  ctx.restore();
  seahorse(ctx, 96, 330, flags.has('seahorse-color') ? '#8a6ee8' : '#f2b53d', t);
  turtle(ctx, flags, t);
  bubbleColumn(ctx, 300, 470, t, 3737);
  bubbleColumn(ctx, 452, 452, t, 3939);
  if (flags.has('bubble-column')) bubbleColumn(ctx, 520, 430, t, 3838);
}

function coralBranch(ctx, x, groundY, scale, color, seed) {
  const rand = seededRandom(seed);
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  const branch = (bx, by, angle, length, width, depth) => {
    const ex = bx + Math.sin(angle) * length;
    const ey = by - Math.cos(angle) * length;
    strokeLine(ctx, bx, by, ex, ey, width, color);
    circle(ctx, ex, ey, width * 0.62, color);
    if (depth === 0) return;
    branch(ex, ey, angle - rand.range(0.35, 0.65), length * 0.72, width * 0.72, depth - 1);
    branch(ex, ey, angle + rand.range(0.35, 0.65), length * 0.72, width * 0.72, depth - 1);
    if (rand.chance(0.5)) branch(ex, ey, angle + rand.range(-0.2, 0.2), length * 0.62, width * 0.66, depth - 1);
  };
  branch(x, groundY, 0, 52 * scale, 15 * scale, 3);
}

function starfish(ctx, x, y, scale, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.4);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const r = (i % 2 ? 13 : 30) * scale;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 5; i++) {
    const angle = -Math.PI / 2 + (i / 5) * Math.PI * 2;
    for (let d = 8; d <= 24; d += 8) {
      circle(ctx, Math.cos(angle) * d * scale, Math.sin(angle) * d * scale, 2.6 * scale, 'rgba(255,255,255,0.65)');
    }
  }
  circle(ctx, 0, 0, 4.5 * scale, 'rgba(255,255,255,0.65)');
  ctx.restore();
}

function paintSeaFloor(ctx, flags, t) {
  // Sandy floor with ripples and shells.
  ctx.fillStyle = verticalGradient(ctx, 486, PANEL, [
    [0, '#e8d9a8'], [1, '#cbb37e'],
  ]);
  ctx.beginPath();
  ctx.moveTo(0, 512);
  ctx.quadraticCurveTo(150, 482, 310, 504);
  ctx.quadraticCurveTo(470, 524, 600, 496);
  ctx.lineTo(600, 600);
  ctx.lineTo(0, 600);
  ctx.closePath();
  ctx.fill();
  const rand = seededRandom(4040);
  ctx.strokeStyle = 'rgba(160,130,80,0.5)';
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 16; i++) {
    const x = rand.range(8, 540);
    const y = rand.range(522, 592);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 26, y - 6, x + 52, y);
    ctx.stroke();
  }
  for (let i = 0; i < 12; i++) {
    const x = rand.range(14, 586);
    const y = rand.range(530, 590);
    ellipse(ctx, x, y, rand.range(6, 11), rand.range(4, 7),
      rand.pick(['#ffb3c9', '#f2ede2', '#ffd9a8']));
  }
  // Rocks and coral gardens.
  ellipse(ctx, 70, 540, 74, 34, '#3d6e86');
  ellipse(ctx, 540, 526, 82, 38, '#35637c');
  ellipse(ctx, 300, 556, 96, 30, '#3d6e86');
  coralBranch(ctx, 282, 540, 1.05, flags.has('coral-color') ? '#2e8b84' : '#ff7e67', 4141);
  coralBranch(ctx, 96, 548, 0.85, '#e2587e', 4242);
  coralBranch(ctx, 560, 540, 0.95, '#f2a03d', 4343);
  // Anemone tentacles.
  for (const [ax, color] of [[150, '#ff8fa3'], [452, '#8a6ee8']]) {
    for (let i = 0; i < 13; i++) {
      const angle = -Math.PI / 2 + (i - 6) * 0.17;
      const sway = Math.sin(t * 1.7 + i) * 4;
      strokeLine(ctx, ax, 556,
        ax + Math.cos(angle) * 34 + sway, 556 + Math.sin(angle) * 34,
        6, color);
      circle(ctx, ax + Math.cos(angle) * 34 + sway, 556 + Math.sin(angle) * 34, 4.5, color);
    }
    ellipse(ctx, ax, 558, 26, 9, color);
  }
  seaweed(ctx, 36, 600, 130, '#2e8b6e', 4444);
  seaweed(ctx, 578, 600, 150, '#3aa87e', 4545);
  paintClam(ctx, flags);
  paintMailChest(ctx, flags);
  if (!flags.has('starfish')) starfish(ctx, 512, 542, 1.05, '#f08a2e');
  starfish(ctx, 96, 574, 0.8, '#e2587e');
  // Crab with a tiny stamp.
  ctx.save();
  ctx.translate(432, 566);
  ellipse(ctx, 0, 0, 24, 15, '#e23b3b');
  circle(ctx, -8, -15, 4.5, '#e23b3b');
  circle(ctx, 8, -15, 4.5, '#e23b3b');
  circle(ctx, -8, -16, 2, '#12303f');
  circle(ctx, 8, -16, 2, '#12303f');
  circle(ctx, -34, -10, 13, '#e23b3b');
  circle(ctx, 34, -10, 13, '#e23b3b');
  polygon(ctx, [[-34, -10], [-48, -22], [-24, -24]], '#c92e2e');
  polygon(ctx, [[34, -10], [48, -22], [24, -24]], '#c92e2e');
  ctx.strokeStyle = '#c92e2e';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(side * 20, 6 + i * 3);
      ctx.lineTo(side * (38 + i * 4), 14 + i * 5);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function paintClam(ctx, flags) {
  const open = flags.has('clam-pearl');
  ctx.save();
  ctx.translate(196, 534);
  // Bottom shell.
  ctx.fillStyle = '#8a6ee8';
  ctx.beginPath();
  ctx.arc(0, 0, 46, 0.08 * Math.PI, 0.92 * Math.PI);
  ctx.closePath();
  ctx.fill();
  for (let i = -3; i <= 3; i++) {
    strokeLine(ctx, 0, 2, i * 13, 40 - Math.abs(i) * 4, 3.5, 'rgba(60,40,120,0.5)');
  }
  ellipse(ctx, 0, 2, 42, 11, '#c9b8f2');
  if (open) {
    glowDisc(ctx, 0, -8, 44, '#ffffff', 0.55);
    circle(ctx, 0, -8, 15, '#ffffff');
    circle(ctx, -5, -14, 5, '#e8f4ff');
    circle(ctx, 5, -3, 3, 'rgba(200,220,240,0.8)');
  }
  // Top shell, hinged open or resting shut.
  ctx.save();
  ctx.translate(-44, 0);
  ctx.rotate(open ? -0.85 : -0.16);
  ctx.fillStyle = '#7a5ad8';
  ctx.beginPath();
  ctx.arc(44, 0, 46, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
  for (let i = -3; i <= 3; i++) {
    strokeLine(ctx, 44, -2, 44 + i * 13, -40 + Math.abs(i) * 4, 3.5, 'rgba(60,40,120,0.5)');
  }
  ellipse(ctx, 44, -4, 40, 10, 'rgba(255,255,255,0.25)');
  ctx.restore();
  ctx.restore();
}

function paintMailChest(ctx, flags) {
  const x = 368;
  const groundY = 556;
  ctx.save();
  ctx.translate(x, groundY);
  // Chest body with iron bands.
  fillRounded(ctx, -58, -52, 116, 52, 9, '#7c5227');
  fillRounded(ctx, -58, -52, 116, 16, 8, '#96603a');
  for (const dx of [-38, 0, 38]) fillRounded(ctx, dx - 6, -52, 12, 52, 4, '#43536a');
  // Lid: shut with letters poking out, or open spilling gems.
  if (flags.has('chest-gems')) {
    ctx.save();
    ctx.translate(-58, -52);
    ctx.rotate(-0.72);
    fillRounded(ctx, 0, -30, 116, 32, 14, '#8a5f30');
    for (const dx of [20, 58, 96]) fillRounded(ctx, dx - 6, -30, 12, 32, 4, '#43536a');
    ctx.restore();
    const gems = [
      [-34, -58, '#e23b6e'], [-12, -66, '#2e8bdb'], [12, -62, '#2ecc8b'],
      [34, -56, '#f2c53d'], [0, -52, '#8a6ee8'], [-48, -48, '#2ecc8b'],
      [48, -46, '#e23b6e'],
    ];
    for (const [dx, dy, color] of gems) {
      glowDisc(ctx, dx, dy, 20, color, 0.45);
      polygon(ctx, [[dx, dy - 11], [dx + 9, dy], [dx, dy + 12], [dx - 9, dy]], color);
      polygon(ctx, [[dx, dy - 11], [dx + 9, dy], [dx, dy]], 'rgba(255,255,255,0.55)');
    }
    // Gold coins spilling onto the sand.
    for (const [dx, dy] of [[-66, 2], [-52, 8], [58, 4], [70, 10], [44, 12]]) {
      ellipse(ctx, dx, dy, 11, 5, '#f2c53d');
      ellipse(ctx, dx, dy - 2, 11, 5, '#ffd977');
    }
  } else {
    ctx.fillStyle = '#8a5f30';
    ctx.beginPath();
    ctx.arc(0, -52, 58, Math.PI, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
    for (const dx of [-38, 0, 38]) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, -52, 58, Math.PI, Math.PI * 2);
      ctx.clip();
      fillRounded(ctx, dx - 6, -112, 12, 62, 4, '#43536a');
      ctx.restore();
    }
    // Letters poking from the slot.
    ctx.save();
    ctx.translate(-24, -104);
    ctx.rotate(-0.24);
    fillRounded(ctx, -17, -14, 34, 24, 3, '#f2ede2');
    polygon(ctx, [[-17, -14], [17, -14], [0, 0]], '#e3d9c4');
    ctx.restore();
    ctx.save();
    ctx.translate(22, -100);
    ctx.rotate(0.3);
    fillRounded(ctx, -15, -12, 30, 21, 3, '#ffd9a8');
    polygon(ctx, [[-15, -12], [15, -12], [0, 0]], '#e8b64c');
    ctx.restore();
  }
  // Lock plate.
  fillRounded(ctx, -13, -58, 26, 30, 6, '#e8b64c');
  circle(ctx, 0, -46, 6, '#7c5227');
  fillRounded(ctx, -3, -46, 6, 12, 3, '#7c5227');
  ctx.restore();
}
