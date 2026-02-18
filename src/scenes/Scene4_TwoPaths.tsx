// src/scenes/Scene4_TwoPaths.tsx
// The Promise (frames 1260–1740, 16 seconds)
// Aspiration: What if AI made you sharper?

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { theme } from '../styles/theme';
import { playfair, crimson } from '../utils/fonts';
import { fadeIn, fadeOut } from '../utils/animations';

export const Scene4_TwoPaths: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Scene fade out
  const sceneFadeOut = fadeOut(frame, durationInFrames, 30);

  // Spring config
  const springConfig = { damping: 14, mass: 0.6 };

  // Question entrance
  const questionEntrance = spring({
    frame: frame - 30,
    fps,
    config: springConfig,
  });

  // "sharper" word emphasis (delayed)
  const sharperEntrance = spring({
    frame: frame - 90,
    fps,
    config: { damping: 12, mass: 0.5 },
  });

  // Second line entrance
  const line2Entrance = spring({
    frame: frame - 180,
    fps,
    config: springConfig,
  });

  // Third line entrance
  const line3Entrance = spring({
    frame: frame - 260,
    fps,
    config: springConfig,
  });

  // Glow pulse on "sharper"
  const glowPulse = frame > 120
    ? interpolate(Math.sin((frame - 120) * 0.05), [-1, 1], [0.3, 0.7])
    : interpolate(frame - 90, [0, 30], [0, 0.4], { extrapolateRight: 'clamp' });

  // Background glow
  const bgGlow = interpolate(frame, [0, 150], [0, 0.15], {
    extrapolateRight: 'clamp',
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
      {/* Background radial glow */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 1000,
          height: 600,
          background: `radial-gradient(ellipse at center, ${theme.accent.gold} 0%, transparent 60%)`,
          opacity: bgGlow,
          pointerEvents: 'none',
        }}
      />

      {/* Main question */}
      <div
        style={{
          textAlign: 'center',
          maxWidth: 1200,
        }}
      >
        {/* First line */}
        <div
          style={{
            fontFamily: playfair,
            fontSize: 72,
            fontWeight: 700,
            color: theme.text.primary,
            marginBottom: 16,
            opacity: questionEntrance,
            transform: `translateY(${(1 - questionEntrance) * 40}px)`,
          }}
        >
          What if AI made you
        </div>

        {/* "sharper" with emphasis */}
        <div
          style={{
            fontFamily: playfair,
            fontSize: 96,
            fontWeight: 800,
            color: theme.accent.gold,
            textShadow: `0 0 80px rgba(212, 168, 83, ${glowPulse})`,
            opacity: sharperEntrance,
            transform: `scale(${0.9 + sharperEntrance * 0.1})`,
            marginBottom: 60,
          }}
        >
          sharper?
        </div>

        {/* Supporting lines */}
        <div
          style={{
            fontFamily: crimson,
            fontSize: 32,
            color: theme.text.secondary,
            lineHeight: 1.8,
            opacity: line2Entrance,
            transform: `translateY(${(1 - line2Entrance) * 30}px)`,
            marginBottom: 16,
          }}
        >
          More critical. More confident.
        </div>

        <div
          style={{
            fontFamily: crimson,
            fontSize: 32,
            color: theme.text.secondary,
            fontStyle: 'italic',
            opacity: line3Entrance,
            transform: `translateY(${(1 - line3Entrance) * 30}px)`,
          }}
        >
          Able to catch what others miss.
        </div>
      </div>

      {/* Decorative corner accents */}
      <div
        style={{
          position: 'absolute',
          top: 50,
          left: 50,
          width: 80,
          height: 80,
          borderTop: `2px solid ${theme.border.subtle}`,
          borderLeft: `2px solid ${theme.border.subtle}`,
          opacity: fadeIn(frame, 0) * 0.4,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 50,
          right: 50,
          width: 80,
          height: 80,
          borderBottom: `2px solid ${theme.border.subtle}`,
          borderRight: `2px solid ${theme.border.subtle}`,
          opacity: fadeIn(frame, 0) * 0.4,
        }}
      />
    </AbsoluteFill>
  );
};
