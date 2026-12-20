import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';

interface SenseGroup {
  count: number;
  sense: string;
  prompt: string;
  placeholder: string;
}

const SENSES: SenseGroup[] = [
  { count: 5, sense: 'See', prompt: '5 things you can see right now', placeholder: 'e.g., lamp glow' },
  { count: 4, sense: 'Feel / Touch', prompt: '4 textures you can physically feel', placeholder: 'e.g., cool desk' },
  { count: 3, sense: 'Hear', prompt: '3 subtle sounds nearby or distant', placeholder: 'e.g., soft fan hum' },
  { count: 2, sense: 'Smell', prompt: '2 scents in the air (or favorite calm scents)', placeholder: 'e.g., warm tea' },
  { count: 1, sense: 'Taste', prompt: '1 taste or sensation in your mouth', placeholder: 'e.g., mint or water' },
];

const TOTAL_ITEMS = SENSES.reduce((sum, s) => sum + s.count, 0);

export function SensoryGrounding() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});

  const completedCount = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((completedCount / TOTAL_ITEMS) * 100);

  const handleToggle = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleReset = () => {
    setChecked({});
    setNotes({});
  };

  return (
    <section className="rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-main">
            5-4-3-2-1 Sensory Grounding
          </h2>
          <p className="mt-0.5 text-sm text-muted">
            Anchor attention gently in the room around you. Text notes are optional.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="tabular-nums rounded-full bg-subtle px-3 py-1 text-xs font-medium text-sage">
            {completedCount}/{TOTAL_ITEMS}
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-subtle hover:text-main"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-subtle">
        <div
          className="h-full rounded-full bg-sage transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="space-y-4">
        {SENSES.map((group) => (
          <div key={group.sense} className="rounded-2xl border border-line bg-app/50 p-4">
            <div className="mb-2.5 flex items-baseline gap-2">
              <span className="tabular-nums inline-flex h-6 w-6 items-center justify-center rounded-full bg-sage text-xs font-semibold text-white">
                {group.count}
              </span>
              <span className="text-sm font-semibold text-main">{group.sense}</span>
              <span className="text-xs text-muted">— {group.prompt}</span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {Array.from({ length: group.count }, (_, idx) => {
                const key = `${group.sense}_${idx}`;
                const isDone = Boolean(checked[key]);
                return (
                  <div
                    key={key}
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 transition-colors ${
                      isDone ? 'border-sage/40 bg-subtle/60' : 'border-line bg-card'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleToggle(key)}
                      aria-label={`Mark ${group.sense} item ${idx + 1} ${isDone ? 'incomplete' : 'complete'}`}
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        isDone
                          ? 'border-sage bg-sage text-white'
                          : 'border-muted/40 bg-card hover:border-sage'
                      }`}
                    >
                      {isDone && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    </button>
                    <input
                      type="text"
                      value={notes[key] ?? ''}
                      onChange={(e) => setNotes((prev) => ({ ...prev, [key]: e.target.value }))}
                      placeholder={group.placeholder}
                      className={`min-w-0 flex-1 bg-transparent text-xs text-main placeholder:text-muted/60 focus:outline-none ${
                        isDone ? 'line-through opacity-75' : ''
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
