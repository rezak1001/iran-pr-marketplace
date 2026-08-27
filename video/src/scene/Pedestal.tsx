import React from 'react';
import {Box} from '../three/Box';
import {shade} from '../lib/color';

export type PedestalProps = {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  color: string;
};

const CAP = 30;

/**
 * A masonry block with a studded cap. The cap is a separate, lighter course so
 * the silhouette reads as stacked bricks rather than one painted cube.
 */
export const Pedestal: React.FC<PedestalProps> = ({x, y, z, w, d, h, color}) => (
  <>
    <Box
      x={x}
      y={y}
      z={z}
      w={w}
      h={h - CAP}
      d={d}
      color={color}
      brick={[22, 54]}
      faces={['front', 'left', 'right']}
      radius={2}
    />
    <Box
      x={x - 3}
      y={y + h - CAP}
      z={z - 3}
      w={w + 6}
      h={CAP}
      d={d + 6}
      color={shade(color, 0.07)}
      studs={Math.round(w / 6.4)}
      radius={2}
      faceStyle={{
        front: {
          backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.12), rgba(0,0,0,0.10))',
        },
      }}
    />
  </>
);
