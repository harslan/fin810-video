// src/scenes/Scene1_ColdOpen.tsx
// Cold Open: The Problem (frames 0–450, 15 seconds)
// Instant display + dramatic error reveals - no typewriter

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';
import { theme } from '../styles/theme';
import { ibmPlex, playfair, crimson } from '../utils/fonts';
import { fadeIn, slideUp, fadeOut } from '../utils/animations';

// Error data with faster reveal timing
const errors = [
  { text: '$19.8 billion', revealAt: 120 },
  { text: '92.4x P/E', revealAt: 150 },
  { text: 'Founded in 1999', revealAt: 180 },
];

// Component to render text with error highlighting
const ErrorHighlight: React.FC<{
  text: string;
  isError: boolean;
  errorFrame: number;
  frame: number;
}> = ({ text, isError, errorFrame, frame }) => {
  if (!isError) {
    return <span>{text}</span>;
  }

  const timeSinceReveal = frame - errorFrame;
  const isRevealed = timeSinceReveal > 0;

  // Shake animation with exponential decay
  const shakeX = isRevealed && timeSinceReveal < 20
    ? Math.sin(timeSinceReveal * 2) * 6 * Math.pow(1 - timeSinceReveal / 20, 2)
    : 0;

  // Red pulse animation
  const pulseOpacity = isRevealed
    ? interpolate(timeSinceReveal, [0, 8, 15], [0, 1, 0.8], {
        extrapolateRight: 'clamp',
      })
    : 0;

  // Strikethrough animation
  const strikeWidth = isRevealed
    ? interpolate(timeSinceReveal, [3, 18], [0, 100], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : 0;

  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        transform: `translateX(${shakeX}px)`,
        color: isRevealed ? theme.status.red : 'inherit',
        transition: 'color 0.1s',
      }}
    >
      {text}
      {/* Red glow background */}
      <span
        style={{
          position: 'absolute',
          inset: '-4px -8px',
          background: theme.status.red,
          opacity: pulseOpacity * 0.2,
          borderRadius: 4,
          zIndex: -1,
        }}
      />
      {/* Strikethrough line */}
      <span
        style={{
          position: 'absolute',
          left: 0,
          top: '50%',
          width: `${strikeWidth}%`,
          height: 2,
          background: theme.status.red,
          transform: 'translateY(-50%)',
        }}
      />
    </span>
  );
};

export const Scene1_ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const prompt = 'Analyze StreamFlow Media as a potential investment...';

  const responseText = `StreamFlow Media presents a compelling investment opportunity in the digital streaming sector.

The company has achieved a market capitalization of $19.8 billion, reflecting strong investor confidence in its growth trajectory. With a current P/E ratio of 92.4x P/E, the valuation suggests high expectations for future earnings expansion.

Founded in 1999, StreamFlow has established itself as a pioneer in content delivery, building significant competitive moats through proprietary technology and exclusive licensing agreements.

Revenue growth has averaged 34% annually over the past three years, outpacing industry benchmarks. The company's subscription model provides predictable recurring revenue with a 94% retention rate.

Based on comparable company analysis and DCF modeling, the implied upside is approximately 28% over the next 12 months.`;

  // Card entrance animation
  const cardEntrance = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, mass: 0.6 },
  });

  // Content fade in (quick)
  const contentOpacity = interpolate(frame, [20, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Scene fade out
  const sceneFadeOut = fadeOut(frame, durationInFrames, 30);

  // "Scanning complete" indicator
  const scanComplete = frame >= 60;
  const scanOpacity = scanComplete
    ? interpolate(frame - 60, [0, 15], [0, 1], { extrapolateRight: 'clamp' })
    : 0;

  // Warning pulse when errors start
  const warningActive = frame >= 110;
  const warningPulse = warningActive
    ? interpolate(Math.sin((frame - 110) * 0.15), [-1, 1], [0.5, 1])
    : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg.deep,
        padding: '80px 120px',
        opacity: sceneFadeOut,
      }}
    >
      {/* Course identifier - top right */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          right: 50,
          fontFamily: ibmPlex,
          fontSize: 12,
          color: theme.accent.gold,
          letterSpacing: 3,
          opacity: fadeIn(frame, 0) * 0.7,
        }}
      >
        FIN 810
      </div>

      {/* Terminal-style container */}
      <div
        style={{
          background: theme.bg.card,
          border: `1px solid ${theme.border.subtle}`,
          borderRadius: 12,
          padding: '28px 36px',
          maxHeight: '75%',
          overflow: 'hidden',
          opacity: cardEntrance,
          transform: `translateY(${(1 - cardEntrance) * 20}px)`,
        }}
      >
        {/* Header bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24,
            paddingBottom: 16,
            borderBottom: `1px solid ${theme.border.subtle}`,
          }}
        >
          {/* Prompt */}
          <div
            style={{
              fontFamily: ibmPlex,
              fontSize: 18,
              color: theme.accent.gold,
              opacity: contentOpacity,
            }}
          >
            <span style={{ color: theme.text.muted }}>{'> '}</span>
            "{prompt}"
          </div>

          {/* Status indicator */}
          <div
            style={{
              fontFamily: ibmPlex,
              fontSize: 11,
              letterSpacing: 1,
              color: warningActive ? theme.status.red : theme.status.green,
              opacity: scanOpacity * warningPulse || scanOpacity,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: warningActive ? theme.status.red : theme.status.green,
              }}
            />
            {warningActive ? 'ERRORS DETECTED' : 'ANALYSIS COMPLETE'}
          </div>
        </div>

        {/* AI response - displayed instantly */}
        <div
          style={{
            fontFamily: crimson,
            fontSize: 18,
            color: theme.text.secondary,
            lineHeight: 1.7,
            opacity: contentOpacity,
            whiteSpace: 'pre-wrap',
          }}
        >
          {renderResponseWithErrors(responseText, errors, frame)}
        </div>
      </div>

      {/* Final statement */}
      {frame >= 260 && (
        <div
          style={{
            position: 'absolute',
            bottom: 80,
            left: 0,
            right: 0,
            textAlign: 'center',
            ...slideUp(frame, 260),
          }}
        >
          <div
            style={{
              fontFamily: playfair,
              fontSize: 56,
              color: theme.text.primary,
              fontWeight: 700,
            }}
          >
            You didn't catch it.
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Helper function to render response text with error highlighting
function renderResponseWithErrors(
  text: string,
  errors: { text: string; revealAt: number }[],
  frame: number
): React.ReactNode[] {
  const result: React.ReactNode[] = [];
  let remainingText = text;
  let keyIndex = 0;

  while (remainingText.length > 0) {
    let earliestError: { text: string; revealAt: number; index: number } | null = null;

    for (const error of errors) {
      const index = remainingText.indexOf(error.text);
      if (index !== -1 && (earliestError === null || index < earliestError.index)) {
        earliestError = { ...error, index };
      }
    }

    if (earliestError) {
      if (earliestError.index > 0) {
        result.push(
          <span key={keyIndex++}>{remainingText.slice(0, earliestError.index)}</span>
        );
      }

      result.push(
        <ErrorHighlight
          key={keyIndex++}
          text={earliestError.text}
          isError={true}
          errorFrame={earliestError.revealAt}
          frame={frame}
        />
      );

      remainingText = remainingText.slice(earliestError.index + earliestError.text.length);
    } else {
      result.push(<span key={keyIndex++}>{remainingText}</span>);
      break;
    }
  }

  return result;
}
