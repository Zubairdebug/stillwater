import { useEffect, useState } from 'react';
import { Eye, Pause, Play, RotateCcw } from 'lucide-react';
import { playSoftChime } from '../../utils/audio';

const DURATION = 60;

export function CortisolReset() {
  const [secondsLeft, setSecondsLeft] = useState(DURATION);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          playSoftChime('complete');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, [running]);

  const progress = (DURATION - secondsLeft) / DURATION;
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const stageCue =
    secondsLeft === 0
      ? 'Complete. Let your shoulders stay dropped as you return to your day.'
      : secondsLeft > 40
        ? 'Soften your gaze ahead and notice both far left and right edges of the room.'
        : secondsLeft > 20
          ? 'Keep vision wide without staring at any single object. Exhale longer than you inhale.'
          : 'Unclench your tongue from the roof of your mouth and let the horizon hold your focus.';

  const handleReset = () => {
    setRunning(false);
    setSecondsLeft(DURATION);
  };

  return (
    <section className="rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
      <div className="mb-4 flex items-start gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-subtle text-sage">
          <Eye className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-main">
            60-Second Panoramic Vision Reset
          </h2>
          <p className="mt-0.5 text-sm text-muted">
            Widening visual focus to peripheral space signals safety and tapers adrenaline quickly.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-6 py-3 sm:flex-row sm:justify-around">
        <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 140 140" aria-hidden="true">
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="var(--bg-subtle)"
              strokeWidth="8"
            />
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="tabular-nums text-3xl font-semibold text-main">{secondsLeft}s</span>
            <span className="text-[11px] font-medium text-muted">
              {secondsLeft === 0 ? 'Done' : running ? 'Wide gaze' : 'Ready'}
            </span>
          </div>
        </div>

        <div className="max-w-md space-y-4 text-center sm:text-left">
          <p className="text-sm leading-relaxed text-main">{stageCue}</p>

          <div className="flex flex-wrap justify-center gap-2.5 sm:justify-start">
            <button
              type="button"
              onClick={() => {
                if (secondsLeft === 0) {
                  setSecondsLeft(DURATION);
                  setRunning(true);
                } else {
                  setRunning((r) => !r);
                }
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-sage px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
            >
              {running ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>{secondsLeft === 0 ? 'Restart 60s' : 'Start 60s Reset'}</span>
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
        </div>
      </div>
    </section>
  );
}
