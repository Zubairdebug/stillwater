import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Check, Eye } from 'lucide-react';
import { DAILY_HABIT_OPTIONS } from '../../data/cortisolHabits';
import { useStillwater } from '../../store/StillwaterContext';
import { getLocalDateString } from '../../utils/date';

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

export function DailyCheckinChart() {
  const { checkins, addCheckin, theme, showToast } = useStillwater();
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

  const axisColor = theme === 'dark' ? '#A2B0A9' : '#5E6B65';
  const gridColor = theme === 'dark' ? '#2C3933' : '#E2E8E4';
  const moodColor = theme === 'dark' ? '#7BA693' : '#4A6B5D';
  const anxColor = theme === 'dark' ? '#D47E72' : '#B85C4F';
  const energyColor = theme === 'dark' ? '#D3AE72' : '#B5883D';

  return (
    <section className="space-y-6 rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-main">
          Daily Check-in &amp; Trend Chart
        </h2>
        <p className="mt-0.5 text-sm text-muted">
          Track Mood, Anxiety/Overwhelm, and Energy/Clarity gently over time.
        </p>
      </div>

      {/* Daily Check-in Sliders */}
      <div className="space-y-4 rounded-2xl border border-line bg-app/50 p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <label htmlFor="ci-mood" className="font-semibold text-main">
                Mood
              </label>
              <span className="tabular-nums font-semibold text-sage">{mood}/5</span>
            </div>
            <input
              id="ci-mood"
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
              <label htmlFor="ci-anx" className="font-semibold text-main">
                Anxiety / Overwhelm
              </label>
              <span className="tabular-nums font-semibold text-terracotta">{anxiety}/5</span>
            </div>
            <input
              id="ci-anx"
              type="range"
              min={1}
              max={5}
              value={anxiety}
              onChange={(e) => setAnxiety(Number(e.target.value))}
              className="calm-slider w-full"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <label htmlFor="ci-energy" className="font-semibold text-main">
                Energy / Clarity
              </label>
              <span className="tabular-nums font-semibold text-main">{energy}/5</span>
            </div>
            <input
              id="ci-energy"
              type="range"
              min={1}
              max={5}
              value={energy}
              onChange={(e) => setEnergy(Number(e.target.value))}
              className="calm-slider w-full"
            />
          </div>
        </div>

        <div>
          <div className="mb-2 text-xs font-medium text-muted">Daily supportive habits</div>
          <div className="flex flex-wrap gap-2">
            {DAILY_HABIT_OPTIONS.map((h) => {
              const active = habits.includes(h);
              return (
                <button
                  key={h}
                  type="button"
                  onClick={() => toggleHabit(h)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? 'border-sage bg-subtle text-sage'
                      : 'border-line bg-card text-muted hover:text-main'
                  }`}
                >
                  {active && <Check className="h-3 w-3" aria-hidden="true" />}
                  <span>{h}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="rounded-xl bg-sage px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
        >
          Save Daily Check-in ({todayKey})
        </button>
      </div>

      {/* Interactive Chart */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-xl border border-line bg-app p-1 text-xs">
            {(
              [
                { id: '7d', label: '7-Day' },
                { id: '30d', label: '30-Day' },
                { id: 'all', label: 'All' },
              ] as Array<{ id: RangeOption; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setPreviewSample(false);
                  setRange(opt.id);
                }}
                className={`rounded-lg px-3 py-1 font-medium transition-colors ${
                  !previewSample && range === opt.id
                    ? 'bg-card text-sage shadow-sm'
                    : 'text-muted hover:text-main'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPreviewSample((p) => !p)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              previewSample
                ? 'border-sage bg-subtle text-sage'
                : 'border-line bg-card text-muted hover:bg-subtle hover:text-main'
            }`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{previewSample ? 'Showing 7-Day Sample' : 'Preview 7-Day Sample'}</span>
          </button>
        </div>

        {chartData.length === 0 ? (
          <div className="flex h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-app/40 px-4 text-center">
            <p className="text-sm font-medium text-main">No check-in points yet</p>
            <p className="mt-1 max-w-xs text-xs text-muted">
              Save today&apos;s check-in above, or tap &ldquo;Preview 7-Day Sample&rdquo; to see
              how your trend chart looks.
            </p>
          </div>
        ) : (
          <div className="h-[260px] w-full min-w-0 rounded-2xl border border-line bg-app/30 p-2 sm:p-4">
            <ResponsiveContainer width="100%" height={240} minWidth={200} minHeight={220}>
              <LineChart data={chartData} margin={{ top: 8, right: 16, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: axisColor, fontSize: 11 }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                />
                <YAxis
                  domain={[1, 5]}
                  ticks={[1, 2, 3, 4, 5]}
                  tick={{ fill: axisColor, fontSize: 11 }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: theme === 'dark' ? '#1F2824' : '#FFFFFF',
                    borderColor: gridColor,
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line
                  type="monotone"
                  dataKey="mood"
                  name="Mood"
                  stroke={moodColor}
                  strokeWidth={2.5}
                  dot={{ r: 3.5 }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="anxiety"
                  name="Anxiety"
                  stroke={anxColor}
                  strokeWidth={2.5}
                  dot={{ r: 3.5 }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="energy"
                  name="Energy"
                  stroke={energyColor}
                  strokeWidth={2.5}
                  dot={{ r: 3.5 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </section>
  );
}
