import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #25: The Boarded Window (Ambrose Bierce, 1891), told by Murlock
// Retention rules v2: glowing cabin window in a moonlit forest as frame 0; danger in line 1; pause at 17.3s; 65.9s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale25Boarded',
  durationInSeconds: 65.9,
  fps: 30,
  width: 1080,
  height: 1920,
};

const INK = '#06080a';
const PALE = '#f4ecdc';
const LAMP = '#ffc66a';
const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const FLOOR = 1180;

const S = {
  hook: [0, 5.4],
  cabin: [5.4, 11.4],
  watch: [11.4, 24.6],
  sleep: [24.6, 29.8],
  drag: [29.8, 35.2],
  crash: [35.2, 45.9],
  lamp: [45.9, 58.5],
  boarded: [58.5, 62.9],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) =>
  Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Trees: React.FC<{ fill?: string }> = ({ fill = '#0a140e' }) => (
  <g fill={fill}>
    {[60, 200, 880, 1010, 760].map((x, i) => (
      <path key={x} d={`M ${x} ${FLOOR} L ${x - 90 - (i % 2) * 30} ${FLOOR} L ${x} ${380 + (i % 3) * 80} L ${x + 90 + (i % 2) * 30} ${FLOOR} Z`} />
    ))}
  </g>
);

// interior: log wall, the window, the table
const Interior: React.FC<{ f: number; light: number; moon?: number; shroud?: number; shake?: number; broken?: number; boards?: number }> = ({ f, light, moon = 1, shroud = 1, shake = 0, broken = 0, boards = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill="#1a120c" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} y={260 + i * 100} width={1080} height={90} fill="#2a1c12" opacity={0.6} />)}
    {/* window */}
    <rect x={380} y={360} width={320} height={300} fill={`rgba(120,150,200,${0.55 * moon})`} stroke="#3a2a1a" strokeWidth={18} />
    {broken > 0.01 ? (
      <g opacity={broken}>
        <rect x={380} y={360} width={320} height={300} fill="#0a1020" />
        <path d="M 380 360 L 470 470 L 400 540 M 700 360 L 600 500 L 690 620 M 540 360 L 560 480" stroke="#9ab0c8" strokeWidth={5} />
      </g>
    ) : (
      <path d="M 540 360 L 540 660 M 380 510 L 700 510" stroke="#3a2a1a" strokeWidth={12} />
    )}
    {boards > 0.01
      ? [0, 1, 2, 3].map((i) => (
          <rect key={i} x={350} y={380 + i * 75} width={380} height={52} rx={6} fill="#5a3e24" stroke="#3a2614" strokeWidth={4} opacity={prog(boards * 4, i, i + 0.6)} transform={`rotate(${i % 2 ? 3 : -3} 540 ${400 + i * 75})`} />
        ))
      : null}
    {/* moonlight spill */}
    <path d="M 380 660 L 700 660 L 820 1180 L 260 1180 Z" fill="#9ab0d8" opacity={0.08 * moon * (1 - boards)} />
    {/* the table with her body */}
    <g transform={`translate(${shake} 0)`}>
      <rect x={300} y={900} width={480} height={34} fill="#3a2614" />
      <rect x={330} y={934} width={24} height={246} fill="#3a2614" />
      <rect x={726} y={934} width={24} height={246} fill="#3a2614" />
      <path d="M 320 902 Q 360 850 420 862 Q 540 830 760 870 L 770 902 Z" fill="#d8d2c4" opacity={shroud} />
    </g>
    {/* the candle */}
    <rect x={720} y={850} width={18} height={50} fill="#efe2c4" />
    <ellipse cx={729} cy={840} rx={8} ry={16 * light} fill={LAMP} opacity={light} />
    <circle cx={729} cy={840} r={300} fill={LAMP} opacity={0.12 * light * (0.9 + 0.1 * Math.sin(f * 0.8))} />
    <rect width={1080} height={1920} fill={INK} opacity={0.5 * (1 - light)} />
  </g>
);

