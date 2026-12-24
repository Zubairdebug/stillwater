import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FEELING_WHEEL } from '../../data/feelingWheel';
import { useStillwater } from '../../store/StillwaterContext';
import { formatTimestamp, generateId } from '../../utils/date';
import { DeleteButton, Panel, Slider } from '../ui/kit';

const CX = 210;
const CY = 210;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArcSector(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startAngle: number,
  endAngle: number,
): string {
  const outerStart = polarToCartesian(cx, cy, rOuter, startAngle);
  const outerEnd = polarToCartesian(cx, cy, rOuter, endAngle);
  const innerEnd = polarToCartesian(cx, cy, rInner, endAngle);
  const innerStart = polarToCartesian(cx, cy, rInner, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export function FeelingWheelSVG() {
  const { feelingLogs, addFeelingLog, deleteFeelingLog, showToast } = useStillwater();

  const [coreIdx, setCoreIdx] = useState(3); // Peaceful default
  const [secondaryIdx, setSecondaryIdx] = useState(0);
  const [tertiaryIdx, setTertiaryIdx] = useState(0);
  const [intensity, setIntensity] = useState(3);
  const [note, setNote] = useState('');

  const activeCore = FEELING_WHEEL[coreIdx];
  const activeSecondary = activeCore.secondaries[secondaryIdx] ?? activeCore.secondaries[0];
  const activeTertiary = activeSecondary.tertiary[tertiaryIdx] ?? activeSecondary.tertiary[0];

  const handleSelectCore = (idx: number) => {
    setCoreIdx(idx);
    setSecondaryIdx(0);
    setTertiaryIdx(0);
  };

  const handleSelectSecondary = (cIdx: number, sIdx: number) => {
    setCoreIdx(cIdx);
    setSecondaryIdx(sIdx);
    setTertiaryIdx(0);
  };

  const handleSave = () => {
    addFeelingLog({
      id: generateId('feel'),
      timestamp: new Date().toISOString(),
      core: activeCore.name,
      secondary: activeSecondary.name,
      tertiary: activeTertiary,
      intensity,
      note: note.trim(),
    });
    setNote('');
    showToast(`Logged feeling: ${activeTertiary} (${intensity}/5)`);
  };

  // Precompute SVG sector geometry
  const coreSpan = 360 / FEELING_WHEEL.length;
  const secondarySegments = useMemo(() => {
    const segs: Array<{
      cIdx: number;
      sIdx: number;
      start: number;
      end: number;
      name: string;
      color: string;
      isCoreActive: boolean;
    }> = [];
    FEELING_WHEEL.forEach((core, cIdx) => {
      const sSpan = coreSpan / core.secondaries.length;
      core.secondaries.forEach((sec, sIdx) => {
        segs.push({
          cIdx,
          sIdx,
          start: cIdx * coreSpan + sIdx * sSpan,
          end: cIdx * coreSpan + (sIdx + 1) * sSpan,
          name: sec.name,
          color: core.secondaryColor,
          isCoreActive: cIdx === coreIdx,
        });
      });
    });
    return segs;
  }, [coreSpan, coreIdx]);

  // Outer ring shows all 6 tertiary options? To keep SVG crisp and readable on mobile,
  // render the 12 tertiary nuance words of the active core evenly around its outer wedge,
  // while keeping subtle muted outer wedges for the other cores.
  const activeOuterSpan = coreSpan / (activeCore.secondaries.length * 2);

  return (
    <Panel
      title="Feeling wheel"
      sub="Start with a core emotion, move outward, and stop at the word that fits best. Based on Dr. Gloria Willcox’s six-core model."
    >
      <div className="split is-top is-even">
        <div>
          <svg
            viewBox="0 0 420 420"
            className="mx-auto w-full max-w-[460px] select-none"
            role="img"
            aria-label="Interactive 3-layer Feeling Wheel"
          >
            {/* Outer Ring: Muted backdrop for inactive cores */}
            {FEELING_WHEEL.map((core, cIdx) => {
              if (cIdx === coreIdx) return null;
              const start = cIdx * coreSpan;
              const end = start + coreSpan;
              return (
                <path
                  key={`outer-bg-${core.name}`}
                  d={describeArcSector(CX, CY, 146, 198, start, end)}
                  fill={core.tertiaryColor}
                  fillOpacity={0.28}
                  stroke="var(--canvas)"
                  strokeWidth={1.5}
                  className="cursor-pointer transition-opacity hover:opacity-80"
                  onClick={() => handleSelectCore(cIdx)}
                />
              );
            })}

            {/* Outer Ring: Active Core's 12 Tertiary Nuances */}
            {activeCore.secondaries.flatMap((sec, sIdx) =>
              sec.tertiary.map((word, tIdx) => {
                const segPos = sIdx * 2 + tIdx;
                const start = coreIdx * coreSpan + segPos * activeOuterSpan;
                const end = start + activeOuterSpan;
                const isSelected = sIdx === secondaryIdx && tIdx === tertiaryIdx;
                return (
                  <g
                    key={`tert-${sec.name}-${word}`}
                    className="cursor-pointer"
                    onClick={() => {
                      setSecondaryIdx(sIdx);
                      setTertiaryIdx(tIdx);
                    }}
                  >
                    <motion.path
                      d={describeArcSector(CX, CY, 146, 200, start, end)}
                      fill={isSelected ? activeCore.color : activeCore.tertiaryColor}
                      fillOpacity={isSelected ? 1 : 0.85}
                      stroke="var(--canvas)"
                      strokeWidth={isSelected ? 2 : 1.2}
                      animate={{ scale: isSelected ? 1.035 : 1 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    />
                    <title>{`${activeCore.name} → ${sec.name} → ${word}`}</title>
                  </g>
                );
              }),
            )}

            {/* Middle Ring: All 36 Secondary Emotions */}
            {secondarySegments.map((seg) => {
              const isSelected = seg.cIdx === coreIdx && seg.sIdx === secondaryIdx;
              const mid = (seg.start + seg.end) / 2;
              const pos = polarToCartesian(CX, CY, 118, mid);
              const flip = mid > 90 && mid < 270;
              const rot = flip ? mid - 270 : mid - 90;

              return (
                <g
                  key={`sec-${seg.cIdx}-${seg.sIdx}`}
                  className="cursor-pointer"
                  onClick={() => handleSelectSecondary(seg.cIdx, seg.sIdx)}
                >
                  <motion.path
                    d={describeArcSector(CX, CY, 88, 146, seg.start, seg.end)}
                    fill={seg.color}
                    fillOpacity={seg.isCoreActive ? 1 : 0.4}
                    stroke="var(--canvas)"
                    strokeWidth={isSelected ? 2 : 1}
                    animate={{ scale: isSelected ? 1.035 : 1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                  />
                  {seg.isCoreActive && (
                    <text
                      x={pos.x}
                      y={pos.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${rot} ${pos.x} ${pos.y})`}
                      fill="#141a18"
                      fontSize="10"
                      fontWeight={isSelected ? '700' : '500'}
                      className="pointer-events-none"
                    >
                      {seg.name}
                    </text>
                  )}
                  <title>{seg.name}</title>
                </g>
              );
            })}

            {/* Inner Ring: 6 Core Emotions */}
            {FEELING_WHEEL.map((core, cIdx) => {
              const start = cIdx * coreSpan;
              const end = start + coreSpan;
              const mid = start + coreSpan / 2;
              const pos = polarToCartesian(CX, CY, 60, mid);
              const isSelected = cIdx === coreIdx;

              return (
                <g
                  key={core.name}
                  className="cursor-pointer"
                  onClick={() => handleSelectCore(cIdx)}
                >
                  <motion.path
                    d={describeArcSector(CX, CY, 34, 88, start, end)}
                    fill={core.color}
                    fillOpacity={isSelected ? 1 : 0.8}
                    stroke="var(--canvas)"
                    strokeWidth={isSelected ? 2.5 : 1.5}
                    animate={{ scale: isSelected ? 1.045 : 1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                  />
                  <text
                    x={pos.x}
                    y={pos.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={core.textColor}
                    fontSize="11.5"
                    fontWeight={isSelected ? '700' : '600'}
                    className="pointer-events-none"
                  >
                    {core.name}
                  </text>
                </g>
              );
            })}

            {/* Center hub */}
            <circle cx={CX} cy={CY} r={34} fill="var(--canvas)" stroke="var(--hairline)" strokeWidth={1.5} />
            <text
              x={CX}
              y={CY + 1}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="var(--ink)"
              fontSize="13"
              className="serif"
            >
              {activeCore.name}
            </text>
          </svg>

        </div>

        <div className="grid gap-6">
          <div aria-live="polite">
            <p className="flex flex-wrap items-center gap-x-2.5 text-sm text-soft">
              <span className="dot" style={{ background: activeCore.color }} aria-hidden="true" />
              {activeCore.name}, {activeSecondary.name.toLowerCase()}
            </p>
            <p className="serif mt-3 text-[clamp(40px,5vw,60px)] leading-none tracking-[-0.03em]">{activeTertiary}</p>
            <p className="mt-3 max-w-[48ch] text-soft">{activeCore.description}</p>
          </div>

          <div role="group" aria-label="Core emotion" className="chips">
            {FEELING_WHEEL.map((c, idx) => (
              <button key={c.name} type="button" className="chip" aria-pressed={idx === coreIdx} onClick={() => handleSelectCore(idx)}>
                <span className="dot" style={{ background: c.color }} aria-hidden="true" />
                {c.name}
              </button>
            ))}
          </div>
          <div role="group" aria-label={`Kinds of ${activeCore.name.toLowerCase()}`} className="chips border-t border-line pt-5">
            {activeCore.secondaries.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                className="chip"
                aria-pressed={idx === secondaryIdx}
                onClick={() => {
                  setSecondaryIdx(idx);
                  setTertiaryIdx(0);
                }}
              >
                {s.name}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Closest word" className="chips border-t border-line pt-5">
            {activeSecondary.tertiary.map((word, idx) => (
              <button key={word} type="button" className="chip" aria-pressed={idx === tertiaryIdx} onClick={() => setTertiaryIdx(idx)}>
                {word}
              </button>
            ))}
          </div>

          <div className="grid gap-4 border-t border-line pt-5">
            <Slider id="feeling-intensity" label="How strong is it?" value={intensity} onChange={setIntensity} />
            <div>
              <label htmlFor="feeling-note" className="label">
                What brought it up, or what might help? (optional)
              </label>
              <textarea id="feeling-note" rows={2} value={note} onChange={(e) => setNote(e.target.value)} className="field" />
            </div>
            <button type="button" className="btn btn-ink justify-self-start" onClick={handleSave}>
              Log this feeling
            </button>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h3 className="serif sub">Feelings journal</h3>
          <span className="mono text-soft">{feelingLogs.length} saved</span>
        </div>
        {feelingLogs.length === 0 ? (
          <p className="empty">Nothing logged yet. Naming even one shade of a feeling can lower the noise.</p>
        ) : (
          <ul className="max-h-[440px] overflow-y-auto pr-3">
            {feelingLogs.slice(0, 20).map((log) => (
              <li key={log.id} className="row">
                <span
                  className="dot mt-3 !h-2.5 !w-2.5"
                  style={{ background: FEELING_WHEEL.find((c) => c.name === log.core)?.color }}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="serif sub">{log.tertiary}</p>
                  <p className="text-sm text-soft">
                    {log.core}, {log.secondary.toLowerCase()}
                  </p>
                  {log.note && <p className="mt-1.5 break-words">{log.note}</p>}
                </div>
                <div className="mono pt-1.5 text-right text-soft">
                  <div>{log.intensity}/5</div>
                  <div>{formatTimestamp(log.timestamp)}</div>
                </div>
                <DeleteButton label={`Delete feeling log ${log.tertiary}`} onClick={() => deleteFeelingLog(log.id)} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Panel>
  );
}
