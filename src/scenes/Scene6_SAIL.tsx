// src/scenes/Scene6_SAIL.tsx
// SAIL Framework (frames 2160–2460, 10 seconds)
// Four cards in a 2x2 grid with staggered corner entrances

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { theme } from '../styles/theme';
import { playfair, crimson, ibmPlex } from '../utils/fonts';
import { fadeIn, fadeOut } from '../utils/animations';

const sailCards = [
  {
    letter: 'S',
    title: 'Social Intelligence',
    desc: 'Defend your analysis to peers',
    detail: 'Present and defend your work in live sessions',
    enterFrom: { x: -120, y: -80 },
    delay: 20,
    corner: 'top-left',
  },
  {
    letter: 'A',
    title: 'AI Literacy',
    desc: 'Catch what AI gets wrong',
    detail: 'Develop critical evaluation skills',
    enterFrom: { x: 120, y: -80 },
    delay: 35,
    corner: 'top-right',
  },
  {
    letter: 'I',
    title: 'Innovation & Inquiry',
    desc: 'Think first, then augment',
    detail: 'Build independent analytical frameworks',
    enterFrom: { x: -120, y: 80 },
    delay: 50,
    corner: 'bottom-left',
  },
  {
    letter: 'L',
    title: 'Leadership',
    desc: 'Own your process',
    detail: 'Maintain transparency and accountability',
    enterFrom: { x: 120, y: 80 },
    delay: 65,
    corner: 'bottom-right',
  },
];

// Individual SAIL card component
const SAILCard: React.FC<{
  card: typeof sailCards[0];
  frame: number;
  fps: number;
  index: number;
}> = ({ card, frame, fps, index }) => {
  // Card entrance animation
  const entrance = spring({
    frame: frame - card.delay,
    fps,
    config: { damping: 12, mass: 0.5 },
  });

  // Letter scale animation (slightly delayed)
  const letterScale = spring({
    frame: frame - card.delay - 10,
    fps,
    config: { damping: 10, mass: 0.4 },
  });

  // Content fade in (after card lands)
  const contentOpacity = interpolate(
    frame - card.delay - 20,
    [0, 15],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Letter glow pulse
  const timeSinceReveal = frame - card.delay;
  const glowIntensity = timeSinceReveal > 30
    ? interpolate(Math.sin(timeSinceReveal * 0.1 + index), [-1, 1], [0.4, 0.8])
    : interpolate(timeSinceReveal, [0, 30], [0, 0.6], { extrapolateRight: 'clamp' });

  const x = card.enterFrom.x * (1 - entrance);
  const y = card.enterFrom.y * (1 - entrance);
  // Exponential easing for natural rotation deceleration
  const rotate = Math.pow(1 - entrance, 1.3) * (index % 2 === 0 ? -6 : 6);

  return (
    <div
      style={{
        position: 'relative',
        background: theme.bg.card,
        border: `1px solid ${theme.border.subtle}`,
        borderRadius: 20,
        padding: '48px 40px',
        opacity: entrance,
        transform: `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${0.9 + entrance * 0.1})`,
      }}
    >
      {/* Corner accent */}
      <div
        style={{
          position: 'absolute',
          top: 16,
          right: 16,
          fontFamily: ibmPlex,
          fontSize: 10,
          color: theme.text.muted,
          letterSpacing: 2,
          opacity: contentOpacity * 0.6,
        }}
      >
        0{index + 1}
      </div>

      {/* Large letter with glow */}
      <div style={{ position: 'relative', marginBottom: 20 }}>
        {/* Glow behind letter */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            transform: 'translateY(-50%)',
            width: 100,
            height: 100,
            background: `radial-gradient(circle, ${theme.accent.gold} 0%, transparent 70%)`,
            opacity: glowIntensity * 0.3,
            filter: 'blur(20px)',
          }}
        />
        {/* Letter */}
        <div
          style={{
            position: 'relative',
            fontFamily: playfair,
            fontSize: 96,
            fontWeight: 800,
            color: theme.accent.gold,
            lineHeight: 1,
            transform: `scale(${letterScale})`,
            textShadow: `0 0 40px rgba(212, 168, 83, ${glowIntensity * 0.5})`,
          }}
        >
          {card.letter}
        </div>
      </div>

      {/* Title */}
      <div
        style={{
          fontFamily: playfair,
          fontSize: 26,
          color: theme.text.primary,
          fontWeight: 700,
          marginBottom: 12,
          opacity: contentOpacity,
        }}
      >
        {card.title}
      </div>

      {/* Description */}
      <div
        style={{
          fontFamily: crimson,
          fontSize: 20,
          color: theme.accent.gold,
          marginBottom: 8,
          opacity: contentOpacity,
        }}
      >
        {card.desc}
      </div>

      {/* Detail */}
      <div
        style={{
          fontFamily: crimson,
          fontSize: 16,
          color: theme.text.muted,
          fontStyle: 'italic',
          opacity: contentOpacity * 0.8,
        }}
      >
        {card.detail}
      </div>

      {/* Bottom accent line */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 40,
          right: 40,
          height: 3,
          background: `linear-gradient(90deg, ${theme.accent.gold}, transparent)`,
          opacity: contentOpacity * 0.3,
          borderRadius: '0 0 20px 20px',
        }}
      />
    </div>
  );
};

