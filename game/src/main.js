// Double Trouble: game state, input and the frame loop.
// Two pictures, one lying. Hold Blink to flicker them over each other.
import { SCENES, MODES } from "./scenes.js";
import {
  W, H, PANEL_X, PANEL_Y, PANEL_W, PANEL_H,
  drawBackground, drawHud, drawFooter, drawMenu, drawWin, drawLose, drawPause,
  drawPanelFrame, clipPanel, cursorRing, buttonRects,
} from "./hud.js";
import { foundRing, missedRing, hintRing, wrongCross, makeSparks, stepSparks, makeConfetti, stepConfetti } from "./effects.js";
import { chimeFind, buzzWrong, chimeHint, fanfareWin, tickLow, setMuted, isMuted } from "./audio.js";
import { label } from "./paint-kit.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// Panel pictures are painted once per scene into offscreen canvases;
// the frame loop only stamps them, so Blink flicker stays cheap.
const panelCache = new Map();
function panelImage(sceneIdx, variant) {
  const key = `${sceneIdx}:${variant}`;
  if (!panelCache.has(key)) {
    const off = document.createElement("canvas");
    off.width = PANEL_W;
    off.height = PANEL_H;
    SCENES[sceneIdx].paint(off.getContext("2d"), variant === 1);
    panelCache.set(key, off);
  }
  return panelCache.get(key);
}
const thumbs = SCENES.map((_, i) => panelImage(i, 0));

function loadSave() {
  try {
    const raw = localStorage.getItem("double-trouble-save");
    if (raw) return JSON.parse(raw);
  } catch { /* private mode: play without saving */ }
  return { stars: {}, unlocked: 0 };
}
function storeSave() {
  try {
    localStorage.setItem("double-trouble-save", JSON.stringify({ stars: state.stars, unlocked: state.unlocked }));
  } catch { /* saving is optional */ }
}

const save = loadSave();
const state = {
  screen: "menu", // menu | play | pause | win | lose
  mode: "story",
  modeName: "Story",
  sceneIdx: 0,
  found: [],
  foundAt: [],
  score: 0,
  timeLeft: 0,
  timeTotal: 1,
  elapsed: 0,
  chain: 0,
  bestChain: 0,
  chainT: 0,
  misses: 0,
  hintsUsed: 0,
  hintIdx: -1,
  hintT: 0,
  hintCooldown: 0,
  blinkCharge: 3,
  blinking: false,
  blinkHeld: false,
  message: "Pick a place. Miso has been busy there.",
  cursor: { x: 280, y: 250, on: false },
  shake: 0,
  wrong: null,
  sparks: [],
  floaters: [],
  confetti: [],
  winStars: 0,
  stars: save.stars || {},
  unlocked: save.unlocked || 0,
  lastTickSecond: -1,
  shot: null,
};

function startScene(idx) {
  state.sceneIdx = idx;
  const scene = SCENES[idx];
  state.found = scene.diffs.map(() => false);
  state.foundAt = scene.diffs.map(() => -99);
  state.score = 0;
  state.elapsed = 0;
  state.chain = 0;
  state.bestChain = 0;
  state.chainT = 0;
  state.misses = 0;
  state.hintsUsed = 0;
  state.hintIdx = -1;
  state.hintCooldown = 0;
  state.blinkCharge = 3;
  state.blinking = false;
  state.wrong = null;
  state.sparks = [];
  state.floaters = [];
  state.cursor = { x: 280, y: 250, on: false };
  state.timeTotal = state.mode === "blitz" ? 60 : scene.time;
  state.timeLeft = state.timeTotal;
  state.lastTickSecond = -1;
  state.message = `${scene.diffs.length} differences hide in ${scene.name}. Click one in either picture.`;
  state.screen = "play";
}

function remaining() {
  return state.found.filter((f) => !f).length;
}

