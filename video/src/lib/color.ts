const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));

const parse = (hex: string): [number, number, number] => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
};

const toHex = (rgb: [number, number, number]) =>
  '#' + rgb.map((c) => clamp(c).toString(16).padStart(2, '0')).join('');

/** Mix `hex` towards white (amount > 0) or towards a warm shadow (amount < 0). */
export const shade = (hex: string, amount: number): string => {
  const [r, g, b] = parse(hex);
  if (amount >= 0) {
    const t = amount;
    return toHex([r + (255 - r) * t, g + (255 - g) * t, b + (255 - b) * t]);
  }
  // Shadows keep a little warmth instead of collapsing to neutral black.
  const t = -amount;
  const [sr, sg, sb] = [26, 18, 14];
  return toHex([r + (sr - r) * t, g + (sg - g) * t, b + (sb - b) * t]);
};

export const rgba = (hex: string, alpha: number) => {
  const [r, g, b] = parse(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

/** Per-face lighting for a key light sitting high, in front and to the left. */
export const faceShade = {
  top: 0.2,
  front: 0.0,
  left: -0.12,
  right: -0.3,
  back: -0.36,
  bottom: -0.45,
} as const;
