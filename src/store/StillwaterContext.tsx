import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_SOCIAL_LADDER } from '../data/safetyHabits';
import { downloadTextFile, serializeLogsToCSV } from '../utils/csv';
import { getLocalDateString } from '../utils/date';
import {
  STORAGE_KEYS,
  type BrainDumpItem,
  type CalmSubTab,
  type CBTEntry,
  type DailyCheckin,
  type FeelingLog,
  type HourlyLog,
  type LearnSubTab,
  type NavigationTarget,
  type OneThingEntry,
  type PrimaryTab,
  type SocialExperiment,
  type SocialLadderStep,
  type StillwaterBackup,
  type TrackSubTab,
} from './types';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(fallback)) {
      return (Array.isArray(parsed) ? parsed : fallback) as T;
    }
    if (fallback && typeof fallback === 'object') {
      return (parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : fallback) as T;
    }
    return parsed as T;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors gracefully
  }
}

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'sage' | 'terracotta';
}

interface StillwaterContextValue {
  // Data (10 exact keys)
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

  // Updaters
  saveOneThing: (date: string, entry: OneThingEntry) => void;
  addFeelingLog: (log: FeelingLog) => void;
  deleteFeelingLog: (id: string) => void;
  addBrainDumpItem: (item: BrainDumpItem) => void;
  toggleBrainDumpItem: (id: string) => void;
  deleteBrainDumpItem: (id: string) => void;
  addHourlyLog: (log: HourlyLog) => void;
  deleteHourlyLog: (id: string) => void;
  addCBTEntry: (entry: CBTEntry) => void;
  deleteCBTEntry: (id: string) => void;
  addCheckin: (checkin: DailyCheckin) => void;
  toggleSavedStrategy: (id: string) => void;
  toggleCortisolHabit: (date: string, habitId: string) => void;
  addSocialExperiment: (exp: SocialExperiment) => void;
  deleteSocialExperiment: (id: string) => void;
  addSocialLadderStep: (step: SocialLadderStep) => void;
  toggleSocialLadderStep: (id: string) => void;
  deleteSocialLadderStep: (id: string) => void;

  // Backup / Export
  buildBackupObject: () => StillwaterBackup;
  exportBackupJSON: () => void;
  exportLogsCSV: () => void;
  importBackupJSON: (raw: string) => { ok: boolean; message: string };

  // Theme & UI
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'sage' | 'terracotta') => void;

  // Navigation
  activeTab: PrimaryTab;
  calmSub: CalmSubTab;
  trackSub: TrackSubTab;
  learnSub: LearnSubTab;
  stuckPrefill: { task: string; step: string } | null;
  navigate: (target: NavigationTarget) => void;
  setCalmSub: (sub: CalmSubTab) => void;
  setTrackSub: (sub: TrackSubTab) => void;
  setLearnSub: (sub: LearnSubTab) => void;
  clearStuckPrefill: () => void;
}

const StillwaterContext = createContext<StillwaterContextValue | null>(null);

