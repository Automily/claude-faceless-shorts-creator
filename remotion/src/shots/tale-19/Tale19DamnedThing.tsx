import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #19: The Damned Thing (Ambrose Bierce, 1893), told by Harker
// Retention rules v2: bright golden field as frame 0; danger in line 1; pause at 21.7s; 65.4s.
// The creature is NEVER drawn — only the oats parting around it.
// =============================================================================
export const compositionConfig = {
  id: 'Tale19DamnedThing',
  durationInSeconds: 65.4,
  fps: 30,
  width: 1080,
  height: 1920,
};

const INK = '#120a06';
const PALE = '#fff4dc';
const GOLD = '#ffcf6b';
const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const GROUND = 1180;

const S = {
  hook: [0, 6.6],
  intro: [6.6, 13.85],
  part: [13.85, 21.6],
  pause: [21.6, 28.3],
  attack: [28.3, 40.5],
  gone: [40.5, 45.8],
  diary: [45.8, 55.1],
  room: [55.1, 61.5],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) =>
  Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// a field of oats; stalks bend away from an invisible body at x = cx (radius rad)
const Field: React.FC<{ f: number; cx?: number; rad?: number; dusk?: number; flat?: number }> = ({ f, cx = -999, rad = 0, dusk = 0, flat = 0 }) => {
  const stalks = [];
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 46; i++) {
      const x = i * 24 + (row % 2) * 12;
      const base = GROUND - 10 + row * 6;
      const h = 220 + row * 40 + ((i * 37) % 50);
      const d = x - cx;
      const push = rad > 0 && Math.abs(d) < rad ? Math.sign(d || 1) * (1 - Math.abs(d) / rad) * 70 : 0;
      const sway = 10 * Math.sin(f * 0.05 + i * 0.4 + row);
      const flatten = flat > 0 && Math.abs(x - 400) < 160 ? flat : 0;
      const tipX = x + sway + push * (1 + flatten);
      const tipY = base - h * (1 - 0.7 * flatten);
      const c = dusk > 0.5 ? '#3a2a1c' : row % 2 ? '#c89a3a' : '#e0b04a';
      stalks.push(<path key={`${row}-${i}`} d={`M ${x} ${base} Q ${x + (tipX - x) * 0.3} ${base - h * 0.5} ${tipX} ${tipY}`} stroke={c} strokeWidth={6} fill="none" opacity={0.95} />);
    }
  }
  return <g>{stalks}</g>;
};

