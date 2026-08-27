/**
 * Palette, scene geometry and timing for the Iran Public Relations promo banner.
 *
 * World space (used by every 3D component):
 *   x -> right, y -> up, z -> towards the camera. Ground plane is y = 0.
 *   One world unit is roughly one pixel of the un-scaled baseplate.
 */

export const FPS = 30;
export const DURATION = 450;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const palette = {
  bgTop: '#4a3f36',
  bgBottom: '#1d1815',
  bgGlow: '#6b5a4a',

  plate: '#c96f4d',
  plateDeep: '#a4543a',

  cream: '#e6ddc9',
  khaki: '#b9a97c',
  sage: '#9a9670',
  stone: '#d3ccc0',
  rust: '#8d4a33',
  rustTop: '#c2694a',

  calendarBody: '#ab5238',
  calendarPage: '#efe7d5',

  ink: '#2a221d',
  textPrimary: '#f4ecdd',
  textAccent: '#e6c295',
  barSkills: '#d6d0a4',
  barCalendar: '#d4744e',
} as const;

/** Beige tone used for every sculpted model on top of a pedestal. */
export const modelTone = {
  mic: '#d2c6a9',
  frame: '#c9b98d',
  kiosk: '#b6b085',
  camera: '#c6bda8',
  medal: '#cba97a',
} as const;

export const plate = {
  x: 0,
  z: 0,
  w: 1560,
  d: 470,
  h: 46,
  studPitch: 39,
};

export type PedestalSpec = {
  key: string;
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  color: string;
  tone: string;
};

/**
 * Five pedestals, left to right, exactly as they sit on the source banner.
 * Their order is purely visual; the caption bar below is independent RTL text.
 */
export const pedestals: PedestalSpec[] = [
  {key: 'mic', x: 90, z: 168, w: 202, d: 196, h: 150, color: palette.cream, tone: modelTone.mic},
  {key: 'frame', x: 387, z: 168, w: 202, d: 196, h: 142, color: palette.khaki, tone: modelTone.frame},
  {key: 'kiosk', x: 684, z: 132, w: 202, d: 196, h: 128, color: palette.sage, tone: modelTone.kiosk},
  {key: 'camera', x: 981, z: 168, w: 202, d: 196, h: 140, color: palette.stone, tone: modelTone.camera},
  {key: 'medal', x: 1278, z: 168, w: 202, d: 196, h: 152, color: palette.rust, tone: modelTone.medal},
];

export const calendar = {x: 772, y: plate.h, z: 430, w: 140, d: 40, h: 92};

/** Frame numbers driving the storyboard. */
export const beat = {
  bgIn: 0,
  plateDrop: 10,
  plateStuds: 40,
  pedestalFirst: 54,
  pedestalGap: 15,
  modelDelay: 12,
  calendar: 150,
  headline: [24, 40, 56],
  bar1: 176,
  bar1Text: 194,
  bar2: 214,
  bar2Text: 231,
  footer: 252,
  shine: 372,
} as const;

export const pedestalDrop = (i: number) => beat.pedestalFirst + i * beat.pedestalGap;
export const modelDrop = (i: number) => pedestalDrop(i) + beat.modelDelay;
