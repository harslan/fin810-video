// src/scenes/Scene1_ColdOpen.tsx
// Cold Open: The Problem (frames 0–450, 15 seconds)
// Typewriter effect + AI response with error reveals

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';
import { theme } from '../styles/theme';
import { ibmPlex, playfair, crimson } from '../utils/fonts';
import { typewriter, fadeIn, slideUp, fadeOut } from '../utils/animations';

// Error data with reveal timing
const errors = [
  { text: '$19.8 billion', revealAt: 180 },
  { text: '92.4x P/E', revealAt: 210 },
  { text: 'Founded in 1999', revealAt: 240 },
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

  // Shake animation with exponential decay for smooth ending
  const shakeX = isRevealed && timeSinceReveal < 25
    ? Math.sin(timeSinceReveal * 1.8) * 5 * Math.pow(1 - timeSinceReveal / 25, 2)
    : 0;

  // Red pulse animation
  const pulseOpacity = isRevealed
    ? interpolate(timeSinceReveal, [0, 10, 20], [0, 1, 0.8], {
        extrapolateRight: 'clamp',
      })
    : 0;

  // Strikethrough animation with easing for smooth draw
  const strikeWidth = isRevealed
    ? interpolate(timeSinceReveal, [5, 25], [0, 100], {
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
          opacity: pulseOpacity * 0.15,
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
  const { durationInFrames } = useVideoConfig();

  const prompt = 'Analyze StreamFlow Media as a potential investment...';
  const promptText = typewriter(prompt, frame, 1.2, 15);
  const promptComplete = promptText.length >= prompt.length;

  // AI response appears after prompt completes (around frame 60)
  const responseStartFrame = 70;
  const responseText = `StreamFlow Media presents a compelling investment opportunity in the digital streaming sector.

The company has achieved a market capitalization of $19.8 billion, reflecting strong investor confidence in its growth trajectory. With a current P/E ratio of 92.4x P/E, the valuation suggests high expectations for future earnings expansion.

Founded in 1999, StreamFlow has established itself as a pioneer in content delivery, building significant competitive moats through proprietary technology and exclusive licensing agreements.

Revenue growth has averaged 34% annually over the past three years, outpacing industry benchmarks. The company's subscription model provides predictable recurring revenue with a 94% retention rate.

Based on comparable company analysis and DCF modeling, the implied upside is approximately 28% over the next 12 months.`;

  // Typewriter effect for AI response
  const responseVisible = frame >= responseStartFrame;
  const responseChars = responseVisible
    ? typewriter(responseText, frame, 2.5, responseStartFrame)
    : '';

  // Scene fade out - extended for smoother transition
  const sceneFadeOut = fadeOut(frame, durationInFrames, 30);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg.deep,
        padding: '100px 140px',
        opacity: sceneFadeOut,
      }}
    >
      {/* Terminal-style container */}
      <div
        style={{
          background: theme.bg.card,
          border: `1px solid ${theme.border.subtle}`,
          borderRadius: 12,
          padding: '32px 40px',
          maxHeight: '80%',
          overflow: 'hidden',
        }}
      >
        {/* Prompt line */}
        <div
          style={{
            fontFamily: ibmPlex,
            fontSize: 24,
            color: theme.accent.gold,
            marginBottom: 32,
            opacity: fadeIn(frame, 0),
          }}
        >
          <span style={{ color: theme.text.muted }}>{'> '}</span>
          <span style={{ color: theme.accent.gold }}>"{promptText}"</span>
          {frame % 30 < 15 && !promptComplete && (
            <span style={{ color: theme.accent.gold, marginLeft: 2 }}>▊</span>
          )}
        </div>

        {/* AI response */}
        {responseVisible && (
          <div
            style={{
              fontFamily: crimson,
              fontSize: 20,
              color: theme.text.secondary,
              lineHeight: 1.8,
              opacity: fadeIn(frame, responseStartFrame),
              whiteSpace: 'pre-wrap',
            }}
          >
            {/* Render response with error highlighting */}
            {renderResponseWithErrors(responseChars, errors, frame)}
            {/* Blinking cursor while typing */}
            {responseChars.length < responseText.length && frame % 30 < 15 && (
              <span style={{ color: theme.text.muted }}>▊</span>
            )}
          </div>
        )}
      </div>

      {/* Error counter indicator */}
      {frame >= 270 && (
        <div
          style={{
            position: 'absolute',
            top: 40,
            right: 60,
            ...slideUp(frame, 270),
          }}
        >
          <div
            style={{
              fontFamily: ibmPlex,
              fontSize: 14,
              color: theme.status.red,
              background: theme.status.redDim,
              padding: '8px 16px',
              borderRadius: 6,
              border: `1px solid ${theme.status.red}`,
            }}
          >
            ⚠ {errors.filter(e => frame >= e.revealAt).length} errors detected
          </div>
        </div>
      )}

      {/* Final statement */}
      {frame >= 340 && (
        <div
          style={{
            position: 'absolute',
            bottom: 100,
            left: 0,
            right: 0,
            textAlign: 'center',
            ...slideUp(frame, 340),
          }}
        >
          <span
            style={{
              fontFamily: playfair,
              fontSize: 40,
              color: theme.text.primary,
              fontWeight: 700,
            }}
          >
            10 errors. All plausible. None announced themselves.
          </span>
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
    // Find the earliest error in the remaining text
    let earliestError: { text: string; revealAt: number; index: number } | null = null;

    for (const error of errors) {
      const index = remainingText.indexOf(error.text);
      if (index !== -1 && (earliestError === null || index < earliestError.index)) {
        earliestError = { ...error, index };
      }
    }

    if (earliestError) {
      // Add text before the error
      if (earliestError.index > 0) {
        result.push(
          <span key={keyIndex++}>{remainingText.slice(0, earliestError.index)}</span>
        );
      }

      // Add the error highlight
      result.push(
        <ErrorHighlight
          key={keyIndex++}
          text={earliestError.text}
          isError={true}
          errorFrame={earliestError.revealAt}
          frame={frame}
        />
      );

      // Continue with remaining text
      remainingText = remainingText.slice(earliestError.index + earliestError.text.length);
    } else {
      // No more errors, add remaining text
      result.push(<span key={keyIndex++}>{remainingText}</span>);
      break;
    }
  }

  return result;
}
