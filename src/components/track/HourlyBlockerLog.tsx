import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { BLOCKER_REASONS } from '../../data/cortisolHabits';
import { useStillwater } from '../../store/StillwaterContext';
import {
  formatReadableDate,
  generateId,
  getCurrentHourSlot,
  getLocalDateString,
  HOUR_SLOTS,
} from '../../utils/date';
import { DeleteButton, Panel, Slider } from '../ui/kit';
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
    <div className="stack">
      <TwoMinUnfreezeTimer activeStep={microStep || stuckTask || undefined} />

      <Panel title="Log an hour" sub="Notice mood, fog, and friction across the day, without judgment.">
        <form onSubmit={handleSubmit} className="grid gap-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="hourly-date" className="label">
                Date
              </label>
              <input id="hourly-date" type="date" value={date} onChange={(e) => setDate(e.target.value || todayKey)} className="field" />
            </div>
            <div>
              <label htmlFor="hourly-slot" className="label">
                Hour
              </label>
              <select id="hourly-slot" value={hour} onChange={(e) => setHour(e.target.value)} className="field">
                {HOUR_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
            <Slider id="hourly-mood" label="Mood" hint="1 low, 5 good" value={mood} onChange={setMood} />
            <Slider id="hourly-fog" label="Brain fog" hint="1 clear, 5 heavy" value={fog} onChange={setFog} />
          </div>

          <div>
            <label htmlFor="hourly-activity" className="label">
              What did you do, or try to do?
            </label>
            <input id="hourly-activity" type="text" value={activity} onChange={(e) => setActivity(e.target.value)} className="field" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="hourly-stuck" className="label">
                Stuck on (optional)
              </label>
              <input id="hourly-stuck" type="text" value={stuckTask} onChange={(e) => setStuckTask(e.target.value)} className="field" />
            </div>
            <div>
              <label htmlFor="hourly-micro" className="label">
                Smallest first move (optional)
              </label>
              <input id="hourly-micro" type="text" value={microStep} onChange={(e) => setMicroStep(e.target.value)} className="field" />
            </div>
          </div>
          <div role="group" aria-labelledby="blocker-label">
            <p id="blocker-label" className="label">
              What’s in the way? (optional)
            </p>
            <div className="chips">
              {BLOCKER_REASONS.map((reason) => (
                <button
                  key={reason}
                  type="button"
                  className="chip"
                  aria-pressed={blockers.includes(reason)}
                  onClick={() => toggleBlocker(reason)}
                >
                  {reason}
                </button>
              ))}
            </div>
          </div>
          <button type="submit" className="btn btn-ink justify-self-start">
            Save this hour
          </button>
        </form>
      </Panel>

      <Panel
        title="Logged hours"
        aside={
          <div className="flex flex-wrap items-center gap-3">
            <div className="seg glass" role="group" aria-label="Which hours to show">
              <button type="button" aria-pressed={filterMode === 'date'} onClick={() => setFilterMode('date')}>
                One day
              </button>
              <button type="button" aria-pressed={filterMode === 'all'} onClick={() => setFilterMode('all')}>
                All days
              </button>
            </div>
            {filterMode === 'date' && (
              <input
                type="date"
                aria-label="Day to show"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value || todayKey)}
                className="field !w-auto"
              />
            )}
          </div>
        }
      >
        {topBlocker && (
          <div className="mb-8 border-t border-line pt-6">
            <p className="text-sm text-soft">
              Most common blocker, logged {topBlocker.count} {topBlocker.count === 1 ? 'time' : 'times'}
            </p>
            <p className="serif mt-1 text-[34px] leading-tight tracking-[-0.02em]">{topBlocker.name}</p>
            <p className="mt-2 max-w-[60ch]">{BLOCKER_ADVICE[topBlocker.name] ?? ''}</p>
          </div>
        )}

        {visibleLogs.length === 0 ? (
          <p className="empty">Nothing logged here yet. Save an hour above to start noticing patterns.</p>
        ) : (
          <ul>
            {visibleLogs.map((log) => (
              <li key={log.id} className="row flex-wrap sm:flex-nowrap">
                <div className="mono w-28 shrink-0 pt-1.5 text-soft">
                  <div className="text-ink">{log.hour}</div>
                  <div>{formatReadableDate(log.date)}</div>
                </div>
                <div className="order-3 min-w-0 basis-full break-words sm:order-none sm:flex-1 sm:basis-0">
                  <p className="serif sub">{log.activity || log.stuckTask}</p>
                  {log.activity && log.stuckTask && <p className="mt-1">Stuck on {log.stuckTask}</p>}
                  {log.microStep && <p className="mt-1">First move: {log.microStep}</p>}
                  {log.blockers.length > 0 && <p className="mt-1 text-sm text-soft">{log.blockers.join(', ')}</p>}
                </div>
                <div className="mono ml-auto pt-1.5 text-right text-soft">
                  <div>Mood {log.mood}/5</div>
                  <div>Fog {log.fog}/5</div>
                </div>
                <DeleteButton label={`Delete hourly log at ${log.hour}`} onClick={() => deleteHourlyLog(log.id)} />
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}
