import { useState } from 'react';
import { Plus } from 'lucide-react';
import { CBT_GUIDE_SECTIONS } from '../../data/cbtGuides';
import { Panel } from '../ui/kit';

const LOOP = [
  { label: 'Thought', x: 160, y: 42 },
  { label: 'Feeling', x: 278, y: 160 },
  { label: 'Body', x: 160, y: 278 },
  { label: 'Action', x: 42, y: 160 },
];

/** The CBT cycle: each part feeds the next, so changing one can shift them all. */
function Loop() {
  return (
    <figure>
      <svg viewBox="0 0 320 320" className="art mx-auto max-w-[340px]" role="img" aria-label="Thoughts shape feelings, feelings shape the body, the body shapes actions, and actions feed back into thoughts.">
        <circle className="ln" cx="160" cy="160" r="118" />
        <circle className="ac follow" cx="160" cy="160" r="118" pathLength={100} />
        {LOOP.map((node) => (
          <g key={node.label}>
            <circle cx={node.x} cy={node.y} r="40" fill="var(--canvas)" stroke="var(--tone)" strokeWidth="1.4" />
            <text x={node.x} y={node.y + 1} textAnchor="middle" dominantBaseline="middle" fontSize="17" fill="var(--ink)" className="serif">
              {node.label}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mx-auto mt-5 max-w-[34ch] text-center text-sm text-soft">
        Each part feeds the next. Shift one, and the others can follow.
      </figcaption>
    </figure>
  );
}

export function CBTGuide() {
  const [openId, setOpenId] = useState<string>(CBT_GUIDE_SECTIONS[0].id);

  return (
    <Panel title="How thoughts take hold" sub="Seven short lessons for anxious loops, low motivation, and harsh self-criticism.">
      <div className="split is-top">
        <Loop />
        <div>
          {CBT_GUIDE_SECTIONS.map((sec) => {
            const isOpen = openId === sec.id;
            return (
              <div key={sec.id} className="border-t border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`cbt-${sec.id}`}
                    onClick={() => setOpenId(isOpen ? '' : sec.id)}
                    className="flex w-full items-center justify-between gap-5 py-[18px] text-left"
                  >
                    <span className="min-w-0">
                      <span className="serif sub block">{sec.title}</span>
                      <span className="mt-0.5 block text-sm text-soft">{sec.subtitle}</span>
                    </span>
                    <Plus
                      className={`h-5 w-5 shrink-0 stroke-[1.5] transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div id={`cbt-${sec.id}`} className="grid max-w-[62ch] gap-4 pb-8 pt-1">
                    <p>{sec.coreIdea}</p>
                    <p className="text-soft">{sec.example}</p>
                    <p className="serif text-[21px] leading-snug tracking-[-0.01em]">{sec.gentleStep}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Panel>
  );
}
