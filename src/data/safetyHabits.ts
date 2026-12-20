import type { SocialLadderStep } from '../store/types';

export interface OutwardResetItem {
  id: string;
  label: string;
  detail: string;
}

export const OUTWARD_RESET_ITEMS: OutwardResetItem[] = [
  {
    id: 'spotlight',
    label: 'Turn the spotlight outward',
    detail: 'Notice the other person’s shirt color, tone of voice, and the actual words they are sharing—not how you look.',
  },
  {
    id: 'jaw-voice',
    label: 'Unclench jaw & soften voice pitch',
    detail: 'Drop your shoulders 1 inch, rest your tongue away from the roof of your mouth, and let your voice carry naturally.',
  },
  {
    id: 'drop-rehearsal',
    label: 'Drop mental rehearsal',
    detail: 'Release pre-scripting your next sentence; trust your brain to respond naturally once it is your turn.',
  },
  {
    id: 'skip-replay',
    label: 'Skip the post-event replay',
    detail: 'When a conversation ends, redirect attention to one concrete physical task instead of auditing every word.',
  },
];

export interface SafetyBehaviorProfile {
  id: string;
  name: string;
  protectiveIntent: string;
  whyItBackfires: string;
  experimentInstead: string;
}

export const SAFETY_BEHAVIORS: SafetyBehaviorProfile[] = [
  {
    id: 'speaking-quietly',
    name: 'Speaking quietly',
    protectiveIntent: 'Tries to stay inconspicuous and avoid drawing critical attention.',
    whyItBackfires: 'Makes people lean in or ask "What?", which your anxious brain misreads as awkwardness or disapproval.',
    experimentInstead: 'Speak about 15% louder than your anxious instinct suggests in one short sentence today.',
  },
  {
    id: 'mental-rehearsal',
    name: 'Mental rehearsal',
    protectiveIntent: 'Prevents fumbling words or sounding unintelligent.',
    whyItBackfires: 'Pulls attention inside your head, making you miss natural conversation cues and feel robotic.',
    experimentInstead: 'Share one casual thought without scripting the phrasing first, and notice if the conversation flows fine.',
  },
  {
    id: 'holding-opinions',
    name: 'Holding back opinions',
    protectiveIntent: 'Protects against disagreement or looking wrong.',
    whyItBackfires: 'Reinforces the belief that the real you would be rejected and prevents people from genuinely knowing you.',
    experimentInstead: 'Offer one mild preference ("I actually liked the second option because…") in a low-stakes chat.',
  },
  {
    id: 'avoiding-eye-contact',
    name: 'Avoiding eye contact',
    protectiveIntent: 'Lowers the intensity of feeling watched or scrutinized.',
    whyItBackfires: 'Prevents you from seeing neutral or warm facial cues, leaving your mind to invent harsh judgment.',
    experimentInstead: 'Check in gently with the other person’s eyes for 2–3 seconds while listening, noticing their real expression.',
  },
  {
    id: 'post-event-replay',
    name: 'Post-event replay',
    protectiveIntent: 'Tries to spot mistakes so you won’t repeat them next time.',
    whyItBackfires: 'Memory edited under shame amplifies tiny normal pauses into vivid "disasters" that nobody else noticed.',
    experimentInstead: 'Give yourself a 30-second cap to note one factual takeaway, then change rooms or put on music.',
  },
];

export const DEFAULT_SOCIAL_LADDER: SocialLadderStep[] = [
  { id: 'lad_1', text: 'Make brief eye contact and nod at a cashier or neighbor', distress: 15, done: false },
  { id: 'lad_2', text: 'Ask a low-stakes question (e.g., store item or time of day)', distress: 25, done: false },
  { id: 'lad_3', text: 'Send a casual check-in message to a friend without over-editing', distress: 35, done: false },
  { id: 'lad_4', text: 'Speak at normal volume during a small group exchange', distress: 50, done: false },
  { id: 'lad_5', text: 'Share an unscripted opinion or preference in conversation', distress: 65, done: false },
  { id: 'lad_6', text: 'Allow a brief 3-second pause in chat without rushing to fill it', distress: 80, done: false },
];
