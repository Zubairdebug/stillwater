import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, Sparkles } from 'lucide-react';
import { useStillwater } from '../../store/StillwaterContext';
import { formatReadableDate, getLocalDateString } from '../../utils/date';

export function TodaysOneThingCard() {
  const { oneThingByDate, saveOneThing, navigate, showToast } = useStillwater();
  const todayKey = getLocalDateString();
  const saved = oneThingByDate[todayKey];

  const [task, setTask] = useState(saved?.task ?? '');
  const [step, setStep] = useState(saved?.step ?? '');

  useEffect(() => {
    setTask(saved?.task ?? '');
    setStep(saved?.step ?? '');
  }, [todayKey, saved?.task, saved?.step]);

  const isDone = Boolean(saved?.done);

  const handleSave = () => {
    if (!task.trim()) {
      showToast('Write one gentle priority first.', 'terracotta');
      return;
    }
    saveOneThing(todayKey, {
      task: task.trim(),
      step: step.trim(),
      done: isDone,
    });
    showToast("Saved today's focus.");
  };

  const handleToggleDone = () => {
    const nextDone = !isDone;
    saveOneThing(todayKey, {
      task: task.trim() || saved?.task || "Today's focus",
      step: step.trim() || saved?.step || '',
      done: nextDone,
    });
    showToast(nextDone ? 'Marked finished. Well done pacing today.' : 'Marked in progress again.');
  };

  const handleStuck = () => {
    navigate({
      tab: 'track',
      trackSub: 'hourly',
      stuckPrefill: {
        task: task.trim() || saved?.task || '',
        step: step.trim() || saved?.step || '',
      },
    });
    showToast('Pre-filled inside Hourly & Blockers.');
  };

  return (
    <section className="rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-subtle px-2.5 py-0.5 text-xs font-medium text-sage">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Today&apos;s One Thing</span>
          </div>
          <h2 className="text-lg font-semibold tracking-tight text-main sm:text-xl">
            Just one steady priority for {formatReadableDate(todayKey)}
          </h2>
          <p className="mt-0.5 text-sm text-muted">
            Lower the friction: name one main focus and the smallest 2-minute doorway into it.
          </p>
        </div>

        {isDone && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-subtle px-3 py-1 text-xs font-semibold text-sage">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Finished today
          </span>
        )}
      </div>

      <div className="space-y-3.5">
        <div>
          <label htmlFor="one-thing-task" className="mb-1 block text-xs font-medium text-muted">
            Main priority for today
          </label>
          <input
            id="one-thing-task"
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="e.g., Draft outline for Tuesday's meeting"
            className={`w-full rounded-xl border border-line bg-app px-3.5 py-2.5 text-sm text-main placeholder:text-muted/70 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20 ${
              isDone ? 'line-through opacity-75' : ''
            }`}
          />
        </div>

        <div>
          <label htmlFor="one-thing-step" className="mb-1 block text-xs font-medium text-muted">
            Smallest 2-minute first step
          </label>
          <input
            id="one-thing-step"
            type="text"
            value={step}
            onChange={(e) => setStep(e.target.value)}
            placeholder="e.g., Open the document and type 3 bullet headings"
            className="w-full rounded-xl border border-line bg-app px-3.5 py-2.5 text-sm text-main placeholder:text-muted/70 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center justify-center rounded-xl bg-sage px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
        >
          Save Today&apos;s Focus
        </button>

        <button
          type="button"
          onClick={handleToggleDone}
          className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
            isDone
              ? 'border-sage/40 bg-subtle text-sage'
              : 'border-line bg-card text-main hover:bg-subtle'
          }`}
        >
          {isDone ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Finished</span>
            </>
          ) : (
            <>
              <Circle className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>Mark Finished</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleStuck}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-terracotta/30 bg-terracotta-soft px-4 py-2.5 text-sm font-medium text-terracotta transition-opacity hover:opacity-90 sm:ml-auto"
        >
          <span>I&apos;m stuck on this</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
