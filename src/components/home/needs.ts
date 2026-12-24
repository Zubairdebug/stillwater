import type { NavigationTarget } from '../../store/types';
import type { ArtName } from '../ui/Art';

export interface Need {
  id: string;
  short: string;
  title: string;
  line: string;
  action: string;
  tone: string;
  art: ArtName;
  target: NavigationTarget;
}

export const NEEDS: Need[] = [
  {
    id: 'racing',
    short: 'Racing',
    title: 'My mind is racing',
    line: 'Anxious or wound up. Let the breath loosen the knot.',
    action: 'Breathing & grounding',
    tone: 'breath',
    art: 'thread',
    target: { tab: 'calm', calmSub: 'breathing' },
  },
  {
    id: 'fog',
    short: 'Foggy',
    title: 'Everything is foggy',
    line: 'Too many thoughts at once. Name one, then set the rest down.',
    action: 'Feeling wheel & brain dump',
    tone: 'fog',
    art: 'fog',
    target: { tab: 'track', trackSub: 'feelings' },
  },
  {
    id: 'frozen',
    short: 'Frozen',
    title: 'I can’t get started',
    line: 'Frozen on a task. One small drop is enough to move the water.',
    action: 'Two-minute start',
    tone: 'step',
    art: 'ripple',
    target: { tab: 'track', trackSub: 'hourly' },
  },
  {
    id: 'self-criticism',
    short: 'Self-critical',
    title: 'I’m being hard on myself',
    line: 'Low mood or harsh self-talk. Try a kinder, truer thought.',
    action: 'CBT guide & reframer',
    tone: 'kind',
    art: 'bloom',
    target: { tab: 'learn', learnSub: 'cbt' },
  },
  {
    id: 'social',
    short: 'Self-conscious',
    title: 'I worry what people think',
    line: 'Anxious about being seen. Turn your attention outward.',
    action: 'Social confidence',
    tone: 'people',
    art: 'faces',
    target: { tab: 'learn', learnSub: 'social' },
  },
];
