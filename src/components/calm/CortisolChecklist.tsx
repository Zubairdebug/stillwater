import { useState } from 'react';
import { Check, Calendar } from 'lucide-react';
import { CORTISOL_HABITS } from '../../data/cortisolHabits';
import { useStillwater } from '../../store/StillwaterContext';
import { formatReadableDate, getLocalDateString } from '../../utils/date';

export function CortisolChecklist() {
  const { cortisolChecklistState, toggleCortisolHabit } = useStillwater();
  const [selectedDate, setSelectedDate] = useState(getLocalDateString());

  const completedIds = cortisolChecklistState[selectedDate] ?? [];
  const pct = Math.round((completedIds.length / CORTISOL_HABITS.length) * 100);

  return (
    <section className="rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-main">
            Daily Cortisol Rhythm Checklist
          </h2>
          <p className="mt-0.5 text-sm text-muted">
            Gentle circadian anchors for {formatReadableDate(selectedDate)}.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 rounded-xl border border-line bg-app px-3 py-2 text-xs font-medium text-main">
          <Calendar className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value || getLocalDateString())}
            className="bg-transparent text-xs text-main focus:outline-none"
          />
        </label>
      </div>

      <div className="mb-2 flex items-center justify-between text-xs text-muted">
        <span>Progress</span>
        <span className="tabular-nums font-semibold text-sage">
          {completedIds.length}/{CORTISOL_HABITS.length} ({pct}%)
        </span>
      </div>
      <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-subtle">
        <div
          className="h-full rounded-full bg-sage transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {CORTISOL_HABITS.map((habit) => {
          const isChecked = completedIds.includes(habit.id);
          return (
            <button
              key={habit.id}
              type="button"
              onClick={() => toggleCortisolHabit(selectedDate, habit.id)}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${
                isChecked
                  ? 'border-sage/40 bg-subtle/60'
                  : 'border-line bg-app/40 hover:bg-subtle/40'
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  isChecked ? 'border-sage bg-sage text-white' : 'border-muted/40 bg-card'
                }`}
              >
                {isChecked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              </span>
              <span className="min-w-0">
                <span
                  className={`block text-sm font-semibold ${
                    isChecked ? 'text-sage line-through decoration-sage/50' : 'text-main'
                  }`}
                >
                  {habit.title}
                </span>
                <span className="mt-0.5 block text-xs text-muted">{habit.detail}</span>
                <span className="mt-1 block text-[11px] text-muted/85">{habit.why}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
