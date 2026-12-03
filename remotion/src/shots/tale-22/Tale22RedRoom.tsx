import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #22: The Red Room (H. G. Wells, 1896), told by the narrator
// Retention rules v2: blazing candlelit red room as frame 0; danger in line 1; pause at 16.8s; 66.2s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale22RedRoom',
  durationInSeconds: 66.2,
  fps: 30,
  width: 1080,
  height: 1920,
};

const INK = '#0a0406';
const PALE = '#fff0e0';
const FLAME = '#ffcf6b';
const F = (s: number) => Math.round(s * 30);
const FLOOR = 1180;

// 17 candles around the room
const CANDLES: [number, number][] = [
  [150, 560], [250, 560], [830, 560], [930, 560], // wall sconces
  [380, 820], [460, 805], [540, 800], [620, 805], [700, 820], // mantel
  [120, 980], [210, 1000], // alcove (left)
  [880, 980], [960, 1000], // table (right)
  [330, 1100], [750, 1100], // floor stands
  [80, 760], [1000, 760], // far corners
];
// the order they go out in the long sequence
const OUT_ORDER = [10, 3, 15, 0, 12, 7, 1, 14, 5, 16, 2, 11, 8, 13, 4, 9, 6];

const S = {
  hook: [0, 5.75],
  bet: [5.75, 16.7],
  pause: [16.7, 22.8],
  room: [22.8, 51.85],
  morning: [51.85, 62.6],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) =>
  Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// how many candles are out at time t during the room scene
const outCount = (t: number) => {
  if (t < 28.5) return 0;
  if (t < 30.0) return 1; // alcove goes out
  if (t < 31.05) return 0; // relit
  if (t < 32.15) return 1; // another goes out
  if (t < 34.9) return 3; // two at once
  if (t < 41.0) return Math.min(16, 3 + Math.floor((t - 34.9) * 2.1)); // faster and faster
  if (t < 43.95) return 16;
  return 17;
};

const Room: React.FC<{ f: number; lit: (i: number) => number; fire: number; dark: number }> = ({ f, lit, fire, dark }) => (
  <g>
    <rect width={1080} height={1920} fill="#8a1a1e" />
    {/* wainscot + panels */}
    <rect y={860} width={1080} height={320} fill="#5a0e12" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={40 + i * 270} y={360} width={200} height={380} fill="none" stroke="#6a1216" strokeWidth={10} />)}
    {/* alcove arch (left) */}
    <path d="M 40 1180 L 40 900 Q 165 760 290 900 L 290 1180 Z" fill="#3a080a" />
    {/* fireplace */}
    <rect x={340} y={830} width={400} height={350} fill="#2a0a0a" />
    <rect x={320} y={820} width={440} height={30} fill="#4a1a14" />
    <ellipse cx={540} cy={1140} rx={140 * fire} ry={60 * fire} fill="#ff8a3a" opacity={0.9 * fire} />
    <ellipse cx={540} cy={1150} rx={80 * fire} ry={30 * fire} fill="#ffd27a" opacity={fire} />
    {/* mirror (right) */}
    <rect x={820} y={640} width={160} height={200} rx={10} fill="#2a1418" stroke="#c89a4a" strokeWidth={8} />
    {/* candles */}
    {CANDLES.map(([x, y], i) => {
      const L = lit(i);
      const flick = 0.85 + 0.15 * Math.sin(f * 0.9 + i * 1.7);
      return (
        <g key={i}>
          <rect x={x - 7} y={y} width={14} height={46} fill="#efe2c4" />
          {L > 0.01 ? (
            <>
              <circle cx={x} cy={y - 14} r={60} fill={FLAME} opacity={0.14 * L * flick} />
              <ellipse cx={x} cy={y - 14} rx={8} ry={16 * flick} fill={FLAME} opacity={L} />
            </>
          ) : (
            <path d={`M ${x} ${y - 4} q 6 -20 -2 -40 q -6 -20 4 -40`} stroke="#8a7a7a" strokeWidth={3} fill="none" opacity={0.35} />
          )}
        </g>
      );
    })}
    {/* the dark, creeping in */}
    <rect width={1080} height={1920} fill={INK} opacity={dark} />
  </g>
);

