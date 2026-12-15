// Scene 5: Snowfall Station. A little train waits under falling snow
// beside a platform lamp, a snowman and a decorated pine. Differences hide
// in lit windows, scarves, luggage and the station clock.

import {
  PANEL, circle, ellipse, fillRounded, glowDisc, hangingSign, polygon,
  ring, starField, strokeLine, verticalGradient, windowGrid,
} from './paint-kit.js';
import { seededRandom } from './rng.js';

export const stationScene = {
  id: 'snowfall-station',
  name: 'Snowfall Station',
  place: 'Platform 2, last train',
  tagline: 'Snow, steam and one very warm scarf.',
  differences: [
    { id: 'station-clock', x: 300, y: 92, r: 42, label: 'The station clock jumped' },
    { id: 'dark-lamp', x: 60, y: 264, r: 42, label: 'A platform lamp went out' },
    { id: 'train-window', x: 402, y: 330, r: 40, label: 'A train window went dark' },
    { id: 'platform-sign', x: 128, y: 356, r: 46, label: 'The track number changed' },
    { id: 'snowman-scarf', x: 510, y: 428, r: 44, label: 'The snowman scarf changed color' },
    { id: 'pine-star', x: 548, y: 208, r: 40, label: 'The pine lost its star' },
    { id: 'suitcase-color', x: 238, y: 512, r: 44, label: 'A suitcase changed color' },
    { id: 'wreath-bow', x: 163, y: 378, r: 40, label: 'The wreath bow vanished' },
    { id: 'footprints', x: 392, y: 548, r: 46, label: 'Footprints crossed the snow' },
  ],
  paint(ctx, flags, t) {
    paintWinterSky(ctx, t);
    paintStationHouse(ctx, flags);
    paintTrain(ctx, flags, t);
    paintPlatform(ctx, flags, t);
    paintFallingSnow(ctx, t);
  },
};

function paintWinterSky(ctx, t) {
  ctx.fillStyle = verticalGradient(ctx, 0, 446, [
    [0, '#22355e'], [0.6, '#3d5a86'], [1, '#7d9ec2'],
  ]);
  ctx.fillRect(0, 0, PANEL, 446);
  starField(ctx, 2424, 50, 150);
  glowDisc(ctx, 84, 70, 70, '#ffeeb8', 0.35);
  circle(ctx, 84, 70, 27, '#ffeeb8');
  circle(ctx, 94, 62, 23, '#2a4070');
  // Snowy hills.
  polygon(ctx, [[0, 330], [110, 268], [230, 322], [350, 262], [470, 320], [600, 282], [600, 392], [0, 392]], '#a9c4de');
  polygon(ctx, [[0, 362], [140, 316], [290, 356], [430, 312], [600, 352], [600, 392], [0, 392]], '#c4d9ec');
  // Distant pines on the hills.
  const rand = seededRandom(2525);
  for (let i = 0; i < 16; i++) {
    const x = rand.range(10, 590);
    const y = rand.range(322, 366);
    const s = rand.range(0.5, 0.95);
    pineTree(ctx, x, y, s, '#2c4a5e', false);
  }
  void t;
}

export function pineTree(ctx, x, groundY, scale, color, snowy = true) {
  fillRounded(ctx, x - 5 * scale, groundY - 22 * scale, 10 * scale, 24 * scale, 3, '#5b3a24');
  const tiers = [
    [52, 0], [42, 38], [31, 72], [19, 102],
  ];
  for (const [halfW, lift] of tiers) {
    polygon(ctx, [
      [x - halfW * scale, groundY - 14 * scale - lift * scale],
      [x + halfW * scale, groundY - 14 * scale - lift * scale],
      [x, groundY - 62 * scale - lift * scale],
    ], color);
    if (snowy) {
      polygon(ctx, [
        [x - halfW * 0.55 * scale, groundY - 40 * scale - lift * scale],
        [x + halfW * 0.55 * scale, groundY - 40 * scale - lift * scale],
        [x, groundY - 62 * scale - lift * scale],
      ], 'rgba(240,248,255,0.85)');
    }
  }
}

