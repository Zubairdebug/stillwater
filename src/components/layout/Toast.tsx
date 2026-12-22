import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';
import { useStillwater } from '../../store/StillwaterContext';

export function Toast() {
  const { toast } = useStillwater();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-24 left-1/2 z-50 w-full max-w-sm -translate-x-1/2 px-4 md:bottom-6"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className={`glass-toast flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium shadow-elevated ${
              toast.tone === 'terracotta'
                ? 'border-terracotta/30 bg-terracotta-soft text-main'
                : 'border-sage/30 bg-card text-main'
            }`}
          >
            {toast.tone === 'terracotta' ? (
              <Info className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
            )}
            <span className="leading-snug">{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
