# Scene Implementation Guide — FIN 810 Video

This file contains **starter code patterns** for each scene. Claude Code should use these as a foundation and expand them into fully-fleshed scenes.

---

## Shared Animation Utilities

```tsx
// src/utils/animations.ts
import { spring, interpolate, Easing } from 'remotion';

export const fadeIn = (frame: number, delay = 0, duration = 20) =>
  interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const slideUp = (frame: number, delay = 0, distance = 40) => ({
  opacity: fadeIn(frame, delay),
  transform: `translateY(${interpolate(
    frame - delay,
    [0, 25],
    [distance, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  )}px)`,
});

export const typewriter = (text: string, frame: number, charsPerFrame = 0.8, delay = 0) => {
  const adjustedFrame = Math.max(0, frame - delay);
  const chars = Math.min(Math.floor(adjustedFrame * charsPerFrame), text.length);
  return text.slice(0, chars);
};

export const countUp = (
  target: number,
  frame: number,
  fps: number,
  delay = 0,
  config = { damping: 12, mass: 0.5 }
) => {
  const spr = spring({ frame: frame - delay, fps, config });
  return Math.round(spr * target);
};

export const fadeOut = (frame: number, totalFrames: number, duration = 15) =>
  interpolate(frame, [totalFrames - duration, totalFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
```

---

## Scene 1 — Cold Open (frames 0–450)

**Key technique:** Typewriter effect + sequential error reveals

```tsx
// src/scenes/Scene1_ColdOpen.tsx
import { AbsoluteFill, useCurrentFrame, useVideoConfig, Sequence } from 'remotion';
import { typewriter, fadeIn, slideUp } from '../utils/animations';
import { theme } from '../styles/theme';
import { ibmPlex, playfair, crimson } from '../utils/fonts';

export const Scene1_ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const prompt = 'Analyze StreamFlow Media as a potential investment...';
  const promptText = typewriter(prompt, frame, 1.2, 15);

  // Error data to animate
  const errors = [
    { text: '$19.8 billion', revealAt: 180 },
    { text: '92.4x P/E', revealAt: 210 },
    { text: 'Founded in 1999', revealAt: 240 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg.deep, padding: '120px 160px' }}>
      {/* Prompt line */}
      <div style={{
        fontFamily: ibmPlex,
        fontSize: 28,
        color: theme.accent.gold,
        marginBottom: 40,
        opacity: fadeIn(frame, 0),
      }}>
        <span style={{ color: theme.text.muted }}>{'> '}</span>
        {promptText}
        {frame % 30 < 15 && promptText.length < prompt.length && (
          <span style={{ color: theme.accent.gold }}>▊</span>
        )}
      </div>

      {/* AI response area - show after prompt finishes */}
      <Sequence from={70} durationInFrames={380}>
        {/* Build the AI response with error spans */}
        {/* ... Full terminal-style response rendering ... */}
      </Sequence>

      {/* Error reveal animations */}
      {errors.map((error, i) => (
        <Sequence key={i} from={error.revealAt} durationInFrames={200}>
          {/* Red strikethrough + shake animation on each error */}
        </Sequence>
      ))}

      {/* Final statement */}
      <Sequence from={300} durationInFrames={150}>
        <div style={{
          position: 'absolute',
          bottom: 120,
          left: 0,
          right: 0,
          textAlign: 'center',
          ...slideUp(useCurrentFrame(), 0),
        }}>
          <span style={{
            fontFamily: playfair,
            fontSize: 36,
            color: theme.text.primary,
            fontWeight: 700,
          }}>
            10 errors. All plausible. None announced themselves.
          </span>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
```

---

## Scene 2 — Cognitive Debt (frames 450–900)

**Key technique:** SVG neural network with animated connections

```tsx
// src/components/NeuralNetwork.tsx
// Generate two sets of random nodes (circles) connected by lines
// Left side: connections animate to full opacity (bright)
// Right side: connections animate to low opacity (dim)

interface Node { x: number; y: number; }

const generateNodes = (count: number, xOffset: number): Node[] => {
  // Deterministic pseudo-random positions
  return Array.from({ length: count }, (_, i) => ({
    x: xOffset + (i % 4) * 80 + ((i * 37) % 60),
    y: 80 + Math.floor(i / 4) * 90 + ((i * 53) % 40),
  }));
};

export const NeuralNetwork: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const leftNodes = generateNodes(12, 100);
  const rightNodes = generateNodes(12, 600);

  return (
    <svg width={1000} height={500} viewBox="0 0 1000 500">
      {/* Left side - bright connections */}
      {leftNodes.map((node, i) =>
        leftNodes.slice(i + 1).map((other, j) => {
          const dist = Math.hypot(node.x - other.x, node.y - other.y);
          if (dist > 200) return null;
          const delay = (i + j) * 3;
          const opacity = interpolate(frame - delay, [0, 30], [0, 0.6], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <line key={`l-${i}-${j}`}
              x1={node.x} y1={node.y} x2={other.x} y2={other.y}
              stroke={theme.accent.gold} strokeWidth={1.5} opacity={opacity}
            />
          );
        })
      )}
      {/* Right side - dim connections */}
      {rightNodes.map((node, i) =>
        rightNodes.slice(i + 1).map((other, j) => {
          const dist = Math.hypot(node.x - other.x, node.y - other.y);
          if (dist > 200) return null;
          const opacity = interpolate(frame, [0, 60], [0, 0.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <line key={`r-${i}-${j}`}
              x1={node.x} y1={node.y} x2={other.x} y2={other.y}
              stroke={theme.text.muted} strokeWidth={1} opacity={opacity}
            />
          );
        })
      )}
      {/* Node circles */}
      {leftNodes.map((n, i) => (
        <circle key={`ln-${i}`} cx={n.x} cy={n.y} r={5} fill={theme.accent.gold}
          opacity={interpolate(frame - i * 2, [0, 15], [0, 0.8], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
        />
      ))}
      {rightNodes.map((n, i) => (
        <circle key={`rn-${i}`} cx={n.x} cy={n.y} r={4} fill={theme.text.muted}
          opacity={interpolate(frame, [0, 30], [0, 0.3], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
        />
      ))}
      {/* Labels */}
      <text x={250} y={470} fill={theme.success.green} fontFamily={ibmPlex} fontSize={14}
        textAnchor="middle" opacity={fadeIn(frame, 60)}>
        Human Thinking
      </text>
      <text x={750} y={470} fill={theme.error.red} fontFamily={ibmPlex} fontSize={14}
        textAnchor="middle" opacity={fadeIn(frame, 60)}>
        AI-Dependent Thinking
      </text>
    </svg>
  );
};
```

---

## Scene 3 — Industry Stats (frames 900–1260)

**Key technique:** Spring-animated counter + staggered card entrance

```tsx
// src/components/StatCard.tsx
import { spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { theme } from '../styles/theme';
import { playfair, crimson, ibmPlex } from '../utils/fonts';

interface Props {
  number: number;
  suffix: string; // e.g., '%'
  description: string;
  source: string;
  delay: number;
}

export const StatCard: React.FC<Props> = ({ number, suffix, description, source, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame: frame - delay, fps, config: { damping: 12, mass: 0.5 } });
  const countValue = Math.round(spring({ frame: frame - delay - 10, fps, config: { damping: 15 } }) * number);

  return (
    <div style={{
      background: theme.bg.card,
      border: `1px solid ${theme.border.subtle}`,
      borderRadius: 16,
      padding: '48px 32px',
      textAlign: 'center',
      opacity: entrance,
      transform: `translateY(${(1 - entrance) * 40}px) scale(${0.9 + entrance * 0.1})`,
    }}>
      <div style={{
        fontFamily: playfair,
        fontSize: 96,
        fontWeight: 800,
        color: theme.accent.gold,
        lineHeight: 1,
        marginBottom: 16,
      }}>
        {countValue}{suffix}
      </div>
      <div style={{
        fontFamily: crimson,
        fontSize: 22,
        color: theme.text.secondary,
        lineHeight: 1.4,
        marginBottom: 12,
      }}>
        {description}
      </div>
      <div style={{
        fontFamily: ibmPlex,
        fontSize: 13,
        color: theme.text.muted,
      }}>
        {source}
      </div>
    </div>
  );
};
```

---

## Scene 4 — Two Paths (frames 1260–1740)

**Key technique:** Split screen with color-coded sides + staggered stage reveals

```tsx
// Pattern: Use clip-path or two AbsoluteFill divs at 50% width each
// Left side has error-red-dim background, right has success-green-dim
// Stages animate in sequentially on each side

const stages = [
  { label: 'Research', crutch: '"Let AI do the research."', tool: '"Think first, then verify."' },
  { label: 'Valuation', crutch: '"Just copy the DCF."', tool: '"Build my own. AI stress-tests."' },
  { label: 'Writing', crutch: '"AI writes better anyway."', tool: '"Write first. AI refines."' },
  { label: 'Interview', crutch: 'Freezes.', tool: 'Nails it.' },
];

// Reveal each stage pair every ~80 frames
// End with outcomes that "slam" in with a spring
```

---

## Scene 5 — AIChemist Challenge (frames 1740–2160)

**Key technique:** Animated vertical timeline drawing downward

```tsx
// Pattern: 
// 1. A vertical line that grows from top to bottom using height interpolation
// 2. Gold circles (①②③) that pop in with spring when the line reaches them
// 3. Text reveals next to each circle

// The line drawing effect:
const lineHeight = interpolate(frame, [0, 120], [0, 400], {
  extrapolateRight: 'clamp',
  easing: Easing.out(Easing.cubic),
});

// Each phase number appears when line reaches it:
// Phase 1 at frame 30, Phase 2 at frame 70, Phase 3 at frame 110
```

---

## Scene 6 — SAIL Framework (frames 2160–2460)

**Key technique:** 2x2 grid with staggered corner entrances

```tsx
// Cards enter from their respective corners:
// S (top-left) enters from top-left
// A (top-right) enters from top-right
// I (bottom-left) enters from bottom-left
// L (bottom-right) enters from bottom-right
// Stagger: 15 frames apart

const sailCards = [
  { letter: 'S', title: 'Social Intelligence', desc: 'Defend your analysis', enterFrom: { x: -60, y: -40 } },
  { letter: 'A', title: 'AI Literacy', desc: 'Catch what AI gets wrong', enterFrom: { x: 60, y: -40 } },
  { letter: 'I', title: 'Innovation & Inquiry', desc: 'Think first, then augment', enterFrom: { x: -60, y: 40 } },
  { letter: 'L', title: 'Leadership', desc: 'Own your process', enterFrom: { x: 60, y: 40 } },
];
```

---

## Scene 7 — CTA Closing (frames 2460–2700)

**Key technique:** Sequential text fades with generous spacing

```tsx
// Simple and elegant. Three text elements fading in sequentially:
// 1. "FIN 810 · INVESTMENT ANALYSIS" in mono, gold, small (frame 0)
// 2. "Use AI without losing your edge." in Playfair, large, white (frame 40)
// 3. "Suffolk University · Sawyer Business School · MSF Program" in mono, muted (frame 80)
// 4. A gold horizontal line draws across (frame 100-140)

// The gold line:
const lineWidth = interpolate(frame, [100, 140], [0, 400], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
  easing: Easing.inOut(Easing.cubic),
});
```

---

## Film Grain Overlay Component

```tsx
// src/components/GrainOverlay.tsx
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export const GrainOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  // Shift the grain pattern slightly each frame for organic feel
  const offset = (frame * 7) % 256;

  return (
    <AbsoluteFill style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' seed='${offset}' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E")`,
      pointerEvents: 'none',
      zIndex: 9999,
      mixBlendMode: 'overlay',
    }} />
  );
};

// Add <GrainOverlay /> as the LAST child in Video.tsx, outside all Sequences
```

---

## Gold Glow Background Component

```tsx
// src/components/GoldGlow.tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

export const GoldGlow: React.FC<{ intensity?: number }> = ({ intensity = 1 }) => {
  const frame = useCurrentFrame();
  // Subtle breathing effect
  const breathe = interpolate(Math.sin(frame * 0.02), [-1, 1], [0.03, 0.06]) * intensity;

  return (
    <AbsoluteFill style={{
      background: `radial-gradient(ellipse at 70% 30%, rgba(212, 168, 83, ${breathe}) 0%, transparent 60%)`,
      pointerEvents: 'none',
    }} />
  );
};
```
