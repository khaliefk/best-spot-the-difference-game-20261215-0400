// Synthesized WebAudio: no assets. Finds climb a pentatonic ladder with the
// streak, misses thud low, hints shimmer, wins arpeggiate.
let ctx = null;
let muted = false;
export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type, gain, when = 0, slideTo = 0) {
  if (muted) return;
  const a = ac(); if (!a) return;
  const t0 = a.currentTime + when;
  const osc = a.createOscillator(); const g = a.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.05);
}
const LADDER = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760];
export function sndFind(streak) {
  const f = LADDER[Math.min(streak, LADDER.length - 1)];
  tone(f, 0.32, 'sine', 0.16); tone(f * 2, 0.18, 'triangle', 0.05, 0.02);
}
export function sndMiss() { tone(146.83, 0.22, 'triangle', 0.14, 0, 98); }
export function sndHint() { tone(1318.51, 0.4, 'sine', 0.07); tone(1975.53, 0.5, 'sine', 0.05, 0.09); }
export function sndTick() { tone(1046.5, 0.06, 'square', 0.03); }
export function sndWin() { [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) => tone(f, 0.55, 'triangle', 0.13, i * 0.11)); }
export function sndLose() { [392, 329.63, 261.63].forEach((f, i) => tone(f, 0.5, 'triangle', 0.11, i * 0.16)); }
export function sndClick() { tone(740, 0.07, 'triangle', 0.06); }
