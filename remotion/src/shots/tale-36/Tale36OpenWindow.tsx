import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #36: "The Open Window" (Saki, 1914), Framton Nuttel POV
// Retention rules v2: bright golden-hour window at frame 0, danger in line 1, pause at 21.95s, 64.6s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale36OpenWindow',
  durationInSeconds: 64.6,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb86b';
const RED = '#ff5a5a';
const PALE = '#f3ead8';
const NIGHT = '#0a0806';

const S = {
  hook: [0, 8.65],
  room: [8.65, 15.3],
  story: [15.3, 29.3],
  aunt: [29.3, 36.1],
  figures: [36.1, 47.2],
  flee: [47.2, 51.4],
  twist: [51.4, 58.85],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// window opening (the French window) in frame coords
const WX = 290;
const WY = 380;
const WW = 500;
const WH = 860;
const HORIZON = 900;

const Figure: React.FC<{ x: number; base: number; s: number; fill: string; gun?: boolean; dash?: boolean }> = ({ x, base, s, fill, gun, dash }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`} opacity={1}>
    <circle cx={0} cy={-150} r={20} fill={dash ? 'none' : fill} stroke={fill} strokeWidth={dash ? 4 : 0} strokeDasharray={dash ? '8 6' : undefined} />
    <path d="M -26 -128 L 26 -128 L 22 -50 L -22 -50 Z" fill={dash ? 'none' : fill} stroke={fill} strokeWidth={dash ? 4 : 0} strokeDasharray={dash ? '8 6' : undefined} />
    <rect x={-20} y={-52} width={14} height={52} fill={dash ? 'none' : fill} stroke={fill} strokeWidth={dash ? 4 : 0} strokeDasharray={dash ? '8 6' : undefined} />
    <rect x={6} y={-52} width={14} height={52} fill={dash ? 'none' : fill} stroke={fill} strokeWidth={dash ? 4 : 0} strokeDasharray={dash ? '8 6' : undefined} />
    {gun ? <line x1={-40} y1={-70} x2={46} y2={-118} stroke={fill} strokeWidth={6} strokeDasharray={dash ? '8 6' : undefined} /> : null}
  </g>
);

const Spaniel: React.FC<{ x: number; base: number; s: number; fill: string; dash?: boolean }> = ({ x, base, s, fill, dash }) => {
  const st = { fill: dash ? 'none' : fill, stroke: fill, strokeWidth: dash ? 4 : 0, strokeDasharray: dash ? '8 6' : undefined };
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <ellipse cx={0} cy={-26} rx={34} ry={16} {...st} />
      <circle cx={34} cy={-40} r={13} {...st} />
      <ellipse cx={30} cy={-30} rx={6} ry={13} {...st} />
      <rect x={-26} y={-16} width={7} height={16} {...st} />
      <rect x={18} y={-16} width={7} height={16} {...st} />
    </g>
  );
};

// =============================================================================
const Tale36OpenWindow: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(58.6), F(58.9));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8.7 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.9), F(4.5)), prog(f, F(62.3), F(63.3)));

  const label = (text: string, at: number, until: number, color = PALE, size = 60, top = 270) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.9)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(21.95), F(22.35)) * (1 - prog(f, F(28.9), F(29.3)));
  const ghost = prog(f, F(17.6), F(18.4));
  const ghostDog = prog(f, F(19.0), F(19.5));
  const walk = EASE(prog(f, F(40.1), F(47.0)));
  const bob = (i: number) => Math.sin(f * 0.35 + i) * 4 * (t > 40 && t < 47.2 ? 1 : 0);
  const run = prog(f, F(47.3), F(51.4));

  // the window view: sky, lawn, trees. dusk 0 = golden hour (hook), 1 = blue dusk (figures)
  const windowView = (dusk: number, id: string) => (
    <g>
      <clipPath id={id}>
        <rect x={WX} y={WY} width={WW} height={WH} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={WX} y={WY} width={WW} height={HORIZON - WY} fill={dusk > 0.5 ? '#3a4a6a' : '#f6c27a'} />
        <rect x={WX} y={WY} width={WW} height={(HORIZON - WY) * 0.5} fill={dusk > 0.5 ? '#26304a' : '#f3a86a'} opacity={0.7} />
        <circle cx={WX + WW * 0.7} cy={HORIZON - 30} r={60} fill={dusk > 0.5 ? '#6a7a9a' : '#fff2c8'} opacity={dusk > 0.5 ? 0.25 : 0.9} />
        {/* tree line */}
        <path d={`M ${WX} ${HORIZON} Q ${WX + 60} ${HORIZON - 90} ${WX + 130} ${HORIZON - 20} Q ${WX + 200} ${HORIZON - 110} ${WX + 290} ${HORIZON - 30} Q ${WX + 380} ${HORIZON - 100} ${WX + WW} ${HORIZON - 10} L ${WX + WW} ${HORIZON + 10} L ${WX} ${HORIZON + 10} Z`} fill={dusk > 0.5 ? '#141a24' : '#4a5a3a'} />
        <rect x={WX} y={HORIZON} width={WW} height={WH} fill={dusk > 0.5 ? '#1e2a26' : '#7a9a5a'} />
        {/* lawn stripes */}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={WX} y={HORIZON + 40 + i * 80} width={WW} height={30} fill="#000" opacity={0.06} />
        ))}
      </g>
    </g>
  );

  // the room around the window: wallpaper, curtains, frame
  const room = (warm: number) => (
    <g>
      <rect width={1080} height={1920} fill={warm > 0.5 ? '#4a3424' : '#241a14'} />
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={i * 80} y={0} width={30} height={1920} fill="#000" opacity={0.08} />
      ))}
      <rect x={0} y={1240} width={1080} height={200} fill={warm > 0.5 ? '#3a2618' : '#1a120c'} />
    </g>
  );
  const frame = (dark: boolean) => (
    <g>
      <rect x={WX - 18} y={WY - 18} width={WW + 36} height={WH + 36} fill="none" stroke={dark ? '#2a1e16' : '#e8dcc4'} strokeWidth={22} />
      <line x1={WX + WW / 2} y1={WY} x2={WX + WW / 2} y2={WY + 260} stroke={dark ? '#2a1e16' : '#e8dcc4'} strokeWidth={12} />
      <line x1={WX} y1={WY + 260} x2={WX + WW} y2={WY + 260} stroke={dark ? '#2a1e16' : '#e8dcc4'} strokeWidth={12} />
      {/* open casement swung inward on the right */}
      <polygon points={`${WX + WW},${WY} ${WX + WW + 130},${WY + 60} ${WX + WW + 130},${WY + WH - 60} ${WX + WW},${WY + WH}`} fill="none" stroke={dark ? '#2a1e16' : '#e8dcc4'} strokeWidth={10} opacity={0.9} />
      {/* curtains */}
      <path d={`M ${WX - 120} ${WY - 60} Q ${WX - 20} ${WY + 400} ${WX - 90} ${WY + WH + 40} L ${WX - 160} ${WY + WH + 40} L ${WX - 160} ${WY - 60} Z`} fill={dark ? '#3a1414' : '#8a2a2a'} />
      <path d={`M ${WX + WW + 160} ${WY - 60} Q ${WX + WW + 60} ${WY + 400} ${WX + WW + 180} ${WY + WH + 40} L ${WX + WW + 250} ${WY + WH + 40} L ${WX + WW + 250} ${WY - 60} Z`} fill={dark ? '#3a1414' : '#8a2a2a'} />
    </g>
  );

  const chair = (x: number, flip: boolean, fill: string) => (
    <g transform={`translate(${x} 1240) scale(${flip ? -1 : 1} 1)`}>
      <rect x={-110} y={-300} width={60} height={300} rx={20} fill={fill} />
      <rect x={-110} y={-130} width={220} height={80} rx={20} fill={fill} />
      <rect x={-100} y={-50} width={14} height={50} fill={fill} />
      <rect x={86} y={-50} width={14} height={50} fill={fill} />
    </g>
  );
  const sitter = (x: number, flip: boolean, fill: string, girl = false) => (
    <g transform={`translate(${x} 1240) scale(${flip ? -1 : 1} 1)`}>
      <circle cx={-40} cy={-290} r={38} fill={fill} />
      {girl ? <path d="M -80 -300 Q -40 -360 0 -300 L 4 -230 L -84 -230 Z" fill={fill} /> : null}
      <path d="M -80 -250 L 0 -250 L 10 -130 L -86 -130 Z" fill={fill} />
      <path d="M -86 -150 L 60 -150 L 60 -110 L -86 -110 Z" fill={fill} />
      <rect x={40} y={-120} width={20} height={120} fill={fill} />
    </g>
  );

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: golden-hour window, lit room */}
        <g opacity={hookOp}>
          {room(1)}
          <circle cx={540} cy={800} r={620} fill={AMBER} opacity={0.12} />
          {windowView(0, 'w-hook')}
          {frame(false)}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ROOM: me and the niece */}
        <g opacity={sceneOp(f, S.room)}>
          {room(1)}
          <circle cx={540} cy={800} r={560} fill={AMBER} opacity={0.08} />
          {windowView(0, 'w-room')}
          {frame(false)}
          {chair(230, false, '#2a1a12')}
          {sitter(230, false, '#140c08')}
          {chair(850, true, '#2a1a12')}
          <g opacity={prog(f, F(13.3), F(13.6))}>{sitter(850, true, '#140c08', true)}</g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* STORY + PAUSE: the window, and who the aunt waits for (imagined, dashed) */}
        <g opacity={sceneOp(f, S.story)}>
          {room(0)}
          {windowView(0.4, 'w-story')}
          <g opacity={ghost * 0.75}>
            <Figure x={WX + 150} base={HORIZON + 60} s={0.55} fill={PALE} gun dash />
            <Figure x={WX + 250} base={HORIZON + 60} s={0.55} fill={PALE} gun dash />
            <Figure x={WX + 350} base={HORIZON + 60} s={0.55} fill={PALE} gun dash />
          </g>
          <g opacity={ghostDog * 0.75}>
            <Spaniel x={WX + 420} base={HORIZON + 62} s={0.7} fill={PALE} dash />
          </g>
          {frame(true)}
          <rect width={1080} height={1920} fill="#000" opacity={0.5 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* AUNT: she sweeps in, cheerful */}
        <g opacity={sceneOp(f, S.aunt)}>
          {room(1)}
          <circle cx={540} cy={800} r={560} fill={AMBER} opacity={0.1} />
          {windowView(0.6, 'w-aunt')}
          {frame(false)}
          <g transform={`translate(${540 + 120 * (1 - EASE(prog(f, F(29.5), F(30.6))))} 0)`}>
            <circle cx={0} cy={830} r={46} fill="#2a1a14" />
            <path d="M -60 880 L 60 880 L 120 1240 L -120 1240 Z" fill="#6a2a3a" />
          </g>
          {chair(230, false, '#2a1a12')}
          {sitter(230, false, '#140c08')}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* FIGURES: three men and a spaniel crossing the lawn at dusk */}
        <g opacity={sceneOp(f, S.figures)}>
          {room(0)}
          {windowView(1, 'w-fig')}
          <clipPath id="w-fig-clip">
            <rect x={WX} y={WY} width={WW} height={WH} />
          </clipPath>
          <g clipPath="url(#w-fig-clip)" opacity={prog(f, F(40.0), F(40.6))}>
            <Figure x={WX + 140 - 30 * walk} base={HORIZON + 40 + 300 * walk + bob(0)} s={0.45 + 0.9 * walk} fill="#05070a" gun={t > 42.8} />
            <Figure x={WX + 250} base={HORIZON + 30 + 300 * walk + bob(1)} s={0.45 + 0.9 * walk} fill="#05070a" gun={t > 42.8} />
            <Figure x={WX + 360 + 30 * walk} base={HORIZON + 40 + 300 * walk + bob(2)} s={0.45 + 0.9 * walk} fill="#05070a" gun={t > 42.8} />
            <g opacity={prog(f, F(44.4), F(44.8))}>
              <Spaniel x={WX + 330 + 40 * walk} base={HORIZON + 60 + 320 * walk} s={0.6 + 1.1 * walk} fill="#05070a" />
            </g>
          </g>
          {frame(true)}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* FLEE: down the drive, through the gate */}
        <g opacity={sceneOp(f, S.flee)}>
          <rect width={1080} height={1920} fill="#1e2636" />
          <rect x={0} y={760} width={1080} height={600} fill="#121a18" />
          <polygon points="420,760 660,760 1000,1350 80,1350" fill="#3a3a36" />
          {/* gate */}
          <rect x={380} y={560} width={40} height={220} fill="#0a0a0a" />
          <rect x={660} y={560} width={40} height={220} fill="#0a0a0a" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={430 + i * 44} y1={620} x2={430 + i * 44} y2={770} stroke="#0a0a0a" strokeWidth={6} opacity={1 - prog(f, F(50.0), F(50.6))} />
          ))}
          <g transform={`translate(${540} ${1300 - 520 * run}) scale(${1.6 - 1.2 * run})`}>
            <Figure x={0} base={0 + Math.sin(f * 0.9) * 6} s={1} fill="#05070a" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* TWIST: the girl, alone, calm */}
        <g opacity={sceneOp(f, S.twist)}>
          {room(1)}
          <circle cx={540} cy={800} r={560} fill={AMBER} opacity={0.12} />
          {windowView(0.6, 'w-twist')}
          {frame(false)}
          {chair(850, true, '#2a1a12')}
          {sitter(850, true, '#140c08', true)}
          <path d="M 870 968 Q 890 982 910 968" fill="none" stroke={AMBER} strokeWidth={5} opacity={prog(f, F(55.7), F(56.2))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1000, textAlign: "center", opacity: hookOp * hk(5.2), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: PALE, textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>INTO THE BOG · 3 YEARS AGO</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1090, textAlign: "center", opacity: hookOp * hk(7.3), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: RED, textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>NEVER CAME BACK</div>
        </>
      ) : null}

      {/* labels */}
      {label('MY NERVES', 9.95, 11.6, PALE, 64)}
      {label('THE NIECE', 13.3, 15.1, PALE, 64)}
      {label('EVERY EVENING', 20.25, 21.8, AMBER, 68)}
      {label('"ANY MINUTE"', 34.0, 36.0, AMBER, 68)}
      {label('IN HORROR', 38.7, 40.0, RED, 72)}
      {label('THREE FIGURES', 40.1, 42.8, PALE, 68)}
      {label('GUNS', 42.85, 44.4, PALE, 72)}
      {label('A BROWN SPANIEL', 44.45, 47.1, RED, 66)}
      {label('RUN', 48.45, 51.2, RED, 90)}
      {label('"TERRIFIED OF DOGS"', 54.2, 55.6, AMBER, 62)}
      {label('SHE MADE IT ALL UP', 55.7, 58.7, AMBER, 66)}

      <Sequence from={F(21.95)} durationInFrames={F(7.2)}>
        <PauseCard title="PAUSE" subtitle="a widow waiting at an open window for dead men. stay for tea?" durSec={7.2} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 104, color: '#ffffff', textShadow: `0 0 40px ${AMBER}` }}>THE OPEN WINDOW</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>SAKI · 1914</div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        after Saki's "The Open Window" (1914)
      </div>
    </AbsoluteFill>
  );
};

export default Tale36OpenWindow;
