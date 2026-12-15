// Scene 4: The Robot Repair Shop. Pegboards, shelves of jars and gears, a
// patient robot on the bench and its little sibling charging in the corner.
// Differences live in eyes, tools, clock hands and shelf clutter.

import {
  PANEL, circle, ellipse, fillRounded, glowDisc, polygon, ring,
  strokeLine, verticalGradient,
} from './paint-kit.js';
import { seededRandom } from './rng.js';

export const workshopScene = {
  id: 'robot-repair-shop',
  name: 'Robot Repair Shop',
  place: 'Unit 7, by the tower',
  tagline: 'One patient robot, forty spare parts.',
  differences: [
    { id: 'clock-hands', x: 96, y: 96, r: 42, label: 'The clock jumped an hour' },
    { id: 'poster-planet', x: 486, y: 110, r: 46, label: 'The poster planet changed color' },
    { id: 'robot-eyes', x: 300, y: 268, r: 46, label: 'The robot eyes changed color' },
    { id: 'missing-wrench', x: 128, y: 300, r: 42, label: 'A wrench left the pegboard' },
    { id: 'jar-color', x: 470, y: 262, r: 40, label: 'A shelf jar changed color' },
    { id: 'desk-lamp', x: 452, y: 392, r: 46, label: 'The bench lamp switched off' },
    { id: 'gear-count', x: 168, y: 452, r: 44, label: 'A gear joined the pile' },
    { id: 'antenna-ball', x: 108, y: 452, r: 40, label: 'The little robot antenna changed' },
    { id: 'mug-steam', x: 382, y: 492, r: 40, label: 'The mug went cold' },
  ],
  paint(ctx, flags, t) {
    paintShopWall(ctx, flags);
    paintShelves(ctx, flags);
    paintPegboard(ctx, flags);
    paintBench(ctx, flags, t);
  },
};

function gear(ctx, x, y, r, teeth, color, holeColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    ctx.save();
    ctx.rotate((i / teeth) * Math.PI * 2);
    fillRounded(ctx, -r * 0.18, -r * 1.18, r * 0.36, r * 0.42, 3, color);
    ctx.restore();
  }
  circle(ctx, 0, 0, r, color);
  circle(ctx, 0, 0, r * 0.42, holeColor);
  circle(ctx, 0, 0, r * 0.2, color);
  ctx.restore();
}

function paintShopWall(ctx, flags) {
  ctx.fillStyle = verticalGradient(ctx, 0, PANEL, [
    [0, '#3d4a5e'], [0.72, '#33404f'], [1, '#26313d'],
  ]);
  ctx.fillRect(0, 0, PANEL, PANEL);
  // Wall panel seams and rivets.
  for (let x = 0; x <= PANEL; x += 120) strokeLine(ctx, x, 0, x, 470, 2, 'rgba(0,0,0,0.22)');
  strokeLine(ctx, 0, 168, PANEL, 168, 2, 'rgba(0,0,0,0.22)');
  const rand = seededRandom(1818);
  for (let i = 0; i < 40; i++) {
    circle(ctx, rand.range(8, 592), rand.range(8, 460), 2.4, 'rgba(255,255,255,0.14)');
  }
  // Floor.
  ctx.fillStyle = '#1f2833';
  ctx.fillRect(0, 470, PANEL, 130);
  for (let x = -60; x < PANEL + 60; x += 84) {
    strokeLine(ctx, x, 600, x + 44, 470, 3, 'rgba(255,255,255,0.07)');
  }
  strokeLine(ctx, 0, 470, PANEL, 470, 4, '#141c24');
  // Hanging shop lights.
  for (const x of [150, 300, 450]) {
    strokeLine(ctx, x, 0, x, 34, 3, '#141c24');
    polygon(ctx, [[x - 30, 58], [x + 30, 58], [x + 14, 34], [x - 14, 34]], '#e8b64c');
    glowDisc(ctx, x, 66, 62, '#ffd977', 0.3);
    circle(ctx, x, 60, 9, '#fff3c4');
  }
  paintWallClock(ctx, flags);
  paintPoster(ctx, flags);
  // Window with night sky and blinds, center top.
  fillRounded(ctx, 232, 56, 136, 104, 8, '#1d2a4e');
  const stars = seededRandom(1919);
  for (let i = 0; i < 22; i++) {
    circle(ctx, 242 + stars.range(0, 116), 64 + stars.range(0, 60),
      stars.range(0.9, 2), 'rgba(255,255,255,0.85)');
  }
  circle(ctx, 336, 84, 13, '#ffeeb8');
  circle(ctx, 342, 79, 11, '#1d2a4e');
  for (let i = 0; i < 5; i++) {
    fillRounded(ctx, 232, 56 + i * 9, 136, 5, 2, 'rgba(200,214,228,0.75)');
  }
  ctx.strokeStyle = '#141c24';
  ctx.lineWidth = 6;
  ctx.strokeRect(232, 56, 136, 104);
  strokeLine(ctx, 300, 56, 300, 160, 5, '#141c24');
  fillRounded(ctx, 224, 160, 152, 10, 4, '#141c24');
}

