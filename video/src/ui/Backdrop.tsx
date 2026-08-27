import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {rgba} from '../lib/color';
import {palette} from '../theme';

/** Warm studio wall: a soft key-light pool, a deep vignette and fine grain. */
export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const lightUp = interpolate(frame, [0, 46], [0.45, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(168deg, ${palette.bgTop} 0%, #332b25 46%, ${palette.bgBottom} 100%)`,
      }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(120% 88% at 34% 24%, ${rgba(palette.bgGlow, 0.55)} 0%, ${rgba(
            palette.bgGlow,
            0.16
          )} 42%, rgba(0,0,0,0) 72%)`,
          opacity: lightUp,
        }}
      />
    </AbsoluteFill>
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        'radial-gradient(112% 96% at 50% 44%, rgba(0,0,0,0) 42%, rgba(0,0,0,0.30) 78%, rgba(0,0,0,0.62) 100%)',
      pointerEvents: 'none',
    }}
  />
);

const GRAIN = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/></filter><rect width='180' height='180' filter='url(%23n)' opacity='0.5'/></svg>`
)}")`;

export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  // Nudging the tile every frame keeps the grain alive instead of frozen.
  const shift = (frame * 37) % 180;
  return (
    <AbsoluteFill
      style={{
        backgroundImage: GRAIN,
        backgroundPosition: `${shift}px ${(frame * 23) % 180}px`,
        opacity: 0.055,
        mixBlendMode: 'overlay',
        pointerEvents: 'none',
      }}
    />
  );
};
