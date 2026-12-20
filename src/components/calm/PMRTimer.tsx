import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { PMR_GROUPS } from '../../data/cortisolHabits';
import { playSoftChime } from '../../utils/audio';

const TENSE_SECONDS = 5;
const RELEASE_SECONDS = 10;

export function PMRTimer() {
  const [groupIdx, setGroupIdx] = useState(0);
  const [phase, setPhase] = useState<'tense' | 'release'>('tense');
  const [secondsLeft, setSecondsLeft] = useState(TENSE_SECONDS);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);

  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const groupRef = useRef(groupIdx);
  groupRef.current = groupIdx;

  useEffect(() => {
    if (!running) return;

    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;

        if (phaseRef.current === 'tense') {
          phaseRef.current = 'release';
          setPhase('release');
          playSoftChime('exhale');
          return RELEASE_SECONDS;
        }

        // Move to next group or complete
        if (groupRef.current < PMR_GROUPS.length - 1) {
          const nextGroup = groupRef.current + 1;
          groupRef.current = nextGroup;
          setGroupIdx(nextGroup);
          phaseRef.current = 'tense';
          setPhase('tense');
          playSoftChime('inhale');
          return TENSE_SECONDS;
        }

        setRunning(false);
        setCompleted(true);
        playSoftChime('complete');
        return 0;
      });
    }, 1000);

    return () => {
      window.clearInterval(id);
    };
  }, [running]);

  const activeGroup = PMR_GROUPS[groupIdx];
  const totalStepDuration = PMR_GROUPS.length * (TENSE_SECONDS + RELEASE_SECONDS);
  const elapsedSteps =
    groupIdx * (TENSE_SECONDS + RELEASE_SECONDS) +
    (phase === 'tense'
      ? TENSE_SECONDS - secondsLeft
      : TENSE_SECONDS + (RELEASE_SECONDS - secondsLeft));
  const progressPct = completed
    ? 100
    : Math.min(100, Math.round((elapsedSteps / totalStepDuration) * 100));

  const handleReset = () => {
    setRunning(false);
    setCompleted(false);
    setGroupIdx(0);
    setPhase('tense');
    setSecondsLeft(TENSE_SECONDS);
    groupRef.current = 0;
    phaseRef.current = 'tense';
  };

  const handleSelectGroup = (idx: number) => {
    setRunning(false);
    setCompleted(false);
    setGroupIdx(idx);
    setPhase('tense');
    setSecondsLeft(TENSE_SECONDS);
    groupRef.current = idx;
    phaseRef.current = 'tense';
  };

  return (
    <section className="rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-main">
            Progressive Muscle Relaxation (PMR)
          </h2>
          <p className="mt-0.5 text-sm text-muted">
            6 muscle groups · 5s gentle tension, 10s slow release.
          </p>
        </div>
        <span className="tabular-nums rounded-full bg-subtle px-3 py-1 text-xs font-medium text-sage">
          {progressPct}% complete
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-subtle">
        <div
          className="h-full rounded-full bg-sage transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Group pills */}
      <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {PMR_GROUPS.map((g, idx) => {
          const active = idx === groupIdx && !completed;
          const done = completed || idx < groupIdx;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => handleSelectGroup(idx)}
              className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                active
                  ? 'border-sage bg-subtle text-sage'
                  : done
                    ? 'border-sage/30 bg-subtle/40 text-main'
                    : 'border-line bg-app/50 text-muted hover:bg-subtle/60 hover:text-main'
              }`}
            >
              <span className="tabular-nums mr-1.5 opacity-70">{idx + 1}.</span>
              {g.name}
            </button>
          );
        })}
      </div>

      {/* Active cue */}
      <div className="rounded-2xl border border-line bg-app/70 p-4 text-center sm:p-5">
        {completed ? (
          <div className="space-y-1">
            <div className="text-base font-semibold text-sage">All 6 groups released</div>
            <p className="text-sm text-muted">
              Take one soft breath and notice the warmth or heaviness in your body.
            </p>
          </div>
        ) : (
          <>
            <div
              className={`inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold ${
                phase === 'tense'
                  ? 'bg-terracotta-soft text-terracotta'
                  : 'bg-subtle text-sage'
              }`}
            >
              {phase === 'tense' ? 'Gentle Tension (5s)' : 'Slow Release (10s)'}
            </div>
            <div className="mt-2 text-base font-semibold text-main">{activeGroup.name}</div>
            <p className="mx-auto mt-1 max-w-md text-sm text-muted">
              {phase === 'tense' ? activeGroup.tenseCue : activeGroup.releaseCue}
            </p>
            <div className="tabular-nums mt-3 text-3xl font-semibold text-main">
              {secondsLeft}s
            </div>
          </>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            if (completed) {
              handleReset();
              setRunning(true);
            } else {
              setRunning((r) => !r);
            }
          }}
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
              <span>{completed ? 'Run Again' : 'Start PMR'}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-medium text-main transition-colors hover:bg-subtle"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>
    </section>
  );
}
