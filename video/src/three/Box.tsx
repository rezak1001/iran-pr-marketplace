import React from 'react';
import type {CSSProperties, ReactNode} from 'react';
import {faceShade, shade} from '../lib/color';
import {useFade} from './Fade';
import {brickPattern, layers, studPattern} from '../lib/textures';

export type FaceName = 'front' | 'top' | 'left' | 'right' | 'back' | 'bottom';

const DEFAULT_FACES: FaceName[] = ['front', 'top', 'left', 'right'];

export type BoxProps = {
  /** Minimum corner of the box: left edge, ground-side edge, back edge. */
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  color: string;
  faces?: FaceName[];
  /** Stud pitch for the top face; omit for a smooth top. */
  studs?: number;
  /** [courseHeight, brickWidth] to texture the vertical faces as masonry. */
  brick?: [number, number];
  radius?: number | string;
  /** Rounds the top face into an ellipse, for capsule-ish shapes. */
  roundTop?: boolean;
  opacity?: number;
  /** 2D content laid onto the front face, in front-face pixel coordinates. */
  frontContent?: ReactNode;
  /** 2D content laid onto the top face. */
  topContent?: ReactNode;
  faceStyle?: Partial<Record<FaceName, CSSProperties>>;
  glow?: boolean;
};

/**
 * An axis-aligned box drawn with real CSS 3D faces.
 *
 * Every face is an absolutely positioned quad whose top-left corner is moved to
 * the right world corner and then rotated into place. Only the four faces the
 * camera can ever see are drawn by default; `backface-visibility: hidden` culls
 * whichever side face has turned away.
 */
export const Box: React.FC<BoxProps> = ({
  x,
  y,
  z,
  w,
  h,
  d,
  color,
  faces = DEFAULT_FACES,
  studs,
  brick,
  radius,
  roundTop,
  opacity = 1,
  frontContent,
  topContent,
  faceStyle,
  glow,
}) => {
  // CSS y grows downwards, world y grows upwards.
  const top = -(y + h);
  const alpha = opacity * useFade();
  const br = typeof radius === 'number' ? `${radius}px` : radius;

  const base: CSSProperties = {
    position: 'absolute',
    left: 0,
    top: 0,
    transformOrigin: '0 0',
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
    opacity: alpha,
  };

  // Vertical faces get a soft top-down falloff so flat quads read as volume.
  const formShading = {
    backgroundImage:
      'linear-gradient(to bottom, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 38%, rgba(0,0,0,0.16) 100%)',
    backgroundSize: '100% 100%',
  } as CSSProperties;

  const vertical = (tone: number): CSSProperties => ({
    backgroundColor: shade(color, tone),
    borderRadius: br,
    ...(brick ? layers(brickPattern(brick[0], brick[1]), formShading) : formShading),
  });

  const out: ReactNode[] = [];

  if (faces.includes('back')) {
    out.push(
      <div
        key="back"
        style={{
          ...base,
          width: w,
          height: h,
          transform: `translate3d(${x + w}px, ${top}px, ${z}px) rotateY(180deg)`,
          ...vertical(faceShade.back),
          ...faceStyle?.back,
        }}
      />
    );
  }

  if (faces.includes('left')) {
    out.push(
      <div
        key="left"
        style={{
          ...base,
          width: d,
          height: h,
          transform: `translate3d(${x}px, ${top}px, ${z}px) rotateY(-90deg)`,
          ...vertical(faceShade.left),
          ...faceStyle?.left,
        }}
      />
    );
  }

  if (faces.includes('right')) {
    out.push(
      <div
        key="right"
        style={{
          ...base,
          width: d,
          height: h,
          transform: `translate3d(${x + w}px, ${top}px, ${z + d}px) rotateY(90deg)`,
          ...vertical(faceShade.right),
          ...faceStyle?.right,
        }}
      />
    );
  }

  if (faces.includes('bottom')) {
    out.push(
      <div
        key="bottom"
        style={{
          ...base,
          width: w,
          height: d,
          transform: `translate3d(${x}px, ${-y}px, ${z + d}px) rotateX(-90deg)`,
          backgroundColor: shade(color, faceShade.bottom),
          borderRadius: br,
          ...faceStyle?.bottom,
        }}
      />
    );
  }

  if (faces.includes('top')) {
    const topTone = shade(color, faceShade.top);
    out.push(
      <div
        key="top"
        style={{
          ...base,
          width: w,
          height: d,
          transform: `translate3d(${x}px, ${top}px, ${z}px) rotateX(90deg)`,
          backgroundColor: topTone,
          borderRadius: roundTop ? '50%' : br,
          ...(studs
            ? layers(studPattern(color, studs), {
                backgroundImage: `linear-gradient(to bottom, rgba(255,255,255,0.07), rgba(0,0,0,0.14))`,
                backgroundSize: '100% 100%',
              })
            : {
                backgroundImage: `linear-gradient(to bottom, rgba(255,255,255,0.08), rgba(0,0,0,0.12))`,
              }),
          ...faceStyle?.top,
        }}
      >
        {topContent}
      </div>
    );
  }

  if (faces.includes('front')) {
    out.push(
      <div
        key="front"
        style={{
          ...base,
          width: w,
          height: h,
          transform: `translate3d(${x}px, ${top}px, ${z + d}px)`,
          ...vertical(faceShade.front),
          boxShadow: glow ? `0 0 40px ${shade(color, 0.3)}` : undefined,
          ...faceStyle?.front,
        }}
      >
        {frontContent}
      </div>
    );
  }

  return <>{out}</>;
};
