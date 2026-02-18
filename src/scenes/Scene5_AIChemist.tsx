// src/scenes/Scene5_AIChemist.tsx
// The Methodology Tease (frames 1740–2160, 14 seconds)
// Intrigue without details

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { theme } from '../styles/theme';
import { playfair, crimson, ibmPlex } from '../utils/fonts';
import { fadeIn, fadeOut } from '../utils/animations';

export const Scene5_AIChemist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Scene fade out
  const sceneFadeOut = fadeOut(frame, durationInFrames, 30);

  // Spring config
  const springConfig = { damping: 14, mass: 0.6 };

  // Main title entrance
  const titleEntrance = spring({
    frame: frame - 30,
    fps,
    config: springConfig,
  });

  // Tagline entrance
  const taglineEntrance = spring({
    frame: frame - 100,
    fps,
    config: springConfig,
  });

  // Three mystery words
  const words = ['Think.', 'Augment.', 'Defend.'];

  // Bottom line entrance
  const bottomEntrance = spring({
    frame: frame - 280,
    fps,
    config: springConfig,
  });

  // Glow pulse
  const glowPulse = frame > 150
    ? interpolate(Math.sin((frame - 150) * 0.04), [-1, 1], [0.2, 0.5])
    : 0;

  // Decorative line animation
  const lineWidth = interpolate(frame, [60, 120], [0, 300], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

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
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: '45%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 900,
          height: 500,
          background: `radial-gradient(ellipse at center, ${theme.accent.goldGlow} 0%, transparent 60%)`,
          opacity: glowPulse,
          pointerEvents: 'none',
        }}
      />

      {/* Small label */}
      <div
        style={{
          fontFamily: ibmPlex,
          fontSize: 14,
          color: theme.text.muted,
          letterSpacing: 4,
          marginBottom: 24,
          opacity: fadeIn(frame, 0),
        }}
      >
        THE METHODOLOGY
      </div>

      {/* Main title */}
      <div
        style={{
          fontFamily: playfair,
          fontSize: 72,
          fontWeight: 700,
          color: theme.text.primary,
          marginBottom: 16,
          opacity: titleEntrance,
          transform: `translateY(${(1 - titleEntrance) * 30}px)`,
        }}
      >
        A framework built for{' '}
        <span
          style={{
            color: theme.accent.gold,
            textShadow: `0 0 60px rgba(212, 168, 83, ${glowPulse})`,
          }}
        >
          skeptics.
        </span>
      </div>

      {/* Decorative line */}
      <div
        style={{
          width: lineWidth,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${theme.accent.gold}, transparent)`,
          marginTop: 32,
          marginBottom: 48,
          opacity: 0.6,
        }}
      />

      {/* Three mystery words */}
      <div
        style={{
          display: 'flex',
          gap: 60,
          marginBottom: 60,
        }}
      >
        {words.map((word, i) => {
          const wordEntrance = spring({
            frame: frame - 150 - i * 25,
            fps,
            config: { damping: 12, mass: 0.5 },
          });

          const wordGlow = frame > 200 + i * 25
            ? interpolate(
                Math.sin((frame - 200 - i * 25) * 0.06 + i),
                [-1, 1],
                [0.2, 0.5]
              )
            : 0;

          return (
            <div
              key={i}
              style={{
                fontFamily: playfair,
                fontSize: 48,
                fontWeight: 700,
                color: theme.accent.gold,
                opacity: wordEntrance,
                transform: `translateY(${(1 - wordEntrance) * 20}px)`,
                textShadow: `0 0 40px rgba(212, 168, 83, ${wordGlow})`,
              }}
            >
              {word}
            </div>
          );
        })}
      </div>

      {/* Tagline */}
      <div
        style={{
          fontFamily: crimson,
          fontSize: 28,
          color: theme.text.secondary,
          fontStyle: 'italic',
          opacity: taglineEntrance,
          transform: `translateY(${(1 - taglineEntrance) * 20}px)`,
        }}
      >
        Where AI amplifies judgment, not replaces it.
      </div>

      {/* Bottom line */}
      <div
        style={{
          position: 'absolute',
          bottom: 80,
          opacity: bottomEntrance,
          transform: `translateY(${(1 - bottomEntrance) * 20}px)`,
        }}
      >
        <span
          style={{
            fontFamily: playfair,
            fontSize: 36,
            color: theme.text.primary,
            fontWeight: 700,
          }}
        >
          If you can't defend it,{' '}
          <span style={{ color: theme.accent.gold }}>it isn't yours.</span>
        </span>
      </div>

      {/* Decorative corner accents */}
      <div
        style={{
          position: 'absolute',
          top: 50,
          left: 50,
          width: 70,
          height: 70,
          borderTop: `2px solid ${theme.border.subtle}`,
          borderLeft: `2px solid ${theme.border.subtle}`,
          opacity: fadeIn(frame, 0) * 0.4,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 50,
          right: 50,
          width: 70,
          height: 70,
          borderTop: `2px solid ${theme.border.subtle}`,
          borderRight: `2px solid ${theme.border.subtle}`,
          opacity: fadeIn(frame, 0) * 0.4,
        }}
      />
    </AbsoluteFill>
  );
};
