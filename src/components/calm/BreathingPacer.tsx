import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { playSoftChime, warmUpAudio, type ChimeKind } from '../../utils/audio';

interface Phase {
  label: string;
  cue: string;
  seconds: number;
  scale: number;
  chime: ChimeKind;
}

interface BreathPattern {
  id: 'box' | '478' | 'cyclic';
  name: string;
  ratio: string;
  note: string;
  phases: Phase[];
}

const PATTERNS: BreathPattern[] = [
  {
    id: 'box',
    name: 'Box Breathing',
    ratio: '4-4-4-4',
    note: 'Balances alertness and calm when focus feels scattered.',
    phases: [
      { label: 'Inhale', cue: 'Breathe softly through your nose', seconds: 4, scale: 1.24, chime: 'inhale' },
      { label: 'Hold', cue: 'Rest gently at the top', seconds: 4, scale: 1.24, chime: 'hold' },
      { label: 'Exhale', cue: 'Slow release through nose or mouth', seconds: 4, scale: 0.78, chime: 'exhale' },
      { label: 'Hold', cue: 'Quiet stillness at the bottom', seconds: 4, scale: 0.78, chime: 'hold' },
    ],
  },
  {
    id: '478',
    name: '4-7-8 Relax',
    ratio: '4-7-8',
    note: 'Extended exhale helps downshift a wired evening nervous system.',
    phases: [
      { label: 'Inhale', cue: 'Quiet inhale through your nose', seconds: 4, scale: 1.26, chime: 'inhale' },
      { label: 'Hold', cue: 'Soften jaw and shoulders', seconds: 7, scale: 1.26, chime: 'hold' },
      { label: 'Exhale', cue: 'Long, unhurried whoosh out', seconds: 8, scale: 0.76, chime: 'exhale' },
    ],
  },
  {
    id: 'cyclic',
    name: 'Cyclic Sighing',
    ratio: '3-1.5-6',
    note: 'Physiological sigh (Balban et al., 2023) rapidly lowers stress arousal.',
    phases: [
      { label: 'Inhale', cue: 'Deep nose breath (~80% full)', seconds: 3, scale: 1.12, chime: 'inhale' },
      { label: 'Top-Up', cue: 'One short extra sip of air', seconds: 1.5, scale: 1.28, chime: 'hold' },
      { label: 'Exhale', cue: 'Slow, extended sigh all the way out', seconds: 6, scale: 0.76, chime: 'exhale' },
    ],
  },
];

