// src/scenes/Scene6_SAIL.tsx
// Credibility + SAIL Flash (frames 2160–2460, 10 seconds)
// Brief credibility beat, not full framework explanation

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { theme } from '../styles/theme';
import { playfair, ibmPlex } from '../utils/fonts';
import { fadeIn, fadeOut } from '../utils/animations';

export const Scene6_SAIL: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Scene fade out
  const sceneFadeOut = fadeOut(frame, durationInFrames, 30);

  // Spring config
  const springConfig = { damping: 14, mass: 0.6 };

  // Institution entrance
  const institutionEntrance = spring({
    frame: frame - 20,
    fps,
    config: springConfig,
  });

  // SAIL letters
  const sailLetters = ['S', 'A', 'I', 'L'];

  // Tagline entrance
  const taglineEntrance = spring({
    frame: frame - 180,
    fps,
    config: springConfig,
  });

  // Decorative line
  const lineWidth = interpolate(frame, [100, 160], [0, 400], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Background glow pulse
  const glowPulse = interpolate(
    Math.sin(frame * 0.03),
    [-1, 1],
    [0.03, 0.08]
  );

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
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 1000,
          height: 600,
          background: `radial-gradient(ellipse at center, ${theme.accent.gold} 0%, transparent 60%)`,
          opacity: glowPulse,
          pointerEvents: 'none',
        }}
      />

      {/* Institution line */}
      <div
        style={{
          fontFamily: ibmPlex,
          fontSize: 16,
          color: theme.text.muted,
          letterSpacing: 4,
          marginBottom: 48,
          opacity: institutionEntrance,
          transform: `translateY(${(1 - institutionEntrance) * 20}px)`,
        }}
      >
        SUFFOLK UNIVERSITY · SAWYER BUSINESS SCHOOL
      </div>

      {/* SAIL letters - dramatic reveal */}
      <div
        style={{
          display: 'flex',
          gap: 16,
          marginBottom: 32,
        }}
      >
        {sailLetters.map((letter, i) => {
          const letterEntrance = spring({
            frame: frame - 60 - i * 12,
            fps,
            config: { damping: 10, mass: 0.4 },
          });

          const letterGlow = frame > 100 + i * 12
            ? interpolate(
                Math.sin((frame - 100 - i * 12) * 0.06 + i),
                [-1, 1],
                [0.3, 0.7]
              )
            : 0;

          return (
            <div
              key={i}
              style={{
                fontFamily: playfair,
                fontSize: 120,
                fontWeight: 800,
                color: theme.accent.gold,
                opacity: letterEntrance,
                transform: `translateY(${(1 - letterEntrance) * -30}px) scale(${0.8 + letterEntrance * 0.2})`,
                textShadow: `0 0 60px rgba(212, 168, 83, ${letterGlow})`,
              }}
            >
              {letter}
            </div>
          );
        })}
      </div>

      {/* Decorative line */}
      <div
        style={{
          width: lineWidth,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${theme.accent.gold}, transparent)`,
          marginBottom: 32,
          opacity: 0.6,
        }}
      />

      {/* What SAIL stands for - brief */}
      <div
        style={{
          fontFamily: ibmPlex,
          fontSize: 13,
          color: theme.text.muted,
          letterSpacing: 3,
          marginBottom: 48,
          opacity: fadeIn(frame, 140),
        }}
      >
        SOCIAL INTELLIGENCE · AI LITERACY · INNOVATION · LEADERSHIP
      </div>

      {/* Tagline */}
      <div
        style={{
          fontFamily: playfair,
          fontSize: 42,
          fontWeight: 700,
          color: theme.text.primary,
          opacity: taglineEntrance,
          transform: `translateY(${(1 - taglineEntrance) * 20}px)`,
        }}
      >
        The skills AI{' '}
        <span
          style={{
            color: theme.accent.gold,
            fontStyle: 'italic',
          }}
        >
          can't
        </span>
        {' '}replace.
      </div>

      {/* Program identifier */}
      <div
        style={{
          position: 'absolute',
          bottom: 50,
          fontFamily: ibmPlex,
          fontSize: 12,
          color: theme.text.muted,
          letterSpacing: 2,
          opacity: fadeIn(frame, 200) * 0.6,
        }}
      >
        MASTER OF SCIENCE IN FINANCE
      </div>
    </AbsoluteFill>
  );
};
