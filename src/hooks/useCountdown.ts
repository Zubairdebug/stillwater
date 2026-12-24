import { useEffect, useState } from 'react';
import { playSoftChime } from '../utils/audio';

/** One-second countdown that chimes at zero and cleans up on pause or unmount. */
export function useCountdown(total: number) {
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setLeft((prev) => Math.max(0, prev - 1)), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (running && left === 0) {
      setRunning(false);
      playSoftChime('complete');
    }
  }, [running, left]);

  const toggle = () => {
    if (left === 0) {
      setLeft(total);
      setRunning(true);
    } else {
      setRunning((r) => !r);
    }
  };

  const reset = () => {
    setRunning(false);
    setLeft(total);
  };

  return { left, running, toggle, reset };
}
