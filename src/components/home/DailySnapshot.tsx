import { CORTISOL_HABITS } from '../../data/cortisolHabits';
import { useStillwater } from '../../store/StillwaterContext';
import { formatReadableDate, getLocalDateString, isSameLocalDate } from '../../utils/date';

export function DailySnapshot() {
  const { feelingLogs, hourlyLogs, cbtEntries, cortisolChecklistState } = useStillwater();
  const todayKey = getLocalDateString();

  const feelings = feelingLogs.filter((f) => isSameLocalDate(f.timestamp, todayKey)).length;
  const hours = hourlyLogs.filter((h) => h.date === todayKey).length;
  const cbt = cbtEntries.filter((c) => c.date === todayKey).length;
  const cortisol = (cortisolChecklistState[todayKey] ?? []).length;

  const stats = [
    { label: 'Feelings named', value: feelings },
    { label: 'Hours logged', value: hours },
    { label: 'Thoughts reframed', value: cbt },
    { label: `Daily anchors, of ${CORTISOL_HABITS.length}`, value: cortisol },
  ];

  return (
    <section aria-label="Today so far">
      <div className="mb-7 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="serif text-[32px] leading-tight tracking-[-0.02em]">Today so far</h2>
        <span className="mono text-soft">{formatReadableDate(todayKey)}</span>
      </div>
      <dl className="ledger">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end">
            <dt className="text-sm text-soft">{stat.label}</dt>
            <dd className="serif">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
