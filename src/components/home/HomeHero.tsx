import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { useStillwater } from '../../store/StillwaterContext';
import { Art } from '../ui/Art';
import { Tide } from '../ui/Vessel';
import { NEEDS } from './needs';

/** Five states of mind that change once per slow breath, unless you are reading or have paused it. */
export function HomeHero({ onTone }: { onTone: (tone: string) => void }) {
  const { navigate } = useStillwater();
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [paused, setPaused] = useState(false);
  const need = NEEDS[index];

  // Coming back Home always starts from the first need, so its colour does too.
  useEffect(() => onTone(NEEDS[0].tone), [onTone]);

  const show = (next: number) => {
    const i = (next + NEEDS.length) % NEEDS.length;
    setIndex(i);
    onTone(NEEDS[i].tone);
  };

  const onBreath = () => {
    if (held || paused || document.querySelector('dialog[open]')) return;
    show(index + 1);
  };

  return (
    <section
      aria-label="What do you need right now?"
      className={paused ? 'is-still' : undefined}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="hero glass">
        <div className="contents">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={need.id}
              className={`hero-art ${need.art === 'thread' || need.art === 'ripple' ? '' : 'is-near'}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
            >
              <Art name={need.art} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hero-copy">
          <h1 className="hero-eyebrow">
            <span className="dot" aria-hidden="true" />
            What do you need right now?
          </h1>
          {NEEDS.map((n, i) => (
            <div key={n.id} className={`hero-slide ${i === index ? 'is-on' : ''}`} aria-hidden={i !== index}>
              <h2 className="serif">{n.title}</h2>
              <p className="serif">{n.line}</p>
              <button type="button" className="btn btn-ink mt-8" onClick={() => navigate(n.target)}>
                <span>{n.action}</span>
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <div className="hero-breath glass">
          <Tide onBreath={onBreath} />
          <p className="text-sm text-soft">Four seconds in, six seconds out. Stay as long as you like.</p>
        </div>
      </div>

      <div className="marks">
        <div className="marks-list">
          {NEEDS.map((n, i) => (
            <button
              key={n.id}
              type="button"
              className="mark"
              aria-label={`Show: ${n.title}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => show(i)}
            >
              {n.short}
            </button>
          ))}
        </div>
        <div className="marks-keys flex">
          <button type="button" className="btn btn-icon" aria-label="Previous" onClick={() => show(index - 1)}>
            <ArrowLeft aria-hidden="true" />
          </button>
          {!reduced && (
            <button
              type="button"
              className="btn btn-icon hero-pause"
              aria-label={paused ? 'Resume movement' : 'Pause movement'}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            </button>
          )}
          <button type="button" className="btn btn-icon" aria-label="Next" onClick={() => show(index + 1)}>
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