function markSpot(px, py) {
  if (state.screen !== "play") return;
  const scene = SCENES[state.sceneIdx];
  let best = -1;
  let bestDist = Infinity;
  scene.diffs.forEach((d, i) => {
    if (state.found[i]) return;
    const dist = Math.hypot(px - d.x, py - d.y);
    if (dist < d.r + 14 && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    const d = scene.diffs[best];
    state.found[best] = true;
    state.foundAt[best] = state.elapsed;
    state.chain = state.chainT > 0 ? state.chain + 1 : 1;
    state.bestChain = Math.max(state.bestChain, state.chain);
    state.chainT = 10;
    const points = 100 * state.chain;
    state.score += points;
    state.blinkCharge = Math.min(3, state.blinkCharge + 0.5);
    if (state.mode === "blitz") state.timeLeft = Math.min(99, state.timeLeft + 4);
    if (state.hintIdx === best) state.hintIdx = -1;
    for (const x of PANEL_X) state.sparks.push(...makeSparks(x + d.x, PANEL_Y + d.y));
    state.floaters.push({ x: PANEL_X[0] + d.x, y: PANEL_Y + d.y - d.r - 8, text: `+${points}`, life: 0 });
    chimeFind(state.chain);
    const left = remaining();
    state.message = left === 0
      ? `Found: ${d.label.toLowerCase()}. That was the last one.`
      : `Found: ${d.label.toLowerCase()}. ${left} still hiding.`;
    if (left === 0) winScene();
  } else {
    state.misses += 1;
    state.chain = 0;
    state.chainT = 0;
    state.shake = 0.32;
    state.wrong = { x: px, y: py, age: 0 };
    if (state.mode !== "zen") state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.score = Math.max(0, state.score - 25);
    buzzWrong();
    state.message = state.mode === "zen" ? "Not that one. Miso smirks." : "Not that one. Five seconds gone.";
    if (state.mode !== "zen" && state.timeLeft <= 0) loseScene();
  }
}

function winScene() {
  const scene = SCENES[state.sceneIdx];
  state.winStars = state.misses === 0 && state.hintsUsed === 0 ? 3 : state.misses <= 3 && state.hintsUsed <= 1 ? 2 : 1;
  if (state.mode === "story") {
    state.stars[scene.id] = Math.max(state.stars[scene.id] || 0, state.winStars);
    state.unlocked = Math.max(state.unlocked, Math.min(SCENES.length - 1, state.sceneIdx + 1));
    storeSave();
  }
  const bonus = state.mode === "zen" ? 0 : Math.ceil(state.timeLeft) * 5;
  state.score += bonus;
  state.confetti = makeConfetti(W);
  state.screen = "win";
  fanfareWin();
}

function loseScene() {
  state.screen = "lose";
  state.blinking = false;
  state.message = "Time ran out. The amber rings show what hid from you.";
}

function useHint() {
  if (state.screen !== "play" || state.hintCooldown > 0) return;
  const open = SCENES[state.sceneIdx].diffs.map((d, i) => i).filter((i) => !state.found[i]);
  if (!open.length) return;
  state.hintIdx = open[Math.floor(Math.random() * open.length)];
  state.hintT = 0;
  state.hintCooldown = 12;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 75);
  state.message = "The gold ring is closing on one hiding place.";
  chimeHint();
}

function pressButton(id) {
  if (id.startsWith("mode:")) {
    state.mode = id.slice(5);
    state.modeName = MODES.find((m) => m.id === state.mode).name;
    state.modeName = state.modeName.charAt(0) + state.modeName.slice(1).toLowerCase();
    return;
  }
  if (id.startsWith("scene:")) {
    const idx = Number(id.slice(6));
    if (state.mode === "story" && idx > state.unlocked) {
      state.message = "Clear the place before it to unlock this one.";
      return;
    }
    startScene(idx);
    return;
  }
  if (id === "hint") useHint();
  else if (id === "pause" && state.screen === "play") state.screen = "pause";
  else if (id === "resume") state.screen = "play";
  else if (id === "replay") startScene(state.sceneIdx);
  else if (id === "next") {
    if (state.sceneIdx >= SCENES.length - 1) state.screen = "menu";
    else startScene(state.sceneIdx + 1);
  } else if (id === "menu") {
    state.screen = "menu";
    state.blinking = false;
    state.message = "Pick a place. Miso has been busy there.";
  }
}

function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener("pointerdown", (event) => {
  const { x, y } = toGameCoords(event);
  for (const r of buttonRects(state)) {
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
      if (r.id === "blink") state.blinkHeld = true;
      else pressButton(r.id);
      return;
    }
  }
  if (state.screen !== "play") return;
  for (const px of PANEL_X) {
    if (x >= px && x <= px + PANEL_W && y >= PANEL_Y && y <= PANEL_Y + PANEL_H) {
      state.cursor = { x: x - px, y: y - PANEL_Y, on: false };
      markSpot(x - px, y - PANEL_Y);
      return;
    }
  }
});
window.addEventListener("pointerup", () => { state.blinkHeld = false; });
canvas.addEventListener("pointerleave", () => { state.blinkHeld = false; });

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) event.preventDefault();
  if (key === "b") state.blinkHeld = true;
  else if (key === "h") useHint();
  else if (key === "m") setMuted(!isMuted());
  else if (key === "p" || key === "escape") {
    if (state.screen === "play") state.screen = "pause";
    else if (state.screen === "pause") state.screen = "play";
    else if (key === "escape") pressButton("menu");
  } else if (key === "r" && state.screen !== "menu") startScene(state.sceneIdx);
  else if (key.startsWith("arrow")) {
    state.cursor.on = true;
    const step = event.shiftKey ? 6 : 22;
    if (key === "arrowleft") state.cursor.x -= step;
    if (key === "arrowright") state.cursor.x += step;
    if (key === "arrowup") state.cursor.y -= step;
    if (key === "arrowdown") state.cursor.y += step;
    state.cursor.x = Math.max(10, Math.min(PANEL_W - 10, state.cursor.x));
    state.cursor.y = Math.max(10, Math.min(PANEL_H - 10, state.cursor.y));
  } else if ((key === "enter" || key === " ") && state.screen === "play") {
    markSpot(state.cursor.x, state.cursor.y);
  }
});
window.addEventListener("keyup", (event) => {
  if (event.key.toLowerCase() === "b") state.blinkHeld = false;
});