export function BreathingPacer() {
  const [patternId, setPatternId] = useState<BreathPattern['id']>('cyclic');
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [elapsedInPhase, setElapsedInPhase] = useState(0);
  const [cycles, setCycles] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const pattern = PATTERNS.find((p) => p.id === patternId) ?? PATTERNS[0];
  const currentPhase = pattern.phases[phaseIdx] ?? pattern.phases[0];

  const soundRef = useRef(soundEnabled);
  soundRef.current = soundEnabled;

  const phaseIdxRef = useRef(phaseIdx);
  phaseIdxRef.current = phaseIdx;

  const elapsedRef = useRef(elapsedInPhase);
  elapsedRef.current = elapsedInPhase;

  const patternRef = useRef(pattern);
  patternRef.current = pattern;

  useEffect(() => {
    if (!running) return;

    const timer = window.setInterval(() => {
      const p = patternRef.current;
      const idx = phaseIdxRef.current;
      const cur = p.phases[idx];
      const nextElapsed = Number((elapsedRef.current + 0.1).toFixed(2));

      if (nextElapsed >= cur.seconds) {
        const nextIdx = (idx + 1) % p.phases.length;
        const nextPhase = p.phases[nextIdx];
        if (nextIdx === 0) {
          setCycles((c) => c + 1);
        }
        phaseIdxRef.current = nextIdx;
        elapsedRef.current = 0;
        setPhaseIdx(nextIdx);
        setElapsedInPhase(0);
        if (soundRef.current) {
          playSoftChime(nextPhase.chime);
        }
      } else {
        elapsedRef.current = nextElapsed;
        setElapsedInPhase(nextElapsed);
      }
    }, 100);

    return () => {
      window.clearInterval(timer);
    };
  }, [running]);

  const handleSelectPattern = (id: BreathPattern['id']) => {
    setRunning(false);
    setPatternId(id);
    setPhaseIdx(0);
    setElapsedInPhase(0);
    phaseIdxRef.current = 0;
    elapsedRef.current = 0;
  };

  const handleToggleRun = () => {
    if (!running) {
      if (soundEnabled) {
        warmUpAudio();
        playSoftChime(currentPhase.chime);
      }
      setRunning(true);
    } else {
      setRunning(false);
    }
  };

  const handleReset = () => {
    setRunning(false);
    setPhaseIdx(0);
    setElapsedInPhase(0);
    setCycles(0);
    phaseIdxRef.current = 0;
    elapsedRef.current = 0;
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    if (next) {
      warmUpAudio();
      playSoftChime('inhale');
    }
    setSoundEnabled(next);
  };

  const remaining = Math.max(0, currentPhase.seconds - elapsedInPhase);
  const orbScale = running ? currentPhase.scale : 0.92;

  return (
    <section className="rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold tracking-tight text-main">Guided Breathing Pacer</h2>
            <svg viewBox="0 0 28 28" className="h-5 w-5 text-sage/70" fill="none" aria-hidden="true">
              <circle cx="14" cy="14" r="10.5" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="14" cy="14" r="6.5" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="14" cy="14" r="2.5" fill="currentColor" />
            </svg>
          </div>
          <p className="mt-0.5 text-sm text-muted">{pattern.note}</p>
        </div>

        <button
          type="button"
          onClick={handleToggleSound}
          className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
            soundEnabled
              ? 'border-sage/40 bg-subtle text-sage'
              : 'border-line bg-card text-muted hover:bg-subtle hover:text-main'
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{soundEnabled ? 'Soft chime on' : 'Soft chime off'}</span>
        </button>
      </div>

      {/* Pattern selector */}
      <div className="mb-6 grid grid-cols-3 gap-2">
        {PATTERNS.map((p) => {
          const active = p.id === patternId;
          return (
            <motion.button
              key={p.id}
              type="button"
              onClick={() => handleSelectPattern(p.id)}
              whileTap={{ scale: 0.98 }}
              className={`rounded-2xl border px-2.5 py-2.5 text-left transition-colors sm:px-3.5 ${
                active
                  ? 'border-sage bg-subtle text-main'
                  : 'border-line bg-app/60 text-muted hover:bg-subtle/60 hover:text-main'
              }`}
            >
              <div className="text-xs font-semibold sm:text-sm">{p.name}</div>
              <div className="tabular-nums mt-0.5 text-[11px] text-muted">{p.ratio}</div>
            </motion.button>
          );
        })}
      </div>

      {/* Breathing Orb */}
      <div className="flex flex-col items-center justify-center py-6">
        <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
          <svg
            viewBox="0 0 220 220"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <circle
              cx="110"
              cy="110"
              r="98"
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            {[0, 1, 2].map((ring) => (
              <motion.circle
                key={ring}
                cx="110"
                cy="110"
                r="66"
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth="1"
                animate={
                  running
                    ? { scale: [0.72, 1.34], opacity: [0.34, 0] }
                    : { scale: 1, opacity: 0 }
                }
                transition={
                  running
                    ? {
                        duration: Math.max(2, currentPhase.seconds * 1.2),
                        delay: ring * 0.62,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }
                    : { duration: 0.3 }
                }
                style={{ transformOrigin: 'center' }}
              />
            ))}
          </svg>

          <motion.div
            animate={{ scale: orbScale * 1.08, opacity: running ? 0.25 : 0.14 }}
            transition={{
              duration: running ? currentPhase.seconds : 0.5,
              ease: 'easeInOut',
            }}
            className="absolute h-40 w-40 rounded-full bg-sage"
          />

          <motion.div
            animate={{ scale: orbScale }}
            transition={{
              duration: running ? currentPhase.seconds : 0.5,
              ease: 'easeInOut',
            }}
            className="flex h-36 w-36 flex-col items-center justify-center rounded-full border border-sage/30 bg-subtle shadow-soft"
          >
            <span className="text-sm font-semibold tracking-wide text-sage">
              {running ? currentPhase.label : 'Ready'}
            </span>
            <span className="tabular-nums mt-1 text-3xl font-semibold text-main">
              {remaining.toFixed(1)}s
            </span>
          </motion.div>
        </div>

        <p className="mt-2 min-h-[1.5rem] text-center text-sm text-muted">
          {running ? currentPhase.cue : 'Press start when you are ready for a slow cycle.'}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <motion.button
            type="button"
            onClick={handleToggleRun}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-xl bg-sage px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
          >
            {running ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Start</span>
              </>
            )}
          </motion.button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-medium text-main transition-colors hover:bg-subtle"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div className="tabular-nums mt-4 rounded-full bg-subtle px-3.5 py-1 text-xs font-medium text-muted">
          Cycles completed: <strong className="text-main">{cycles}</strong>
        </div>
      </div>
    </section>
  );
}
