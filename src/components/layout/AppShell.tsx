import { useRef, useState, type ComponentType, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Activity, BookOpen, Home, Wind, X } from 'lucide-react';
import { useStillwater } from '../../store/StillwaterContext';
import type { CalmSubTab, LearnSubTab, PrimaryTab, TrackSubTab } from '../../store/types';
import { BreathingPacer } from '../calm/BreathingPacer';
import { Art, type ArtName } from '../ui/Art';
import { StillwaterLogo } from './StillwaterLogo';
import { ThemeToggle } from './ThemeToggle';
import { Toast } from './Toast';

const NAV: Array<{ id: PrimaryTab; label: string; icon: ComponentType<{ className?: string }> }> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'calm', label: 'Calm', icon: Wind },
  { id: 'track', label: 'Track', icon: Activity },
  { id: 'learn', label: 'Learn', icon: BookOpen },
];

interface Page {
  title: string;
  lede: string;
  tone: string;
  art: ArtName;
}

const PAGES: Record<CalmSubTab | TrackSubTab | LearnSubTab, Page> = {
  breathing: { title: 'Calm & Cortisol', lede: 'Slow the breath, soften the body, come back to the room.', tone: 'breath', art: 'lotus' },
  cortisol: { title: 'Calm & Cortisol', lede: 'Gentle anchors that help stress rise and fall with the day.', tone: 'day', art: 'day' },
  feelings: { title: 'Track & Reflect', lede: 'Name the feeling, then set the loose thoughts down.', tone: 'fog', art: 'fog' },
  hourly: { title: 'Track & Reflect', lede: 'One small step is enough to get the water moving.', tone: 'step', art: 'ripple' },
  mood: { title: 'Track & Reflect', lede: 'A quick look at your inner weather, saved only on this device.', tone: 'still', art: 'weather' },
  toolkit: { title: 'Learn & Cope', lede: 'Small things that help. Keep the ones that work for you.', tone: 'still', art: 'lotus' },
  cbt: { title: 'Learn & Cope', lede: 'Loosen a harsh thought and grow a kinder one.', tone: 'kind', art: 'bloom' },
  social: { title: 'Learn & Cope', lede: 'Turn your attention outward and test the fear gently.', tone: 'people', art: 'faces' },
};

const SUBS = {
  calm: [
    { id: 'breathing', label: 'Breathing' },
    { id: 'cortisol', label: 'Cortisol' },
  ],
  track: [
    { id: 'feelings', label: 'Feelings' },
    { id: 'hourly', label: 'Hours' },
    { id: 'mood', label: 'Mood & vault' },
  ],
  learn: [
    { id: 'toolkit', label: 'Toolkit' },
    { id: 'cbt', label: 'CBT' },
    { id: 'social', label: 'Social' },
  ],
} as const;

/** Opens the pacer over whatever you were doing, so a half-written entry is never lost. */
function BreatheButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="bar bar-breathe"
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
          dialogRef.current?.showModal();
        }}
      >
        <i aria-hidden="true" />
        <span>Breathe</span>
      </button>
      <dialog
        ref={dialogRef}
        className="glass"
        data-tone="breath"
        aria-label="Breathing pacer"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="mb-2 flex items-center justify-between">
          <h2 className="serif sub">Take a moment</h2>
          <button
            type="button"
            className="btn btn-icon -mr-3"
            aria-label="Close"
            onClick={() => dialogRef.current?.close()}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        {open && <BreathingPacer bare />}
      </dialog>
    </>
  );
}

export function AppShell({
  children,
}: {
  children: (setHomeTone: (tone: string) => void) => ReactNode;
}) {
  const { activeTab, calmSub, trackSub, learnSub, navigate, setCalmSub, setTrackSub, setLearnSub } =
    useStillwater();
  const [homeTone, setHomeTone] = useState('breath');

  const sub = activeTab === 'calm' ? calmSub : activeTab === 'track' ? trackSub : learnSub;
  const page = activeTab === 'home' ? null : PAGES[sub];
  const tone = page?.tone ?? homeTone;

  const selectSub = (id: string) => {
    if (activeTab === 'calm') setCalmSub(id as CalmSubTab);
    if (activeTab === 'track') setTrackSub(id as TrackSubTab);
    if (activeTab === 'learn') setLearnSub(id as LearnSubTab);
  };

  return (
    <div className="shell" data-tone={tone}>
      <header className="bar bar-main" data-tone={tone}>
        <button type="button" className="bar-brand serif" onClick={() => navigate({ tab: 'home' })}>
          <StillwaterLogo />
          <span>Stillwater</span>
        </button>
        <nav className="bar-nav" aria-label="Main">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className="bar-link"
                aria-current={activeTab === item.id ? 'page' : undefined}
                onClick={() => navigate({ tab: item.id })}
              >
                <Icon className="dock-icon" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <ThemeToggle className="bar-link bar-icon" />
      </header>
      <BreatheButton />

      <div className="wrap">
        <div className="phone-top">
          <button type="button" className="brand serif" onClick={() => navigate({ tab: 'home' })}>
            <StillwaterLogo />
            <span>Stillwater</span>
          </button>
          <ThemeToggle className="btn btn-icon -mr-2" />
        </div>

        <main>
          {page && activeTab !== 'home' && (
            <div className="page-head">
              <motion.div
                key={page.art + sub}
                className="page-art"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <Art name={page.art} />
              </motion.div>
              <h1 className="serif">{page.title}</h1>
              <p className="lede serif">{page.lede}</p>
              <div className="mt-8">
                <div className="seg glass" role="tablist" aria-label={`${page.title} sections`}>
                  {SUBS[activeTab].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={sub === item.id}
                      onClick={() => selectSub(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          <div key={activeTab === 'home' ? 'home' : sub}>{children(setHomeTone)}</div>
        </main>

        <footer className="mt-24 pb-32 text-center text-[13px] text-soft md:pb-12">
          Everything you write stays on this device. Works offline.
        </footer>
      </div>

      <Toast />
    </div>
  );
}
