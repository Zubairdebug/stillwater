import { motion } from 'framer-motion';

/** Seven even swells, so any two states share a shape and can ease into each other. */
function swell(y: number, amp: number): string {
  let d = `M-60 ${y}`;
  for (let i = 0; i < 14; i++) {
    const x = -60 + i * 40;
    const lift = i % 2 === 0 ? -amp : amp;
    d += ` C${x + 14} ${y + lift} ${x + 26} ${y + lift} ${x + 40} ${y}`;
  }
  return d;
}

const ease = { duration: 0.9, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };

/**
 * Sliders drawn as weather. The sun lifts with mood, the water gets choppier
 * with anxiety, and more rays appear with energy. All three run 1 to 5.
 */
export function InnerWeather({ mood, anxiety, energy }: { mood: number; anxiety: number; energy: number }) {
  const sunY = 158 - mood * 19;
  const amp = 1 + (anxiety - 1) * 6.5;
  const rays = 4 + energy * 2;

  return (
    <svg viewBox="0 0 400 240" className="art" style={{ overflow: 'hidden' }} aria-hidden="true">
      <motion.g initial={false} animate={{ y: sunY }} transition={ease}>
        <circle className="ac fl" cx="200" cy="0" r="30" />
        {Array.from({ length: 14 }, (_, i) => (
          <motion.path
            key={i}
            className="ac"
            d={`M200 -40V${-46 - energy * 2}`}
            transform={`rotate(${(i * 360) / rays} 200 0)`}
            initial={false}
            animate={{ opacity: i < rays ? 1 : 0 }}
            transition={ease}
          />
        ))}
      </motion.g>
      <motion.path
        initial={false}
        animate={{ d: `${swell(164, amp)} V250 H-60Z` }}
        transition={ease}
        fill="color-mix(in srgb, var(--canvas) 78%, var(--tone))"
        fillOpacity={0.94}
      />
      <motion.path className="ac" initial={false} animate={{ d: swell(164, amp) }} transition={ease} />
      <motion.path className="ln" initial={false} animate={{ d: swell(188, amp * 0.7) }} transition={ease} />
      <motion.path className="thin" initial={false} animate={{ d: swell(210, amp * 0.45) }} transition={ease} />
    </svg>
  );
}
