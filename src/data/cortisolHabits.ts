export interface CortisolHabit {
  id: string;
  title: string;
  detail: string;
  why: string;
}

export const CORTISOL_HABITS: CortisolHabit[] = [
  {
    id: 'wake-time',
    title: 'Consistent Wake Time',
    detail: 'Wake within ~30 minutes of your target window.',
    why: 'Anchors the healthy morning cortisol awakening response.',
  },
  {
    id: 'morning-light',
    title: 'Morning Light & 20m Walk',
    detail: 'Step into outdoor daylight and gentle movement early.',
    why: 'Sets circadian melatonin timing and clears sleep inertia.',
  },
  {
    id: 'caffeine-cutoff',
    title: 'Caffeine Cutoff (8–10h pre-bed)',
    detail: 'Switch to water or herbal tea by early afternoon.',
    why: 'Prevents adenosine masking and evening cortisol spikes.',
  },
  {
    id: 'balanced-meals',
    title: 'Regular Balanced Meals',
    detail: 'Include protein, fiber, and steady hydration.',
    why: 'Avoids blood-sugar dips that trigger adrenaline surges.',
  },
  {
    id: 'wind-down',
    title: '60m Evening Wind-Down',
    detail: 'Dim lights, lower stimulation, and park tomorrow’s list.',
    why: 'Helps sympathetic vigilance taper smoothly before sleep.',
  },
  {
    id: 'tend-and-befriend',
    title: 'Tend-and-Befriend / No-Agenda Rest',
    detail: '10+ minutes of warmth, quiet play, or safe connection.',
    why: 'Oxytocin and deep rest actively buffer stress hormones.',
  },
];

export interface PMRGroup {
  id: string;
  name: string;
  tenseCue: string;
  releaseCue: string;
}

export const PMR_GROUPS: PMRGroup[] = [
  {
    id: 'hands',
    name: 'Hands & Forearms',
    tenseCue: 'Gently curl fingers into soft fists—firm but never painful.',
    releaseCue: 'Let your fingers uncurl and rest heavily, noticing warmth return.',
  },
  {
    id: 'shoulders',
    name: 'Shoulders & Upper Back',
    tenseCue: 'Lift your shoulders gently toward your ears.',
    releaseCue: 'Drop them completely away from your ears; let gravity hold them.',
  },
  {
    id: 'face-jaw',
    name: 'Face & Jaw',
    tenseCue: 'Softly scrunch eyebrows and press lips together without clenching hard.',
    releaseCue: 'Smooth your forehead, unclench your jaw, and let lips part slightly.',
  },
  {
    id: 'chest-belly',
    name: 'Chest & Abdomen',
    tenseCue: 'Take a steady breath in and lightly brace your core.',
    releaseCue: 'Exhale slowly and allow your belly and ribs to soften wide.',
  },
  {
    id: 'thighs',
    name: 'Thighs & Glutes',
    tenseCue: 'Lightly press feet down and engage upper leg muscles.',
    releaseCue: 'Release completely; let legs feel supported by the chair or bed.',
  },
  {
    id: 'calves-feet',
    name: 'Calves & Feet',
    tenseCue: 'Gently curl toes downward without cramping.',
    releaseCue: 'Unfurl toes and feel tension drain down through the soles.',
  },
];

export const BLOCKER_REASONS: string[] = [
  'Too big / unclear',
  'Brain fog',
  'Low energy',
  'Perfectionism',
  'Overwhelm',
];

export const DAILY_HABIT_OPTIONS: string[] = [
  'Hydrated',
  'Ate regularly',
  'Went outside',
  'Moved body',
  'Rested without guilt',
  'Connected briefly',
];
