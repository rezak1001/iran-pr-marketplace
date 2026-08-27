import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Stage} from './three/Stage';
import {Group} from './three/Group';
import {Baseplate} from './scene/Baseplate';
import {Pedestal} from './scene/Pedestal';
import {GroundShadow} from './scene/GroundShadow';
import {MODELS} from './scene/models/Models';
import {CalendarModel} from './scene/models/Calendar';
import {Headline} from './ui/Headline';
import {LabelBars} from './ui/LabelBars';
import {Footer} from './ui/Footer';
import {Backdrop, Grain, Vignette} from './ui/Backdrop';
import {Shine} from './ui/Shine';
import {drift, ramp, computeDrop, computePop} from './lib/anim';
import {loadFonts} from './lib/font';
import {beat, calendar, modelDrop, pedestalDrop, pedestals, plate} from './theme';

loadFonts();

/** Sculptures read smaller than their plinth, as on the reference art. */
const MODEL_SCALE = 0.92;

/** Fall physics per piece. `fallFrames` is also when its dust ring fires. */
const PLATE_FALL = {height: 560, damping: 21, mass: 2.6, fallFrames: 17};
const PEDESTAL_FALL = {height: 330, fallFrames: 14};
const MODEL_FALL = {height: 190, damping: 15, mass: 1.5, stiffness: 85, fallFrames: 12};

/** Expanding dust ring left behind by a brick hitting the plate. */
const Impact: React.FC<{cx: number; cz: number; y: number; local: number}> = ({cx, cz, y, local}) => {
  if (local < 0 || local > 26) return null;
  const p = interpolate(local, [0, 26], [0, 1], {extrapolateRight: 'clamp'});
  const r = 60 + p * 190;
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: r * 2,
        height: r * 2,
        transformOrigin: '0 0',
        transform: `translate3d(${cx - r}px, ${-y}px, ${cz - r}px) rotateX(90deg)`,
        borderRadius: '50%',
        border: `${interpolate(p, [0, 1], [9, 1])}px solid rgba(255,238,214,${
          (1 - p) * 0.32
        })`,
        filter: 'blur(3px)',
        pointerEvents: 'none',
      }}
    />
  );
};

export const PromoBanner: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  /* ---- camera -------------------------------------------------------- */
  const settle = interpolate(frame, [0, 78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const pitch = interpolate(settle, [0, 1], [37, 29]) + drift(frame, fps, 17, 0.8) * 0.5;
  const yaw = drift(frame, fps, 22, 1.9) * 0.9;
  const zoom =
    interpolate(settle, [0, 1], [1.08, 1.0]) +
    ramp(frame, 90, 360, Easing.inOut(Easing.quad)) * 0.018;

  /* ---- baseplate ----------------------------------------------------- */
  const plateDrop = computeDrop(frame, fps, beat.plateDrop, PLATE_FALL);
  const studs = ramp(frame, beat.plateStuds, 34);

  const calendarPop = computePop(frame, fps, beat.calendar, 12);
  const calendarSlide = interpolate(calendarPop.progress, [0, 1], [-150, 0]);

  /* Everything is settled by here; add a slow breathing motion. */
  const idle = ramp(frame, 300, 60);

  return (
    <AbsoluteFill style={{backgroundColor: '#1d1815', overflow: 'hidden'}}>
      <Backdrop />

      <Stage pitch={pitch} yaw={yaw} zoom={zoom} originX={168} originY={572} perspective={5200}>
        <Group y={plateDrop.lift} opacity={plateDrop.opacity}>
          {/* Shadow the plate casts on the floor of the set. */}
          <GroundShadow
            cx={plate.w / 2}
            cz={plate.d / 2 + 30}
            y={-6}
            rx={plate.w * 0.56}
            rz={plate.d * 0.62}
            opacity={0.5 * plateDrop.progress}
            blur={44}
          />
          <Baseplate studOpacity={studs} />
          <Impact cx={plate.w / 2} cz={plate.d / 2} y={plate.h + 1} local={frame - beat.plateDrop - PLATE_FALL.fallFrames} />
        </Group>

        {pedestals.map((p, i) => {
          const cx = p.x + p.w / 2;
          const cz = p.z + p.d / 2;
          const ped = computeDrop(frame, fps, pedestalDrop(i), PEDESTAL_FALL);
          const mdl = computeDrop(frame, fps, modelDrop(i), MODEL_FALL);
          const bob = idle * Math.sin((frame / fps) * 1.15 + i * 1.3) * 2.4;

          return (
            <React.Fragment key={p.key}>
              <GroundShadow
                cx={cx}
                cz={cz + 16}
                y={plate.h + plateDrop.lift + 1}
                rx={p.w * 0.62 * (0.55 + 0.45 * ped.progress)}
                rz={p.d * 0.5 * (0.55 + 0.45 * ped.progress)}
                opacity={0.5 * ped.progress}
                blur={22}
              />
              <Impact
                cx={cx}
                cz={cz}
                y={plate.h + plateDrop.lift + 1.5}
                local={frame - pedestalDrop(i) - PEDESTAL_FALL.fallFrames}
              />

              <Group
                y={plate.h + plateDrop.lift + ped.lift}
                scaleY={ped.squash}
                opacity={ped.opacity}
              >
                <Pedestal x={p.x} y={0} z={p.z} w={p.w} d={p.d} h={p.h} color={p.color} />
              </Group>

              <GroundShadow
                cx={cx}
                cz={cz + 26}
                y={plate.h + p.h + plateDrop.lift + ped.lift + 1}
                rx={62}
                rz={34}
                opacity={0.4 * mdl.progress}
                blur={12}
              />

              <Group
                x={cx}
                y={plate.h + p.h + plateDrop.lift + ped.lift + mdl.lift + bob}
                z={cz + 24}
                scale={MODEL_SCALE}
                scaleY={mdl.squash}
                opacity={mdl.opacity}
              >
                {React.createElement(MODELS[p.key as keyof typeof MODELS], {tone: p.tone})}
              </Group>
            </React.Fragment>
          );
        })}

        <Group
          x={calendar.x + calendar.w / 2}
          y={plate.h + plateDrop.lift}
          z={calendar.z + calendarSlide}
          scale={calendarPop.scale}
          opacity={calendarPop.opacity}
        >
          <CalendarModel />
        </Group>
        <GroundShadow
          cx={calendar.x + calendar.w / 2}
          cz={calendar.z + calendarSlide}
          y={plate.h + plateDrop.lift + 1}
          rx={110}
          rz={54}
          opacity={0.42 * calendarPop.progress}
          blur={16}
        />
      </Stage>

      <Vignette />
      <Headline />
      <LabelBars />
      <Footer />
      <Shine />
      <Grain />
    </AbsoluteFill>
  );
};