function update(dt) {
  if (state.shake > 0) state.shake = Math.max(0, state.shake - dt);
  if (state.wrong) {
    state.wrong.age += dt;
    if (state.wrong.age > 0.75) state.wrong = null;
  }
  state.floaters = state.floaters.filter((f) => (f.life += dt) < 1.1);
  if (state.screen !== "play") return;
  state.elapsed += dt;
  if (state.chainT > 0) {
    state.chainT -= dt;
    if (state.chainT <= 0) state.chain = 0;
  }
  if (state.hintCooldown > 0) state.hintCooldown -= dt;
  if (state.hintIdx >= 0) {
    state.hintT += dt;
    if (state.hintT > 3.2) state.hintIdx = -1;
  }
  // Blink: flicker the right picture over the left while charge lasts.
  state.blinking = state.blinkHeld && state.blinkCharge > 0;
  if (state.blinking) state.blinkCharge = Math.max(0, state.blinkCharge - dt * 0.55);
  if (state.mode !== "zen") {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 5 && whole > 0 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      tickLow();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      loseScene();
    }
  }
}

function drawPanels(now) {
  const scene = SCENES[state.sceneIdx];
  const shakeX = state.shake > 0 ? Math.sin(now * 70) * 7 * state.shake : 0;
  PANEL_X.forEach((px, side) => {
    drawPanelFrame(ctx, px, scene.accent, shakeX);
    ctx.save();
    clipPanel(ctx, px, shakeX);
    let variant = side;
    if (side === 0 && state.blinking) variant = Math.floor(now * 5.5) % 2;
    ctx.drawImage(panelImage(state.sceneIdx, variant), px + shakeX, PANEL_Y);
    // found rings on both pictures, slim so the object stays visible
    scene.diffs.forEach((d, i) => {
      if (state.found[i]) foundRing(ctx, px + shakeX + d.x, PANEL_Y + d.y, d.r, state.elapsed - state.foundAt[i]);
      else if (state.screen === "lose") missedRing(ctx, px + shakeX + d.x, PANEL_Y + d.y, d.r, now);
    });
    if (side === 0 && state.hintIdx >= 0 && state.screen === "play") {
      const d = scene.diffs[state.hintIdx];
      hintRing(ctx, px + shakeX + d.x, PANEL_Y + d.y, state.hintT);
    }
    if (state.wrong) wrongCross(ctx, px + shakeX + state.wrong.x, PANEL_Y + state.wrong.y, state.wrong.age);
    if (state.cursor.on && state.screen === "play") {
      cursorRing(ctx, px + shakeX + state.cursor.x, PANEL_Y + state.cursor.y);
    }
    ctx.restore();
  });
  state.sparks = stepSparks(ctx, state.sparks, 1 / 60);
  for (const f of state.floaters) {
    ctx.globalAlpha = Math.max(0, 1 - f.life / 1.1);
    label(ctx, f.text, f.x, f.y - f.life * 44, 26, "#8dff57", "center", 900);
    ctx.globalAlpha = 1;
  }
}

