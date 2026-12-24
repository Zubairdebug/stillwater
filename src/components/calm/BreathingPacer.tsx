import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { playSoftChime, warmUpAudio, type ChimeKind } from '../../utils/audio';
import { Panel, Tick, TimerButtons } from '../ui/kit';
import { Vessel } from '../ui/Vessel';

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

/** `bare` drops the panel and notes, for the quick-breathe dialog. */
export function BreathingPacer({ bare = false }: { bare?: boolean }) {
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
  const level = !running ? 0.42 : currentPhase.scale > 1.2 ? 0.94 : currentPhase.scale > 1 ? 0.72 : 0.08;

  const pacer = (
    <div className="flex flex-col items-center text-center">
      <Vessel level={level} seconds={running ? currentPhase.seconds : 0.8}>
        <span className="serif block text-[34px] leading-none tracking-[-0.02em]">
          {running ? currentPhase.label : 'Ready'}
        </span>
        <span className="mono mt-2 block text-[15px]">{remaining.toFixed(1)}s</span>
      </Vessel>
      <p className="mt-9 min-h-[3rem] max-w-[32ch] text-soft">
        {running ? currentPhase.cue : 'Press start and let the water set the pace.'}
      </p>
    </div>
  );

  const controls = (
    <div className={bare ? 'mt-2 grid justify-items-center gap-6' : 'grid gap-8'}>
      <div role="group" aria-label="Breathing pattern" className="w-full">
        {PATTERNS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`row items-center ${bare ? '!py-3' : ''}`}
            aria-pressed={p.id === patternId}
            onClick={() => handleSelectPattern(p.id)}
          >
            <Tick on={p.id === patternId} />
            <span className="min-w-0 flex-1">
              <span className={`serif block leading-tight ${bare ? 'text-xl' : 'text-[26px] tracking-[-0.015em]'}`}>
                {p.name}
              </span>
              {!bare && <span className="mt-1 block text-sm text-soft">{p.note}</span>}
            </span>
            <span className="mono whitespace-nowrap text-soft">{p.ratio}</span>
          </button>
        ))}
      </div>
      <div className={`flex flex-wrap items-center gap-2.5 ${bare ? 'justify-center' : ''}`}>
        <TimerButtons running={running} startLabel="Start" onToggle={handleToggleRun} onReset={handleReset} />
        <button type="button" className="btn btn-glass" aria-pressed={soundEnabled} onClick={handleToggleSound}>
          {soundEnabled ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
          <span>{soundEnabled ? 'Chime on' : 'Chime off'}</span>
        </button>
      </div>
      {!bare && (
        <p className="mono text-soft">
          {cycles} {cycles === 1 ? 'cycle' : 'cycles'} completed
        </p>
      )}
    </div>
  );

  if (bare) {
    return (
      <>
        <div className="py-7">{pacer}</div>
        {controls}
      </>
    );
  }

  return (
    <Panel title="Breathing pacer" sub="The water rises as you breathe in and settles as you breathe out.">
      <div className="split">
        {pacer}
        {controls}
      </div>
    </Panel>
  );
}
