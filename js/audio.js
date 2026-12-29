// Lightweight procedural Web Audio synthesizer for Glacier Chronograph
(function () {
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.lastTick = 0;
    }

    unlock() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    toggleMute() {
      this.muted = !this.muted;
      return this.muted;
    }

    _tone(freq, endFreq, duration, type = "sine", volume = 0.12) {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq && endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    jump() {
      this._tone(280, 520, 0.14, "triangle", 0.1);
    }

    land() {
      this._tone(140, 75, 0.08, "sine", 0.07);
    }

    shard() {
      this._tone(587.33, 880, 0.16, "sine", 0.13);
      setTimeout(() => this._tone(880, 1174.66, 0.24, "triangle", 0.1), 55);
    }

    chronoOn() {
      this._tone(420, 190, 0.22, "sine", 0.1);
    }

    chronoTick(nowMs) {
      if (nowMs - this.lastTick < 420) return;
      this.lastTick = nowMs;
      this._tone(960, 620, 0.045, "triangle", 0.04);
    }

    rewind() {
      this._tone(260, 440, 0.09, "sine", 0.045);
    }

    crack() {
      this._tone(190, 110, 0.1, "sawtooth", 0.05);
    }

    hurt() {
      this._tone(220, 95, 0.26, "sawtooth", 0.12);
    }

    portal() {
      const notes = [392, 493.88, 587.33, 783.99];
      notes.forEach((n, i) => {
        setTimeout(() => this._tone(n, n * 1.02, 0.35, "sine", 0.1), i * 70);
      });
    }
  }

  window.SoundEngine = SoundEngine;
})();
