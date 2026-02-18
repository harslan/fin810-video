// src/scenes/Scene2_ThreeDebts.tsx
// The Three Debts of the AI Age (frames 450–900, 15 seconds)
// Stacking debt cards with the core framework

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';
import { theme } from '../styles/theme';
import { ibmPlex, crimson, playfair } from '../utils/fonts';
import { fadeIn, fadeOut } from '../utils/animations';

const debts = [
  {
    name: 'Cognitive Debt',
    tagline: 'Skills atrophy silently',
    description: 'Every time you accept an output without questioning it, you\'re borrowing against your own cognition.',
    icon: '🧠',
    revealAt: 30,
    highlightAt: 60,
  },
  {
    name: 'Integration Debt',
    tagline: 'The gap compounds exponentially',
    description: 'Knowing AI exists ≠ restructuring workflows. Integrated users pull further ahead non-linearly.',
    icon: '⚡',
    revealAt: 90,
    highlightAt: 120,
  },
  {
    name: 'Imagination Debt',
    tagline: 'The invisible ceiling',
    description: 'Disguises itself as reasonableness. Most dangerous because it\'s undetectable to those carrying it.',
    icon: '🔮',
    revealAt: 150,
    highlightAt: 180,
  },
];

// Individual debt card component
const DebtCard: React.FC<{
  debt: typeof debts[0];
  frame: number;
  fps: number;
  index: number;
  isHighlighted: boolean;
}> = ({ debt, frame, fps, index, isHighlighted }) => {
  const entrance = spring({
    frame: frame - debt.revealAt,
    fps,
    config: { damping: 14, mass: 0.6 },
  });

  // Slide in from bottom with stagger
  const slideY = interpolate(entrance, [0, 1], [60, 0]);

  // Scale up slightly when highlighted
  const highlightProgress = interpolate(
    frame - debt.highlightAt,
    [0, 20],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  const scale = isHighlighted ? 1 + highlightProgress * 0.03 : 1;
  const glowOpacity = isHighlighted ? highlightProgress * 0.4 : 0;

  return (
    <div
      style={{
        position: 'relative',
        background: theme.bg.card,
        border: `1px solid ${isHighlighted ? theme.accent.gold : theme.border.subtle}`,
        borderRadius: 16,
        padding: '32px 36px',
        opacity: entrance,
        transform: `translateY(${slideY}px) scale(${scale})`,
        transition: 'border-color 0.3s',
        marginBottom: 20,
      }}
    >
      {/* Glow effect when highlighted */}
      <div
        style={{
          position: 'absolute',
          inset: -2,
          background: `radial-gradient(ellipse at center, ${theme.accent.goldGlow} 0%, transparent 70%)`,
          opacity: glowOpacity,
          borderRadius: 18,
          zIndex: -1,
        }}
      />

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24 }}>
        {/* Number indicator */}
        <div
          style={{
            fontFamily: playfair,
            fontSize: 48,
            fontWeight: 800,
            color: isHighlighted ? theme.accent.gold : theme.text.muted,
            lineHeight: 1,
            minWidth: 50,
            transition: 'color 0.3s',
          }}
        >
          {index + 1}
        </div>

        <div style={{ flex: 1 }}>
          {/* Debt name */}
          <div
            style={{
              fontFamily: playfair,
              fontSize: 28,
              fontWeight: 700,
              color: isHighlighted ? theme.accent.gold : theme.text.primary,
              marginBottom: 6,
              transition: 'color 0.3s',
            }}
          >
            {debt.name}
          </div>

          {/* Tagline */}
          <div
            style={{
              fontFamily: ibmPlex,
              fontSize: 13,
              color: theme.text.muted,
              letterSpacing: 1,
              marginBottom: 12,
              textTransform: 'uppercase',
            }}
          >
            {debt.tagline}
          </div>

          {/* Description - only show when highlighted */}
          <div
            style={{
              fontFamily: crimson,
              fontSize: 20,
              color: theme.text.secondary,
              lineHeight: 1.5,
              fontStyle: 'italic',
              opacity: highlightProgress,
              maxHeight: highlightProgress > 0 ? 100 : 0,
              overflow: 'hidden',
            }}
          >
            "{debt.description}"
          </div>
        </div>
      </div>
    </div>
  );
};

export const Scene2_ThreeDebts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Determine which card is currently highlighted
  const getHighlightedIndex = () => {
    if (frame >= 180) return 2;
    if (frame >= 120) return 1;
    if (frame >= 60) return 0;
    return -1;
  };
  const highlightedIndex = getHighlightedIndex();

  // Scene fade out
  const sceneFadeOut = fadeOut(frame, durationInFrames, 30);

  // Stacking message animation
  const stackingMessageOpacity = fadeIn(frame, 260, 25);
  const stackingMessageY = interpolate(frame - 260, [0, 25], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Final quote animation
  const quoteOpacity = fadeIn(frame, 340, 25);
  const quoteY = interpolate(frame - 340, [0, 25], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg.deep,
        opacity: sceneFadeOut,
        padding: '60px 120px',
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: 40,
          opacity: fadeIn(frame, 0),
        }}
      >
        <div
          style={{
            fontFamily: ibmPlex,
            fontSize: 14,
            color: theme.text.muted,
            letterSpacing: 4,
            marginBottom: 12,
          }}
        >
          THE FRAMEWORK
        </div>
        <div
          style={{
            fontFamily: playfair,
            fontSize: 48,
            color: theme.text.primary,
            fontWeight: 700,
          }}
        >
          The Three Debts of the{' '}
          <span style={{ color: theme.accent.gold }}>AI Age</span>
        </div>
      </div>

      {/* Debt cards container */}
      <div
        style={{
          maxWidth: 900,
          margin: '0 auto',
        }}
      >
        {debts.map((debt, i) => (
          <DebtCard
            key={i}
            debt={debt}
            frame={frame}
            fps={fps}
            index={i}
            isHighlighted={highlightedIndex === i}
          />
        ))}
      </div>

      {/* Stacking architecture message */}
      {frame >= 260 && (
        <div
          style={{
            textAlign: 'center',
            marginTop: 30,
            opacity: stackingMessageOpacity,
            transform: `translateY(${stackingMessageY}px)`,
          }}
        >
          <div
            style={{
              fontFamily: crimson,
              fontSize: 22,
              color: theme.text.secondary,
              lineHeight: 1.6,
            }}
          >
            These debts{' '}
            <span style={{ color: theme.accent.gold, fontWeight: 600 }}>layer</span>.
            Imagination caps integration. Integration multiplies. Cognitive erodes.
          </div>
        </div>
      )}

      {/* Final quote */}
      {frame >= 340 && (
        <div
          style={{
            position: 'absolute',
            bottom: 80,
            left: 0,
            right: 0,
            textAlign: 'center',
            opacity: quoteOpacity,
            transform: `translateY(${quoteY}px)`,
          }}
        >
          <div
            style={{
              display: 'inline-block',
              borderLeft: `4px solid ${theme.accent.gold}`,
              paddingLeft: 24,
              textAlign: 'left',
            }}
          >
            <div
              style={{
                fontFamily: playfair,
                fontSize: 32,
                color: theme.text.primary,
                fontWeight: 700,
              }}
            >
              AI with your eyes open
            </div>
            <div
              style={{
                fontFamily: crimson,
                fontSize: 20,
                color: theme.text.muted,
                marginTop: 8,
              }}
            >
              — not convenience-seeking, not avoidance
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