const Man: React.FC<{ x: number; y: number; s?: number; lean?: number; gun?: number; flip?: boolean; fill?: string }> = ({ x, y, s = 1, lean = 0, gun = 0, flip, fill = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${lean})`} fill={fill}>
    <circle cx={0} cy={-300} r={32} />
    <path d="M -40 -322 L 40 -322 L 30 -340 L -30 -340 Z" />
    <path d="M -46 -262 Q 0 -280 46 -262 L 58 -110 L -58 -110 Z" />
    <rect x={-38} y={-112} width={24} height={112} rx={10} />
    <rect x={14} y={-112} width={24} height={112} rx={10} />
    <g transform={`translate(30 -232) rotate(${-90 * gun + 40})`}>
      <rect x={-8} y={0} width={16} height={100} rx={8} />
      <rect x={-4} y={60} width={8} height={180} fill="#2a1a10" />
    </g>
  </g>
);

const Sky: React.FC<{ dusk?: number }> = ({ dusk = 0 }) => (
  <>
    <rect width={1080} height={1920} fill="url(#sunset)" />
    <rect width={1080} height={1920} fill="#1a1430" opacity={0.75 * dusk} />
    <circle cx={760} cy={760} r={130} fill="#fff0c0" opacity={1 - 0.6 * dusk} />
  </>
);

// =============================================================================
const Tale19DamnedThing: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const loopBack = prog(f, F(61.5), F(62.5));
  const hookOp = Math.max(sceneOp(f, S.hook), loopBack);
  const titleOp = Math.max(1 - prog(f, F(5.8), F(6.5)), prog(f, F(63.8), F(65.2)));

  const label = (text: string, at: number, op: number, color = PALE, y = 380, size = 60) => (
    <text x={540} y={y} fill={color} fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={size} textAnchor="middle" opacity={op * prog(f, F(at), F(at) + 5)} style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.8))' }}>
      {text}
    </text>
  );

  const hookX = 1000 - 260 * EASE(prog(f, 0, F(6.6)));
  const partX = 1080 - 440 * EASE(prog(f, F(15.0), F(20.5)));
  const raise = t < 7 ? EASE(prog(f, F(5.0), F(5.6))) : 1;
  const flash = prog(f, F(28.85), F(28.95)) * (1 - prog(f, F(28.95), F(29.4)));
  const fall = EASE(prog(f, F(32.4), F(33.0)));
  const thrash = t > 33 && t < 40 ? Math.sin(f * 1.7) * 18 + Math.sin(f * 0.9) * 10 : 0;
  const lift = t > 35.6 && t < 39 ? Math.abs(Math.sin(f * 0.6)) * 60 : 0;
  const closeUp = 1 - EASE(prog(f, F(40.7), F(41.8)));

  return (
    <AbsoluteFill style={{ background: INK }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="sunset" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6a3a8a" />
            <stop offset="35%" stopColor="#e2704a" />
            <stop offset="60%" stopColor="#ffc46a" />
          </linearGradient>
        </defs>

        {/* ---------- HOOK / LOOP: the golden field, something coming through it ---------- */}
        <g opacity={hookOp}>
          <Sky />
          <Man x={200} y={GROUND} s={0.9} gun={t > 60 ? 1 : raise} />
          <Man x={330} y={GROUND} s={0.85} />
          <Field f={f} cx={t > 60 ? 740 : hookX} rad={110} />
          <rect x={0} y={GROUND} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- I'M HARKER; SOMETHING FOLLOWS HIM ---------- */}
        <g opacity={sceneOp(f, S.intro)}>
          <Sky />
          <Man x={360 + 30 * Math.sin(f * 0.02)} y={GROUND} s={0.95} gun={0.2} />
          <Man x={540 + 30 * Math.sin(f * 0.02)} y={GROUND} s={0.9} flip />
          <Field f={f} />
          {label('MORGAN', 8.1, 1 - prog(f, F(11.9), F(12.0)), PALE, 360, 70)}
          {label('SOMETHING FOLLOWS HIM', 12.0, 1, '#ffe0c0', 360, 56)}
          <rect x={0} y={GROUND} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- THE OATS PART ---------- */}
        <g opacity={sceneOp(f, S.part)}>
          <Sky />
          <Man x={200} y={GROUND} s={0.9} gun={0.6} />
          <Man x={330} y={GROUND} s={0.85} />
          <Field f={f} cx={partX} rad={110} />
          {label('THE OATS PART', 15.0, 1 - prog(f, F(19.5), F(19.6)), PALE, 360, 70)}
          {label('NOTHING THERE', 19.6, 1, '#ff7a5a', 360, 76)}
          <rect x={0} y={GROUND} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- PAUSE ---------- */}
        <g opacity={sceneOp(f, S.pause)}>
          <Sky />
          <Man x={200} y={GROUND} s={0.9} gun={1} />
          <Man x={330} y={GROUND} s={0.85} />
          <Field f={f} cx={640 - 6 * Math.sin(f * 0.1)} rad={110} />
          <rect x={0} y={GROUND} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- THE ATTACK ---------- */}
        <g opacity={sceneOp(f, S.attack)}>
          <Sky dusk={0.2} />
          <g transform={`translate(0 ${-lift})`}>
            <Man x={420} y={GROUND} s={0.95} gun={1 - fall} lean={-80 * fall + thrash} />
          </g>
          <Man x={180} y={GROUND} s={0.85} />
          <Field f={f} cx={t < 32 ? 560 - 120 * prog(f, F(29), F(32)) : 420} rad={t < 32 ? 110 : 160} flat={fall} />
          {label('BOTH BARRELS', 29.2, 1 - prog(f, F(31.3), F(31.4)), PALE, 360, 70)}
          {label('LIKE A RAG DOLL', 35.9, 1 - prog(f, F(37.6), F(37.7)), PALE, 360, 64)}
          {label("I CAN'T SEE IT", 37.7, 1, '#ff7a5a', 360, 72)}
          <rect x={0} y={GROUND} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- IT'S GONE ---------- */}
        <g opacity={sceneOp(f, S.gone)}>
          <Sky dusk={0.85} />
          <Field f={f} cx={420} rad={160 * closeUp} dusk={1} />
          {label("IT'S GONE", 42.5, 1 - prog(f, F(43.5), F(43.6)), PALE, 360, 72)}
          {label("HE DOESN'T GET UP", 43.6, 1, '#ff9a7a', 360, 60)}
          <rect x={0} y={GROUND} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- THE DIARY: COLORS WE CAN'T SEE ---------- */}
        <g opacity={sceneOp(f, S.diary)}>
          <rect width={1080} height={1920} fill="#1c120c" />
          <circle cx={540} cy={760} r={480} fill={GOLD} opacity={0.12} />
          <g transform="translate(180 420) rotate(-3)">
            <rect width={720} height={560} fill="#efe2c4" />
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={`M 50 ${70 + i * 52} Q 200 ${60 + i * 52 + (i % 2) * 8} 360 ${70 + i * 52} T ${620 - (i % 3) * 60} ${70 + i * 52}`} stroke="#4a3a2a" strokeWidth={4} fill="none" opacity={prog(f, F(46.2) + i * 4, F(46.2) + i * 4 + 6)} />
            ))}
          </g>
          {/* the spectrum: what we see, and what we don't */}
          <g opacity={prog(f, F(49.9), F(50.3))}>
            <rect x={120} y={1060} width={130} height={80} fill="#0c0806" stroke="#5a4a3a" strokeWidth={4} />
            {['#d43a3a', '#f08a2a', '#f4d43a', '#4ab44a', '#3a7ad4', '#7a4ad4'].map((c, i) => <rect key={c} x={250 + i * 97} y={1060} width={97} height={80} fill={c} />)}
            <rect x={832} y={1060} width={130} height={80} fill="#0c0806" stroke="#5a4a3a" strokeWidth={4} />
            <text x={185} y={1115} fill="#ff7a5a" fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={52} textAnchor="middle" opacity={prog(f, F(51.9), F(52.2))}>?</text>
            <text x={897} y={1115} fill="#ff7a5a" fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={52} textAnchor="middle" opacity={prog(f, F(51.9), F(52.2))}>?</text>
          </g>
          {label("COLORS WE CAN'T SEE", 50.5, 1, PALE, 320, 56)}
        </g>

        {/* ---------- THE LAST ENTRY: IN THE ROOM ---------- */}
        <g opacity={sceneOp(f, S.room)}>
          <rect width={1080} height={1920} fill="#14100e" />
          <rect x={120} y={340} width={840} height={840} fill="#1c1612" />
          <rect x={620} y={420} width={260} height={340} fill="#2a3048" />
          <rect x={180} y={900} width={380} height={160} fill="#2a1e16" />
          <rect x={180} y={860} width={120} height={60} fill="#3a2e24" />
          {/* the chair, and the air in front of it, shimmering */}
          <rect x={700} y={880} width={150} height={20} fill="#2a1e16" />
          <rect x={700} y={900} width={16} height={180} fill="#2a1e16" />
          <rect x={834} y={900} width={16} height={180} fill="#2a1e16" />
          <rect x={834} y={760} width={16} height={140} fill="#2a1e16" />
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M ${560 + i * 14} ${560 + 6 * Math.sin(f * 0.2 + i)} Q ${600 + i * 10} ${760} ${560 + i * 14} ${1060 + 6 * Math.sin(f * 0.25 + i)}`} stroke="#8a7a9a" strokeWidth={3} fill="none" opacity={0.18 * prog(f, F(58.0), F(58.6))} />
          ))}
          {label('"A COLOR I CAN\'T SEE"', 56.3, 1 - prog(f, F(58.0), F(58.1)), PALE, 260, 54)}
          {label('IN THE ROOM. ALL WEEK.', 58.1, 1, '#ff6a4a', 260, 58)}
        </g>
      </svg>

      <AbsoluteFill style={{ background: '#fff8e0', opacity: flash }} />

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: PALE, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.6)' }}>THE</div>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 108, color: '#3a0e1a', letterSpacing: 3, textShadow: '0 2px 20px rgba(255,220,160,0.6)', marginTop: -16 }}>DAMNED THING</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: PALE, opacity: 0.95, letterSpacing: 8 }}>TOLD BY HARKER</div>
      </div>

      <Sequence from={F(21.69)} durationInFrames={F(6.2)}>
        <PauseCard title="PAUSE" subtitle="the grass moves toward you. nothing's there. run?" durSec={6.2} accent={GOLD} y={300} />
      </Sequence>

      <Captions lines={VO} y={1480} accent={GOLD} />
      <ProgressBar color={GOLD} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#8b8fa5', opacity: 0.7 }}>
        retold from Ambrose Bierce, 1893
      </div>
    </AbsoluteFill>
  );
};

export default Tale19DamnedThing;
