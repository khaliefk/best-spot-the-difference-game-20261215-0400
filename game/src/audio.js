// Synthesized chimes. No audio files, nothing to load.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function tone(freq, at, dur, type = "sine", gain = 0.16) {
  if (muted) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    const start = ctx.currentTime + at;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.exponentialRampToValueAtTime(gain, start + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.05);
  } catch { /* sound is decoration; never break the game for it */ }
}

// Each find in a chain climbs one rung of a pentatonic ladder.
const LADDER = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98];
export function chimeFind(chain) {
  const base = LADDER[Math.min(chain, LADDER.length - 1)];
  tone(base, 0, 0.32, "sine", 0.18);
  tone(base * 2, 0.02, 0.22, "triangle", 0.07);
}
export function buzzWrong() {
  tone(164.81, 0, 0.22, "square", 0.06);
  tone(155.56, 0.05, 0.26, "square", 0.06);
}
export function chimeHint() {
  tone(987.77, 0, 0.3, "sine", 0.1);
  tone(1318.51, 0.12, 0.34, "sine", 0.1);
}
export function fanfareWin() {
  [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) => tone(f, i * 0.11, 0.5, "triangle", 0.16));
}
export function tickLow() { tone(1174.66, 0, 0.08, "sine", 0.07); }
