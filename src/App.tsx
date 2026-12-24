import { MotionConfig, motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { AppShell } from './components/layout/AppShell';
import { HomeHero } from './components/home/HomeHero';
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
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

function WorkspaceStack({ children }: { children: ReactNode }) {
  return (
    <motion.div
      variants={stackVariants}
      initial="hidden"
      animate="visible"
      className="stack"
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

function StillwaterWorkspace({ onTone }: { onTone: (tone: string) => void }) {
  const { activeTab, calmSub, trackSub, learnSub } = useStillwater();

  if (activeTab === 'home') {
    return (
      <div className="grid gap-20 md:gap-28">
        <HomeHero onTone={onTone} />
        <TodaysOneThingCard />
        <QuickNeedRouter />
        <DailySnapshot />
      </div>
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
        <AppShell>{(onTone) => <StillwaterWorkspace onTone={onTone} />}</AppShell>
      </StillwaterProvider>
    </MotionConfig>
  );
}
