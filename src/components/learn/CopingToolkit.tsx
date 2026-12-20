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
    <section className="space-y-5">
      <div className="rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-main">
              Evidence-Based Coping Toolkit
            </h2>
            <p className="mt-0.5 text-sm text-muted">
              13 practical strategies. Bookmark the ones that fit your nervous system into My Saved
              Plan.
            </p>
          </div>
          <span className="tabular-nums rounded-full bg-subtle px-3 py-1 text-xs font-medium text-sage">
            {savedStrategies.length} saved
          </span>
        </div>

        {/* Search */}
        <div className="relative mb-3.5">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search strategies (e.g., cold water, sleep, walk, safety)..."
            className="w-full rounded-xl border border-line bg-app py-2.5 pl-10 pr-4 text-sm text-main placeholder:text-muted/70 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
          />
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2">
          {STRATEGY_CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-sage bg-sage text-white'
                    : 'border-line bg-app text-muted hover:bg-subtle hover:text-main'
                }`}
              >
                {cat}
                {cat === 'My Saved Plan' && (
                  <span className="tabular-nums ml-1.5 opacity-80">({savedStrategies.length})</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line bg-card p-8 text-center text-sm text-muted">
          {category === 'My Saved Plan'
            ? 'You have not bookmarked any strategies yet. Tap "Save to Plan" on any card to build your go-to list.'
            : 'No strategies match that filter. Try clearing your search.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((s) => {
            const isSaved = savedStrategies.includes(s.id);
            return (
              <article
                key={s.id}
                className="flex flex-col justify-between rounded-3xl border border-line bg-card p-5 shadow-soft"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex rounded-full bg-subtle px-2.5 py-0.5 text-[11px] font-medium text-sage">
                        {s.duration}
                      </span>
                      <h3 className="mt-2 text-base font-semibold leading-snug text-main">
                        {s.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggle(s.id, s.title)}
                      aria-label={isSaved ? `Remove ${s.title} from saved plan` : `Save ${s.title} to plan`}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                        isSaved
                          ? 'border-sage/40 bg-subtle text-sage'
                          : 'border-line bg-app text-muted hover:text-main'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Save to Plan</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{s.summary}</p>

                  <div className="mt-3.5 space-y-2 rounded-2xl bg-app/60 p-3.5 text-xs leading-relaxed">
                    <div>
                      <span className="font-semibold text-main">How to try it:</span>{' '}
                      <span className="text-muted">{s.howTo}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-main">Best when:</span>{' '}
                      <span className="text-muted">{s.whenToUse}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {s.categories.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line bg-app px-2 py-0.5 text-[10px] font-medium text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
