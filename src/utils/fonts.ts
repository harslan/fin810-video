// src/utils/fonts.ts
// Google Fonts loading for FIN 810 video
// These are the EXACT fonts from the landing page

import { loadFont as loadPlayfair } from '@remotion/google-fonts/PlayfairDisplay';
import { loadFont as loadCrimson } from '@remotion/google-fonts/CrimsonPro';
import { loadFont as loadIBMPlex } from '@remotion/google-fonts/IBMPlexMono';

// Load fonts and export font families
export const { fontFamily: playfair } = loadPlayfair();
export const { fontFamily: crimson } = loadCrimson();
export const { fontFamily: ibmPlex } = loadIBMPlex();

// Font style presets for consistent usage
export const fontStyles = {
  display: {
    fontFamily: playfair,
    fontWeight: 700 as const,
  },
  displayBold: {
    fontFamily: playfair,
    fontWeight: 800 as const,
  },
  body: {
    fontFamily: crimson,
    fontWeight: 400 as const,
  },
  bodyLight: {
    fontFamily: crimson,
    fontWeight: 300 as const,
  },
  mono: {
    fontFamily: ibmPlex,
    fontWeight: 400 as const,
  },
  monoLight: {
    fontFamily: ibmPlex,
    fontWeight: 300 as const,
  },
} as const;
