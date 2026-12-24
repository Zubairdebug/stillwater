import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { DAILY_HABIT_OPTIONS } from '../../data/cortisolHabits';
import { useStillwater } from '../../store/StillwaterContext';
import { formatReadableDate, getLocalDateString } from '../../utils/date';
import { InnerWeather } from '../ui/InnerWeather';
import { Panel, Slider } from '../ui/kit';

const SAMPLE_7_DAYS = [
  { label: 'Day 1', mood: 2, anxiety: 4, energy: 2 },
  { label: 'Day 2', mood: 3, anxiety: 4, energy: 3 },
  { label: 'Day 3', mood: 3, anxiety: 3, energy: 3 },
  { label: 'Day 4', mood: 4, anxiety: 3, energy: 4 },
  { label: 'Day 5', mood: 3, anxiety: 2, energy: 3 },
  { label: 'Day 6', mood: 4, anxiety: 2, energy: 4 },
  { label: 'Day 7', mood: 4, anxiety: 2, energy: 5 },
];

type RangeOption = '7d' | '30d' | 'all';

const RANGES: Array<{ id: RangeOption; label: string }> = [
  { id: '7d', label: '7 days' },
  { id: '30d', label: '30 days' },
  { id: 'all', label: 'All' },
];

const SERIES = [
  { key: 'mood', name: 'Mood', color: 'var(--s-mood)' },
  { key: 'anxiety', name: 'Anxiety', color: 'var(--s-anxiety)' },
  { key: 'energy', name: 'Energy', color: 'var(--s-energy)' },
] as const;

const AXIS_TICK = { fill: 'var(--ink-soft)', fontSize: 12 };

/** "Thu, Dec 24" becomes "Dec 24"; sample labels pass through. */
const shortDate = (label: string) => formatReadableDate(label).replace(/^\w+,\s*/, '');

