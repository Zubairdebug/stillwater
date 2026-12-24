import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Panel, Rail, TickButton } from '../ui/kit';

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
  const handleToggle = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleReset = () => {
    setChecked({});
    setNotes({});
  };

  return (
    <Panel
      title="Five senses"
      sub="Count down from five to bring your attention back to the room. Notes are optional."
      aside={
        <button type="button" className="btn btn-glass" onClick={handleReset}>
          <RotateCcw aria-hidden="true" />
          <span>Reset</span>
        </button>
      }
    >
      <Rail value={completedCount / TOTAL_ITEMS} />
      <p className="mono mb-6 mt-3 text-soft" aria-live="polite">
        {completedCount} of {TOTAL_ITEMS} noticed
      </p>

      {SENSES.map((group) => {
        const found = Array.from({ length: group.count }, (_, i) => checked[`${group.sense}_${i}`]).filter(Boolean).length;
        return (
          <div key={group.sense} className="grid gap-x-10 gap-y-3 border-t border-line py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div className="flex items-center gap-5 md:items-start">
              <span
                className="serif w-11 text-[72px] leading-[0.82] tracking-[-0.04em] [font-variant-numeric:lining-nums]"
                style={{
                  color: found === group.count ? 'var(--tone)' : undefined,
                  transition: 'color 500ms ease',
                }}
              >
                {group.count}
              </span>
              <div>
                <h3 className="serif sub">{group.sense}</h3>
                <p className="text-sm text-soft">{group.prompt}</p>
              </div>
            </div>
            <div className="grid content-start gap-x-8 sm:grid-cols-2">
              {Array.from({ length: group.count }, (_, idx) => {
                const key = `${group.sense}_${idx}`;
                const isDone = Boolean(checked[key]);
                return (
                  <div key={key} className="flex items-center gap-4">
                    <TickButton
                      on={isDone}
                      label={`${group.sense} ${idx + 1} of ${group.count}`}
                      onClick={() => handleToggle(key)}
                    />
                    <input
                      type="text"
                      aria-label={`${group.sense} note ${idx + 1}`}
                      value={notes[key] ?? ''}
                      onChange={(e) => setNotes((prev) => ({ ...prev, [key]: e.target.value }))}
                      placeholder={idx === 0 ? group.placeholder : ''}
                      className="line-field min-w-0 flex-1 !border-line text-base"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </Panel>
  );
}
