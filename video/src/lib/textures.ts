import type {CSSProperties} from 'react';
import {shade} from './color';

/**
 * Top-of-brick studs, faked with stacked radial gradients instead of real
 * geometry. A 32x12 baseplate would otherwise cost ~1150 extra 3D layers.
 *
 * On a top face the local +Y axis points away from the camera, so the stud
 * highlight sits low (towards the viewer) and its occlusion sits high.
 */
export const studPattern = (color: string, pitch: number): CSSProperties => ({
  backgroundImage: [
    `radial-gradient(circle at 46% 58%, rgba(255,255,255,0.34) 0 9%, rgba(255,255,255,0) 10%)`,
    `radial-gradient(circle at 50% 52%, ${shade(color, 0.16)} 0 25%, rgba(0,0,0,0) 26%)`,
    `radial-gradient(circle at 50% 45%, rgba(0,0,0,0.34) 0 26%, rgba(0,0,0,0) 27%)`,
  ].join(', '),
  backgroundSize: `${pitch}px ${pitch}px`,
  backgroundPosition: `${pitch / 2}px ${pitch / 2}px`,
});

/**
 * Running-bond brick courses for the vertical faces of a pedestal, as an
 * inline SVG tile so the joints stagger properly row to row.
 */
export const brickPattern = (
  courseHeight: number,
  brickWidth: number,
  strength = 0.17
): CSSProperties => {
  const w = brickWidth;
  const h = courseHeight;
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h * 2}' viewBox='0 0 ${w} ${h * 2}'>` +
    `<g stroke='rgba(0,0,0,${strength})' stroke-width='1.6' fill='none'>` +
    `<path d='M0 0.8 H${w} M0 ${h} H${w}'/>` +
    `<path d='M0.8 0 V${h} M${w / 2} ${h} V${h * 2}'/>` +
    `</g>` +
    `<g stroke='rgba(255,255,255,${strength * 0.55})' stroke-width='1' fill='none'>` +
    `<path d='M0 2.4 H${w} M0 ${h + 1.6} H${w}'/>` +
    `</g>` +
    `</svg>`;
  return {
    backgroundImage: `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`,
    backgroundSize: `${w}px ${h * 2}px`,
  };
};

/** Merges several background layer declarations into one CSSProperties block. */
export const layers = (...parts: CSSProperties[]): CSSProperties => {
  const images: string[] = [];
  const sizes: string[] = [];
  const positions: string[] = [];
  const repeats: string[] = [];
  for (const p of parts) {
    if (!p.backgroundImage) continue;
    const count = String(p.backgroundImage).split(/,(?![^(]*\))/).length;
    images.push(String(p.backgroundImage));
    for (let i = 0; i < count; i++) {
      sizes.push(String(p.backgroundSize ?? 'auto'));
      positions.push(String(p.backgroundPosition ?? '0 0'));
      repeats.push(String(p.backgroundRepeat ?? 'repeat'));
    }
  }
  return {
    backgroundImage: images.join(', '),
    backgroundSize: sizes.join(', '),
    backgroundPosition: positions.join(', '),
    backgroundRepeat: repeats.join(', '),
  };
};
