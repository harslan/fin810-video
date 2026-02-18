// src/scenes/Scene3_IndustryStats.tsx
// The Gap: Industry Stats (frames 900–1260, 12 seconds)
// Three stat cards with spring-animated counters

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { theme } from '../styles/theme';
import { playfair, crimson, ibmPlex } from '../utils/fonts';
import { fadeIn, slideUp, fadeOut } from '../utils/animations';

const stats = [
  {
    number: 82,
    suffix: '%',
    title: 'of CFA professionals',
    description: 'say AI has impacted their role',
    source: 'Kaplan Schweser Survey, 2024',
    delay: 15,
    highlight: true,
  },
  {
    number: 96,
    suffix: '%',
    title: 'of finance graduates',
    description: 'say upskilling is essential',
    source: 'CFA Institute, 2025',
    delay: 30,
    highlight: false,
  },
  {
    number: 3,
    suffix: '%',
    title: 'of investment professionals',
    description: 'report actual AI/ML proficiency',
    source: 'CFA Institute Career Report',
    delay: 45,
    highlight: true,
  },
];

// Individual stat card component
const StatCard: React.FC<{
  stat: typeof stats[0];
  frame: number;
  fps: number;
  index: number;
}> = ({ stat, frame, fps, index }) => {
  // Unified spring config for cohesive feel
  const springConfig = { damping: 14, mass: 0.6 };

  // Card entrance animation
  const entrance = spring({
    frame: frame - stat.delay,
    fps,
    config: springConfig,
  });

  // Number count-up animation (overlaps with card entrance for smooth flow)
  const countProgress = spring({
    frame: frame - stat.delay - 8,
    fps,
    config: springConfig,
  });
  const countValue = Math.round(countProgress * stat.number);

  // Subtle glow pulse for highlighted stats with smooth fade-in
  const glowFadeIn = interpolate(frame - stat.delay - 30, [0, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const glowPulse = stat.highlight
    ? interpolate(
        Math.sin((frame - stat.delay) * 0.08),
        [-1, 1],
        [0.1, 0.25]
      ) * glowFadeIn
    : 0;

  return (
    <div
      style={{
        position: 'relative',
        background: theme.bg.card,
        border: `1px solid ${theme.border.subtle}`,
        borderRadius: 20,
        padding: '56px 40px',
        textAlign: 'center',
        width: 380,
        opacity: entrance,
        transform: `translateY(${(1 - entrance) * 60}px) scale(${0.85 + entrance * 0.15})`,
      }}
    >
      {/* Glow effect behind card */}
      {stat.highlight && (
        <div
          style={{
            position: 'absolute',
            inset: -2,
            background: `radial-gradient(ellipse at center, ${theme.accent.goldGlow} 0%, transparent 70%)`,
            opacity: glowPulse,
            borderRadius: 22,
            zIndex: -1,
          }}
        />
      )}

      {/* Large number */}
      <div
        style={{
          fontFamily: playfair,
          fontSize: 120,
          fontWeight: 800,
          color: theme.accent.gold,
          lineHeight: 1,
          marginBottom: 20,
          textShadow: stat.highlight ? `0 0 60px ${theme.accent.goldGlow}` : 'none',
        }}
      >
        {countValue}
        <span style={{ fontSize: 72 }}>{stat.suffix}</span>
      </div>

      {/* Title */}
      <div
        style={{
          fontFamily: crimson,
          fontSize: 20,
          color: theme.text.muted,
          marginBottom: 8,
        }}
      >
        {stat.title}
      </div>

      {/* Description */}
      <div
        style={{
          fontFamily: crimson,
          fontSize: 24,
          color: theme.text.secondary,
          lineHeight: 1.4,
          marginBottom: 24,
        }}
      >
        {stat.description}
      </div>

      {/* Divider line */}
      <div
        style={{
          width: 60,
          height: 1,
          background: theme.border.medium,
          margin: '0 auto 16px',
        }}
      />

      {/* Source */}
      <div
        style={{
          fontFamily: ibmPlex,
          fontSize: 12,
          color: theme.text.muted,
          letterSpacing: 0.5,
        }}
      >
        {stat.source}
      </div>
    </div>
  );
};

export const Scene3_IndustryStats: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Scene fade out
  const sceneFadeOut = fadeOut(frame, durationInFrames, 20);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg.deep,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: sceneFadeOut,
      }}
    >
      {/* Section header */}
      <div
        style={{
          marginBottom: 60,
          opacity: fadeIn(frame, 0),
        }}
      >
        <div
          style={{
            fontFamily: ibmPlex,
            fontSize: 14,
            color: theme.text.muted,
            letterSpacing: 4,
            textTransform: 'uppercase',
          }}
        >
          The Industry Reality
        </div>
      </div>

      {/* Stat cards */}
      <div
        style={{
          display: 'flex',
          gap: 40,
          marginBottom: 80,
        }}
      >
        {stats.map((stat, i) => (
          <StatCard
            key={i}
            stat={stat}
            frame={frame}
            fps={fps}
            index={i}
          />
        ))}
      </div>

      {/* Closing statement */}
      {frame >= 180 && (
        <div
          style={{
            textAlign: 'center',
            maxWidth: 1100,
            ...slideUp(frame, 180),
          }}
        >
          <span
            style={{
              fontFamily: playfair,
              fontSize: 36,
              color: theme.text.primary,
              fontWeight: 700,
              lineHeight: 1.4,
            }}
          >
            The gap between the{' '}
            <span style={{ color: theme.accent.gold }}>82%</span>
            {' '}and the{' '}
            <span style={{ color: theme.accent.gold }}>3%</span>
            {' '}—{' '}
            <br />
            that's where your career advantage lives.
          </span>
        </div>
      )}

      {/* Decorative bottom line */}
      {frame >= 220 && (
        <div
          style={{
            position: 'absolute',
            bottom: 80,
            left: '50%',
            transform: 'translateX(-50%)',
            width: interpolate(frame - 220, [0, 30], [0, 200], {
              extrapolateRight: 'clamp',
            }),
            height: 2,
            background: `linear-gradient(90deg, transparent, ${theme.accent.gold}, transparent)`,
            opacity: fadeIn(frame, 220),
          }}
        />
      )}
    </AbsoluteFill>
  );
};
