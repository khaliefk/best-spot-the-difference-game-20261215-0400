// Scene 4: The Baker's Shelf at Dawn. Lies hide in scoring lines, egg and
// roll counts, a scale needle, jar labels, steam curls and a chalk digit.
import { circ, ell, glow, grain, jar, line, plankFloor, poly, rr, softShadow, txt, vignette, vgrad } from './paint-kit.js';
import { mulberry } from './rng.js';

function loaf(c, x, y, w, scores) {
  ell(c, x, y, w / 2, w * 0.3, '#c98d4e');
  ell(c, x, y - w * 0.07, w * 0.42, w * 0.22, '#dda55e');
  for (let i = 0; i < scores; i++) {
    const sx = x - w * 0.28 + i * (w * 0.56 / Math.max(1, scores - 1 || 1));
    line(c, sx - 7, y - w * 0.16, sx + 7, y - w * 0.26, '#f3ddae', 4);
  }
}
function steam(c, x, y, curls) {
  c.save(); c.strokeStyle = 'rgba(250,244,230,.75)'; c.lineWidth = 3.4; c.lineCap = 'round';
  for (let i = 0; i < curls; i++) {
    c.beginPath();
    c.moveTo(x + (i - (curls - 1) / 2) * 13, y);
    c.bezierCurveTo(x - 8 + i * 12, y - 16, x + 10 + i * 10, y - 26, x + (i - (curls - 1) / 2) * 13, y - 42);
    c.stroke();
  }
  c.restore();
}

