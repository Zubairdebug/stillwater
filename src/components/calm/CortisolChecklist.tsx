import { useState } from 'react';
import { CORTISOL_HABITS } from '../../data/cortisolHabits';
import { useStillwater } from '../../store/StillwaterContext';
import { formatReadableDate, getLocalDateString } from '../../utils/date';
import { Panel, Tick } from '../ui/kit';

/** Where each anchor sits along the day, in the same order as CORTISOL_HABITS. */
const DAY_POINTS = [
  { x: 60, y: 96 },
  { x: 142, y: 28 },
  { x: 318, y: 92 },
  { x: 236, y: 60 },
  { x: 490, y: 142 },
  { x: 404, y: 122 },
];

export function CortisolChecklist() {
  const { cortisolChecklistState, toggleCortisolHabit } = useStillwater();
  const [selectedDate, setSelectedDate] = useState(getLocalDateString());

  const completedIds = cortisolChecklistState[selectedDate] ?? [];

  return (
    <Panel
      title="Daily rhythm"
      sub="Cortisol naturally peaks in the morning and eases by night. Six anchors help it keep that shape."
      aside={
        <label className="text-[13px] font-medium">
          <span className="sr-only">Date</span>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value || getLocalDateString())}
            className="field"
          />
        </label>
      }
    >
      <svg viewBox="0 0 560 176" className="art mx-auto max-w-[760px]" aria-hidden="true">
        <path className="thin" d="M10 160H550" />
        <path
          className="ac fl"
          d="M10 128C44 122 62 92 88 56C108 28 146 10 176 40C214 78 268 60 318 92C372 126 430 128 550 150V160H10Z"
          style={{ stroke: 'none' }}
        />
        <path
          className="ac"
          d="M10 128C44 122 62 92 88 56C108 28 146 10 176 40C214 78 268 60 318 92C372 126 430 128 550 150"
        />
        {CORTISOL_HABITS.map((habit, i) => {
          const on = completedIds.includes(habit.id);
          return (
            <circle
              key={habit.id}
              cx={DAY_POINTS[i].x}
              cy={DAY_POINTS[i].y}
              r={on ? 9 : 6}
              fill={on ? 'var(--tone)' : 'var(--canvas)'}
              stroke="var(--tone)"
              strokeWidth="1.7"
              style={{ transition: 'all 400ms ease' }}
            />
          );
        })}
      </svg>
      <div className="mono mx-auto mt-1 flex max-w-[760px] justify-between text-soft">
        <span>Morning</span>
        <span>Afternoon</span>
        <span>Night</span>
      </div>

      <p className="mt-9 pb-4 text-sm text-soft" aria-live="polite">
        {completedIds.length} of {CORTISOL_HABITS.length} for {formatReadableDate(selectedDate)}
      </p>
      <div className="grid gap-x-12 md:grid-cols-2">
        {CORTISOL_HABITS.map((habit) => {
          const on = completedIds.includes(habit.id);
          return (
            <button
              key={habit.id}
              type="button"
              className="row"
              aria-pressed={on}
              onClick={() => toggleCortisolHabit(selectedDate, habit.id)}
            >
              <Tick on={on} />
              <span className="min-w-0">
                <span className="serif sub block">{habit.title}</span>
                <span className="mt-1 block">{habit.detail}</span>
                <span className="mt-0.5 block text-sm text-soft">{habit.why}</span>
              </span>
            </button>
          );
        })}
      </div>
    </Panel>
  );
}