const Man: React.FC<{ x: number; y: number; s?: number; lean?: number; arm?: number; fill?: string }> = ({ x, y, s = 1, lean = 0, arm = 0, fill = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <g transform={`rotate(${lean} 0 -150)`}>
      <circle cx={0} cy={-300} r={32} />
      <path d="M -46 -262 Q 0 -280 46 -262 L 58 -110 L -58 -110 Z" />
      <g transform={`translate(30 -232) rotate(${-120 * arm + 20})`}><rect x={-10} y={0} width={20} height={110} rx={10} /></g>
    </g>
    <rect x={-60} y={-120} width={120} height={20} />
    <rect x={-52} y={-100} width={16} height={100} />
    <rect x={36} y={-100} width={16} height={100} />
  </g>
);

const Panther: React.FC<{ x: number; y: number; s?: number; leap?: number }> = ({ x, y, s = 1, leap = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${-18 * leap})`} fill="#020304">
    <ellipse cx={0} cy={0} rx={170} ry={54} />
    <path d="M 140 -30 Q 200 -60 240 -40 Q 250 -10 200 10 Z" />
    <path d="M 205 -54 L 215 -80 L 228 -50 Z" />
    <path d="M -160 -10 Q -280 -60 -330 10" stroke="#020304" strokeWidth={18} fill="none" />
    {[-110, -60, 70, 120].map((lx, i) => <rect key={lx} x={lx - 9} y={20} width={18} height={90} rx={8} transform={`rotate(${(i < 2 ? 40 : -40) * leap} ${lx} 20)`} />)}
    <circle cx={215} cy={-36} r={6} fill="#c8f04a" />
  </g>
);

// =============================================================================
const Tale25Boarded: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const loopBack = prog(f, F(62.9), F(63.9));
  const hookOp = Math.max(sceneOp(f, S.hook), loopBack);
  const titleOp = Math.max(1 - prog(f, F(4.7), F(5.3)), prog(f, F(64.4), F(65.8)));

  const label = (text: string, at: number, op: number, color = PALE, y = 260, size = 60) => (
    <text x={540} y={y} fill={color} fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={size} textAnchor="middle" opacity={op * prog(f, F(at), F(at) + 5)} style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.9))' }}>
      {text}
    </text>
  );

  const shadowMove = t < 6 ? EASE(prog(f, F(4.2), F(5.0))) : 0;
  const candleOut = 1 - prog(f, F(27.9), F(28.5));
  const nod = EASE(prog(f, F(26.3), F(27.3)));
  const shake = t > 31.8 && t < 34.9 ? Math.sin(f * 2.3) * 10 : 0;
  const rush = EASE(prog(f, F(35.8), F(38.8)));
  const broken = prog(f, F(38.6), F(38.8));
  const flash = prog(f, F(40.28), F(40.34)) * (1 - prog(f, F(40.34), F(40.9)));
  const leap = EASE(prog(f, F(42.4), F(44.6)));
  const lampOn = prog(f, F(46.2), F(46.6));
  const boards = prog(f, F(58.8), F(60.0));

  return (
    <AbsoluteFill style={{ background: INK }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* ---------- HOOK / LOOP: the cabin in the moonlit forest ---------- */}
        <g opacity={hookOp}>
          <rect width={1080} height={1920} fill="#1a3a44" />
          <circle cx={820} cy={470} r={90} fill="#eef4f0" />
          <circle cx={820} cy={470} r={180} fill="#eef4f0" opacity={0.12} />
          <Trees />
          <path d="M 240 1180 L 240 820 L 540 620 L 840 820 L 840 1180 Z" fill="#140e0a" />
          <rect x={440} y={860} width={200} height={170} fill={LAMP} />
          <rect x={440} y={860} width={200} height={170} fill="none" stroke="#2a1c12" strokeWidth={14} />
          <circle cx={540} cy={945} r={200} fill={LAMP} opacity={0.18} />
          {/* a shape crossing the window */}
          <path d={`M ${460 + 120 * shadowMove} 1030 Q ${500 + 120 * shadowMove} 920 ${560 + 120 * shadowMove} 1030 Z`} fill="#140e0a" opacity={t < 60 ? shadowMove : 0} />
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- I'M MURLOCK; THE FEVER ---------- */}
        <g opacity={sceneOp(f, S.cabin)}>
          <Interior f={f} light={1} shroud={0} />
          <Man x={300} y={FLOOR} s={1.1} lean={10} />
          {label('ALONE IN THE FOREST', 6.6, 1 - prog(f, F(9.0), F(9.1)), PALE, 260, 56)}
          {label('A FEVER. THREE DAYS.', 9.1, 1, '#ff9a7a', 260, 56)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- THE VIGIL (incl. pause) ---------- */}
        <g opacity={sceneOp(f, S.watch)}>
          <Interior f={f} light={1 - 0.3 * prog(f, F(17.3), F(24.5))} />
          <Man x={900} y={FLOOR} s={1.1} />
          {label('UNDER THE ONLY WINDOW', 12.7, 1 - prog(f, F(17.2), F(17.3)), PALE, 260, 54)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- I FALL ASLEEP ---------- */}
        <g opacity={sceneOp(f, S.sleep)}>
          <Interior f={f} light={candleOut * 0.7} />
          <Man x={900} y={FLOOR} s={1.1} lean={-50 * nod} />
          {label('I FALL ASLEEP', 28.3, 1, PALE, 260, 70)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- DRAGGING ---------- */}
        <g opacity={sceneOp(f, S.drag)}>
          <Interior f={f} light={0} moon={0.6} shake={shake} shroud={1 - prog(f, F(32.0), F(33.5))} />
          <Man x={900} y={FLOOR} s={1.1} lean={-50 + 50 * prog(f, F(29.9), F(30.4))} />
          {label('DRAGGING', 31.9, 1 - prog(f, F(33.6), F(33.7)), '#ff9a7a', 260, 80)}
          {label('THE TABLE SHAKES', 33.7, 1, PALE, 260, 60)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- THROUGH THE WINDOW; THE SHOT ---------- */}
        <g opacity={sceneOp(f, S.crash)}>
          <Interior f={f} light={0} moon={1} shroud={0} broken={broken} />
          {/* the shape rushing to the window */}
          <g opacity={1 - prog(f, F(38.7), F(38.8))}>
            <Panther x={200 + 340 * rush} y={1060 - 420 * rush} s={0.8} leap={rush} />
          </g>
          {/* outside, in the flash */}
          <g opacity={prog(f, F(42.3), F(42.5))}>
            <Panther x={460 + 200 * leap} y={540 - 60 * leap} s={0.45} leap={leap} />
          </g>
          <Man x={900} y={FLOOR} s={1.1} arm={prog(f, F(40.0), F(40.3))} />
          {label('THROUGH THE GLASS', 38.6, 1 - prog(f, F(40.2), F(40.3)), PALE, 260, 62)}
          {label('A PANTHER', 43.2, 1, '#c8f04a', 260, 80)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- THE LAMP: her body, her teeth ---------- */}
        <g opacity={sceneOp(f, S.lamp)}>
          <Interior f={f} light={lampOn} shroud={0} broken={1} />
          <path d="M 300 1160 Q 420 1100 560 1120 Q 700 1100 820 1150 L 820 1180 L 300 1180 Z" fill="#d8d2c4" opacity={lampOn} />
          {label('HER HANDS CLENCHED', 50.6, 1 - prog(f, F(52.5), F(52.6)), PALE, 260, 58)}
          {label("A PIECE OF THE PANTHER'S EAR", 52.8, 1 - prog(f, F(55.8), F(55.9)), LAMP, 260, 46)}
          {label("SHE WASN'T DEAD", 55.9, 1, '#ff6a5a', 260, 80)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- BOARDED ---------- */}
        <g opacity={sceneOp(f, S.boarded)}>
          <Interior f={f} light={0.8} shroud={0} broken={1} boards={boards} />
          {label('NEVER OPENED AGAIN', 60.2, 1, PALE, 260, 60)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>
      </svg>

      <AbsoluteFill style={{ background: '#fff8e0', opacity: flash }} />

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: PALE, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>THE</div>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 86, color: LAMP, letterSpacing: 2, textShadow: '0 4px 30px rgba(0,0,0,0.8)', marginTop: -16 }}>BOARDED WINDOW</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: PALE, opacity: 0.9, letterSpacing: 8 }}>TOLD BY MURLOCK</div>
      </div>

      <Sequence from={F(17.31)} durationInFrames={F(6.6)}>
        <PauseCard title="PAUSE" subtitle="alone with her body, you hear it move. light the lamp?" durSec={6.6} accent={LAMP} y={300} />
      </Sequence>

      <Captions lines={VO} y={1480} accent={LAMP} />
      <ProgressBar color={LAMP} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#8b8fa5', opacity: 0.7 }}>
        retold from Ambrose Bierce, 1891
      </div>
    </AbsoluteFill>
  );
};

export default Tale25Boarded;
