// HUD, menu and overlays. One giant counter row, panels get the rest of
// the frame, and every button rect lives here so clicks match the paint.
window.SD.hud = (() => {
  const B = window.SD.brushes;
  const L = window.SD.layout;

  function button(c, b, style) {
    const fill = style === "primary" ? "#00a152" : style === "warm" ? "#ffb300" : "#ffffff";
    const ink = style === "primary" ? "#ffffff" : "#4e342e";
    B.fillRR(c, b.x, b.y + 4, b.w, b.h, 16, "rgba(121,85,0,.25)");
    B.fillRR(c, b.x, b.y, b.w, b.h, 16, fill);
    c.strokeStyle = style === "primary" ? "#007a3d" : "#d7a86e"; c.lineWidth = 3;
    B.rr(c, b.x, b.y, b.w, b.h, 16); c.stroke();
    B.text(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, b.size || 23, ink);
  }
  function gameButtons(state) {
    const hintLabel = state.hintCooldown > 0
      ? "Hint " + Math.ceil(state.hintCooldown) + "s" : "Hint (H)";
    return [
      { id: "sunbeam", x: 20, y: 90, w: 344, h: 34, label: "Sunbeam (hold)", size: 20 },
      { id: "hint", x: 700, y: 700, w: 132, h: 54, label: hintLabel, size: 21 },
      { id: "pause", x: 844, y: 700, w: 118, h: 54, label: "Pause", size: 21 },
      { id: "restart", x: 974, y: 700, w: 132, h: 54, label: "Restart", size: 21 },
      { id: "menu", x: 1118, y: 700, w: 132, h: 54, label: "Menu", size: 21 },
    ];
  }
  function menuButtons() {
    const modes = ["story", "blitz", "zen"].map((id, i) => ({
      id: "mode:" + id, x: 70 + i * 390, y: 196, w: 360, h: 86, label: window.SD.modes[id].name,
    }));
    const scenes = window.SD.scenes.map((s, i) => ({
      id: "scene:" + i, x: 36 + i * 312, y: 322, w: 288, h: 356, label: s.name,
    }));
    return modes.concat(scenes);
  }
  function overlayButtons(state) {
    if (state.screen === "pause") {
      return [
        { id: "resume", x: 430, y: 452, w: 190, h: 60, label: "Resume" },
        { id: "restart", x: 636, y: 452, w: 190, h: 60, label: "Restart" },
        { id: "menu", x: 545, y: 528, w: 190, h: 56, label: "Menu" },
      ];
    }
    const last = state.sceneIndex >= window.SD.scenes.length - 1;
    return [
      { id: "next", x: 372, y: 520, w: 210, h: 62, label: state.screen === "win" && !last ? "Next place" : "Play again" },
      { id: "restart", x: 598, y: 520, w: 170, h: 62, label: "Replay" },
      { id: "menu", x: 784, y: 520, w: 150, h: 62, label: "Menu" },
    ];
  }
  function background(c) {
    const g = c.createLinearGradient(0, 0, 0, L.H);
    g.addColorStop(0, "#fff3c4"); g.addColorStop(1, "#ffe3ec");
    c.fillStyle = g; c.fillRect(0, 0, L.W, L.H);
    B.circle(c, 1246, -30, 120, "rgba(255,179,0,.35)");
    B.circle(c, -40, 820, 140, "rgba(0,191,165,.25)");
  }
  // Hold-to-flicker twist: button plus meter, always visible in play.
  // The beam drains while held and every find refills it.
  function sunbeamPill(c, state) {
    const b = gameButtons(state)[0];
    const active = state.sunbeamHeld && state.sunbeam > 0 && state.sunbeamCooldown <= 0;
    const cooling = state.sunbeamCooldown > 0;
    B.fillRR(c, b.x, b.y + 3, b.w, b.h, 17, "rgba(121,85,0,.25)");
    B.fillRR(c, b.x, b.y, b.w, b.h, 17, active ? "#ffb300" : cooling ? "#d7ccc8" : "#fff8e1");
    c.strokeStyle = active ? "#e65100" : "#d7a86e"; c.lineWidth = 3;
    B.rr(c, b.x, b.y, b.w, b.h, 17); c.stroke();
    B.circle(c, b.x + 20, b.y + 13, 9, "#ffb300");
    B.circle(c, b.x + 20, b.y + 13, 5, "#ffe873");
    B.text(c, cooling ? "SUNBEAM COOLING" : active ? "SUNBEAM ON" : "SUNBEAM (HOLD S)",
      b.x + 38, b.y + 13, 18, "#4e342e", "left");
    // Meter strip along the pill bottom, clear of the panel label pill.
    const trackX = b.x + 16, trackW = 214;
    B.fillRR(c, trackX, b.y + 24, trackW, 7, 3, "#e0e0e0");
    const frac = Math.max(0, Math.min(1, state.sunbeam / 100));
    if (frac > 0) {
      B.fillRR(c, trackX, b.y + 24, Math.max(10, trackW * frac), 7, 3,
        cooling ? "#bcaaa4" : "#ffb300");
    }
  }
  function topBar(c, state) {
    const scene = window.SD.scenes[state.sceneIndex];
    const total = scene.diffs.length;
    const found = state.found.size;
    B.text(c, "SPOT IT! SUNSHINE", 24, 38, 34, "#e65100", "left");
    B.text(c, scene.name + "  ·  " + scene.level +
      (state.mode === "story" ? "" : "  ·  " + window.SD.modes[state.mode].name),
      24, 78, 20, "#6d4c41", "left", 800);
    sunbeamPill(c, state);
    B.fillRR(c, 372, 14, 500, 92, 46, "#ffffff");
    c.strokeStyle = "#00a152"; c.lineWidth = 6; B.rr(c, 372, 14, 500, 92, 46); c.stroke();
    B.text(c, "FOUND " + found + " / " + total, 522, 52, 44, "#263238");
    B.text(c, (total - found) + " LEFT", 768, 52, 44, "#00a152");
    for (let i = 0; i < total; i++) {
      B.circle(c, 622 - (total - 1) * 17 + i * 34, 90, 10, state.found.has(i) ? "#00c853" : "#cfd8dc");
      if (state.found.has(i)) B.circle(c, 622 - (total - 1) * 17 + i * 34, 90, 4.5, "#ffffff");
    }
    const danger = state.mode !== "zen" && state.timeLeft <= 15 && state.screen === "play";
    B.fillRR(c, 892, 14, 168, 92, 26, danger ? "#e53935" : "#ffffff");
    c.strokeStyle = danger ? "#b71c1c" : "#d7a86e"; c.lineWidth = 4;
    B.rr(c, 892, 14, 168, 92, 26); c.stroke();
    B.text(c, state.mode === "zen" ? "ZEN" : window.SD.formatTime(state.timeLeft),
      976, 52, 44, danger ? "#ffffff" : "#263238");
    B.text(c, state.mode === "blitz" ? "+4s PER FIND" : "TIME", 976, 90, 16, danger ? "#ffcdd2" : "#8d6e63", "center", 800);
    B.fillRR(c, 1076, 14, 180, 92, 26, "#ffffff");
    c.strokeStyle = "#d7a86e"; c.lineWidth = 4; B.rr(c, 1076, 14, 180, 92, 26); c.stroke();
    B.text(c, String(state.score), 1166, 52, 44, "#e65100");
    B.text(c, "SCORE", 1166, 90, 16, "#8d6e63", "center", 800);
  }
  function footer(c, state) {
    B.text(c, state.message, 24, 724, 27, "#4e342e", "left", 900);
    B.text(c, "Click either picture  ·  Hold S / Sunbeam flickers the right picture  ·  H hint  ·  P pause  ·  R restart",
      24, 772, 19, "#8d6e63", "left", 700);
    window.SD.scenes.forEach((s, i) => {
      B.circle(c, 1170 + i * 30, 772, 11, i === state.sceneIndex ? "#e65100" : "#ffffff");
      B.text(c, String(i + 1), 1170 + i * 30, 773, 14, i === state.sceneIndex ? "#ffffff" : "#8d6e63");
    });
    for (const b of gameButtons(state)) {
      if (b.id !== "sunbeam") button(c, b, b.id === "hint" ? "warm" : "plain");
    }
  }
  function menu(c, state) {
    background(c);
    B.text(c, "SPOT IT! SUNSHINE", 640, 72, 82, "#e65100");
    B.text(c, "Two sunny pictures. Eight, nine, ten things changed. Find them all.", 640, 138, 30, "#6d4c41", "center", 800);
    for (const b of menuButtons()) {
      if (b.id.startsWith("mode:")) {
        const id = b.id.slice(5);
        const active = state.mode === id;
        B.fillRR(c, b.x, b.y + 5, b.w, b.h, 22, "rgba(121,85,0,.25)");
        B.fillRR(c, b.x, b.y, b.w, b.h, 22, active ? "#00a152" : "#ffffff");
        c.strokeStyle = active ? "#007a3d" : "#d7a86e"; c.lineWidth = 4;
        B.rr(c, b.x, b.y, b.w, b.h, 22); c.stroke();
        B.text(c, window.SD.modes[id].name.toUpperCase(), b.x + b.w / 2, b.y + 30, 34, active ? "#ffffff" : "#263238");
        B.text(c, window.SD.modes[id].blurb, b.x + b.w / 2, b.y + 64, 20, active ? "#c8e6c9" : "#8d6e63", "center", 700);
      } else {
        const i = Number(b.id.slice(6));
        const scene = window.SD.scenes[i];
        B.fillRR(c, b.x, b.y + 6, b.w, b.h, 24, "rgba(121,85,0,.25)");
        B.fillRR(c, b.x, b.y, b.w, b.h, 24, "#ffffff");
        c.save();
        B.rr(c, b.x + 12, b.y + 12, b.w - 24, 218, 16); c.clip();
        c.translate(b.x + 12, b.y + 12);
        c.scale((b.w - 24) / L.panelW, 218 / L.panelH);
        scene.paint(c, 0, L.panelW, L.panelH);
        c.restore();
        c.strokeStyle = "#d7a86e"; c.lineWidth = 3; B.rr(c, b.x, b.y, b.w, b.h, 24); c.stroke();
        B.fillRR(c, b.x + 18, b.y + 24, 202, 36, 18, scene.levelColor);
        B.text(c, scene.level + " · " + scene.diffs.length + " TO FIND",
          b.x + 119, b.y + 43, 15, "#ffffff");
        B.text(c, scene.name, b.x + b.w / 2, b.y + 262, scene.name.length > 16 ? 23 : 27, "#263238");
        B.text(c, scene.tag, b.x + b.w / 2, b.y + 294, 19, "#8d6e63", "center", 700);
        const stars = state.stars[scene.id] || 0;
        for (let s = 0; s < 3; s++) {
          B.star(c, b.x + 44 + s * 34, b.y + 328, 15, s < stars ? "#ffb300" : "#e0e0e0");
        }
        B.text(c, scene.diffs.length + " differences", b.x + b.w - 14, b.y + 328, 17, "#00a152", "right", 800);
      }
    }
    B.text(c, "Places get sneakier: Easy to Expert. Hold Sunbeam (S) to flicker the changed picture.",
      640, 722, 23, "#6d4c41", "center", 800);
    B.text(c, "Keyboard: 1-4 places  ·  arrows + Enter  ·  hold S Sunbeam  ·  H hint  ·  P pause  ·  M mute", 640, 758, 19, "#8d6e63", "center", 700);
  }
  function overlay(c, state) {
    c.fillStyle = "rgba(62,39,35,.48)"; c.fillRect(0, 0, L.W, L.H);
    const scene = window.SD.scenes[state.sceneIndex];
    if (state.screen === "pause") {
      B.fillRR(c, 390, 238, 500, 356, 30, "#ffffff");
      B.text(c, "PAUSED", 640, 318, 58, "#e65100");
      B.text(c, scene.name + " is waiting for you.", 640, 378, 25, "#6d4c41", "center", 800);
      for (const b of overlayButtons(state)) button(c, b, b.id === "resume" ? "primary" : "plain");
      return;
    }
    const win = state.screen === "win";
    B.fillRR(c, 332, 196, 616, 408, 32, "#ffffff");
    c.strokeStyle = win ? "#00a152" : "#e53935"; c.lineWidth = 7;
    B.rr(c, 332, 196, 616, 408, 32); c.stroke();
    B.text(c, win ? "ALL FOUND!" : "TIME'S UP", 640, 262, 64, win ? "#00a152" : "#e53935");
    B.text(c, win ? scene.name + " is back to normal." :
      (scene.diffs.length - state.found.size) + " differences are circled in orange.",
      640, 318, 26, "#6d4c41", "center", 800);
    if (win) {
      for (let s = 0; s < 3; s++) {
        B.star(c, 566 + s * 74, 382, 34, s < state.earnedStars ? "#ffb300" : "#e0e0e0");
      }
    }
    const stats = "Score " + state.score + "    Found " + state.found.size + "/" + scene.diffs.length +
      "    Misses " + state.misses + "    Hints " + state.hints;
    B.text(c, stats, 640, 452, 27, "#263238");
    B.text(c, win && state.misses === 0 && state.hints === 0 ? "Flawless eyes." :
      win ? "Sharp hunting." : "The orange rings show what hid from you.",
      640, 488, 22, "#8d6e63", "center", 800);
    for (const b of overlayButtons(state)) button(c, b, b.id === "next" ? "primary" : "plain");
  }
  function chainPill(c, state) {
    if (state.chain <= 1) return;
    B.fillRR(c, 588, 102, 104, 27, 13, "#ec407a");
    c.strokeStyle = "#ffffff"; c.lineWidth = 3; B.rr(c, 588, 102, 104, 27, 13); c.stroke();
    B.text(c, "CHAIN x" + state.chain, 640, 116, 16, "#ffffff");
  }
  return { background, topBar, footer, menu, overlay, chainPill, gameButtons, menuButtons, overlayButtons };
})();
