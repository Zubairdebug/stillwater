import { ArrowUpRight } from 'lucide-react';
import { useStillwater } from '../../store/StillwaterContext';
import { Art } from '../ui/Art';
import { NEEDS } from './needs';

export function QuickNeedRouter() {
  const { navigate } = useStillwater();

  return (
    <section>
      <h2 className="serif mb-8 text-[clamp(34px,4.4vw,54px)] leading-none tracking-[-0.028em]">Go straight there</h2>
      <div className="plates">
        {NEEDS.map((need) => (
          <button
            key={need.id}
            type="button"
            className="plate glass"
            data-tone={need.tone}
            onClick={() => navigate(need.target)}
          >
            <Art name={need.art} />
            <span>
              <span className="plate-title serif">{need.title}</span>
              <span className="plate-go">
                <span>{need.action}</span>
                <ArrowUpRight aria-hidden="true" />
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
