import React from 'react';

export type GroundShadowProps = {
  cx: number;
  cz: number;
  y: number;
  rx: number;
  rz: number;
  opacity?: number;
  blur?: number;
};

/** A soft contact shadow painted flat onto a horizontal surface. */
export const GroundShadow: React.FC<GroundShadowProps> = ({
  cx,
  cz,
  y,
  rx,
  rz,
  opacity = 0.45,
  blur = 10,
}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      width: rx * 2,
      height: rz * 2,
      transformOrigin: '0 0',
      transform: `translate3d(${cx - rx}px, ${-y}px, ${cz - rz}px) rotateX(90deg)`,
      borderRadius: '50%',
      background: `radial-gradient(closest-side, rgba(0,0,0,${opacity}) 0%, rgba(0,0,0,${
        opacity * 0.55
      }) 55%, rgba(0,0,0,0) 100%)`,
      filter: `blur(${blur}px)`,
      pointerEvents: 'none',
    }}
  />
);
