// src/utils/animations.ts
// Shared animation utilities for FIN 810 video

import { spring, interpolate, Easing } from 'remotion';

/**
 * Fade in opacity animation
 */
export const fadeIn = (frame: number, delay = 0, duration = 20) =>
  interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/**
 * Fade out opacity animation
 */
export const fadeOut = (frame: number, totalFrames: number, duration = 15) =>
  interpolate(frame, [totalFrames - duration, totalFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/**
 * Slide up animation with opacity
 */
export const slideUp = (frame: number, delay = 0, distance = 40) => ({
  opacity: fadeIn(frame, delay),
  transform: `translateY(${interpolate(
    frame - delay,
    [0, 25],
    [distance, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic)
    }
  )}px)`,
});

/**
 * Slide down animation with opacity
 */
export const slideDown = (frame: number, delay = 0, distance = 40) => ({
  opacity: fadeIn(frame, delay),
  transform: `translateY(${interpolate(
    frame - delay,
    [0, 25],
    [-distance, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic)
    }
  )}px)`,
});

/**
 * Slide from left animation with opacity
 */
export const slideFromLeft = (frame: number, delay = 0, distance = 60) => ({
  opacity: fadeIn(frame, delay),
  transform: `translateX(${interpolate(
    frame - delay,
    [0, 25],
    [-distance, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic)
    }
  )}px)`,
});

/**
 * Slide from right animation with opacity
 */
export const slideFromRight = (frame: number, delay = 0, distance = 60) => ({
  opacity: fadeIn(frame, delay),
  transform: `translateX(${interpolate(
    frame - delay,
    [0, 25],
    [distance, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic)
    }
  )}px)`,
});

/**
 * Typewriter effect - reveals text character by character
 */
export const typewriter = (text: string, frame: number, charsPerFrame = 0.8, delay = 0) => {
  const adjustedFrame = Math.max(0, frame - delay);
  const chars = Math.min(Math.floor(adjustedFrame * charsPerFrame), text.length);
  return text.slice(0, chars);
};

/**
 * Spring-animated count up effect
 */
export const countUp = (
  target: number,
  frame: number,
  fps: number,
  delay = 0,
  config = { damping: 12, mass: 0.5 }
) => {
  const spr = spring({ frame: frame - delay, fps, config });
  return Math.round(spr * target);
};

/**
 * Scale entrance with spring
 */
export const scaleSpring = (
  frame: number,
  fps: number,
  delay = 0,
  config = { damping: 12, mass: 0.5 }
) => {
  return spring({ frame: frame - delay, fps, config });
};

/**
 * Combined scale and opacity spring entrance
 */
export const springEntrance = (
  frame: number,
  fps: number,
  delay = 0,
  config = { damping: 12, mass: 0.5 }
) => {
  const spr = spring({ frame: frame - delay, fps, config });
  return {
    opacity: spr,
    transform: `scale(${0.9 + spr * 0.1})`,
  };
};

/**
 * Shake animation for error effects
 */
export const shake = (frame: number, intensity = 3) => {
  const x = Math.sin(frame * 1.5) * intensity;
  const y = Math.cos(frame * 2) * intensity * 0.5;
  return `translate(${x}px, ${y}px)`;
};

/**
 * Default spring configs
 */
export const springConfigs = {
  default: { damping: 12, mass: 0.5 },
  gentle: { damping: 15, mass: 0.8 },
  snappy: { damping: 10, mass: 0.3 },
  bouncy: { damping: 8, mass: 0.4 },
} as const;