function paintStationHouse(ctx, flags) {
  // The little station building behind the platform, left side.
  fillRounded(ctx, 28, 268, 176, 150, 8, '#7a4a52');
  polygon(ctx, [[16, 272], [116, 212], [216, 272]], '#4a2c3d');
  polygon(ctx, [[30, 262], [116, 214], [202, 262], [188, 262], [116, 226], [44, 262]], '#eef6ff');
  fillRounded(ctx, 168, 222, 20, 40, 4, '#5d3a44');
  ellipse(ctx, 178, 218, 16, 7, '#eef6ff');
  windowGrid(ctx, 48, 292, 2, 2, 52, 46, 2626,
    { litColor: '#ffd977', darkColor: '#2c3550', litChance: 0.85 });
  // Door with a wreath; the bow is a difference.
  fillRounded(ctx, 140, 330, 46, 88, 18, '#3d5a4a');
  strokeLine(ctx, 163, 330, 163, 418, 3, 'rgba(0,0,0,0.3)');
  circle(ctx, 176, 378, 4, '#e8b64c');
  ring(ctx, 163, 362, 17, 9, '#2e6e4a');
  const rand = seededRandom(2727);
  for (let i = 0; i < 9; i++) {
    const angle = (i / 9) * Math.PI * 2;
    circle(ctx, 163 + Math.cos(angle) * 17, 362 + Math.sin(angle) * 17, 3.4, '#c94f3d');
  }
  if (!flags.has('wreath-bow')) {
    polygon(ctx, [[163, 380], [146, 370], [148, 390]], '#e23b3b');
    polygon(ctx, [[163, 380], [180, 370], [178, 390]], '#e23b3b');
    circle(ctx, 163, 380, 5, '#b02a2a');
  }
  // Platform sign hanging from the eave.
  hangingSign(ctx, 74, 336, 110, 40, '#f2ede2',
    flags.has('platform-sign') ? 'TRACK 3' : 'TRACK 2', '#33404f', 21);
  // Station clock on a post at center top of the platform.
  strokeLine(ctx, 300, 300, 300, 132, 8, '#26313d');
  glowDisc(ctx, 300, 92, 62, '#ffd977', 0.22);
  circle(ctx, 300, 92, 42, '#f2ede2');
  ring(ctx, 300, 92, 42, 8, '#26313d');
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    strokeLine(ctx,
      300 + Math.sin(angle) * 30, 92 - Math.cos(angle) * 30,
      300 + Math.sin(angle) * 36, 92 - Math.cos(angle) * 36,
      i % 3 === 0 ? 4.5 : 2.6, '#26313d');
  }
  const hourAngle = flags.has('station-clock')
    ? (7.92 / 12) * Math.PI * 2 : (6.92 / 12) * Math.PI * 2;
  const minuteAngle = (55 / 60) * Math.PI * 2;
  strokeLine(ctx, 300, 92, 300 + Math.sin(hourAngle) * 21, 92 - Math.cos(hourAngle) * 21, 6.5, '#26313d');
  strokeLine(ctx, 300, 92, 300 + Math.sin(minuteAngle) * 31, 92 - Math.cos(minuteAngle) * 31, 4.5, '#26313d');
  circle(ctx, 300, 92, 5, '#c94f3d');
  polygon(ctx, [[272, 52], [300, 30], [328, 52]], '#26313d');
  ellipse(ctx, 300, 34, 20, 6, '#eef6ff');
}