export function StillwaterProvider({ children }: { children: React.ReactNode }) {
  const [oneThingByDate, setOneThingByDate] = useState<Record<string, OneThingEntry>>(() =>
    readStorage(STORAGE_KEYS.oneThingByDate, {}),
  );
  const [feelingLogs, setFeelingLogs] = useState<FeelingLog[]>(() =>
    readStorage(STORAGE_KEYS.feelingLogs, []),
  );
  const [brainDumpItems, setBrainDumpItems] = useState<BrainDumpItem[]>(() =>
    readStorage(STORAGE_KEYS.brainDumpItems, []),
  );
  const [hourlyLogs, setHourlyLogs] = useState<HourlyLog[]>(() =>
    readStorage(STORAGE_KEYS.hourlyLogs, []),
  );
  const [cbtEntries, setCBTEntries] = useState<CBTEntry[]>(() =>
    readStorage(STORAGE_KEYS.cbtEntries, []),
  );
  const [checkins, setCheckins] = useState<DailyCheckin[]>(() =>
    readStorage(STORAGE_KEYS.checkins, []),
  );
  const [savedStrategies, setSavedStrategies] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.savedStrategies, []),
  );
  const [cortisolChecklistState, setCortisolChecklistState] = useState<Record<string, string[]>>(() =>
    readStorage(STORAGE_KEYS.cortisolChecklistState, {}),
  );
  const [socialExperiments, setSocialExperiments] = useState<SocialExperiment[]>(() =>
    readStorage(STORAGE_KEYS.socialExperiments, []),
  );
  const [socialLadder, setSocialLadder] = useState<SocialLadderStep[]>(() => {
    const saved = readStorage<SocialLadderStep[] | null>(STORAGE_KEYS.socialLadder, null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    return DEFAULT_SOCIAL_LADDER;
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = window.localStorage.getItem('stillwater_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return 'light';
    } catch {
      return 'light';
    }
  });

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [activeTab, setActiveTab] = useState<PrimaryTab>('home');
  const [calmSub, setCalmSub] = useState<CalmSubTab>('breathing');
  const [trackSub, setTrackSub] = useState<TrackSubTab>('feelings');
  const [learnSub, setLearnSub] = useState<LearnSubTab>('toolkit');
  const [stuckPrefill, setStuckPrefill] = useState<{ task: string; step: string } | null>(null);

  // Persist theme & sync root class + theme-color meta
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('stillwater_theme', theme);
    } catch {
      // ignore
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0C1010' : '#EEF0EB');
    }
  }, [theme]);

  // Persist all 10 Stillwater keys whenever state changes
  useEffect(() => writeStorage(STORAGE_KEYS.oneThingByDate, oneThingByDate), [oneThingByDate]);
  useEffect(() => writeStorage(STORAGE_KEYS.feelingLogs, feelingLogs), [feelingLogs]);
  useEffect(() => writeStorage(STORAGE_KEYS.brainDumpItems, brainDumpItems), [brainDumpItems]);
  useEffect(() => writeStorage(STORAGE_KEYS.hourlyLogs, hourlyLogs), [hourlyLogs]);
  useEffect(() => writeStorage(STORAGE_KEYS.cbtEntries, cbtEntries), [cbtEntries]);
  useEffect(() => writeStorage(STORAGE_KEYS.checkins, checkins), [checkins]);
  useEffect(() => writeStorage(STORAGE_KEYS.savedStrategies, savedStrategies), [savedStrategies]);
  useEffect(
    () => writeStorage(STORAGE_KEYS.cortisolChecklistState, cortisolChecklistState),
    [cortisolChecklistState],
  );
  useEffect(() => writeStorage(STORAGE_KEYS.socialExperiments, socialExperiments), [socialExperiments]);
  useEffect(() => writeStorage(STORAGE_KEYS.socialLadder, socialLadder), [socialLadder]);

  const showToast = useCallback((text: string, tone: 'sage' | 'terracotta' = 'sage') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3200);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const navigate = useCallback((target: NavigationTarget) => {
    setActiveTab(target.tab);
    if (target.calmSub) setCalmSub(target.calmSub);
    if (target.trackSub) setTrackSub(target.trackSub);
    if (target.learnSub) setLearnSub(target.learnSub);
    if (target.stuckPrefill !== undefined) {
      setStuckPrefill(target.stuckPrefill);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearStuckPrefill = useCallback(() => setStuckPrefill(null), []);

  const saveOneThing = useCallback(
    (date: string, entry: OneThingEntry) => {
      setOneThingByDate((prev) => ({ ...prev, [date]: entry }));
    },
    [],
  );

  const addFeelingLog = useCallback((log: FeelingLog) => {
    setFeelingLogs((prev) => [log, ...prev]);
  }, []);

  const deleteFeelingLog = useCallback((id: string) => {
    setFeelingLogs((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addBrainDumpItem = useCallback((item: BrainDumpItem) => {
    setBrainDumpItems((prev) => [item, ...prev]);
  }, []);

  const toggleBrainDumpItem = useCallback((id: string) => {
    setBrainDumpItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    );
  }, []);

  const deleteBrainDumpItem = useCallback((id: string) => {
    setBrainDumpItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addHourlyLog = useCallback((log: HourlyLog) => {
    setHourlyLogs((prev) => [log, ...prev]);
  }, []);

  const deleteHourlyLog = useCallback((id: string) => {
    setHourlyLogs((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addCBTEntry = useCallback((entry: CBTEntry) => {
    setCBTEntries((prev) => [entry, ...prev]);
  }, []);

  const deleteCBTEntry = useCallback((id: string) => {
    setCBTEntries((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addCheckin = useCallback((checkin: DailyCheckin) => {
    setCheckins((prev) => {
      const idx = prev.findIndex((c) => c.label === checkin.label);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = checkin;
        return next;
      }
      return [...prev, checkin];
    });
  }, []);

  const toggleSavedStrategy = useCallback((id: string) => {
    setSavedStrategies((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }, []);

  const toggleCortisolHabit = useCallback((date: string, habitId: string) => {
    setCortisolChecklistState((prev) => {
      const current = prev[date] ?? [];
      const exists = current.includes(habitId);
      const next = exists ? current.filter((x) => x !== habitId) : [...current, habitId];
      return { ...prev, [date]: next };
    });
  }, []);

  const addSocialExperiment = useCallback((exp: SocialExperiment) => {
    setSocialExperiments((prev) => [exp, ...prev]);
  }, []);

  const deleteSocialExperiment = useCallback((id: string) => {
    setSocialExperiments((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addSocialLadderStep = useCallback((step: SocialLadderStep) => {
    setSocialLadder((prev) => [...prev, step]);
  }, []);

  const toggleSocialLadderStep = useCallback((id: string) => {
    setSocialLadder((prev) =>
      prev.map((step) => (step.id === id ? { ...step, done: !step.done } : step)),
    );
  }, []);

  const deleteSocialLadderStep = useCallback((id: string) => {
    setSocialLadder((prev) => prev.filter((step) => step.id !== id));
  }, []);

  const buildBackupObject = useCallback((): StillwaterBackup => {
    return {
      oneThingByDate,
      feelingLogs,
      brainDumpItems,
      hourlyLogs,
      cbtEntries,
      checkins,
      savedStrategies,
      cortisolChecklistState,
      socialExperiments,
      socialLadder,
    };
  }, [
    oneThingByDate,
    feelingLogs,
    brainDumpItems,
    hourlyLogs,
    cbtEntries,
    checkins,
    savedStrategies,
    cortisolChecklistState,
    socialExperiments,
    socialLadder,
  ]);

  const exportBackupJSON = useCallback(() => {
    const payload = {
      version: '2.0',
      exportedAt: new Date().toISOString(),
      ...buildBackupObject(),
    };
    const dateStamp = getLocalDateString();
    downloadTextFile(
      `stillwater-backup-${dateStamp}.json`,
      JSON.stringify(payload, null, 2),
      'application/json',
    );
    showToast('Backup JSON downloaded.');
  }, [buildBackupObject, showToast]);

  const exportLogsCSV = useCallback(() => {
    const csv = serializeLogsToCSV(buildBackupObject());
    const dateStamp = getLocalDateString();
    downloadTextFile(`stillwater-logs-${dateStamp}.csv`, csv, 'text/csv;charset=utf-8');
    showToast('Logs exported as CSV.');
  }, [buildBackupObject, showToast]);

  const importBackupJSON = useCallback(
    (raw: string): { ok: boolean; message: string } => {
      try {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          return { ok: false, message: 'Backup file must contain a JSON object.' };
        }

        // Support both property keys (oneThingByDate) and raw localStorage keys (stillwater_one_thing)
        const pick = (prop: keyof typeof STORAGE_KEYS) => {
          const storageKey = STORAGE_KEYS[prop];
          if (prop in parsed) return parsed[prop];
          if (storageKey in parsed) return parsed[storageKey];
          return undefined;
        };

        const recognized = (Object.keys(STORAGE_KEYS) as Array<keyof typeof STORAGE_KEYS>).filter(
          (k) => pick(k) !== undefined,
        );

        if (recognized.length === 0) {
          return {
            ok: false,
            message: 'No valid Stillwater backup sections found in that JSON.',
          };
        }

        const isObj = (v: unknown): v is Record<string, unknown> =>
          Boolean(v) && typeof v === 'object' && !Array.isArray(v);

        let updatedCount = 0;

        const oneThingVal = pick('oneThingByDate');
        if (oneThingVal !== undefined && isObj(oneThingVal)) {
          const next = oneThingVal as Record<string, OneThingEntry>;
          setOneThingByDate(next);
          writeStorage(STORAGE_KEYS.oneThingByDate, next);
          updatedCount++;
        }

        const feelingVal = pick('feelingLogs');
        if (Array.isArray(feelingVal)) {
          const next = feelingVal as FeelingLog[];
          setFeelingLogs(next);
          writeStorage(STORAGE_KEYS.feelingLogs, next);
          updatedCount++;
        }

        const brainVal = pick('brainDumpItems');
        if (Array.isArray(brainVal)) {
          const next = brainVal as BrainDumpItem[];
          setBrainDumpItems(next);
          writeStorage(STORAGE_KEYS.brainDumpItems, next);
          updatedCount++;
        }

        const hourlyVal = pick('hourlyLogs');
        if (Array.isArray(hourlyVal)) {
          const next = hourlyVal as HourlyLog[];
          setHourlyLogs(next);
          writeStorage(STORAGE_KEYS.hourlyLogs, next);
          updatedCount++;
        }

        const cbtVal = pick('cbtEntries');
        if (Array.isArray(cbtVal)) {
          const next = cbtVal as CBTEntry[];
          setCBTEntries(next);
          writeStorage(STORAGE_KEYS.cbtEntries, next);
          updatedCount++;
        }

        const checkinsVal = pick('checkins');
        if (Array.isArray(checkinsVal)) {
          const next = checkinsVal as DailyCheckin[];
          setCheckins(next);
          writeStorage(STORAGE_KEYS.checkins, next);
          updatedCount++;
        }

        const savedVal = pick('savedStrategies');
        if (Array.isArray(savedVal)) {
          const next = savedVal.filter((s): s is string => typeof s === 'string');
          setSavedStrategies(next);
          writeStorage(STORAGE_KEYS.savedStrategies, next);
          updatedCount++;
        }

        const cortisolVal = pick('cortisolChecklistState');
        if (cortisolVal !== undefined && isObj(cortisolVal)) {
          const next = cortisolVal as Record<string, string[]>;
          setCortisolChecklistState(next);
          writeStorage(STORAGE_KEYS.cortisolChecklistState, next);
          updatedCount++;
        }

        const socialExpVal = pick('socialExperiments');
        if (Array.isArray(socialExpVal)) {
          const next = socialExpVal as SocialExperiment[];
          setSocialExperiments(next);
          writeStorage(STORAGE_KEYS.socialExperiments, next);
          updatedCount++;
        }

        const ladderVal = pick('socialLadder');
        if (Array.isArray(ladderVal)) {
          const next = ladderVal as SocialLadderStep[];
          setSocialLadder(next);
          writeStorage(STORAGE_KEYS.socialLadder, next);
          updatedCount++;
        }

        if (updatedCount === 0) {
          return { ok: false, message: 'Backup sections did not match expected array/object types.' };
        }

        showToast(`Restored ${updatedCount} Stillwater sections.`);
        return { ok: true, message: `Successfully restored ${updatedCount} sections from backup.` };
      } catch {
        return { ok: false, message: 'Could not parse JSON. Please check the file or text.' };
      }
    },
    [showToast],
  );

  const value = useMemo<StillwaterContextValue>(
    () => ({
      oneThingByDate,
      feelingLogs,
      brainDumpItems,
      hourlyLogs,
      cbtEntries,
      checkins,
      savedStrategies,
      cortisolChecklistState,
      socialExperiments,
      socialLadder,
      saveOneThing,
      addFeelingLog,
      deleteFeelingLog,
      addBrainDumpItem,
      toggleBrainDumpItem,
      deleteBrainDumpItem,
      addHourlyLog,
      deleteHourlyLog,
      addCBTEntry,
      deleteCBTEntry,
      addCheckin,
      toggleSavedStrategy,
      toggleCortisolHabit,
      addSocialExperiment,
      deleteSocialExperiment,
      addSocialLadderStep,
      toggleSocialLadderStep,
      deleteSocialLadderStep,
      buildBackupObject,
      exportBackupJSON,
      exportLogsCSV,
      importBackupJSON,
      theme,
      toggleTheme,
      toast,
      showToast,
      activeTab,
      calmSub,
      trackSub,
      learnSub,
      stuckPrefill,
      navigate,
      setCalmSub,
      setTrackSub,
      setLearnSub,
      clearStuckPrefill,
    }),
    [
      oneThingByDate,
      feelingLogs,
      brainDumpItems,
      hourlyLogs,
      cbtEntries,
      checkins,
      savedStrategies,
      cortisolChecklistState,
      socialExperiments,
      socialLadder,
      saveOneThing,
      addFeelingLog,
      deleteFeelingLog,
      addBrainDumpItem,
      toggleBrainDumpItem,
      deleteBrainDumpItem,
      addHourlyLog,
      deleteHourlyLog,
      addCBTEntry,
      deleteCBTEntry,
      addCheckin,
      toggleSavedStrategy,
      toggleCortisolHabit,
      addSocialExperiment,
      deleteSocialExperiment,
      addSocialLadderStep,
      toggleSocialLadderStep,
      deleteSocialLadderStep,
      buildBackupObject,
      exportBackupJSON,
      exportLogsCSV,
      importBackupJSON,
      theme,
      toggleTheme,
      toast,
      showToast,
      activeTab,
      calmSub,
      trackSub,
      learnSub,
      stuckPrefill,
      navigate,
      clearStuckPrefill,
    ],
  );

  return <StillwaterContext.Provider value={value}>{children}</StillwaterContext.Provider>;
}

export function useStillwater(): StillwaterContextValue {
  const ctx = useContext(StillwaterContext);
  if (!ctx) throw new Error('useStillwater must be used within StillwaterProvider');
  return ctx;
}
