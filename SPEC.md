# Stillwater v2 — Refined Antigravity Build Specification (`SPEC.md`)

Use this specification inside **Google Antigravity** to rebuild **Stillwater** as a refined, modular, offline-ready Progressive Web App (PWA) that is also ready to wrap for iOS/Android via Capacitor.

---

## 1. Master Prompt for Antigravity
Copy and paste this into a new Antigravity project conversation after dropping this file into your workspace as `SPEC.md`:

> `/plan` Read `@SPEC.md` and create an Implementation Plan to build **Stillwater v2**, a calm, native-feeling, offline-ready mental health & coping PWA using React, TypeScript, Vite, Tailwind CSS, Lucide icons, Framer Motion, and Recharts. Follow the exact 4-category navigation, visual design tokens, data schema (preserving compatibility with existing Stillwater JSON backups), and interactive features in `@SPEC.md`. After building, use `/browser` to verify both desktop (1280×800) and mobile (390×844) layouts, check for zero console errors, and test persistence across reloads.

---

## 2. Tech Stack & Architecture
- **Framework:** React 19 + TypeScript + Vite
- **Styling & Motion:** Tailwind CSS + `framer-motion` (subtle, low-stimulation spring transitions; respect `prefers-reduced-motion`)
- **Icons & Charts:** `lucide-react`, `recharts` (responsive containers with fixed heights)
- **Offline & Mobile Readiness:**
  - `vite-plugin-pwa` with Web App Manifest (`display: standalone`, theme color `#4A6B5D`, custom botanical SVG app icons) and Workbox precaching so the entire app works **100% offline**.
  - Clean modular `src/` layout so running `npx cap add ios` or `npx cap add android` works cleanly without refactoring.
- **Folder Structure:**
  ```text
  src/
    components/
      layout/        # AppShell (desktop sidebar + mobile bottom tab bar), ThemeToggle, Toast
      home/          # TodaysOneThingCard, QuickNeedRouter, DailySnapshot
      calm/          # BreathingPacer, PMRTimer, SensoryGrounding, CortisolReset, BurnoutCheck, CortisolChecklist
      track/         # FeelingWheelSVG, BrainFogDump, HourlyBlockerLog, TwoMinUnfreezeTimer, DailyCheckinChart, BackupVault
      learn/         # CopingToolkit, CBTGuide, CBTReframer, SocialConfidence (OutwardReset, SafetySpotter, SocialExperiments, ExposureLadder)
    data/            # Static grounded datasets (feelingWheel.ts, copingStrategies.ts, cbtGuides.ts, safetyHabits.ts, cortisolHabits.ts)
    store/           # Persistent store hook/context (localStorage/IndexedDB + JSON/CSV import/export)
    utils/           # Web Audio soft chime synthesizer, date helpers, CSV serializer
  ```

---

## 3. Visual Design System (Refined & Low-Overwhelm)
- **Dual Calm Themes:**
  - **Morning Sage (Default Light):** Warm paper background (`#F8F7F4`), crisp card surfaces (`#FFFFFF`), botanical sage primary (`#4A6B5D`), eucalyptus tint (`#EDF2EF`), charcoal-slate text (`#232B27`), muted sage-gray secondary (`#5E6B65`), soft terracotta accent (`#B85C4F`).
  - **Evening Dusk (Optional Dark Mode for late-night use):** Deep muted slate-green (`#161C19`), elevated cards (`#1F2824`), soft sage accent (`#7BA693`), warm off-white text (`#ECEEEB`).
- **Typography:** `Inter` with generous line height, `tabular-nums` on all timers and scores, and clear visual hierarchy.
- **Navigation UX:**
  - **Desktop:** Slim left sidebar or top segmented bar with 4 primary categories (**Home**, **Calm & Cortisol**, **Track & Reflect**, **Learn & Cope**).
  - **Mobile (<768px):** Fixed bottom tab bar with Lucide icons + concise labels (native iOS/Android feel) and horizontal segmented pills for sub-sections.
  - **No Support/Helpline tab** (keep the interface strictly focused on self-guided tools as requested).

---

## 4. Feature Modules & Clinical Grounding

