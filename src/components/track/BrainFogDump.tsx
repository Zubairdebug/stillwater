import { useState, type FormEvent } from 'react';
import { Plus } from 'lucide-react';
import { useStillwater } from '../../store/StillwaterContext';
import type { BrainDumpCategory } from '../../store/types';
import { generateId } from '../../utils/date';
import { DeleteButton, Panel, TickButton } from '../ui/kit';

const BUCKETS: Array<{ id: BrainDumpCategory; label: string; hint: string }> = [
  { id: 'quick_wins', label: 'Quick wins', hint: 'Things that take two minutes.' },
  { id: 'brain_power', label: 'Needs focus', hint: 'Save these for a clearer hour.' },
  { id: 'later', label: 'Later', hint: 'Safely parked until tomorrow or after.' },
  { id: 'worry', label: 'Let go', hint: 'Worries outside your control right now.' },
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
    showToast('Set down. You can stop holding it.');
  };

  return (
    <Panel title="Brain dump" sub="Set each loose thought down in one of four places, so you can stop holding it.">
      <form onSubmit={handleSubmit}>
        <label htmlFor="dump-text" className="sr-only">
          A loose thought, task, or worry
        </label>
        <input
          id="dump-text"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What’s taking up space?"
          className="line-field serif text-[clamp(26px,3.2vw,38px)] leading-tight tracking-[-0.02em]"
        />
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="chips" role="group" aria-label="Where to put it">
            {BUCKETS.map((b) => (
              <button key={b.id} type="button" className="chip" aria-pressed={cat === b.id} onClick={() => setCat(b.id)}>
                {b.label}
              </button>
            ))}
          </div>
          <button type="submit" className="btn btn-ink">
            <Plus aria-hidden="true" />
            <span>Set it down</span>
          </button>
        </div>
      </form>

      <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
        {BUCKETS.map((bucket) => {
          const items = brainDumpItems.filter((item) => item.cat === bucket.id);
          return (
            <div key={bucket.id}>
              <div className="mb-4 flex items-baseline justify-between gap-3">
                <h3 className="serif sub">{bucket.label}</h3>
                <span className="mono text-soft">{items.length}</span>
              </div>
              {items.length === 0 ? (
                <p className="empty !py-5">{bucket.hint}</p>
              ) : (
                <ul>
                  {items.map((item) => (
                    <li key={item.id} className="row !py-3.5">
                      <TickButton on={item.done} label={item.text} onClick={() => toggleBrainDumpItem(item.id)} />
                      <span className={`min-w-0 flex-1 break-words ${item.done ? 'text-soft line-through' : ''}`}>
                        {item.text}
                      </span>
                      <DeleteButton label={`Delete ${item.text}`} onClick={() => deleteBrainDumpItem(item.id)} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}
