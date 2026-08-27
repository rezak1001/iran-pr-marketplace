import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {FONT_FAMILY} from '../lib/font';
import {rgba, shade} from '../lib/color';
import {beat, palette} from '../theme';

type BarSpec = {
  bg: string;
  items: string[];
  /** Latin tail rendered at the left end of the RTL run, as on the source art. */
  tail?: string;
  size: number;
  start: number;
  textStart: number;
};

const BARS: BarSpec[] = [
  {
    bg: palette.barSkills,
    items: ['نشست خبری', 'رویداد سازمانی', 'نمایشگاه و غرفه', 'بازدید رسانه‌ای', 'حمایت مالی'],
    size: 38,
    start: beat.bar1,
    textStart: beat.bar1Text,
  },
  {
    bg: palette.barCalendar,
    items: ['تقویم ایران — شمسی', 'قمری', 'تجاری'],
    tail: 'Skill',
    size: 38,
    start: beat.bar2,
    textStart: beat.bar2Text,
  },
];

const BAR_LEFT = 118;
const BAR_WIDTH = 1684;
const BAR_HEIGHT = 62;
const BAR_TOP = 856;
const BAR_GAP = 14;

const Bar: React.FC<{spec: BarSpec; index: number}> = ({spec, index}) => {
  const frame = useCurrentFrame();
  const ink = shade(spec.bg, -0.72);

  const wipe = interpolate(frame, [spec.start, spec.start + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const reveal = (i: number) => {
    const delay = spec.textStart + i * 4;
    return interpolate(frame, [delay, delay + 12], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: BAR_LEFT,
        top: BAR_TOP + index * (BAR_HEIGHT + BAR_GAP),
        width: BAR_WIDTH,
        height: BAR_HEIGHT,
      }}
    >
      {/* Slab, growing out of the right edge to match the reading direction. */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: spec.bg,
          borderRadius: 2,
          transform: `scaleX(${wipe})`,
          transformOrigin: '100% 50%',
          boxShadow: `0 12px 28px ${rgba('#000000', 0.45)}, inset 0 2px 0 ${rgba(
            '#ffffff',
            0.32
          )}, inset 0 -3px 0 ${rgba('#000000', 0.14)}`,
          overflow: 'hidden',
        }}
      >
        <div style={{position: 'absolute', left: 60, top: 0, bottom: 0, width: 2, background: rgba('#000000', 0.18)}} />
        <div style={{position: 'absolute', right: 60, top: 0, bottom: 0, width: 2, background: rgba('#000000', 0.18)}} />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          direction: 'rtl',
          fontFamily: FONT_FAMILY,
          fontSize: spec.size,
          fontWeight: 700,
          color: ink,
          whiteSpace: 'nowrap',
        }}
      >
        {spec.items.map((token, i) => {
          const p = reveal(i);
          return (
            <span
              key={token}
              style={{
                display: 'inline-block',
                opacity: p,
                transform: `translateY(${interpolate(p, [0, 1], [15, 0])}px)`,
              }}
            >
              {i > 0 ? <span style={{opacity: 0.45, margin: '0 15px'}}>·</span> : null}
              {token}
            </span>
          );
        })}
        {spec.tail ? (
          <span
            style={{
              display: 'inline-block',
              opacity: reveal(spec.items.length),
              transform: `translateY(${interpolate(reveal(spec.items.length), [0, 1], [15, 0])}px)`,
            }}
          >
            <span
              style={{
                display: 'inline-block',
                width: 2,
                height: 34,
                margin: '0 20px',
                verticalAlign: -6,
                background: rgba('#000000', 0.28),
              }}
            />
            {spec.tail}
          </span>
        ) : null}
      </div>
    </div>
  );
};

export const LabelBars: React.FC = () => (
  <>
    {BARS.map((spec, i) => (
      <Bar key={spec.bg} spec={spec} index={i} />
    ))}
  </>
);
