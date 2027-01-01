import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #81: Bloody Mary (1978 sleepover, first person)
// Retention rules v2: candle-lit mirror with a pale shape behind my reflection at frame 0, pause at 21.45s, 63.0s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale81Mirror',
  durationInSeconds: 63.0,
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
  hook: [0, 6.8],
  setup: [6.8, 12.7],
  odd: [12.7, 29.2],
  say: [29.2, 36.1],
  dark: [36.1, 42.6],
  lights: [42.6, 50.1],
  end: [50.1, 55.7],
  loop: [55.7, 63.0],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Candle: React.FC<{ f: number; lean?: number; lit?: number }> = ({ f, lean = 0, lit = 1 }) => {
  const flick = Math.sin(f * 0.9) * 3 + Math.sin(f * 2.3) * 2;
  return (
    <g>
      <ellipse cx={540} cy={1020} rx={340} ry={260} fill={AMBER} opacity={0.16 * lit} />
      <rect x={515} y={1050} width={50} height={120} rx={6} fill="#f4ead8" />
      <line x1={540} y1={1050} x2={540} y2={1036} stroke="#222" strokeWidth={4} />
      <g opacity={lit} transform={`rotate(${-lean * 55} 540 1040)`}>
        <path d={`M 540 ${978 + flick} Q 566 1016 540 1042 Q 514 1016 540 ${978 + flick} Z`} fill="#ffd27a" />
        <path d={`M 540 ${1000 + flick} Q 552 1022 540 1038 Q 528 1022 540 ${1000 + flick} Z`} fill="#fff4d0" />
      </g>
    </g>
  );
};

const Mirror: React.FC<{ glass: string; children?: React.ReactNode; sink?: string }> = ({ glass, children, sink = '#3a3430' }) => (
  <g>
    <rect x={220} y={180} width={640} height={800} rx={24} fill="#5a4a3a" />
    <rect x={250} y={210} width={580} height={740} rx={12} fill={glass} />
    <g>{children}</g>
    <rect x={120} y={1160} width={840} height={60} rx={10} fill={sink} />
    <rect x={160} y={1220} width={760} height={130} fill="#2a2420" />
  </g>
);

const Me: React.FC<{ op?: number }> = ({ op = 1 }) => (
  <g opacity={op}>
    <circle cx={540} cy={640} r={95} fill="#3a2e28" />
    <ellipse cx={540} cy={650} rx={70} ry={86} fill="#d8b89a" opacity={0.7} />
    <path d="M 400 950 Q 420 780 540 760 Q 660 780 680 950 Z" fill="#4a3a5a" />
  </g>
);

const Her: React.FC<{ op?: number; x?: number }> = ({ op = 1, x = 680 }) => (
  <g opacity={op}>
    <path d={`M ${x - 80} 470 Q ${x} 380 ${x + 80} 470 L ${x + 90} 700 L ${x + 50} 560 L ${x - 50} 560 L ${x - 90} 700 Z`} fill="#1a1416" />
    <ellipse cx={x} cy={520} rx={66} ry={88} fill="#e8eef0" opacity={0.95} />
    <ellipse cx={x - 22} cy={510} rx={10} ry={14} fill="#111" />
    <ellipse cx={x + 22} cy={510} rx={10} ry={14} fill="#111" />
  </g>
);

