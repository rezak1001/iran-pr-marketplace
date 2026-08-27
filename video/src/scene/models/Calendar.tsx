import React from 'react';
import {Box} from '../../three/Box';
import {Group} from '../../three/Group';
import {rgba, shade} from '../../lib/color';
import {palette} from '../../theme';

const PAGE_W = 150;
const PAGE_H = 96;

/**
 * The "+1" skill: a desk calendar standing in front of the row of pedestals.
 * The panel is a tilted easel, so it lives inside its own rotated group.
 */
export const CalendarModel: React.FC = () => {
  const body = palette.calendarBody;
  return (
    <>
      {/* Rear support leg. */}
      <Group rotateX={-32}>
        <Box x={-16} y={0} z={-6} w={32} h={92} d={12} color={shade(body, -0.2)} radius={3} />
      </Group>

      <Group rotateX={13}>
        <Box
          x={-PAGE_W / 2 - 9}
          y={0}
          z={-8}
          w={PAGE_W + 18}
          h={PAGE_H + 16}
          d={16}
          color={body}
          radius={5}
          frontContent={
            <div
              style={{
                position: 'absolute',
                left: 9,
                top: 10,
                width: PAGE_W,
                height: PAGE_H,
                borderRadius: 3,
                background: palette.calendarPage,
                boxShadow: `inset 0 1px 0 rgba(255,255,255,.7), 0 2px 5px ${rgba('#000000', 0.3)}`,
                overflow: 'hidden',
              }}
            >
              <div style={{height: 20, background: shade(body, 0.18)}} />
              <div
                style={{
                  position: 'absolute',
                  left: 9,
                  right: 9,
                  top: 28,
                  bottom: 9,
                  backgroundImage: `radial-gradient(circle at 50% 50%, ${rgba(
                    palette.ink,
                    0.45
                  )} 0 34%, rgba(0,0,0,0) 35%)`,
                  backgroundSize: '19px 13px',
                }}
              />
            </div>
          }
        />
        {/* Spiral binding. */}
        {[-52, -18, 16, 50].map((x) => (
          <Box
            key={x}
            x={x - 7}
            y={PAGE_H + 12}
            z={-10}
            w={14}
            h={12}
            d={20}
            color={shade(body, -0.28)}
            radius="7px 7px 2px 2px"
          />
        ))}
      </Group>
    </>
  );
};
