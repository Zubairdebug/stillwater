import React from 'react';
import {
  ArrowUpRight,
  Brain,
  CloudFog,
  MessageCircleHeart,
  PauseCircle,
  Wind,
} from 'lucide-react';
import { useStillwater } from '../../store/StillwaterContext';
import type { NavigationTarget } from '../../store/types';

interface RouteCard {
  id: string;
  need: string;
  destination: string;
  icon: React.ComponentType<{ className?: string }>;
  target: NavigationTarget;
}

const QUICK_ROUTES: RouteCard[] = [
  {
    id: 'racing',
    need: 'Mind racing / anxious',
    destination: 'Calm & Cortisol · Breathing & Grounding',
    icon: Wind,
    target: { tab: 'calm', calmSub: 'breathing' },
  },
  {
    id: 'fog',
    need: 'Brain fog / too many thoughts',
    destination: 'Track & Reflect · Feeling Wheel & Brain Dump',
    icon: CloudFog,
    target: { tab: 'track', trackSub: 'feelings' },
  },
  {
    id: 'frozen',
    need: "Frozen / can't start a task",
    destination: 'Track & Reflect · Hourly & Blockers',
    icon: PauseCircle,
    target: { tab: 'track', trackSub: 'hourly' },
  },
  {
    id: 'self-criticism',
    need: 'Harsh self-criticism / low mood',
    destination: 'Learn & Cope · CBT Guide & Reframer',
    icon: Brain,
    target: { tab: 'learn', learnSub: 'cbt' },
  },
  {
    id: 'social',
    need: 'Anxious about how people perceive me',
    destination: 'Learn & Cope · Social Confidence',
    icon: MessageCircleHeart,
    target: { tab: 'learn', learnSub: 'social' },
  },
];

export function QuickNeedRouter() {
  const { navigate } = useStillwater();

  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-base font-semibold tracking-tight text-main sm:text-lg">
          What do you need right now?
        </h2>
        <p className="text-sm text-muted">One tap takes you directly to a grounded tool.</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {QUICK_ROUTES.map((route) => {
          const Icon = route.icon;
          return (
            <button
              key={route.id}
              type="button"
              onClick={() => navigate(route.target)}
              className="group flex flex-col justify-between rounded-2xl border border-line bg-card p-4 text-left shadow-soft transition-all hover:border-sage/40 hover:bg-subtle/40"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-subtle text-sage transition-colors group-hover:bg-sage group-hover:text-white">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sage"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-3.5">
                <div className="text-sm font-semibold text-main">{route.need}</div>
                <div className="mt-1 text-xs text-muted">{route.destination}</div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