let last = performance.now();
function frame(nowMs) {
  const now = nowMs / 1000;
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  if (!state.shot) update(dt);
  drawBackground(ctx);
  if (state.screen === "menu") {
    drawMenu(ctx, state, thumbs);
  } else {
    drawPanels(now);
    drawHud(ctx, state);
    drawFooter(ctx, state);
    if (state.screen === "win") {
      stepConfetti(ctx, state.confetti, state.shot ? 0 : dt, H);
      drawWin(ctx, state);
    } else if (state.screen === "lose") drawLose(ctx, state);
    else if (state.screen === "pause") drawPause(ctx, state);
  }
  requestAnimationFrame(frame);
}

// Deterministic states for screenshots: real renders of this same code.
function applyShot(name) {
  state.shot = name;
  if (name === "menu") {
    state.screen = "menu";
    state.unlocked = 4;
    state.stars = { market: 3, harbor: 2, camp: 3, reef: 1 };
    return;
  }
  if (name === "cover") {
    state.mode = "story"; state.modeName = "Story";
    startScene(0);
    [0, 2, 4, 5].forEach((i, k) => { state.found[i] = true; state.foundAt[i] = state.elapsed - 2 - k; });
    state.score = 1450; state.chain = 3; state.chainT = 6.5;
    state.timeLeft = 107; state.blinkCharge = 2.5;
    state.message = "Found: the price tag crept up. 3 still hiding.";
  } else if (name === "reef") {
    state.mode = "blitz"; state.modeName = "Blitz";
    startScene(3);
    [0, 1, 3, 5, 7].forEach((i, k) => { state.found[i] = true; state.foundAt[i] = state.elapsed - 2 - k; });
    state.score = 2300; state.chain = 4; state.chainT = 8;
    state.timeLeft = 23; state.blinkCharge = 1.6;
    state.message = "Blitz: every find buys 4 more seconds. 4 still hiding.";
  } else if (name === "win") {
    state.mode = "story"; state.modeName = "Story";
    startScene(2);
    state.found = state.found.map(() => true);
    state.foundAt = state.foundAt.map(() => state.elapsed - 3);
    state.score = 3150; state.elapsed = 96; state.timeLeft = 39; state.misses = 0; state.hintsUsed = 0;
    state.winStars = 3;
    state.confetti = makeConfetti(W);
    state.confetti.forEach((p) => { p.y = Math.random() * 420; });
    state.message = "Every lie found in Mountain Camp.";
    state.screen = "win";
  }
  state.screen = name === "win" ? "win" : "play";
}

const shotParam = new URLSearchParams(location.search).get("shot");
if (shotParam) applyShot(shotParam);
requestAnimationFrame(frame);
