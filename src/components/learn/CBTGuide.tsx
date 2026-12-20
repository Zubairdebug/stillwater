import { useState } from 'react';
import { ChevronDown, BookOpen } from 'lucide-react';
import { CBT_GUIDE_SECTIONS } from '../../data/cbtGuides';

export function CBTGuide() {
  const [openId, setOpenId] = useState<string>(CBT_GUIDE_SECTIONS[0].id);

  return (
    <section className="rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-6">
      <div className="mb-4 flex items-start gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-subtle text-sage">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-main">
            7-Section Structured CBT Guide
          </h2>
          <p className="mt-0.5 text-sm text-muted">
            Bite-sized psychoeducation for anxious loops, low motivation, and harsh self-criticism.
          </p>
        </div>
      </div>

      <div className="space-y-2.5">
        {CBT_GUIDE_SECTIONS.map((sec, idx) => {
          const isOpen = openId === sec.id;
          return (
            <div
              key={sec.id}
              className="overflow-hidden rounded-2xl border border-line bg-app/40"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : sec.id)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-subtle/40"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-main">
                    <span className="tabular-nums mr-2 text-sage">{idx + 1}.</span>
                    {sec.title}
                  </div>
                  <div className="mt-0.5 text-xs text-muted">{sec.subtitle}</div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-sage' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="space-y-3 border-t border-line bg-card px-4 py-4 text-sm leading-relaxed">
                  <p className="text-main">{sec.coreIdea}</p>
                  <div className="rounded-xl bg-app/70 p-3 text-xs text-muted">
                    <span className="font-semibold text-main">Example:</span> {sec.example}
                  </div>
                  <div className="rounded-xl border border-sage/25 bg-subtle/50 p-3 text-xs text-sage">
                    <span className="font-semibold">Gentle next step:</span> {sec.gentleStep}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
