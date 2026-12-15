// Scene 2: Greenhouse in the Rain. Lies hide in leaf and petal counts, a
// label letter, a snail's antenna, can stripes, droplets and a seed row.
import { circ, ell, glow, grain, leaf, line, poly, rr, softShadow, txt, vignette, vgrad } from './paint-kit.js';
import { mulberry } from './rng.js';

function pot(c, x, y, w, h, body) {
  poly(c, [[x, y], [x + w, y], [x + w - 8, y + h], [x + 8, y + h]], body);
  rr(c, x - 4, y - 10, w + 8, 14, 4, body);
  ell(c, x + w / 2, y - 3, w / 2 - 4, 5, '#3a2a1a');
}
function fern(c, x, y, scale, fronds, tint) {
  for (let i = 0; i < fronds; i++) {
    const a = -Math.PI / 2 + (i - (fronds - 1) / 2) * 0.34;
    const len = scale * (0.8 + ((i * 37) % 10) / 28);
    const tx = x + Math.cos(a) * len; const ty = y + Math.sin(a) * len;
    line(c, x, y, tx, ty, tint, 3);
    for (let s = 0.25; s < 1; s += 0.18) {
      const px = x + (tx - x) * s; const py = y + (ty - y) * s;
      leaf(c, px, py, 20 * scale / 90 * (1.15 - s), a - 0.8, tint);
      leaf(c, px, py, 20 * scale / 90 * (1.15 - s), a + 0.8, tint);
    }
  }
}

