// Frame, counter, buttons and overlays. Everything the player reads
// at a glance lives here; the scenes only paint their two pictures.
import { box, circ, ell, seg, label, star, rr } from "./paint-kit.js";
import { SCENES, MODES } from "./scenes.js";

export const W = 1280;
export const H = 800;
export const PANEL_X = [36, 684];
export const PANEL_Y = 168;
export const PANEL_W = 560;
export const PANEL_H = 500;

export function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function drawBackground(c) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#1d1845");
  g.addColorStop(1, "#120e2e");
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.fillStyle = "rgba(255,255,255,0.05)";
  for (let y = 24; y < H; y += 46) {
    for (let x = 24 + ((y / 46) % 2) * 23; x < W; x += 46) circ(c, x, y, 2.4, "rgba(255,255,255,0.05)");
  }
}

function pill(c, x, y, w, h, fill, stroke) {
  box(c, x, y, w, h, h / 2, fill);
  if (stroke) {
    rr(c, x, y, w, h, h / 2);
    c.strokeStyle = stroke;
    c.lineWidth = 2.5;
    c.stroke();
  }
}

export function buttonRects(state) {
  if (state.screen === "menu") {
    const rects = MODES.map((m, i) => ({ id: `mode:${m.id}`, x: 290 + i * 240, y: 196, w: 220, h: 86 }));
    SCENES.forEach((s, i) => rects.push({ id: `scene:${i}`, x: 48 + i * 242, y: 330, w: 226, h: 300 }));
    return rects;
  }
  if (state.screen === "win") {
    return [
      { id: "next", x: 470, y: 566, w: 150, h: 56 },
      { id: "replay", x: 636, y: 566, w: 150, h: 56 },
      { id: "menu", x: 802, y: 566, w: 150, h: 56 },
    ];
  }
  if (state.screen === "lose" || state.screen === "pause") {
    return [
      { id: state.screen === "pause" ? "resume" : "replay", x: 490, y: 500, w: 170, h: 56 },
      { id: "menu", x: 676, y: 500, w: 170, h: 56 },
    ];
  }
  return [
    { id: "hint", x: 636, y: 106, w: 140, h: 48 },
    { id: "blink", x: 788, y: 106, w: 196, h: 48 },
    { id: "pause", x: 996, y: 106, w: 110, h: 48 },
    { id: "menu", x: 1118, y: 106, w: 126, h: 48 },
  ];
}

function drawButton(c, rect, text, opts = {}) {
  const fill = opts.active ? "#ffd166" : opts.disabled ? "#2c2852" : "#332d63";
  box(c, rect.x, rect.y, rect.w, rect.h, 14, fill);
  rr(c, rect.x, rect.y, rect.w, rect.h, 14);
  c.strokeStyle = opts.active ? "#fff3b0" : "rgba(255,255,255,0.35)";
  c.lineWidth = 2;
  c.stroke();
  label(c, text, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1, opts.size || 20, opts.active ? "#3a2a10" : opts.disabled ? "#8b87b8" : "#ffffff");
}

