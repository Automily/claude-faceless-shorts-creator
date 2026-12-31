import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #73: Spring-heeled Jack (Jane Alsop's account, Bow, London, Feb 1838)
// Retention rules v2: lamplit house + cloaked man at the gate at frame 0, danger in line 1, pause at 21.77s, 65.0s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale73Jack',
  durationInSeconds: 65.0,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const BLUE = '#5ac8ff';
const RED = '#ff3a2a';
const GOLD = '#ffcc66';
const PALE = '#eef0f4';
const NIGHT = '#07080c';

const S = {
  hook: [0, 7.2],
  setup: [7.2, 14.7],
  odd: [14.7, 27.4],
  fire: [27.4, 36.0],
  claw: [36.0, 44.0],
  gone: [44.0, 49.7],
  end: [49.7, 58.4],
  loop: [58.4, 65.0],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// tall cloaked figure with a top/helmet, optional flame + red eyes
const Jack: React.FC<{ x: number; y: number; s?: number; flame?: number; eyes?: number; cloak?: number; f: number }> = ({ x, y, s = 1, flame = 0, eyes = 0, cloak = 1, f }) => {
  const fl = 1 + Math.sin(f * 0.8) * 0.12;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* body suit */}
      <path d="M -60 -300 L 60 -300 L 80 0 L 30 0 L 18 -120 L -18 -120 L -30 0 L -80 0 Z" fill="#d8dce4" />
      {/* cloak */}
      <path d="M -70 -320 Q -150 -150 -130 0 L 130 0 Q 150 -150 70 -320 Z" fill="#14121a" opacity={cloak} />
      <ellipse cx={0} cy={-360} rx={56} ry={62} fill="#1a1820" />
      <path d="M -60 -400 L 60 -400 L 50 -460 L -50 -460 Z" fill="#1a1820" />
      <circle cx={-20} cy={-366} r={10} fill={RED} opacity={eyes} />
      <circle cx={20} cy={-366} r={10} fill={RED} opacity={eyes} />
      <circle cx={-20} cy={-366} r={28} fill={RED} opacity={eyes * 0.3} />
      <circle cx={20} cy={-366} r={28} fill={RED} opacity={eyes * 0.3} />
      <g opacity={flame} transform={`translate(40 -330) scale(${fl})`}>
        <path d="M 0 0 Q 120 -50 260 -10 Q 140 10 260 50 Q 120 40 0 20 Z" fill={BLUE} opacity={0.85} />
        <path d="M 0 4 Q 90 -20 180 0 Q 90 20 0 16 Z" fill="#ffffff" />
      </g>
    </g>
  );
};

const Gate: React.FC<{ x: number; y: number; c?: string }> = ({ x, y, c = '#1a1a20' }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-10} y={-280} width={30} height={280} fill={c} />
    <rect x={300} y={-280} width={30} height={280} fill={c} />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={30 + i * 30} y={-240} width={8} height={240} fill={c} />)}
    <rect x={20} y={-230} width={280} height={10} fill={c} />
    <rect x={20} y={-60} width={280} height={10} fill={c} />
  </g>
);

