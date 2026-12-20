export interface CBTGuideSection {
  id: string;
  title: string;
  subtitle: string;
  coreIdea: string;
  example: string;
  gentleStep: string;
}

export const CBT_GUIDE_SECTIONS: CBTGuideSection[] = [
  {
    id: 'how-cbt-works',
    title: 'How CBT Works',
    subtitle: 'Thoughts, feelings, body & actions form a feedback loop',
    coreIdea:
      'In Cognitive Behavioral Therapy, you are not trying to force happy thoughts. You learn to spot the automatic interpretation between an event and your emotional response—then test whether it is accurate and helpful.',
    example:
      'Event: Friend takes 6 hours to reply. Thought: "I annoyed them." Feeling: Dread & shame. Action: Withdraw. Shifted thought: "They might just be busy today."',
    gentleStep: 'Next time mood drops suddenly, ask: "What sentence just flashed through my mind?"',
  },
  {
    id: 'thinking-traps',
    title: 'Thinking Traps (Distortions)',
    subtitle: 'Fast mental shortcuts that exaggerate threat or failure',
    coreIdea:
      'When stressed or depleted, the brain favors speed over accuracy. Common traps include all-or-nothing thinking, catastrophizing, mind reading, and emotional reasoning ("I feel like a failure, so I must be one").',
    example:
      'Trap: Catastrophizing — "If I miss this deadline, my entire year is ruined." Reality: "Missing it creates friction, and I can renegotiate or recover."',
    gentleStep: 'Simply naming a trap ("that sounds like mind reading") drops its believability by half.',
  },
  {
    id: 'motivation-opposite-action',
    title: 'Motivation & Opposite Action',
    subtitle: 'Action creates momentum, rarely the other way around',
    coreIdea:
      'Depression and burnout lower anticipatory dopamine, whispering "Wait until you feel ready." Behavioral activation reverses the arrow: small, doable movement precedes energy.',
    example:
      'Instead of waiting to feel inspired to clean the room, pick up 3 items and stop. Motion sends a "still capable" signal back to the brain.',
    gentleStep: 'Shrink the starting bar until it feels slightly silly—then begin for 120 seconds.',
  },
  {
    id: 'rumination-inner-critic',
    title: 'Rumination & the Inner Critic',
    subtitle: 'Spotting the difference between problem-solving and looping',
    coreIdea:
      'Productive problem-solving produces a concrete next action and relief. Rumination replays the same regret with no exit door, draining working memory and elevating cortisol.',
    example:
      'Inner critic: "You always mess this up." Compassionate witness: "That moment felt awkward, and I am allowed to be imperfect while learning."',
    gentleStep: 'Ask: "Would I speak this sentence to someone I care about who is tired?"',
  },
  {
    id: 'values-boundaries',
    title: 'Values & Boundaries',
    subtitle: 'Protecting limited energy without guilt',
    coreIdea:
      'Saying yes to everything out of fear of disappointing people breeds quiet resentment and exhaustion. Values act like a compass so your limited bandwidth matches what matters.',
    example:
      'Boundary script: "I don\'t have the capacity to take that on well this week—thank you for thinking of me."',
    gentleStep: 'Name one tiny drain you can decline, defer, or simplify today.',
  },
  {
    id: 'task-paralysis',
    title: 'Task Paralysis',
    subtitle: 'Why smart, caring brains freeze on important tasks',
    coreIdea:
      'Freeze mode is rarely laziness—it is a nervous-system threat response triggered by ambiguity, perfectionism, or imagining the whole mountain at once.',
    example:
      'Instead of "Finish the report," write: "Open a blank doc and type the working title only."',
    gentleStep: 'Use the 2-Minute Unfreeze Timer inside Track & Reflect to decouple starting from finishing.',
  },
  {
    id: 'sleep-cortisol',
    title: 'Sleep & Cortisol Rhythm',
    subtitle: 'How light, meals, and wind-down reshape anxiety baseline',
    coreIdea:
      'Healthy cortisol peaks softly in the morning to wake you and tapers toward midnight. Late caffeine, irregular sleep, and late doomscrolling flatten that curve, leaving you foggy at noon and wired at 2 AM.',
    example:
      'Pairing 10 minutes of morning daylight with a hard caffeine cutoff 8–10 hours before bed reliably deepens evening sleep pressure.',
    gentleStep: 'Track 2–3 anchors in Calm & Cortisol without aiming for perfection.',
  },
];

export const COGNITIVE_DISTORTIONS: string[] = [
  'All-or-Nothing',
  'Catastrophizing',
  'Mind Reading',
  'Fortune Telling',
  'Overgeneralizing',
  'Mental Filter',
  'Disqualifying the Positive',
  'Emotional Reasoning',
  'Should Statements',
  'Personalization / Labeling',
];
