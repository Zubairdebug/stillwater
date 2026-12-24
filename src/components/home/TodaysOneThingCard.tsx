import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { useStillwater } from '../../store/StillwaterContext';
import { Panel } from '../ui/kit';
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
    showToast('Carried over to your hour log.');
  };

  return (
    <Panel
      title="Just one thing today"
      sub="Name one priority, then the smallest two-minute way in."
      aside={<span className="mono text-soft">{formatReadableDate(todayKey)}</span>}
    >
      <div className="grid gap-7">
        <div>
          <label htmlFor="one-thing-task" className="text-sm text-soft">
            Today&rsquo;s priority
          </label>
          <input
            id="one-thing-task"
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Draft the outline"
            className={`line-field serif text-[clamp(26px,3.4vw,40px)] leading-tight tracking-[-0.02em] ${
              isDone ? 'text-soft line-through decoration-1' : ''
            }`}
          />
        </div>
        <div>
          <label htmlFor="one-thing-step" className="text-sm text-soft">
            First two-minute step
          </label>
          <input
            id="one-thing-step"
            type="text"
            value={step}
            onChange={(e) => setStep(e.target.value)}
            placeholder="Open the document and type three headings"
            className="line-field text-[17px]"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2.5">
        <button type="button" className="btn btn-ink" onClick={handleSave}>
          Save focus
        </button>
        <button type="button" className="btn btn-glass" aria-pressed={isDone} onClick={handleToggleDone}>
          {isDone ? <CheckCircle2 aria-hidden="true" /> : <Circle aria-hidden="true" />}
          <span>{isDone ? 'Finished' : 'Mark finished'}</span>
        </button>
        <button type="button" className="btn btn-glass sm:ml-auto" onClick={handleStuck}>
          <span>I&rsquo;m stuck on this</span>
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </Panel>
  );
}
