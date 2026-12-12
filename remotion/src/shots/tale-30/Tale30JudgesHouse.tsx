import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #30: "The Judge's House" (Bram Stoker, 1891), Malcolmson POV
// Retention rules v2: firelit study + rat in the oak chair as frame 0, danger in line 1, pause at 22.0s, 62.2s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale30JudgesHouse',
  durationInSeconds: 62.2,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const INK = '#07050a';
const PALE = '#f4ecdc';
const FIRE = '#ffb055';
const RED = '#ff3b30';
const WOOD = '#3a2416';

const on = (f: number, a: number, b: number, fade = 6) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Rat: React.FC<{ x: number; y: number; s: number; op: number; rot?: number }> = ({ x, y, s, op, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={0} rx={70} ry={40} fill="#120c0a" />
    <ellipse cx={62} cy={-12} rx={34} ry={24} fill="#120c0a" />
    <circle cx={60} cy={-36} r={12} fill="#120c0a" />
    <circle cx={80} cy={-16} r={6} fill={RED} />
    <circle cx={80} cy={-16} r={16} fill={RED} opacity={0.35} />
    <path d="M -66 10 Q -130 30 -150 -10" stroke="#120c0a" strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);

const Judge: React.FC<{ x: number; y: number; s: number; op: number; eyes?: number }> = ({ x, y, s, op, eyes = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -110 220 L -80 40 Q 0 10 80 40 L 110 220 Z" fill="#0a0608" />
    <rect x={-22} y={30} width={44} height={60} fill="#e8e0cc" />
    <path d="M -70 -20 Q -80 -90 0 -96 Q 80 -90 70 -20 Q 76 30 50 50 L -50 50 Q -76 30 -70 -20 Z" fill="#d8d0c0" />
    <ellipse cx={0} cy={-20} rx={44} ry={54} fill="#c8b8a0" />
    <circle cx={-16} cy={-28} r={5} fill={eyes > 0.5 ? RED : '#1a120c'} />
    <circle cx={16} cy={-28} r={5} fill={eyes > 0.5 ? RED : '#1a120c'} />
    <circle cx={0} cy={-28} r={40} fill={RED} opacity={0.25 * eyes} />
    <path d="M -16 8 Q 0 2 16 8" stroke="#5a3a2a" strokeWidth={4} fill="none" />
  </g>
);

// =============================================================================
const Tale30JudgesHouse: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(54.3), F(54.6));
  const loopState = Math.max(early, loopIn);

  const flicker = 0.85 + 0.15 * Math.sin(f * 0.37) * Math.sin(f * 0.13);
  const fireGlow = loopState > 0.5 ? 1 : flicker;

  const portraitJudge = Math.max(on(f, 0.7, 6.05), on(f, 7.3, 41.6)) * (1 - loopState);
  const ratChair = Math.max(loopState, on(f, 0.5, 7.2), on(f, 17.05, 32.1));
  const climb = EASE(prog(f, F(33.4), F(37.2)));
  const ratRope = on(f, 33.2, 37.6);
  const judgeChair = on(f, 43.35, 54.3) * (1 - loopIn);
  const judgeEyes = prog(f, F(45.7), F(46.0));
  const noose = on(f, 49.15, 54.3);
  const ringing = t > 52.3 && t < 54.4 ? Math.sin(f * 1.4) * 18 : 0;
  const lamp = on(f, 38.8, 43.2);
  const bookA = prog(f, F(29.7), F(30.2));
  const bookB = prog(f, F(31.65), F(32.15));
  const dim = prog(f, F(21.95), F(22.3)) * (1 - prog(f, F(27.0), F(27.3)));
  const titleOp = Math.max(1 - prog(f, F(4.4), F(5.0)), prog(f, F(60.6), F(61.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 60) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 250, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* the room */}
        <rect width={1080} height={1350} fill={WOOD} />
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={i * 130} y1={0} x2={i * 130} y2={1350} stroke="#2a180e" strokeWidth={6} />
        ))}
        <circle cx={220} cy={1080} r={560} fill={FIRE} opacity={0.32 * fireGlow} />
        <circle cx={220} cy={1080} r={300} fill={FIRE} opacity={0.3 * fireGlow} />
        <rect x={0} y={1290} width={1080} height={60} fill="#22140c" />

        {/* fireplace */}
        <rect x={50} y={820} width={340} height={470} fill="#1a100a" stroke="#5a3a26" strokeWidth={18} />
        <path d={`M 120 1280 Q 160 ${1120 - 30 * fireGlow} 200 1180 Q 220 ${1060 - 40 * fireGlow} 250 1180 Q 290 ${1110 - 30 * fireGlow} 320 1280 Z`} fill={FIRE} />
        <path d="M 160 1280 Q 210 1180 260 1280 Z" fill="#ffe2a0" />

        {/* the portrait */}
        <rect x={380} y={360} width={320} height={380} fill="#8a6428" />
        <rect x={400} y={380} width={280} height={340} fill="#120c08" />
        <Judge x={540} y={520} s={0.9} op={portraitJudge} />
        <circle cx={540} cy={550} r={200} fill="#ffd8a0" opacity={0.28 * lamp} />
        <text x={540} y={560} textAnchor="middle" fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={36} fill="#c8a880" opacity={lamp * prog(f, F(41.6), F(42.0))}>EMPTY</text>

        {/* the oak chair */}
        <g>
          <rect x={590} y={780} width={240} height={260} rx={20} fill="#4a2c18" stroke="#2a180c" strokeWidth={10} />
          <rect x={570} y={1030} width={280} height={50} fill="#4a2c18" stroke="#2a180c" strokeWidth={10} />
          <rect x={585} y={1080} width={22} height={210} fill="#2a180c" />
          <rect x={815} y={1080} width={22} height={210} fill="#2a180c" />
        </g>
        <Rat x={690} y={990} s={1.45} op={ratChair} />
        <Judge x={710} y={860} s={1.5} op={judgeChair} eyes={judgeEyes} />

        {/* the bell rope */}
        <g transform={`rotate(${ringing * 0.2} 960 0)`}>
          <line x1={960} y1={0} x2={960} y2={noose > 0.5 ? 820 : 1150} stroke="#b89a6a" strokeWidth={14} />
          <circle cx={960} cy={880} r={58} fill="none" stroke="#b89a6a" strokeWidth={14} opacity={noose} />
          <Rat x={960} y={1100 - 900 * climb} s={0.85} op={ratRope} rot={-90} />
        </g>

        {/* thrown books */}
        <rect x={200 + 450 * bookA} y={1240 - 260 * bookA} width={80} height={56} fill="#6a3a2a" opacity={bookA > 0 && bookA < 1 ? 1 : 0} transform={`rotate(${bookA * 360} ${240 + 450 * bookA} ${1268 - 260 * bookA})`} />
        <g opacity={bookB > 0 && bookB < 1 ? 1 : 0} transform={`translate(${200 + 450 * bookB} ${1240 - 260 * bookB})`}>
          <rect x={0} y={0} width={90} height={66} fill="#1a1a2a" stroke="#c8a060" strokeWidth={4} />
          <path d="M 45 12 L 45 54 M 30 26 L 60 26" stroke="#c8a060" strokeWidth={6} />
        </g>

        {/* the bell's sound */}
        {t > 52.3 && t < 54.4
          ? [0, 1, 2].map((i) => (
              <circle key={i} cx={960} cy={60} r={60 + ((f * 6 + i * 50) % 160)} fill="none" stroke={FIRE} strokeWidth={6} opacity={0.6 - ((f * 6 + i * 50) % 160) / 280} />
            ))
          : null}

        <rect x={0} y={0} width={1080} height={1350} fill="#000" opacity={0.5 * dim} />
        <rect x={0} y={1350} width={1080} height={570} fill={INK} />
      </svg>

      {/* labels */}
      {label("THE JUDGE'S HOUSE", 10.3, 12.6, PALE, 64)}
      {label('HE SENT PEOPLE TO THE GALLOWS', 12.6, 15.6, '#ffb0a0', 50)}
      {label('HATEFUL EYES', 20.3, 21.9, RED, 74)}
      {label('ONLY THE BIBLE', 31.7, 33.1, PALE, 66)}
      {label('UP THE BELL ROPE', 34.4, 37.6, PALE, 62)}
      {label('THE FRAME WAS EMPTY', 41.6, 43.1, PALE, 60)}
      {label("THE RAT'S EYES", 45.7, 47.1, RED, 74)}
      {label('A NOOSE', 49.5, 50.8, '#ffb0a0', 80)}
      {label('THE BELL IS RINGING', 52.3, 54.3, FIRE, 64)}

      <Sequence from={F(22.03)} durationInFrames={F(5.2)}>
        <PauseCard title="PAUSE" subtitle="a rat in a hanging judge's chair. stay the night?" durSec={5.2} accent={FIRE} y={250} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: PALE, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>THE</div>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 96, color: '#ffd68a', letterSpacing: 2, textShadow: '0 4px 30px rgba(0,0,0,0.8)', marginTop: -16 }}>JUDGE'S HOUSE</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: PALE, opacity: 0.9, letterSpacing: 8 }}>TOLD BY MALCOLMSON</div>
      </div>

      <Captions lines={VO} y={1480} accent={FIRE} />
      <ProgressBar color={FIRE} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#a08a70', opacity: 0.7 }}>
        retold from Bram Stoker, 1891
      </div>
    </AbsoluteFill>
  );
};

export default Tale30JudgesHouse;
