import { useCountdown } from '../../hooks/useCountdown';
import { Panel, Rail, TimerButtons } from '../ui/kit';

const TWO_MIN = 120;

export function TwoMinUnfreezeTimer({ activeStep }: { activeStep?: string }) {
  const { left, running, toggle, reset } = useCountdown(TWO_MIN);
  const formatted = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;

  return (
    <Panel
      title="Two-minute start"
      sub={
        activeStep
          ? `Just touch “${activeStep}” for two minutes. You have full permission to stop after.`
          : 'Shrink the bar to two minutes of motion. Stopping after the chime is allowed.'
      }
    >
      <div className="flex flex-wrap items-end justify-between gap-6 pt-3">
        <span className="serif text-[clamp(84px,13vw,148px)] leading-[0.76] tracking-[-0.05em] [font-variant-numeric:lining-nums_tabular-nums]">
          {formatted}
        </span>
        <TimerButtons running={running} startLabel={left === 0 ? 'Go again' : 'Start'} onToggle={toggle} onReset={reset} />
      </div>
      <div className="mt-8">
        <Rail value={(TWO_MIN - left) / TWO_MIN} />
      </div>
    </Panel>
  );
}