export const bakery = {
  id: 'bakery',
  title: "The Baker's Shelf at Dawn",
  sub: 'Warm bread, cool lies.',
  diffs: [
    { id: 'loaf-scores', x: 150, y: 196, r: 32, label: 'the big loaf has four scores, not three' },
    { id: 'egg-count', x: 452, y: 430, r: 30, label: 'one egg is missing from the crate' },
    { id: 'scale-needle', x: 508, y: 268, r: 30, label: 'the scale needle rests one notch higher' },
    { id: 'jar-label', x: 92, y: 330, r: 28, label: 'the jam label reads FIG, not FIR' },
    { id: 'steam-curls', x: 300, y: 330, r: 30, label: 'the coffee sends up a third curl' },
    { id: 'chalk-digit', x: 492, y: 110, r: 30, label: 'rye costs 9 today, not 6' },
    { id: 'roll-count', x: 330, y: 200, r: 30, label: 'the basket holds seven rolls, not six' },
    { id: 'wheat-stalks', x: 540, y: 420, r: 28, label: 'a wheat stalk lost its top grain' },
    { id: 'cat-whiskers', x: 92, y: 452, r: 28, label: 'the cat has one whisker fewer' },
  ],
  paint(c, on) {
    vgrad(c, 0, 0, 600, 520, [[0, '#4a3428'], [0.6, '#5a4030'], [1, '#38261a']]);
    // dawn window
    rr(c, 36, 36, 150, 150, 8, '#f2b96e'); vgrad(c, 42, 42, 138, 138, [[0, '#f6cf8a'], [1, '#e88a5a']]);
    circ(c, 140, 140, 26, '#fff0c0');
    poly(c, [[42, 180], [90, 128], [130, 158], [180, 180]], '#8c5a44');
    line(c, 111, 36, 111, 186, '#4a3428', 7); line(c, 36, 111, 186, 111, '#4a3428', 7);
    rr(c, 30, 30, 162, 162, 9, 'rgba(0,0,0,0)');
    c.beginPath(); c.roundRect(30, 30, 162, 162, 9); c.strokeStyle = '#38261a'; c.lineWidth = 8; c.stroke();
    glow(c, 120, 120, 170, '#ffca7a', 0.18);
    // chalk menu (digit lie)
    rr(c, 420, 40, 144, 132, 6, '#2e3a34');
    c.beginPath(); c.roundRect(420, 40, 144, 132, 6); c.strokeStyle = '#6b4a2c'; c.lineWidth = 7; c.stroke();
    txt(c, 'TODAY', 492, 64, 17, '#f3ecd8');
    txt(c, `rye ...... ${on('chalk-digit') ? 9 : 6}`, 492, 94, 15, '#e9e2cf', 'center', 600, 'ui-monospace, monospace');
    txt(c, 'sourdough 8', 492, 118, 15, '#e9e2cf', 'center', 600, 'ui-monospace, monospace');
    txt(c, 'fig jam .. 5', 492, 142, 15, '#e9e2cf', 'center', 600, 'ui-monospace, monospace');
    // shelves
    for (const y of [238, 372]) { rr(c, 28, y, 544, 13, 4, '#6b4a2c'); line(c, 28, y + 13, 572, y + 13, 'rgba(0,0,0,.35)', 3); }
    // big loaf (score-count lie) + friends
    softShadow(c, 150, 238, 78, 9);
    loaf(c, 150, 204, 150, on('loaf-scores') ? 4 : 3);
    loaf(c, 252, 218, 84, 3);
    // roll basket (count lie)
    softShadow(c, 356, 240, 70, 8);
    poly(c, [[296, 196], [416, 196], [402, 240], [310, 240]], '#a8763e');
    for (let i = 0; i < 6; i++) line(c, 300 + i * 20, 198, 308 + i * 18, 238, 'rgba(90,60,30,.55)', 3);
    const rolls = on('roll-count') ? 7 : 6;
    const spots = [[322, 192], [352, 186], [382, 192], [337, 204], [367, 204], [397, 204], [352, 176]];
    for (let i = 0; i < rolls; i++) { circ(c, spots[i][0], spots[i][1], 17, '#dda55e'); line(c, spots[i][0] - 7, spots[i][1] - 4, spots[i][0] + 7, spots[i][1] - 8, '#f3ddae', 3.4); }
    // scale (needle lie)
    rr(c, 478, 322, 60, 14, 4, '#39424e'); line(c, 508, 322, 508, 262, '#39424e', 7);
    circ(c, 508, 268, 34, '#e9e2cf'); circ(c, 508, 268, 34, 'rgba(0,0,0,0)');
    c.beginPath(); c.arc(508, 268, 34, 0, 7); c.strokeStyle = '#39424e'; c.lineWidth = 5; c.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + i * (Math.PI * 1.5 / 8);
      line(c, 508 + Math.cos(a) * 25, 268 + Math.sin(a) * 25, 508 + Math.cos(a) * 30, 268 + Math.sin(a) * 30, '#5a4a34', 2);
    }
    const na = Math.PI * 0.75 + (on('scale-needle') ? 5 : 4) * (Math.PI * 1.5 / 8);
    line(c, 508, 268, 508 + Math.cos(na) * 26, 268 + Math.sin(na) * 26, '#b8433a', 3.4);
    circ(c, 508, 268, 4, '#39424e');
    ell(c, 508, 228, 40, 10, '#9aa4ac'); loaf(c, 508, 216, 64, 2);
    // jars row (label lie)
    jar(c, 62, 300, 58, 70, 'rgba(200,120,110,.85)', '#7a3b34', '#a83a44');
    rr(c, 70, 320, 42, 22, 3, '#f3ecd8');
    txt(c, on('jar-label') ? 'FIG' : 'FIR', 91, 331, 14, '#6b3a2a');
    jar(c, 136, 306, 50, 64, 'rgba(230,180,90,.9)', '#8a5f30', '#e8a83e');
    rr(c, 143, 324, 36, 20, 3, '#f3ecd8'); txt(c, 'HON', 161, 334, 12, '#6b3a2a');
    jar(c, 200, 300, 54, 70, 'rgba(220,220,200,.8)', '#5a6e5a', '#e9e2cf');
    rr(c, 208, 322, 38, 20, 3, '#f3ecd8'); txt(c, 'OAT', 227, 332, 12, '#4a5a3a');
    // coffee cup (steam lie)
    softShadow(c, 300, 374, 46, 7);
    steam(c, 300, 322, on('steam-curls') ? 3 : 2);
    poly(c, [[272, 322], [328, 322], [320, 362], [280, 362]], '#e9e2cf');
    ell(c, 300, 322, 28, 7, '#5a3a24');
    c.beginPath(); c.arc(334, 340, 13, -1.2, 1.2); c.strokeStyle = '#e9e2cf'; c.lineWidth = 6; c.stroke();
    ell(c, 300, 368, 42, 7, '#d9cbae');
    // croissants + pretzel
    for (const [x, y] of [[384, 352], [428, 356]]) {
      ell(c, x, y, 30, 15, '#dda55e', -0.2);
      for (let i = -2; i <= 2; i++) line(c, x + i * 11, y - 12, x + i * 11 + 4, y + 10, 'rgba(150,100,50,.6)', 3);
    }
    // floor + egg crate (count lie)
    plankFloor(c, 472, 48, '#6b4a2c', '#3d2817', 11);
    rr(c, 392, 424, 122, 48, 6, '#a8763e');
    for (let i = 0; i < 4; i++) line(c, 392, 436 + i * 11, 514, 436 + i * 11, 'rgba(90,60,30,.5)', 3);
    const eggs = on('egg-count') ? 7 : 8;
    for (let i = 0; i < eggs; i++) {
      const x = 412 + (i % 4) * 28; const y = 422 - Math.floor(i / 4) * 20;
      ell(c, x, y, 11, 14, i % 2 ? '#f3e9d2' : '#e8d3ae');
    }
    // wheat sheaf (grain lie)
    softShadow(c, 548, 476, 34, 7);
    for (let s = -2; s <= 2; s++) {
      const topX = 548 + s * 13; const topY = 392 + Math.abs(s) * 9;
      line(c, 548, 472, topX, topY, '#c9a45c', 3);
      const grains = (on('wheat-stalks') && s === 0) ? 4 : 5;
      for (let gI = 0; gI < grains; gI++) {
        ell(c, topX - 5, topY + gI * 11, 5, 9, '#e0bc72', -0.5);
        ell(c, topX + 5, topY + gI * 11, 5, 9, '#d9b264', 0.5);
      }
    }
    rr(c, 534, 452, 28, 10, 4, '#8c3b2e');
    // cat under the shelf (whisker lie)
    ell(c, 92, 456, 40, 17, '#8a7350'); circ(c, 58, 446, 17, '#9a8260');
    poly(c, [[46, 436], [48, 422], [58, 434]], '#9a8260');
    poly(c, [[62, 434], [70, 422], [72, 436]], '#9a8260');
    circ(c, 53, 446, 2.2, '#2c2016'); circ(c, 64, 446, 2.2, '#2c2016');
    const whiskers = on('cat-whiskers') ? 2 : 3;
    for (let i = 0; i < whiskers; i++) line(c, 44, 450 + i * 4, 26, 446 + i * 6, 'rgba(250,244,230,.85)', 1.8);
    for (let i = 0; i < 3; i++) line(c, 74, 450 + i * 4, 92, 446 + i * 6, 'rgba(250,244,230,.85)', 1.8);
    c.beginPath(); c.arc(134, 448, 16, -0.4, 2.4); c.strokeStyle = '#8a7350'; c.lineWidth = 8; c.lineCap = 'round'; c.stroke();
    // flour sacks + scoop
    rr(c, 196, 418, 74, 54, 14, '#e9e2cf'); txt(c, 'FLOUR', 233, 448, 14, '#8a7350');
    rr(c, 282, 430, 62, 42, 12, '#ddd2b8'); txt(c, 'RYE', 313, 452, 13, '#8a7350');
    const rand = mulberry(31);
    for (let i = 0; i < 40; i++) circ(c, 180 + rand() * 200, 400 + rand() * 70, 1.4, 'rgba(250,244,230,.5)');
    grain(c, 67, 200, '#ffe9bd', 0.05);
    vignette(c, 0.2);
  },
};
