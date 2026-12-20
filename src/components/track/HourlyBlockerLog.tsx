import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AlertCircle, Trash2 } from 'lucide-react';
import { BLOCKER_REASONS } from '../../data/cortisolHabits';
import { useStillwater } from '../../store/StillwaterContext';
import {
  formatReadableDate,
  generateId,
  getCurrentHourSlot,
  getLocalDateString,
  HOUR_SLOTS,
} from '../../utils/date';
import { TwoMinUnfreezeTimer } from './TwoMinUnfreezeTimer';

const BLOCKER_ADVICE: Record<string, string> = {
  'Too big / unclear': 'Break into one verb + one object (e.g., "open file", "write subject line").',
  'Brain fog': 'Hydrate, step into daylight for 3 minutes, or brain-dump loose thoughts first.',
  'Low energy': 'Switch to minimum viable effort or take 10 minutes of horizontal no-agenda rest.',
  Perfectionism: 'Aim deliberately for a clumsy first draft—you can edit later.',
  Overwhelm: 'Hide extra tabs and use the 2-minute timer on just the first tiny step.',
};

export function HourlyBlockerLog() {
  const { hourlyLogs, addHourlyLog, deleteHourlyLog, stuckPrefill, clearStuckPrefill, showToast } =
    useStillwater();

  const todayKey = getLocalDateString();
  const [date, setDate] = useState(todayKey);
  const [hour, setHour] = useState(getCurrentHourSlot());
  const [mood, setMood] = useState(3);
  const [fog, setFog] = useState(3);
  const [activity, setActivity] = useState('');
  const [stuckTask, setStuckTask] = useState('');
  const [blockers, setBlockers] = useState<string[]>([]);
  const [microStep, setMicroStep] = useState('');

  const [filterMode, setFilterMode] = useState<'date' | 'all'>('date');
  const [filterDate, setFilterDate] = useState(todayKey);

  // Consume one-shot prefill from Home -> "I'm stuck on this →"
  useEffect(() => {
    if (stuckPrefill) {
      setStuckTask(stuckPrefill.task);
      setMicroStep(stuckPrefill.step);
      clearStuckPrefill();
    }
  }, [stuckPrefill, clearStuckPrefill]);

  const toggleBlocker = (reason: string) => {
    setBlockers((prev) =>
      prev.includes(reason) ? prev.filter((b) => b !== reason) : [...prev, reason],
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!activity.trim() && !stuckTask.trim()) {
      showToast('Add an activity or stuck task before saving.', 'terracotta');
      return;
    }
    addHourlyLog({
      id: generateId('hr'),
      date,
      hour,
      mood,
      fog,
      activity: activity.trim(),
      stuckTask: stuckTask.trim(),
      blockers,
      microStep: microStep.trim(),
    });
    setActivity('');
    setStuckTask('');
    setBlockers([]);
    setMicroStep('');
    showToast(`Saved ${hour} hourly entry.`);
  };

  const visibleLogs = useMemo(() => {
    const base =
      filterMode === 'all' ? hourlyLogs : hourlyLogs.filter((l) => l.date === filterDate);
    return [...base].sort((a, b) => `${b.date} ${b.hour}`.localeCompare(`${a.date} ${a.hour}`));
  }, [hourlyLogs, filterMode, filterDate]);

  const topBlocker = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const log of hourlyLogs) {
      for (const b of log.blockers) {
        counts[b] = (counts[b] ?? 0) + 1;
      }
    }
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    return entries.length > 0 ? { name: entries[0][0], count: entries[0][1] } : null;
  }, [hourlyLogs]);

  return (
    <section className="space-y-5 rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-main">
          Hour-by-Hour Log &amp; Task Blockers
        </h2>
        <p className="mt-0.5 text-sm text-muted">
          Spot mood, brain fog, and friction patterns across your day without judgment.
        </p>
      </div>

      {/* 2-Minute Unfreeze Timer */}
      <TwoMinUnfreezeTimer activeStep={microStep || stuckTask || undefined} />

      {/* Logger Form */}
      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-line bg-app/50 p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="hourly-date" className="mb-1 block text-xs font-medium text-muted">
              Date
            </label>
            <input
              id="hourly-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value || todayKey)}
              className="w-full rounded-xl border border-line bg-card px-3 py-2 text-sm text-main focus:border-sage focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="hourly-slot" className="mb-1 block text-xs font-medium text-muted">
              Hour slot
            </label>
            <select
              id="hourly-slot"
              value={hour}
              onChange={(e) => setHour(e.target.value)}
              className="tabular-nums w-full rounded-xl border border-line bg-card px-3 py-2 text-sm text-main focus:border-sage focus:outline-none"
            >
              {HOUR_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <label htmlFor="hourly-mood" className="font-medium text-main">
                Mood
              </label>
              <span className="tabular-nums font-semibold text-sage">{mood}/5</span>
            </div>
            <input
              id="hourly-mood"
              type="range"
              min={1}
              max={5}
              value={mood}
              onChange={(e) => setMood(Number(e.target.value))}
              className="calm-slider w-full"
            />
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <label htmlFor="hourly-fog" className="font-medium text-main">
                Brain Fog (1 clear · 5 heavy)
              </label>
              <span className="tabular-nums font-semibold text-terracotta">{fog}/5</span>
            </div>
            <input
              id="hourly-fog"
              type="range"
              min={1}
              max={5}
              value={fog}
              onChange={(e) => setFog(Number(e.target.value))}
              className="calm-slider w-full"
            />
          </div>
        </div>

        <div>
          <label htmlFor="hourly-activity" className="mb-1 block text-xs font-medium text-muted">
            Activity
          </label>
          <input
            id="hourly-activity"
            type="text"
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            placeholder="What did you do or try to do this hour?"
            className="w-full rounded-xl border border-line bg-card px-3.5 py-2 text-sm text-main placeholder:text-muted/70 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="hourly-stuck" className="mb-1 block text-xs font-medium text-muted">
              Stuck task (optional)
            </label>
            <input
              id="hourly-stuck"
              type="text"
              value={stuckTask}
              onChange={(e) => setStuckTask(e.target.value)}
              placeholder="Task causing friction or avoidance"
              className="w-full rounded-xl border border-line bg-card px-3.5 py-2 text-sm text-main placeholder:text-muted/70 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
            />
          </div>
          <div>
            <label htmlFor="hourly-micro" className="mb-1 block text-xs font-medium text-muted">
              2-minute micro-step (optional)
            </label>
            <input
              id="hourly-micro"
              type="text"
              value={microStep}
              onChange={(e) => setMicroStep(e.target.value)}
              placeholder="Smallest possible first move"
              className="w-full rounded-xl border border-line bg-card px-3.5 py-2 text-sm text-main placeholder:text-muted/70 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 text-xs font-medium text-muted">Blocker reasons (optional)</div>
          <div className="flex flex-wrap gap-2">
            {BLOCKER_REASONS.map((reason) => {
              const active = blockers.includes(reason);
              return (
                <button
                  key={reason}
                  type="button"
                  onClick={() => toggleBlocker(reason)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? 'border-terracotta bg-terracotta-soft text-terracotta'
                      : 'border-line bg-card text-muted hover:text-main'
                  }`}
                >
                  {reason}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          className="rounded-xl bg-sage px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
        >
          Save Hourly Entry
        </button>
      </form>

      {/* Top Blocker Pattern */}
      {topBlocker && (
        <div className="flex items-start gap-3 rounded-2xl border border-terracotta/25 bg-terracotta-soft p-4">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
          <div className="text-xs leading-relaxed text-main">
            <span className="font-semibold">Top blocker pattern:</span>{' '}
            <span className="font-semibold text-terracotta">{topBlocker.name}</span>{' '}
            <span className="tabular-nums text-muted">({topBlocker.count}× logged)</span> —{' '}
            <span className="text-muted">{BLOCKER_ADVICE[topBlocker.name] ?? ''}</span>
          </div>
        </div>
      )}

      {/* Filter & Entries */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-main">
            Logged Hours{' '}
            <span className="tabular-nums text-xs font-normal text-muted">
              ({visibleLogs.length})
            </span>
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-line bg-app p-1 text-xs">
              <button
                type="button"
                onClick={() => setFilterMode('date')}
                className={`rounded-lg px-2.5 py-1 font-medium transition-colors ${
                  filterMode === 'date' ? 'bg-card text-sage shadow-sm' : 'text-muted'
                }`}
              >
                By Date
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className={`rounded-lg px-2.5 py-1 font-medium transition-colors ${
                  filterMode === 'all' ? 'bg-card text-sage shadow-sm' : 'text-muted'
                }`}
              >
                All Dates
              </button>
            </div>
            {filterMode === 'date' && (
              <input
                type="date"
                aria-label="Filter logs by date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value || todayKey)}
                className="rounded-xl border border-line bg-app px-2.5 py-1.5 text-xs text-main focus:border-sage focus:outline-none"
              />
            )}
          </div>
        </div>

        {visibleLogs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-app/30 px-4 py-6 text-center text-xs text-muted">
            No entries for this view yet. Log an hour above to start noticing patterns.
          </div>
        ) : (
          <div className="space-y-2.5">
            {visibleLogs.map((log) => (
              <div key={log.id} className="rounded-2xl border border-line bg-app/50 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="tabular-nums rounded-lg bg-card px-2 py-0.5 font-semibold text-main">
                        {formatReadableDate(log.date)} · {log.hour}
                      </span>
                      <span className="tabular-nums rounded-full bg-subtle px-2 py-0.5 font-medium text-sage">
                        Mood {log.mood}/5
                      </span>
                      <span className="tabular-nums rounded-full bg-terracotta-soft px-2 py-0.5 font-medium text-terracotta">
                        Fog {log.fog}/5
                      </span>
                    </div>
                    {log.activity && (
                      <div className="text-sm font-medium text-main">{log.activity}</div>
                    )}
                    {log.stuckTask && (
                      <div className="text-xs text-muted">
                        <span className="font-semibold text-main">Stuck on:</span> {log.stuckTask}
                      </div>
                    )}
                    {log.microStep && (
                      <div className="text-xs text-sage">
                        <span className="font-semibold">2m step:</span> {log.microStep}
                      </div>
                    )}
                    {log.blockers.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {log.blockers.map((b) => (
                          <span
                            key={b}
                            className="rounded-full bg-terracotta-soft px-2 py-0.5 text-[11px] font-medium text-terracotta"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteHourlyLog(log.id)}
                    aria-label={`Delete hourly log at ${log.hour}`}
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
