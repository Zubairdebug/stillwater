import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  BookOpen,
  Compass,
  Home,
  Leaf,
  WifiOff,
  Wind,
} from 'lucide-react';
import { useStillwater } from '../../store/StillwaterContext';
import type { CalmSubTab, LearnSubTab, PrimaryTab, TrackSubTab } from '../../store/types';
import { ThemeToggle } from './ThemeToggle';
import { Toast } from './Toast';

interface NavItem {
  id: PrimaryTab;
  label: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', mobileLabel: 'Home', icon: Home },
  { id: 'calm', label: 'Calm & Cortisol', mobileLabel: 'Calm', icon: Wind },
  { id: 'track', label: 'Track & Reflect', mobileLabel: 'Track', icon: Activity },
  { id: 'learn', label: 'Learn & Cope', mobileLabel: 'Learn', icon: BookOpen },
];

const CALM_SUBS: Array<{ id: CalmSubTab; label: string }> = [
  { id: 'breathing', label: 'Breathing & Grounding' },
  { id: 'cortisol', label: 'Cortisol & Stress' },
];

const TRACK_SUBS: Array<{ id: TrackSubTab; label: string }> = [
  { id: 'feelings', label: 'Feelings & Dump' },
  { id: 'hourly', label: 'Hourly & Blockers' },
  { id: 'mood', label: 'Mood & Vault' },
];

const LEARN_SUBS: Array<{ id: LearnSubTab; label: string }> = [
  { id: 'toolkit', label: 'Coping Toolkit' },
  { id: 'cbt', label: 'CBT & Reframer' },
  { id: 'social', label: 'Social Confidence' },
];

function StillwaterMark() {
  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage text-white shadow-sm">
      <Leaf className="h-5 w-5" aria-hidden="true" />
    </span>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    activeTab,
    calmSub,
    trackSub,
    learnSub,
    navigate,
    setCalmSub,
    setTrackSub,
    setLearnSub,
  } = useStillwater();

  const activeMeta = NAV_ITEMS.find((n) => n.id === activeTab) ?? NAV_ITEMS[0];

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-app text-main transition-colors duration-200">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col md:flex-row">
        {/* Desktop Sidebar */}
        <aside className="hidden md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col md:justify-between md:border-r md:border-line md:bg-card/80 md:px-4 md:py-6 md:backdrop-blur-sm">
          <div className="space-y-8">
            <button
              type="button"
              onClick={() => navigate({ tab: 'home' })}
              className="flex w-full items-center gap-3 rounded-xl px-2 py-1 text-left transition-opacity hover:opacity-90"
            >
              <StillwaterMark />
              <div>
                <div className="text-base font-semibold tracking-tight text-main">Stillwater</div>
                <div className="text-xs text-muted">Calm coping companion</div>
              </div>
            </button>

            <nav aria-label="Primary navigation" className="space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate({ tab: item.id })}
                    className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-sage'
                        : 'text-muted hover:bg-subtle/70 hover:text-main'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="desktop-nav-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-subtle"
                      />
                    )}
                    <Icon className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 border-t border-line pt-4">
            <ThemeToggle />
            <div className="flex items-center gap-2 rounded-xl bg-subtle/70 px-3 py-2 text-xs text-muted">
              <WifiOff className="h-3.5 w-3.5 shrink-0 text-sage" aria-hidden="true" />
              <span>100% local &amp; offline-ready</span>
            </div>
          </div>
        </aside>

        {/* Main Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile Header */}
          <header className="safe-pt sticky top-0 z-30 flex items-center justify-between border-b border-line bg-app/90 px-4 py-3 backdrop-blur-md md:hidden">
            <button
              type="button"
              onClick={() => navigate({ tab: 'home' })}
              className="flex items-center gap-2.5"
            >
              <StillwaterMark />
              <div className="text-left">
                <div className="text-sm font-semibold leading-tight text-main">Stillwater</div>
                <div className="text-[11px] leading-tight text-muted">{activeMeta.label}</div>
              </div>
            </button>
            <ThemeToggle compact />
          </header>

          {/* Main Workspace */}
          <main className="mx-auto w-full max-w-5xl min-w-0 flex-1 px-4 pb-28 pt-5 sm:px-6 md:px-8 md:pb-12 md:pt-8">
            {/* Sub-tab Segmented Bars */}
            {activeTab === 'calm' && (
              <div className="mb-6">
                <div className="mb-3 flex items-center gap-2">
                  <Wind className="h-5 w-5 text-sage" aria-hidden="true" />
                  <h1 className="text-xl font-semibold tracking-tight text-main sm:text-2xl">
                    Calm &amp; Cortisol
                  </h1>
                </div>
                <div
                  role="tablist"
                  aria-label="Calm and Cortisol sections"
                  className="grid grid-cols-2 gap-1.5 rounded-2xl border border-line bg-card p-1.5 sm:inline-flex"
                >
                  {CALM_SUBS.map((sub) => {
                    const active = calmSub === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCalmSub(sub.id)}
                        className={`rounded-xl px-3 py-2 text-center text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                          active
                            ? 'bg-sage text-white shadow-sm'
                            : 'text-muted hover:bg-subtle hover:text-main'
                        }`}
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'track' && (
              <div className="mb-6">
                <div className="mb-3 flex items-center gap-2">
                  <Activity className="h-5 w-5 text-sage" aria-hidden="true" />
                  <h1 className="text-xl font-semibold tracking-tight text-main sm:text-2xl">
                    Track &amp; Reflect
                  </h1>
                </div>
                <div
                  role="tablist"
                  aria-label="Track and Reflect sections"
                  className="grid grid-cols-3 gap-1.5 rounded-2xl border border-line bg-card p-1.5 sm:inline-flex"
                >
                  {TRACK_SUBS.map((sub) => {
                    const active = trackSub === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setTrackSub(sub.id)}
                        className={`rounded-xl px-2 py-2 text-center text-[11px] font-medium leading-tight transition-colors sm:px-4 sm:text-sm ${
                          active
                            ? 'bg-sage text-white shadow-sm'
                            : 'text-muted hover:bg-subtle hover:text-main'
                        }`}
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'learn' && (
              <div className="mb-6">
                <div className="mb-3 flex items-center gap-2">
                  <Compass className="h-5 w-5 text-sage" aria-hidden="true" />
                  <h1 className="text-xl font-semibold tracking-tight text-main sm:text-2xl">
                    Learn &amp; Cope
                  </h1>
                </div>
                <div
                  role="tablist"
                  aria-label="Learn and Cope sections"
                  className="grid grid-cols-3 gap-1.5 rounded-2xl border border-line bg-card p-1.5 sm:inline-flex"
                >
                  {LEARN_SUBS.map((sub) => {
                    const active = learnSub === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setLearnSub(sub.id)}
                        className={`rounded-xl px-2 py-2 text-center text-[11px] font-medium leading-tight transition-colors sm:px-4 sm:text-sm ${
                          active
                            ? 'bg-sage text-white shadow-sm'
                            : 'text-muted hover:bg-subtle hover:text-main'
                        }`}
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <motion.div
              key={`${activeTab}-${activeTab === 'calm' ? calmSub : activeTab === 'track' ? trackSub : activeTab === 'learn' ? learnSub : 'main'}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="min-w-0"
            >
              {children}
            </motion.div>
          </main>
        </div>
      </div>

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="safe-pb fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card/95 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-4 px-2 pt-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate({ tab: item.id })}
                className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-sage' : 'text-muted'
                }`}
              >
                <span
                  className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                    isActive ? 'bg-subtle' : 'bg-transparent'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{item.mobileLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <Toast />
    </div>
  );
}
