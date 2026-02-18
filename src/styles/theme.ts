// src/styles/theme.ts
// Design tokens matching the FIN 810 landing page exactly

export const theme = {
  bg: {
    deep: '#080c14',        // Primary background
    surface: '#0d1220',     // Section backgrounds
    card: '#111827',        // Card/terminal backgrounds
    elevated: '#1a2332',    // Elevated surfaces
  },
  text: {
    primary: '#f0ece4',     // Main text — warm off-white
    secondary: '#9ca3af',   // Supporting text
    muted: '#6b7280',       // Labels, captions
  },
  accent: {
    gold: '#d4a853',        // Primary accent — gold
    goldDim: '#a07d3a',
    goldGlow: 'rgba(212, 168, 83, 0.15)',
  },
  status: {
    red: '#ef4444',         // Danger/wrong path
    redDim: 'rgba(239, 68, 68, 0.12)',
    green: '#34d399',       // Success/right path
    greenDim: 'rgba(52, 211, 153, 0.12)',
  },
  border: {
    subtle: 'rgba(255, 255, 255, 0.06)',  // Barely there
    medium: 'rgba(255, 255, 255, 0.1)',
  },
} as const;

export type Theme = typeof theme;
