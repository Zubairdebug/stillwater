import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { playSoftChime } from '../../utils/audio';

const TWO_MIN = 120;

interface TwoMinUnfreezeTimerProps {
  activeStep?: string;
}

export function TwoMinUnfreezeTimer({ activeStep }: TwoMinUnfreezeTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(TWO_MIN);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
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
      window.clearInterval(id);
    };
  }, [running]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const pct = Math.round(((TWO_MIN - secondsLeft) / TWO_MIN) * 100);

  return (
    <div className="rounded-2xl border border-sage/30 bg-subtle/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage">
            <Timer className="h-4 w-4" aria-hidden="true" />
            <span>2-Minute Task Paralysis Reset</span>
          </div>
          <p className="mt-1 text-xs text-muted">
            {activeStep
              ? `Just touch: "${activeStep}" for 2 minutes. You have full permission to stop after.`
              : 'Shrink the bar to 2 minutes of motion. Stopping after the chime is allowed.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="tabular-nums rounded-xl bg-card px-3 py-1.5 text-lg font-semibold text-main shadow-sm">
            {formatted}
          </span>
          <button
            type="button"
            onClick={() => {
              if (secondsLeft === 0) {
                setSecondsLeft(TWO_MIN);
                setRunning(true);
              } else {
                setRunning((r) => !r);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sage px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-sage-hover"
          >
            {running ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{secondsLeft === 0 ? 'Again' : 'Start'}</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(TWO_MIN);
            }}
            aria-label="Reset 2-minute timer"
            className="rounded-xl border border-line bg-card p-2 text-muted hover:bg-subtle hover:text-main"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-card">
        <div
          className="h-full rounded-full bg-sage transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
