import { Moon, Sun } from 'lucide-react';
import { useStillwater } from '../../store/StillwaterContext';

export function ThemeToggle({ className }: { className: string }) {
  const { theme, toggleTheme } = useStillwater();
  const Icon = theme === 'dark' ? Sun : Moon;

  return (
    <button
      type="button"
      className={className}
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <Icon aria-hidden="true" />
    </button>
  );
}
