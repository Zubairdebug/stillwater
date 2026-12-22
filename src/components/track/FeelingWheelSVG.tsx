import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { FEELING_WHEEL } from '../../data/feelingWheel';
import { useStillwater } from '../../store/StillwaterContext';
import { formatTimestamp, generateId } from '../../utils/date';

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
    <section className="rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
      <div className="mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold tracking-tight text-main">
            Interactive 3-Layer Feeling Wheel
          </h2>
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-sage/70" fill="none" aria-hidden="true">
            <path
              d="M12 3.5c4.4 3.4 6.8 7.4 5.2 11.8-1.3 3.4-4.1 5.9-5.2 6.7-1.1-.8-3.9-3.3-5.2-6.7C5.2 10.9 7.6 6.9 12 3.5Z"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <path d="M12 8v9m0-5 3-3m-3 5-2-2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
        </div>
        <p className="mt-0.5 text-sm text-muted">
          Dr. Gloria Willcox 6-Core model. Tap a core emotion, narrow to the secondary ring, then
          pick the nuance word that fits best.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* SVG Wheel */}
        <div className="flex flex-col items-center lg:col-span-6">
          <svg
            viewBox="0 0 420 420"
            className="mx-auto w-full max-w-[360px] select-none"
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
                  stroke="var(--bg-card)"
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
                      stroke="var(--bg-card)"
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
                    fillOpacity={isSelected ? 1 : seg.isCoreActive ? 0.78 : 0.42}
                    stroke="var(--bg-card)"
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
                      fill="#FFFFFF"
                      fontSize="9.5"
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
                    stroke="var(--bg-card)"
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
            <circle cx={CX} cy={CY} r={34} fill="var(--bg-card)" stroke="var(--border-subtle)" strokeWidth={1.5} />
            <text
              x={CX}
              y={CY - 4}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="var(--text-secondary)"
              fontSize="8.5"
              fontWeight="500"
            >
              Feeling
            </text>
            <text
              x={CX}
              y={CY + 8}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="var(--text-primary)"
              fontSize="10"
              fontWeight="700"
            >
              {activeCore.name}
            </text>
          </svg>

          {/* Accessible Chip Selector Synced with SVG (especially great for mobile tapping) */}
          <div className="mt-4 w-full space-y-3 rounded-2xl border border-line bg-app/60 p-3.5">
            <div>
              <div className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted">
                1. Core
              </div>
              <div className="flex flex-wrap gap-1.5">
                {FEELING_WHEEL.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => handleSelectCore(idx)}
                    className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                      idx === coreIdx
                        ? 'border-transparent text-white'
                        : 'border-line bg-card text-muted hover:text-main'
                    }`}
                    style={idx === coreIdx ? { backgroundColor: c.color } : undefined}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted">
                2. Secondary ({activeCore.name})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeCore.secondaries.map((s, idx) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => {
                      setSecondaryIdx(idx);
                      setTertiaryIdx(0);
                    }}
                    className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                      idx === secondaryIdx
                        ? 'border-sage bg-subtle text-sage'
                        : 'border-line bg-card text-muted hover:text-main'
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted">
                3. Nuance word
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeSecondary.tertiary.map((word, idx) => (
                  <button
                    key={word}
                    type="button"
                    onClick={() => setTertiaryIdx(idx)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                      idx === tertiaryIdx
                        ? 'border-sage bg-sage text-white'
                        : 'border-line bg-card text-main hover:bg-subtle'
                    }`}
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Log Form & Journal */}
        <div className="space-y-5 lg:col-span-6">
          <div className="rounded-2xl border border-line bg-app/60 p-4">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span
                className="rounded-full px-2.5 py-0.5 text-xs font-semibold text-white"
                style={{ backgroundColor: activeCore.color }}
              >
                {activeCore.name}
              </span>
              <span className="text-muted">→</span>
              <span className="font-medium text-main">{activeSecondary.name}</span>
              <span className="text-muted">→</span>
              <span className="font-semibold text-sage">{activeTertiary}</span>
            </div>
            <p className="mt-2 text-xs text-muted">{activeCore.description}</p>

            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <label htmlFor="feeling-intensity" className="font-medium text-main">
                  Intensity
                </label>
                <span className="tabular-nums font-semibold text-sage">{intensity}/5</span>
              </div>
              <input
                id="feeling-intensity"
                type="range"
                min={1}
                max={5}
                step={1}
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="calm-slider w-full"
              />
            </div>

            <div className="mt-4">
              <label htmlFor="feeling-note" className="mb-1 block text-xs font-medium text-main">
                Optional trigger or underlying need
              </label>
              <textarea
                id="feeling-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="What brought this up? What might help right now?"
                className="w-full rounded-xl border border-line bg-card px-3 py-2 text-sm text-main placeholder:text-muted/70 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
              />
            </div>

            <button
              type="button"
              onClick={handleSave}
              className="mt-4 w-full rounded-xl bg-sage px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-hover"
            >
              Log Feeling
            </button>
          </div>

          {/* Journal List */}
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-main">Feelings Journal</h3>
              <span className="tabular-nums text-xs text-muted">{feelingLogs.length} saved</span>
            </div>

            {feelingLogs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-line bg-app/30 px-4 py-6 text-center text-xs text-muted">
                <svg viewBox="0 0 32 20" className="mx-auto mb-2 h-5 w-8 text-sage/55" fill="none" aria-hidden="true">
                  <path d="M2 10c3.5 0 3.5-5 7-5s3.5 10 7 10 3.5-10 7-10 3.5 5 7 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                No feelings logged yet. Naming even one nuance lowers emotional noise.
              </div>
            ) : (
              <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
                {feelingLogs.slice(0, 20).map((log) => {
                  const coreMatch = FEELING_WHEEL.find((c) => c.name === log.core);
                  return (
                    <div
                      key={log.id}
                      className="rounded-2xl border border-line bg-app/50 p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-main">
                            <span
                              className="inline-block h-2 w-2 rounded-full"
                              style={{ backgroundColor: coreMatch?.color ?? '#4A6B5D' }}
                            />
                            <span>{log.core}</span>
                            <span className="text-muted">·</span>
                            <span>{log.secondary}</span>
                            <span className="text-muted">·</span>
                            <span className="text-sage">{log.tertiary}</span>
                            <span className="tabular-nums ml-1 rounded-full bg-subtle px-2 py-0.5 text-[10px] text-muted">
                              {log.intensity}/5
                            </span>
                          </div>
                          {log.note && (
                            <p className="mt-1 text-xs leading-relaxed text-muted">{log.note}</p>
                          )}
                          <div className="tabular-nums mt-1 text-[11px] text-muted/80">
                            {formatTimestamp(log.timestamp)}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => deleteFeelingLog(log.id)}
                          aria-label={`Delete feeling log ${log.tertiary}`}
                          className="rounded-lg p-1.5 text-muted transition-colors hover:bg-terracotta-soft hover:text-terracotta"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
