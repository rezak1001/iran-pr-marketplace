import React from 'react';
import type {CSSProperties} from 'react';
import {Box} from '../../three/Box';
import {Group} from '../../three/Group';
import {rgba, shade} from '../../lib/color';

export type ModelProps = {tone: string};

/**
 * Every model is drawn in its own local frame: x = 0 is the centre of the
 * pedestal cap, y = 0 is the cap surface, +z points at the camera.
 */

/** Scalloped bottom edge, used for the kiosk awning skirt. */
const scallop = (size: number): CSSProperties => {
  const mask = `radial-gradient(circle ${size / 2}px at ${size / 2}px 100%, rgba(0,0,0,0) 0 ${
    size / 2 - 0.5
  }px, #000 ${size / 2 + 0.5}px)`;
  return {
    maskImage: mask,
    WebkitMaskImage: mask,
    maskSize: `${size}px 100%`,
    WebkitMaskSize: `${size}px 100%`,
    maskRepeat: 'repeat-x',
    WebkitMaskRepeat: 'repeat-x',
  };
};

/* ------------------------------------------------------------------ */
/* 1 — Studio microphone: press conference                             */
/* ------------------------------------------------------------------ */
export const MicModel: React.FC<ModelProps> = ({tone}) => (
  <>
    <Box x={-38} y={0} z={-31} w={76} h={13} d={62} color={tone} radius={5} />
    <Box x={-13} y={13} z={-12} w={26} h={32} d={24} color={shade(tone, -0.06)} radius="4px 4px 8px 8px" />
    <Box x={-40} y={44} z={-9} w={13} h={54} d={17} color={shade(tone, -0.03)} radius={5} />
    <Box x={27} y={44} z={-9} w={13} h={54} d={17} color={shade(tone, -0.03)} radius={5} />
    <Box
      x={-33}
      y={48}
      z={-27}
      w={66}
      h={100}
      d={54}
      color={shade(tone, 0.05)}
      radius="33px 33px 9px 9px"
      roundTop
      frontContent={
        <div
          style={{
            position: 'absolute',
            left: 10,
            top: 14,
            right: 10,
            bottom: 22,
            borderRadius: '20px 20px 5px 5px',
            backgroundImage: `repeating-linear-gradient(to bottom, ${rgba(
              shade(tone, -0.4),
              0.45
            )} 0 2px, rgba(0,0,0,0) 2px 8px)`,
          }}
        />
      }
    />
  </>
);

/* ------------------------------------------------------------------ */
/* 2 — Framed stage / screen: corporate event                          */
/* ------------------------------------------------------------------ */
export const FrameModel: React.FC<ModelProps> = ({tone}) => (
  <>
    <Box x={-76} y={0} z={-40} w={152} h={16} d={80} color={tone} radius={4} />
    {/* Recessed back wall, seen through the opening between the piers. */}
    <Box
      x={-48}
      y={16}
      z={-34}
      w={96}
      h={74}
      d={12}
      color={shade(tone, -0.44)}
      faces={['front', 'top']}
      faceStyle={{front: {boxShadow: `inset 0 6px 14px ${rgba('#000000', 0.5)}`}}}
    />
    <Box x={-74} y={16} z={-34} w={26} h={78} d={68} color={shade(tone, -0.02)} radius={3} />
    <Box x={48} y={16} z={-34} w={26} h={78} d={68} color={shade(tone, -0.02)} radius={3} />
    {/* Lintel over the opening, then the overhanging roof slab. */}
    <Box x={-48} y={90} z={-34} w={96} h={12} d={68} color={shade(tone, 0.03)} radius={2} />
    <Box x={-80} y={102} z={-40} w={160} h={17} d={80} color={shade(tone, 0.09)} radius={3} studs={26} />
  </>
);

/* ------------------------------------------------------------------ */
/* 3 — Awning kiosk: exhibition stand                                  */
/* ------------------------------------------------------------------ */
export const KioskModel: React.FC<ModelProps> = ({tone}) => {
  const post = (x: number, z: number) => (
    <Box key={`${x}:${z}`} x={x} y={0} z={z} w={13} h={96} d={13} color={shade(tone, -0.06)} radius={3} />
  );
  return (
    <>
      <Box x={-46} y={0} z={-16} w={92} h={40} d={48} color={tone} radius={3} />
      <Box x={-52} y={40} z={-22} w={104} h={9} d={60} color={shade(tone, 0.11)} radius={3} />
      {post(-60, -36)}
      {post(47, -36)}
      {post(-60, 26)}
      {post(47, 26)}
      {/* Awning: a scalloped skirt under a flat roof slab. */}
      <Box
        x={-72}
        y={84}
        z={-44}
        w={144}
        h={14}
        d={90}
        color={shade(tone, -0.08)}
        radius={2}
        faces={['front', 'left', 'right']}
        faceStyle={{front: scallop(17), left: scallop(17), right: scallop(17)}}
      />
      <Box x={-72} y={98} z={-44} w={144} h={15} d={90} color={shade(tone, 0.07)} radius={3} />
      <Box x={-16} y={113} z={-16} w={32} h={12} d={32} color={shade(tone, 0.13)} radius={3} studs={16} />
    </>
  );
};

