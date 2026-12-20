export type StrategyCategory =
  | 'All'
  | 'Depression & Paralysis'
  | 'Anxiety & Fog'
  | 'Quick Reset'
  | 'Sleep & Routine'
  | 'My Saved Plan';

export interface CopingStrategy {
  id: string;
  title: string;
  duration: string;
  summary: string;
  howTo: string;
  whenToUse: string;
  categories: Exclude<StrategyCategory, 'All' | 'My Saved Plan'>[];
}

export const STRATEGY_CATEGORIES: StrategyCategory[] = [
  'All',
  'Depression & Paralysis',
  'Anxiety & Fog',
  'Quick Reset',
  'Sleep & Routine',
  'My Saved Plan',
];

export const COPING_STRATEGIES: CopingStrategy[] = [
  {
    id: 'behavioral-activation',
    title: 'Behavioral Activation (Action Before Motivation)',
    duration: '2–5 min',
    summary: 'Waiting to feel motivated keeps the loop stuck. Tiny physical motion generates energy afterward.',
    howTo: 'Pick one absurdly small step (stand up, open one tab, put one dish in the sink). Stop after 2 minutes unless you genuinely want to continue.',
    whenToUse: 'Heavy inertia, low mood, staring at an unstarted task.',
    categories: ['Depression & Paralysis', 'Quick Reset'],
  },
  {
    id: 'cold-water-reset',
    title: 'Cold Water Reset (Dive Reflex)',
    duration: '30–60 sec',
    summary: 'Cool temperature across the forehead and cheekbones triggers a rapid parasympathetic braking response.',
    howTo: 'Splash cold water on your face or press a cool damp cloth over your eyes and upper cheeks while exhaling slowly for 30 seconds.',
    whenToUse: 'Acute anxiety spikes, spiraling thoughts, chest tightness.',
    categories: ['Anxiety & Fog', 'Quick Reset'],
  },
  {
    id: 'humming-breathwork',
    title: 'Humming Breathwork (Vagal Toning)',
    duration: '2 min',
    summary: 'Gentle vocal vibration paired with a long exhale stimulates the vagus nerve and slows racing heart rate.',
    howTo: 'Inhale comfortably through your nose for 4 seconds, then hum softly on a steady low pitch for 6–8 seconds. Repeat 6 times.',
    whenToUse: 'Internal tension, jaw clenching, restless overwhelm.',
    categories: ['Anxiety & Fog', 'Quick Reset', 'Sleep & Routine'],
  },
  {
    id: 'cbt-reframing',
    title: 'CBT Thought Reframing',
    duration: '5 min',
    summary: 'Separate raw facts from harsh predictions to reduce emotional intensity without forced toxic positivity.',
    howTo: 'Write the automatic thought, name the distortion (e.g., mind reading, catastrophizing), check evidence, and craft a grounded alternative.',
    whenToUse: 'Self-criticism, shame spirals, worst-case thinking.',
    categories: ['Depression & Paralysis', 'Anxiety & Fog'],
  },
  {
    id: 'mindful-walk',
    title: '10-Min Mindful Walk',
    duration: '10 min',
    summary: 'Forward locomotion with optic flow quiets the amygdala while lifting sluggish mood and brain fog.',
    howTo: 'Step outside without headphones if comfortable. Notice 3 steady textures, the sky line in peripheral vision, and the heel-toe rhythm.',
    whenToUse: 'Stuck indoors too long, afternoon fog, looping rumination.',
    categories: ['Depression & Paralysis', 'Anxiety & Fog'],
  },
  {
    id: 'sleep-routine-anchor',
    title: 'Sleep & Routine Anchoring',
    duration: 'Daily anchor',
    summary: 'Consistent wake time and morning outdoor light stabilize circadian cortisol and evening melatonin.',
    howTo: 'Anchor wake time within 30 minutes daily, get 10–15 minutes of daylight within an hour of waking, and dim overhead lights 60m before bed.',
    whenToUse: 'Inverted sleep schedule, groggy mornings, wired nights.',
    categories: ['Sleep & Routine', 'Depression & Paralysis'],
  },
  {
    id: 'blood-sugar-hydration',
    title: 'Blood Sugar, Hydration & Caffeine Check',
    duration: '3 min',
    summary: 'Low glucose, mild dehydration, or late caffeine directly mimic panic and emotional exhaustion.',
    howTo: 'Drink a full glass of water, add a protein/fiber snack if it has been 4+ hours since eating, and pause caffeine 8–10 hours pre-bed.',
    whenToUse: 'Sudden irritability, shaky focus, unexplained dread.',
    categories: ['Quick Reset', 'Anxiety & Fog', 'Sleep & Routine'],
  },
  {
    id: 'opposite-action',
    title: 'Opposite Action (DBT)',
    duration: '3–10 min',
    summary: 'When an emotion urges withdrawal that hurts you long-term, gently do the opposite in a small, safe dose.',
    howTo: 'Sadness urges curling up in the dark → open the blinds and sit upright. Shame urges hiding → send one honest, simple message.',
    whenToUse: 'Avoidance loops, wanting to disappear, heavy withdrawal.',
    categories: ['Depression & Paralysis'],
  },
  {
    id: 'cognitive-defusion',
    title: 'Cognitive Defusion ("I Notice the Thought…")',
    duration: '1–2 min',
    summary: 'Creates calm distance between you and repetitive mental commentary without debating every thought.',
    howTo: 'Prefix the sticky thought with "My mind is telling me the story that…". Imagine the sentence drifting on a leaf down slow water.',
    whenToUse: 'Persistent self-doubt, obsessive replaying, mental chatter.',
    categories: ['Anxiety & Fog', 'Quick Reset'],
  },
  {
    id: 'self-soothing-tend',
    title: 'Self-Soothing Box & Tend-and-Befriend',
    duration: '5 min',
    summary: 'Gentle sensory warmth and safe connection release oxytocin, directly buffering elevated cortisol.',
    howTo: 'Keep a small comfort kit nearby: warm tea, soft blanket, calming scent, or pet/text a low-pressure person you trust.',
    whenToUse: 'Raw emotional fatigue, feeling lonely, post-stress comedown.',
    categories: ['Sleep & Routine', 'Depression & Paralysis'],
  },
  {
    id: 'yoga-nidra',
    title: 'Yoga Nidra & No-Agenda Rest',
    duration: '10–20 min',
    summary: 'Non-sleep deep rest (NSDR) replenishes mental stamina when actual sleep feels out of reach.',
    howTo: 'Lie flat, close your eyes, slowly move attention across toes, calves, shoulders, jaw, and eyes while letting exhales lengthen naturally.',
    whenToUse: 'Severe mental exhaustion, mid-afternoon crash, insomnia.',
    categories: ['Sleep & Routine', 'Anxiety & Fog'],
  },
  {
    id: 'spot-safety-behaviors',
    title: 'Spot Safety Behaviors',
    duration: 'In the moment',
    summary: 'Protective habits like speaking quietly or rehearsing sentences accidentally keep social fear alive.',
    howTo: 'Pick just ONE tiny safety habit to soften today (e.g., speak 10% louder, drop sentence rehearsal) and observe what actually happens.',
    whenToUse: 'Social anxiety, over-analyzing conversations, self-consciousness.',
    categories: ['Anxiety & Fog'],
  },
  {
    id: 'low-pressure-connection',
    title: 'Low-Pressure Social Connection',
    duration: '5 min',
    summary: 'Parallel presence and brief friendly exchanges restore belonging without demanding high social energy.',
    howTo: 'Work in a quiet library/café, smile briefly at a neighbor, or send a zero-expectation "thinking of you, no need to reply" text.',
    whenToUse: 'Isolation creep, feeling disconnected yet socially drained.',
    categories: ['Depression & Paralysis', 'Sleep & Routine'],
  },
];
