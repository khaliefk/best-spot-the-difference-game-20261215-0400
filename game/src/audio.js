// Synthesized sound effects with WebAudio. No audio files: every chime,
// buzz and arpeggio is a few oscillators scheduled on the fly. The context
// is created lazily on the first user gesture, as browsers require.

export class SoundBank {
  constructor() {
    this.context = null;
    this.muted = false;
  }

  ensureContext() {
    if (!this.context) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      this.context = new AudioCtor();
      this.master = this.context.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(this.context.destination);
    }
    if (this.context.state === 'suspended') this.context.resume();
    return this.context;
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  tone({ freq, endFreq = null, delay = 0, duration = 0.18, type = 'sine', gain = 0.22 }) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
    amp.gain.setValueAtTime(0, start);
    amp.gain.linearRampToValueAtTime(gain, start + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(amp).connect(this.master);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  // A found difference chimes higher with each step of the streak, so a
  // run of quick finds literally climbs a scale.
  playFound(streak) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
    const note = scale[Math.min(streak, scale.length - 1)];
    this.tone({ freq: note, duration: 0.32, type: 'triangle', gain: 0.3 });
    this.tone({ freq: note * 2, duration: 0.22, type: 'sine', gain: 0.12 });
    this.tone({ freq: note * 1.5, delay: 0.05, duration: 0.26, type: 'sine', gain: 0.1 });
  }

  playWrong() {
    this.tone({ freq: 196, endFreq: 130, duration: 0.24, type: 'sawtooth', gain: 0.07 });
    this.tone({ freq: 98, endFreq: 82, duration: 0.24, type: 'triangle', gain: 0.12 });
  }

  playHint() {
    this.tone({ freq: 880, endFreq: 1320, duration: 0.3, type: 'sine', gain: 0.14 });
    this.tone({ freq: 1760, delay: 0.1, duration: 0.24, type: 'sine', gain: 0.07 });
  }

  playClick() {
    this.tone({ freq: 660, endFreq: 520, duration: 0.07, type: 'triangle', gain: 0.12 });
  }

  playLevelComplete() {
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((freq, i) => {
      this.tone({ freq, delay: i * 0.11, duration: 0.42, type: 'triangle', gain: 0.24 });
    });
    this.tone({ freq: 261.63, delay: 0.44, duration: 0.7, type: 'sine', gain: 0.14 });
  }

  playGameOver() {
    [392, 329.63, 261.63, 196].forEach((freq, i) => {
      this.tone({ freq, delay: i * 0.16, duration: 0.4, type: 'triangle', gain: 0.2 });
    });
  }

  playTick() {
    this.tone({ freq: 1180, duration: 0.05, type: 'square', gain: 0.045 });
  }
}
