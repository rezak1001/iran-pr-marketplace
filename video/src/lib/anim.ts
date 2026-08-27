import {Easing, interpolate, spring} from 'remotion';

export type DropState = {
  /** Extra world height above the resting position. */
  lift: number;
  /** Vertical squash applied on impact. */
  squash: number;
  opacity: number;
  /** 0 before the piece is released, 1 once it has fully settled. */
  progress: number;
  landed: boolean;
};

/**
 * A brick falling into place: it drops from `height`, overshoots slightly and
 * squashes on impact before settling.
 */
export const computeDrop = (
  frame: number,
  fps: number,
  start: number,
  {height = 320, damping = 18, mass = 2.2, stiffness = 75, fallFrames = 14} = {}
): DropState => {
  const local = frame - start;
  const progress = spring({
    frame: local,
    fps,
    config: {damping, mass, stiffness},
  });

  const lift = interpolate(progress, [0, 1], [height, 0]);
  const impact = interpolate(local, [fallFrames, fallFrames + 4, fallFrames + 12], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return {
    lift,
    squash: 1 - impact * 0.14,
    opacity: interpolate(local, [0, 3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
    progress,
    landed: local >= fallFrames,
  };
};

/** Scale-and-settle pop used for the sculpted models and the calendar. */
export const computePop = (frame: number, fps: number, start: number, damping = 11) => {
  const progress = spring({
    frame: frame - start,
    fps,
    config: {damping, mass: 0.7, stiffness: 140},
  });
  return {
    scale: interpolate(progress, [0, 1], [0.2, 1]),
    opacity: interpolate(frame - start, [0, 6], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
    progress,
  };
};

/** Eased 0..1 ramp over `length` frames starting at `start`. */
export const ramp = (
  frame: number,
  start: number,
  length: number,
  easing = Easing.out(Easing.cubic)
) =>
  interpolate(frame, [start, start + length], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

/** Slow sine drift, for idle camera and model breathing. */
export const drift = (frame: number, fps: number, periodSeconds: number, phase = 0) =>
  Math.sin(((frame / fps) * Math.PI * 2) / periodSeconds + phase);
