// src/Video.tsx
// Main video composition orchestrating all 7 scenes

import { Sequence, AbsoluteFill, Audio, useCurrentFrame, useVideoConfig, interpolate, staticFile } from 'remotion';
import { Scene1_ColdOpen } from './scenes/Scene1_ColdOpen';
import { Scene2_CognitiveDebt } from './scenes/Scene2_CognitiveDebt';
import { Scene3_IndustryStats } from './scenes/Scene3_IndustryStats';
import { Scene4_TwoPaths } from './scenes/Scene4_TwoPaths';
import { Scene5_AIChemist } from './scenes/Scene5_AIChemist';
import { Scene6_SAIL } from './scenes/Scene6_SAIL';
import { Scene7_CTA } from './scenes/Scene7_CTA';
import { GrainOverlay } from './components/GrainOverlay';
import { GoldGlow } from './components/GoldGlow';
import { theme } from './styles/theme';
import { audioConfig } from './utils/audio';

// Background music component with volume envelope
const BackgroundMusic: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Calculate volume with fade in/out
  const fadeIn = interpolate(
    frame,
    [0, audioConfig.fadeInFrames],
    [0, 1],
    { extrapolateRight: 'clamp' }
  );

  const fadeOut = interpolate(
    frame,
    [durationInFrames - audioConfig.fadeOutFrames, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp' }
  );

  // Scene-based volume envelope for dynamic feel
  // Builds through scenes 1-5, then resolves
  const sceneVolume = interpolate(
    frame,
    [
      0,      // Scene 1 start
      450,    // Scene 2 start
      900,    // Scene 3 start
      1260,   // Scene 4 start
      1740,   // Scene 5 start (peak)
      2160,   // Scene 6 start
      2460,   // Scene 7 start
      2700,   // End
    ],
    [
      0.7,    // Scene 1: subtle tension
      0.8,    // Scene 2: building
      0.85,   // Scene 3: more energy
      0.9,    // Scene 4: dramatic
      1.0,    // Scene 5: peak energy
      0.9,    // Scene 6: still strong
      0.75,   // Scene 7: resolving
      0.7,    // End: calm
    ],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const finalVolume = audioConfig.volume * fadeIn * fadeOut * sceneVolume;

  return (
    <Audio
      src={staticFile(audioConfig.musicFile)}
      volume={finalVolume}
      startFrom={audioConfig.startFrom * 30} // Convert seconds to frames
    />
  );
};

export const FIN810Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg.deep }}>
      {/* Background music track */}
      <BackgroundMusic />

      {/* Background gold glow effect */}
      <GoldGlow intensity={0.8} />

      {/* Scene 1: Cold Open - The Problem (0:00–0:15) */}
      <Sequence from={0} durationInFrames={450}>
        <Scene1_ColdOpen />
      </Sequence>

      {/* Scene 2: Cognitive Debt (0:15–0:30) */}
      <Sequence from={450} durationInFrames={450}>
        <Scene2_CognitiveDebt />
      </Sequence>

      {/* Scene 3: Industry Stats (0:30–0:42) */}
      <Sequence from={900} durationInFrames={360}>
        <Scene3_IndustryStats />
      </Sequence>

      {/* Scene 4: Two Paths (0:42–0:58) */}
      <Sequence from={1260} durationInFrames={480}>
        <Scene4_TwoPaths />
      </Sequence>

      {/* Scene 5: AIChemist Challenge (0:58–1:12) */}
      <Sequence from={1740} durationInFrames={420}>
        <Scene5_AIChemist />
      </Sequence>

      {/* Scene 6: SAIL Framework (1:12–1:22) */}
      <Sequence from={2160} durationInFrames={300}>
        <Scene6_SAIL />
      </Sequence>

      {/* Scene 7: CTA / Closing (1:22–1:30) */}
      <Sequence from={2460} durationInFrames={240}>
        <Scene7_CTA />
      </Sequence>

      {/* Film grain overlay - always on top */}
      <GrainOverlay />
    </AbsoluteFill>
  );
};
