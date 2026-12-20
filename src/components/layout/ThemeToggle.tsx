import { Moon, Sun } from 'lucide-react';
import { useStillwater } from '../../store/StillwaterContext';

interface ThemeToggleProps {
  compact?: boolean;
}

export function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useStillwater();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Morning Sage light mode' : 'Switch to Evening Dusk dark mode'}
      className={`inline-flex items-center gap-2 rounded-xl border border-line bg-card px-3 py-2 text-xs font-medium text-main transition-colors hover:bg-subtle ${
        compact ? 'px-2.5 py-2' : 'w-full justify-between'
      }`}
    >
      <span className="inline-flex items-center gap-2">
        {isDark ? (
          <Moon className="h-4 w-4 text-sage" aria-hidden="true" />
        ) : (
          <Sun className="h-4 w-4 text-sage" aria-hidden="true" />
        )}
        {!compact && <span>{isDark ? 'Evening Dusk' : 'Morning Sage'}</span>}
      </span>
      {!compact && (
        <span className="rounded-full bg-subtle px-2 py-0.5 text-[10px] font-medium text-muted">
          {isDark ? 'Dark' : 'Light'}
        </span>
      )}
    </button>
  );
}
