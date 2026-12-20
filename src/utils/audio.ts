export type ChimeKind = 'inhale' | 'hold' | 'exhale' | 'complete';

let audioCtx: AudioContext | null = null;

function getOrCreateAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {
      // Ignore autoplay blocks if called outside a gesture
    });
  }
  return audioCtx;
}

/**
 * Play a gentle low-volume sine/triangle chime synthesized via Web Audio API.
 * Strictly initialized lazily after a user gesture.
 */
export function playSoftChime(kind: ChimeKind = 'inhale'): void {
  try {
    const ctx = getOrCreateAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqMap: Record<ChimeKind, number> = {
      inhale: 432,
      hold: 396,
      exhale: 330,
      complete: 528,
    };

    const baseFreq = freqMap[kind];
    const duration = kind === 'complete' ? 1.8 : 1.15;

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const masterGain = ctx.createGain();
    const harmonicGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(baseFreq * 2, now);
    harmonicGain.gain.setValueAtTime(0.18, now);

    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.075, now + 0.08);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(masterGain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration + 0.05);
  } catch {
    // Gracefully stay silent on restricted devices
  }
}

export function warmUpAudio(): void {
  getOrCreateAudioContext();
}
