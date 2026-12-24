import { useEffect, useState } from 'react';
import { PMR_GROUPS } from '../../data/cortisolHabits';
import { playSoftChime } from '../../utils/audio';
import { Panel, Rail, TimerButtons } from '../ui/kit';

const TENSE_SECONDS = 5;
const RELEASE_SECONDS = 10;
const STEP_SECONDS = TENSE_SECONDS + RELEASE_SECONDS;
const TOTAL_SECONDS = PMR_GROUPS.length * STEP_SECONDS;

/** Limbs as soft thick strokes, keyed by muscle group. */
const BODY: Record<string, string[]> = {
  hands: ['M52 176L42 226', 'M148 176L158 226'],
  shoulders: ['M68 100Q100 88 132 100'],
  'face-jaw': ['M100 44V52'],
  'chest-belly': ['M84 132V182', 'M116 132V182'],
  thighs: ['M84 216L82 286', 'M116 216L118 286'],
  'calves-feet': ['M81 316L79 380', 'M119 316L121 380'],
};
const UPPER_ARMS = ['M62 112L54 152', 'M138 112L146 152'];

function Body({ active, phase }: { active: string | null; phase: 'tense' | 'release' }) {
  const width = (id: string) => (id === 'face-jaw' ? 46 : id === 'hands' ? 19 : id === 'calves-feet' ? 23 : 29);
  return (
    <svg viewBox="0 0 200 410" className="mx-auto h-[340px] w-auto" fill="none" strokeLinecap="round" aria-hidden="true">
      {UPPER_ARMS.map((d) => (
        <path key={d} d={d} strokeWidth="23" stroke="color-mix(in srgb, var(--ink) 13%, var(--canvas))" />
      ))}
      {PMR_GROUPS.map((g) =>
        BODY[g.id].map((d) => {
          const on = active === g.id;
          return (
            <path
              key={d}
              d={d}
              stroke={on ? 'var(--tone)' : 'color-mix(in srgb, var(--ink) 13%, var(--canvas))'}
              strokeWidth={on ? width(g.id) + (phase === 'tense' ? -4 : 5) : width(g.id)}
              strokeOpacity={on && phase === 'release' ? 0.42 : 1}
              style={{
                transition: `stroke-width ${phase === 'tense' ? 1.2 : 5}s ease, stroke-opacity ${phase === 'tense' ? 0.6 : 5}s ease, stroke 500ms ease`,
              }}
            />
          );
        }),
      )}
    </svg>
  );
}

export function PMRTimer() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  const completed = elapsed >= TOTAL_SECONDS;
  const groupIdx = Math.min(PMR_GROUPS.length - 1, Math.floor(elapsed / STEP_SECONDS));
  const within = elapsed % STEP_SECONDS;
  const phase = within < TENSE_SECONDS ? 'tense' : 'release';
  const secondsLeft = phase === 'tense' ? TENSE_SECONDS - within : STEP_SECONDS - within;
  const activeGroup = PMR_GROUPS[groupIdx];

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setElapsed((e) => Math.min(TOTAL_SECONDS, e + 1)), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!running || elapsed === 0) return;
    if (elapsed >= TOTAL_SECONDS) {
      setRunning(false);
      playSoftChime('complete');
    } else if (elapsed % STEP_SECONDS === 0) {
      playSoftChime('inhale');
    } else if (elapsed % STEP_SECONDS === TENSE_SECONDS) {
      playSoftChime('exhale');
    }
    // Chimes follow the clock, not the start button.
  }, [elapsed]);

  const reset = () => {
    setRunning(false);
    setElapsed(0);
  };

  return (
    <Panel
      title="Muscle release"
      sub="Progressive muscle relaxation. Six muscle groups, five seconds of gentle tension, ten of slow release."
    >
      <div className="split">
        <Body active={completed ? null : activeGroup.id} phase={phase} />

        <div>
          <div className="min-h-[178px]">
            {completed ? (
              <>
                <p className="serif text-[34px] leading-tight tracking-[-0.02em]">All six groups released</p>
                <p className="mt-2 max-w-[44ch] text-soft">
                  Take one soft breath and notice the warmth or heaviness in your body.
                </p>
              </>
            ) : (
              <>
                <p className="flex items-baseline justify-between gap-4">
                  <span className="font-medium">{phase === 'tense' ? 'Gently tense' : 'Slowly release'}</span>
                  <span className="serif text-[52px] leading-none tracking-[-0.03em] [font-variant-numeric:lining-nums_tabular-nums]">
                    {secondsLeft}
                  </span>
                </p>
                <p className="serif mt-1 text-[34px] leading-tight tracking-[-0.02em]">{activeGroup.name}</p>
                <p className="mt-2 max-w-[44ch] text-soft">
                  {phase === 'tense' ? activeGroup.tenseCue : activeGroup.releaseCue}
                </p>
              </>
            )}
          </div>
          <Rail value={elapsed / TOTAL_SECONDS} />
          <div className="chips my-7" role="group" aria-label="Start from a muscle group">
            {PMR_GROUPS.map((g, idx) => (
              <button
                key={g.id}
                type="button"
                className="chip"
                aria-pressed={!completed && idx === groupIdx}
                onClick={() => {
                  setRunning(false);
                  setElapsed(idx * STEP_SECONDS);
                }}
              >
                {g.name}
              </button>
            ))}
          </div>
          <TimerButtons
            running={running}
            startLabel={completed ? 'Run again' : 'Start'}
            onToggle={() => {
              if (completed) {
                setElapsed(0);
                setRunning(true);
              } else {
                setRunning((r) => !r);
              }
            }}
            onReset={reset}
          />
        </div>
      </div>
    </Panel>
  );
}
