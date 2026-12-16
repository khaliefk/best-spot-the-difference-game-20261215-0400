// Game state, input, timer and frame loop for Spot It! Sunshine.
// Modes: Story (stars per place), Blitz (60s, +4s per find), Zen (no clock).
// Twist: hold S or the Sunbeam button and the changed picture flickers
// against the original; the beam drains while held, finds refill it.
(() => {
  const B = window.SD.brushes;
  const L = window.SD.layout;
  const hud = window.SD.hud;
  const fx = window.SD.effects;
  const audio = window.SD.audio;
  const canvas = document.getElementById("game");
  const c = canvas.getContext("2d");
  const params = new URLSearchParams(window.location.search);
  const shot = params.get("shot");

  const state = {
    screen: "menu", mode: "story", sceneIndex: 0,
    found: new Set(), score: 0, scoreAtStart: 0, timeLeft: 0,
    chain: 0, chainTimer: 0, misses: 0, hints: 0,
    hintIndex: -1, hintUntil: 0, hintCooldown: 0,
    sunbeam: 70, sunbeamHeld: false, sunbeamCooldown: 0, sunbeamActive: false,
    message: "Find the differences. Click either picture.",
    wrongMark: null, shakeUntil: 0, earnedStars: 0,
    cursor: { x: 305, y: 272, visible: false },
    stars: loadStars(),
  };
  window.__SD_STATE = state;

  function loadStars() {
    try { return JSON.parse(window.localStorage.getItem("spot-sunshine-stars") || "{}"); }
    catch (e) { return {}; }
  }
  function saveStars() {
    try { window.localStorage.setItem("spot-sunshine-stars", JSON.stringify(state.stars)); }
    catch (e) { /* private mode: stars just do not persist */ }
  }
  function scene() { return window.SD.scenes[state.sceneIndex]; }
  function startScene(index, keepScore) {
    state.sceneIndex = index;
    state.screen = "play";
    state.found = new Set();
    state.misses = 0; state.hints = 0; state.chain = 0; state.chainTimer = 0;
    state.hintIndex = -1; state.hintCooldown = 0; state.wrongMark = null;
    state.sunbeam = 70; state.sunbeamHeld = false; state.sunbeamCooldown = 0;
    if (!keepScore) state.score = 0;
    state.scoreAtStart = state.score;
    state.timeLeft = state.mode === "blitz" ? 60 :
      state.mode === "zen" ? 0 : scene().storySeconds;
    state.message = "Find " + scene().diffs.length + " differences in " + scene().name + ".";
    fx.clearConfetti();
  }
  function finish(win) {
    state.sunbeamHeld = false;
    state.screen = win ? "win" : "lose";
    if (win) {
      const flaws = state.misses + state.hints;
      state.earnedStars = flaws === 0 ? 3 : flaws <= 3 ? 2 : 1;
      const id = scene().id;
      state.stars[id] = Math.max(state.stars[id] || 0, state.earnedStars);
      saveStars();
      if (state.mode !== "zen") state.score += Math.ceil(state.timeLeft) * 5;
      fx.rainConfetti(L.W);
      audio.win();
    } else audio.lose();
  }
  function markSpot(panelX, x, y) {
    if (state.screen !== "play") return;
    const diffs = scene().diffs;
    let hit = -1;
    diffs.forEach((d, i) => {
      if (Math.hypot(x - d.x, y - d.y) <= d.r + 14) hit = i;
    });
    const now = performance.now() / 1000;
    if (hit >= 0 && state.found.has(hit)) {
      state.message = "Already found: " + diffs[hit].label + ".";
      return;
    }
    if (hit >= 0) {
      state.found.add(hit);
      state.sunbeam = Math.min(100, state.sunbeam + 22);
      state.chain += 1; state.chainTimer = 6;
      const gained = 100 + 25 * (state.chain - 1);
      state.score += gained;
      if (state.mode === "blitz") state.timeLeft += 4;
      if (state.hintIndex === hit) state.hintIndex = -1;
      fx.burst(panelX + diffs[hit].x, L.panelY + diffs[hit].y);
      audio.find(state.chain);
      const left = diffs.length - state.found.size;
      state.message = "Found: " + diffs[hit].label + ". +" + gained +
        (left ? "  " + left + " still hiding." : "");
      if (left === 0) finish(true);
      return;
    }
    state.misses += 1; state.chain = 0;
    state.score = Math.max(0, state.score - 50);
    const penalty = window.SD.modes[state.mode].wrongSeconds;
    if (penalty) state.timeLeft -= penalty;
    state.wrongMark = { panelX, x, y, at: now };
    state.shakeUntil = now + 0.32;
    state.message = penalty ? "Not there. -" + penalty + " seconds." : "Not there. Keep looking.";
    audio.wrong();
    if (state.mode !== "zen" && state.timeLeft <= 0) { state.timeLeft = 0; finish(false); }
  }
  function useHint() {
    if (state.screen !== "play" || state.hintCooldown > 0) return;
    const open = scene().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
    if (!open.length) return;
    state.hintIndex = open[0];
    state.hintUntil = performance.now() / 1000 + 2.6;
    state.hintCooldown = 12;
    state.hints += 1;
    state.score = Math.max(0, state.score - 75);
    state.message = "Hint: follow the orange ring. -75 points.";
    audio.hint();
  }
  function pressButton(id) {
    audio.unlock(); audio.click();
    if (id.startsWith("mode:")) { state.mode = id.slice(5); return; }
    if (id.startsWith("scene:")) { startScene(Number(id.slice(6)), false); return; }
    if (id === "hint") useHint();
    else if (id === "pause") { if (state.screen === "play") state.screen = "pause"; }
    else if (id === "resume") state.screen = "play";
    else if (id === "restart") { state.score = state.scoreAtStart; startScene(state.sceneIndex, true); }
    else if (id === "menu") { state.screen = "menu"; fx.clearConfetti(); }
    else if (id === "next") {
      const next = (state.sceneIndex + 1) % window.SD.scenes.length;
      startScene(next, state.screen === "win" && next !== 0);
    }
  }
  function hitButton(list, x, y) {
    return list.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
  }
  canvas.addEventListener("pointerdown", (ev) => {
    audio.unlock();
    const rect = canvas.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * L.W;
    const y = ((ev.clientY - rect.top) / rect.height) * L.H;
    if (state.screen === "menu") {
      const b = hitButton(hud.menuButtons(), x, y);
      if (b) pressButton(b.id);
      return;
    }
    if (state.screen === "pause" || state.screen === "win" || state.screen === "lose") {
      const b = hitButton(hud.overlayButtons(state), x, y);
      if (b) pressButton(b.id);
      return;
    }
    const b = hitButton(hud.gameButtons(state), x, y);
    if (b && b.id === "sunbeam") { state.sunbeamHeld = true; return; }
    if (b) { pressButton(b.id); return; }
    for (const panelX of [L.leftX, L.rightX]) {
      if (x >= panelX && x <= panelX + L.panelW && y >= L.panelY && y <= L.panelY + L.panelH) {
        markSpot(panelX, x - panelX, y - L.panelY);
        return;
      }
    }
  });
  const releaseSunbeam = () => { state.sunbeamHeld = false; };
  canvas.addEventListener("pointerup", releaseSunbeam);
  canvas.addEventListener("pointerleave", releaseSunbeam);
  canvas.addEventListener("pointercancel", releaseSunbeam);
  window.addEventListener("keyup", (ev) => {
    if (ev.key.toLowerCase() === "s") releaseSunbeam();
  });
  window.addEventListener("keydown", (ev) => {
    audio.unlock();
    const key = ev.key.toLowerCase();
    if (state.screen === "menu") {
      if (key >= "1" && key <= "4") startScene(Number(key) - 1, false);
      return;
    }
    if (key === "s") {
      if (state.screen === "play") state.sunbeamHeld = true;
      return;
    }
    if (key === "escape") { state.screen = "menu"; state.sunbeamHeld = false; fx.clearConfetti(); return; }
    if (key === "m") { state.message = audio.toggleMute() ? "Sound off." : "Sound on."; return; }
    if (key === "p") {
      if (state.screen === "play") state.screen = "pause";
      else if (state.screen === "pause") state.screen = "play";
      return;
    }
    if (state.screen !== "play") {
      if (key === "r") pressButton("restart");
      if (key === "enter" || key === " ") pressButton("next");
      return;
    }
    const step = ev.shiftKey ? 48 : 18;
    if (key.startsWith("arrow")) {
      ev.preventDefault();
      state.cursor.visible = true;
      if (key === "arrowleft") state.cursor.x = Math.max(20, state.cursor.x - step);
      if (key === "arrowright") state.cursor.x = Math.min(L.panelW - 20, state.cursor.x + step);
      if (key === "arrowup") state.cursor.y = Math.max(20, state.cursor.y - step);
      if (key === "arrowdown") state.cursor.y = Math.min(L.panelH - 20, state.cursor.y + step);
    } else if (key === "enter" || key === " ") {
      ev.preventDefault();
      markSpot(L.leftX, state.cursor.x, state.cursor.y);
    } else if (key === "h") useHint();
    else if (key === "r") pressButton("restart");
  });

  function drawPanel(panelX, variant, label, now) {
    const s = scene();
    c.save();
    B.rr(c, panelX, L.panelY, L.panelW, L.panelH, 24); c.clip();
    c.save(); c.translate(panelX, L.panelY); s.paint(c, variant, L.panelW, L.panelH); c.restore();
    if (variant === 1 && state.sunbeamActive) {
      if (Math.floor(now * 2.4) % 2 === 0) {
        c.save(); c.globalAlpha = 0.55;
        c.translate(panelX, L.panelY); s.paint(c, 0, L.panelW, L.panelH);
        c.restore();
      }
      fx.sunbeamWash(c, panelX, L.panelY, L.panelW, L.panelH, now);
    }
    for (const i of state.found) {
      const d = s.diffs[i];
      fx.foundRing(c, panelX + d.x, L.panelY + d.y, d.r, false);
    }
    if (state.screen === "lose") {
      s.diffs.forEach((d, i) => {
        if (!state.found.has(i)) fx.foundRing(c, panelX + d.x, L.panelY + d.y, d.r, true);
      });
    }
    if (state.hintIndex >= 0 && now < state.hintUntil) {
      const d = s.diffs[state.hintIndex];
      fx.hintRing(c, panelX + d.x, L.panelY + d.y, d.r, now);
    }
    if (state.cursor.visible && state.screen === "play") {
      c.beginPath();
      c.arc(panelX + state.cursor.x, L.panelY + state.cursor.y, 30, 0, Math.PI * 2);
      c.strokeStyle = "#263238"; c.lineWidth = 4; c.setLineDash([9, 7]); c.stroke(); c.setLineDash([]);
      B.circle(c, panelX + state.cursor.x, L.panelY + state.cursor.y, 4, "#263238");
    }
    if (state.wrongMark && state.wrongMark.panelX === panelX && now - state.wrongMark.at < 0.8) {
      fx.wrongCross(c, panelX + state.wrongMark.x, L.panelY + state.wrongMark.y, now - state.wrongMark.at);
    }
    c.restore();
    c.strokeStyle = "#6d4c41"; c.lineWidth = 5;
    B.rr(c, panelX, L.panelY, L.panelW, L.panelH, 24); c.stroke();
    B.fillRR(c, panelX + L.panelW / 2 - 74, L.panelY - 20, 148, 40, 20, "#37474f");
    B.text(c, label, panelX + L.panelW / 2, L.panelY + 1, 20, "#ffffff");
  }
  function draw(now) {
    hud.background(c);
    if (state.screen === "menu") { hud.menu(c, state); return; }
    const shake = now < state.shakeUntil ? Math.sin(now * 90) * 5 : 0;
    c.save(); c.translate(shake, 0);
    hud.topBar(c, state);
    drawPanel(L.leftX, 0, "ORIGINAL", now);
    drawPanel(L.rightX, 1, "CHANGED", now);
    hud.chainPill(c, state);
    hud.footer(c, state);
    c.restore();
    fx.drawParticles(c);
    if (state.screen === "pause" || state.screen === "win" || state.screen === "lose") {
      hud.overlay(c, state);
    }
  }
  let last = performance.now();
  function frame(tms) {
    const dt = Math.min(0.05, (tms - last) / 1000);
    last = tms;
    const now = tms / 1000;
    if (state.screen === "play" && !shot) {
      if (state.mode !== "zen") {
        state.timeLeft -= dt;
        if (state.timeLeft <= 0) { state.timeLeft = 0; finish(false); }
      }
      if (state.chainTimer > 0) {
        state.chainTimer -= dt;
        if (state.chainTimer <= 0) state.chain = 0;
      }
      if (state.hintCooldown > 0) state.hintCooldown -= dt;
      if (state.sunbeamCooldown > 0) {
        state.sunbeamCooldown -= dt;
        state.sunbeam = Math.min(40, state.sunbeam + 14 * dt);
      } else if (state.sunbeamHeld) {
        state.sunbeam -= 30 * dt;
        if (state.sunbeam <= 0) {
          state.sunbeam = 0;
          state.sunbeamHeld = false;
          state.sunbeamCooldown = 2.5;
          state.message = "Sunbeam empty. Finds refill the beam.";
        }
      } else if (state.sunbeamCooldown <= 0) {
        state.sunbeam = Math.min(100, state.sunbeam + 3 * dt);
      }
    }
    state.sunbeamActive = state.screen === "play" && state.sunbeamHeld &&
      state.sunbeam > 0 && state.sunbeamCooldown <= 0;
    fx.step(dt);
    draw(now);
    requestAnimationFrame(frame);
  }

  // Screenshot states: real game states, frozen timer, taken headless.
  if (shot === "cover") {
    startScene(0, false);
    state.found = new Set([0, 3, 5, 7]);
    state.score = 1450; state.timeLeft = 107; state.chain = 3;
    state.sunbeam = 64;
    state.message = "4 still hiding. Hold S: Sunbeam flicker.";
  } else if (shot === "menu") {
    state.screen = "menu";
    state.stars = { picnic: 3, beach: 2, snow: 1 };
  } else if (shot === "beach") {
    state.mode = "blitz";
    startScene(1, false);
    state.found = new Set([2, 3, 4]);
    state.score = 980; state.timeLeft = 23; state.chain = 2;
    state.sunbeam = 38;
    state.message = "Blitz: finds buy 4s and refill Sunbeam. 6 hiding.";
  } else if (shot === "win") {
    startScene(3, false);
    state.found = new Set(scene().diffs.map((d, i) => i));
    state.score = 3150; state.timeLeft = 39; state.earnedStars = 3;
    state.sunbeam = 82;
    state.screen = "win";
    state.message = "Every difference found in Farm Morning.";
    fx.rainConfetti(L.W);
  }
  requestAnimationFrame(frame);
})();