// =============================================================================
const Tale81Mirror: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(61.0), F(61.3));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 6.85 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(61.1), F(61.9)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 200) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(21.45), F(21.8)) * (1 - prog(f, F(28.9), F(29.2)));
  const lean = prog(f, F(19.07), F(19.6)) * (1 + Math.sin(f * 0.4) * 0.08);
  const out = prog(f, F(34.87), F(35.0));
  const breath = 0.5 + 0.5 * Math.sin(f / 14);
  const fog = prog(f, F(46.91), F(47.6));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: the candle, the mirror, and someone behind me */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#2a1e1a" />
          <Mirror glass="#1a1418">
            <ellipse cx={540} cy={720} rx={320} ry={300} fill={AMBER} opacity={0.18} />
            <Me />
            <Her op={0.9} />
          </Mirror>
          <Candle f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the sleepover */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#3a2a3a" />
          <rect y={950} width={1080} height={400} fill="#5a4440" />
          <rect x={80} y={300} width={260} height={360} fill="#1a2040" />
          <ellipse cx={870} cy={520} rx={200} ry={180} fill={AMBER} opacity={0.25} />
          <path d="M 820 560 L 920 560 L 900 440 L 840 440 Z" fill="#ffe2a8" />
          <rect x={864} y={560} width={12} height={300} fill="#8a6a4a" />
          {[['#c86a8a', 160], ['#6a8ac8', 420], ['#8ac86a', 680]].map(([c, x], i) => (
            <g key={i}>
              <rect x={Number(x)} y={1000} width={240} height={120} rx={50} fill={String(c)} />
              <circle cx={Number(x) + 60} cy={990} r={44} fill="#d8b89a" />
            </g>
          ))}
          <g opacity={prog(f, F(9.6), F(10.0))}><Candle f={f} /></g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: the count, the flame leans */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#1e1614" />
          <Mirror glass="#141014">
            <ellipse cx={540} cy={720} rx={320} ry={300} fill={AMBER} opacity={0.14} />
            <Me />
          </Mirror>
          <Candle f={f} lean={lean} />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SAY: nothing, then the candle out */}
        <g opacity={sceneOp(f, S.say)}>
          <rect width={1080} height={1350} fill="#1e1614" />
          <Mirror glass="#141014">
            <ellipse cx={540} cy={720} rx={320} ry={300} fill={AMBER} opacity={0.14 * (1 - out)} />
            <Me />
          </Mirror>
          <Candle f={f} lit={1 - out} />
          <rect width={1080} height={1350} fill="#000" opacity={0.85 * out} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* DARK: breathing behind the glass */}
        <g opacity={sceneOp(f, S.dark)}>
          <rect width={1080} height={1350} fill="#050406" />
          <rect x={250} y={210} width={580} height={740} rx={12} fill="none" stroke="#1e1a22" strokeWidth={6} />
          <g opacity={prog(f, F(37.54), F(38.0))}>
            <ellipse cx={600} cy={560} rx={90 + breath * 40} ry={60 + breath * 26} fill={PALE} opacity={0.06 + breath * 0.08} />
          </g>
          <g opacity={prog(f, F(40.6), F(41.2))}>
            <ellipse cx={578} cy={520} rx={8} ry={11} fill={PALE} opacity={0.5} />
            <ellipse cx={622} cy={520} rx={8} ry={11} fill={PALE} opacity={0.5} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LIGHTS: fogged, from the inside */}
        <g opacity={sceneOp(f, S.lights)}>
          <rect width={1080} height={1350} fill="#5a6068" />
          <Mirror glass="#8a9aa8">
            <Me />
            <rect x={250} y={210} width={580} height={740} rx={12} fill="#eef2f4" opacity={0.92 * fog} />
          </Mirror>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: my name, three times */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#5a6068" />
          <Mirror glass="#8a9aa8">
            <rect x={250} y={210} width={580} height={740} rx={12} fill="#eef2f4" opacity={0.92} />
            {[0, 1, 2].map((i) => (
              <text key={i} x={540} y={420 + i * 180} textAnchor="middle" fontFamily="cursive, serif" fontSize={120} fill="#8a9aa8" opacity={prog(f, F(53.27 + i * 0.5), F(53.6 + i * 0.5))}>JULIE</text>
            ))}
          </Mirror>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: the dark mirror, candle lit again */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <rect width={1080} height={1350} fill="#2a1e1a" />
          <Mirror glass="#1a1418">
            <ellipse cx={540} cy={720} rx={320} ry={300} fill={AMBER} opacity={0.18} />
            <Me />
            <Her op={prog(f, F(57.41), F(58.5)) * 0.9} />
          </Mirror>
          <Candle f={f} />
          <rect width={1080} height={1350} fill="#000" opacity={0.3} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1180, textAlign: 'center', opacity: hookOp * hk(3.08), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>LIGHTS OFF · ONE CANDLE</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1260, textAlign: 'center', opacity: hookOp * hk(4.83), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>HER NAME, THREE TIMES</div>
        </>
      ) : null}

      {/* labels */}
      {label('EVERYBODY KNEW THE GAME', 8.04, 9.4, PALE, 54, 80)}
      {label('ONE...', 14.06, 15.8, PALE, 80, 80)}
      {label('TWO...', 15.9, 17.5, PALE, 80, 80)}
      {label('THE FLAME LEANED', 19.07, 21.3, RED, 64, 80)}
      {label('NOTHING.', 30.55, 33.3, PALE, 70, 80)}
      {label('BREATHING', 37.54, 38.5, PALE, 66, 80)}
      {label('NOT MINE', 38.62, 41.9, RED, 74, 80)}
      {label('FROM THE INSIDE', 48.37, 50.0, RED, 66, 80)}
      {label('THREE TIMES', 54.15, 55.6, RED, 70, 80)}

      <Sequence from={F(21.45)} durationInFrames={F(7.5)}>
        <PauseCard title="PAUSE" subtitle="alone in the dark, one word left, the flame bending toward the mirror. do you say it?" durSec={7.5} accent={RED} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 76, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>BLOODY MARY</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>SLEEPOVER, 1978</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an American folk legend · retold
      </div>
    </AbsoluteFill>
  );
};

export default Tale81Mirror;
