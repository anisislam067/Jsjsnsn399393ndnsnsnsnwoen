import React from 'react';
import { Composition } from 'remotion';
import { FullVideo } from './FullVideo';
import { TOTAL_FRAMES, FPS } from './fullData';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={FullVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1350}
      />
    </>
  );
};
