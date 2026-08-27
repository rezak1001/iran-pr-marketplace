import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT_FAMILY} from '../lib/font';
import {beat, palette} from '../theme';

type Line = {text: string; size: number; weight: number; color: string; spacing: number};

const LINES: Line[] = [
  {text: 'پلاگین روابط عمومی اجرایی', size: 92, weight: 800, color: palette.textPrimary, spacing: 0},
  {text: '۵ + ۱ اسکیل اجرایی', size: 66, weight: 700, color: palette.textAccent, spacing: 14},
  {text: 'بومی ایران · رایگان · متن‌باز', size: 44, weight: 600, color: palette.textPrimary, spacing: 10},
];

/**
 * The right-aligned Persian lockup. Line one resolves word by word from the
 * right (reading order), the other two slide in as whole lines.
 */
export const Headline: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        position: 'absolute',
        top: 74,
        right: 116,
        direction: 'rtl',
        textAlign: 'right',
        fontFamily: FONT_FAMILY,
      }}
    >
      {LINES.map((line, i) => {
        const start = beat.headline[i];
        const words = line.text.split(' ');
        return (
          <div
            key={line.text}
            style={{
              fontSize: line.size,
              fontWeight: line.weight,
              color: line.color,
              lineHeight: 1.34,
              marginTop: line.spacing,
              textShadow: '0 6px 26px rgba(0,0,0,0.55)',
              whiteSpace: 'nowrap',
            }}
          >
            {words.map((word, w) => {
              const delay = start + (i === 0 ? w * 3.5 : 0);
              const p = spring({
                frame: frame - delay,
                fps,
                config: {damping: 15, mass: 0.7, stiffness: 110},
              });
              return (
                <span
                  key={`${word}-${w}`}
                  style={{
                    display: 'inline-block',
                    opacity: p,
                    transform: `translateX(${interpolate(p, [0, 1], [46, 0])}px) translateY(${interpolate(
                      p,
                      [0, 1],
                      [10, 0]
                    )}px)`,
                    filter: `blur(${interpolate(p, [0, 0.7], [7, 0], {
                      extrapolateRight: 'clamp',
                    })}px)`,
                  }}
                >
                  {word}
                  {w < words.length - 1 ? ' ' : ''}
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