### Tab 1: Home
1. **Today's One Thing Card:**
   - Single main priority for today + smallest 2-minute first step (to break task paralysis).
   - Actions: `Save Today's Focus`, `Mark Finished` (with calm visual confirmation), and `I'm stuck on this →` (pre-fills the task and 2-minute step inside **Track & Reflect → Hourly & Blockers**).
2. **What Do You Need Right Now? (Quick Router):**
   - 5 one-tap symptom-to-tool cards:
     - *Mind racing / anxious* → Calm & Cortisol (Breathing & Grounding)
     - *Brain fog / too many thoughts* → Track & Reflect (Feeling Wheel & Brain Dump)
     - *Frozen / can't start a task* → Track & Reflect (Hourly & Blockers)
     - *Harsh self-criticism / low mood* → Learn & Cope (CBT Guide & Reframer)
     - *Anxious about how people perceive me* → Learn & Cope (Social Confidence)
3. **Today's Saved Snapshot:** Live counters for Feelings logged, Hours logged, CBT entries, and Cortisol habits completed today.

### Tab 2: Calm & Cortisol
- **Sub-tab A — Breathing & Grounding:**
  - **Guided Breathing Pacer:** Box Breathing (`4-4-4-4`), 4-7-8 Relax (`4-7-8`), Cyclic Sighing (`3-1.5-6`, Balban et al., 2023). Fluid SVG/Framer Motion expanding orb, live countdown, cycle counter, and optional Web Audio API soft sine chime (initialized on user gesture).
  - **Progressive Muscle Relaxation (PMR):** 6 muscle groups alternating 5s gentle tension and 10s release with progress bar.
  - **5-4-3-2-1 Sensory Grounding:** Interactive 5-sense checklist with optional short text anchors and completion progress.
- **Sub-tab B — Cortisol & Stress Management:**
  - **60-Second Panoramic Vision Reset:** Guided peripheral-vision + extended-exhale downshift timer.
  - **Burnout & Stress Load Check-in:** 3-axis sliders (Drained, Detached/Numb, Feeling Ineffective) with tailored recovery guidance.
  - **Daily Cortisol Rhythm Checklist:** 6 daily anchors (Consistent Wake Time, Morning Light & 20m Walk, Caffeine Cutoff 8–10h pre-bed, Regular Balanced Meals, 60m Wind-Down, Tend-and-Befriend / No-Agenda Rest) saved per date.

### Tab 3: Track & Reflect
- **Sub-tab A — Feeling Wheel & Brain Dump:**
  - **Interactive 3-Layer Feeling Wheel (Dr. Gloria Willcox 6-Core Model):** Clickable SVG wheel (Sad, Scared, Mad, Peaceful, Joyful, Powerful) → Secondary layer → Specific nuance word, intensity slider (`1–5`), optional trigger/need note, and timestamped Feelings Journal.
  - **Brain Fog Clearer (Categorized Brain Dump):** 4 low-friction buckets (*Quick Wins 2m*, *Needs Brain Power*, *Do Tomorrow/Later*, *Worry / Let Go*) with check-off and delete.
- **Sub-tab B — Hourly Log & Task Blockers:**
  - **Hour-by-Hour Logger:** Date, hour slot (`00:00`–`23:00`), Mood (`1–5`), Brain Fog (`1–5`), Activity, plus optional Stuck Task, Blocker reason chips (*Too big/unclear*, *Brain fog*, *Low energy*, *Perfectionism*, *Overwhelm*), and 2-minute micro-step.
  - **2-Minute Task Paralysis Reset Timer** + automatic **Top Blocker Pattern** summary across logged hours.
  - Filter by specific date or toggle All Dates.
- **Sub-tab C — Mood & Backup Vault:**
  - **Daily Check-in:** Mood, Anxiety/Overwhelm, Energy/Clarity sliders (`1–5`) + daily habit checkboxes.
  - **Interactive Trend Chart (Recharts):** Smooth multi-line chart (Mood, Anxiety, Energy) with 7-day / 30-day / All view + "Preview 7-Day Sample" toggle.
  - **Data Vault:** Full `.json` backup download, `.csv` log export, and `.json` restore with validation.