function paintTrain(ctx, flags, t) {
  // Track bed.
  ctx.fillStyle = '#8aa6c2';
  ctx.fillRect(216, 420, 384, 26);
  for (let x = 224; x < 600; x += 30) {
    fillRounded(ctx, x, 432, 20, 8, 2, '#5b4a3a');
  }
  strokeLine(ctx, 216, 430, 600, 430, 4, '#c7cede');
  strokeLine(ctx, 216, 442, 600, 442, 4, '#a8b0c2');
  // Steam puffs drifting from the locomotive.
  for (let i = 0; i < 5; i++) {
    const drift = ((t * 14 + i * 34) % 170);
    const x = 556 - drift;
    const y = 238 - drift * 0.32 + Math.sin(t + i) * 3;
    ctx.save();
    ctx.globalAlpha = 0.5 - drift / 420;
    circle(ctx, x, y, 13 + drift * 0.09, '#eef6ff');
    circle(ctx, x + 14, y + 5, 10 + drift * 0.07, '#eef6ff');
    ctx.restore();
  }
  // Carriage body.
  fillRounded(ctx, 232, 296, 252, 112, 14, '#2e6e5e');
  fillRounded(ctx, 232, 296, 252, 26, 13, '#3a8a76');
  fillRounded(ctx, 224, 284, 268, 18, 9, '#26313d');
  ellipse(ctx, 358, 284, 128, 8, '#eef6ff');
  fillRounded(ctx, 232, 386, 252, 12, 5, '#e8b64c');
  // Windows; the third one can go dark.
  for (let i = 0; i < 5; i++) {
    const x = 250 + i * 47;
    const dark = flags.has('train-window') && i === 3;
    fillRounded(ctx, x - 3, 327, 40, 50, 9, '#1d3a32');
    fillRounded(ctx, x, 330, 34, 44, 7, dark ? '#2c3550' : '#ffd977');
    if (!dark) {
      // A passenger silhouette in two windows.
      if (i === 1 || i === 4) {
        circle(ctx, x + 17, 352, 9, 'rgba(90,50,30,0.85)');
        ellipse(ctx, x + 17, 374, 13, 10, 'rgba(90,50,30,0.85)');
      }
      fillRounded(ctx, x, 330, 34, 13, 6, 'rgba(255,243,196,0.8)');
    }
    strokeLine(ctx, x + 17, 330, x + 17, 374, 2.5, 'rgba(90,60,30,0.5)');
  }
  // Locomotive nose at the right.
  fillRounded(ctx, 484, 316, 104, 92, 14, '#33404f');
  fillRounded(ctx, 484, 316, 104, 24, 12, '#43536a');
  fillRounded(ctx, 500, 274, 62, 52, 10, '#33404f');
  fillRounded(ctx, 510, 284, 42, 34, 7, '#ffd977');
  strokeLine(ctx, 531, 284, 531, 318, 3, 'rgba(90,60,30,0.5)');
  fillRounded(ctx, 494, 262, 82, 14, 7, '#26313d');
  ellipse(ctx, 535, 262, 40, 6, '#eef6ff');
  fillRounded(ctx, 556, 288, 22, 34, 6, '#26313d'); // chimney
  ellipse(ctx, 567, 288, 15, 6, '#43536a');
  glowDisc(ctx, 592, 356, 46, '#ffd977', 0.55);
  circle(ctx, 590, 356, 13, '#fff3c4');
  ring(ctx, 590, 356, 13, 4, '#e8b64c');
  fillRounded(ctx, 484, 386, 104, 12, 5, '#c94f3d');
  // Wheels with spokes.
  for (const [x, r] of [[272, 21], [340, 21], [432, 21], [516, 25], [566, 19]]) {
    circle(ctx, x, 424, r, '#26313d');
    ring(ctx, x, 424, r - 3, 4, '#8a93a8');
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI + t * 0.15;
      strokeLine(ctx,
        x - Math.cos(angle) * (r - 5), 424 - Math.sin(angle) * (r - 5),
        x + Math.cos(angle) * (r - 5), 424 + Math.sin(angle) * (r - 5),
        3.5, '#8a93a8');
    }
    circle(ctx, x, 424, 5, '#c94f3d');
  }
}

