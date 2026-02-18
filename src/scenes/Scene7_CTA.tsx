// src/scenes/Scene7_CTA.tsx
// CTA / Closing (frames 2460–2700, 8 seconds)
// Clean dark background with sequential text reveals

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';
import { theme } from '../styles/theme';
import { playfair, ibmPlex } from '../utils/fonts';
import { fadeIn } from '../utils/animations';

export const Scene7_CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Unified spring config for cohesive feel
  const springConfig = { damping: 14, mass: 0.55 };

  // Course identifier animation
  const courseEntrance = spring({
    frame: frame - 10,
    fps,
    config: springConfig,
  });

  // Main tagline animation
  const taglineEntrance = spring({
    frame: frame - 50,
    fps,
    config: springConfig,
  });

  // Institution line animation
  const institutionEntrance = spring({
    frame: frame - 100,
    fps,
    config: springConfig,
  });

  // Gold line drawing animation
  const lineWidth = interpolate(frame, [130, 170], [0, 500], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // SAIL letters animation
  const sailLetters = ['S', 'A', 'I', 'L'];

  // Background glow pulse
  const glowPulse = interpolate(
    Math.sin(frame * 0.03),
    [-1, 1],
    [0.02, 0.05]
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg.deep,
      }}
    >
      {/* Subtle background radial glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 1200,
          height: 800,
          background: `radial-gradient(ellipse at center, rgba(212, 168, 83, ${glowPulse}) 0%, transparent 60%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Main content container */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          padding: '0 100px',
        }}
      >
        {/* Course identifier */}
        <div
          style={{
            fontFamily: ibmPlex,
            fontSize: 16,
            color: theme.accent.gold,
            letterSpacing: 6,
            marginBottom: 40,
            opacity: courseEntrance,
            transform: `translateY(${(1 - courseEntrance) * 20}px)`,
          }}
        >
          FIN 810 · INVESTMENT ANALYSIS
        </div>

        {/* Main tagline */}
        <div
          style={{
            fontFamily: playfair,
            fontSize: 72,
            color: theme.text.primary,
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: 16,
            opacity: taglineEntrance,
            transform: `translateY(${(1 - taglineEntrance) * 30}px)`,
            lineHeight: 1.2,
          }}
        >
          Use AI without losing
        </div>
        <div
          style={{
            fontFamily: playfair,
            fontSize: 72,
            color: theme.accent.gold,
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: 48,
            opacity: taglineEntrance,
            transform: `translateY(${(1 - taglineEntrance) * 30}px)`,
            lineHeight: 1.2,
            textShadow: `0 0 60px ${theme.accent.goldGlow}`,
          }}
        >
          your edge.
        </div>

        {/* Institutional line */}
        <div
          style={{
            fontFamily: ibmPlex,
            fontSize: 14,
            color: theme.text.muted,
            letterSpacing: 3,
            marginBottom: 48,
            opacity: institutionEntrance,
            transform: `translateY(${(1 - institutionEntrance) * 20}px)`,
          }}
        >
          SUFFOLK UNIVERSITY · SAWYER BUSINESS SCHOOL · MSF PROGRAM
        </div>

        {/* Gold underline */}
        <div
          style={{
            width: lineWidth,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${theme.accent.gold}, transparent)`,
            marginBottom: 48,
            opacity: fadeIn(frame, 130),
          }}
        />

        {/* SAIL wordmark with animated letters */}
        {frame >= 160 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              opacity: fadeIn(frame, 160),
            }}
          >
            {sailLetters.map((letter, i) => {
              const letterEntrance = spring({
                frame: frame - 160 - i * 6,
                fps,
                config: { damping: 12, mass: 0.4 },
              });

              const glowIntensity = frame > 180 + i * 6
                ? interpolate(
                    Math.sin((frame - 180 - i * 6) * 0.08 + i),
                    [-1, 1],
                    [0.3, 0.7]
                  )
                : 0;

              return (
                <div
                  key={i}
                  style={{
                    fontFamily: playfair,
                    fontSize: 48,
                    fontWeight: 800,
                    color: theme.accent.gold,
                    opacity: letterEntrance,
                    transform: `translateY(${(1 - letterEntrance) * 15}px) scale(${0.8 + letterEntrance * 0.2})`,
                    textShadow: `0 0 30px rgba(212, 168, 83, ${glowIntensity})`,
                    margin: '0 6px',
                  }}
                >
                  {letter}
                </div>
              );
            })}
          </div>
        )}

        {/* Subtitle under SAIL */}
        {frame >= 200 && (
          <div
            style={{
              marginTop: 16,
              fontFamily: ibmPlex,
              fontSize: 11,
              color: theme.text.muted,
              letterSpacing: 4,
              opacity: fadeIn(frame, 200),
              transform: `translateY(${interpolate(
                frame - 200,
                [0, 20],
                [10, 0],
                { extrapolateRight: 'clamp' }
              )}px)`,
            }}
          >
            SOCIAL INTELLIGENCE · AI LITERACY · INNOVATION · LEADERSHIP
          </div>
        )}
      </div>

      {/* Bottom decorative line */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          width: interpolate(frame, [180, 220], [0, 300], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          height: 1,
          background: `linear-gradient(90deg, transparent, ${theme.border.medium}, transparent)`,
        }}
      />

      {/* Corner accents */}
      <div
        style={{
          position: 'absolute',
          bottom: 30,
          left: 30,
          fontFamily: ibmPlex,
          fontSize: 10,
          color: theme.text.muted,
          opacity: fadeIn(frame, 180) * 0.5,
          letterSpacing: 1,
        }}
      >
        © 2025
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 30,
          right: 30,
          fontFamily: ibmPlex,
          fontSize: 10,
          color: theme.text.muted,
          opacity: fadeIn(frame, 180) * 0.5,
          letterSpacing: 1,
        }}
      >
        FALL 2025
      </div>
    </AbsoluteFill>
  );
};
