// Shared drawing tools for every scene painter: shapes, gradients and the
// little props (lanterns, boats, clouds, crates, birds) that recur across
// the six places in Twin Harbors. Scene files compose these; they never
// reach for raw canvas calls when a named helper says it clearer.

import { seededRandom } from './rng.js';

export const PANEL = 600; // every scene is painted into a 600x600 panel

export function roundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function fillRounded(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  roundedRect(ctx, x, y, w, h, r);
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function polygon(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function strokeLine(ctx, x1, y1, x2, y2, width, color, cap = 'round') {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function verticalGradient(ctx, y0, y1, stops) {
  const gradient = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) gradient.addColorStop(at, color);
  return gradient;
}

export function paintSky(ctx, stops, height = PANEL) {
  ctx.fillStyle = verticalGradient(ctx, 0, height, stops);
  ctx.fillRect(0, 0, PANEL, height);
}

export function glowDisc(ctx, x, y, r, color, alpha = 0.35) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Scattered stars with a few brighter cross sparkles. `extra` adds one
// deliberate bright star, used as a findable difference in night scenes.
export function starField(ctx, seed, count, yMax, color = '#ffffff') {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rand.range(6, PANEL - 6);
    const y = rand.range(6, yMax);
    const r = rand.range(0.8, 2.1);
    ctx.save();
    ctx.globalAlpha = rand.range(0.35, 0.95);
    circle(ctx, x, y, r, color);
    ctx.restore();
  }
}

export function sparkleStar(ctx, x, y, size, color = '#fff6c9') {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.quadraticCurveTo(x, y, x + size, y);
  ctx.quadraticCurveTo(x, y, x, y + size);
  ctx.quadraticCurveTo(x, y, x - size, y);
  ctx.quadraticCurveTo(x, y, x, y - size);
  ctx.fill();
  circle(ctx, x, y, size * 0.22, '#ffffff');
  ctx.restore();
}

export function crescentMoon(ctx, x, y, r, color = '#ffeeb8', biteColor = null) {
  glowDisc(ctx, x, y, r * 2.6, '#ffedb0', 0.3);
  circle(ctx, x, y, r, color);
  if (biteColor) circle(ctx, x + r * 0.45, y - r * 0.28, r * 0.82, biteColor);
  circle(ctx, x - r * 0.35, y + r * 0.3, r * 0.13, 'rgba(214,178,92,0.55)');
  circle(ctx, x - r * 0.1, y - r * 0.45, r * 0.09, 'rgba(214,178,92,0.5)');
}

export function cloud(ctx, x, y, scale, color) {
  ctx.fillStyle = color;
  const blobs = [
    [0, 0, 34], [-30, 6, 24], [30, 7, 26], [-12, -12, 24], [16, -10, 22],
  ];
  ctx.beginPath();
  for (const [dx, dy, r] of blobs) {
    ctx.moveTo(x + (dx + r) * scale, y + dy * scale);
    ctx.arc(x + dx * scale, y + dy * scale, r * scale, 0, Math.PI * 2);
  }
  ctx.fill();
  fillRounded(ctx, x - 52 * scale, y - 2 * scale, 104 * scale, 20 * scale, 10 * scale, color);
}

export function bird(ctx, x, y, size, color, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.16);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-size, 0);
  ctx.quadraticCurveTo(-size * 0.45, -size * 0.75, 0, 0);
  ctx.quadraticCurveTo(size * 0.45, -size * 0.75, size, 0);
  ctx.stroke();
  ctx.restore();
}