### Tab 4: Learn & Cope
- **Sub-tab A — Coping Toolkit:**
  - Searchable, filterable cards (*All*, *Depression & Paralysis*, *Anxiety & Fog*, *Quick Reset*, *Sleep & Routine*, *My Saved Plan*) covering: Behavioral Activation, Cold Water Reset, Humming Breathwork, CBT Reframing, 10-Min Mindful Walk, Sleep & Routine Anchoring, Blood Sugar/Hydration/Caffeine Check, Opposite Action (DBT), Cognitive Defusion, Self-Soothing Box & Tend-and-Befriend, Yoga Nidra & No-Agenda Rest, Spot Safety Behaviors, and Low-Pressure Social Connection.
- **Sub-tab B — CBT Guide & Thought Reframer:**
  - **7-Section Structured Guide:** How CBT Works, Thinking Traps, Motivation & Opposite Action, Rumination & Inner Critic, Values & Boundaries, Task Paralysis, Sleep & Cortisol.
  - **Interactive 5-Step Thought Reframer:** Situation, Automatic Thought, Cognitive Distortion chips, Evidence/Friend Perspective, Balanced Thought, plus saved Thought Log.
- **Sub-tab C — Social Confidence (Clark & Wells CBT Model):**
  - **Before You Speak: Outward Focus Reset** checklist (spotlight outward, voice/jaw release, drop rehearsal, skip post-event replay).
  - **Interactive Safety Behavior Spotter** (Speaking quietly, Mental rehearsal, Holding back opinions, Avoiding eye contact, Post-event replay) showing why each backfires + a concrete experiment to try instead.
  - **Social Experiment Logger (Prediction vs. Reality):** Situation, Safety habit dropped, Predicted fear + Predicted anxiety (`0–100`), Actual outcome + Actual anxiety (`0–100`).
  - **Gradual Confidence Ladder (`0–100`):** Pre-populated gentle rungs sorted by distress, with custom step creation and completion tracking.

---

## 5. Data Persistence & Backward Compatibility
All data must stay 100% local on the user's device. Use these exact keys (or map cleanly on JSON import/export) so backups exported from Stillwater v1 import seamlessly into v2:

| Store Key | JSON Backup Property | Data Shape |
| :--- | :--- | :--- |
| `stillwater_one_thing` | `oneThingByDate` | `Record<YYYY-MM-DD, { task, step, done }>` |
| `stillwater_feeling_logs` | `feelingLogs` | `Array<{ id, timestamp, core, secondary, tertiary, intensity, note }>` |
| `stillwater_braindump` | `brainDumpItems` | `Array<{ id, text, cat, done }>` |
| `stillwater_hourly_logs` | `hourlyLogs` | `Array<{ id, date, hour, mood, fog, activity, stuckTask, blockers, microStep }>` |
| `stillwater_cbt_entries` | `cbtEntries` | `Array<{ id, date, situation, thought, distortions, evidence, balanced }>` |
| `stillwater_checkins` | `checkins` | `Array<{ label, mood, anxiety, energy, habits }>` |
| `stillwater_saved_strategies` | `savedStrategies` | `string[]` |
| `stillwater_cortisol_checks` | `cortisolChecklistState` | `Record<YYYY-MM-DD, string[]>` |
| `stillwater_social_experiments` | `socialExperiments` | `Array<{ id, date, situation, dropped, prediction, reality, predAnx, actAnx }>` |
| `stillwater_social_ladder` | `socialLadder` | `Array<{ id, text, distress, done }>` |

---

## 6. Verification Checklist for Antigravity (`/browser`)
- [ ] Zero console errors or React hydration/key warnings.
- [ ] All 4 top-level categories and all sub-tabs switch smoothly on both desktop (`1280×800`) and mobile (`390×844`) with zero horizontal overflow.
- [ ] Breathing orb, PMR timer, 60s Cortisol Reset, and 2-Minute Unfreeze Timer clean up intervals properly on pause/unmount.
- [ ] Submitting an entry in Feeling Wheel, Hourly Log, CBT Reframer, and Social Experiments persists after a full page refresh.
- [ ] Exporting JSON backup and restoring it repopulates every module accurately.
- [ ] PWA manifest and service worker register cleanly in production build (`npm run build && npm run preview`).