export function drawHud(c, state) {
  const scene = SCENES[state.sceneIdx];
  const total = scene.diffs.length;
  const found = state.found.filter(Boolean).length;
  const left = total - found;
  // title block
  label(c, "DOUBLE TROUBLE", 36, 36, 35, "#ffd166", "left", 900);
  label(c, `${scene.name} · ${state.modeName}`, 38, 72, 20, "#cfc9ff", "left", 700);
  // the counter, big enough to read from across the room
  pill(c, 404, 14, 472, 82, "#241e52", "#8dff57");
  label(c, `FOUND ${found} / ${total}`, 528, 46, 37, "#ffffff", "center", 900);
  label(c, `${left} LEFT`, 742, 46, 37, left === 1 ? "#ff8fa3" : "#8dff57", "center", 900);
  for (let i = 0; i < total; i++) {
    const x = 640 - ((total - 1) * 26) / 2 + i * 26;
    circ(c, x, 80, 7.5, state.found[i] ? "#8dff57" : "#4a4480");
    if (state.found[i]) circ(c, x, 80, 3, "#102a43");
  }
  // timer + score
  const low = state.mode !== "zen" && state.timeLeft <= 10 && state.screen === "play";
  pill(c, 892, 14, 150, 60, low ? "#e63946" : "#332d63", low ? "#ffb3c1" : "rgba(255,255,255,0.3)");
  label(c, state.mode === "zen" ? "ZEN" : fmtTime(state.timeLeft), 967, 45, 34, "#ffffff", "center", 900);
  pill(c, 1056, 14, 188, 60, "#332d63", "rgba(255,255,255,0.3)");
  label(c, `${state.score}`, 1150, 45, 32, "#ffd166", "center", 900);
  label(c, "SCORE", 1150, 88, 14, "#8b87b8", "center", 800);
  // chain meter
  label(c, state.chain > 1 ? `CHAIN x${state.chain}` : "CHAIN", 36, 122, 20, state.chain > 1 ? "#ff8fa3" : "#8b87b8", "left", 900);
  box(c, 36, 138, 300, 13, 7, "#2c2852");
  if (state.chain > 0) {
    const frac = Math.max(0, Math.min(1, state.chainT / 10));
    box(c, 36, 138, Math.max(14, 300 * frac), 13, 7, state.chain > 1 ? "#ff8fa3" : "#ffd166");
  }
  label(c, "find fast, score more", 352, 130, 16, "#8b87b8", "left", 600);
  // buttons
  const rects = buttonRects(state);
  for (const r of rects) {
    if (r.id === "hint") {
      const cooling = state.hintCooldown > 0;
      drawButton(c, r, cooling ? `Hint ${Math.ceil(state.hintCooldown)}s` : "Hint (H)", { disabled: cooling, size: 19 });
    } else if (r.id === "blink") {
      drawButton(c, r, "", { active: state.blinking });
      label(c, state.blinking ? "BLINKING!" : "Hold Blink (B)", r.x + r.w / 2, r.y + 17, 18, state.blinking ? "#3a2a10" : "#ffffff", "center", 900);
      box(c, r.x + 14, r.y + 32, r.w - 28, 9, 5, "rgba(16,42,67,0.45)");
      box(c, r.x + 14, r.y + 32, Math.max(0, (r.w - 28) * (state.blinkCharge / 3)), 9, 5, "#37c8d9");
    } else if (r.id === "pause") drawButton(c, r, "Pause", { size: 19 });
    else if (r.id === "menu") drawButton(c, r, "Menu", { size: 19 });
  }
  // panel name chips
  const chips = ["ORIGINAL", state.blinking ? "FLICKERING" : "MISO'S VERSION"];
  chips.forEach((text, i) => {
    const x = PANEL_X[i] + 14;
    const w = text.length * 11 + 26;
    pill(c, x, PANEL_Y + 12, w, 32, "rgba(16,20,50,0.78)", "rgba(255,255,255,0.4)");
    label(c, text, x + w / 2, PANEL_Y + 29, 16, i === 0 ? "#ffffff" : "#ffd166", "center", 900);
  });
  // time pressure bar under the panels
  if (state.mode !== "zen") {
    const frac = Math.max(0, Math.min(1, state.timeLeft / state.timeTotal));
    box(c, 36, 678, 1208, 10, 5, "#2c2852");
    box(c, 36, 678, Math.max(10, 1208 * frac), 10, 5, state.timeLeft <= 10 ? "#e63946" : "#2ec4b6");
  }
}

export function drawFooter(c, state) {
  label(c, state.message, W / 2, 716, 24, "#ffffff", "center", 800);
  label(c, "Click a difference in either picture · Arrows + Enter mark · H hint · Hold B blink · P pause · M mute", W / 2, 756, 17, "#9d97cc", "center", 600);
  // scene progress pips
  SCENES.forEach((s, i) => {
    const x = 52 + i * 30;
    circ(c, x, 756, 9, i === state.sceneIdx ? s.accent : "#3a3568");
    label(c, `${i + 1}`, x, 757, 12, i === state.sceneIdx ? "#102a43" : "#9d97cc", "center", 900);
  });
}

