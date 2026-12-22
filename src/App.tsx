import { MotionConfig, motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { AppShell } from './components/layout/AppShell';
import { TodaysOneThingCard } from './components/home/TodaysOneThingCard';
import { QuickNeedRouter } from './components/home/QuickNeedRouter';
import { DailySnapshot } from './components/home/DailySnapshot';
import { BreathingPacer } from './components/calm/BreathingPacer';
import { PMRTimer } from './components/calm/PMRTimer';
import { SensoryGrounding } from './components/calm/SensoryGrounding';
import { CortisolReset } from './components/calm/CortisolReset';
import { BurnoutCheck } from './components/calm/BurnoutCheck';
import { CortisolChecklist } from './components/calm/CortisolChecklist';
import { FeelingWheelSVG } from './components/track/FeelingWheelSVG';
import { BrainFogDump } from './components/track/BrainFogDump';
import { HourlyBlockerLog } from './components/track/HourlyBlockerLog';
import { DailyCheckinChart } from './components/track/DailyCheckinChart';
import { BackupVault } from './components/track/BackupVault';
import { CopingToolkit } from './components/learn/CopingToolkit';
import { CBTGuide } from './components/learn/CBTGuide';
import { CBTReframer } from './components/learn/CBTReframer';
import { SocialConfidence } from './components/learn/SocialConfidence';
import { StillwaterProvider, useStillwater } from './store/StillwaterContext';

const stackVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 280, damping: 28 },
  },
};

function WorkspaceStack({ children }: { children: ReactNode }) {
  return (
    <motion.div
      variants={stackVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {children}
    </motion.div>
  );
}

function CardEntrance({ children }: { children: ReactNode }) {
  return (
    <motion.div variants={cardVariants} className="min-w-0">
      {children}
    </motion.div>
  );
}

function StillwaterWorkspace() {
  const { activeTab, calmSub, trackSub, learnSub } = useStillwater();

  if (activeTab === 'home') {
    return (
      <WorkspaceStack>
        <CardEntrance>
          <header className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight text-main sm:text-3xl">
                Take a quiet breath.
              </h1>
              <svg
                viewBox="0 0 28 28"
                className="mt-1 h-6 w-6 shrink-0 text-sage/70"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="1.2" />
                <path
                  d="M14 7c3.5 2.5 5 5.8 3.7 8.9-1 2.4-2.8 4-3.7 4.9-1-.9-2.8-2.5-3.7-4.9C9 12.8 10.5 9.5 14 7Z"
                  fill="currentColor"
                  fillOpacity=".72"
                />
                <path d="M14 10v7" stroke="var(--bg-app)" strokeWidth="1" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-sm text-muted sm:text-base">
              One small, grounded tool at a time—everything stays privately on your device.
            </p>
          </header>
        </CardEntrance>
        <CardEntrance><TodaysOneThingCard /></CardEntrance>
        <CardEntrance><QuickNeedRouter /></CardEntrance>
        <CardEntrance><DailySnapshot /></CardEntrance>
      </WorkspaceStack>
    );
  }

  if (activeTab === 'calm') {
    if (calmSub === 'cortisol') {
      return (
        <WorkspaceStack>
          <CardEntrance><CortisolReset /></CardEntrance>
          <CardEntrance><BurnoutCheck /></CardEntrance>
          <CardEntrance><CortisolChecklist /></CardEntrance>
        </WorkspaceStack>
      );
    }
    return (
      <WorkspaceStack>
        <CardEntrance><BreathingPacer /></CardEntrance>
        <CardEntrance><PMRTimer /></CardEntrance>
        <CardEntrance><SensoryGrounding /></CardEntrance>
      </WorkspaceStack>
    );
  }

  if (activeTab === 'track') {
    if (trackSub === 'hourly') {
      return <CardEntrance><HourlyBlockerLog /></CardEntrance>;
    }
    if (trackSub === 'mood') {
      return (
        <WorkspaceStack>
          <CardEntrance><DailyCheckinChart /></CardEntrance>
          <CardEntrance><BackupVault /></CardEntrance>
        </WorkspaceStack>
      );
    }
    return (
      <WorkspaceStack>
        <CardEntrance><FeelingWheelSVG /></CardEntrance>
        <CardEntrance><BrainFogDump /></CardEntrance>
      </WorkspaceStack>
    );
  }

  // Learn & Cope
  if (learnSub === 'cbt') {
    return (
      <WorkspaceStack>
        <CardEntrance><CBTGuide /></CardEntrance>
        <CardEntrance><CBTReframer /></CardEntrance>
      </WorkspaceStack>
    );
  }
  if (learnSub === 'social') {
    return <CardEntrance><SocialConfidence /></CardEntrance>;
  }
  return <CardEntrance><CopingToolkit /></CardEntrance>;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StillwaterProvider>
        <AppShell>
          <StillwaterWorkspace />
        </AppShell>
      </StillwaterProvider>
    </MotionConfig>
  );
}
