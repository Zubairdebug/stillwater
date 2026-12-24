import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

/*
 * Line drawings for states of mind. Every shape takes its colour from --tone,
 * and each drawing only moves while it is on screen.
 */

export type ArtName = 'thread' | 'fog' | 'ripple' | 'bloom' | 'faces' | 'lotus' | 'day' | 'weather';

const f = (n: number) => n.toFixed(1);

function wave(from: number, to: number, y: number, amp: number, len: number): string {
  let d = `M${from} ${y} Q${from + len / 4} ${y - amp} ${from + len / 2} ${y}`;
  for (let x = from + len; x <= to; x += len / 2) d += ` T${x} ${y}`;
  return d;
}

/** A tangle that loosens into one easy line. */
const THREAD = (() => {
  const steps = 460;
  const loose = 0.64;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const free = Math.max(0, (u - loose) / (1 - loose));
    const hold = (1 - free) ** 2.2;
    const a = u * Math.PI * 2;
    const x = 148 + hold * (86 * Math.cos(5 * a) + 30 * Math.cos(8 * a + 1)) + free ** 1.35 * 482;
    const y =
      150 + hold * (74 * Math.sin(4 * a + 0.6) + 30 * Math.sin(9 * a)) + free * 9 * Math.sin(free * 15);
    pts.push(`${f(x)} ${f(y)}`);
  }
  return `M${pts.join('L')}`;
})();

const HEAD =
  'M40 214C43 188 36 168 24 150C0 112 4 58 46 36C88 14 140 26 154 66C158 78 156 87 160 97L176 122C179 128 175 131 167 132L169 145C171 149 167 151 164 153C168 157 168 162 163 164C166 178 157 185 141 183C126 181 117 184 116 196L118 214';

const PETAL = 'M0 0C-24 -28 -20 -72 0 -96C20 -72 24 -28 0 0Z';

function Blossom({ x, y, r, n }: { x: number; y: number; r: number; n: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="glow c" style={{ '--n': n } as CSSProperties}>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} className="ac fl" cx="0" cy={-r * 0.72} rx={r * 0.42} ry={r * 0.66} transform={`rotate(${a})`} />
        ))}
      </g>
      <circle className="fa" r={r * 0.2} />
    </g>
  );
}

const n = (value: number) => ({ '--n': value }) as CSSProperties;

