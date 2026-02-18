// src/scenes/Scene3_IndustryStats.tsx
// The Gap (frames 900–1260, 12 seconds)
// Single powerful stat: 82% vs 3% - visual, not cards

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { theme } from '../styles/theme';
import { playfair, crimson, ibmPlex } from '../utils/fonts';
import { fadeIn, fadeOut } from '../utils/animations';

export const Scene3_IndustryStats: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Scene fade out
  const sceneFadeOut = fadeOut(frame, durationInFrames, 30);

  // Spring config
  const springConfig = { damping: 14, mass: 0.6 };

  // 82% counter animation
  const count82Progress = spring({
    frame: frame - 30,
    fps,
    config: springConfig,
  });
  const count82 = Math.round(count82Progress * 82);

  // 3% counter animation (delayed)
  const count3Progress = spring({
    frame: frame - 120,
    fps,
    config: springConfig,
  });
  const count3 = Math.round(count3Progress * 3);

  // Connecting line animation
  const lineProgress = interpolate(frame, [90, 150], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // "The gap" text reveal
  const gapTextOpacity = fadeIn(frame, 180);
  const gapTextY = interpolate(frame - 180, [0, 30], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Glow intensity
  const glowIntensity = frame > 200
    ? interpolate(Math.sin((frame - 200) * 0.05), [-1, 1], [0.2, 0.5])
    : 0;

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
      {/* Main stat container */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 80,
        }}
      >
        {/* 82% */}
        <div
          style={{
            textAlign: 'center',
            opacity: count82Progress,
            transform: `scale(${0.8 + count82Progress * 0.2})`,
          }}
        >
          <div
            style={{
              fontFamily: playfair,
              fontSize: 180,
              fontWeight: 800,
              color: theme.text.primary,
              lineHeight: 1,
            }}
          >
            {count82}
            <span style={{ fontSize: 100 }}>%</span>
          </div>
          <div
            style={{
              fontFamily: crimson,
              fontSize: 24,
              color: theme.text.muted,
              marginTop: 16,
            }}
          >
            say AI impacts their role
          </div>
        </div>

        {/* Connecting element */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: lineProgress,
          }}
        >
          <div
            style={{
              width: 120,
              height: 2,
              background: `linear-gradient(90deg, ${theme.text.muted}, ${theme.accent.gold})`,
            }}
          />
          <div
            style={{
              fontFamily: ibmPlex,
              fontSize: 14,
              color: theme.text.muted,
              marginTop: 12,
              letterSpacing: 2,
            }}
          >
            BUT ONLY
          </div>
        </div>

        {/* 3% */}
        <div
          style={{
            textAlign: 'center',
            opacity: count3Progress,
            transform: `scale(${0.8 + count3Progress * 0.2})`,
          }}
        >
          <div
            style={{
              fontFamily: playfair,
              fontSize: 180,
              fontWeight: 800,
              color: theme.accent.gold,
              lineHeight: 1,
              textShadow: `0 0 80px rgba(212, 168, 83, ${glowIntensity})`,
            }}
          >
            {count3}
            <span style={{ fontSize: 100 }}>%</span>
          </div>
          <div
            style={{
              fontFamily: crimson,
              fontSize: 24,
              color: theme.text.muted,
              marginTop: 16,
            }}
          >
            have actual proficiency
          </div>
        </div>
      </div>

      {/* The gap statement */}
      <div
        style={{
          marginTop: 80,
          textAlign: 'center',
          opacity: gapTextOpacity,
          transform: `translateY(${gapTextY}px)`,
        }}
      >
        <span
          style={{
            fontFamily: playfair,
            fontSize: 42,
            color: theme.text.primary,
            fontWeight: 700,
          }}
        >
          That gap is your{' '}
          <span
            style={{
              color: theme.accent.gold,
              textShadow: `0 0 40px rgba(212, 168, 83, ${glowIntensity})`,
            }}
          >
            opportunity
          </span>
          .
        </span>
      </div>

      {/* Source citation - subtle */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          fontFamily: ibmPlex,
          fontSize: 11,
          color: theme.text.muted,
          opacity: fadeIn(frame, 220) * 0.5,
          letterSpacing: 1,
        }}
      >
        CFA Institute Career Report, 2025
      </div>
    </AbsoluteFill>
  );
};
