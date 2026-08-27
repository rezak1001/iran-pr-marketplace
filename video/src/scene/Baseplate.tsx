import React from 'react';
import {Box} from '../three/Box';
import {palette, plate} from '../theme';
import {shade} from '../lib/color';

/**
 * The terracotta baseplate everything else stands on: a studded slab sitting
 * on a slightly inset darker skirt, the way a real plate reads from the side.
 */
export const Baseplate: React.FC<{studOpacity: number}> = ({studOpacity}) => (
  <>
    <Box
      x={plate.x + 10}
      y={0}
      z={plate.z + 8}
      w={plate.w - 20}
      h={12}
      d={plate.d - 16}
      color={shade(palette.plateDeep, -0.18)}
      faces={['front', 'left', 'right']}
    />
    <Box
      x={plate.x}
      y={12}
      z={plate.z}
      w={plate.w}
      h={plate.h - 12}
      d={plate.d}
      color={palette.plate}
      studs={plate.studPitch}
      radius={3}
      faceStyle={{
        top: {opacity: 1},
        front: {
          backgroundImage:
            'linear-gradient(to bottom, rgba(255,255,255,0.10), rgba(0,0,0,0.16))',
        },
      }}
    />
    {/* Studs fade in on their own so the plate can land bare and then "print". */}
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: plate.w,
        height: plate.d,
        transformOrigin: '0 0',
        transform: `translate3d(${plate.x}px, ${-plate.h - 0.4}px, ${plate.z}px) rotateX(90deg)`,
        opacity: 1 - studOpacity,
        background: shade(palette.plate, 0.2),
        borderRadius: 3,
      }}
    />
  </>
);
