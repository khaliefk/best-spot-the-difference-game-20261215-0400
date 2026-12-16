// Synthesized WebAudio sounds: find chimes climb, wrong taps thud,
// hints sparkle, wins fanfare. No audio files, no network.
window.SD.audio = (() => {
  let ctx = null;
  let muted = false;
  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(freq, at, dur, type, gain) {
    if (muted || !ensure()) return;
    const t = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain || 0.16, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  }
  return {
    unlock() { ensure(); },
    toggleMute() { muted = !muted; return muted; },
    isMuted() { return muted; },
    find(chain) {
      const base = 523 * Math.pow(1.122, Math.min(chain || 0, 7));
      tone(base, 0, 0.16, "triangle", 0.2);
      tone(base * 1.5, 0.07, 0.22, "triangle", 0.18);
    },
    wrong() { tone(160, 0, 0.22, "sawtooth", 0.1); tone(110, 0.05, 0.26, "sawtooth", 0.09); },
    hint() { tone(1318, 0, 0.14, "sine", 0.14); tone(1760, 0.1, 0.2, "sine", 0.12); },
    click() { tone(700, 0, 0.07, "triangle", 0.1); },
    win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.34, "triangle", 0.2)); },
    lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.32, "triangle", 0.16)); },
  };
})();