export function drawMenu(c, state, thumbs) {
  label(c, "DOUBLE TROUBLE", W / 2, 72, 64, "#ffd166", "center", 900);
  label(c, "Two pictures. One of them is lying. Miso the cat did it.", W / 2, 122, 26, "#cfc9ff", "center", 700);
  label(c, "Pick a mode, then pick a place to search", W / 2, 162, 19, "#9d97cc", "center", 600);
  const rects = buttonRects(state);
  for (const r of rects) {
    if (r.id.startsWith("mode:")) {
      const mode = MODES.find((m) => `mode:${m.id}` === r.id);
      const active = state.mode === mode.id;
      box(c, r.x, r.y, r.w, r.h, 16, active ? "#ffd166" : "#2c2852");
      rr(c, r.x, r.y, r.w, r.h, 16);
      c.strokeStyle = active ? "#fff3b0" : "rgba(255,255,255,0.3)";
      c.lineWidth = 2.5; c.stroke();
      label(c, mode.name, r.x + r.w / 2, r.y + 28, 27, active ? "#3a2a10" : "#ffffff", "center", 900);
      label(c, mode.blurb, r.x + r.w / 2, r.y + 60, 14.5, active ? "#6b4e12" : "#b6b0e8", "center", 700);
    }
  }
  SCENES.forEach((scene, i) => {
    const r = rects.find((b) => b.id === `scene:${i}`);
    const locked = i > state.unlocked && state.mode === "story";
    box(c, r.x, r.y, r.w, r.h, 18, "#241e52");
    rr(c, r.x, r.y, r.w, r.h, 18);
    c.strokeStyle = scene.accent; c.lineWidth = 3; c.stroke();
    c.save();
    rr(c, r.x + 10, r.y + 10, r.w - 20, 184, 12);
    c.clip();
    if (thumbs[i]) c.drawImage(thumbs[i], r.x + 10, r.y + 10, r.w - 20, 184);
    if (locked) { c.fillStyle = "rgba(10,8,32,0.72)"; c.fillRect(r.x + 10, r.y + 10, r.w - 20, 184); }
    c.restore();
    if (locked) label(c, "LOCKED", r.x + r.w / 2, r.y + 102, 26, "#ffffff", "center", 900);
    label(c, scene.name, r.x + r.w / 2, r.y + 222, 21, "#ffffff", "center", 900);
    label(c, scene.sub, r.x + r.w / 2, r.y + 248, 13.5, "#b6b0e8", "center", 600);
    label(c, `${scene.diffs.length} differences`, r.x + r.w / 2 + 42, r.y + 272, 16, scene.accent, "center", 900);
    const earned = state.stars[scene.id] || 0;
    for (let s = 0; s < 3; s++) {
      star(c, r.x + 34 + s * 28, r.y + 272, 11, s < earned ? "#ffd166" : "#3a3568");
    }
  });
  label(c, "Click a difference in either picture. Wrong taps cost time. Hold Blink to flicker the two pictures over each other.", W / 2, 688, 19, "#cfc9ff", "center", 700);
  label(c, "Arrows + Enter mark a spot · H hint · Hold B blink · P pause · M mute", W / 2, 726, 17, "#9d97cc", "center", 600);
}

function overlayCard(c, title, titleColor) {
  c.fillStyle = "rgba(10,8,32,0.55)";
  c.fillRect(0, 0, W, H);
  box(c, 340, 196, 600, 440, 26, "#241e52");
  rr(c, 340, 196, 600, 440, 26);
  c.strokeStyle = titleColor; c.lineWidth = 3.5; c.stroke();
  label(c, title, W / 2, 262, 54, titleColor, "center", 900);
}