function paintWallClock(ctx, flags) {
  glowDisc(ctx, 96, 96, 58, '#ffd977', 0.16);
  circle(ctx, 96, 96, 40, '#f2ede2');
  ring(ctx, 96, 96, 40, 7, '#c94f3d');
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const inner = i % 3 === 0 ? 27 : 31;
    strokeLine(ctx,
      96 + Math.sin(angle) * inner, 96 - Math.cos(angle) * inner,
      96 + Math.sin(angle) * 34, 96 - Math.cos(angle) * 34,
      i % 3 === 0 ? 4 : 2.4, '#33302a');
  }
  // Ten past ten normally; ten past eleven when changed.
  const hourAngle = flags.has('clock-hands') ? (11.17 / 12) * Math.PI * 2 : (10.17 / 12) * Math.PI * 2;
  const minuteAngle = (10 / 60) * Math.PI * 2;
  strokeLine(ctx, 96, 96, 96 + Math.sin(hourAngle) * 20, 96 - Math.cos(hourAngle) * 20, 6, '#33302a');
  strokeLine(ctx, 96, 96, 96 + Math.sin(minuteAngle) * 30, 96 - Math.cos(minuteAngle) * 30, 4, '#33302a');
  circle(ctx, 96, 96, 4.5, '#c94f3d');
}

function paintPoster(ctx, flags) {
  fillRounded(ctx, 428, 52, 118, 118, 6, '#f2ede2');
  fillRounded(ctx, 436, 60, 102, 84, 4, '#1d2a4e');
  const stars = seededRandom(2020);
  for (let i = 0; i < 16; i++) {
    circle(ctx, 442 + stars.range(0, 90), 66 + stars.range(0, 72),
      stars.range(0.8, 1.8), 'rgba(255,255,255,0.9)');
  }
  // Ringed planet; its color is the difference.
  const planet = flags.has('poster-planet') ? '#7fb84c' : '#e88a5a';
  ctx.save();
  ctx.translate(486, 102);
  ctx.rotate(-0.32);
  ellipse(ctx, 0, 0, 44, 12, 'rgba(232,182,76,0.85)');
  ctx.restore();
  circle(ctx, 486, 102, 26, planet);
  ellipse(ctx, 478, 94, 10, 6, 'rgba(255,255,255,0.35)', -0.5);
  ctx.save();
  ctx.translate(486, 102);
  ctx.rotate(-0.32);
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(0, 0, 44, 12, 0, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = '#43301d';
  ctx.font = '800 17px "Trebuchet MS", "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FIX IT', 487, 162);
  circle(ctx, 436, 60, 4, '#c94f3d');
  circle(ctx, 538, 60, 4, '#2e8b84');
}

function jar(ctx, x, y, w, h, contents, lid = '#8a93a8') {
  fillRounded(ctx, x, y, w, h, 7, 'rgba(210,230,240,0.32)');
  fillRounded(ctx, x + 4, y + h * 0.34, w - 8, h * 0.6, 5, contents);
  fillRounded(ctx, x + 2, y - 8, w - 4, 11, 4, lid);
  fillRounded(ctx, x + 6, y + 8, 6, h - 20, 3, 'rgba(255,255,255,0.4)');
}