export function DailyCheckinChart() {
  const { checkins, addCheckin, showToast } = useStillwater();
  const todayKey = getLocalDateString();
  const existingToday = checkins.find((c) => c.label === todayKey);

  const [mood, setMood] = useState(existingToday?.mood ?? 3);
  const [anxiety, setAnxiety] = useState(existingToday?.anxiety ?? 3);
  const [energy, setEnergy] = useState(existingToday?.energy ?? 3);
  const [habits, setHabits] = useState<string[]>(existingToday?.habits ?? []);
  const [range, setRange] = useState<RangeOption>('7d');
  const [previewSample, setPreviewSample] = useState(false);

  const toggleHabit = (h: string) => {
    setHabits((prev) => (prev.includes(h) ? prev.filter((x) => x !== h) : [...prev, h]));
  };

  const handleSave = () => {
    addCheckin({
      label: todayKey,
      mood,
      anxiety,
      energy,
      habits,
    });
    setPreviewSample(false);
    showToast('Saved daily check-in.');
  };

  const chartData = useMemo(() => {
    if (previewSample) return SAMPLE_7_DAYS;
    if (range === '7d') return checkins.slice(-7);
    if (range === '30d') return checkins.slice(-30);
    return checkins;
  }, [checkins, previewSample, range]);

  const latest = chartData[chartData.length - 1];

  return (
    <div className="stack">
      <Panel title="Inner weather" sub="Set today’s mood, anxiety, and energy. The picture follows.">
        <div className="split">
          <InnerWeather mood={mood} anxiety={anxiety} energy={energy} />
          <div className="grid gap-4">
            <Slider id="ci-mood" label="Mood" hint="Lifts the sun" value={mood} onChange={setMood} fill="var(--s-mood)" />
            <Slider
              id="ci-anx"
              label="Anxiety or overwhelm"
              hint="Stirs the water"
              value={anxiety}
              onChange={setAnxiety}
              fill="var(--s-anxiety)"
            />
            <Slider
              id="ci-energy"
              label="Energy or clarity"
              hint="Adds more light"
              value={energy}
              onChange={setEnergy}
              fill="var(--s-energy)"
            />
          </div>
        </div>

        <div className="mt-9 border-t border-line pt-7" role="group" aria-labelledby="habit-label">
          <p id="habit-label" className="label">
            What supported you today?
          </p>
          <div className="chips">
            {DAILY_HABIT_OPTIONS.map((h) => (
              <button key={h} type="button" className="chip" aria-pressed={habits.includes(h)} onClick={() => toggleHabit(h)}>
                {h}
              </button>
            ))}
          </div>
        </div>
        <button type="button" className="btn btn-ink mt-8" onClick={handleSave}>
          {existingToday ? 'Update today’s check-in' : 'Save today’s check-in'}
        </button>
      </Panel>

      <Panel
        title="Over time"
        aside={
          <div className="flex flex-wrap items-center gap-3">
            <div className="seg glass" role="group" aria-label="Time range">
              {RANGES.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={!previewSample && range === opt.id}
                  onClick={() => {
                    setPreviewSample(false);
                    setRange(opt.id);
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <button type="button" className="chip" aria-pressed={previewSample} onClick={() => setPreviewSample((p) => !p)}>
              Example week
            </button>
          </div>
        }
      >
        {!latest ? (
          <p className="empty">
            No check-ins yet. Save today’s above, or choose “Example week” to see how your trend will look.
          </p>
        ) : (
          <>
            <ul className="mb-5 flex flex-wrap gap-x-7 gap-y-2 text-sm">
              {SERIES.map((s) => (
                <li key={s.key} className="flex items-center gap-2.5">
                  <span className="h-[3px] w-5 rounded-full" style={{ background: s.color }} aria-hidden="true" />
                  {s.name}
                  <span className="mono text-soft">{latest[s.key]}/5</span>
                </li>
              ))}
              {previewSample && <li className="text-soft">Example data, not yours</li>}
            </ul>
            <div className="h-[280px] w-full min-w-0" aria-hidden="true">
              <ResponsiveContainer width="100%" height={280} minWidth={200}>
                <LineChart data={chartData} margin={{ top: 10, right: 14, left: -30, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke="var(--hairline)" />
                  <XAxis
                    dataKey="label"
                    tickFormatter={shortDate}
                    tick={AXIS_TICK}
                    axisLine={false}
                    tickLine={false}
                    tickMargin={10}
                    minTickGap={28}
                    padding={{ left: 8, right: 8 }}
                  />
                  <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={AXIS_TICK} axisLine={false} tickLine={false} />
                  <Tooltip
                    labelFormatter={(label) => shortDate(String(label))}
                    cursor={{ stroke: 'var(--ink-faint)', strokeWidth: 1 }}
                    contentStyle={{
                      background: 'var(--canvas)',
                      border: '1px solid var(--hairline)',
                      borderRadius: 14,
                      fontSize: 13,
                      padding: '10px 14px',
                    }}
                    labelStyle={{ color: 'var(--ink-soft)' }}
                    itemStyle={{ color: 'var(--ink)', padding: 0 }}
                  />
                  {SERIES.map((s) => (
                    <Line
                      key={s.key}
                      type="monotone"
                      dataKey={s.key}
                      name={s.name}
                      stroke={s.color}
                      strokeWidth={2}
                      dot={{ r: 4, fill: s.color, stroke: 'var(--canvas)', strokeWidth: 2 }}
                      activeDot={{ r: 6, fill: s.color, stroke: 'var(--canvas)', strokeWidth: 2 }}
                      isAnimationActive={false}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
            <details className="mt-5 border-t border-line pt-4">
              <summary className="flex min-h-[44px] cursor-pointer items-center text-sm">Show as a table</summary>
              <div className="max-h-72 overflow-auto">
                <table className="mono w-full text-left">
                  <thead className="text-soft">
                    <tr>
                      <th className="py-2 font-normal">Day</th>
                      {SERIES.map((s) => (
                        <th key={s.key} className="py-2 text-right font-normal">
                          {s.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[...chartData].reverse().map((row) => (
                      <tr key={row.label} className="border-t border-line">
                        <td className="py-2">{shortDate(row.label)}</td>
                        {SERIES.map((s) => (
                          <td key={s.key} className="py-2 text-right">
                            {row[s.key]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </>
        )}
      </Panel>
    </div>
  );
}
