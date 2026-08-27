import React from 'react';
import {Composition} from 'remotion';
import {PromoBanner} from './PromoBanner';
import {DURATION, FPS, HEIGHT, WIDTH} from './theme';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="PromoBanner"
      component={PromoBanner}
      durationInFrames={DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  </>
);
