# FIN 810 Promotional Video — Claude Code Build Prompt

## 🎬 Project Overview

Build a **90-second promotional video** for **FIN 810: AI-Augmented Investment Analysis** at Suffolk University's Sawyer Business School (MSF Program) using **Remotion** (React-based programmatic video framework).

The video targets **prospective MSF graduate students** and should feel like a premium fintech brand film — think Bloomberg Terminal meets Apple keynote. Dark, gold-accented, typography-driven, with data visualization moments.

---

## 🎨 Design System (MATCH THE EXISTING BRAND)

The course already has a landing page. **Match this exact aesthetic:**

### Colors
```
--bg-deep: #080c14        (primary background)
--bg-surface: #0d1220     (section backgrounds)
--bg-card: #111827        (card/terminal backgrounds)
--bg-elevated: #1a2332    (elevated surfaces)
--text-primary: #f0ece4   (main text — warm off-white)
--text-secondary: #9ca3af (supporting text)
--text-muted: #6b7280     (labels, captions)
--accent-gold: #d4a853    (primary accent — gold)
--accent-gold-dim: #a07d3a
--accent-gold-glow: rgba(212, 168, 83, 0.15)
--error-red: #ef4444      (danger/wrong path)
--success-green: #34d399  (success/right path)
```

### Typography
```
Display/Headlines: 'Playfair Display' (weight 700-800)
Body:              'Crimson Pro' (weight 300-500)
Mono/Labels:       'IBM Plex Mono' (weight 300-500)
```
Load from Google Fonts. These are the EXACT fonts from the landing page.

### Visual Texture
- Film grain overlay (subtle SVG noise at 3% opacity)
- Radial gold glow accents (very subtle, background)
- Card borders at `rgba(255,255,255,0.06)` — barely there
- No drop shadows. Depth comes from layered backgrounds.

---

## 📐 Video Specs

```
Resolution:  1920 x 1080 (Full HD)
FPS:         30
Duration:    90 seconds (2700 frames)
Format:      MP4 (H.264)
Audio:       None built-in (music added in post, or use Remotion audio)
```

---

## 🎬 SCENE-BY-SCENE STORYBOARD

### SCENE 1 — Cold Open: The Problem (0:00–0:15, frames 0–450)

**Visual:** Dark screen. A single line of mono text types out character by character (typewriter effect), gold on black:

```
> "Analyze StreamFlow Media as a potential investment..."
```

Then an "AI response" starts appearing — clean, confident text. After 2 seconds, specific numbers start glowing RED one by one with a subtle shake:
- `$19.8 billion` → strikes through, red
- `92.4x P/E` → strikes through, red  
- `Founded in 1999` → strikes through, red

**Text overlay fades in:**
> **"10 errors. All plausible. None announced themselves."**

**Motion:** Typewriter text → confident AI response → errors revealed with red pulse animation → fade to black

---

### SCENE 2 — The Stakes: Cognitive Debt (0:15–0:30, frames 450–900)

**Visual:** The MIT study stat — animate a stylized brain scan / neural network visualization:
- Left side: bright, connected nodes (human thinking) 
- Right side: dim, sparse nodes (AI-dependent thinking)

Use simple SVG circles and lines. Animate connections lighting up on left, dimming on right.

**Text sequence (fade up, hold, fade):**
1. `MIT Media Lab, June 2025`
2. `54 participants. EEG headsets. Three groups.`
3. `AI users showed the weakest neural connectivity.`

Then the key quote animates in with a gold left border (blockquote style):
> *"There is no cognitive credit card. You cannot pay this debt off."*
> — Dr. Nataliya Kosmyna, MIT

**Motion:** Neural network animation → stats typing in → quote with gold accent border slides in from left

---

### SCENE 3 — The Gap: Industry Stats (0:30–0:42, frames 900–1260)

**Visual:** Three stat cards animate in sequentially (staggered by 0.3s), matching the landing page stat-card design:

