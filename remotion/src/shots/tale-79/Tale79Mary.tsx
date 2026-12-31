import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #79: Resurrection Mary (Chicago, 1939, driver POV)
// Retention rules v2: warm-lit car, glowing girl in white in the passenger seat at frame 0, pause at 20.98s, 64.0s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale79Mary',
  durationInSeconds: 64.0,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff3b3b';
const AMBER = '#ffb84a';
const PALE = '#eef0f4';
const NIGHT = '#07080c';
const WHITE = '#f4f2ec';

const S = {
  hook: [0, 7.2],
  setup: [7.2, 14.2],
  odd: [14.2, 28.0],
  stop: [28.0, 35.2],
  day: [35.2, 42.1],
  history: [42.1, 49.7],
  end: [49.7, 56.2],
  loop: [56.2, 64.0],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Girl: React.FC<{ x: number; y: number; s?: number; op?: number; glow?: number }> = ({ x, y, s = 1, op = 1, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={60} rx={160} ry={260} fill={WHITE} opacity={0.12 * glow} />
    <path d="M -40 -40 Q -90 140 -110 260 L 110 260 Q 90 140 40 -40 Z" fill={WHITE} />
    <rect x={-22} y={-70} width={44} height={40} fill="#e8d8c8" />
    <circle cx={0} cy={-110} r={50} fill="#e8d8c8" />
    <path d="M -54 -110 Q -60 -175 0 -170 Q 60 -175 54 -110 Q 60 -60 40 -40 L 40 -110 Q 0 -140 -40 -110 L -40 -40 Q -60 -60 -54 -110 Z" fill="#e8c878" />
  </g>
);

const Car: React.FC<{ girl?: number; f: number }> = ({ girl = 1, f }) => (
  <g>
    {/* windshield view */}
    <rect x={0} y={0} width={1080} height={700} fill="#1a2240" />
    <path d="M 470 700 L 610 700 L 1000 380 L 80 380 Z" fill="#14161c" transform="scale(1 -1) translate(0 -1080)" />
    <path d="M 400 700 L 680 700 L 580 420 L 500 420 Z" fill="#2a2a30" />
    {[0, 1, 2].map((i) => {
      const k = ((f * 0.03 + i / 3) % 1);
      return <rect key={i} x={536 - k * 8} y={430 + k * 260} width={8 + k * 16} height={18 + k * 40} fill={AMBER} opacity={0.6} />;
    })}
    <path d="M 400 700 L 680 700 L 760 420 L 320 420 Z" fill={AMBER} opacity={0.08} />
    {/* frame + dash */}
    <path d="M 0 0 L 1080 0 L 1080 120 L 0 120 Z" fill="#2a1e18" />
    <rect x={0} y={0} width={60} height={1350} fill="#2a1e18" />
    <rect x={1020} y={0} width={60} height={1350} fill="#2a1e18" />
    <rect x={0} y={700} width={1080} height={650} fill="#3a2a20" />
    <rect x={0} y={700} width={1080} height={70} fill="#5a4030" />
    <circle cx={230} cy={735} r={22} fill={AMBER} opacity={0.8} />
    <circle cx={300} cy={735} r={22} fill={AMBER} opacity={0.8} />
    {/* seat */}
    <rect x={560} y={960} width={460} height={390} rx={40} fill="#5a3a2a" />
    <rect x={580} y={800} width={420} height={200} rx={40} fill="#6a4632" />
    {/* wheel */}
    <circle cx={260} cy={1060} r={210} fill="none" stroke="#1a1410" strokeWidth={30} />
    <line x1={260} y1={1060} x2={260} y2={850} stroke="#1a1410" strokeWidth={20} />
    <Girl x={790} y={850} s={0.9} op={girl} />
  </g>
);

const Gates: React.FC<{ day?: boolean }> = ({ day = false }) => {
  const c = day ? '#3a3a40' : '#1a1a20';
  return (
    <g>
      <rect x={150} y={420} width={90} height={680} fill={day ? '#8a8478' : '#2a2a32'} />
      <rect x={840} y={420} width={90} height={680} fill={day ? '#8a8478' : '#2a2a32'} />
      <path d="M 240 520 Q 540 380 840 520" stroke={c} strokeWidth={14} fill="none" />
      {Array.from({ length: 13 }).map((_, i) => {
        const x = 260 + i * 46;
        const top = 520 - Math.sin((i / 12) * Math.PI) * 120;
        return <g key={i}><line x1={x} y1={top} x2={x} y2={1100} stroke={c} strokeWidth={8} /><path d={`M ${x - 10} ${top} L ${x} ${top - 22} L ${x + 10} ${top} Z`} fill={c} /></g>;
      })}
      <rect x={240} y={800} width={600} height={10} fill={c} />
    </g>
  );
};

// =============================================================================
const Tale79Mary: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(61.95), F(62.25));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.25 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(62.0), F(62.9)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 200) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(20.98), F(21.3)) * (1 - prog(f, F(27.7), F(28.0)));
  const walk = prog(f, F(29.4), F(31.5));
  const vanish = prog(f, F(31.6), F(32.0));
  const fence = (f * 6) % 120;

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: inside the car, she sits glowing beside me */}
        <g opacity={hookOp}>
          <Car f={f} girl={1} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the ballroom, string lights, a girl in white */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#2a1e2a" />
          <rect x={120} y={360} width={840} height={700} fill="#4a3040" />
          <rect x={120} y={300} width={840} height={80} fill="#2a1820" />
          <text x={540} y={355} textAnchor="middle" fontFamily="serif" fontWeight={900} fontSize={48} fill={AMBER}>BALLROOM</text>
          {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={140 + i * 61} cy={410 + Math.sin(i * 0.8) * 16} r={10} fill="#ffe0a0" />)}
          <rect x={420} y={700} width={240} height={360} fill="#ffcf80" opacity={0.85} />
          <rect y={1060} width={1080} height={290} fill="#14101a" />
          <Girl x={540} y={900} s={0.9} />
          <g opacity={prog(f, F(10.63), F(11.0))}>
            <text x={540} y={1250} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={40} fill="#9ac8ff">❄ COLD AS ICE</text>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: Archer Avenue at midnight, cemetery fence sliding by */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#0c1020" />
          <circle cx={860} cy={380} r={60} fill="#dfe4ee" />
          <rect y={880} width={1080} height={470} fill="#14161c" />
          <rect y={1060} width={1080} height={14} fill={AMBER} opacity={0.5} />
          <g opacity={prog(f, F(15.85), F(16.3))}>
            <rect x={120} y={420} width={300} height={90} rx={8} fill="#1e5a2e" />
            <text x={270} y={482} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={44} fill="#ffffff">ARCHER AV</text>
            <rect x={262} y={510} width={16} height={370} fill="#5a5e68" />
          </g>
          <g opacity={prog(f, F(17.37), F(17.8))}>
            {Array.from({ length: 14 }).map((_, i) => (
              <g key={i} transform={`translate(${(i * 120 - fence + 1200) % 1320 - 120} 0)`}>
                <line x1={0} y1={700} x2={0} y2={880} stroke="#2a2a32" strokeWidth={8} />
                <path d="M -8 700 L 0 682 L 8 700 Z" fill="#2a2a32" />
              </g>
            ))}
            <rect x={0} y={760} width={1080} height={8} fill="#2a2a32" />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={((i * 300 - fence * 0.5 + 1200) % 1200) - 60} y={640} width={50} height={70} rx={20} fill="#3a3a44" />)}
          </g>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* STOP: she walks to the gates and is gone */}
        <g opacity={sceneOp(f, S.stop)}>
          <rect width={1080} height={1350} fill="#0c1020" />
          <rect y={1100} width={1080} height={250} fill="#14161c" />
          <path d="M 540 1350 L 200 900 L 880 900 Z" fill={AMBER} opacity={0.12} />
          <Gates />
          <Girl x={540} y={1240 - walk * 240} s={0.75 - walk * 0.25} op={1 - vanish} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* DAY: the caretaker */}
        <g opacity={sceneOp(f, S.day)}>
          <rect width={1080} height={1350} fill="#5a6878" />
          <rect y={1100} width={1080} height={250} fill="#6a7a5a" />
          <Gates day />
          <g transform="translate(860 1000)" opacity={prog(f, F(37.47), F(37.9))}>
            <circle cx={0} cy={-150} r={36} fill="#3a3028" />
            <rect x={-40} y={-115} width={80} height={170} rx={20} fill="#4a4a3a" />
            <line x1={50} y1={-100} x2={90} y2={110} stroke="#5a4030" strokeWidth={8} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* HISTORY: her grave */}
        <g opacity={sceneOp(f, S.history)}>
          <rect width={1080} height={1350} fill="#2a2620" />
          <rect y={950} width={1080} height={400} fill="#3a3428" />
          <path d="M 340 950 L 340 560 Q 540 420 740 560 L 740 950 Z" fill="#8a8478" />
          <text x={540} y={680} textAnchor="middle" fontFamily="serif" fontWeight={900} fontSize={80} fill="#3a3630">MARY</text>
          <text x={540} y={760} textAnchor="middle" fontFamily="serif" fontSize={36} fill="#4a4640">AFTER THE DANCE</text>
          <g opacity={prog(f, F(45.6), F(46.1))}>
            {[0, 1, 2].map((i) => <circle key={i} cx={460 + i * 80} cy={960} r={22} fill={WHITE} />)}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: waiting at the roadside, in the headlights */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#0a0c18" />
          <path d="M 470 620 L 610 620 L 1000 1350 L 80 1350 Z" fill="#14161c" />
          <path d="M 470 620 L 610 620 L 1000 1350 L 80 1350 Z" fill={AMBER} opacity={0.08} />
          <Girl x={770} y={820} s={0.45 + prog(f, F(50.0), F(56.0)) * 0.25} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: the passenger seat, empty */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <Car f={f} girl={0} />
          <rect width={1080} height={1350} fill="#000" opacity={0.35} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1180, textAlign: 'center', opacity: hookOp * hk(3.04), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>A RIDE HOME FROM THE DANCE</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1260, textAlign: 'center', opacity: hookOp * hk(5.1), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>SHE VANISHED</div>
        </>
      ) : null}

      {/* labels */}
      {label('A WHITE DRESS', 8.39, 10.5, PALE, 66, 200)}
      {label('SHE BARELY SPOKE', 12.6, 14.0, PALE, 60, 200)}
      {label('PAST THE CEMETERY', 17.37, 18.8, PALE, 60, 200)}
      {label('"STOP HERE."', 18.91, 20.8, RED, 70, 200)}
      {label('THE IRON GATES', 30.75, 31.6, PALE, 62, 200)}
      {label('GONE', 31.71, 35.0, RED, 84, 200)}
      {label('"YOU GAVE MARY A RIDE"', 39.78, 41.9, AMBER, 54, 200)}
      {label('EVER SINCE', 48.47, 49.6, PALE, 64, 200)}
      {label('STILL WAITING', 52.69, 56.0, RED, 66, 200)}
      {label('I DON\'T STOP ANYMORE', 56.7, 61.8, PALE, 56, 200)}

      <Sequence from={F(20.98)} durationInFrames={F(6.8)}>
        <PauseCard title="PAUSE" subtitle="a girl in a white dress asks you to stop at a cemetery at midnight. stop, or keep driving?" durSec={6.8} accent={RED} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>RESURRECTION MARY</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>CHICAGO, 1939</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        a Chicago legend · retold
      </div>
    </AbsoluteFill>
  );
};

export default Tale79Mary;