export const greenhouse = {
  id: 'greenhouse',
  title: 'Greenhouse in the Rain',
  sub: 'Count the leaves twice.',
  diffs: [
    { id: 'fern-fronds', x: 118, y: 300, r: 34, label: 'the fern grew a seventh frond' },
    { id: 'petals', x: 478, y: 210, r: 30, label: 'the orchid opened a sixth petal' },
    { id: 'label-letter', x: 300, y: 402, r: 28, label: 'the label reads BASIL, not BASII' },
    { id: 'snail-antenna', x: 508, y: 440, r: 28, label: 'the snail lost an antenna' },
    { id: 'can-stripes', x: 196, y: 452, r: 30, label: 'the watering can has three stripes, not two' },
    { id: 'droplet', x: 392, y: 120, r: 28, label: 'a raindrop hangs on the middle pane' },
    { id: 'seed-row', x: 88, y: 452, r: 30, label: 'one seedling sprouted early' },
    { id: 'bee-stripes', x: 352, y: 238, r: 28, label: 'the bee carries an extra stripe' },
    { id: 'thermometer', x: 548, y: 130, r: 28, label: 'the thermometer rose two degrees' },
  ],
  paint(c, on) {
    vgrad(c, 0, 0, 600, 520, [[0, '#31463c'], [0.55, '#40584a'], [1, '#26362c']]);
    // glass roof panes with rain
    const rand = mulberry(23);
    for (let i = 0; i < 5; i++) {
      poly(c, [[i * 124 - 10, 0], [i * 124 + 104, 0], [i * 124 + 74, 150], [i * 124 - 40, 150]], 'rgba(190,220,205,.13)');
      line(c, i * 124 - 10, 0, i * 124 - 40, 150, '#1e2c24', 6);
    }
    line(c, 0, 150, 600, 150, '#1e2c24', 7);
    for (let i = 0; i < 130; i++) {
      const x = rand() * 600; const y = rand() * 150;
      line(c, x, y, x - 4, y + 13, 'rgba(210,235,225,.4)', 1.6);
    }
    for (let i = 0; i < 60; i++) circ(c, rand() * 600, 160 + rand() * 330, 1.3, 'rgba(220,240,230,.22)');
    // hanging droplet lie on the middle pane
    line(c, 392, 96, 392, 112, 'rgba(220,240,230,.7)', 2);
    if (on('droplet')) { ell(c, 392, 121, 5, 8, 'rgba(205,235,240,.9)'); circ(c, 390, 118, 1.8, '#ffffff'); }
    // thermometer (level lie)
    rr(c, 540, 76, 16, 108, 8, '#e9e2cf');
    const level = on('thermometer') ? 44 : 58;
    rr(c, 545, 76 + level, 6, 108 - level - 12, 3, '#b8433a');
    circ(c, 548, 176, 10, '#b8433a');
    for (let i = 0; i < 6; i++) line(c, 540, 92 + i * 15, 546, 92 + i * 15, '#5a4a34', 1.6);
    // bench
    rr(c, 24, 372, 552, 14, 4, '#5a4630'); rr(c, 40, 386, 16, 96, 3, '#463622'); rr(c, 544, 386, 16, 96, 3, '#463622');
    vgrad(c, 0, 482, 600, 38, [[0, '#33473a'], [1, '#223028']]);
    for (let x = 0; x < 600; x += 60) line(c, x, 482, x - 12, 520, 'rgba(0,0,0,.3)', 3);
    // big fern (frond-count lie)
    softShadow(c, 118, 376, 66, 9);
    fern(c, 118, 330, 118, on('fern-fronds') ? 7 : 6, '#4e8a54');
    pot(c, 84, 330, 68, 44, '#a85f3c');
    // orchid (petal-count lie)
    softShadow(c, 478, 376, 52, 8);
    line(c, 478, 332, 470, 252, '#4e7a4a', 4); line(c, 478, 332, 492, 268, '#4e7a4a', 3.4);
    leaf(c, 478, 330, 52, -2.7, '#5a9a5e'); leaf(c, 478, 330, 48, -0.45, '#4e8a54');
    const petals = on('petals') ? 6 : 5;
    for (let i = 0; i < petals; i++) {
      const a = (i / petals) * Math.PI * 2 - Math.PI / 2;
      ell(c, 478 + Math.cos(a) * 17, 210 + Math.sin(a) * 17, 17, 10, i % 2 ? '#d98ab0' : '#e8a8c4', a);
    }
    circ(c, 478, 210, 8, '#f3d98a'); circ(c, 478, 210, 3.6, '#a85f3c');
    ell(c, 494, 248, 10, 7, '#e8a8c4', 0.6); ell(c, 462, 262, 9, 6, '#d98ab0', -0.6);
    pot(c, 448, 332, 60, 42, '#7a8a94');
    // basil pot with label (letter lie)
    fern(c, 300, 348, 62, 6, '#5fae62');
    pot(c, 266, 348, 68, 40, '#b8703f');
    poly(c, [[296, 372], [308, 372], [304, 402], [300, 402]], '#e9e2cf');
    rr(c, 272, 390, 56, 24, 3, '#f3ecd8');
    txt(c, on('label-letter') ? 'BASIL' : 'BASII', 300, 402, 13, '#4a5a3a');
    // middle plant + bee (stripe lie)
    fern(c, 388, 352, 74, 6, '#47804e');
    pot(c, 358, 352, 60, 38, '#8c5a78');
    ell(c, 352, 238, 15, 11, '#e8b93e', -0.25);
    const stripes = on('bee-stripes') ? [-7, 0, 7] : [-5, 5];
    for (const dx of stripes) line(c, 352 + dx, 229, 350 + dx, 247, '#33261a', 4);
    ell(c, 346, 222, 12, 6, 'rgba(230,245,250,.75)', -0.5);
    ell(c, 360, 221, 11, 5.5, 'rgba(230,245,250,.6)', 0.4);
    circ(c, 366, 234, 5, '#33261a');
    c.beginPath(); c.setLineDash([3, 6]); c.arc(352, 258, 34, 0.4, 2.4);
    c.strokeStyle = 'rgba(240,240,220,.45)'; c.lineWidth = 2; c.stroke(); c.setLineDash([]);
    // seed tray (sprout lie)
    rr(c, 34, 448, 108, 30, 5, '#4a3a28');
    for (let i = 0; i < 5; i++) {
      const x = 48 + i * 22;
      ell(c, x, 452, 8, 4, '#2e2013');
      if (i !== 2 || on('seed-row')) { line(c, x, 450, x, 436, '#5fae62', 2.6); leaf(c, x, 436, 12, -2.6, '#6fbe72'); leaf(c, x, 436, 12, -0.55, '#5fae62'); }
    }
    // watering can (stripe-count lie)
    softShadow(c, 196, 486, 58, 8);
    rr(c, 164, 428, 64, 54, 9, '#5a7a86');
    const canStripes = on('can-stripes') ? [442, 456, 470] : [446, 464];
    for (const y of canStripes) rr(c, 164, y, 64, 6, 3, '#e8dcc2');
    poly(c, [[228, 440], [268, 418], [276, 430], [234, 458]], '#5a7a86');
    ell(c, 272, 424, 10, 7, '#48646e', 0.7);
    c.beginPath(); c.arc(196, 428, 24, Math.PI, 0); c.strokeStyle = '#48646e'; c.lineWidth = 6; c.stroke();
    // snail on the bench edge (antenna lie)
    softShadow(c, 508, 456, 40, 7);
    ell(c, 508, 448, 30, 10, '#c9b48a');
    circ(c, 494, 436, 19, '#a8763e'); circ(c, 494, 436, 12, '#c08d4e'); circ(c, 494, 436, 6, '#8a5f30');
    line(c, 532, 442, 540, 426, '#c9b48a', 3.4); circ(c, 541, 424, 3.4, '#8a7350');
    if (!on('snail-antenna')) { line(c, 526, 443, 530, 428, '#c9b48a', 3.4); circ(c, 531, 426, 3.4, '#8a7350'); }
    // hanging bulbs
    for (const x of [150, 300, 450]) {
      line(c, x, 150, x, 182, '#1e2c24', 3);
      glow(c, x, 196, 52, '#ffd98a', 0.3);
      circ(c, x, 196, 11, '#ffe2a0'); circ(c, x, 196, 6, '#fff3cf');
    }
    grain(c, 57, 220, '#eaffea', 0.04);
    vignette(c, 0.2);
  },
};
