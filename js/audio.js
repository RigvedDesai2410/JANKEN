/**
 * CLASSIC ANIME SOUND SYNTHESIZER (Web Audio API)
 * Taiko drums, woodblock clacks, wind-slash whooshes, and brass-style victory fanfare.
 * Zero external audio files required — 100% reliable and CORS-free.
 */

class SoundController {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  initContext() {
    try {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    } catch (e) {
      this.ctx = null;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playHover() {
    try {
      if (this.muted) return;
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;

      // Crisp wooden clack
      osc.type = 'sine';
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(920, now + 0.035);

      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.04);
    } catch (e) {}
  }

  playSelect() {
    try {
      if (this.muted) return;
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Warm anime parchment/wood snap
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(493.88, now);
      osc.frequency.setValueAtTime(659.25, now + 0.045);

      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.13);
    } catch (e) {}
  }

  playShake(count = 1) {
    try {
      if (this.muted) return;
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;

      // Deep Taiko drum body thump + rising tension pitch
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const baseFreq = 115 + (count * 28);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * 1.6, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.72, now + 0.19);

      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.22);

      // Subtle rim/whoosh accent
      this.playWindWhoosh(now, 0.14, 550 + count * 180, 0.06);
    } catch (e) {}
  }

  playThrow() {
    try {
      if (this.muted) return;
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      // Dramatic anime gale / punch sweep
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.26);

      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);

      this.playWindWhoosh(now, 0.24, 1600, 0.13);
    } catch (e) {}
  }

  playWindWhoosh(startTime, duration, cutoffFreq, peakGain) {
    try {
      if (!this.ctx) return;
      const bufferSize = Math.floor(this.ctx.sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(1.4, startTime);
      filter.frequency.setValueAtTime(cutoffFreq * 0.5, startTime);
      filter.frequency.exponentialRampToValueAtTime(cutoffFreq, startTime + duration * 0.45);
      filter.frequency.exponentialRampToValueAtTime(220, startTime + duration);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(peakGain, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noise.start(startTime);
      noise.stop(startTime + duration);
    } catch (e) {}
  }

  playClash() {
    try {
      if (this.muted) return;
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.18);

      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    } catch (e) {}
  }

  playVictory() {
    try {
      if (this.muted) return;
      this.initContext();
      if (!this.ctx) return;

      // Classic shonen adventure brass-style chord fanfare (G4 -> B4 -> D5 -> G5)
      const notes = [
        { f: 392.00, d: 0.11 },
        { f: 493.88, d: 0.11 },
        { f: 587.33, d: 0.11 },
        { f: 783.99, d: 0.38 }
      ];

      let time = this.ctx.currentTime + 0.04;
      notes.forEach((note) => {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(note.f, time);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1900, time);
        filter.frequency.exponentialRampToValueAtTime(900, time + note.d);

        gain.gain.setValueAtTime(0.12, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + note.d);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(time);
        osc.stop(time + note.d);

        time += note.d * 0.88;
      });
    } catch (e) {}
  }

  playDraw() {
    try {
      if (this.muted) return;
      this.initContext();
      if (!this.ctx) return;

      const notes = [
        { f: 440, d: 0.14 },
        { f: 440, d: 0.26 }
      ];

      let time = this.ctx.currentTime + 0.04;
      notes.forEach((note) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note.f, time);

        gain.gain.setValueAtTime(0.14, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + note.d);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(time);
        osc.stop(time + note.d);

        time += note.d * 0.82;
      });
    } catch (e) {}
  }

  playTryAgain() {
    try {
      if (this.muted) return;
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime + 0.04;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(293.66, now);
      osc.frequency.exponentialRampToValueAtTime(196.00, now + 0.24);

      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.26);
    } catch (e) {}
  }
}

window.sounds = new SoundController();

// Android & Mobile Touch Unlocker
if (typeof window !== 'undefined') {
  const unlockMobileAudio = () => {
    if (window.sounds) {
      window.sounds.initContext();
    }
    window.removeEventListener('touchstart', unlockMobileAudio);
    window.removeEventListener('touchend', unlockMobileAudio);
    window.removeEventListener('pointerdown', unlockMobileAudio);
  };
  window.addEventListener('touchstart', unlockMobileAudio, { passive: true });
  window.addEventListener('touchend', unlockMobileAudio, { passive: true });
  window.addEventListener('pointerdown', unlockMobileAudio, { passive: true });
}
