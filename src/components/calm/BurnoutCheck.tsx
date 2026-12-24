import { useMemo, useState } from 'react';
import { InnerWeather } from '../ui/InnerWeather';
import { Panel, Slider } from '../ui/kit';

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
        summary: 'Your system is signaling depletion—not personal weakness. Shift into gentle triage mode today.',
        tips,
      };
    }
    if (avg >= 2.5) {
      return {
        label: 'Moderate Strain',
        summary: 'You are carrying meaningful friction. Early pacing right now prevents deeper burnout later.',
        tips:
          tips.length > 0
            ? tips
            : ['Keep boundaries simple today, pause between tasks for 3 deep exhales, and protect your evening wind-down.'],
      };
    }
    return {
      label: 'Steady Capacity',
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
    <Panel title="Burnout check-in" sub="Move each slider to where you are today. The water shows how much you are carrying.">
      <div className="split">
        <div>
          <InnerWeather mood={6 - ineffective} anxiety={drained} energy={6 - detached} />
          <div className="mt-6" aria-live="polite">
            <p className="serif text-[30px] leading-tight tracking-[-0.02em]">{guidance.label}</p>
            <p className="mono mt-1 text-soft">
              Average {((drained + detached + ineffective) / 3).toFixed(1)} of 5
            </p>
          </div>
        </div>
        <div className="grid gap-5">
          {axes.map((axis) => (
            <Slider
              key={axis.id}
              id={`burnout-${axis.id}`}
              label={axis.label}
              hint={axis.hint}
              value={axis.value}
              onChange={axis.setter}
            />
          ))}
          <div className="border-t border-line pt-5">
            <p>{guidance.summary}</p>
            <ul className="mt-3 grid gap-2.5 text-soft">
              {guidance.tips.map((tip) => (
                <li key={tip} className="flex items-baseline gap-3">
                  <span className="dot -translate-y-0.5" aria-hidden="true" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Panel>
  );
}