```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│      82%        │  │      96%        │  │       3%        │
│  CFA pros say   │  │ of grads say    │  │ report actual   │
│  AI impacted    │  │ upskilling is   │  │ AI/ML           │
│  their role     │  │ essential       │  │ proficiency     │
│                 │  │                 │  │                 │
│ Kaplan 2024     │  │ CFA Inst 2025   │  │ CFA Career Rpt  │
└─────────────────┘  └─────────────────┘  └─────────────────┘
```

Numbers count up from 0 using spring animation. Cards have the dark bg-card background with subtle border.

**Text after cards settle:**
> **"The gap between the 82% and the 3% — that's where your career advantage lives."**

**Motion:** Cards slide up one by one → numbers count up with spring physics → text fades in below

---

### SCENE 4 — Two Paths (0:42–0:58, frames 1260–1740)

**Visual:** Split screen. Left = red-tinted path, Right = green-tinted path.

**Left side (Path A — AI as Crutch):**
- Stage labels appear sequentially: Research → Valuation → Writing → Interview
- Each with a quote in italic
- Ends with: `✗ No offer.` in red with a subtle screen shake

**Right side (Path B — AI as Tool):**
- Same stages, but green-tinted
- More confident quotes
- Ends with: `✓ Offer extended.` in green with a gold pulse

**Text overlay (center, after paths complete):**
> **"Same AI. Same tools. Different outcomes."**

**Motion:** Split reveal from center → stages animate top-to-bottom on each side (slight delay on right) → outcomes slam in → center text fades up

---

### SCENE 5 — The AIChemist Challenge (0:58–1:12, frames 1740–2160)

**Visual:** A vertical timeline with three gold-numbered circles (1, 2, 3) connected by a line, matching the landing page phase-timeline.

Each phase reveals with its title and a one-line description:

```
① Think First     — 45 min, no AI. Build your own thesis.
② AI Augmentation — 30 min. Challenge, verify, document.  
③ Defense         — Live Q&A. Defend every number.
```

**Key line animates in:**
> **"If you can't defend it, it isn't yours."**

**Motion:** Timeline draws down (line animation) → circles pop in with scale spring → text reveals per phase → quote slides in with gold underline

---

### SCENE 6 — SAIL Framework (1:12–1:22, frames 2160–2460)

**Visual:** Four cards in a 2x2 grid, each with an oversized gold letter (S, A, I, L) and title. They animate in with a stagger.

```
┌──────────────────────┐  ┌──────────────────────┐
│  S                   │  │  A                   │
│  Social Intelligence │  │  AI Literacy         │
│  Defend your work    │  │  Catch what AI misses │
└──────────────────────┘  └──────────────────────┘
┌──────────────────────┐  ┌──────────────────────┐
│  I                   │  │  L                   │
│  Innovation/Inquiry  │  │  Leadership          │
│  Think first         │  │  Own your process    │
└──────────────────────┘  └──────────────────────┘
```

**Text:**
> **"Four pillars against cognitive debt."**

**Motion:** Cards fly in from corners to grid position → letters scale up with gold glow → subtitle text fades in

---

### SCENE 7 — CTA / Closing (1:22–1:30, frames 2460–2700)

**Visual:** Clean dark background. Text sequence:

1. Course identifier fades in (mono, small, gold):
   `FIN 810 · INVESTMENT ANALYSIS`

2. Main line (Playfair Display, large, white):
   **"Use AI without losing your edge."**

3. Institutional line (mono, small, muted):
   `Suffolk University · Sawyer Business School · MSF Program`

4. SAIL logo/wordmark and subtle gold underline

**Motion:** Sequential fade-ups with generous timing → final gold line draws across bottom

---

## 🛠 Technical Setup Instructions

### Step 1: Initialize Project

```bash
npx create-video@latest fin810-video --template blank
cd fin810-video
npm install
```

### Step 2: Project Structure