// =============================================================================
const Tale73Jack: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(62.9), F(63.2));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.25 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(63.0), F(63.9)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 200) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(21.77), F(22.05)) * (1 - prog(f, F(27.1), F(27.4)));
  const leap = prog(f, F(11.8), F(13.6));
  const ring = t > 16.0 && t < 17.2 ? Math.sin(f * 1.4) * 14 : 0;
  const cloakOff = 1 - prog(f, F(29.4), F(30.0));
  const flame = prog(f, F(30.75), F(31.1));
  const eyes = prog(f, F(33.45), F(33.8));
  const tear = prog(f, F(39.0), F(39.6));
  const pull = prog(f, F(41.75), F(42.8));
  const jump = prog(f, F(44.5), F(46.2));
  const bell = t > 53.5 && t < 55.2 ? Math.sin(f * 1.4) * 16 : 0;
  const snuff = prog(f, F(59.2), F(59.7));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: lamplit cottage, cloaked man at the gate, blue flame */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#7a8ab8" />
          <rect x={0} y={0} width={1080} height={400} fill="#9aa8d0" />
          <rect x={120} y={330} width={840} height={700} fill="#e8dcc0" />
          <path d="M 90 340 L 540 120 L 990 340 Z" fill="#6a4a3a" />
          <rect x={460} y={700} width={160} height={330} fill="#5a3a24" />
          <rect x={200} y={480} width={170} height={160} fill={GOLD} stroke="#5a3a24" strokeWidth={12} />
          <rect x={710} y={480} width={170} height={160} fill={GOLD} stroke="#5a3a24" strokeWidth={12} />
          <rect x={0} y={1030} width={1080} height={320} fill="#4a4a52" />
          <Gate x={300} y={1080} />
          <Jack x={760} y={1060} s={0.78} f={f} flame={hk(5.16)} eyes={hk(5.16)} />
          <g transform="translate(150 1080)">
            <rect x={-8} y={-420} width={16} height={420} fill="#1a1a20" />
            <rect x={-30} y={-480} width={60} height={70} fill={GOLD} stroke="#1a1a20" strokeWidth={6} />
            <circle cx={0} cy={-445} r={110} fill={GOLD} opacity={0.18} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: newspaper + a figure leaping across the rooftops */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#1a1e30" />
          <circle cx={820} cy={300} r={80} fill="#e8e4d0" />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 190} y={900 - (i % 3) * 60} width={180} height={500} fill="#0c0e18" />)}
          {[0, 1, 2].map((i) => <rect key={i} x={60 + i * 380} y={820 - (i % 2) * 80} width={30} height={90} fill="#0c0e18" />)}
          <g transform={`translate(${120 + leap * 780} ${800 - Math.sin(leap * Math.PI) * 360})`}>
            <Jack x={0} y={0} s={0.32} f={f} cloak={1} />
          </g>
          <g opacity={prog(f, F(9.3), F(9.7)) * (1 - prog(f, F(11.4), F(11.8)))}>
            <rect x={140} y={330} width={800} height={520} fill="#e8e0cc" transform="rotate(-4 540 590)" />
            <text x={540} y={450} textAnchor="middle" fontFamily="serif" fontWeight={900} fontSize={46} fill="#1a1a1a" transform="rotate(-4 540 590)">THE LONDON PRESS</text>
            <text x={540} y={560} textAnchor="middle" fontFamily="serif" fontWeight={900} fontSize={60} fill="#1a1a1a" transform="rotate(-4 540 590)">SPRING-HEELED</text>
            <text x={540} y={640} textAnchor="middle" fontFamily="serif" fontWeight={900} fontSize={60} fill="#1a1a1a" transform="rotate(-4 540 590)">JACK AGAIN</text>
            {[0, 1, 2, 3].map((i) => <rect key={i} x={200} y={690 + i * 34} width={680} height={12} fill="#8a8476" transform="rotate(-4 540 590)" />)}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: night, the gate, a cloaked man calling for a light */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#0e1018" />
          <rect x={0} y={1000} width={1080} height={350} fill="#1a1a22" />
          <circle cx={540} cy={820} r={420} fill={GOLD} opacity={0.16} />
          <circle cx={540} cy={820} r={260} fill={GOLD} opacity={0.14} />
          <g transform={`translate(860 620) rotate(${ring})`}>
            <line x1={0} y1={-80} x2={0} y2={0} stroke="#6a6a70" strokeWidth={6} />
            <path d="M -40 60 Q -40 0 0 0 Q 40 0 40 60 Z" fill="#b8963a" />
          </g>
          <Jack x={540} y={1250} s={0.95} f={f} cloak={1} />
          <Gate x={380} y={1300} c="#2a2a34" />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* FIRE: candle, cloak off, blue flame, red eyes */}
        <g opacity={sceneOp(f, S.fire)}>
          <rect width={1080} height={1350} fill="#0a0b12" />
          <Jack x={560} y={1500} s={1.9} f={f} cloak={cloakOff} flame={flame} eyes={eyes} />
          <g transform="translate(160 1180)">
            <rect x={-16} y={0} width={32} height={140} fill="#efe6d0" />
            <ellipse cx={0} cy={-22} rx={14} ry={28} fill={GOLD} />
            <circle cx={0} cy={-22} r={90} fill={GOLD} opacity={0.15} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CLAW: metal claws tearing, a door, the sister's hand pulling her back */}
        <g opacity={sceneOp(f, S.claw)}>
          <rect width={1080} height={1350} fill="#14121a" />
          <rect x={60} y={260} width={360} height={1090} fill={GOLD} opacity={0.75} />
          <rect x={420} y={260} width={40} height={1090} fill="#5a3a24" />
          <g transform={`translate(${880 - tear * 140} 560)`}>
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M 0 ${i * 50} L -220 ${i * 50 + 30} L -250 ${i * 50 + 50}`} stroke="#b8c0cc" strokeWidth={16} fill="none" strokeLinecap="round" />)}
            <ellipse cx={30} cy={80} rx={70} ry={110} fill="#d8dce4" />
          </g>
          <g opacity={tear}>
            {[0, 1, 2].map((i) => <line key={i} x1={520 + i * 40} y1={900} x2={560 + i * 40} y2={1160} stroke="#fff" strokeWidth={5} opacity={0.6} />)}
          </g>
          <g transform={`translate(${-80 + pull * 160} 900)`} opacity={prog(f, F(41.2), F(41.6))}>
            <rect x={0} y={-30} width={260} height={60} rx={30} fill="#e8c8a8" />
            <circle cx={260} cy={0} r={44} fill="#e8c8a8" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* GONE: leaping the wall against the moon */}
        <g opacity={sceneOp(f, S.gone)}>
          <rect width={1080} height={1350} fill="#1a1e30" />
          <circle cx={540} cy={520} r={220} fill="#e8e4d0" />
          <rect x={0} y={1000} width={1080} height={350} fill="#0c0e18" />
          <rect x={0} y={920} width={1080} height={80} fill="#2a2a34" />
          <g transform={`translate(${260 + jump * 520} ${1000 - Math.sin(jump * Math.PI) * 520})`} opacity={1 - prog(f, F(46.6), F(47.2))}>
            <Jack x={0} y={0} s={0.55} f={f} cloak={0} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: old now, a window; the gate bell rings near nine */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#0c0d14" />
          <rect x={240} y={260} width={600} height={640} fill="#1a2238" stroke="#3a2a1a" strokeWidth={20} />
          <line x1={540} y1={260} x2={540} y2={900} stroke="#3a2a1a" strokeWidth={14} />
          <line x1={240} y1={580} x2={840} y2={580} stroke="#3a2a1a" strokeWidth={14} />
          <g transform={`translate(700 520) rotate(${bell})`}>
            <line x1={0} y1={-60} x2={0} y2={0} stroke="#6a6a70" strokeWidth={5} />
            <path d="M -30 46 Q -30 0 0 0 Q 30 0 30 46 Z" fill="#b8963a" />
          </g>
          <g transform="translate(540 1350)">
            <path d="M -200 0 Q -200 -260 0 -280 Q 200 -260 200 0 Z" fill="#2a2a34" />
            <circle cx={0} cy={-330} r={90} fill="#3a3a44" />
            <path d="M -95 -330 Q -100 -440 0 -440 Q 100 -440 95 -330 Q 60 -400 0 -400 Q -60 -400 -95 -330 Z" fill="#c8c8cc" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: the candle, snuffed */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <rect width={1080} height={1350} fill="#0a0b12" />
          <g transform="translate(540 1000)">
            <rect x={-30} y={0} width={60} height={260} fill="#efe6d0" />
            <ellipse cx={0} cy={-40} rx={24 * (1 - snuff)} ry={50 * (1 - snuff)} fill={GOLD} />
            <circle cx={0} cy={-40} r={180} fill={GOLD} opacity={0.14 * (1 - snuff)} />
            <path d="M 0 -20 Q -30 -120 10 -220 Q 40 -300 0 -380" stroke="#8a8a90" strokeWidth={8} fill="none" opacity={snuff * 0.6} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(3.13), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>"I'M A POLICEMAN."</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(4.76), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>THEN HE BREATHED FIRE</div>
        </>
      ) : null}

      {/* labels */}
      {label('LEAPT WALLS', 11.82, 13.0, PALE, 66, 180)}
      {label('LAUGHED IN THE DARK', 12.79, 14.6, RED, 60, 180)}
      {label('NEAR NINE', 15.35, 17.0, PALE, 66, 180)}
      {label('"BRING A LIGHT!"', 18.73, 21.6, GOLD, 66, 180)}
      {label('BLUE AND WHITE FLAME', 30.75, 33.2, BLUE, 58, 180)}
      {label('EYES LIKE RED FIRE', 33.48, 35.9, RED, 62, 180)}
      {label('CLAWS, COLD AS METAL', 37.01, 39.0, PALE, 58, 160)}
      {label('MY SISTER PULLED ME BACK', 41.25, 43.9, GOLD, 52, 160)}
      {label('THEY NEVER CAUGHT HIM', 47.05, 49.6, RED, 58, 180)}
      {label('THE BELL STILL RINGS', 53.57, 55.7, PALE, 60, 160)}
      {label('"BRING A LIGHT."', 56.96, 58.3, GOLD, 66, 160)}
      {label('I NEVER BRING THE LIGHT', 59.16, 62.8, RED, 58, 200)}

      <Sequence from={F(21.77)} durationInFrames={F(5.6)}>
        <PauseCard title="PAUSE" subtitle="a stranger in the dark says he's the police and asks for a light. do you open the gate?" durSec={5.6} accent={GOLD} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${BLUE}` }}>SPRING-HEELED JACK</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: GOLD, letterSpacing: 8 }}>LONDON, 1838</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={GOLD} />
      <ProgressBar color={GOLD} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        from a Victorian London legend · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale73Jack;