const SCENES: Record<ArtName, ReactNode> = {
  thread: (
    <>
      <path className="ln" d={THREAD} />
      <path className="ac follow" d={THREAD} pathLength={100} />
    </>
  ),
  fog: (
    <>
      <circle className="ac fl glow c" cx="424" cy="118" r="52" />
      <path className="ln" d="M20 246C110 176 168 168 232 210C286 244 330 160 408 158C486 156 534 224 610 238" />
      <path className="thin" d="M20 268C140 226 224 230 308 254C404 280 502 236 610 262" />
      <path className="mist waft" d="M96 150H330" />
      <path className="mist waft back" style={n(1)} d="M300 130H560" />
      <path className="mist waft" style={n(2)} d="M190 184H510" />
      <path className="mist waft back" style={n(3)} d="M60 214H300M400 212H580" />
      <path className="ln waft" style={n(1)} d="M130 118H262M300 118H330" />
      <path className="ln waft back" style={n(2)} d="M352 152H520M548 152H566" />
      <path className="ac waft" style={n(3)} d="M214 198H392" />
    </>
  ),
  ripple: (
    <>
      <path className="thin" d="M20 200H610" />
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} className={`${i === 0 ? 'ac' : 'ln'} hair ring c`} style={n(i)} cx="360" cy="200" rx="236" ry="56" />
      ))}
      <path className="fa drip" d="M360 172C370 184 373 190 373 194A13 13 0 0 1 347 194C347 190 350 184 360 172Z" />
      <path className="ln waft" d="M60 236H120M150 236H168" />
      <path className="ln waft back" style={n(2)} d="M520 178H574" />
    </>
  ),
  bloom: (
    <>
      <g transform="translate(226 72)">
        <path className="ln" d={HEAD} />
      </g>
      <g className="sway base">
        <path className="ac" d="M322 210C318 160 286 138 268 62" />
        <path className="ac fl" d="M297 138C276 138 266 126 264 112C282 112 294 122 297 138Z" />
        <Blossom x={266} y={52} r={24} n={0} />
      </g>
      <g className="sway base" style={n(1)}>
        <path className="ac" d="M322 210C326 150 330 110 336 34" />
        <path className="ac fl" d="M329 124C346 120 354 108 353 94C338 98 329 108 329 124Z" />
        <Blossom x={337} y={26} r={30} n={2} />
      </g>
      <g className="sway base" style={n(2)}>
        <path className="ac" d="M322 210C330 168 372 140 400 74" />
        <Blossom x={404} y={64} r={22} n={4} />
      </g>
    </>
  ),
  faces: (
    <>
      <g transform="translate(74 62)">
        <path className="ln" d={HEAD} />
      </g>
      <g transform="translate(556 62) scale(-1 1)">
        <path className="ln" d={HEAD} />
      </g>
      {[20, 38, 56].map((r, i) => (
        <circle key={r} className={`${i === 1 ? 'ln' : 'ac'} glow c`} style={n(i)} cx="296" cy="190" r={r} />
      ))}
      {[20, 38, 56].map((r, i) => (
        <circle key={r} className={`${i === 1 ? 'ln' : 'ac'} glow c`} style={n(i + 2)} cx="334" cy="190" r={r} />
      ))}
    </>
  ),
  lotus: (
    <>
      <g transform="translate(315 214)">
        {[-78, 78, -52, 52, -26, 26, 0].map((a, i) => (
          <g key={a} transform={`rotate(${a}) scale(${1.5 - Math.abs(a) / 260})`}>
            <path className={`${i > 3 ? 'ac' : 'ln'} fl hair glow base`} style={n(i / 2)} d={PETAL} />
          </g>
        ))}
      </g>
      <path className="ac waft" d="M196 228H434" />
      <path className="ln waft back" style={n(1)} d="M120 246H270M300 246H520" />
      <path className="thin waft" style={n(2)} d="M210 264H410M440 264H470" />
    </>
  ),
  day: (
    <>
      <path className="thin" strokeDasharray="2 7" d="M70 214A245 176 0 0 1 560 214" />
      <circle className="ac fl glow c" cx="206" cy="78" r="30" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} className="ac" d="M0 -40V-50" transform={`translate(206 78) rotate(${i * 30})`} />
      ))}
      <path className="ln fl glow c" style={n(2)} d="M508 92A34 34 0 1 0 532 146A28 28 0 0 1 508 92Z" />
      <path className="ln" d="M20 214H610" />
      <path className="ac waft" d="M150 232H262" />
      <path className="ln waft back" style={n(1)} d="M176 248H238M470 232H560" />
      <path className="thin waft" style={n(2)} d="M486 248H540M60 248H110" />
    </>
  ),
  weather: (
    <>
      <circle className="ac fl glow c" cx="380" cy="104" r="46" />
      <path className="ln waft" d="M92 116a24 24 0 0 1 46 -10a30 30 0 0 1 56 6a20 20 0 0 1 6 40H108a18 18 0 0 1 -16 -36Z" />
      <svg x="20" y="0" width="590" height="290" viewBox="20 0 590 290">
        <path className="ac swell" d={wave(-20, 900, 196, 26, 120)} />
        <path className="ln swell slow" d={wave(-60, 900, 222, 20, 120)} />
        <path className="thin swell" d={wave(-20, 900, 246, 14, 120)} />
      </svg>
    </>
  ),
};

export function Art({ name, className = '' }: { name: ArtName; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watcher = new IntersectionObserver(([entry]) =>
      el.classList.toggle('off', !entry.isIntersecting),
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 630 290" className={`art ${className}`} aria-hidden="true">
      {SCENES[name]}
    </svg>
  );
}