```
src/
├── Root.tsx                 # Composition registration
├── Video.tsx                # Main composition (orchestrates all scenes)
├── scenes/
│   ├── Scene1_ColdOpen.tsx
│   ├── Scene2_CognitivDebt.tsx
│   ├── Scene3_IndustryStats.tsx
│   ├── Scene4_TwoPaths.tsx
│   ├── Scene5_AIChemist.tsx
│   ├── Scene6_SAIL.tsx
│   └── Scene7_CTA.tsx
├── components/
│   ├── AnimatedText.tsx     # Typewriter + fade-up text
│   ├── StatCard.tsx         # Animated stat counter card
│   ├── TimelinePhase.tsx    # Phase timeline item
│   ├── SAILCard.tsx         # SAIL framework card
│   ├── SplitPath.tsx        # Two-path split screen
│   ├── TerminalWindow.tsx   # Fake terminal UI
│   ├── NeuralNetwork.tsx    # SVG brain visualization
│   ├── GrainOverlay.tsx     # Film grain texture
│   └── GoldGlow.tsx         # Background glow effect
├── styles/
│   └── theme.ts             # All design tokens
├── utils/
│   ├── animations.ts        # Shared spring/easing configs
│   └── fonts.ts             # Google Fonts loading
└── assets/                  # Any static assets
```

### Step 3: Key Remotion APIs to Use

```tsx
// Essential imports for every scene
import { useCurrentFrame, useVideoConfig, interpolate, spring, Sequence, AbsoluteFill } from 'remotion';
import { loadFont } from '@remotion/google-fonts/PlayfairDisplay';
```

**Animation patterns:**
- `spring()` for stat counters and card entrances
- `interpolate()` for opacity fades and position slides
- `Sequence` for timing text reveals within scenes
- CSS `clip-path` animations for split-screen reveals

### Step 4: Font Loading

```tsx
// src/utils/fonts.ts
import { loadFont as loadPlayfair } from '@remotion/google-fonts/PlayfairDisplay';
import { loadFont as loadCrimson } from '@remotion/google-fonts/CrimsonPro';
import { loadFont as loadIBMPlex } from '@remotion/google-fonts/IBMPlexMono';

export const { fontFamily: playfair } = loadPlayfair();
export const { fontFamily: crimson } = loadCrimson();
export const { fontFamily: ibmPlex } = loadIBMPlex();
```

### Step 5: Theme Tokens

```tsx
// src/styles/theme.ts
export const theme = {
  bg: {
    deep: '#080c14',
    surface: '#0d1220',
    card: '#111827',
    elevated: '#1a2332',
  },
  text: {
    primary: '#f0ece4',
    secondary: '#9ca3af',
    muted: '#6b7280',
  },
  accent: {
    gold: '#d4a853',
    goldDim: '#a07d3a',
    goldGlow: 'rgba(212, 168, 83, 0.15)',
  },
  status: {
    red: '#ef4444',
    redDim: 'rgba(239, 68, 68, 0.12)',
    green: '#34d399',
    greenDim: 'rgba(52, 211, 153, 0.12)',
  },
  border: {
    subtle: 'rgba(255, 255, 255, 0.06)',
    medium: 'rgba(255, 255, 255, 0.1)',
  },
};
```

### Step 6: Composition Registration

```tsx
// src/Root.tsx
import { Composition } from 'remotion';
import { FIN810Video } from './Video';

export const RemotionRoot = () => {
  return (
    <Composition
      id="FIN810-Promo"
      component={FIN810Video}
      durationInFrames={2700}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
```

### Step 7: Main Video Orchestration

```tsx
// src/Video.tsx
import { Sequence, AbsoluteFill } from 'remotion';
import { Scene1_ColdOpen } from './scenes/Scene1_ColdOpen';
import { Scene2_CognitiveDebt } from './scenes/Scene2_CognitiveDebt';
// ... etc

export const FIN810Video = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#080c14' }}>
      <Sequence from={0} durationInFrames={450}>
        <Scene1_ColdOpen />
      </Sequence>
      <Sequence from={450} durationInFrames={450}>
        <Scene2_CognitiveDebt />
      </Sequence>
      <Sequence from={900} durationInFrames={360}>
        <Scene3_IndustryStats />
      </Sequence>
      <Sequence from={1260} durationInFrames={480}>
        <Scene4_TwoPaths />
      </Sequence>
      <Sequence from={1740} durationInFrames={420}>
        <Scene5_AIChemist />
      </Sequence>
      <Sequence from={2160} durationInFrames={300}>
        <Scene6_SAIL />
      </Sequence>
      <Sequence from={2460} durationInFrames={240}>
        <Scene7_CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
```

