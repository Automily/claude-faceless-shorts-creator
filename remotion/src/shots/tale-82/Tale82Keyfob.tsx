import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #82: "The Spare Key" (ORIGINAL car key fob horror, first person)
// Retention rules v2: car flashing its lights in a porch-lit driveway at frame 0, pause at 21.45s, 63.4s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale82Keyfob',
  durationInSeconds: 63.4,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff3b3b';
const AMBER = '#ffb84a';
const PALE = '#eef0f4';
const NIGHT = '#07080c';

const S = {
  hook: [0, 7.9],
  setup: [7.9, 14.9],
  odd: [14.9, 29.0],
  go: [29.0, 34.9],
  mirror: [34.9, 41.0],
  dash: [41.0, 48.1],
  end: [48.1, 56.0],
  loop: [56.0, 63.4],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Car: React.FC<{ x: number; y: number; s?: number; flash?: number; dome?: number; door?: number }> = ({ x, y, s = 1, flash = 0, dome = 0, door = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={150} rx={420} ry={30} fill="#000" opacity={0.4} />
    <path d="M -380 120 L -380 20 Q -370 -10 -300 -20 L -200 -30 L -120 -120 Q -100 -140 -60 -140 L 140 -140 Q 180 -140 200 -110 L 270 -30 L 350 -10 Q 390 0 390 40 L 390 120 Z" fill="#4a5a72" />
    <path d="M -100 -110 L -60 -126 L 40 -126 L 40 -40 L -180 -40 Z" fill={dome > 0 ? `rgba(255,226,150,${0.25 + 0.6 * dome})` : '#1a2030'} />
    <path d="M 60 -126 L 140 -126 Q 170 -126 185 -100 L 240 -40 L 60 -40 Z" fill={dome > 0 ? `rgba(255,226,150,${0.2 + 0.5 * dome})` : '#1a2030'} />
    {/* driver door swinging open */}
    <g transform={`translate(-180 0) skewY(${-door * 10}) scale(${1 - door * 0.35} 1)`}>
      <rect x={0} y={-38} width={230} height={150} fill="none" stroke="#2a3446" strokeWidth={4} />
    </g>
    <circle cx={-230} cy={120} r={62} fill="#111" />
    <circle cx={-230} cy={120} r={28} fill="#555" />
    <circle cx={240} cy={120} r={62} fill="#111" />
    <circle cx={240} cy={120} r={28} fill="#555" />
    <rect x={360} y={10} width={30} height={30} rx={6} fill={AMBER} opacity={0.35 + 0.65 * flash} />
    <rect x={-380} y={10} width={26} height={30} rx={6} fill={AMBER} opacity={0.35 + 0.65 * flash} />
    <ellipse cx={375} cy={25} rx={160} ry={90} fill={AMBER} opacity={0.3 * flash} />
    <ellipse cx={-368} cy={25} rx={160} ry={90} fill={AMBER} opacity={0.3 * flash} />
  </g>
);

const Fob: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-120} r={30} fill="none" stroke="#bcbcc4" strokeWidth={10} />
    <rect x={-70} y={-100} width={140} height={220} rx={50} fill="#1e2026" />
    <circle cx={0} cy={-40} r={24} fill="#3a3e48" />
    <circle cx={0} cy={20} r={24} fill="#3a3e48" />
    <circle cx={0} cy={80} r={20} fill="#5a2a2a" />
  </g>
);

const Driveway: React.FC<{ f: number; flashing: boolean; dim?: number }> = ({ f, flashing, dim = 0 }) => {
  const fl = flashing ? (f > F(60) ? 1 : Math.floor(f / 9) % 2 === 0 ? 1 : 0) : 0;
  return (
    <g>
      <rect width={1080} height={1350} fill="#141a2e" />
      <circle cx={900} cy={440} r={50} fill="#dfe4ee" />
      {/* house */}
      <rect x={40} y={300} width={420} height={640} fill="#2a2a38" />
      <path d="M 20 310 L 250 160 L 480 310 Z" fill="#1e1e2a" />
      <rect x={340} y={660} width={90} height={190} fill="#3a2e24" />
      <circle cx={320} cy={640} r={14} fill="#ffe2a8" />
      <ellipse cx={320} cy={700} rx={200} ry={180} fill={AMBER} opacity={0.2} />
      <rect x={110} y={420} width={130} height={150} fill="#ffcf80" opacity={0.75} />
      <rect y={940} width={1080} height={410} fill="#24262e" />
      <path d="M 460 940 L 1080 940 L 1080 1350 L 300 1350 Z" fill="#30323a" />
      <Car x={740} y={1060} s={0.78} flash={fl} />
      <rect width={1080} height={1350} fill="#000" opacity={dim} />
    </g>
  );
};