function paintShelves(ctx, flags) {
  // Right-hand shelves of parts.
  for (const shelfY of [300, 392]) {
    fillRounded(ctx, 404, shelfY, 180, 12, 4, '#6e4a2a');
    strokeLine(ctx, 420, shelfY + 12, 420, shelfY + 30, 6, '#4a3220');
    strokeLine(ctx, 568, shelfY + 12, 568, shelfY + 30, 6, '#4a3220');
  }
  jar(ctx, 414, 252, 34, 48, '#e2587e');
  jar(ctx, 454, 240, 38, 60, flags.has('jar-color') ? '#2e8b84' : '#e8b64c');
  jar(ctx, 498, 256, 32, 44, '#7a4a9e');
  gear(ctx, 556, 272, 24, 9, '#a8b0c2', '#33404f');
  // Lower shelf: boxes, oil can, spare arm.
  fillRounded(ctx, 410, 352, 52, 40, 5, '#96683a');
  strokeLine(ctx, 410, 366, 462, 366, 3, '#6e4a24');
  ctx.fillStyle = '#43301d';
  ctx.font = '800 13px "Trebuchet MS", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BOLTS', 436, 384);
  polygon(ctx, [[486, 392], [486, 356], [500, 344], [514, 356], [514, 392]], '#c94f3d');
  strokeLine(ctx, 500, 344, 522, 330, 6, '#8a93a8');
  circle(ctx, 500, 368, 9, '#f2ede2');
  strokeLine(ctx, 540, 388, 566, 352, 11, '#a8b0c2');
  circle(ctx, 538, 390, 10, '#7d99b0');
  for (const dx of [-9, 0, 9]) strokeLine(ctx, 566, 352, 566 + dx, 336, 5, '#a8b0c2');
}

function wrench(ctx, x, y, scale, color, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  fillRounded(ctx, -5, -6, 10, 46, 5, color);
  circle(ctx, 0, -14, 13, color);
  polygon(ctx, [[0, -14], [14, -26], [16, -8]], '#2c3846');
  circle(ctx, 0, 42, 8, color);
  circle(ctx, 0, 42, 3.6, '#2c3846');
  ctx.restore();
}

function paintPegboard(ctx, flags) {
  fillRounded(ctx, 36, 196, 168, 196, 10, '#2c3846');
  const rand = seededRandom(2121);
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 8; col++) {
      circle(ctx, 54 + col * 19, 214 + row * 20, 2.2, 'rgba(255,255,255,0.16)');
    }
  }
  void rand;
  wrench(ctx, 76, 258, 1.05, '#c7cede', 0.08);
  if (!flags.has('missing-wrench')) wrench(ctx, 128, 282, 1.25, '#e8b64c', -0.06);
  // Screwdrivers with colored handles.
  for (const [x, color] of [[168, '#c94f3d'], [188, '#2e8b84']]) {
    fillRounded(ctx, x - 7, 226, 14, 42, 7, color);
    strokeLine(ctx, x, 268, x, 316, 6, '#c7cede');
    polygon(ctx, [[x - 4, 316], [x + 4, 316], [x, 328]], '#8a93a8');
  }
  // Hammer and pliers along the bottom row.
  strokeLine(ctx, 66, 356, 66, 384, 9, '#a9743f');
  fillRounded(ctx, 44, 336, 46, 20, 5, '#8a93a8');
  ctx.strokeStyle = '#c94f3d';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(132, 384);
  ctx.quadraticCurveTo(140, 356, 128, 338);
  ctx.moveTo(156, 384);
  ctx.quadraticCurveTo(148, 356, 160, 338);
  ctx.stroke();
  circle(ctx, 144, 354, 6, '#8a93a8');
  // Coiled cable.
  ring(ctx, 186, 362, 17, 6, '#e25822');
  ring(ctx, 186, 362, 9, 5, '#c94f3d');
}

