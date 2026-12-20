import { useState, type FormEvent } from 'react';
import { Trash2 } from 'lucide-react';
import { COGNITIVE_DISTORTIONS } from '../../data/cbtGuides';
import { useStillwater } from '../../store/StillwaterContext';
import { formatReadableDate, generateId, getLocalDateString } from '../../utils/date';

export function CBTReframer() {
  const { cbtEntries, addCBTEntry, deleteCBTEntry, showToast } = useStillwater();

  const [situation, setSituation] = useState('');
  const [thought, setThought] = useState('');
  const [distortions, setDistortions] = useState<string[]>([]);
  const [evidence, setEvidence] = useState('');
  const [balanced, setBalanced] = useState('');

  const toggleDistortion = (name: string) => {
    setDistortions((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name],
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!situation.trim() && !thought.trim() && !balanced.trim()) {
      showToast('Fill in at least the thought or situation first.', 'terracotta');
      return;
    }

    addCBTEntry({
      id: generateId('cbt'),
      date: getLocalDateString(),
      situation: situation.trim(),
      thought: thought.trim(),
      distortions,
      evidence: evidence.trim(),
      balanced: balanced.trim(),
    });

    setSituation('');
    setThought('');
    setDistortions([]);
    setEvidence('');
    setBalanced('');
    showToast('Saved CBT thought reframe.');
  };

  return (
    <section className="space-y-6 rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-main">
          Interactive 5-Step Thought Reframer
        </h2>
        <p className="mt-0.5 text-sm text-muted">
          Slow down a sticky automatic thought and find a kinder, more accurate middle ground.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-line bg-app/50 p-4">
        <div>
          <label htmlFor="cbt-situation" className="mb-1 block text-xs font-semibold text-main">
            1. Situation (just the objective facts)
          </label>
          <input
            id="cbt-situation"
            type="text"
            value={situation}
            onChange={(e) => setSituation(e.target.value)}
            placeholder="e.g., I haven't started my essay and it's 4 PM"
            className="w-full rounded-xl border border-line bg-card px-3.5 py-2 text-sm text-main placeholder:text-muted/70 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
          />
        </div>

        <div>
          <label htmlFor="cbt-thought" className="mb-1 block text-xs font-semibold text-main">
            2. Automatic Thought
          </label>
          <textarea
            id="cbt-thought"
            rows={2}
            value={thought}
            onChange={(e) => setThought(e.target.value)}
            placeholder="What sentence flashed through your mind?"
            className="w-full rounded-xl border border-line bg-card px-3.5 py-2 text-sm text-main placeholder:text-muted/70 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
          />
        </div>

        <div>
          <div className="mb-1.5 text-xs font-semibold text-main">
            3. Cognitive Distortion chips (optional)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {COGNITIVE_DISTORTIONS.map((d) => {
              const active = distortions.includes(d);
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => toggleDistortion(d)}
                  className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? 'border-terracotta bg-terracotta-soft text-terracotta'
                      : 'border-line bg-card text-muted hover:text-main'
                  }`}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="cbt-evidence" className="mb-1 block text-xs font-semibold text-main">
            4. Evidence / Friend Perspective
          </label>
          <textarea
            id="cbt-evidence"
            rows={2}
            value={evidence}
            onChange={(e) => setEvidence(e.target.value)}
            placeholder="What facts push back? What would you tell a close friend?"
            className="w-full rounded-xl border border-line bg-card px-3.5 py-2 text-sm text-main placeholder:text-muted/70 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
          />
        </div>

        <div>
          <label htmlFor="cbt-balanced" className="mb-1 block text-xs font-semibold text-main">
            5. Balanced Thought
          </label>
          <textarea
            id="cbt-balanced"
            rows={2}
            value={balanced}
            onChange={(e) => setBalanced(e.target.value)}
            placeholder="A grounded, realistic, compassionate alternative..."
            className="w-full rounded-xl border border-line bg-card px-3.5 py-2 text-sm text-main placeholder:text-muted/70 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-sage px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
        >
          Save Thought Reframe
        </button>
      </form>

      {/* Saved Thought Log */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-main">Saved Thought Log</h3>
          <span className="tabular-nums text-xs text-muted">{cbtEntries.length} saved</span>
        </div>

        {cbtEntries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-app/30 px-4 py-6 text-center text-xs text-muted">
            No reframes saved yet. Even one calm rewrite helps loosen a harsh inner loop.
          </div>
        ) : (
          <div className="space-y-3">
            {cbtEntries.map((entry) => (
              <div key={entry.id} className="rounded-2xl border border-line bg-app/50 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 space-y-2 text-xs leading-relaxed">
                    <div className="tabular-nums text-[11px] font-medium text-muted">
                      {formatReadableDate(entry.date)}
                    </div>
                    {entry.situation && (
                      <div>
                        <span className="font-semibold text-main">Situation:</span>{' '}
                        <span className="text-muted">{entry.situation}</span>
                      </div>
                    )}
                    {entry.thought && (
                      <div>
                        <span className="font-semibold text-terracotta">Automatic thought:</span>{' '}
                        <span className="text-main">{entry.thought}</span>
                      </div>
                    )}
                    {entry.distortions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {entry.distortions.map((d) => (
                          <span
                            key={d}
                            className="rounded-full bg-terracotta-soft px-2 py-0.5 text-[10px] font-medium text-terracotta"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    )}
                    {entry.evidence && (
                      <div>
                        <span className="font-semibold text-main">Evidence / friend view:</span>{' '}
                        <span className="text-muted">{entry.evidence}</span>
                      </div>
                    )}
                    {entry.balanced && (
                      <div className="rounded-xl border border-sage/25 bg-subtle/50 p-2.5 text-sage">
                        <span className="font-semibold">Balanced thought:</span> {entry.balanced}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteCBTEntry(entry.id)}
                    aria-label="Delete CBT entry"
                    className="rounded-lg p-1.5 text-muted hover:bg-terracotta-soft hover:text-terracotta"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
