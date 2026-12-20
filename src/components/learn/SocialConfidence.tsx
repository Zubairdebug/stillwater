import { useMemo, useState, type FormEvent } from 'react';
import { Check, FlaskConical, ListChecks, Plus, ShieldAlert, Trash2 } from 'lucide-react';
import { OUTWARD_RESET_ITEMS, SAFETY_BEHAVIORS } from '../../data/safetyHabits';
import { useStillwater } from '../../store/StillwaterContext';
import { formatReadableDate, generateId, getLocalDateString } from '../../utils/date';

export function SocialConfidence() {
  const {
    socialExperiments,
    addSocialExperiment,
    deleteSocialExperiment,
    socialLadder,
    addSocialLadderStep,
    toggleSocialLadderStep,
    deleteSocialLadderStep,
    showToast,
  } = useStillwater();

  // Outward Focus Reset checklist
  const [resetChecked, setResetChecked] = useState<Record<string, boolean>>({});

  // Safety behavior spotter
  const [selectedBehaviorId, setSelectedBehaviorId] = useState(SAFETY_BEHAVIORS[0].id);
  const activeBehavior =
    SAFETY_BEHAVIORS.find((b) => b.id === selectedBehaviorId) ?? SAFETY_BEHAVIORS[0];

  // Social Experiment Logger
  const [situation, setSituation] = useState('');
  const [dropped, setDropped] = useState('');
  const [prediction, setPrediction] = useState('');
  const [predAnx, setPredAnx] = useState(65);
  const [reality, setReality] = useState('');
  const [actAnx, setActAnx] = useState(30);

  // Confidence Ladder custom rung
  const [ladderText, setLadderText] = useState('');
  const [ladderDistress, setLadderDistress] = useState(40);

  const sortedLadder = useMemo(
    () => [...socialLadder].sort((a, b) => a.distress - b.distress),
    [socialLadder],
  );

  const handleSaveExperiment = (e: FormEvent) => {
    e.preventDefault();
    if (!situation.trim()) {
      showToast('Describe the social situation first.', 'terracotta');
      return;
    }
    addSocialExperiment({
      id: generateId('soc'),
      date: getLocalDateString(),
      situation: situation.trim(),
      dropped: dropped.trim(),
      prediction: prediction.trim(),
      reality: reality.trim(),
      predAnx,
      actAnx,
    });
    setSituation('');
    setDropped('');
    setPrediction('');
    setReality('');
    showToast('Saved social experiment.');
  };

  const handleAddLadderStep = (e: FormEvent) => {
    e.preventDefault();
    if (!ladderText.trim()) return;
    addSocialLadderStep({
      id: generateId('lad'),
      text: ladderText.trim(),
      distress: ladderDistress,
      done: false,
    });
    setLadderText('');
    showToast('Added step to Confidence Ladder.');
  };

  return (
    <div className="space-y-6">
      {/* 1. Outward Focus Reset */}
      <section className="rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
        <div className="mb-4 flex items-start gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-subtle text-sage">
            <ListChecks className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-main">
              Before You Speak: Outward Focus Reset
            </h2>
            <p className="mt-0.5 text-sm text-muted">
              Based on the Clark &amp; Wells CBT model: shifting attention outward breaks
              self-consciousness instantly.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {OUTWARD_RESET_ITEMS.map((item) => {
            const done = Boolean(resetChecked[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setResetChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${
                  done
                    ? 'border-sage/40 bg-subtle/60'
                    : 'border-line bg-app/40 hover:bg-subtle/40'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    done ? 'border-sage bg-sage text-white' : 'border-muted/40 bg-card'
                  }`}
                >
                  {done && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-main">{item.label}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                    {item.detail}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Safety Behavior Spotter */}
      <section className="rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
        <div className="mb-4 flex items-start gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-terracotta-soft text-terracotta">
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-main">
              Interactive Safety Behavior Spotter
            </h2>
            <p className="mt-0.5 text-sm text-muted">
              Select a habit to see why it backfires and one gentle experiment to try instead.
            </p>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {SAFETY_BEHAVIORS.map((b) => {
            const active = b.id === selectedBehaviorId;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBehaviorId(b.id)}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-sage bg-sage text-white'
                    : 'border-line bg-app text-muted hover:bg-subtle hover:text-main'
                }`}
              >
                {b.name}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-line bg-app/50 p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              Protective intent
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-main">
              {activeBehavior.protectiveIntent}
            </p>
          </div>
          <div className="rounded-2xl border border-terracotta/25 bg-terracotta-soft p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
              Why it backfires
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-main">
              {activeBehavior.whyItBackfires}
            </p>
          </div>
          <div className="rounded-2xl border border-sage/25 bg-subtle/60 p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-sage">
              Try this experiment
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-main">
              {activeBehavior.experimentInstead}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Social Experiment Logger */}
      <section className="space-y-5 rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-subtle text-sage">
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-main">
              Social Experiment Logger (Prediction vs. Reality)
            </h2>
            <p className="mt-0.5 text-sm text-muted">
              Test anxious forecasts against what actually happened.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSaveExperiment}
          className="space-y-4 rounded-2xl border border-line bg-app/50 p-4"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="soc-sit" className="mb-1 block text-xs font-medium text-muted">
                Situation
              </label>
              <input
                id="soc-sit"
                type="text"
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
                placeholder="e.g., Shared an idea in team check-in"
                className="w-full rounded-xl border border-line bg-card px-3.5 py-2 text-sm text-main focus:border-sage focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="soc-dropped" className="mb-1 block text-xs font-medium text-muted">
                Safety habit dropped
              </label>
              <input
                id="soc-dropped"
                type="text"
                value={dropped}
                onChange={(e) => setDropped(e.target.value)}
                placeholder="e.g., Mental rehearsal / speaking quietly"
                className="w-full rounded-xl border border-line bg-card px-3.5 py-2 text-sm text-main focus:border-sage focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="soc-pred" className="block text-xs font-medium text-muted">
                Predicted fear
              </label>
              <input
                id="soc-pred"
                type="text"
                value={prediction}
                onChange={(e) => setPrediction(e.target.value)}
                placeholder="e.g., People will look bored or judge me"
                className="w-full rounded-xl border border-line bg-card px-3.5 py-2 text-sm text-main focus:border-sage focus:outline-none"
              />
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted">Predicted anxiety</span>
                <span className="tabular-nums font-semibold text-terracotta">{predAnx}/100</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={predAnx}
                onChange={(e) => setPredAnx(Number(e.target.value))}
                className="calm-slider w-full"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="soc-real" className="block text-xs font-medium text-muted">
                Actual outcome
              </label>
              <input
                id="soc-real"
                type="text"
                value={reality}
                onChange={(e) => setReality(e.target.value)}
                placeholder="e.g., Two people nodded and built on it"
                className="w-full rounded-xl border border-line bg-card px-3.5 py-2 text-sm text-main focus:border-sage focus:outline-none"
              />
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted">Actual anxiety</span>
                <span className="tabular-nums font-semibold text-sage">{actAnx}/100</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={actAnx}
                onChange={(e) => setActAnx(Number(e.target.value))}
                className="calm-slider w-full"
              />
            </div>
          </div>

          <button
            type="submit"
            className="rounded-xl bg-sage px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
          >
            Save Experiment
          </button>
        </form>

        {socialExperiments.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-app/30 px-4 py-6 text-center text-xs text-muted">
            No experiments logged yet. Real-world evidence shrinks social predictions faster than
            reassurance.
          </div>
        ) : (
          <div className="space-y-2.5">
            {socialExperiments.map((exp) => {
              const delta = exp.predAnx - exp.actAnx;
              return (
                <div key={exp.id} className="rounded-2xl border border-line bg-app/50 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 space-y-1.5 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-main">{exp.situation}</span>
                        <span className="tabular-nums text-[11px] text-muted">
                          {formatReadableDate(exp.date)}
                        </span>
                        <span
                          className={`tabular-nums rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            delta >= 0
                              ? 'bg-subtle text-sage'
                              : 'bg-terracotta-soft text-terracotta'
                          }`}
                        >
                          {exp.predAnx} → {exp.actAnx}{' '}
                          {delta > 0 ? `(-${delta})` : delta < 0 ? `(+${Math.abs(delta)})` : '(0)'}
                        </span>
                      </div>
                      {exp.dropped && (
                        <div className="text-muted">
                          <span className="font-semibold text-main">Dropped:</span> {exp.dropped}
                        </div>
                      )}
                      {exp.prediction && (
                        <div className="text-muted">
                          <span className="font-semibold text-terracotta">Predicted:</span>{' '}
                          {exp.prediction}
                        </div>
                      )}
                      {exp.reality && (
                        <div className="text-muted">
                          <span className="font-semibold text-sage">Actual:</span> {exp.reality}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteSocialExperiment(exp.id)}
                      aria-label={`Delete experiment ${exp.situation}`}
                      className="rounded-lg p-1.5 text-muted hover:bg-terracotta-soft hover:text-terracotta"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. Gradual Confidence Ladder */}
      <section className="space-y-4 rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-main">
              Gradual Confidence Ladder (0–100)
            </h2>
            <p className="mt-0.5 text-sm text-muted">
              Sorted from lowest to highest distress. Build momentum one gentle rung at a time.
            </p>
          </div>
          <span className="tabular-nums rounded-full bg-subtle px-3 py-1 text-xs font-medium text-sage">
            {sortedLadder.filter((s) => s.done).length}/{sortedLadder.length} completed
          </span>
        </div>

        <form
          onSubmit={handleAddLadderStep}
          className="flex flex-col gap-3 rounded-2xl border border-line bg-app/50 p-4 sm:flex-row sm:items-end"
        >
          <div className="min-w-0 flex-1">
            <label htmlFor="ladder-text" className="mb-1 block text-xs font-medium text-muted">
              Custom step
            </label>
            <input
              id="ladder-text"
              type="text"
              value={ladderText}
              onChange={(e) => setLadderText(e.target.value)}
              placeholder="e.g., Ask a coworker how their weekend was"
              className="w-full rounded-xl border border-line bg-card px-3.5 py-2 text-sm text-main focus:border-sage focus:outline-none"
            />
          </div>
          <div className="sm:w-44">
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-muted">Distress</span>
              <span className="tabular-nums font-semibold text-sage">{ladderDistress}</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={ladderDistress}
              onChange={(e) => setLadderDistress(Number(e.target.value))}
              className="calm-slider w-full"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sage px-4 py-2 text-sm font-medium text-white hover:bg-sage-hover"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Step</span>
          </button>
        </form>

        <div className="space-y-2">
          {sortedLadder.map((step) => (
            <div
              key={step.id}
              className={`flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors ${
                step.done ? 'border-sage/40 bg-subtle/60' : 'border-line bg-app/40'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleSocialLadderStep(step.id)}
                aria-label={`Mark "${step.text}" ${step.done ? 'incomplete' : 'done'}`}
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                  step.done ? 'border-sage bg-sage text-white' : 'border-muted/40 bg-card'
                }`}
              >
                {step.done && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              </button>

              <span
                className={`tabular-nums inline-flex w-10 shrink-0 justify-center rounded-lg px-1.5 py-0.5 text-xs font-semibold ${
                  step.distress >= 65
                    ? 'bg-terracotta-soft text-terracotta'
                    : 'bg-card text-sage'
                }`}
              >
                {step.distress}
              </span>

              <span
                className={`min-w-0 flex-1 text-sm ${
                  step.done ? 'text-muted line-through' : 'text-main'
                }`}
              >
                {step.text}
              </span>

              <button
                type="button"
                onClick={() => deleteSocialLadderStep(step.id)}
                aria-label={`Delete step ${step.text}`}
                className="rounded-lg p-1.5 text-muted hover:bg-terracotta-soft hover:text-terracotta"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
