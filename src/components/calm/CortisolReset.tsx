import { useCountdown } from '../../hooks/useCountdown';
import { Panel, TimerButtons } from '../ui/kit';

const DURATION = 60;

export function CortisolReset() {
  const { left, running, toggle, reset } = useCountdown(DURATION);
  const progress = (DURATION - left) / DURATION;
  /* The view opens from a narrow slit to the whole horizon as the minute passes. */
  const half = 70 + progress * 250;

  const stageCue =
    left === 0
      ? 'Complete. Let your shoulders stay dropped as you return to your day.'
      : left > 40
        ? 'Soften your gaze ahead and notice both far left and right edges of the room.'
        : left > 20
          ? 'Keep vision wide without staring at any single object. Exhale longer than you inhale.'
          : 'Unclench your tongue from the roof of your mouth and let the horizon hold your focus.';

  return (
    <Panel
      title="Wide-gaze reset"
      sub="Sixty seconds. Widening visual focus to peripheral space signals safety and tapers adrenaline quickly."
    >
      <svg viewBox="0 54 640 136" className="art" aria-hidden="true">
        <defs>
          <linearGradient id="gaze-fade">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.18" stopColor="#fff" />
            <stop offset="0.82" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="gaze" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="190">
            <rect
              x="0"
              y="0"
              width="640"
              height="190"
              fill="url(#gaze-fade)"
              style={{
                transformOrigin: '320px 95px',
                transform: `scaleX(${half / 320})`,
                transition: 'transform 1s linear',
              }}
            />
          </mask>
        </defs>
        <path className="thin" d="M0 138H640" />
        <g mask="url(#gaze)">
          <circle className="ac fl" cx="320" cy="106" r="44" />
          <path
            className="ln"
            d="M0 128C50 96 92 88 132 112C170 134 196 92 236 106C268 118 282 136 320 137C362 137 372 112 408 104C450 94 474 132 516 112C560 90 600 106 640 126"
          />
          <path d="M0 138H640V190H0Z" fill="color-mix(in srgb, var(--tone) 10%, transparent)" />
          <path className="ac waft" d="M236 152H404" />
          <path className="ln waft back" d="M120 164H250M390 164H540" />
          <path className="ln waft" d="M40 152H92M560 176H612M270 178H372" />
        </g>
      </svg>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
        <div className="flex min-w-0 items-end gap-7">
          <span className="serif text-[76px] leading-[0.8] tracking-[-0.045em] [font-variant-numeric:lining-nums_tabular-nums]">
            {left}
            <span className="ml-1 text-[0.4em] tracking-normal">s</span>
          </span>
          <p className="max-w-[42ch]" aria-live="polite">
            {stageCue}
          </p>
        </div>
        <TimerButtons
          running={running}
          startLabel={left === 0 ? 'Start again' : 'Start 60 seconds'}
          onToggle={toggle}
          onReset={reset}
        />
      </div>
    </Panel>
  );
}
