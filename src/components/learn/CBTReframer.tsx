import { useState, type FormEvent } from 'react';
import { COGNITIVE_DISTORTIONS } from '../../data/cbtGuides';
import { useStillwater } from '../../store/StillwaterContext';
import { formatReadableDate, generateId, getLocalDateString } from '../../utils/date';
import { DeleteButton, Panel } from '../ui/kit';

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
    <Panel title="Reframe a thought" sub="Slow down a sticky thought and look for a kinder, more accurate middle ground.">
      <form onSubmit={handleSubmit}>
        <div className="grid gap-x-10 gap-y-3 border-t border-line py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <label htmlFor="cbt-situation">
            <span className="serif sub block">What happened</span>
            <span className="mt-1 block text-sm text-soft">Just the facts, as a camera would see them.</span>
          </label>
          <textarea id="cbt-situation" rows={2} value={situation} onChange={(e) => setSituation(e.target.value)} className="field" />
        </div>
        <div className="grid gap-x-10 gap-y-3 border-t border-line py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <label htmlFor="cbt-thought">
            <span className="serif sub block">What your mind said</span>
            <span className="mt-1 block text-sm text-soft">The sentence that flashed through.</span>
          </label>
          <textarea id="cbt-thought" rows={2} value={thought} onChange={(e) => setThought(e.target.value)} className="field" />
        </div>
        <div className="grid gap-x-10 gap-y-3 border-t border-line py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div id="trap-label">
            <span className="serif sub block">Any thinking traps?</span>
            <span className="mt-1 block text-sm text-soft">Optional. Pick any that sound familiar.</span>
          </div>
          <div className="chips content-start" role="group" aria-labelledby="trap-label">
            {COGNITIVE_DISTORTIONS.map((d) => (
              <button key={d} type="button" className="chip" aria-pressed={distortions.includes(d)} onClick={() => toggleDistortion(d)}>
                {d}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-x-10 gap-y-3 border-t border-line py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <label htmlFor="cbt-evidence">
            <span className="serif sub block">What a friend would say</span>
            <span className="mt-1 block text-sm text-soft">Facts that push back, or what you’d tell someone you love.</span>
          </label>
          <textarea id="cbt-evidence" rows={2} value={evidence} onChange={(e) => setEvidence(e.target.value)} className="field" />
        </div>
        <div className="grid gap-x-10 gap-y-3 border-t border-line py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <label htmlFor="cbt-balanced">
            <span className="serif sub block">A fairer thought</span>
            <span className="mt-1 block text-sm text-soft">Realistic and compassionate. It doesn’t have to be cheerful.</span>
          </label>
          <textarea id="cbt-balanced" rows={2} value={balanced} onChange={(e) => setBalanced(e.target.value)} className="field" />
        </div>
        <button type="submit" className="btn btn-ink">
          Save this reframe
        </button>
      </form>

      <div className="mt-14">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h3 className="serif sub">Thought log</h3>
          <span className="mono text-soft">{cbtEntries.length} saved</span>
        </div>
        {cbtEntries.length === 0 ? (
          <p className="empty">No reframes yet. Even one calm rewrite helps loosen a harsh inner loop.</p>
        ) : (
          <ul>
            {cbtEntries.map((entry) => (
              <li key={entry.id} className="row">
                <div className="grid min-w-0 flex-1 gap-2 break-words">
                  <p className="mono text-soft">{formatReadableDate(entry.date)}</p>
                  {entry.situation && <p>{entry.situation}</p>}
                  {entry.thought && <p className="text-soft">“{entry.thought}”</p>}
                  {entry.distortions.length > 0 && <p className="text-sm text-soft">{entry.distortions.join(', ')}</p>}
                  {entry.evidence && <p>{entry.evidence}</p>}
                  {entry.balanced && (
                    <p className="serif mt-1 text-[26px] leading-snug tracking-[-0.015em]">{entry.balanced}</p>
                  )}
                </div>
                <DeleteButton label="Delete CBT entry" onClick={() => deleteCBTEntry(entry.id)} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Panel>
  );
}
