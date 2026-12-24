import { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, Search } from 'lucide-react';
import {
  COPING_STRATEGIES,
  STRATEGY_CATEGORIES,
  type StrategyCategory,
} from '../../data/copingStrategies';
import { useStillwater } from '../../store/StillwaterContext';

export function CopingToolkit() {
  const { savedStrategies, toggleSavedStrategy, showToast } = useStillwater();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<StrategyCategory>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COPING_STRATEGIES.filter((s) => {
      if (category === 'My Saved Plan' && !savedStrategies.includes(s.id)) return false;
      if (
        category !== 'All' &&
        category !== 'My Saved Plan' &&
        !s.categories.includes(category)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.howTo.toLowerCase().includes(q) ||
        s.whenToUse.toLowerCase().includes(q)
      );
    });
  }, [category, query, savedStrategies]);

  const handleToggle = (id: string, title: string) => {
    const wasSaved = savedStrategies.includes(id);
    toggleSavedStrategy(id);
    showToast(wasSaved ? `Removed "${title}" from plan.` : `Saved "${title}" to My Plan.`);
  };

  return (
    <section aria-label="Coping toolkit">
      <div className="mb-9 grid gap-6">
        <div className="relative">
          <Search className="pointer-events-none absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 text-soft" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search strategies"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cold water, sleep, a walk"
            className="line-field serif !pl-9 text-[clamp(24px,3vw,34px)] tracking-[-0.02em]"
          />
        </div>
        <div className="chips" role="group" aria-label="Filter strategies">
          {STRATEGY_CATEGORIES.map((cat) => (
            <button key={cat} type="button" className="chip" aria-pressed={cat === category} onClick={() => setCategory(cat)}>
              {cat === 'My Saved Plan' ? `My plan (${savedStrategies.length})` : cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="empty">
          {category === 'My Saved Plan'
            ? 'Your plan is empty. Save any card and it will wait here for a hard day.'
            : 'Nothing matches. Try another word, or choose All.'}
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((s) => {
            const isSaved = savedStrategies.includes(s.id);
            return (
              <article key={s.id} className="panel glass flex flex-col !p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="mono text-soft">{s.duration}</span>
                  <button
                    type="button"
                    className="chip"
                    aria-pressed={isSaved}
                    aria-label={isSaved ? `Remove ${s.title} from my plan` : `Save ${s.title} to my plan`}
                    onClick={() => handleToggle(s.id, s.title)}
                  >
                    {isSaved ? <BookmarkCheck className="h-4 w-4" aria-hidden="true" /> : <Bookmark className="h-4 w-4" aria-hidden="true" />}
                    {isSaved ? 'Saved' : 'Save'}
                  </button>
                </div>
                <h2 className="serif mt-8 text-[30px] leading-[1.1] tracking-[-0.02em]">{s.title}</h2>
                <p className="mt-3 text-soft">{s.summary}</p>
                <dl className="mt-6 grid gap-4 border-t border-line pt-5">
                  <div>
                    <dt className="text-sm font-medium">How to try it</dt>
                    <dd className="mt-1">{s.howTo}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium">Best when</dt>
                    <dd className="mt-1 text-soft">{s.whenToUse}</dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
