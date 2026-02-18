// src/Root.tsx
// Remotion composition registration for FIN 810 promo video

import './index.css';
import { Composition } from 'remotion';
import { FIN810Video } from './Video';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FIN810-Promo"
        component={FIN810Video}
        durationInFrames={2700}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