/* ------------------------------------------------------------------ */
/* 4 — Camera: media visit                                             */
/* ------------------------------------------------------------------ */
export const CameraModel: React.FC<ModelProps> = ({tone}) => (
  <>
    <Box x={-72} y={0} z={-40} w={144} h={82} d={80} color={tone} radius={9} />
    {/* Prism housing and shutter button on the top plate. */}
    <Box x={12} y={82} z={-20} w={42} h={18} d={40} color={shade(tone, 0.05)} radius={4} />
    <Box x={-50} y={82} z={-16} w={22} h={11} d={22} color={shade(tone, -0.08)} radius="50%" />
    <Box x={-58} y={58} z={39} w={30} h={12} d={4} color={shade(tone, 0.14)} radius={2} />
    {/* Lens barrel pushing towards the camera. */}
    <Box
      x={-31}
      y={13}
      z={40}
      w={62}
      h={62}
      d={24}
      color={shade(tone, -0.04)}
      radius="50%"
      frontContent={
        <div
          style={{
            position: 'absolute',
            inset: 8,
            borderRadius: '50%',
            background: `radial-gradient(circle at 34% 30%, ${shade(tone, -0.4)} 0%, ${shade(
              tone,
              -0.66
            )} 58%, ${shade(tone, -0.5)} 100%)`,
            boxShadow: `inset 0 3px 9px ${rgba('#000000', 0.55)}, inset 0 -2px 4px ${rgba(
              '#ffffff',
              0.12
            )}`,
          }}
        />
      }
    />
  </>
);

/* ------------------------------------------------------------------ */
/* 5 — Award rosette: sponsorship                                      */
/* ------------------------------------------------------------------ */
export const MedalModel: React.FC<ModelProps> = ({tone}) => (
  <>
    <Box x={-40} y={0} z={-28} w={80} h={15} d={56} color={tone} radius={4} />
    <Group x={-13} y={10} z={12} rotateZ={19}>
      <Box x={-10} y={0} z={-7} w={20} h={56} d={14} color={shade(tone, -0.14)} radius={3} />
    </Group>
    <Group x={13} y={10} z={12} rotateZ={-19}>
      <Box x={-10} y={0} z={-7} w={20} h={56} d={14} color={shade(tone, -0.14)} radius={3} />
    </Group>
    {/* Rim disc behind the badge fakes its thickness without a top face. */}
    <Box
      x={-52}
      y={45}
      z={-13}
      w={104}
      h={104}
      d={1}
      color={shade(tone, -0.24)}
      faces={['front']}
      radius="50%"
    />
    <Box
      x={-49}
      y={48}
      z={-2}
      w={98}
      h={98}
      d={1}
      color={shade(tone, 0.08)}
      faces={['front']}
      radius="50%"
      frontContent={
        <>
          {/* Rosette points, then the recessed field carrying the star. */}
          <div
            style={{
              position: 'absolute',
              inset: 7,
              borderRadius: '50%',
              background: shade(tone, -0.16),
              boxShadow: `inset 0 2px 7px ${rgba('#000000', 0.34)}`,
            }}
          />
          <svg
            viewBox="0 0 100 100"
            style={{
              position: 'absolute',
              inset: 15,
              filter: 'drop-shadow(0 2px 2px rgba(0,0,0,.4))',
            }}
          >
            <path
              d="M50 3 L62.9 36.9 L99 38.6 L70.6 60.9 L79.9 96.5 L50 76.5 L20.1 96.5 L29.4 60.9 L1 38.6 L37.1 36.9 Z"
              fill={shade(tone, 0.34)}
            />
          </svg>
        </>
      }
    />
  </>
);

export const MODELS = {
  mic: MicModel,
  frame: FrameModel,
  kiosk: KioskModel,
  camera: CameraModel,
  medal: MedalModel,
} as const;
