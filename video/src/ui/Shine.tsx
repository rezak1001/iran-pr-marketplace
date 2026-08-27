import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {beat} from '../theme';

/** A single specular sweep once the banner is fully assembled. */
export const Shine: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [beat.shine, beat.shine + 46], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });
  if (p <= 0 || p >= 1) return null;

  return (
    <AbsoluteFill style={{overflow: 'hidden', pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          top: -400,
          bottom: -400,
          left: `${interpolate(p, [0, 1], [-30, 118])}%`,
          width: '26%',
          background:
            'linear-gradient(90deg, rgba(255,244,224,0) 0%, rgba(255,244,224,0.13) 50%, rgba(255,244,224,0) 100%)',
          transform: 'rotate(14deg)',
          filter: 'blur(14px)',
          opacity: Math.sin(p * Math.PI),
        }}
      />
    </AbsoluteFill>
  );
};