// =============================================================================
const Tale22RedRoom: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const loopBack = prog(f, F(62.6), F(63.6));
  const hookOp = Math.max(sceneOp(f, S.hook), loopBack);
  const titleOp = Math.max(1 - prog(f, F(5.0), F(5.7)), prog(f, F(64.6), F(66.0)));

  const label = (text: string, at: number, op: number, color = PALE, y = 340, size = 60) => (
    <text x={540} y={y} fill={color} fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={size} textAnchor="middle" opacity={op * prog(f, F(at), F(at) + 5)} style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.9))' }}>
      {text}
    </text>
  );

  // hook: three go out while the line plays; loop: all lit again
  const hookOut = t > 60 ? 0 : (t > 2.2 ? 1 : 0) + (t > 2.9 ? 1 : 0) + (t > 3.2 ? 1 : 0);
  const hookLit = (i: number) => (OUT_ORDER.indexOf(i) < hookOut ? 0 : 1);

  // room scene: lighting up, then going out
  const lightUp = Math.floor(17 * prog(f, F(23.3), F(24.6)));
  const outs = outCount(t);
  const roomLit = (i: number) => {
    if (t < 23.3) return 0;
    if (OUT_ORDER.indexOf(i) >= 17 - lightUp && t < 24.6) return 0; // still lighting
    if (t < 28.5) return 1;
    if (t >= 30.0 && t < 31.05) return 1;
    return OUT_ORDER.indexOf(i) < outs ? 0 : 1;
  };
  const roomFire = 1 - prog(f, F(41.9), F(42.4));
  const roomDark = Math.min(0.92, (outs / 17) * 0.8 + 0.12 * (1 - roomFire));
  const lunge = prog(f, F(45.6), F(46.4));
  const hit = prog(f, F(48.55), F(48.65)) * (1 - prog(f, F(48.65), F(49.3)));
  const blank = prog(f, F(49.8), F(50.3));
  const match = t > 35 && t < 40.8 ? (Math.sin(f * 1.3) > 0.4 ? 1 : 0) : 0;

  return (
    <AbsoluteFill style={{ background: INK }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* ---------- HOOK / LOOP: the blazing red room ---------- */}
        <g opacity={hookOp}>
          <Room f={f} lit={hookLit} fire={1} dark={hookOut * 0.05} />
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- THE BET; THE CARETAKERS ---------- */}
        <g opacity={sceneOp(f, S.bet)}>
          <rect width={1080} height={1920} fill="#2a1414" />
          {/* stairway up into the dark */}
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={560 + i * 50} y={1120 - i * 70} width={460} height={70} fill="#1a0c0c" stroke="#3a1a1a" strokeWidth={4} />)}
          {/* the three old caretakers, by the fire */}
          <circle cx={230} cy={900} r={260} fill={FLAME} opacity={0.18} />
          {[110, 240, 370].map((x, i) => (
            <g key={x} transform={`translate(${x} ${FLOOR}) scale(${0.9 + (i % 2) * 0.1})`} fill="#0e0606">
              <circle cx={0} cy={-260} r={30} />
              <path d={`M -46 -230 Q 0 -${250 - i * 6} 46 -230 L 60 0 L -60 0 Z`} />
            </g>
          ))}
          {/* the candle I carry, going up */}
          <g transform={`translate(${620 + 300 * prog(f, F(14.4), F(16.7))} ${1060 - 420 * prog(f, F(14.4), F(16.7))})`}>
            <circle r={60} fill={FLAME} opacity={0.25} />
            <ellipse cy={-6} rx={7} ry={14} fill={FLAME} />
          </g>
          {label("I DON'T BELIEVE IN GHOSTS", 6.2, 1 - prog(f, F(11.2), F(11.3)), PALE, 340, 52)}
          {label('"YOUR OWN CHOOSING"', 12.8, 1, FLAME, 340, 60)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- PAUSE: the closed red door ---------- */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect width={1080} height={1920} fill="#1a0a0a" />
          <rect x={330} y={420} width={420} height={760} fill="#7a1418" stroke="#3a0a0a" strokeWidth={18} />
          <circle cx={700} cy={820} r={16} fill="#c89a4a" />
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- THE RED ROOM: lighting, then losing the candles ---------- */}
        <g opacity={sceneOp(f, S.room)}>
          <Room f={f} lit={roomLit} fire={roomFire} dark={t < 23.3 ? 0.85 : roomDark} />
          {/* the match in my shaking hand */}
          {match ? <circle cx={540 + 200 * Math.sin(f * 0.37)} cy={900 + 80 * Math.cos(f * 0.29)} r={30} fill={FLAME} opacity={0.9} /> : null}
          {/* something in the dark */}
          <g opacity={lunge * (1 - prog(f, F(48.6), F(48.7)))}>
            <ellipse cx={540} cy={900} rx={200 + 500 * lunge} ry={300 + 600 * lunge} fill="#200406" opacity={0.85} />
          </g>
          {label('SEVENTEEN CANDLES', 23.4, 1 - prog(f, F(26.9), F(27.0)), FLAME, 300, 62)}
          {label('ONE GOES OUT', 28.4, 1 - prog(f, F(31.4), F(31.5)), PALE, 300, 62)}
          {label('TWO AT ONCE', 31.8, 1 - prog(f, F(34.8), F(34.9)), PALE, 300, 62)}
          {label('FASTER', 39.6, 1 - prog(f, F(42.8), F(42.9)), '#ff8a6a', 300, 80)}
          {label('THE LAST ONE', 43.0, 1 - prog(f, F(45.5), F(45.6)), PALE, 300, 62)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
          <rect width={1080} height={1920} fill="#fff0e0" opacity={hit} />
          <rect width={1080} height={1920} fill="#000" opacity={blank} />
        </g>

        {/* ---------- MORNING: FEAR ---------- */}
        <g opacity={sceneOp(f, S.morning)}>
          <rect width={1080} height={1920} fill="#c8b8a8" />
          <rect x={620} y={360} width={300} height={400} fill="#eef2f4" />
          <path d="M 770 360 L 770 760 M 620 560 L 920 560" stroke="#6a5a4a" strokeWidth={10} />
          {/* me, bandaged, in bed */}
          <rect x={100} y={940} width={560} height={160} fill="#6a5040" />
          <rect x={100} y={900} width={560} height={60} fill="#eae4da" />
          <circle cx={180} cy={880} r={44} fill="#2a2420" />
          <path d="M 140 860 L 220 860" stroke="#f4f0ea" strokeWidth={18} />
          {/* the caretakers */}
          {[760, 880].map((x) => (
            <g key={x} transform={`translate(${x} ${FLOOR})`} fill="#3a2a24">
              <circle cx={0} cy={-260} r={30} />
              <path d="M -46 -230 Q 0 -250 46 -230 L 60 0 L -60 0 Z" />
            </g>
          ))}
          {label('"WHAT HAUNTS THE RED ROOM?"', 53.9, 1 - prog(f, F(57.7), F(57.8)), '#2a1a14', 300, 48)}
          {label('FEAR.', 57.8, 1, '#8a1a1e', 320, 120)}
          {label("IT'S STILL IN THERE", 60.7, 1, '#3a1a14', 440, 52)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill="#2a2420" />
        </g>
      </svg>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: PALE, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>THE</div>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 124, color: FLAME, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.9)', marginTop: -16 }}>RED ROOM</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: PALE, opacity: 0.9, letterSpacing: 8 }}>ONE NIGHT · SEVENTEEN CANDLES</div>
      </div>

      <Sequence from={F(16.76)} durationInFrames={F(5.6)}>
        <PauseCard title="PAUSE" subtitle="three old people won't go near it. open the door?" durSec={5.6} accent={FLAME} y={300} />
      </Sequence>

      <Captions lines={VO} y={1480} accent={FLAME} />
      <ProgressBar color={FLAME} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#8b8fa5', opacity: 0.7 }}>
        retold from H. G. Wells, 1896
      </div>
    </AbsoluteFill>
  );
};

export default Tale22RedRoom;