export const Scene6_SAIL: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Scene fade out - extended for smoother transition
  const sceneFadeOut = fadeOut(frame, durationInFrames, 30);

  // SAIL letters animation for header
  const sailLetters = ['S', 'A', 'I', 'L'];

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
          top: 50,
          left: 0,
          right: 0,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: ibmPlex,
            fontSize: 14,
            color: theme.text.muted,
            letterSpacing: 4,
            marginBottom: 16,
            opacity: fadeIn(frame, 0),
          }}
        >
          THE FRAMEWORK
        </div>

        {/* Animated SAIL letters */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          {sailLetters.map((letter, i) => {
            const letterEntrance = spring({
              frame: frame - i * 8,
              fps,
              config: { damping: 12, mass: 0.4 },
            });

            return (
              <span
                key={i}
                style={{
                  fontFamily: playfair,
                  fontSize: 56,
                  fontWeight: 800,
                  color: theme.accent.gold,
                  opacity: letterEntrance,
                  transform: `translateY(${(1 - letterEntrance) * -20}px)`,
                  display: 'inline-block',
                  textShadow: `0 0 30px ${theme.accent.goldGlow}`,
                }}
              >
                {letter}
              </span>
            );
          })}
        </div>
      </div>

      {/* 2x2 grid */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -45%)',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 420px)',
          gap: 32,
        }}
      >
        {sailCards.map((card, i) => (
          <SAILCard
            key={i}
            card={card}
            frame={frame}
            fps={fps}
            index={i}
          />
        ))}
      </div>

      {/* Tagline */}
      {frame >= 160 && (
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            left: 0,
            right: 0,
            textAlign: 'center',
            opacity: fadeIn(frame, 160),
            transform: `translateY(${interpolate(
              frame - 160,
              [0, 25],
              [30, 0],
              { extrapolateRight: 'clamp' }
            )}px)`,
          }}
        >
          <span
            style={{
              fontFamily: playfair,
              fontSize: 38,
              color: theme.text.primary,
              fontWeight: 700,
            }}
          >
            Four pillars against{' '}
            <span style={{ color: theme.accent.gold }}>cognitive debt</span>.
          </span>
        </div>
      )}

      {/* Connecting lines between cards (subtle) */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      >
        {/* Horizontal line top */}
        <line
          x1="38%"
          y1="38%"
          x2="62%"
          y2="38%"
          stroke={theme.border.subtle}
          strokeWidth={1}
          opacity={fadeIn(frame, 80) * 0.5}
        />
        {/* Horizontal line bottom */}
        <line
          x1="38%"
          y1="68%"
          x2="62%"
          y2="68%"
          stroke={theme.border.subtle}
          strokeWidth={1}
          opacity={fadeIn(frame, 100) * 0.5}
        />
        {/* Vertical line left */}
        <line
          x1="38%"
          y1="40%"
          x2="38%"
          y2="66%"
          stroke={theme.border.subtle}
          strokeWidth={1}
          opacity={fadeIn(frame, 90) * 0.5}
        />
        {/* Vertical line right */}
        <line
          x1="62%"
          y1="40%"
          x2="62%"
          y2="66%"
          stroke={theme.border.subtle}
          strokeWidth={1}
          opacity={fadeIn(frame, 110) * 0.5}
        />
      </svg>
    </AbsoluteFill>
  );
};
