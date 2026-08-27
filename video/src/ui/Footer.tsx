import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {FONT_FAMILY} from '../lib/font';
import {rgba} from '../lib/color';
import {beat, palette} from '../theme';

const LinkedInMark: React.FC<{size: number; color: string}> = ({size, color}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

export const Footer: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [beat.footer, beat.footer + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const rise = interpolate(p, [0, 1], [14, 0]);

  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 118,
          bottom: 34,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          fontFamily: FONT_FAMILY,
          fontSize: 30,
          fontWeight: 500,
          color: rgba(palette.textPrimary, 0.82),
          opacity: p,
          transform: `translateY(${rise}px)`,
        }}
      >
        <LinkedInMark size={27} color={rgba(palette.textPrimary, 0.75)} />
        <span>Reza Karimi</span>
      </div>

      <div
        style={{
          position: 'absolute',
          right: 118,
          bottom: 34,
          direction: 'rtl',
          fontFamily: FONT_FAMILY,
          fontSize: 32,
          fontWeight: 700,
          color: rgba(palette.textPrimary, 0.9),
          opacity: p,
          transform: `translateY(${rise}px)`,
        }}
      >
        خبرنامه وردست - شماره ۱
      </div>
    </>
  );
};