function platformLamp(ctx, x, groundY, lit) {
  strokeLine(ctx, x, groundY, x, groundY - 168, 7, '#26313d');
  strokeLine(ctx, x, groundY - 168, x, groundY - 182, 5, '#26313d');
  polygon(ctx, [[x - 20, groundY - 196], [x + 20, groundY - 196], [x, groundY - 218]], '#26313d');
  ellipse(ctx, x, groundY - 210, 14, 5, '#eef6ff');
  if (lit) glowDisc(ctx, x, groundY - 182, 56, '#ffd977', 0.5);
  fillRounded(ctx, x - 13, groundY - 196, 26, 30, 7, lit ? '#ffd977' : '#3d4a5e');
  if (lit) circle(ctx, x, groundY - 181, 7, '#fff3c4');
  ellipse(ctx, x, groundY + 4, 30, 7, 'rgba(120,150,190,0.4)');
}

function snowman(ctx, flags) {
  const x = 510;
  ellipse(ctx, x, 566, 52, 11, 'rgba(120,150,190,0.45)');
  circle(ctx, x, 528, 40, '#f4f9ff');
  circle(ctx, x, 466, 29, '#f8fcff');
  circle(ctx, x, 418, 21, '#ffffff');
  ellipse(ctx, x - 12, 512, 15, 9, 'rgba(170,200,235,0.5)', -0.5);
  // Coal eyes, carrot nose, smile.
  circle(ctx, x - 7, 413, 2.8, '#26313d');
  circle(ctx, x + 7, 413, 2.8, '#26313d');
  polygon(ctx, [[x, 418], [x + 24, 422], [x, 426]], '#e25822');
  ctx.strokeStyle = '#26313d';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x, 424, 9, Math.PI * 0.2, Math.PI * 0.75);
  ctx.stroke();
  circle(ctx, x - 13, 424, 4.5, 'rgba(255,143,163,0.7)');
  // Hat.
  fillRounded(ctx, x - 24, 398, 48, 8, 4, '#26313d');
  fillRounded(ctx, x - 15, 368, 30, 34, 5, '#33404f');
  fillRounded(ctx, x - 15, 392, 30, 9, 3, '#c94f3d');
  // Scarf: red normally, teal when changed.
  const scarf = flags.has('snowman-scarf') ? '#2e8b84' : '#c94f3d';
  ellipse(ctx, x, 440, 24, 10, scarf);
  fillRounded(ctx, x + 10, 444, 15, 44, 6, scarf);
  for (let i = 0; i < 3; i++) {
    strokeLine(ctx, x + 12 + i * 5, 488, x + 12 + i * 5, 498, 3, scarf);
  }
  fillRounded(ctx, x + 10, 462, 15, 7, 3, 'rgba(255,255,255,0.45)');
  // Stick arms and coal buttons.
  ctx.strokeStyle = '#5b3a24';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 26, 462);
  ctx.lineTo(x - 58, 430);
  ctx.moveTo(x - 46, 442);
  ctx.lineTo(x - 52, 424);
  ctx.moveTo(x + 26, 462);
  ctx.lineTo(x + 56, 438);
  ctx.stroke();
  for (const y of [462, 484, 518, 542]) circle(ctx, x, y, 4, '#26313d');
}

