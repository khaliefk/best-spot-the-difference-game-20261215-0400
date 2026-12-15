// Scene 3: The Last Tram. Lies hide in a route digit, a timetable line, a
// reflection, suitcase stitching, pigeon feet, window lights and a scarf stripe.
import { circ, ell, glow, grain, line, poly, rr, rrStroke, softShadow, txt, vignette, vgrad, wallClock } from './paint-kit.js';
import { mulberry } from './rng.js';

export const tramstop = {
  id: 'tramstop',
  title: 'The Last Tram',
  sub: 'One more departure than the board admits.',
  diffs: [
    { id: 'route-digit', x: 118, y: 96, r: 30, label: 'the route board says 17, not 11' },
    { id: 'timetable-line', x: 470, y: 226, r: 30, label: 'an extra 23:47 slipped into the timetable' },
    { id: 'lamp-reflection', x: 300, y: 470, r: 30, label: 'the lamp reflection bends in the puddle' },
    { id: 'suitcase-stitch', x: 176, y: 418, r: 30, label: 'the suitcase strap lost its stitching' },
    { id: 'pigeon-feet', x: 524, y: 402, r: 28, label: 'the pigeon stands on one foot' },
    { id: 'window-light', x: 404, y: 84, r: 28, label: 'one upstairs window went dark' },
    { id: 'scarf-stripe', x: 318, y: 300, r: 28, label: 'her scarf has a fourth stripe' },
    { id: 'tram-window', x: 96, y: 300, r: 30, label: 'a passenger silhouette moved seats' },
    { id: 'cat-tail', x: 552, y: 330, r: 28, label: 'the cat tail curls the other way' },
  ],
  paint(c, on) {
    vgrad(c, 0, 0, 600, 520, [[0, '#1c2438'], [0.58, '#2c3850'], [1, '#1a1c26']]);
    const rand = mulberry(71);
    for (let i = 0; i < 110; i++) circ(c, rand() * 600, rand() * 210, 0.8 + rand() * 1.2, 'rgba(235,240,255,.75)');
    circ(c, 540, 52, 24, '#e9e4cf'); circ(c, 530, 46, 21, '#1c2438');
    // rooftops and windows (one-light lie)
    poly(c, [[0, 210], [0, 120], [70, 92], [150, 120], [150, 210]], '#232c42');
    poly(c, [[330, 210], [330, 108], [420, 76], [510, 108], [510, 210]], '#20293e');
    poly(c, [[510, 210], [510, 132], [600, 108], [600, 210]], '#252f47');
    for (let r = 0; r < 3; r++) for (let col = 0; col < 4; col++) {
      const x = 352 + col * 40; const y = 118 + r * 34;
      const dark = on('window-light') && r === 0 && col === 1;
      const lit = (r * 4 + col) % 3 !== 2 && !dark;
      rr(c, x, y, 22, 26, 2, lit ? '#f2c96e' : '#141a2a');
      line(c, x + 11, y, x + 11, y + 26, 'rgba(20,16,8,.5)', 2);
    }
    for (let i = 0; i < 8; i++) rr(c, 18 + (i % 4) * 34, 128 + Math.floor(i / 4) * 40, 20, 26, 2, i % 3 ? '#e8bd66' : '#141a2a');
    // tram arriving left (passenger-seat lie)
    rr(c, -16, 232, 238, 138, 20, '#7a3b34'); rr(c, -16, 232, 238, 34, 16, '#8c463c');
    rr(c, -16, 330, 238, 16, 4, '#e8dcc2');
    for (let i = 0; i < 4; i++) {
      const x = 6 + i * 54;
      rr(c, x, 276, 44, 48, 6, '#f6d98c');
      const seated = on('tram-window') ? i === 2 : i === 1;
      if (seated) { circ(c, x + 22, 302, 10, '#4a3428'); ell(c, x + 22, 326, 15, 10, '#4a3428'); }
      else if (i === 3) { circ(c, x + 22, 304, 9, '#5a4636'); }
    }
    glow(c, 214, 352, 56, '#ffd98a', 0.4); circ(c, 214, 352, 11, '#ffe9ae');
    circ(c, 52, 384, 17, '#14161e'); circ(c, 168, 384, 17, '#14161e');
    line(c, 60, 232, 110, 196, '#9aa4ac', 3); line(c, 110, 196, 160, 232, '#9aa4ac', 3);
    // route sign on a pole (digit lie)
    line(c, 118, 130, 118, 404, '#39424e', 7);
    rr(c, 74, 66, 88, 60, 9, '#e9e2cf'); rrStroke(c, 74, 66, 88, 60, 9, '#7a3b34', 4);
    txt(c, on('route-digit') ? '17' : '11', 118, 90, 34, '#7a3b34');
    txt(c, 'NIGHT', 118, 114, 12, '#4a4234');
    // shelter, bench, timetable (extra-line lie)
    rr(c, 392, 158, 196, 12, 5, '#39424e'); line(c, 404, 170, 404, 404, '#39424e', 7); line(c, 576, 170, 576, 404, '#39424e', 7);
    poly(c, [[404, 170], [576, 170], [576, 404], [404, 404]], 'rgba(170,200,230,.08)');
    rr(c, 424, 184, 92, 96, 5, '#e9e2cf');
    txt(c, 'TIMES', 470, 198, 13, '#4a4234');
    const times = on('timetable-line') ? ['22:10', '22:47', '23:10', '23:47'] : ['22:10', '22:47', '23:10'];
    times.forEach((t, i) => txt(c, t, 470, 218 + i * 16, 12.5, '#4a4234', 'center', 600, 'ui-monospace, monospace'));
    wallClock(c, 552, 216, 26, 5.9, 5.6, '#e9e2cf', '#39424e');
    rr(c, 404, 352, 172, 12, 4, '#6b4a2c'); rr(c, 404, 326, 172, 10, 4, '#6b4a2c');
    line(c, 416, 364, 416, 404, '#39424e', 6); line(c, 564, 364, 564, 404, '#39424e', 6);
    // waiting figure with scarf (stripe lie)
    softShadow(c, 318, 410, 44, 8);
    poly(c, [[292, 404], [300, 316], [336, 316], [346, 404]], '#3e5a6e');
    circ(c, 318, 288, 21, '#e0b48e');
    poly(c, [[296, 282], [318, 258], [342, 282], [336, 288], [302, 288]], '#7a3b34');
    const stripes = on('scarf-stripe') ? 4 : 3;
    for (let i = 0; i < stripes; i++) rr(c, 302, 304 + i * 11, 34, 6, 3, i % 2 ? '#e8dcc2' : '#b8433a');
    rr(c, 330, 336, 13, 44, 6, '#b8433a');
    // suitcase (stitching lie)
    softShadow(c, 176, 452, 58, 8);
    rr(c, 124, 392, 104, 58, 10, '#8a5f30'); rr(c, 124, 416, 104, 8, 3, '#6b4520');
    rr(c, 142, 392, 12, 58, 3, '#5a3d24'); rr(c, 198, 392, 12, 58, 3, '#5a3d24');
    if (!on('suitcase-stitch')) {
      c.save(); c.setLineDash([4, 4]); c.strokeStyle = '#e8dcc2'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(148, 396); c.lineTo(148, 446); c.stroke();
      c.beginPath(); c.moveTo(204, 396); c.lineTo(204, 446); c.stroke(); c.restore();
    }
    c.beginPath(); c.arc(176, 392, 18, Math.PI, 0); c.strokeStyle = '#5a3d24'; c.lineWidth = 6; c.stroke();
    rr(c, 164, 428, 24, 16, 2, '#e9e2cf'); txt(c, '7', 176, 437, 12, '#7a3b34');
    // pigeon (one-foot lie)
    ell(c, 524, 392, 24, 16, '#8a94a4', -0.2); circ(c, 544, 378, 10, '#5a7a86');
    poly(c, [[552, 378], [564, 381], [552, 385]], '#e8a83e');
    circ(c, 547, 376, 2.2, '#14161e');
    ell(c, 518, 390, 16, 9, '#6e7a8c', -0.35);
    line(c, 520, 406, 520, 418, '#c96a4a', 3);
    if (!on('pigeon-feet')) line(c, 532, 406, 532, 418, '#c96a4a', 3);
    line(c, 514, 418, 527, 418, '#c96a4a', 2.6);
    // cat on the shelter bench (tail-curl lie)
    ell(c, 552, 338, 26, 13, '#2c2c34'); circ(c, 530, 330, 12, '#2c2c34');
    poly(c, [[522, 322], [524, 310], [532, 320]], '#2c2c34');
    poly(c, [[534, 320], [540, 310], [542, 322]], '#2c2c34');
    circ(c, 527, 330, 2, '#f2c96e'); circ(c, 535, 330, 2, '#f2c96e');
    c.beginPath();
    if (on('cat-tail')) c.arc(580, 322, 14, 2.6, 5.4); else c.arc(580, 336, 14, -0.6, 2.2);
    c.strokeStyle = '#2c2c34'; c.lineWidth = 7; c.lineCap = 'round'; c.stroke();
    // platform, rails, puddle (reflection lie)
    vgrad(c, 0, 404, 600, 116, [[0, '#39424e'], [1, '#22262e']]);
    for (let x = 0; x < 600; x += 52) line(c, x, 404, x - 16, 520, 'rgba(0,0,0,.28)', 3);
    line(c, 0, 428, 600, 428, '#9aa4ac', 4); line(c, 0, 444, 600, 444, '#7a848e', 3);
    ell(c, 300, 474, 120, 22, 'rgba(120,160,210,.2)');
    const bend = on('lamp-reflection') ? 26 : 0;
    for (let i = 0; i < 5; i++) {
      const y = 460 + i * 7; const w = 30 - i * 4;
      line(c, 300 - w / 2 + bend * (i / 4), y, 300 + w / 2 + bend * (i / 4), y, 'rgba(255,217,138,.75)', 3.4);
    }
    // lamp post
    line(c, 300, 404, 300, 196, '#2c333e', 7);
    glow(c, 300, 182, 74, '#ffd98a', 0.42);
    circ(c, 300, 182, 15, '#ffe9ae'); poly(c, [[282, 172], [318, 172], [306, 156], [294, 156]], '#2c333e');
    grain(c, 83, 200, '#dfeaff', 0.04);
    vignette(c, 0.22);
  },
};
