// src/scenes/Scene4_TwoPaths.tsx
// Two Paths (frames 1260–1740, 16 seconds)
// Split screen showing AI as crutch vs AI as tool

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';
import { theme } from '../styles/theme';
import { playfair, crimson, ibmPlex } from '../utils/fonts';
import { fadeIn, fadeOut } from '../utils/animations';

const stages = [
  {
    label: 'Research',
    icon: '01',
    crutch: '"Let AI do the research."',
    tool: '"Think first, then verify."',
  },
  {
    label: 'Valuation',
    icon: '02',
    crutch: '"Just copy the DCF."',
    tool: '"Build my own. AI stress-tests."',
  },
  {
    label: 'Writing',
    icon: '03',
    crutch: '"AI writes better anyway."',
    tool: '"Write first. AI refines."',
  },
  {
    label: 'Interview',
    icon: '04',
    crutch: '"I\'ll figure it out..."',
    tool: '"I built this. I own this."',
  },
];

// Stage item component
const StageItem: React.FC<{
  stage: typeof stages[0];
  index: number;
  frame: number;
  fps: number;
  side: 'left' | 'right';
  baseDelay: number;
}> = ({ stage, index, frame, fps, side, baseDelay }) => {
  const stageDelay = baseDelay + index * 60;
  const isLeft = side === 'left';

  const entrance = spring({
    frame: frame - stageDelay,
    fps,
    config: { damping: 14, mass: 0.6 },
  });

  const slideX = isLeft
    ? interpolate(entrance, [0, 1], [-30, 0])
    : interpolate(entrance, [0, 1], [30, 0]);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 20,
        marginBottom: 36,
        opacity: entrance,
        transform: `translateX(${slideX}px)`,
      }}
    >
      {/* Stage number */}
      <div
        style={{
          fontFamily: ibmPlex,
          fontSize: 12,
          color: isLeft ? theme.status.red : theme.status.green,
          opacity: 0.6,
          minWidth: 24,
          paddingTop: 4,
        }}
      >
        {stage.icon}
      </div>

      <div style={{ flex: 1 }}>
        {/* Label */}
        <div
          style={{
            fontFamily: ibmPlex,
            fontSize: 13,
            color: theme.text.muted,
            marginBottom: 6,
            letterSpacing: 1,
            textTransform: 'uppercase',
          }}
        >
          {stage.label}
        </div>

        {/* Quote */}
        <div
          style={{
            fontFamily: crimson,
            fontSize: 24,
            fontStyle: 'italic',
            color: theme.text.secondary,
            lineHeight: 1.4,
          }}
        >
          {isLeft ? stage.crutch : stage.tool}
        </div>
      </div>
    </div>
  );
};

