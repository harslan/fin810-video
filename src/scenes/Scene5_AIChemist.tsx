// src/scenes/Scene5_AIChemist.tsx
// The AIChemist Challenge (frames 1740–2160, 14 seconds)
// Vertical timeline with three gold-numbered phases

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';
import { theme } from '../styles/theme';
import { playfair, crimson, ibmPlex } from '../utils/fonts';
import { fadeIn, fadeOut } from '../utils/animations';

const phases = [
  {
    number: 1,
    title: 'Think First',
    duration: '45 min',
    description: 'No AI. Build your own thesis.',
    detail: 'Form independent opinions before any augmentation',
    revealAt: 40,
  },
  {
    number: 2,
    title: 'AI Augmentation',
    duration: '30 min',
    description: 'Challenge, verify, document.',
    detail: 'Use AI to stress-test your analysis',
    revealAt: 100,
  },
  {
    number: 3,
    title: 'Defense',
    duration: 'Live',
    description: 'Defend every number.',
    detail: 'Q&A with peers and instructors',
    revealAt: 160,
  },
];

// Phase circle component
const PhaseCircle: React.FC<{
  phase: typeof phases[0];
  frame: number;
  fps: number;
  yPosition: number;
}> = ({ phase, frame, fps, yPosition }) => {
  const circleScale = spring({
    frame: frame - phase.revealAt,
    fps,
    config: { damping: 10, mass: 0.4 },
  });

  // Glow pulse after appearing
  const timeSinceReveal = frame - phase.revealAt;
  const glowPulse = timeSinceReveal > 20
    ? interpolate(Math.sin(timeSinceReveal * 0.08), [-1, 1], [0.2, 0.5])
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: yPosition,
        transform: `scale(${circleScale})`,
        opacity: circleScale,
      }}
    >
      {/* Glow ring */}
      <div
        style={{
          position: 'absolute',
          inset: -8,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.accent.goldGlow} 0%, transparent 70%)`,
          opacity: glowPulse,
        }}
      />
      {/* Circle */}
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          border: `3px solid ${theme.accent.gold}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: playfair,
          fontSize: 32,
          fontWeight: 700,
          color: theme.accent.gold,
          background: theme.bg.deep,
          boxShadow: `0 0 30px ${theme.accent.goldGlow}`,
        }}
      >
        {phase.number}
      </div>
    </div>
  );
};

// Phase content component
const PhaseContent: React.FC<{
  phase: typeof phases[0];
  frame: number;
  fps: number;
}> = ({ phase, frame, fps }) => {
  const contentDelay = phase.revealAt + 15;

  const entrance = spring({
    frame: frame - contentDelay,
    fps,
    config: { damping: 14, mass: 0.5 },
  });

  const slideX = interpolate(entrance, [0, 1], [40, 0]);

  return (
    <div
      style={{
        opacity: entrance,
        transform: `translateX(${slideX}px)`,
        height: 120,
      }}
    >
      {/* Duration badge */}
      <div
        style={{
          display: 'inline-block',
          fontFamily: ibmPlex,
          fontSize: 11,
          color: theme.accent.gold,
          background: theme.accent.goldGlow,
          padding: '4px 12px',
          borderRadius: 4,
          marginBottom: 12,
          letterSpacing: 1,
        }}
      >
        {phase.duration}
      </div>

      {/* Title */}
      <div
        style={{
          fontFamily: playfair,
          fontSize: 36,
          color: theme.text.primary,
          fontWeight: 700,
          marginBottom: 8,
        }}
      >
        {phase.title}
      </div>

      {/* Description */}
      <div
        style={{
          fontFamily: crimson,
          fontSize: 22,
          color: theme.accent.gold,
          marginBottom: 6,
        }}
      >
        {phase.description}
      </div>

      {/* Detail */}
      <div
        style={{
          fontFamily: crimson,
          fontSize: 18,
          color: theme.text.muted,
          fontStyle: 'italic',
        }}
      >
        {phase.detail}
      </div>
    </div>
  );
};

export const Scene5_AIChemist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Timeline line drawing animation
  const lineProgress = interpolate(frame, [20, 180], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const lineHeight = lineProgress * 340;

  // Scene fade out - extended for smoother transition
  const sceneFadeOut = fadeOut(frame, durationInFrames, 30);

  // Quote underline animation
  const underlineWidth = frame >= 280
    ? interpolate(frame - 280, [0, 30], [0, 100], {
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg.deep,
        opacity: sceneFadeOut,
      }}
    >
      {/* Section header */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: 0,
          right: 0,
          textAlign: 'center',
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
          THE METHODOLOGY
        </div>
        <div
          style={{
            fontFamily: playfair,
            fontSize: 48,
            color: theme.text.primary,
            fontWeight: 700,
          }}
        >
          The{' '}
          <span style={{ color: theme.accent.gold }}>AIChemist</span>
          {' '}Challenge
        </div>
      </div>

      {/* Main timeline container */}
      <div
        style={{
          position: 'absolute',
          top: 200,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 60,
        }}
      >
        {/* Timeline column */}
        <div style={{ position: 'relative', width: 72, height: 400 }}>
          {/* Vertical line */}
          <div
            style={{
              position: 'absolute',
              left: 35,
              top: 36,
              width: 2,
              height: lineHeight,
              background: `linear-gradient(180deg, ${theme.accent.gold} 0%, ${theme.accent.goldDim} 100%)`,
              boxShadow: `0 0 10px ${theme.accent.goldGlow}`,
            }}
          />

          {/* Phase circles */}
          {phases.map((phase, i) => (
            <PhaseCircle
              key={i}
              phase={phase}
              frame={frame}
              fps={fps}
              yPosition={i * 140}
            />
          ))}
        </div>

        {/* Content column */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            paddingTop: 8,
            width: 500,
          }}
        >
          {phases.map((phase, i) => (
            <PhaseContent
              key={i}
              phase={phase}
              frame={frame}
              fps={fps}
            />
          ))}
        </div>
      </div>

      {/* Key line with animated underline */}
      {frame >= 260 && (
        <div
          style={{
            position: 'absolute',
            bottom: 80,
            left: 0,
            right: 0,
            textAlign: 'center',
            opacity: fadeIn(frame, 260),
            transform: `translateY(${interpolate(
              frame - 260,
              [0, 25],
              [30, 0],
              { extrapolateRight: 'clamp' }
            )}px)`,
          }}
        >
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <span
              style={{
                fontFamily: playfair,
                fontSize: 40,
                color: theme.text.primary,
                fontWeight: 700,
              }}
            >
              If you can't defend it,{' '}
              <span style={{ color: theme.accent.gold }}>it isn't yours.</span>
            </span>
            {/* Animated underline */}
            <div
              style={{
                position: 'absolute',
                bottom: -12,
                left: '50%',
                transform: 'translateX(-50%)',
                width: `${underlineWidth}%`,
                height: 3,
                background: `linear-gradient(90deg, transparent, ${theme.accent.gold}, transparent)`,
              }}
            />
          </div>
        </div>
      )}

      {/* Decorative corner accents */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 40,
          width: 60,
          height: 60,
          borderTop: `2px solid ${theme.border.subtle}`,
          borderLeft: `2px solid ${theme.border.subtle}`,
          opacity: fadeIn(frame, 0) * 0.5,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 40,
          right: 40,
          width: 60,
          height: 60,
          borderTop: `2px solid ${theme.border.subtle}`,
          borderRight: `2px solid ${theme.border.subtle}`,
          opacity: fadeIn(frame, 0) * 0.5,
        }}
      />
    </AbsoluteFill>
  );
};