### Step 8: Render

```bash
# Preview
npx remotion studio

# Render to MP4
npx remotion render FIN810-Promo --codec h264 out/fin810-promo.mp4
```

---

## 🎵 Audio Recommendations (Post-Production)

Add one of these styles of background music:
- **Ambient electronic** — think Hans Zimmer "Interstellar" but minimal
- **Lo-fi cinematic** — soft piano + subtle synth pads
- **Corporate premium** — the kind Bloomberg Terminal ads use

Recommended royalty-free sources: Artlist, Epidemic Sound, or Pixabay Audio.

Timing: Music should have a subtle build through Scenes 1-4, peak energy at Scene 5 (AIChemist), and resolve to calm/confident for the CTA.

---

## ⚡ Animation Guidelines

### Easing Philosophy
- **Entrances:** Use `spring({ damping: 12, mass: 0.5 })` for cards and elements appearing
- **Text reveals:** Use `interpolate(frame, [0, 20], [0, 1])` with `Easing.out(Easing.cubic)`
- **Typewriter:** Render `text.slice(0, charsVisible)` where charsVisible increments per frame
- **Count-up numbers:** Use `spring()` output multiplied by target number, then `Math.round()`
- **Exit transitions:** Fade opacity over 15 frames at end of each scene

### Pacing Rules
- **No element should appear for less than 1.5 seconds** (45 frames)
- **Key statements hold for 3+ seconds** (90 frames)
- **Pause between scenes:** 10-15 frame black gap
- **Quote holds:** 4 seconds minimum (120 frames)

---

## 📝 Content Reference

### Key Statistics (all verified)
- 82% of CFA professionals say AI has impacted their job role (Kaplan Schweser CFA Survey, 2024)
- 96% of finance graduates say upskilling is essential (CFA Institute Graduate Outlook Survey, 2025)
- 3% of investment professionals report actual AI/ML proficiency (CFA Institute Career Report)
- MIT cognitive debt study: arXiv preprint 2506.08872, June 2025

### Key Phrases to Feature
- "There is no cognitive credit card. You cannot pay this debt off."
- "If you can't defend it, it isn't yours."
- "Think First. Augment Second. Defend Always."
- "Same AI. Same tools. Different outcomes."
- "Use AI without losing your edge."

### SAIL Framework
- **S**ocial Intelligence — Defend your analysis to peers
- **A**I Literacy — Catch what AI gets wrong
- **I**nnovation & Inquiry — Think first, then augment
- **L**eadership — Own your process, maintain transparency

---

## 🚀 Claude Code Execution Prompt

Copy-paste this into Claude Code to start:

```
Read the file CLAUDE-CODE-PROMPT.md in this directory. It contains complete specifications for a Remotion video project. 

Build the entire project step by step:
1. Initialize the Remotion project
2. Set up the theme, fonts, and shared components
3. Build each scene (1-7) one at a time
4. Wire up the main Video.tsx composition
5. Test with `npx remotion studio`

Match the design system EXACTLY — dark backgrounds (#080c14), gold accents (#d4a853), Playfair Display + Crimson Pro + IBM Plex Mono fonts. This should look like a premium fintech brand film.

Start with project setup and Scene 1.
```

---

## ✅ Quality Checklist

Before considering the video complete:

- [ ] All 7 scenes render without errors
- [ ] Fonts load correctly (Playfair, Crimson, IBM Plex)
- [ ] Color scheme matches spec exactly
- [ ] Film grain overlay is present and subtle
- [ ] Stat numbers animate with spring physics
- [ ] Typewriter effect works smoothly
- [ ] All text is readable at 1080p (minimum 24px body, 48px+ headlines)
- [ ] Scene transitions are smooth (fade or cut with black gap)
- [ ] Total duration is 90 seconds (2700 frames at 30fps)
- [ ] MP4 renders successfully via `npx remotion render`
