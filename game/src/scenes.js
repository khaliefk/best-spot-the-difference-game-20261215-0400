// Scene order, mode rules and panel geometry shared by HUD and input.
window.SD.layout = {
  W: 1280, H: 800,
  panelW: 610, panelH: 545, panelY: 128,
  leftX: 20, rightX: 650,
};
window.SD.modes = {
  story: { name: "Story", blurb: "Easy to Expert, stars to earn", wrongSeconds: 5 },
  blitz: { name: "Blitz", blurb: "60 seconds, every find buys 4 more", wrongSeconds: 5 },
  zen: { name: "Zen", blurb: "No clock, just pictures", wrongSeconds: 0 },
};
window.SD.sceneOrder = ["picnic", "beach", "snow", "farm"];
window.SD.scenes.sort((a, b) =>
  window.SD.sceneOrder.indexOf(a.id) - window.SD.sceneOrder.indexOf(b.id));
window.SD.formatTime = (seconds) => {
  const s = Math.max(0, Math.ceil(seconds));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
};