function paintPlatform(ctx, flags, t) {
  // Snowy platform foreground.
  ctx.fillStyle = verticalGradient(ctx, 446, PANEL, [
    [0, '#dbeaf8'], [1, '#b9d2ec'],
  ]);
  ctx.fillRect(0, 446, PANEL, PANEL - 446);
  const drifts = seededRandom(2828);
  for (let i = 0; i < 22; i++) {
    ellipse(ctx, drifts.range(10, 590), drifts.range(458, 592),
      drifts.range(24, 64), drifts.range(6, 13), 'rgba(255,255,255,0.65)');
  }
  ellipse(ctx, 120, 470, 150, 18, 'rgba(255,255,255,0.8)');
  // Bench with a forgotten mitten.
  fillRounded(ctx, 44, 486, 132, 13, 6, '#7c5227');
  fillRounded(ctx, 44, 456, 132, 11, 5, '#96683a');
  strokeLine(ctx, 58, 499, 52, 540, 9, '#4a3220');
  strokeLine(ctx, 162, 499, 168, 540, 9, '#4a3220');
  strokeLine(ctx, 56, 467, 56, 486, 7, '#4a3220');
  strokeLine(ctx, 164, 467, 164, 486, 7, '#4a3220');
  ellipse(ctx, 110, 452, 66, 7, '#ffffff');
  ellipse(ctx, 110, 483, 62, 6, '#ffffff');
  ctx.save();
  ctx.translate(138, 474);
  ctx.rotate(0.4);
  fillRounded(ctx, -10, -14, 20, 26, 9, '#e2587e');
  circle(ctx, 11, 2, 7, '#e2587e');
  fillRounded(ctx, -10, 8, 20, 7, 3, '#f2ede2');
  ctx.restore();
  // Suitcases waiting by the bench; the big one changes color.
  const caseColor = flags.has('suitcase-color') ? '#2e6e8b' : '#b5762e';
  fillRounded(ctx, 196, 492, 84, 58, 10, caseColor);
  fillRounded(ctx, 196, 492, 84, 15, 7, 'rgba(0,0,0,0.18)');
  strokeLine(ctx, 218, 492, 218, 550, 7, 'rgba(0,0,0,0.28)');
  strokeLine(ctx, 258, 492, 258, 550, 7, 'rgba(0,0,0,0.28)');
  ctx.strokeStyle = '#4a3220';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(238, 492, 17, Math.PI, Math.PI * 2);
  ctx.stroke();
  fillRounded(ctx, 230, 514, 17, 13, 3, '#e8b64c');
  ellipse(ctx, 238, 490, 40, 6, '#ffffff');
  fillRounded(ctx, 288, 516, 58, 38, 9, '#7a4a9e');
  strokeLine(ctx, 288, 535, 346, 535, 6, 'rgba(0,0,0,0.25)');
  ellipse(ctx, 317, 514, 27, 5, '#ffffff');
  // Lamps: the left one can go dark.
  platformLamp(ctx, 60, 452, !flags.has('dark-lamp'));
  platformLamp(ctx, 428, 452, true);
  // Decorated pine at the right; its star can vanish.
  pineTree(ctx, 548, 452, 1.55, '#2e5e4a', true);
  const ornaments = seededRandom(2929);
  for (let i = 0; i < 18; i++) {
    const y = 452 - ornaments.range(36, 196);
    const spread = (452 - y) * 0.3;
    circle(ctx, 548 + ornaments.range(-spread, spread), y, 5,
      ornaments.pick(['#e23b3b', '#e8b64c', '#7ec8e8', '#ff8fa3']));
  }
  if (!flags.has('pine-star')) {
    glowDisc(ctx, 548, 212, 34, '#ffd977', 0.55);
    ctx.save();
    ctx.translate(548, 212);
    ctx.fillStyle = '#ffd977';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const angle = -Math.PI / 2 + (i / 10) * Math.PI * 2;
      const r = i % 2 ? 8 : 19;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  snowman(ctx, flags);
  // Footprints: only on the changed panel.
  if (flags.has('footprints')) {
    ctx.fillStyle = 'rgba(120,155,200,0.75)';
    for (let i = 0; i < 7; i++) {
      const x = 330 + i * 21;
      const y = 566 - i * 7 + (i % 2 ? 9 : -4);
      ellipse(ctx, x, y, 11, 6, 'rgba(120,155,200,0.75)', -0.35);
      ellipse(ctx, x - 9, y + 4, 5, 4, 'rgba(120,155,200,0.75)', -0.35);
    }
  }
  void t;
}

function paintFallingSnow(ctx, t) {
  const rand = seededRandom(3030);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < 110; i++) {
    const baseX = rand.range(0, PANEL);
    const speed = rand.range(14, 34);
    const y = (rand.range(0, PANEL) + t * speed) % PANEL;
    const x = baseX + Math.sin(t * 0.9 + i * 1.7) * 9;
    ctx.save();
    ctx.globalAlpha = rand.range(0.35, 0.95);
    circle(ctx, x, y, rand.range(1.4, 3.4), '#ffffff');
    ctx.restore();
  }
}
