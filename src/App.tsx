import { MotionConfig } from 'framer-motion';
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

function StillwaterWorkspace() {
  const { activeTab, calmSub, trackSub, learnSub } = useStillwater();

  if (activeTab === 'home') {
    return (
      <div className="space-y-6">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-main sm:text-3xl">
            Take a quiet breath.
          </h1>
          <p className="text-sm text-muted sm:text-base">
            One small, grounded tool at a time—everything stays privately on your device.
          </p>
        </header>
        <TodaysOneThingCard />
        <QuickNeedRouter />
        <DailySnapshot />
      </div>
    );
  }

  if (activeTab === 'calm') {
    if (calmSub === 'cortisol') {
      return (
        <div className="space-y-6">
          <CortisolReset />
          <BurnoutCheck />
          <CortisolChecklist />
        </div>
      );
    }
    return (
      <div className="space-y-6">
        <BreathingPacer />
        <PMRTimer />
        <SensoryGrounding />
      </div>
    );
  }

  if (activeTab === 'track') {
    if (trackSub === 'hourly') {
      return <HourlyBlockerLog />;
    }
    if (trackSub === 'mood') {
      return (
        <div className="space-y-6">
          <DailyCheckinChart />
          <BackupVault />
        </div>
      );
    }
    return (
      <div className="space-y-6">
        <FeelingWheelSVG />
        <BrainFogDump />
      </div>
    );
  }

  // Learn & Cope
  if (learnSub === 'cbt') {
    return (
      <div className="space-y-6">
        <CBTGuide />
        <CBTReframer />
      </div>
    );
  }
  if (learnSub === 'social') {
    return <SocialConfidence />;
  }
  return <CopingToolkit />;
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