// Outcome component with animations
const Outcome: React.FC<{
  frame: number;
  fps: number;
  revealAt: number;
  isSuccess: boolean;
}> = ({ frame, fps, revealAt, isSuccess }) => {
  const timeSinceReveal = frame - revealAt;
  const isRevealed = timeSinceReveal > 0;

  if (!isRevealed) return null;

  // Entrance with spring slam effect
  const slam = spring({
    frame: timeSinceReveal,
    fps,
    config: { damping: 8, mass: 0.4 },
  });

  // Shake for failure with exponential decay for smooth ending
  const shake = !isSuccess && timeSinceReveal < 30
    ? Math.sin(timeSinceReveal * 1.6) * 7 * Math.pow(1 - timeSinceReveal / 30, 1.5)
    : 0;

  // Glow pulse for success with smooth fade-in
  const glowFadeIn = interpolate(timeSinceReveal, [0, 25], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const glowIntensity = isSuccess
    ? interpolate(
        Math.sin(timeSinceReveal * 0.15),
        [-1, 1],
        [0.3, 0.6]
      ) * glowFadeIn
    : 0;

  return (
    <div
      style={{
        marginTop: 48,
        position: 'relative',
        transform: `translateX(${shake}px) scale(${0.5 + slam * 0.5})`,
        opacity: slam,
      }}
    >
      {/* Glow behind success */}
      {isSuccess && (
        <div
          style={{
            position: 'absolute',
            inset: '-20px -40px',
            background: `radial-gradient(ellipse at center, ${theme.accent.goldGlow} 0%, transparent 70%)`,
            opacity: glowIntensity,
            borderRadius: 12,
          }}
        />
      )}

      <div
        style={{
          fontFamily: playfair,
          fontSize: 36,
          color: isSuccess ? theme.status.green : theme.status.red,
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <span style={{ fontSize: 42 }}>{isSuccess ? '✓' : '✗'}</span>
        <span>{isSuccess ? 'Offer extended.' : 'No offer.'}</span>
      </div>
    </div>
  );
};

export const Scene4_TwoPaths: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Split reveal animation from center with smooth easing
  const splitReveal = interpolate(frame, [0, 35], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Scene fade out - extended for smoother transition
  const sceneFadeOut = fadeOut(frame, durationInFrames, 30);

  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg.deep, opacity: sceneFadeOut }}>
      {/* Split screen container */}
      <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
        {/* Left side - AI as Crutch (red) */}
        <div
          style={{
            flex: 1,
            background: `linear-gradient(135deg, ${theme.status.redDim} 0%, ${theme.bg.deep} 100%)`,
            padding: '80px 80px',
            borderRight: `1px solid ${theme.border.subtle}`,
            transform: `translateX(${(1 - splitReveal) * -100}%)`,
            opacity: splitReveal,
          }}
        >
          {/* Path header */}
          <div
            style={{
              marginBottom: 56,
              opacity: fadeIn(frame, 20),
            }}
          >
            <div
              style={{
                fontFamily: ibmPlex,
                fontSize: 12,
                color: theme.status.red,
                letterSpacing: 3,
                marginBottom: 12,
                opacity: 0.7,
              }}
            >
              PATH A
            </div>
            <div
              style={{
                fontFamily: playfair,
                fontSize: 32,
                color: theme.status.red,
                fontWeight: 700,
              }}
            >
              AI as Crutch
            </div>
            <div
              style={{
                width: 60,
                height: 3,
                background: theme.status.red,
                marginTop: 16,
                opacity: 0.5,
              }}
            />
          </div>

          {/* Stages */}
          {stages.map((stage, i) => (
            <StageItem
              key={i}
              stage={stage}
              index={i}
              frame={frame}
              fps={fps}
              side="left"
              baseDelay={50}
            />
          ))}

          {/* Outcome */}
          <Outcome
            frame={frame}
            fps={fps}
            revealAt={340}
            isSuccess={false}
          />
        </div>

        {/* Center divider glow */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: 2,
            background: `linear-gradient(180deg, transparent, ${theme.border.medium}, transparent)`,
            transform: 'translateX(-50%)',
            opacity: fadeIn(frame, 30),
          }}
        />

        {/* Right side - AI as Tool (green) */}
        <div
          style={{
            flex: 1,
            background: `linear-gradient(225deg, ${theme.status.greenDim} 0%, ${theme.bg.deep} 100%)`,
            padding: '80px 80px',
            transform: `translateX(${(1 - splitReveal) * 100}%)`,
            opacity: splitReveal,
          }}
        >
          {/* Path header */}
          <div
            style={{
              marginBottom: 56,
              opacity: fadeIn(frame, 30),
            }}
          >
            <div
              style={{
                fontFamily: ibmPlex,
                fontSize: 12,
                color: theme.status.green,
                letterSpacing: 3,
                marginBottom: 12,
                opacity: 0.7,
              }}
            >
              PATH B
            </div>
            <div
              style={{
                fontFamily: playfair,
                fontSize: 32,
                color: theme.status.green,
                fontWeight: 700,
              }}
            >
              AI as Tool
            </div>
            <div
              style={{
                width: 60,
                height: 3,
                background: theme.status.green,
                marginTop: 16,
                opacity: 0.5,
              }}
            />
          </div>

          {/* Stages - slightly delayed */}
          {stages.map((stage, i) => (
            <StageItem
              key={i}
              stage={stage}
              index={i}
              frame={frame}
              fps={fps}
              side="right"
              baseDelay={70}
            />
          ))}

          {/* Outcome */}
          <Outcome
            frame={frame}
            fps={fps}
            revealAt={360}
            isSuccess={true}
          />
        </div>
      </div>

      {/* Center overlay text */}
      {frame >= 400 && (
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            left: 0,
            right: 0,
            textAlign: 'center',
            opacity: fadeIn(frame, 400),
            transform: `translateY(${interpolate(
              frame - 400,
              [0, 25],
              [30, 0],
              { extrapolateRight: 'clamp' }
            )}px)`,
          }}
        >
          <div
            style={{
              background: `linear-gradient(180deg, transparent, ${theme.bg.deep} 20%, ${theme.bg.deep} 80%, transparent)`,
              display: 'inline-block',
              padding: '32px 64px',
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
              Same AI. Same tools.{' '}
              <span style={{ color: theme.accent.gold }}>Different outcomes.</span>
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
