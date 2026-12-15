// Scene 5: The Observatory Desk. Lies hide in a constellation star, a
// telescope tilt, a mug stripe, a spine letter, moon phase and orbit rings.
import { bookSpines, circ, ell, glow, grain, line, poly, rr, softShadow, txt, vignette, vgrad } from './paint-kit.js';
import { mulberry } from './rng.js';

export const observatory = {
  id: 'observatory',
  title: 'The Observatory Desk',
  sub: 'The chart is wrong in nine small places.',
  diffs: [
    { id: 'constellation-star', x: 178, y: 128, r: 30, label: 'a star joined the constellation' },
    { id: 'telescope-tilt', x: 452, y: 240, r: 32, label: 'the telescope aims a degree higher' },
    { id: 'mug-stripe', x: 120, y: 420, r: 28, label: 'the mug gained a stripe' },
    { id: 'spine-letter', x: 522, y: 402, r: 28, label: 'ATLAS became ATIAS on the spine' },
    { id: 'moon-phase', x: 508, y: 92, r: 30, label: 'the moon is one night older' },
    { id: 'orbit-rings', x: 300, y: 150, r: 32, label: 'the orrery has a fourth orbit ring' },
    { id: 'pencil-count', x: 238, y: 448, r: 28, label: 'one pencil left the cup' },
    { id: 'comet-tail', x: 92, y: 238, r: 28, label: 'the comet tail lost a streamer' },
    { id: 'globe-meridian', x: 372, y: 418, r: 30, label: 'the globe meridian shifted east' },
  ],
  paint(c, on) {
    vgrad(c, 0, 0, 600, 520, [[0, '#141c30'], [0.6, '#1e2a44'], [1, '#141824']]);
    const rand = mulberry(97);
    for (let i = 0; i < 150; i++) circ(c, rand() * 600, rand() * 330, 0.7 + rand() * 1.3, 'rgba(235,240,255,.8)');
    // dome slit and moon (phase lie)
    poly(c, [[430, 0], [600, 0], [600, 210], [520, 150], [462, 60]], 'rgba(90,120,180,.16)');
    line(c, 430, 0, 520, 150, '#0e1422', 8); line(c, 520, 150, 600, 210, '#0e1422', 8);
    glow(c, 508, 92, 80, '#dfe8ff', 0.3);
    circ(c, 508, 92, 34, '#e9e4cf');
    circ(c, 496, 82, 6, '#d5cdb2'); circ(c, 518, 104, 5, '#d5cdb2'); circ(c, 506, 112, 3.6, '#d5cdb2');
    ell(c, on('moon-phase') ? 486 : 478, 92, 26, 34, '#1a2438');
    // star chart board (constellation lie)
    rr(c, 44, 52, 270, 196, 8, '#101828');
    c.beginPath(); c.roundRect(44, 52, 270, 196, 8); c.strokeStyle = '#5a4630'; c.lineWidth = 7; c.stroke();
    txt(c, 'NORTHERN SKY', 179, 74, 15, '#c9d4ea');
    const stars = [[84, 196], [118, 158], [152, 172], [178, 128], [214, 142], [246, 104], [282, 122]];
    const shown = on('constellation-star') ? stars : stars.filter((_, i) => i !== 3);
    c.beginPath(); shown.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.strokeStyle = 'rgba(170,195,240,.65)'; c.lineWidth = 2; c.stroke();
    for (const [x, y] of shown) { circ(c, x, y, 4.4, '#ffe9ae'); glow(c, x, y, 16, '#ffe9ae', 0.35); }
    const chartRand = mulberry(13);
    for (let i = 0; i < 46; i++) circ(c, 56 + chartRand() * 246, 88 + chartRand() * 148, 1.2, 'rgba(220,232,255,.7)');
    // comet poster (streamer lie)
    rr(c, 44, 272, 120, 92, 6, '#182238');
    c.beginPath(); c.roundRect(44, 272, 120, 92, 6); c.strokeStyle = '#5a4630'; c.lineWidth = 5; c.stroke();
    circ(c, 128, 302, 11, '#ffe9ae'); glow(c, 128, 302, 30, '#ffe9ae', 0.4);
    const streamers = on('comet-tail') ? 2 : 3;
    for (let i = 0; i < streamers; i++) {
      line(c, 120, 306 + i * 4, 62, 338 + i * 9, `rgba(170,210,250,${0.75 - i * 0.18})`, 4 - i * 0.8);
    }
    txt(c, 'COMET ILO', 104, 352, 11, '#c9d4ea');
    // orrery (orbit-ring lie)
    softShadow(c, 300, 262, 86, 10);
    line(c, 300, 262, 300, 196, '#8a7350', 6);
    circ(c, 300, 150, 17, '#f2c96e'); glow(c, 300, 150, 54, '#f2c96e', 0.4);
    const rings = on('orbit-rings') ? [34, 52, 70, 88] : [38, 60, 84];
    rings.forEach((r, i) => {
      ell(c, 300, 150, r, r * 0.36, 'rgba(0,0,0,0)');
      c.beginPath(); c.ellipse(300, 150, r, r * 0.36, 0, 0, 7);
      c.strokeStyle = 'rgba(201,164,92,.75)'; c.lineWidth = 2.2; c.stroke();
      const a = 0.7 + i * 1.7;
      circ(c, 300 + Math.cos(a) * r, 150 + Math.sin(a) * r * 0.36, 6.5 - i * 0.7, ['#b8433a', '#5a8ab0', '#7ab08a', '#c9a45c'][i]);
    });
    poly(c, [[262, 272], [338, 272], [322, 248], [278, 248]], '#5a4630');
    // telescope (tilt lie)
    softShadow(c, 462, 372, 74, 10);
    const tilt = on('telescope-tilt') ? -0.72 : -0.58;
    c.save(); c.translate(452, 262); c.rotate(tilt);
    rr(c, -96, -17, 192, 34, 15, '#8a5f30'); rr(c, 52, -20, 48, 40, 12, '#a8763e');
    rr(c, -96, -17, 26, 34, 10, '#5a4630');
    ell(c, 100, 0, 7, 17, '#bfe0f2');
    line(c, -60, -17, -60, 17, '#e8dcc2', 4); line(c, 10, -17, 10, 17, '#e8dcc2', 4);
    c.restore();
    line(c, 452, 286, 408, 376, '#5a4630', 8); line(c, 452, 286, 496, 376, '#5a4630', 8); line(c, 452, 286, 452, 376, '#6b5636', 7);
    circ(c, 452, 286, 11, '#39424e');
    // desk
    rr(c, 24, 378, 552, 16, 5, '#5a4630'); rr(c, 40, 394, 18, 88, 4, '#463622'); rr(c, 542, 394, 18, 88, 4, '#463622');
    vgrad(c, 0, 482, 600, 38, [[0, '#232c42'], [1, '#161c2c']]);
    // mug (stripe lie) on a chart sheet
    poly(c, [[52, 452], [206, 442], [216, 476], [60, 484]], '#e9e2cf');
    for (let i = 0; i < 4; i++) line(c, 70, 456 + i * 7, 190, 450 + i * 7, 'rgba(90,100,130,.5)', 1.8);
    softShadow(c, 120, 452, 36, 6);
    poly(c, [[96, 402], [144, 402], [138, 446], [102, 446]], '#3e5a7a');
    ell(c, 120, 402, 24, 6, '#2c2016');
    const mugStripes = on('mug-stripe') ? [416, 428, 440] : [418, 434];
    for (const y of mugStripes) rr(c, 99, y, 42, 5, 2.5, '#e8dcc2');
    c.beginPath(); c.arc(150, 424, 12, -1.2, 1.2); c.strokeStyle = '#3e5a7a'; c.lineWidth = 6; c.stroke();
    circ(c, 120, 424, 4, '#ffe9ae');
    // pencil cup (count lie)
    poly(c, [[216, 428], [262, 428], [256, 470], [222, 470]], '#7a3b34');
    const pencils = on('pencil-count') ? 3 : 4;
    const pCols = ['#e8a83e', '#b8433a', '#5a8ab0', '#7ab08a'];
    for (let i = 0; i < pencils; i++) {
      const x = 226 + i * 10; const lean = (i - 1.5) * 5;
      line(c, x, 430, x + lean, 392, pCols[i], 5);
      poly(c, [[x + lean - 3, 392], [x + lean + 3, 392], [x + lean, 382]], '#e9d8ae');
    }
    // globe (meridian lie)
    softShadow(c, 372, 476, 52, 8);
    circ(c, 372, 418, 46, '#3e6e8e');
    ell(c, 352, 400, 20, 13, '#7ab08a', -0.4); ell(c, 394, 434, 17, 11, '#7ab08a', 0.5); ell(c, 366, 446, 13, 8, '#6a9a76');
    c.save(); c.beginPath(); c.arc(372, 418, 46, 0, 7); c.clip();
    const mx = on('globe-meridian') ? 388 : 372;
    c.beginPath(); c.ellipse(mx, 418, 20, 46, 0, 0, 7);
    c.strokeStyle = 'rgba(233,226,207,.8)'; c.lineWidth = 2.6; c.stroke();
    c.beginPath(); c.ellipse(372, 418, 46, 15, 0, 0, 7);
    c.strokeStyle = 'rgba(233,226,207,.45)'; c.lineWidth = 2; c.stroke();
    c.restore();
    c.beginPath(); c.arc(372, 418, 52, -2.4, 0.9); c.strokeStyle = '#c9a45c'; c.lineWidth = 4; c.stroke();
    line(c, 372, 470, 372, 482, '#5a4630', 7); ell(c, 372, 484, 30, 6, '#5a4630');
    // books with the atlas (spine-letter lie)
    bookSpines(c, 438, 300, 52, 78, 19, ['#7a3b34', '#3e5a7a', '#5a6e4a', '#8a5f30']);
    rr(c, 500, 296, 44, 82, 4, '#4a3a6e');
    line(c, 506, 310, 538, 310, '#e8dcc2', 2.4); line(c, 506, 362, 538, 362, '#e8dcc2', 2.4);
    c.save(); c.translate(522, 336); c.rotate(Math.PI / 2);
    txt(c, on('spine-letter') ? 'ATIAS' : 'ATLAS', 0, 0, 16, '#e8dcc2');
    c.restore();
    rr(c, 492, 378, 66, 14, 3, '#7a3b34'); rr(c, 498, 364, 54, 14, 3, '#3e5a7a');
    // lamp
    line(c, 560, 378, 560, 300, '#39424e', 6);
    glow(c, 560, 288, 62, '#ffd98a', 0.35);
    poly(c, [[536, 296], [584, 296], [572, 268], [548, 268]], '#b8433a');
    circ(c, 560, 298, 8, '#ffe9ae');
    grain(c, 101, 200, '#dfeaff', 0.04);
    vignette(c, 0.24);
  },
};
