// Scene 1: The Clockmaker's Window. Lies hide in minutes, teeth, numerals,
// key counts, tag digits, pendulum shadow, bell count and awning stripes.
import { circ, ell, gear, glow, grain, line, plankFloor, poly, rr, rrStroke, softShadow, txt, vignette, vgrad, wallClock } from './paint-kit.js';
import { mulberry } from './rng.js';

export const clockshop = {
  id: 'clockshop',
  title: "The Clockmaker's Window",
  sub: 'Every clock agrees. Almost.',
  diffs: [
    { id: 'minute-hand', x: 300, y: 150, r: 34, label: 'the big clock runs seven minutes fast' },
    { id: 'gear-teeth', x: 104, y: 300, r: 32, label: 'the brass gear lost a tooth' },
    { id: 'numeral', x: 492, y: 128, r: 30, label: 'VII became VIII on the tower clock' },
    { id: 'key-count', x: 168, y: 428, r: 32, label: 'one winding key is missing from the ring' },
    { id: 'price-tag', x: 402, y: 392, r: 30, label: 'the price tag reads 38, not 36' },
    { id: 'pendulum-shadow', x: 300, y: 330, r: 32, label: 'the pendulum shadow leans the other way' },
    { id: 'bell-count', x: 520, y: 268, r: 30, label: 'the alarm clock grew a third bell' },
    { id: 'awning-stripe', x: 92, y: 62, r: 32, label: 'an awning stripe runs the wrong way' },
    { id: 'moth', x: 452, y: 452, r: 28, label: 'the moth has one spot fewer' },
  ],
  paint(c, on) {
    vgrad(c, 0, 0, 600, 520, [[0, '#2e3a4a'], [0.62, '#3d4a58'], [1, '#2a2118']]);
    // shopfront frame and awning
    rr(c, 18, 84, 564, 352, 10, '#4a3421'); rr(c, 30, 96, 540, 328, 8, '#24313f');
    const rand = mulberry(41);
    for (let i = 0; i < 90; i++) circ(c, 40 + rand() * 520, 104 + rand() * 300, 1 + rand() * 1.4, 'rgba(255,240,200,.5)');
    for (let i = 0; i < 12; i++) {
      const x = 6 + i * 50;
      const flipped = on('awning-stripe') && i === 1;
      poly(c, [[x, 26], [x + 50, 26], [x + 42, 84], [x + 8, 84]], (i % 2 === 0) !== flipped ? '#8c3b2e' : '#e8dcc2');
      ell(c, x + 25, 84, 21, 9, (i % 2 === 0) !== flipped ? '#7c3327' : '#d9cbae');
    }
    line(c, 0, 26, 600, 26, '#241a10', 5);
    txt(c, 'H. VANE · CLOCKS · EST. 1911', 300, 14, 15, '#e8d9ae', 'center', 700);
    // hanging sign clock (numeral lie)
    line(c, 492, 96, 492, 104, '#191008', 4);
    circ(c, 492, 128, 34, '#5a3d24'); circ(c, 492, 128, 28, '#f3e9d2');
    txt(c, 'XII', 492, 108, 11, '#4a3826'); txt(c, 'III', 514, 129, 11, '#4a3826');
    txt(c, on('numeral') ? 'VIII' : 'VII', 476, 146, 10, '#4a3826');
    txt(c, 'VI', 492, 150, 11, '#4a3826');
    line(c, 492, 128, 503, 116, '#33241a', 3); line(c, 492, 128, 486, 112, '#33241a', 2.4);
    // grand wall clock (minute-hand lie: +7 minutes)
    glow(c, 300, 150, 130, '#ffca7a', 0.16);
    wallClock(c, 300, 150, 76, 5.55, on('minute-hand') ? 1.32 : 0.59);
    txt(c, 'VANE', 300, 118, 13, '#7a5c34');
    // pendulum case below it (shadow lie)
    rr(c, 262, 232, 76, 150, 8, '#4a3421'); rr(c, 270, 240, 60, 134, 6, '#1d2833');
    const lean = on('pendulum-shadow') ? 16 : -16;
    line(c, 300 + lean * 0.4, 246, 300 + lean, 338, 'rgba(0,0,0,.55)', 7);
    line(c, 300, 246, 300, 336, '#c9a45c', 3.4);
    circ(c, 300, 346, 17, '#d9b264'); circ(c, 300, 346, 11, '#b98f42');
    // crowded middle shelves: mini clocks, hanging watches, tool jars
    rr(c, 44, 240, 176, 9, 3, '#5a3d24');
    wallClock(c, 76, 212, 24, 1.1, 3.8, '#e9e2cf', '#7a3b34');
    wallClock(c, 132, 208, 27, 4.2, 0.7, '#f3e9d2', '#3e5a50');
    wallClock(c, 188, 214, 22, 2.6, 5.1, '#e9e2cf', '#5a4630');
    rr(c, 392, 222, 168, 9, 3, '#5a3d24');
    for (const [hx, hr] of [[420, 20], [468, 16], [516, 22]]) {
      line(c, hx, 150, hx, 196 - hr, 'rgba(201,164,92,.8)', 2.4);
      circ(c, hx, 202 - hr + 14, hr, '#c9a45c'); circ(c, hx, 216 - hr, hr - 5, '#f6efdb');
      line(c, hx, 216 - hr, hx + hr * 0.4, 216 - hr - hr * 0.4, '#33241a', 2.2);
      line(c, hx, 216 - hr, hx - hr * 0.3, 216 - hr - hr * 0.55, '#33241a', 1.8);
    }
    rr(c, 52, 128, 86, 64, 5, '#31404f');
    c.beginPath(); c.roundRect(52, 128, 86, 64, 5); c.strokeStyle = '#5a4630'; c.lineWidth = 5; c.stroke();
    gear(c, 82, 160, 17, 9, 'rgba(201,164,92,.85)', '#31404f', 0.4);
    gear(c, 112, 150, 11, 8, 'rgba(154,164,172,.85)', '#31404f', 0.9);
    txt(c, 'No. 4', 95, 184, 11, '#c9d4ea');
    // gear cluster left (tooth-count lie)
    gear(c, 104, 300, 44, on('gear-teeth') ? 11 : 12, '#b98f42', '#24313f', 0.3);
    gear(c, 168, 252, 27, 10, '#8f9aa4', '#24313f', 0.9);
    gear(c, 66, 372, 24, 9, '#7a5c34', '#24313f', 0.5);
    circ(c, 104, 300, 6, '#e8d9ae'); circ(c, 168, 252, 4, '#e8d9ae');
    // shelf of small clocks right
    rr(c, 428, 316, 146, 10, 3, '#5a3d24');
    wallClock(c, 458, 282, 30, 2.2, 4.4, '#e9e2cf', '#3e5a50');
    // alarm clock (bell-count lie)
    circ(c, 520, 282, 30, '#8c3b2e'); circ(c, 520, 282, 24, '#f3e9d2');
    const bells = on('bell-count') ? [-24, 0, 24] : [-22, 22];
    for (const dx of bells) { ell(c, 520 + dx, 252 - Math.abs(dx) * 0.12, 12, 8, '#d9b264', dx * 0.012); }
    line(c, 520, 282, 531, 270, '#33241a', 3); line(c, 520, 282, 514, 264, '#33241a', 2.4);
    line(c, 502, 308, 494, 320, '#5a3d24', 4); line(c, 538, 308, 546, 320, '#5a3d24', 4);
    // counter with price-tagged pocket watch (digit lie)
    plankFloor(c, 436, 84, '#6b4a2c', '#3d2817', 7);
    rr(c, 330, 404, 210, 16, 4, '#5a3d24'); rr(c, 342, 420, 14, 40, 3, '#4a3421'); rr(c, 514, 420, 14, 40, 3, '#4a3421');
    circ(c, 402, 384, 26, '#c9a45c'); circ(c, 402, 384, 20, '#f6efdb');
    circ(c, 402, 352, 7, 'rgba(0,0,0,0)'); c.beginPath(); c.arc(402, 352, 7, 0, 7); c.strokeStyle = '#c9a45c'; c.lineWidth = 3; c.stroke();
    line(c, 402, 384, 412, 374, '#33241a', 2.6); line(c, 402, 384, 396, 370, '#33241a', 2);
    poly(c, [[424, 392], [456, 384], [460, 404], [428, 412]], '#f3e9d2');
    txt(c, on('price-tag') ? '38' : '36', 442, 398, 15, '#6b3a2a');
    // ring of winding keys (count lie)
    softShadow(c, 168, 452, 62, 10);
    c.beginPath(); c.arc(168, 424, 30, 0, 7); c.strokeStyle = '#9aa4ac'; c.lineWidth = 4; c.stroke();
    const keys = on('key-count') ? 4 : 5;
    for (let i = 0; i < keys; i++) {
      const a = 0.5 + i * 1.12;
      const kx = 168 + Math.cos(a) * 34; const ky = 424 + Math.sin(a) * 30;
      line(c, kx, ky, kx + Math.cos(a) * 20, ky + Math.sin(a) * 20 + 8, '#c9a45c', 4);
      ell(c, kx + Math.cos(a) * 26, ky + Math.sin(a) * 26 + 10, 8, 6, '#d9b264', a);
    }
    // moth on the counter edge (spot lie)
    ell(c, 444, 452, 13, 7, '#cbb894', -0.5);
    ell(c, 460, 452, 13, 7, '#bfa87e', 0.5);
    ell(c, 452, 454, 4, 9, '#8a7350');
    circ(c, 442, 449, 2.4, '#6b5636'); circ(c, 462, 449, 2.4, '#6b5636');
    if (!on('moth')) circ(c, 438, 456, 2, '#6b5636');
    // window glare + sill plant
    poly(c, [[60, 96], [190, 96], [110, 424], [40, 424]], 'rgba(200,225,255,.07)');
    rr(c, 52, 404, 44, 34, 4, '#8c3b2e');
    for (let i = 0; i < 7; i++) line(c, 74, 406, 52 + i * 8, 372 - (i % 3) * 9, '#4a7a4e', 3.4);
    grain(c, 99, 260, '#ffe9bd', 0.05);
    vignette(c, 0.2);
  },
};
