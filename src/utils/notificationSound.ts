// Pure Web Audio API luxury crystalline notification chime (0 KB audio assets, zero latency)
let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  return sharedAudioCtx;
}

/**
 * Unlock AudioContext during any user gesture (e.g. clicking Skip, tapping, or sound button).
 */
export function unlockNotificationAudio(): boolean {
  const ctx = getAudioContext();
  if (!ctx) return false;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx.state === 'running';
}

/**
 * Plays a refined luxury crystalline glass chime inspired by iOS notifications.
 * Returns true if audio played, false if blocked by browser autoplay policy.
 */
export function playNotificationChime(variant: 'primary' | 'secondary' = 'primary'): boolean {
  const ctx = getAudioContext();
  if (!ctx) return false;

  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  if (ctx.state !== 'running') {
    return false;
  }

  const now = ctx.currentTime;
  // Soft harmonic two-tone crystal bell intervals (E6 -> B6 for primary, G#6 -> E7 for secondary)
  const notes =
    variant === 'primary'
      ? [
          { freq: 1318.51, start: 0, dur: 0.36, gain: 0.085 },
          { freq: 1975.53, start: 0.085, dur: 0.48, gain: 0.072 },
        ]
      : [
          { freq: 1567.98, start: 0, dur: 0.32, gain: 0.065 },
          { freq: 2349.32, start: 0.075, dur: 0.42, gain: 0.055 },
        ];

  for (const n of notes) {
    const t0 = now + n.start;

    // Fundamental pure sine bell
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(n.freq, t0);

    env.gain.setValueAtTime(0.0001, t0);
    env.gain.exponentialRampToValueAtTime(n.gain, t0 + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + n.dur);

    osc.connect(env);
    env.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + n.dur + 0.02);

    // Subtle glass harmonic shimmer (2x overtone, ultra-quiet)
    const shimmer = ctx.createOscillator();
    const shimmerEnv = ctx.createGain();
    shimmer.type = 'triangle';
    shimmer.frequency.setValueAtTime(n.freq * 2, t0);

    shimmerEnv.gain.setValueAtTime(0.0001, t0);
    shimmerEnv.gain.exponentialRampToValueAtTime(n.gain * 0.18, t0 + 0.008);
    shimmerEnv.gain.exponentialRampToValueAtTime(0.0001, t0 + n.dur * 0.55);

    shimmer.connect(shimmerEnv);
    shimmerEnv.connect(ctx.destination);
    shimmer.start(t0);
    shimmer.stop(t0 + n.dur * 0.6);
  }

  return true;
}
