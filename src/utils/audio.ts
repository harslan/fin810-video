// src/utils/audio.ts
// Audio configuration for FIN 810 video

export const audioConfig = {
  // Path to the music file (place in /public folder)
  musicFile: 'music.mp3',

  // Overall volume (0 to 1)
  volume: 0.35,

  // Fade in duration in frames (at start of video)
  fadeInFrames: 60,

  // Fade out duration in frames (at end of video)
  fadeOutFrames: 90,

  // Start offset in seconds (if you want to skip intro of the track)
  startFrom: 0,
};

// Volume envelope for different sections
// Adjust these to match the energy of each scene
export const sceneVolumes = {
  scene1_coldOpen: 0.3,      // Subtle, tension building
  scene2_cognitiveDebt: 0.35, // Slightly more present
  scene3_industryStats: 0.4,  // Building energy
  scene4_twoPaths: 0.45,      // Dramatic
  scene5_aiChemist: 0.5,      // Peak energy
  scene6_sail: 0.45,          // Still strong
  scene7_cta: 0.35,           // Resolving, confident
};