// =============================================================================
const Tale82Keyfob: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(61.3), F(61.6));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.95 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(61.4), F(62.2)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 200) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(21.45), F(21.8)) * (1 - prog(f, F(28.7), F(29.0)));
  const domeOn = prog(f, F(16.5), F(16.9));
  const doorOpen = prog(f, F(18.3), F(18.9));
  const tilt = prog(f, F(36.3), F(36.8));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: the driveway, the car flashing */}
        <g opacity={hookOp}>
          <Driveway f={f} flashing />
          <g opacity={hk(5.4)}>
            <rect x={60} y={1130} width={240} height={200} rx={20} fill="#3a2a22" />
            <Fob x={180} y={1230} s={0.6} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: one key fob */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#6a7a8e" />
          <rect y={980} width={1080} height={370} fill="#8a8a84" />
          <Car x={540} y={880} s={0.9} />
          <g opacity={prog(f, F(10.95), F(11.4))}>
            <rect x={380} y={1040} width={320} height={260} rx={24} fill="#f4f2ec" />
            <Fob x={540} y={1175} s={0.7} />
            <text x={600} y={1095} fontFamily="monospace" fontWeight={700} fontSize={44} fill={RED}>×1</text>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: through the window, the dome light, the door opens */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#141a2e" />
          <rect y={900} width={1080} height={450} fill="#24262e" />
          <Car x={540} y={1000} s={0.9} dome={domeOn} door={doorOpen} />
          <ellipse cx={520} cy={900} rx={260} ry={140} fill="#ffe296" opacity={0.15 * domeOn} />
          {/* window frame */}
          <rect x={0} y={0} width={1080} height={80} fill="#2a1e18" />
          <rect x={0} y={0} width={80} height={1350} fill="#2a1e18" />
          <rect x={1000} y={0} width={80} height={1350} fill="#2a1e18" />
          <rect x={0} y={1250} width={1080} height={100} fill="#2a1e18" />
          <rect x={525} y={0} width={30} height={1350} fill="#2a1e18" />
          <rect x={0} y={620} width={1080} height={30} fill="#2a1e18" />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* GO: the seat, pushed all the way back */}
        <g opacity={sceneOp(f, S.go)}>
          <rect width={1080} height={1350} fill="#0a0c14" />
          <path d="M 0 1350 L 540 500 L 1080 1350 Z" fill="#fff4d0" opacity={0.08} />
          <rect x={120} y={1050} width={840} height={300} fill="#1e222c" />
          {/* steering wheel far away */}
          <circle cx={260} cy={620} r={150} fill="none" stroke="#2a2e38" strokeWidth={26} />
          {/* seat far back */}
          <g transform={`translate(${60 * prog(f, F(31.0), F(32.6))} 0)`}>
            <rect x={600} y={560} width={260} height={420} rx={40} fill="#3a3e48" />
            <rect x={580} y={940} width={330} height={140} rx={30} fill="#444a56" />
            <rect x={640} y={470} width={180} height={110} rx={30} fill="#3a3e48" />
          </g>
          <g opacity={prog(f, F(31.84), F(32.3))}>
            <line x1={400} y1={1130} x2={860} y2={1130} stroke={AMBER} strokeWidth={6} strokeDasharray="20 14" />
            <path d="M 860 1110 L 900 1130 L 860 1150 Z" fill={AMBER} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* MIRROR: tilted toward the back seat */}
        <g opacity={sceneOp(f, S.mirror)}>
          <rect width={1080} height={1350} fill="#0c0e16" />
          <g transform="translate(0 160)">
          <rect x={530} y={80} width={20} height={200} fill="#2a2e38" />
          <g transform={`rotate(${12 * tilt} 540 380)`}>
            <rect x={220} y={280} width={640} height={230} rx={60} fill="#2a2e38" />
            <rect x={250} y={306} width={580} height={178} rx={46} fill={tilt > 0.5 ? '#141820' : '#1e2a3a'} />
            <g opacity={tilt}>
              <rect x={300} y={400} width={480} height={70} rx={20} fill="#2a2e38" />
              <ellipse cx={600} cy={380} rx={40} ry={50} fill="#d8d8d0" opacity={0.25 + 0.2 * prog(f, F(39.4), F(40.0))} />
            </g>
          </g>
          </g>
          <path d="M 0 1350 L 540 700 L 1080 1350 Z" fill="#fff4d0" opacity={0.06} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* DASH: new driver profile */}
        <g opacity={sceneOp(f, S.dash)}>
          <rect width={1080} height={1350} fill="#0a0c12" />
          <rect x={120} y={380} width={840} height={520} rx={30} fill="#1a1e26" />
          <rect x={160} y={420} width={760} height={440} rx={16} fill="#0c2030" />
          <text x={540} y={520} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={44} fill="#8ac8ff" opacity={prog(f, F(42.54), F(42.9))}>NEW DRIVER PROFILE</text>
          <text x={540} y={610} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={38} fill="#8ac8ff" opacity={prog(f, F(44.02), F(44.4))}>SAVED · 1:58 AM</text>
          <g opacity={prog(f, F(46.86), F(47.2))}>
            <rect x={300} y={680} width={480} height={120} rx={20} fill="#ffffff" opacity={0.1} />
            <text x={540} y={765} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={72} fill={PALE}>"HOME"</text>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: the blanket in the back seat */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#0c0e16" />
          <rect x={80} y={600} width={920} height={500} rx={50} fill="#2e323c" />
          <rect x={80} y={1000} width={920} height={250} rx={30} fill="#363a46" />
          <g opacity={prog(f, F(50.7), F(51.1))}>
            <rect x={380} y={880} width={320} height={140} rx={20} fill="#8a5a4a" />
            <rect x={380} y={920} width={320} height={16} fill="#a87a62" />
            <rect x={380} y={970} width={320} height={16} fill="#a87a62" />
            <ellipse cx={540} cy={950} rx={260} ry={120} fill={AMBER} opacity={0.12 * prog(f, F(52.69), F(53.2))} />
          </g>
          <g opacity={prog(f, F(53.99), F(54.5))}>
            <path d="M 320 1000 Q 540 900 760 1000 L 760 1060 L 320 1060 Z" fill="#000" opacity={0.35} />
          </g>
          <path d="M 0 1350 L 540 600 L 1080 1350 Z" fill="#fff4d0" opacity={0.06} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: keys in hand, then the driveway again */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <rect width={1080} height={1350} fill="#14101a" />
          <rect y={900} width={1080} height={450} fill="#c8c0d8" opacity={0.18} />
          <ellipse cx={540} cy={900} rx={180} ry={120} fill="#d8b89a" />
          <Fob x={540} y={800} s={0.9} />
          <g opacity={prog(f, F(60.4), F(60.7))}>
            <text x={540} y={380} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={90} fill={AMBER}>2:00</text>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1180, textAlign: 'center', opacity: hookOp * hk(3.95), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>CHIRP, CHIRP · 2 A.M.</div>
          <div style={{ position: 'absolute', left: 340, right: 40, top: 1260, textAlign: 'center', opacity: hookOp * hk(5.4), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 52, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>MY ONLY KEY WAS INSIDE</div>
        </>
      ) : null}

      {/* labels */}
      {label('BOUGHT USED', 9.24, 10.8, PALE, 64, 200)}
      {label('"THE SPARE GOT LOST"', 12.23, 14.6, AMBER, 56, 200)}
      {label('THE DOME LIGHT', 16.5, 18.2, PALE, 64, 200)}
      {label('NOBODY GOT OUT', 19.52, 21.3, RED, 66, 200)}
      {label('SEAT PUSHED ALL THE WAY BACK', 31.84, 33.1, PALE, 50, 200)}
      {label("I'M 5'4\"", 33.24, 34.7, RED, 76, 200)}
      {label('TILTED TO THE BACK SEAT', 36.32, 38.4, PALE, 54, 200)}
      {label('LIKE SOMEONE WAS WATCHING', 38.56, 40.8, RED, 52, 200)}
      {label('NEVER MINE', 51.33, 52.6, PALE, 66, 200)}
      {label('STILL WARM', 52.69, 55.8, RED, 72, 200)}
      {label('KEYS IN MY HAND', 57.37, 60.3, PALE, 60, 200)}

      <Sequence from={F(21.45)} durationInFrames={F(7.4)}>
        <PauseCard title="PAUSE" subtitle="your car just unlocked itself and the door is open in the dark. go outside, or call for help?" durSec={7.4} accent={RED} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 76, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>THE SPARE KEY</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>2:00 A.M.</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit tale
      </div>
    </AbsoluteFill>
  );
};

export default Tale82Keyfob;
