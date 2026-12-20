import { useState, type FormEvent } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { useStillwater } from '../../store/StillwaterContext';
import type { BrainDumpCategory } from '../../store/types';
import { generateId } from '../../utils/date';

const BUCKETS: Array<{ id: BrainDumpCategory; label: string; hint: string }> = [
  { id: 'quick_wins', label: 'Quick Wins (2m)', hint: 'Tiny frictionless actions' },
  { id: 'brain_power', label: 'Needs Brain Power', hint: 'Save for higher clarity' },
  { id: 'later', label: 'Do Tomorrow / Later', hint: 'Safely parked for now' },
  { id: 'worry', label: 'Worry / Let Go', hint: 'Out of your control right now' },
];

export function BrainFogDump() {
  const { brainDumpItems, addBrainDumpItem, toggleBrainDumpItem, deleteBrainDumpItem, showToast } =
    useStillwater();

  const [text, setText] = useState('');
  const [cat, setCat] = useState<BrainDumpCategory>('quick_wins');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addBrainDumpItem({
      id: generateId('bd'),
      text: text.trim(),
      cat,
      done: false,
    });
    setText('');
    showToast('Parked thought in Brain Dump.');
  };

  return (
    <section className="rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold tracking-tight text-main">
          Brain Fog Clearer (Categorized Brain Dump)
        </h2>
        <p className="mt-0.5 text-sm text-muted">
          Empty spinning loops out of working memory into 4 low-friction buckets.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mb-5 flex flex-col gap-2.5 sm:flex-row">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Unload one loose thought, task, or worry..."
          className="min-w-0 flex-1 rounded-xl border border-line bg-app px-3.5 py-2.5 text-sm text-main placeholder:text-muted/70 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
        />
        <select
          aria-label="Brain dump bucket"
          value={cat}
          onChange={(e) => setCat(e.target.value as BrainDumpCategory)}
          className="rounded-xl border border-line bg-app px-3 py-2.5 text-sm text-main focus:border-sage focus:outline-none"
        >
          {BUCKETS.map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sage px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add</span>
        </button>
      </form>

      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {BUCKETS.map((bucket) => {
          const items = brainDumpItems.filter((item) => item.cat === bucket.id);
          return (
            <div key={bucket.id} className="rounded-2xl border border-line bg-app/50 p-4">
              <div className="mb-2.5 flex items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-main">{bucket.label}</h3>
                  <p className="text-[11px] text-muted">{bucket.hint}</p>
                </div>
                <span className="tabular-nums rounded-full bg-subtle px-2 py-0.5 text-[11px] font-medium text-muted">
                  {items.length}
                </span>
              </div>

              {items.length === 0 ? (
                <div className="rounded-xl border border-dashed border-line/80 px-3 py-4 text-center text-xs text-muted">
                  Empty
                </div>
              ) : (
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start gap-2.5 rounded-xl border border-line bg-card px-3 py-2"
                    >
                      <button
                        type="button"
                        onClick={() => toggleBrainDumpItem(item.id)}
                        aria-label={`Toggle ${item.text}`}
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          item.done
                            ? 'border-sage bg-sage text-white'
                            : 'border-muted/40 bg-card hover:border-sage'
                        }`}
                      >
                        {item.done && <Check className="h-3 w-3" aria-hidden="true" />}
                      </button>
                      <span
                        className={`min-w-0 flex-1 break-words text-xs leading-relaxed ${
                          item.done ? 'text-muted line-through' : 'text-main'
                        }`}
                      >
                        {item.text}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteBrainDumpItem(item.id)}
                        aria-label={`Delete ${item.text}`}
                        className="rounded p-1 text-muted hover:bg-terracotta-soft hover:text-terracotta"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
