import React from 'react';
import type {ReactNode} from 'react';

export type StageProps = {
  /** Camera pitch in degrees: 0 looks along the ground, 90 looks straight down. */
  pitch: number;
  /** Camera yaw in degrees, positive swings the camera to the right. */
  yaw?: number;
  zoom?: number;
  /** Screen-space origin of the world origin (x=0, y=0, z=0). */
  originX: number;
  originY: number;
  perspective?: number;
  children?: ReactNode;
};

/**
 * The camera. A perspective viewport plus a world node that is pitched back so
 * the ground plane (the XZ plane) is seen from above at `pitch` degrees.
 */
export const Stage: React.FC<StageProps> = ({
  pitch,
  yaw = 0,
  zoom = 1,
  originX,
  originY,
  perspective = 2600,
  children,
}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      perspective: `${perspective}px`,
      perspectiveOrigin: '50% 42%',
    }}
  >
    <div
      style={{
        position: 'absolute',
        left: originX,
        top: originY,
        width: 0,
        height: 0,
        transformStyle: 'preserve-3d',
        transformOrigin: '0 0',
        transform: `scale(${zoom}) rotateX(${-pitch}deg) rotateY(${yaw}deg)`,
      }}
    >
      {children}
    </div>
  </div>
);
