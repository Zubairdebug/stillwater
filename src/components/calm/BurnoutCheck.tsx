import { useMemo, useState } from 'react';
import { Gauge } from 'lucide-react';

export function BurnoutCheck() {
  const [drained, setDrained] = useState(3);
  const [detached, setDetached] = useState(2);
  const [ineffective, setIneffective] = useState(3);

  const guidance = useMemo(() => {
    const avg = (drained + detached + ineffective) / 3;
    const tips: string[] = [];

    if (drained >= 4) {
      tips.push(
        'Physical/mental tank is low: prioritize hydration, a balanced snack, and 10 minutes of horizontal no-agenda rest before pushing harder.',
      );
    }
    if (detached >= 4) {
      tips.push(
        'Numbness or cynicism often signals prolonged overload. Choose one gentle sensory comfort or low-pressure connection today.',
      );
    }
    if (ineffective >= 4) {
      tips.push(
        'Feeling ineffective distorts perspective when tired. Shrink today to ONE tiny 2-minute win so your brain registers completion.',
      );
    }

    if (avg >= 3.8) {
      return {
        label: 'High Stress Load',
        tone: 'terracotta' as const,
        summary: 'Your system is signaling depletion—not personal weakness. Shift into gentle triage mode today.',
        tips,
      };
    }
    if (avg >= 2.5) {
      return {
        label: 'Moderate Strain',
        tone: 'sage' as const,
        summary: 'You are carrying meaningful friction. Early pacing right now prevents deeper burnout later.',
        tips:
          tips.length > 0
            ? tips
            : ['Keep boundaries simple today, pause between tasks for 3 deep exhales, and protect your evening wind-down.'],
      };
    }
    return {
      label: 'Steady Capacity',
      tone: 'sage' as const,
      summary: 'Your stress load looks manageable right now—great moment to reinforce gentle rhythm anchors.',
      tips: ['Stay curious about what is keeping energy steady today, and avoid over-booking tomorrow.'],
    };
  }, [drained, detached, ineffective]);

  const axes = [
    {
      id: 'drained',
      label: 'Drained',
      hint: 'Physical or emotional exhaustion',
      value: drained,
      setter: setDrained,
    },
    {
      id: 'detached',
      label: 'Detached / Numb',
      hint: 'Disconnected, flat, or cynical',
      value: detached,
      setter: setDetached,
    },
    {
      id: 'ineffective',
      label: 'Feeling Ineffective',
      hint: 'Hard to feel progress or competence',
      value: ineffective,
      setter: setIneffective,
    },
  ];

  return (
    <section className="rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
      <div className="mb-5 flex items-start gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-subtle text-sage">
          <Gauge className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-main">
            Burnout &amp; Stress Load Check-in
          </h2>
          <p className="mt-0.5 text-sm text-muted">
            Slide all three axes (`1` low → `5` intense) for tailored recovery guidance.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {axes.map((axis) => (
          <div key={axis.id} className="rounded-2xl border border-line bg-app/50 p-4">
            <div className="mb-1 flex items-center justify-between gap-2">
              <label htmlFor={`burnout-${axis.id}`} className="text-sm font-semibold text-main">
                {axis.label}
              </label>
              <span className="tabular-nums rounded-full bg-subtle px-2 py-0.5 text-xs font-semibold text-sage">
                {axis.value}/5
              </span>
            </div>
            <p className="mb-3 text-xs text-muted">{axis.hint}</p>
            <input
              id={`burnout-${axis.id}`}
              type="range"
              min={1}
              max={5}
              step={1}
              value={axis.value}
              onChange={(e) => axis.setter(Number(e.target.value))}
              className="calm-slider w-full"
            />
          </div>
        ))}
      </div>

      <div
        className={`mt-5 rounded-2xl border p-4 ${
          guidance.tone === 'terracotta'
            ? 'border-terracotta/30 bg-terracotta-soft'
            : 'border-sage/30 bg-subtle/60'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`text-sm font-semibold ${
              guidance.tone === 'terracotta' ? 'text-terracotta' : 'text-sage'
            }`}
          >
            {guidance.label}
          </span>
          <span className="tabular-nums text-xs text-muted">
            Avg {((drained + detached + ineffective) / 3).toFixed(1)}/5
          </span>
        </div>
        <p className="mt-1.5 text-sm text-main">{guidance.summary}</p>
        <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-muted">
          {guidance.tips.map((tip) => (
            <li key={tip} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" aria-hidden="true" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
