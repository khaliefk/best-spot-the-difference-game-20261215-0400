// Scene 6: The Reading Room. Lies hide in a spine pattern, ladder rungs,
// lamp beads, tail stripes, a portrait gaze, clock numerals and page lines.
import { bookSpines, circ, ell, glow, grain, line, plankFloor, poly, rr, softShadow, txt, vignette, vgrad } from './paint-kit.js';
import { mulberry } from './rng.js';

export const library = {
  id: 'library',
  title: 'The Reading Room',
  sub: 'Quiet room. Loud details.',
  diffs: [
    { id: 'spine-pattern', x: 120, y: 150, r: 30, label: 'one spine lost its diamond' },
    { id: 'ladder-rungs', x: 452, y: 300, r: 32, label: 'the ladder has six rungs, not seven' },
    { id: 'lamp-beads', x: 300, y: 96, r: 28, label: 'the lamp chain has one bead fewer' },
    { id: 'tail-stripes', x: 168, y: 448, r: 30, label: 'the cat tail gained a stripe' },
    { id: 'portrait-gaze', x: 522, y: 128, r: 28, label: 'the portrait looks the other way' },
    { id: 'page-lines', x: 318, y: 430, r: 30, label: 'a line of print went missing' },
    { id: 'teacup-saucer', x: 452, y: 452, r: 28, label: 'the saucer pattern has one dot fewer' },
    { id: 'bookmark', x: 88, y: 330, r: 28, label: 'the bookmark ribbon is shorter' },
    { id: 'fire-logs', x: 548, y: 420, r: 30, label: 'the fire has three logs, not two' },
  ],
  paint(c, on) {
    vgrad(c, 0, 0, 600, 520, [[0, '#3a2c22'], [0.62, '#4a3828'], [1, '#2c2016']]);
    // bookcase wall
    rr(c, 24, 40, 400, 356, 8, '#2c2016');
    const palette = ['#7a3b34', '#3e5a7a', '#5a6e4a', '#8a5f30', '#6e4a6e', '#946b4a'];
    for (let shelf = 0; shelf < 3; shelf++) {
      const y = 58 + shelf * 112;
      bookSpines(c, 40, y, 368, 92, 200 + shelf * 17, palette);
      rr(c, 32, y + 92, 384, 12, 3, '#5a4630');
    }
    // the patterned spine (diamond lie), drawn over the top shelf
    rr(c, 106, 62, 28, 88, 3, '#6e3a4a');
    line(c, 110, 74, 130, 74, '#e8dcc2', 2.4); line(c, 110, 138, 130, 138, '#e8dcc2', 2.4);
    const diamonds = on('spine-pattern') ? [96, 122] : [88, 106, 124];
    for (const y of diamonds) poly(c, [[120, y - 8], [128, y], [120, y + 8], [112, y]], '#e8c97a');
    // bookmark ribbon hanging from the middle shelf (length lie)
    rr(c, 78, 262, 20, 84, 3, '#3e5a7a');
    const ribbonLen = on('bookmark') ? 34 : 52;
    poly(c, [[84, 300], [92, 300], [92, 300 + ribbonLen], [88, 292 + ribbonLen], [84, 300 + ribbonLen]], '#b8433a');
    // rolling ladder (rung-count lie)
    line(c, 428, 396, 470, 120, '#8a5f30', 9); line(c, 486, 396, 524, 120, '#8a5f30', 9);
    const rungs = on('ladder-rungs') ? 6 : 7;
    for (let i = 0; i < rungs; i++) {
      const t = 0.12 + (i / (rungs - 1)) * 0.76;
      const lx = 428 + (470 - 428) * (1 - t); const rx = 486 + (524 - 486) * (1 - t);
      const y = 396 - t * 276;
      line(c, lx, y, rx, y, '#a8763e', 7);
    }
    circ(c, 428, 404, 10, '#39424e'); circ(c, 486, 404, 10, '#39424e');
    // portrait (gaze lie)
    rr(c, 478, 56, 88, 116, 6, '#8a5f30'); rr(c, 488, 66, 68, 96, 4, '#2c3444');
    circ(c, 522, 104, 22, '#e0b48e');
    poly(c, [[500, 96], [522, 76], [544, 96], [538, 104], [506, 104]], '#d9d3c4');
    const gaze = on('portrait-gaze') ? 4 : -4;
    circ(c, 514 + gaze, 104, 2.6, '#2c2016'); circ(c, 530 + gaze, 104, 2.6, '#2c2016');
    line(c, 516, 120, 528, 120, '#8a5f4a', 2.6);
    poly(c, [[496, 162], [506, 132], [538, 132], [548, 162]], '#3e4a5e');
    poly(c, [[514, 134], [522, 148], [530, 134]], '#e9e2cf');
    // hanging lamp (bead-count lie)
    const beads = on('lamp-beads') ? 4 : 5;
    for (let i = 0; i < beads; i++) circ(c, 300, 14 + i * 13, 4, '#c9a45c');
    line(c, 300, 0, 300, 76, '#2c2016', 3);
    glow(c, 300, 104, 96, '#ffd98a', 0.34);
    poly(c, [[258, 110], [342, 110], [320, 74], [280, 74]], '#3e6e5a');
    ell(c, 300, 112, 42, 9, '#ffe2a0');
    // armchair + cat (tail-stripe lie)
    softShadow(c, 150, 478, 96, 12);
    rr(c, 66, 356, 150, 108, 26, '#6e3a34'); rr(c, 82, 372, 118, 66, 20, '#7d453d');
    rr(c, 54, 408, 34, 62, 14, '#5f322c'); rr(c, 196, 408, 34, 62, 14, '#5f322c');
    ell(c, 140, 446, 52, 18, '#c98d4e'); circ(c, 104, 438, 17, '#d9a05e');
    poly(c, [[92, 428], [94, 414], [104, 426]], '#d9a05e');
    poly(c, [[108, 426], [116, 414], [118, 428]], '#d9a05e');
    line(c, 96, 440, 104, 440, '#5a3d24', 2.4); line(c, 110, 440, 118, 440, '#5a3d24', 2.4);
    c.beginPath(); c.arc(186, 442, 24, -0.6, 2.6); c.strokeStyle = '#c98d4e'; c.lineWidth = 11; c.lineCap = 'round'; c.stroke();
    const tailStripes = on('tail-stripes') ? 4 : 3;
    for (let i = 0; i < tailStripes; i++) {
      const a = 0.2 + i * 0.62;
      const x = 186 + Math.cos(a) * 24; const y = 442 + Math.sin(a) * 24;
      line(c, x - 4, y - 4, x + 4, y + 4, '#8a5f30', 4);
    }
    // reading table, open book (print-line lie), teacup (saucer-dot lie)
    rr(c, 258, 448, 220, 14, 5, '#5a4630'); line(c, 278, 462, 278, 500, '#463622', 8); line(c, 458, 462, 458, 500, '#463622', 8);
    poly(c, [[268, 448], [318, 436], [318, 402], [268, 414]], '#f3ecd8');
    poly(c, [[368, 448], [318, 436], [318, 402], [368, 414]], '#e9e2cf');
    line(c, 318, 402, 318, 436, '#c9bda0', 3);
    const printLines = on('page-lines') ? 4 : 5;
    for (let i = 0; i < printLines; i++) line(c, 278, 420 + i * 6, 308, 414 + i * 6, 'rgba(90,80,60,.75)', 2.2);
    for (let i = 0; i < 5; i++) line(c, 328, 414 + i * 6, 358, 420 + i * 6, 'rgba(90,80,60,.75)', 2.2);
    ell(c, 452, 452, 34, 9, '#e9e2cf');
    const dots = on('teacup-saucer') ? 5 : 6;
    for (let i = 0; i < dots; i++) {
      const a = (i / 6) * Math.PI * 2;
      circ(c, 452 + Math.cos(a) * 27, 452 + Math.sin(a) * 6.4, 2.4, '#7a3b34');
    }
    poly(c, [[432, 418], [472, 418], [466, 446], [438, 446]], '#e9e2cf');
    ell(c, 452, 418, 20, 5.5, '#6b4520');
    c.beginPath(); c.arc(476, 432, 10, -1.2, 1.2); c.strokeStyle = '#e9e2cf'; c.lineWidth = 5; c.stroke();
    c.save(); c.strokeStyle = 'rgba(250,244,230,.7)'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(446, 408); c.bezierCurveTo(438, 394, 454, 388, 448, 374); c.stroke();
    c.beginPath(); c.moveTo(458, 408); c.bezierCurveTo(452, 396, 466, 390, 460, 378); c.stroke();
    c.restore();
    // fireplace (log-count lie)
    rr(c, 500, 330, 96, 150, 6, '#5a4034');
    rr(c, 514, 356, 68, 96, 30, '#1c120a');
    glow(c, 548, 420, 70, '#ff9a4a', 0.4);
    const logs = on('fire-logs') ? 3 : 2;
    for (let i = 0; i < logs; i++) {
      c.save(); c.translate(548, 438 - i * 13); c.rotate((i - 1) * 0.24);
      rr(c, -30, -6, 60, 12, 6, '#6b4520'); circ(c, 30, 0, 6, '#c9a45c');
      c.restore();
    }
    for (let i = 0; i < 5; i++) {
      const x = 528 + i * 10;
      poly(c, [[x - 7, 436], [x, 398 - (i % 3) * 12], [x + 7, 436]], i % 2 ? '#f28a3e' : '#f6b84e');
    }
    rr(c, 492, 320, 112, 14, 4, '#6b4a2c');
    // floor + rug
    plankFloor(c, 480, 40, '#5a4030', '#38261a', 29);
    ell(c, 300, 498, 210, 18, '#6e3a34'); ell(c, 300, 498, 180, 13, '#7d453d');
    const rand = mulberry(43);
    for (let i = 0; i < 50; i++) circ(c, rand() * 600, rand() * 480, 1.2, 'rgba(255,233,189,.28)');
    grain(c, 113, 200, '#ffe9bd', 0.045);
    vignette(c, 0.22);
  },
};