// A sagging string of round bulbs between two anchor points. `darkIndex`
// leaves one bulb unlit, `bulbColors` cycles the palette.
export function stringLights(ctx, x1, y1, x2, y2, sag, count, bulbColors, options = {}) {
  const { darkIndex = -1, bulbRadius = 6, wireColor = 'rgba(20,16,32,0.75)' } = options;
  const midX = (x1 + x2) / 2;
  const midY = Math.max(y1, y2) + sag;
  ctx.strokeStyle = wireColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(midX, midY, x2, y2);
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * midY + t * t * y2;
    const color = bulbColors[i % bulbColors.length];
    strokeLine(ctx, x, y, x, y + 7, 2, wireColor);
    if (i === darkIndex) {
      circle(ctx, x, y + 7 + bulbRadius, bulbRadius, '#3c3a4a');
      ring(ctx, x, y + 7 + bulbRadius, bulbRadius, 1.5, 'rgba(255,255,255,0.25)');
    } else {
      glowDisc(ctx, x, y + 7 + bulbRadius, bulbRadius * 3.1, color, 0.4);
      circle(ctx, x, y + 7 + bulbRadius, bulbRadius, color);
      circle(ctx, x - bulbRadius * 0.3, y + 5 + bulbRadius * 0.6, bulbRadius * 0.32, 'rgba(255,255,255,0.85)');
    }
  }
}

// A paper lantern: ribbed oval body, caps top and bottom, warm core.
export function paperLantern(ctx, x, y, w, h, color, ribColor) {
  glowDisc(ctx, x, y, w * 1.5, color, 0.32);
  ellipse(ctx, x, y, w / 2, h / 2, color);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, w / 2, h / 2, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = ribColor;
  ctx.lineWidth = 1.6;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(i) * (w / 7) + 2, h / 2, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ellipse(ctx, x, y, w * 0.2, h * 0.3, 'rgba(255,246,200,0.75)');
  ctx.restore();
  fillRounded(ctx, x - w * 0.18, y - h / 2 - 5, w * 0.36, 7, 3, '#5b3a24');
  fillRounded(ctx, x - w * 0.18, y + h / 2 - 2, w * 0.36, 7, 3, '#5b3a24');
  strokeLine(ctx, x, y + h / 2 + 5, x, y + h / 2 + 18, 2.5, '#c94f3d');
  circle(ctx, x, y + h / 2 + 21, 3.5, '#e8b64c');
}

// A grid of windows on a building face; `lit` decides per-window from a
// seeded pattern so both panels match. `forceDark` / `forceLit` hold
// "row,col" keys a scene uses to plant a difference.
export function windowGrid(ctx, x, y, cols, rows, cellW, cellH, seed, options = {}) {
  const {
    litColor = '#ffd977', darkColor = '#2b3350', frameColor = 'rgba(0,0,0,0.28)',
    litChance = 0.62, forceDark = new Set(), forceLit = new Set(), round = 3,
  } = options;
  const rand = seededRandom(seed);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const key = `${row},${col}`;
      let lit = rand.chance(litChance);
      if (forceDark.has(key)) lit = false;
      if (forceLit.has(key)) lit = true;
      const wx = x + col * cellW;
      const wy = y + row * cellH;
      const ww = cellW * 0.58;
      const wh = cellH * 0.62;
      fillRounded(ctx, wx - 2, wy - 2, ww + 4, wh + 4, round + 1, frameColor);
      fillRounded(ctx, wx, wy, ww, wh, round, lit ? litColor : darkColor);
      if (lit) {
        ctx.save();
        ctx.globalAlpha = 0.5;
        fillRounded(ctx, wx, wy, ww, wh * 0.42, round, '#fff3c4');
        ctx.restore();
      }
      strokeLine(ctx, wx + ww / 2, wy, wx + ww / 2, wy + wh, 1.4, frameColor);
    }
  }
}

export function brickWall(ctx, x, y, w, h, seed, base, mortar) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  const rand = seededRandom(seed);
  const bh = 16;
  const bw = 46;
  ctx.strokeStyle = mortar;
  ctx.lineWidth = 2;
  for (let row = 0, yy = y; yy < y + h; row++, yy += bh) {
    strokeLine(ctx, x, yy, x + w, yy, 2, mortar);
    const offset = row % 2 ? bw / 2 : 0;
    for (let xx = x + offset; xx < x + w; xx += bw) {
      strokeLine(ctx, xx, yy, xx, Math.min(yy + bh, y + h), 2, mortar);
    }
  }
  for (let i = 0; i < w * h / 9000; i++) {
    ctx.save();
    ctx.globalAlpha = rand.range(0.05, 0.16);
    fillRounded(ctx, x + rand.range(0, w - 40), y + rand.range(0, h - 12), rand.range(18, 44), 10, 4, '#000000');
    ctx.restore();
  }
}

