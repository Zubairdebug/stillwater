import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

const SURFACE = 'M0 12Q25 2 50 12T100 12T150 12T200 12V210H0Z';

function Water() {
  return (
    <>
      <svg viewBox="0 0 200 110" preserveAspectRatio="none" aria-hidden="true">
        <path d={SURFACE} />
      </svg>
      <svg viewBox="0 0 200 110" preserveAspectRatio="none" aria-hidden="true">
        <path d={SURFACE} />
      </svg>
    </>
  );
}

/** Water level follows the breath: `level` runs from 0 (empty) to 1 (full). */
export function Vessel({ level, seconds, children }: { level: number; seconds: number; children: ReactNode }) {
  const transition = { duration: seconds, ease: 'easeInOut' as const };
  return (
    <div className="vessel" style={{ width: 'min(272px, 72vw)' }}>
      <motion.div
        className="vessel-halo"
        initial={false}
        animate={{ scale: 1 + level * 0.14 }}
        transition={transition}
      />
      <div className="vessel-glass">
        <motion.div
          className="vessel-water"
          initial={false}
          animate={{ y: `${92 - level * 84}%` }}
          transition={transition}
        >
          <Water />
        </motion.div>
      </div>
      <div className="vessel-text">{children}</div>
    </div>
  );
}

/** A self-running ten-second breath: four seconds in, six out. */
export function Tide({ onBreath }: { onBreath?: () => void }) {
  return (
    <div className="vessel tide" aria-hidden="true">
      <div className="vessel-halo" />
      <div className="vessel-glass">
        <div
          className="vessel-water"
          onAnimationIteration={(e) => {
            if (e.target === e.currentTarget) onBreath?.();
          }}
        >
          <Water />
        </div>
      </div>
      <div className="vessel-text serif grid text-2xl">
        <span className="word word-in">Breathe in</span>
        <span className="word word-out">Breathe out</span>
      </div>
    </div>
  );
}
