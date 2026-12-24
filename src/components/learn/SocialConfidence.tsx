import { useMemo, useState, type FormEvent } from 'react';
import { Plus } from 'lucide-react';
import { OUTWARD_RESET_ITEMS, SAFETY_BEHAVIORS } from '../../data/safetyHabits';
import { useStillwater } from '../../store/StillwaterContext';
import { formatReadableDate, generateId, getLocalDateString } from '../../utils/date';
import { DeleteButton, Panel, Slider, Tick, TickButton } from '../ui/kit';

export function SocialConfidence() {
  const {
    socialExperiments,
    addSocialExperiment,
    deleteSocialExperiment,
    socialLadder,
    addSocialLadderStep,
    toggleSocialLadderStep,
    deleteSocialLadderStep,
    showToast,
  } = useStillwater();

  // Outward Focus Reset checklist
  const [resetChecked, setResetChecked] = useState<Record<string, boolean>>({});

  // Safety behavior spotter
  const [selectedBehaviorId, setSelectedBehaviorId] = useState(SAFETY_BEHAVIORS[0].id);
  const activeBehavior =
    SAFETY_BEHAVIORS.find((b) => b.id === selectedBehaviorId) ?? SAFETY_BEHAVIORS[0];

  // Social Experiment Logger
  const [situation, setSituation] = useState('');
  const [dropped, setDropped] = useState('');
  const [prediction, setPrediction] = useState('');
  const [predAnx, setPredAnx] = useState(65);
  const [reality, setReality] = useState('');
  const [actAnx, setActAnx] = useState(30);

  // Confidence Ladder custom rung
  const [ladderText, setLadderText] = useState('');
  const [ladderDistress, setLadderDistress] = useState(40);

  const sortedLadder = useMemo(
    () => [...socialLadder].sort((a, b) => a.distress - b.distress),
    [socialLadder],
  );

  const handleSaveExperiment = (e: FormEvent) => {
    e.preventDefault();
    if (!situation.trim()) {
      showToast('Describe the social situation first.', 'terracotta');
      return;
    }
    addSocialExperiment({
      id: generateId('soc'),
      date: getLocalDateString(),
      situation: situation.trim(),
      dropped: dropped.trim(),
      prediction: prediction.trim(),
      reality: reality.trim(),
      predAnx,
      actAnx,
    });
    setSituation('');
    setDropped('');
    setPrediction('');
    setReality('');
    showToast('Saved social experiment.');
  };

  const handleAddLadderStep = (e: FormEvent) => {
    e.preventDefault();
    if (!ladderText.trim()) return;
    addSocialLadderStep({
      id: generateId('lad'),
      text: ladderText.trim(),
      distress: ladderDistress,
      done: false,
    });
    setLadderText('');
    showToast('Added step to Confidence Ladder.');
  };

  return (
    <div className="stack">
      <Panel title="Before you speak" sub="From the Clark and Wells CBT model: moving attention outward loosens self-consciousness.">
        <div className="grid gap-x-12 md:grid-cols-2">
          {OUTWARD_RESET_ITEMS.map((item) => {
            const done = Boolean(resetChecked[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                className="row"
                aria-pressed={done}
                onClick={() => setResetChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
              >
                <Tick on={done} />
                <span>
                  <span className="serif sub block">{item.label}</span>
                  <span className="mt-1 block text-soft">{item.detail}</span>
                </span>
              </button>
            );
          })}
        </div>
      </Panel>

      <Panel title="Safety habits" sub="Choose one to see why it backfires, and one gentle experiment to try instead.">
        <div className="chips mb-9" role="group" aria-label="Safety habits">
          {SAFETY_BEHAVIORS.map((b) => (
            <button key={b.id} type="button" className="chip" aria-pressed={b.id === selectedBehaviorId} onClick={() => setSelectedBehaviorId(b.id)}>
              {b.name}
            </button>
          ))}
        </div>
        <div className="grid gap-x-12 gap-y-7 md:grid-cols-2" aria-live="polite">
          <div className="border-t border-line pt-4">
            <h3 className="text-sm font-medium">What it’s trying to do</h3>
            <p className="mt-1.5 text-soft">{activeBehavior.protectiveIntent}</p>
          </div>
          <div className="border-t border-line pt-4">
            <h3 className="text-sm font-medium">Why it backfires</h3>
            <p className="mt-1.5 text-soft">{activeBehavior.whyItBackfires}</p>
          </div>
          <div className="border-t border-tone pt-4 md:col-span-2">
            <h3 className="text-sm font-medium">Try this instead</h3>
            <p className="serif mt-2 max-w-[40ch] text-[clamp(24px,2.8vw,32px)] leading-[1.2] tracking-[-0.018em]">
              {activeBehavior.experimentInstead}
            </p>
          </div>
        </div>
      </Panel>

      <Panel title="Prediction and reality" sub="Test an anxious forecast against what actually happened.">
        <form onSubmit={handleSaveExperiment} className="grid gap-x-12 gap-y-6 md:grid-cols-2">
          <div>
            <label htmlFor="soc-sit" className="label">
              Situation
            </label>
            <input id="soc-sit" type="text" value={situation} onChange={(e) => setSituation(e.target.value)} placeholder="Shared an idea in team check-in" className="field" />
          </div>
          <div>
            <label htmlFor="soc-dropped" className="label">
              Safety habit you dropped
            </label>
            <input id="soc-dropped" type="text" value={dropped} onChange={(e) => setDropped(e.target.value)} placeholder="Rehearsing every line" className="field" />
          </div>
          <div className="grid gap-4">
            <div>
              <label htmlFor="soc-pred" className="label">
                What you feared
              </label>
              <input id="soc-pred" type="text" value={prediction} onChange={(e) => setPrediction(e.target.value)} placeholder="People will look bored" className="field" />
            </div>
            <Slider id="soc-pred-anx" label="Predicted anxiety" value={predAnx} onChange={setPredAnx} min={0} max={100} />
          </div>
          <div className="grid gap-4">
            <div>
              <label htmlFor="soc-real" className="label">
                What happened
              </label>
              <input id="soc-real" type="text" value={reality} onChange={(e) => setReality(e.target.value)} placeholder="Two people built on it" className="field" />
            </div>
            <Slider id="soc-act-anx" label="Actual anxiety" value={actAnx} onChange={setActAnx} min={0} max={100} />
          </div>
          <button type="submit" className="btn btn-ink justify-self-start">
            Save experiment
          </button>
        </form>

        <div className="mt-12">
          {socialExperiments.length === 0 ? (
            <p className="empty">No experiments yet. Real evidence shrinks social fears faster than reassurance.</p>
          ) : (
            <ul>
              {socialExperiments.map((exp) => (
                <li key={exp.id} className="row">
                  <div className="min-w-0 flex-1 break-words">
                    <p className="mono text-soft">{formatReadableDate(exp.date)}</p>
                    <p className="serif sub mt-1">{exp.situation}</p>
                    {exp.dropped && <p className="mt-1 text-sm text-soft">Dropped: {exp.dropped}</p>}
                    <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-10">
                      <Forecast label="Feared" value={exp.predAnx} text={exp.prediction} />
                      <Forecast label="Happened" value={exp.actAnx} text={exp.reality} strong />
                    </div>
                  </div>
                  <DeleteButton label={`Delete experiment ${exp.situation}`} onClick={() => deleteSocialExperiment(exp.id)} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </Panel>

      <Panel
        title="Confidence ladder"
        sub="Easiest first. Each step up is a little more distressing than the last, from 0 to 100."
        aside={
          <span className="mono pt-3 text-soft">
            {sortedLadder.filter((s) => s.done).length} of {sortedLadder.length} climbed
          </span>
        }
      >
        <ol>
          {sortedLadder.map((step) => (
            <li key={step.id} className="flex items-center gap-4 pt-4">
              <TickButton on={step.done} label={step.text} onClick={() => toggleSocialLadderStep(step.id)} />
              <div className="min-w-0 flex-1">
                <div className="flex items-end justify-between gap-4 pb-2.5">
                  <span className={`serif min-w-0 break-words text-[21px] leading-snug tracking-[-0.01em] ${step.done ? 'text-soft' : ''}`}>
                    {step.text}
                  </span>
                  <span className="mono pb-1">{step.distress}</span>
                </div>
                <div className="h-[3px] rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-tone"
                    style={{ width: `${Math.max(2, step.distress)}%`, opacity: step.done ? 1 : 0.45 }}
                  />
                </div>
              </div>
              <DeleteButton label={`Delete step ${step.text}`} onClick={() => deleteSocialLadderStep(step.id)} />
            </li>
          ))}
        </ol>

        <form onSubmit={handleAddLadderStep} className="mt-11 grid items-end gap-5 border-t border-line pt-8 md:grid-cols-[minmax(0,1fr)_220px_auto]">
          <div>
            <label htmlFor="ladder-text" className="label">
              Add your own step
            </label>
            <input id="ladder-text" type="text" value={ladderText} onChange={(e) => setLadderText(e.target.value)} placeholder="Ask a coworker about their weekend" className="field" />
          </div>
          <Slider id="ladder-distress" label="Distress" value={ladderDistress} onChange={setLadderDistress} min={0} max={100} step={5} />
          <button type="submit" className="btn btn-ink justify-self-start">
            <Plus aria-hidden="true" />
            <span>Add step</span>
          </button>
        </form>
      </Panel>
    </div>
  );
}

function Forecast({ label, value, text, strong = false }: { label: string; value: number; text: string; strong?: boolean }) {
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="mono">{value}/100</span>
      </div>
      <div className="mt-2 h-[3px] rounded-full bg-line">
        <div className="h-full rounded-full bg-tone" style={{ width: `${value}%`, opacity: strong ? 1 : 0.45 }} />
      </div>
      {text && <p className="mt-2 text-soft">{text}</p>}
    </div>
  );
}