export function cobblestones(ctx, x, y, w, h, seed, base, stone, gap) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  const rand = seededRandom(seed);
  const rows = Math.max(2, Math.round(h / 26));
  for (let row = 0; row < rows; row++) {
    const yy = y + (row + 0.5) * (h / rows);
    const count = Math.round(w / 54);
    for (let i = 0; i < count; i++) {
      const xx = x + (i + 0.5 + (row % 2 ? 0.35 : -0.1)) * (w / count) + rand.range(-4, 4);
      ellipse(ctx, xx, yy + rand.range(-2, 2), rand.range(20, 27), h / rows / 2.4, stone);
      ellipse(ctx, xx - 5, yy - 3, 9, 3.5, 'rgba(255,255,255,0.14)');
    }
  }
  ctx.strokeStyle = gap;
  ctx.lineWidth = 1;
}

export function woodenCrate(ctx, x, y, size, wood = '#a9743f', edge = '#7c5227') {
  fillRounded(ctx, x, y, size, size, 4, wood);
  ctx.strokeStyle = edge;
  ctx.lineWidth = 3;
  roundedRect(ctx, x + 2, y + 2, size - 4, size - 4, 4);
  ctx.stroke();
  strokeLine(ctx, x + 3, y + 3, x + size - 3, y + size - 3, 3, edge);
  strokeLine(ctx, x + size - 3, y + 3, x + 3, y + size - 3, 3, edge);
}

export function barrel(ctx, x, y, w, h, wood = '#8a5a33', hoop = '#43301d') {
  ctx.fillStyle = wood;
  ctx.beginPath();
  ctx.moveTo(x + 3, y);
  ctx.quadraticCurveTo(x - w * 0.12, y + h / 2, x + 3, y + h);
  ctx.lineTo(x + w - 3, y + h);
  ctx.quadraticCurveTo(x + w + w * 0.12, y + h / 2, x + w - 3, y);
  ctx.closePath();
  ctx.fill();
  ellipse(ctx, x + w / 2, y + 2, w / 2 - 3, 6, '#b07f4a');
  for (const t of [0.22, 0.55, 0.85]) {
    const yy = y + h * t;
    const bulge = Math.sin(t * Math.PI) * w * 0.1;
    strokeLine(ctx, x - bulge + 2, yy, x + w + bulge - 2, yy, 4, hoop);
  }
}

export function pottedPlant(ctx, x, y, scale, potColor, leafColor, flowerColor = null) {
  // y is the ground line under the pot.
  polygon(ctx, [
    [x - 20 * scale, y - 34 * scale], [x + 20 * scale, y - 34 * scale],
    [x + 15 * scale, y], [x - 15 * scale, y],
  ], potColor);
  fillRounded(ctx, x - 23 * scale, y - 42 * scale, 46 * scale, 11 * scale, 4 * scale, potColor);
  const rand = seededRandom(Math.round(x * 7 + y));
  for (let i = 0; i < 9; i++) {
    const angle = -Math.PI / 2 + rand.range(-0.95, 0.95);
    const len = rand.range(34, 62) * scale;
    const lx = x + Math.cos(angle) * len;
    const ly = y - 40 * scale + Math.sin(angle) * len;
    strokeLine(ctx, x, y - 40 * scale, lx, ly, 3 * scale, leafColor);
    ellipse(ctx, lx, ly, 11 * scale, 6 * scale, leafColor, angle);
    if (flowerColor && i % 3 === 0) circle(ctx, lx, ly, 5.5 * scale, flowerColor);
  }
}

