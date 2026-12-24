import type { CSSProperties, ReactNode } from 'react';
import { Check, Pause, Play, RotateCcw, Trash2 } from 'lucide-react';

export function Panel({
  title,
  sub,
  aside,
  children,
}: {
  title: string;
  sub?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="panel glass">
      <div className="panel-head">
        <div className="min-w-0">
          <h2 className="serif">{title}</h2>
          {sub && <p>{sub}</p>}
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}

export function Tick({ on }: { on: boolean }) {
  return (
    <span className={`tick ${on ? 'is-on' : ''}`} aria-hidden="true">
      <Check />
    </span>
  );
}

export function TickButton({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button type="button" className="tick-btn" aria-pressed={on} aria-label={label} onClick={onClick}>
      <Tick on={on} />
    </button>
  );
}

export function DeleteButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className="del" aria-label={label} onClick={onClick}>
      <Trash2 aria-hidden="true" />
    </button>
  );
}

export function Rail({ value }: { value: number }) {
  return (
    <div className="rail" aria-hidden="true">
      <i style={{ transform: `scaleX(${value})` }} />
    </div>
  );
}

export function Slider({
  id,
  label,
  hint,
  value,
  onChange,
  min = 1,
  max = 5,
  step = 1,
  fill,
}: {
  id: string;
  label: string;
  hint?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  fill?: string;
}) {
  const style = {
    '--v': `${((value - min) / (max - min)) * 100}%`,
    ...(fill ? { '--fill': fill } : {}),
  } as CSSProperties;

  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <span className="mono whitespace-nowrap">
          {value}/{max}
        </span>
      </div>
      {hint && <p className="text-[13px] text-soft">{hint}</p>}
      <input
        id={id}
        type="range"
        className="slider"
        min={min}
        max={max}
        step={step}
        value={value}
        style={style}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

/** Start / pause plus reset, shared by every timer. */
export function TimerButtons({
  running,
  startLabel,
  onToggle,
  onReset,
}: {
  running: boolean;
  startLabel: string;
  onToggle: () => void;
  onReset: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button type="button" className="btn btn-ink" onClick={onToggle}>
        {running ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        <span>{running ? 'Pause' : startLabel}</span>
      </button>
      <button type="button" className="btn btn-glass" onClick={onReset}>
        <RotateCcw aria-hidden="true" />
        <span>Reset</span>
      </button>
    </div>
  );
}
