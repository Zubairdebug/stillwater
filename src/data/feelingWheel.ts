export interface FeelingSecondary {
  name: string;
  tertiary: [string, string];
}

export interface FeelingCore {
  name: string;
  color: string;
  secondaryColor: string;
  tertiaryColor: string;
  textColor: string;
  description: string;
  secondaries: FeelingSecondary[];
}

/**
 * Dr. Gloria Willcox 6-Core Feeling Wheel Model
 * 6 Cores -> 6 Secondaries each -> 2 Tertiary nuances each (72 nuances)
 */
export const FEELING_WHEEL: FeelingCore[] = [
  {
    name: 'Sad',
    color: '#5C7C8A',
    secondaryColor: '#7F9BA7',
    tertiaryColor: '#A8BCC5',
    textColor: '#FFFFFF',
    description: 'Signals loss, depletion, disconnection, or a need for comfort and rest.',
    secondaries: [
      { name: 'Lonely', tertiary: ['Isolated', 'Abandoned'] },
      { name: 'Vulnerable', tertiary: ['Fragile', 'Exposed'] },
      { name: 'Despair', tertiary: ['Powerless', 'Grief-stricken'] },
      { name: 'Guilty', tertiary: ['Ashamed', 'Remorseful'] },
      { name: 'Depressed', tertiary: ['Empty', 'Inferior'] },
      { name: 'Hurt', tertiary: ['Disappointed', 'Embarrassed'] },
    ],
  },
  {
    name: 'Scared',
    color: '#8E6C88',
    secondaryColor: '#AC90A7',
    tertiaryColor: '#CBB8C7',
    textColor: '#FFFFFF',
    description: 'Alerts your nervous system to uncertainty, perceived risk, or overload.',
    secondaries: [
      { name: 'Anxious', tertiary: ['Overwhelmed', 'Worried'] },
      { name: 'Insecure', tertiary: ['Inadequate', 'Self-conscious'] },
      { name: 'Weak', tertiary: ['Helpless', 'Small'] },
      { name: 'Rejected', tertiary: ['Excluded', 'Unwanted'] },
      { name: 'Threatened', tertiary: ['Nervous', 'Startled'] },
      { name: 'Submissive', tertiary: ['Hesitant', 'Timid'] },
    ],
  },
  {
    name: 'Mad',
    color: '#B85C4F',
    secondaryColor: '#CC7E73',
    tertiaryColor: '#DFAAA2',
    textColor: '#FFFFFF',
    description: 'Points to a crossed boundary, unmet expectation, or something unfair.',
    secondaries: [
      { name: 'Frustrated', tertiary: ['Annoyed', 'Exasperated'] },
      { name: 'Critical', tertiary: ['Skeptical', 'Dismissive'] },
      { name: 'Distant', tertiary: ['Withdrawn', 'Numb'] },
      { name: 'Aggressive', tertiary: ['Resentful', 'Hostile'] },
      { name: 'Bitter', tertiary: ['Indignant', 'Violated'] },
      { name: 'Let Down', tertiary: ['Betrayed', 'Disillusioned'] },
    ],
  },
  {
    name: 'Peaceful',
    color: '#4A6B5D',
    secondaryColor: '#6D8D7F',
    tertiaryColor: '#98B2A6',
    textColor: '#FFFFFF',
    description: 'Reflects safety, nervous system regulation, and enough room to breathe.',
    secondaries: [
      { name: 'Content', tertiary: ['Satisfied', 'At ease'] },
      { name: 'Thoughtful', tertiary: ['Reflective', 'Grounded'] },
      { name: 'Trusting', tertiary: ['Open', 'Accepting'] },
      { name: 'Rested', tertiary: ['Serene', 'Unburdened'] },
      { name: 'Appreciative', tertiary: ['Thankful', 'Touched'] },
      { name: 'Intimate', tertiary: ['Connected', 'Warm'] },
    ],
  },
  {
    name: 'Joyful',
    color: '#C29349',
    secondaryColor: '#D3AE72',
    tertiaryColor: '#E3CAA0',
    textColor: '#232B27',
    description: 'Highlights nourishment, curiosity, play, and meaningful presence.',
    secondaries: [
      { name: 'Optimistic', tertiary: ['Hopeful', 'Inspired'] },
      { name: 'Playful', tertiary: ['Cheeky', 'Lighthearted'] },
      { name: 'Excited', tertiary: ['Eager', 'Energetic'] },
      { name: 'Interested', tertiary: ['Curious', 'Inquisitive'] },
      { name: 'Creative', tertiary: ['Imaginative', 'Expressive'] },
      { name: 'Cheerful', tertiary: ['Delighted', 'Buoyant'] },
    ],
  },
  {
    name: 'Powerful',
    color: '#6E7D52',
    secondaryColor: '#8E9B75',
    tertiaryColor: '#B3BD9F',
    textColor: '#FFFFFF',
    description: 'Indicates agency, clarity, quiet confidence, and readiness for small steps.',
    secondaries: [
      { name: 'Confident', tertiary: ['Capable', 'Assured'] },
      { name: 'Courageous', tertiary: ['Brave', 'Steady'] },
      { name: 'Proud', tertiary: ['Accomplished', 'Respected'] },
      { name: 'Valued', tertiary: ['Important', 'Worthwhile'] },
      { name: 'Focused', tertiary: ['Clear-headed', 'Determined'] },
      { name: 'Resilient', tertiary: ['Adaptable', 'Strong'] },
    ],
  },
];