export function leafyTree(ctx, x, groundY, scale, trunkColor, leafColors, seed) {
  const rand = seededRandom(seed);
  polygon(ctx, [
    [x - 9 * scale, groundY], [x + 9 * scale, groundY],
    [x + 4 * scale, groundY - 74 * scale], [x - 4 * scale, groundY - 74 * scale],
  ], trunkColor);
  strokeLine(ctx, x, groundY - 58 * scale, x - 34 * scale, groundY - 92 * scale, 7 * scale, trunkColor);
  strokeLine(ctx, x, groundY - 64 * scale, x + 36 * scale, groundY - 98 * scale, 7 * scale, trunkColor);
  for (let i = 0; i < 16; i++) {
    const angle = rand.range(0, Math.PI * 2);
    const dist = rand.range(0, 52) * scale;
    const bx = x + Math.cos(angle) * dist;
    const by = groundY - 118 * scale + Math.sin(angle) * dist * 0.72;
    circle(ctx, bx, by, rand.range(20, 36) * scale, leafColors[i % leafColors.length]);
  }
  for (let i = 0; i < 10; i++) {
    const bx = x + rand.range(-58, 58) * scale;
    const by = groundY - 118 * scale + rand.range(-40, 34) * scale;
    circle(ctx, bx, by, rand.range(4, 8) * scale, 'rgba(255,255,255,0.16)');
  }
}

export function sailBoat(ctx, x, y, scale, hullColor, sailColor, flip = 1, flagColor = '#e25822') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * scale, scale);
  // hull
  polygon(ctx, [[-46, 0], [46, 0], [34, 20], [-30, 20]], hullColor);
  fillRounded(ctx, -48, -6, 96, 9, 4, hullColor);
  strokeLine(ctx, -40, 8, 40, 8, 3, 'rgba(255,255,255,0.35)');
  // mast and sails
  strokeLine(ctx, 0, -4, 0, -86, 4, '#5b3a24');
  polygon(ctx, [[4, -82], [4, -12], [40, -12]], sailColor);
  polygon(ctx, [[-4, -74], [-4, -12], [-32, -12]], sailColor);
  polygon(ctx, [[0, -86], [22, -80], [0, -73]], flagColor);
  circle(ctx, -22, 9, 4.5, '#ffe9a8');
  circle(ctx, 0, 9, 4.5, '#ffe9a8');
  circle(ctx, 22, 9, 4.5, '#ffe9a8');
  ctx.restore();
}

export function hangingSign(ctx, x, y, w, h, boardColor, text, textColor, fontSize = 22) {
  strokeLine(ctx, x + 10, y - 16, x + 10, y, 3, '#3a2c1c');
  strokeLine(ctx, x + w - 10, y - 16, x + w - 10, y, 3, '#3a2c1c');
  fillRounded(ctx, x, y, w, h, 7, boardColor);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2.5;
  roundedRect(ctx, x + 3, y + 3, w - 6, h - 6, 5);
  ctx.stroke();
  ctx.fillStyle = textColor;
  ctx.font = `800 ${fontSize}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
}

export function catSilhouette(ctx, x, y, scale, color, tailUp = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 0, -12, 17, 12, color); // body
  circle(ctx, 15, -24, 10, color); // head
  polygon(ctx, [[8, -31], [11, -41], [16, -32]], color); // ears
  polygon(ctx, [[17, -32], [22, -41], [24, -30]], color);
  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-15, -14);
  if (tailUp) ctx.quadraticCurveTo(-30, -26, -26, -44);
  else ctx.quadraticCurveTo(-32, -8, -38, 0);
  ctx.stroke();
  fillRounded(ctx, 6, -8, 5, 9, 2, color);
  fillRounded(ctx, -12, -8, 5, 9, 2, color);
  circle(ctx, 18, -25, 1.8, '#ffd977');
  ctx.restore();
}