export function drawWin(c, state) {
  overlayCard(c, "SCENE CLEAR!", "#8dff57");
  const scene = SCENES[state.sceneIdx];
  label(c, `${scene.name} — every lie found`, W / 2, 310, 24, "#ffffff", "center", 800);
  for (let s = 0; s < 3; s++) {
    const earned = s < state.winStars;
    star(c, W / 2 - 84 + s * 84, 382, earned ? 42 : 34, earned ? "#ffd166" : "#3a3568");
    if (earned) star(c, W / 2 - 84 + s * 84, 382, 20, "#ffe9a8");
  }
  label(c, `Score ${state.score}    Time ${fmtTime(state.elapsed)}    Misses ${state.misses}    Hints ${state.hintsUsed}`, W / 2, 462, 23, "#cfc9ff", "center", 800);
  label(c, state.winStars === 3 ? "Flawless. Miso is furious." : state.winStars === 2 ? "Sharp eyes. Miso respects it." : "Found them all. Miso will hide better.", W / 2, 504, 21, "#ffd166", "center", 700);
  const rects = buttonRects(state);
  const names = { next: state.sceneIdx >= SCENES.length - 1 ? "Menu" : "Next scene", replay: "Replay", menu: "Menu" };
  for (const r of rects) drawButton(c, r, names[r.id], { active: r.id === "next", size: 21 });
}

export function drawLose(c, state) {
  overlayCard(c, "TIME'S UP", "#ff8fa3");
  const left = SCENES[state.sceneIdx].diffs.length - state.found.filter(Boolean).length;
  label(c, `${left} difference${left === 1 ? "" : "s"} still hiding — circled in amber`, W / 2, 330, 25, "#ffffff", "center", 800);
  label(c, `Score ${state.score} · Best chain x${Math.max(1, state.bestChain)}`, W / 2, 382, 23, "#cfc9ff", "center", 800);
  label(c, "Blink flickers the pictures together. Save it for the last ones.", W / 2, 436, 20, "#ffd166", "center", 700);
  for (const r of buttonRects(state)) drawButton(c, r, r.id === "menu" ? "Menu" : "Try again", { active: r.id !== "menu", size: 21 });
}

export function drawPause(c, state) {
  overlayCard(c, "PAUSED", "#ffd166");
  label(c, "Miso waits. Miso is patient.", W / 2, 348, 25, "#ffffff", "center", 800);
  label(c, `${SCENES[state.sceneIdx].name} · ${state.found.filter(Boolean).length} of ${SCENES[state.sceneIdx].diffs.length} found`, W / 2, 402, 22, "#cfc9ff", "center", 700);
  for (const r of buttonRects(state)) drawButton(c, r, r.id === "menu" ? "Menu" : "Keep hunting", { active: r.id !== "menu", size: 21 });
}

export function drawPanelFrame(c, x, accent, shakeX) {
  box(c, x + shakeX - 5, PANEL_Y - 5, PANEL_W + 10, PANEL_H + 10, 20, "#0e0b28");
  rr(c, x + shakeX - 5, PANEL_Y - 5, PANEL_W + 10, PANEL_H + 10, 20);
  c.strokeStyle = accent;
  c.lineWidth = 3;
  c.stroke();
}

export function clipPanel(c, x, shakeX) {
  rr(c, x + shakeX, PANEL_Y, PANEL_W, PANEL_H, 15);
  c.clip();
}

export function cursorRing(c, x, y) {
  c.beginPath();
  c.arc(x, y, 26, 0, Math.PI * 2);
  c.strokeStyle = "rgba(255,255,255,0.95)";
  c.lineWidth = 3;
  c.setLineDash([8, 6]);
  c.stroke();
  c.setLineDash([]);
  circ(c, x, y, 3.5, "#ffffff");
  seg(c, x - 38, y, x - 30, y, "#ffffff", 3);
  seg(c, x + 30, y, x + 38, y, "#ffffff", 3);
  seg(c, x, y - 38, x, y - 30, "#ffffff", 3);
  seg(c, x, y + 30, x, y + 38, "#ffffff", 3);
}
