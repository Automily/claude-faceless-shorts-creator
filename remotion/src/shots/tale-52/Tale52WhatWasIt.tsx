import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #52: "What Was It?" (Fitz-James O'Brien, 1859; Harry POV)
// Retention rules v2: lamplit bedroom + dented empty bed at frame 0, danger in line 1, pause at 21.5s, 61.8s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale52WhatWasIt',
  durationInSeconds: 61.8,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const NIGHT = '#08070a';
const GHOST = '#bfe6ff';

const S = {
  hook: [0, 8.4],
  setup: [8.4, 14.5],
  fight: [14.5, 21.3],
  pause: [21.3, 27.5],
  hammond: [27.5, 34.2],
  rope: [34.2, 41.8],
  cast: [41.8, 48.7],
  grave: [48.7, 55.95],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the invisible thing: only a faint shimmer outline, a small crouched body
const Shimmer: React.FC<{ x: number; y: number; s?: number; op: number; f: number }> = ({ x, y, s = 1, op, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op * (0.55 + 0.25 * Math.sin(f * 0.3))}>
    <ellipse cx={0} cy={0} rx={120} ry={90} fill="none" stroke={GHOST} strokeWidth={5} strokeDasharray="14 18" />
    <circle cx={-110} cy={-70} r={56} fill="none" stroke={GHOST} strokeWidth={5} strokeDasharray="12 16" />
  </g>
);

const Bed: React.FC<{ x: number; y: number; dent?: number }> = ({ x, y, dent = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-380} y={-200} width={40} height={330} fill="#6a4226" />
    <rect x={340} y={-120} width={40} height={250} fill="#6a4226" />
    <rect x={-360} y={-40} width={720} height={120} rx={20} fill="#f2ede4" />
    <rect x={-330} y={-80} width={180} height={60} rx={28} fill="#ffffff" />
    {/* dent left by something that isn't there */}
    <ellipse cx={60} cy={-10} rx={170} ry={26} fill="#c8c0b0" opacity={0.8 * dent} />
    <ellipse cx={-200} cy={-56} rx={60} ry={16} fill="#d4ccbc" opacity={0.9 * dent} />
  </g>
);

const Lamp: React.FC<{ x: number; y: number; glow: number }> = ({ x, y, glow }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={0} cy={-40} r={260} fill={AMBER} opacity={0.16 * glow} />
    <rect x={-60} y={60} width={120} height={140} fill="#5a3a22" />
    <rect x={-14} y={-20} width={28} height={90} fill="#c8a050" />
    <path d="M -34 -10 Q 0 -110 34 -10 Z" fill="#fff2c0" opacity={0.6 + 0.4 * glow} />
  </g>
);

// =============================================================================
const Tale52WhatWasIt: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(55.95), F(56.25));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8.45 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.0), F(3.6)), prog(f, F(58.6), F(59.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const flick = 0.85 + 0.15 * Math.sin(f * 0.4) * Math.sin(f * 0.13);
  const gas = prog(f, F(17.7), F(18.4));
  const shake = t > 14.5 && t < 17.6 ? Math.sin(f * 1.7) * 10 : 0;
  const pauseDim = prog(f, F(21.5), F(21.9)) * (1 - prog(f, F(27.0), F(27.4)));
  const pale = prog(f, F(32.0), F(32.7));
  const laugh = t < 30.7 ? 1 : 1 - prog(f, F(30.7), F(31.1));
  const breathe = Math.sin(f * 0.45) * (t > 38.4 ? 14 : 6);
  const pour = prog(f, F(43.4), F(45.0));
  const face = prog(f, F(45.3), F(46.0));
  const mound = prog(f, F(52.5), F(53.4));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: warm lamplit bedroom, the bed dented by nothing */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#f0d9b0" />
          <rect x={0} y={1060} width={1080} height={290} fill="#9a6a42" />
          <rect x={640} y={400} width={300} height={380} fill="#1a2a48" />
          <rect x={640} y={400} width={300} height={380} fill="none" stroke="#7a5a3a" strokeWidth={16} />
          <line x1={790} y1={400} x2={790} y2={780} stroke="#7a5a3a" strokeWidth={10} />
          <Lamp x={190} y={780} glow={flick} />
          <Bed x={560} y={1000} />
          <Shimmer x={600} y={940} s={0.8} op={t < 8.45 && t > 1 ? 1 - prog(f, F(6.0), F(6.6)) : 0} f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the house on Twenty Sixth Street at night */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#0e1220" />
          <circle cx={860} cy={500} r={60} fill="#dfe8f5" opacity={0.85} />
          <rect x={220} y={520} width={640} height={760} fill="#3a2a26" />
          <path d="M 200 530 L 540 400 L 880 530 Z" fill="#2a1e1c" />
          {[[290, 620], [490, 620], [690, 620], [290, 860], [690, 860]].map(([wx, wy], i) => (
            <rect key={i} x={wx} y={wy} width={100} height={160} fill={i === 4 ? AMBER : '#141824'} opacity={i === 4 ? 0.7 * flick : 1} />
          ))}
          <rect x={480} y={1060} width={120} height={220} fill="#1a100c" />
          <rect x={0} y={1280} width={1080} height={70} fill="#2a2a30" />
          <rect x={60} y={1000} width={14} height={280} fill="#4a4e56" />
          <rect x={20} y={980} width={200} height={56} rx={6} fill="#1e5a32" />
          <text x={120} y={1020} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={32} fill="#ffffff">26TH ST</text>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* FIGHT + PAUSE: dark room, my arms locked around nothing; then the gas comes up */}
        <g opacity={Math.max(sceneOp(f, S.fight), sceneOp(f, S.pause))}>
          <rect width={1080} height={1350} fill="#0c0c12" />
          <rect width={1080} height={1350} fill="#3a2a18" opacity={0.7 * gas} />
          <g transform="translate(900 520)">
            <rect x={-8} y={0} width={16} height={120} fill="#8a8e96" />
            <circle cx={0} cy={-10} r={30 + 200 * gas} fill={AMBER} opacity={0.12 + 0.12 * gas} />
            <path d="M -16 0 Q 0 -50 16 0 Z" fill="#9ad0ff" opacity={1 - gas} />
            <path d="M -24 0 Q 0 -80 24 0 Z" fill="#ffe08a" opacity={gas} />
          </g>
          <g transform={`translate(${shake} 0)`}>
            <Shimmer x={540} y={820} s={1.3} op={1 - 0.6 * gas} f={f} />
            {/* my two forearms closing on empty air */}
            <path d="M 60 1350 L 160 1050 Q 300 820 430 800 L 470 860 Q 330 900 260 1080 L 220 1350 Z" fill="#d8b898" />
            <path d="M 1020 1350 L 920 1050 Q 780 820 650 800 L 610 860 Q 750 900 820 1080 L 860 1350 Z" fill="#d8b898" />
            <ellipse cx={450} cy={820} rx={44} ry={36} fill="#caa888" />
            <ellipse cx={630} cy={820} rx={44} ry={36} fill="#caa888" />
          </g>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* HAMMOND: laughing in the doorway, then white */}
        <g opacity={sceneOp(f, S.hammond)}>
          <rect width={1080} height={1350} fill="#2a1e14" />
          <circle cx={540} cy={700} r={460} fill={AMBER} opacity={0.08 * flick} />
          <rect x={300} y={420} width={480} height={930} fill="#1a120c" />
          <path d="M 340 1350 L 380 900 Q 540 830 700 900 L 740 1350 Z" fill="#3a3040" />
          <circle cx={540} cy={760} r={110} fill={pale > 0 ? `rgb(${216 + 30 * pale},${184 + 62 * pale},${152 + 94 * pale})` : '#d8b898'} />
          <path d="M 440 700 Q 540 620 640 700 L 640 670 Q 540 590 440 670 Z" fill="#4a2a1a" />
          <circle cx={500} cy={750} r={10 + 6 * pale} fill="#1a1a1a" />
          <circle cx={580} cy={750} r={10 + 6 * pale} fill="#1a1a1a" />
          <path d="M 490 800 Q 540 860 590 800 Z" fill="#3a1a10" opacity={laugh} />
          <ellipse cx={540} cy={820} rx={22} ry={30} fill="#3a1a10" opacity={1 - laugh} />
          <Shimmer x={820} y={1120} s={0.9} op={prog(f, F(30.7), F(31.2))} f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ROPE: tied to the bed, ropes sinking into empty air, breathing */}
        <g opacity={sceneOp(f, S.rope)}>
          <rect width={1080} height={1350} fill="#14100e" />
          <circle cx={540} cy={800} r={460} fill={AMBER} opacity={0.06 * flick} />
          <Bed x={540} y={1000} dent={1} />
          {[300, 430, 560, 690].map((rx, i) => (
            <path key={rx} d={`M ${rx - 30} 930 Q ${rx} ${990 - 70 - breathe * (i % 2 ? 1 : 0.7)} ${rx + 30} 1080`} stroke="#c8a870" strokeWidth={16} fill="none" strokeLinecap="round" />
          ))}
          {[0, 1, 2].map((i) => {
            const ph = ((f * 0.02 + i / 3) % 1);
            return <circle key={i} cx={260 - ph * 80} cy={900 - ph * 140} r={18 + ph * 30} fill={GHOST} opacity={(t > 38.4 ? 0.35 : 0.15) * (1 - ph)} />;
          })}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CAST: plaster poured over nothing; the mold shows a face */}
        <g opacity={sceneOp(f, S.cast)}>
          <rect width={1080} height={1350} fill="#16140f" />
          <circle cx={540} cy={800} r={460} fill={AMBER} opacity={0.07 * flick} />
          <rect x={160} y={1060} width={760} height={60} fill="#4a2e1a" />
          <g opacity={1 - face}>
            <path d={`M 700 440 L 760 440 L 740 ${520} L 720 520 Z`} fill="#8a8e96" />
            <rect x={722} y={520} width={16} height={480 * pour} fill="#f4f2ec" />
            <ellipse cx={600} cy={1050} rx={260 * pour} ry={70 * pour} fill="#f4f2ec" />
          </g>
          <g opacity={face}>
            <ellipse cx={540} cy={820} rx={260} ry={300} fill="#ece8dc" />
            <ellipse cx={450} cy={760} rx={56} ry={40} fill="#2a261e" />
            <ellipse cx={630} cy={760} rx={56} ry={40} fill="#2a261e" />
            <path d="M 520 820 L 540 900 L 560 820" stroke="#8a8470" strokeWidth={10} fill="none" />
            <path d="M 400 980 Q 540 900 680 980 Q 540 1040 400 980 Z" fill="#2a261e" />
            {[430, 480, 530, 580, 630].map((tx) => <path key={tx} d={`M ${tx} 970 L ${tx + 14} 1000 L ${tx + 28} 970 Z`} fill="#ece8dc" />)}
            <path d="M 300 640 Q 540 560 780 640" stroke="#b8b2a0" strokeWidth={8} fill="none" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* GRAVE: an unmarked mound */}
        <g opacity={sceneOp(f, S.grave)}>
          <rect width={1080} height={1350} fill="#0a0e16" />
          <circle cx={820} cy={540} r={56} fill="#dfe8f5" opacity={0.85} />
          <rect x={0} y={980} width={1080} height={370} fill="#121a14" />
          <g opacity={1 - mound}>
            <Bed x={540} y={1080} dent={1} />
            <Shimmer x={600} y={1020} s={0.8} op={0.6 * (1 - prog(f, F(51.4), F(52.0)))} f={f} />
          </g>
          <g opacity={mound}>
            <path d="M 260 1120 Q 540 940 820 1120 Z" fill="#3a2e20" />
            <rect x={520} y={880} width={40} height={200} fill="#5a4a36" />
            <rect x={460} y={930} width={160} height={36} fill="#5a4a36" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(2.7), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#ffffff', textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>HANDS ON MY THROAT</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(6.2), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: '#c0141a', textShadow: '0 0 18px rgba(255,255,255,0.9)' }}>NOTHING THERE</div>
        </>
      ) : null}

      {/* labels */}
      {label('THE HAUNTED HOUSE', 9.4, 12.0, AMBER, 62)}
      {label('NOBODY BELIEVED', 12.1, 14.4, PALE, 62)}
      {label('I FOUGHT IT', 14.6, 16.1, RED, 66)}
      {label('COLD, DAMP SKIN', 16.2, 17.6, PALE, 62)}
      {label('THE GASLIGHT', 17.7, 19.1, AMBER, 62)}
      {label('MY HANDS HELD NOTHING', 19.2, 21.2, RED, 56)}
      {label('HAMMOND', 28.3, 29.9, AMBER, 66)}
      {label('LAUGHING', 29.9, 30.7, PALE, 62)}
      {label('UNTIL HE TOUCHED IT', 30.7, 32.0, RED, 58)}
      {label('HE WENT WHITE', 32.05, 34.0, PALE, 62)}
      {label('TIED TO THE BED', 34.3, 35.7, AMBER, 62)}
      {label('ROPES SINK INTO AIR', 35.8, 38.3, PALE, 58)}
      {label('IT WAS PANTING', 38.4, 41.6, RED, 62)}
      {label('PUT TO SLEEP', 41.9, 43.4, PALE, 62)}
      {label('PLASTER', 43.5, 45.2, AMBER, 70)}
      {label('A FACE', 45.35, 46.9, PALE, 72)}
      {label('HIDEOUS', 46.9, 48.6, RED, 76)}
      {label('IT WOULD NOT EAT', 48.8, 50.2, PALE, 62)}
      {label('TWO WEEKS. STILL.', 50.25, 52.4, AMBER, 60)}
      {label('NO ONE EVER SAW IT', 52.5, 55.8, RED, 58)}

      <Sequence from={F(21.5)} durationInFrames={F(5.8)}>
        <PauseCard title="PAUSE" subtitle="you're holding something you can't see. it's breathing. do you let go?" durSec={5.8} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>WHAT WAS IT?</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>O'BRIEN · 1859</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        after Fitz-James O'Brien · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale52WhatWasIt;
