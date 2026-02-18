// src/scenes/Scene7_CTA.tsx
// CTA / Closing (frames 2460–2700, 8 seconds)
// Clean, punchy close - no SAIL repeat (already in Scene 6)

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';
import { theme } from '../styles/theme';
import { playfair, ibmPlex } from '../utils/fonts';
import { fadeOut } from '../utils/animations';

export const Scene7_CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Scene fade out
  const sceneFadeOut = fadeOut(frame, durationInFrames, 30);

  // Spring config
  const springConfig = { damping: 14, mass: 0.55 };

  // Course identifier animation
  const courseEntrance = spring({
    frame: frame - 15,
    fps,
    config: springConfig,
  });

  // Main tagline animation
  const taglineEntrance = spring({
    frame: frame - 45,
    fps,
    config: springConfig,
  });

  // "your edge" emphasis
  const edgeEntrance = spring({
    frame: frame - 75,
    fps,
    config: { damping: 12, mass: 0.5 },
  });

  // Semester badge
  const semesterEntrance = spring({
    frame: frame - 130,
    fps,
    config: springConfig,
  });

  // Gold glow pulse
  const glowPulse = frame > 100
    ? interpolate(Math.sin((frame - 100) * 0.04), [-1, 1], [0.3, 0.7])
    : interpolate(frame - 75, [0, 25], [0, 0.4], { extrapolateRight: 'clamp' });

  // Background glow
  const bgGlow = interpolate(frame, [0, 80], [0.02, 0.08], {
    extrapolateRight: 'clamp',
  });

  // Decorative line
  const lineWidth = interpolate(frame, [100, 150], [0, 500], {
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
          width: 1200,
          height: 700,
          background: `radial-gradient(ellipse at center, ${theme.accent.gold} 0%, transparent 60%)`,
          opacity: bgGlow,
          pointerEvents: 'none',
        }}
      />

      {/* Course identifier */}
      <div
        style={{
          fontFamily: ibmPlex,
          fontSize: 18,
          color: theme.accent.gold,
          letterSpacing: 6,
          marginBottom: 48,
          opacity: courseEntrance,
          transform: `translateY(${(1 - courseEntrance) * 20}px)`,
        }}
      >
        FIN 810
      </div>

      {/* Main tagline - line 1 */}
      <div
        style={{
          fontFamily: playfair,
          fontSize: 80,
          fontWeight: 700,
          color: theme.text.primary,
          textAlign: 'center',
          marginBottom: 12,
          opacity: taglineEntrance,
          transform: `translateY(${(1 - taglineEntrance) * 30}px)`,
        }}
      >
        Use AI without losing
      </div>

      {/* Main tagline - line 2 with emphasis */}
      <div
        style={{
          fontFamily: playfair,
          fontSize: 96,
          fontWeight: 800,
          color: theme.accent.gold,
          textAlign: 'center',
          marginBottom: 48,
          opacity: edgeEntrance,
          transform: `scale(${0.9 + edgeEntrance * 0.1})`,
          textShadow: `0 0 80px rgba(212, 168, 83, ${glowPulse})`,
        }}
      >
        your edge.
      </div>

      {/* Decorative line */}
      <div
        style={{
          width: lineWidth,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${theme.accent.gold}, transparent)`,
          marginBottom: 48,
          opacity: 0.6,
        }}
      />

      {/* Semester badge */}
      <div
        style={{
          fontFamily: ibmPlex,
          fontSize: 14,
          color: theme.text.primary,
          letterSpacing: 4,
          padding: '12px 32px',
          border: `1px solid ${theme.accent.gold}`,
          borderRadius: 4,
          opacity: semesterEntrance,
          transform: `translateY(${(1 - semesterEntrance) * 15}px)`,
          background: theme.accent.goldGlow,
        }}
      >
        SPRING 2026
      </div>

      {/* Institution - subtle bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          fontFamily: ibmPlex,
          fontSize: 12,
          color: theme.text.muted,
          letterSpacing: 3,
          opacity: interpolate(frame, [150, 180], [0, 0.5], { extrapolateRight: 'clamp' }),
        }}
      >
        SUFFOLK UNIVERSITY · SAWYER BUSINESS SCHOOL
      </div>
    </AbsoluteFill>
  );
};
