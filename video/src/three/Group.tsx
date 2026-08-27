import React from 'react';
import type {CSSProperties, ReactNode} from 'react';
import {Fade} from './Fade';

export type GroupProps = {
  x?: number;
  y?: number;
  z?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  scale?: number;
  scaleY?: number;
  /** Applied per face via `Fade`, never as CSS opacity on this node. */
  opacity?: number;
  style?: CSSProperties;
  children?: ReactNode;
};

/**
 * A local coordinate frame. Children keep using world-style coordinates
 * (y up) but relative to this group's origin, so a whole model can be
 * dropped, squashed or spun as one unit.
 */
export const Group: React.FC<GroupProps> = ({
  x = 0,
  y = 0,
  z = 0,
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  scale = 1,
  scaleY = 1,
  opacity = 1,
  style,
  children,
}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      width: 0,
      height: 0,
      transformStyle: 'preserve-3d',
      transformOrigin: '0 0',
      transform: [
        `translate3d(${x}px, ${-y}px, ${z}px)`,
        rotateX ? `rotateX(${rotateX}deg)` : '',
        rotateY ? `rotateY(${rotateY}deg)` : '',
        rotateZ ? `rotateZ(${rotateZ}deg)` : '',
        scale !== 1 || scaleY !== 1 ? `scale3d(${scale}, ${scale * scaleY}, ${scale})` : '',
      ]
        .filter(Boolean)
        .join(' '),
      ...style,
    }}
  >
    <Fade value={opacity}>{children}</Fade>
  </div>
);
