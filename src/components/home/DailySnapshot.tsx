import { Brain, CheckSquare, Clock, Heart } from 'lucide-react';
import { CORTISOL_HABITS } from '../../data/cortisolHabits';
import { useStillwater } from '../../store/StillwaterContext';
import { getLocalDateString, isSameLocalDate } from '../../utils/date';

export function DailySnapshot() {
  const { feelingLogs, hourlyLogs, cbtEntries, cortisolChecklistState } = useStillwater();
  const todayKey = getLocalDateString();

  const feelingsToday = feelingLogs.filter((f) => isSameLocalDate(f.timestamp, todayKey)).length;
  const hoursToday = hourlyLogs.filter((h) => h.date === todayKey).length;
  const cbtToday = cbtEntries.filter((c) => c.date === todayKey).length;
  const cortisolToday = (cortisolChecklistState[todayKey] ?? []).length;

  const stats = [
    {
      label: 'Feelings logged',
      value: String(feelingsToday),
      hint: feelingsToday === 0 ? 'Name it to tame it' : 'Logged today',
      icon: Heart,
    },
    {
      label: 'Hours logged',
      value: String(hoursToday),
      hint: hoursToday === 0 ? 'Track mood & fog' : 'Captured today',
      icon: Clock,
    },
    {
      label: 'CBT entries',
      value: String(cbtToday),
      hint: cbtToday === 0 ? 'Gentle reframes' : 'Reframed today',
      icon: Brain,
    },
    {
      label: 'Cortisol habits',
      value: `${cortisolToday}/${CORTISOL_HABITS.length}`,
      hint: cortisolToday === CORTISOL_HABITS.length ? 'Full rhythm met' : 'Daily anchors',
      icon: CheckSquare,
    },
  ];

  return (
    <section className="space-y-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-base font-semibold tracking-tight text-main sm:text-lg">
          Today&apos;s Saved Snapshot
        </h2>
        <span className="tabular-nums text-xs text-muted">{todayKey}</span>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-line bg-card p-4 shadow-soft"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted">{stat.label}</span>
                <Icon className="h-4 w-4 text-sage" aria-hidden="true" />
              </div>
              <div className="tabular-nums mt-2 text-2xl font-semibold tracking-tight text-main">
                {stat.value}
              </div>
              <div className="mt-0.5 text-xs text-muted">{stat.hint}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
