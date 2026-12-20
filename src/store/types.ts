export interface OneThingEntry {
  task: string;
  step: string;
  done: boolean;
}

export interface FeelingLog {
  id: string;
  timestamp: string;
  core: string;
  secondary: string;
  tertiary: string;
  intensity: number;
  note: string;
}

export type BrainDumpCategory = 'quick_wins' | 'brain_power' | 'later' | 'worry';

export interface BrainDumpItem {
  id: string;
  text: string;
  cat: BrainDumpCategory | string;
  done: boolean;
}

export interface HourlyLog {
  id: string;
  date: string;
  hour: string;
  mood: number;
  fog: number;
  activity: string;
  stuckTask: string;
  blockers: string[];
  microStep: string;
}

export interface CBTEntry {
  id: string;
  date: string;
  situation: string;
  thought: string;
  distortions: string[];
  evidence: string;
  balanced: string;
}

export interface DailyCheckin {
  label: string;
  mood: number;
  anxiety: number;
  energy: number;
  habits: string[];
}

export interface SocialExperiment {
  id: string;
  date: string;
  situation: string;
  dropped: string;
  prediction: string;
  reality: string;
  predAnx: number;
  actAnx: number;
}

export interface SocialLadderStep {
  id: string;
  text: string;
  distress: number;
  done: boolean;
}

/**
 * Exact 10-property JSON backup shape compatible with Stillwater v1 & v2.
 */
export interface StillwaterBackup {
  oneThingByDate: Record<string, OneThingEntry>;
  feelingLogs: FeelingLog[];
  brainDumpItems: BrainDumpItem[];
  hourlyLogs: HourlyLog[];
  cbtEntries: CBTEntry[];
  checkins: DailyCheckin[];
  savedStrategies: string[];
  cortisolChecklistState: Record<string, string[]>;
  socialExperiments: SocialExperiment[];
  socialLadder: SocialLadderStep[];
}

export type PrimaryTab = 'home' | 'calm' | 'track' | 'learn';
export type CalmSubTab = 'breathing' | 'cortisol';
export type TrackSubTab = 'feelings' | 'hourly' | 'mood';
export type LearnSubTab = 'toolkit' | 'cbt' | 'social';

export interface NavigationTarget {
  tab: PrimaryTab;
  calmSub?: CalmSubTab;
  trackSub?: TrackSubTab;
  learnSub?: LearnSubTab;
  stuckPrefill?: { task: string; step: string } | null;
}

export const STORAGE_KEYS = {
  oneThingByDate: 'stillwater_one_thing',
  feelingLogs: 'stillwater_feeling_logs',
  brainDumpItems: 'stillwater_braindump',
  hourlyLogs: 'stillwater_hourly_logs',
  cbtEntries: 'stillwater_cbt_entries',
  checkins: 'stillwater_checkins',
  savedStrategies: 'stillwater_saved_strategies',
  cortisolChecklistState: 'stillwater_cortisol_checks',
  socialExperiments: 'stillwater_social_experiments',
  socialLadder: 'stillwater_social_ladder',
} as const;
