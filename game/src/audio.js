/**
 * Zero-dependency Web Audio escapement & chime synthesizer.
 * Gracefully no-ops when muted or when AudioContext is unavailable (e.g. headless tests).
 */
export function createAudioEngine() {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      try {
        ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'triangle', volume = 0.12, delay = 0, slideTo = null) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    setMuted(nextMuted) {
      muted = Boolean(nextMuted);
    },
    isMuted() {
      return muted;
    },
    playFindChime(streak = 1) {
      const pitchBoost = Math.min(streak - 1, 6) * 44;
      playTone(523.25 + pitchBoost, 0.16, 'triangle', 0.14, 0);
      playTone(659.25 + pitchBoost, 0.22, 'sine', 0.12, 0.06);
      playTone(783.99 + pitchBoost, 0.28, 'sine', 0.09, 0.12);
    },
    playMistakeThud() {
      playTone(170, 0.19, 'sawtooth', 0.1, 0, 92);
      playTone(125, 0.22, 'triangle', 0.11, 0.04, 76);
    },
    playHintPing() {
      playTone(880, 0.24, 'sine', 0.1, 0);
      playTone(1174.66, 0.34, 'sine', 0.08, 0.09);
    },
    playLoupeClick(active) {
      playTone(active ? 640 : 460, 0.06, 'triangle', 0.07, 0, active ? 790 : 370);
    },
    playUrgentTick() {
      playTone(1120, 0.035, 'square', 0.035, 0, 880);
    },
    playPlateFanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, 0.34, 'triangle', 0.12, idx * 0.09);
      });
    },
  };
}