function paintPatientRobot(ctx, flags, t) {
  const blink = (t % 3.4) > 3.24;
  // Legs dangling off the bench edge.
  fillRounded(ctx, 262, 452, 24, 62, 10, '#7d99b0');
  fillRounded(ctx, 316, 452, 24, 62, 10, '#7d99b0');
  fillRounded(ctx, 254, 508, 40, 18, 8, '#c94f3d');
  fillRounded(ctx, 308, 508, 40, 18, 8, '#c94f3d');
  // Torso with chest panel and heart light.
  fillRounded(ctx, 244, 330, 114, 128, 26, '#a8c4d8');
  fillRounded(ctx, 244, 330, 114, 128, 26, 'rgba(255,255,255,0.08)');
  fillRounded(ctx, 266, 356, 70, 56, 12, '#33404f');
  const pulse = 0.75 + Math.sin(t * 2.6) * 0.25;
  glowDisc(ctx, 301, 384, 30, '#ff6b8a', 0.45 * pulse);
  ctx.save();
  ctx.translate(301, 384);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = '#ff6b8a';
  ctx.beginPath();
  ctx.moveTo(0, 13);
  ctx.bezierCurveTo(-20, -2, -13, -17, 0, -7);
  ctx.bezierCurveTo(13, -17, 20, -2, 0, 13);
  ctx.fill();
  ctx.restore();
  for (let i = 0; i < 3; i++) {
    circle(ctx, 278 + i * 23, 430, 6, ['#e8b64c', '#2e8b84', '#c94f3d'][i]);
  }
  // Arms: one raised in a wave, one resting.
  ctx.strokeStyle = '#7d99b0';
  ctx.lineWidth = 21;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(248, 356);
  ctx.quadraticCurveTo(206, 340, 196, 296 + Math.sin(t * 2.2) * 5);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(354, 356);
  ctx.quadraticCurveTo(392, 392, 388, 438);
  ctx.stroke();
  circle(ctx, 196, 292 + Math.sin(t * 2.2) * 5, 15, '#a8c4d8');
  circle(ctx, 388, 444, 15, '#a8c4d8');
  // Head with antenna, ears and a face screen.
  strokeLine(ctx, 301, 196, 301, 224, 6, '#7d99b0');
  circle(ctx, 301, 190, 9, '#e8b64c');
  glowDisc(ctx, 301, 190, 24, '#e8b64c', 0.4);
  fillRounded(ctx, 228, 252, 18, 40, 8, '#7d99b0');
  fillRounded(ctx, 356, 252, 18, 40, 8, '#7d99b0');
  fillRounded(ctx, 240, 222, 122, 104, 30, '#c7dcee');
  fillRounded(ctx, 254, 238, 94, 72, 22, '#1d2a3a');
  const eyeColor = flags.has('robot-eyes') ? '#ffb84d' : '#6ee8d8';
  for (const ex of [282, 320]) {
    if (blink) strokeLine(ctx, ex - 10, 268, ex + 10, 268, 5, eyeColor);
    else {
      glowDisc(ctx, ex, 268, 20, eyeColor, 0.5);
      circle(ctx, ex, 268, 10, eyeColor);
      circle(ctx, ex - 3, 264, 3.4, '#ffffff');
    }
  }
  ctx.strokeStyle = eyeColor;
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(301, 284, 15, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  circle(ctx, 266, 288, 7, 'rgba(255,143,163,0.75)');
  circle(ctx, 336, 288, 7, 'rgba(255,143,163,0.75)');
}

function paintLittleRobot(ctx, flags, t) {
  const bob = Math.sin(t * 1.8) * 2;
  ctx.save();
  ctx.translate(108, 520 + bob);
  // Charging cable to the wall.
  ctx.strokeStyle = '#e25822';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(28, 18);
  ctx.quadraticCurveTo(70, 44, 118, 30);
  ctx.stroke();
  fillRounded(ctx, -30, -6, 60, 52, 16, '#e8b64c');
  fillRounded(ctx, -38, -52, 76, 52, 18, '#f2c53d');
  fillRounded(ctx, -28, -44, 56, 36, 12, '#1d2a3a');
  circle(ctx, -12, -27, 6.5, '#6ee8d8');
  circle(ctx, 12, -27, 6.5, '#6ee8d8');
  ctx.strokeStyle = '#6ee8d8';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(0, -20, 9, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  strokeLine(ctx, 0, -52, 0, -72, 5, '#8a93a8');
  const ball = flags.has('antenna-ball') ? '#2e8b84' : '#e23b3b';
  glowDisc(ctx, 0, -78, 20, ball, 0.45);
  circle(ctx, 0, -78, 9, ball);
  circle(ctx, -3, -81, 3, 'rgba(255,255,255,0.8)');
  // Chest battery meter.
  fillRounded(ctx, -20, 10, 40, 16, 4, '#33404f');
  for (let i = 0; i < 3; i++) fillRounded(ctx, -16 + i * 12, 13, 9, 10, 2, '#7fb84c');
  fillRounded(ctx, -26, 46, 20, 12, 5, '#8a5a33');
  fillRounded(ctx, 6, 46, 20, 12, 5, '#8a5a33');
  ctx.restore();
}

function paintBench(ctx, flags, t) {
  // Workbench top and legs.
  fillRounded(ctx, 196, 452, 300, 20, 6, '#8a5a33');
  fillRounded(ctx, 196, 452, 300, 8, 4, '#a9743f');
  strokeLine(ctx, 222, 472, 214, 566, 12, '#5b3a24');
  strokeLine(ctx, 470, 472, 478, 566, 12, '#5b3a24');
  fillRounded(ctx, 214, 540, 264, 12, 5, '#5b3a24');
  paintPatientRobot(ctx, flags, t);
  // Gear pile on the bench; one extra gear is the difference.
  gear(ctx, 224, 438, 20, 8, '#a8b0c2', '#8a5a33');
  gear(ctx, 256, 444, 15, 8, '#e8b64c', '#8a5a33');
  if (flags.has('gear-count')) gear(ctx, 168, 452, 23, 9, '#c94f3d', '#26313d');
  else gear(ctx, 168, 470, 17, 8, '#7d99b0', '#1f2833');
  // Scattered screws and a screwdriver.
  const rand = seededRandom(2323);
  for (let i = 0; i < 12; i++) {
    circle(ctx, 210 + rand.range(0, 270), 446 + rand.range(0, 8), 2.6, '#c7cede');
  }
  strokeLine(ctx, 404, 446, 440, 446, 7, '#c7cede');
  fillRounded(ctx, 378, 439, 28, 14, 7, '#c94f3d');
  // Bench lamp: lit or dark.
  const lampOn = !flags.has('desk-lamp');
  strokeLine(ctx, 478, 452, 462, 398, 8, '#33404f');
  strokeLine(ctx, 462, 398, 438, 380, 8, '#33404f');
  circle(ctx, 462, 398, 8, '#e8b64c');
  polygon(ctx, [[418, 404], [434, 372], [462, 380], [452, 412]], lampOn ? '#e8b64c' : '#5a6e82');
  if (lampOn) {
    glowDisc(ctx, 434, 402, 74, '#ffd977', 0.5);
    ctx.save();
    ctx.globalAlpha = 0.16;
    polygon(ctx, [[424, 404], [448, 390], [486, 452], [392, 452]], '#ffd977');
    ctx.restore();
    circle(ctx, 436, 398, 8, '#fff3c4');
  } else {
    circle(ctx, 436, 398, 8, '#3d4a5e');
  }
  ellipse(ctx, 478, 454, 22, 6, '#33404f');
  // Mug of something warm; the steam can disappear.
  fillRounded(ctx, 364, 478, 40, 34, 7, '#2e8b84');
  ellipse(ctx, 384, 480, 20, 5.5, '#6e4a2a');
  ctx.strokeStyle = '#2e8b84';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(408, 494, 11, -Math.PI * 0.45, Math.PI * 0.45);
  ctx.stroke();
  fillRounded(ctx, 364, 492, 40, 7, 3, 'rgba(255,255,255,0.4)');
  if (!flags.has('mug-steam')) {
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    for (const dx of [-9, 2, 12]) {
      ctx.beginPath();
      ctx.moveTo(384 + dx, 468);
      ctx.quadraticCurveTo(384 + dx - 6, 454, 384 + dx + 2, 442);
      ctx.stroke();
    }
  }
  paintLittleRobot(ctx, flags, t);
  // Toolbox on the floor.
  fillRounded(ctx, 512, 528, 72, 44, 8, '#c94f3d');
  fillRounded(ctx, 512, 528, 72, 14, 7, '#a83a2e');
  ctx.strokeStyle = '#8a93a8';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(548, 528, 20, Math.PI, Math.PI * 2);
  ctx.stroke();
  fillRounded(ctx, 538, 540, 20, 14, 3, '#e8b64c');
}
