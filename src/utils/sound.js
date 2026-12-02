// Gentle Web Audio API synthesizer optimized for Android Chrome lifecycle & touch gestures

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.musicEnabled = true;
    this.sfxEnabled = true;
    this.musicLoopTimer = null;
    this.isMusicPlaying = false;
    this.lifecycleBound = false;
  }

  bindVisibilityLifecycle() {
    if (this.lifecycleBound || typeof document === 'undefined') return;
    this.lifecycleBound = true;

    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;

      if (document.hidden) {
        // Pause scheduling & audio when Android tabs switch or screen locks
        if (this.musicLoopTimer) {
          clearTimeout(this.musicLoopTimer);
          this.musicLoopTimer = null;
        }
        if (this.ctx.state === 'running') {
          this.ctx.suspend().catch(() => {});
        }
      } else if (this.musicEnabled && this.isMusicPlaying) {
        this.ctx
          .resume()
          .then(() => {
            if (!document.hidden && this.isMusicPlaying && !this.musicLoopTimer) {
              this.scheduleNextLoop();
            }
          })
          .catch(() => {});
      }
    });
  }

  init() {
    this.bindVisibilityLifecycle();
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicEnabled ? 0.12 : 0;
      this.musicGain.connect(this.ctx.destination);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxEnabled ? 0.18 : 0;
      this.sfxGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  playTone(freq, startTime, duration, type = 'sine', targetGain = null, volume = 0.25) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(volume, startTime + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    env.connect(targetGain || this.sfxGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  scheduleNextLoop() {
    if (!this.isMusicPlaying || !this.ctx || (typeof document !== 'undefined' && document.hidden)) {
      return;
    }
    if (this.musicLoopTimer) {
      clearTimeout(this.musicLoopTimer);
      this.musicLoopTimer = null;
    }

    // Warm dreamy arpeggio progression (Fmaj7 - Dm7 - Bbmaj7 - C7)
    const progression = [
      [349.23, 440.0, 523.25, 659.25, 523.25, 440.0],
      [293.66, 349.23, 440.0, 523.25, 440.0, 349.23],
      [233.08, 293.66, 349.23, 440.0, 349.23, 293.66],
      [261.63, 329.63, 392.0, 466.16, 392.0, 329.63],
    ];

    const stepDur = 0.65;
    const loopDur = progression.length * 6 * stepDur;
    let t = this.ctx.currentTime + 0.1;

    progression.forEach((chord) => {
      this.playTone(chord[0] / 2, t, stepDur * 5.8, 'sine', this.musicGain, 0.16);
      chord.forEach((freq) => {
        this.playTone(freq, t, stepDur * 1.6, 'triangle', this.musicGain, 0.14);
        t += stepDur;
      });
    });

    this.musicLoopTimer = setTimeout(() => {
      this.musicLoopTimer = null;
      this.scheduleNextLoop();
    }, loopDur * 1000 - 150);
  }

  // Gentle music-box waltz / lullaby loop
  startMusic() {
    if (!this.init()) return;
    if (this.isMusicPlaying) return;
    this.isMusicPlaying = true;
    this.scheduleNextLoop();
  }

  toggleMusic() {
    this.init();
    this.musicEnabled = !this.musicEnabled;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(this.musicEnabled ? 0.12 : 0, this.ctx.currentTime, 0.08);
    }
    if (this.musicEnabled && !this.isMusicPlaying) {
      this.startMusic();
    }
    return this.musicEnabled;
  }

  toggleSfx() {
    this.init();
    this.sfxEnabled = !this.sfxEnabled;
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(this.sfxEnabled ? 0.18 : 0, this.ctx.currentTime, 0.05);
    }
    return this.sfxEnabled;
  }

  // Subtle interaction sounds
  playEnvelopeOpen() {
    if (!this.sfxEnabled || !this.init()) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, now + i * 0.09, 0.7, 'sine', this.sfxGain, 0.18);
    });
  }

  playCandleBlow() {
    if (!this.sfxEnabled || !this.init()) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.25);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 800;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.25;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start();
  }

  playCelebrationChime() {
    if (!this.sfxEnabled || !this.init()) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((f, i) => {
      this.playTone(f, now + i * 0.08, 0.9, 'triangle', this.sfxGain, 0.2);
    });
  }

  playCardFlip() {
    if (!this.sfxEnabled || !this.init()) return;
    const now = this.ctx.currentTime;
    this.playTone(659.25, now, 0.18, 'sine', this.sfxGain, 0.12);
    this.playTone(880.0, now + 0.06, 0.25, 'sine', this.sfxGain, 0.1);
  }

  playStarTwinkle() {
    if (!this.sfxEnabled || !this.init()) return;
    const now = this.ctx.currentTime;
    [880, 1174.66, 1318.51].forEach((f, i) => {
      this.playTone(f, now + i * 0.07, 0.55, 'sine', this.sfxGain, 0.14);
    });
  }
}

export const soundEngine = new SoundEngine();
