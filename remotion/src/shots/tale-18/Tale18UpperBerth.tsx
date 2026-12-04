import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #18: The Upper Berth (F. Marion Crawford, 1886), told by Brisbane
// Retention rules v2: moonlit open porthole as frame 0; danger in line 1; pause at 20s; 68.5s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale18UpperBerth',
  durationInSeconds: 68.5,
  fps: 30,
  width: 1080,
  height: 1920,
};

const INK = '#06080c';
const PALE = '#eaf4f4';
const SEA = '#5fd4d0';
const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const FLOOR = 1180;

const S = {
  hook: [0, 6.9],
  ship: [6.9, 13.0],
  deck: [13.0, 19.9],
  pause: [19.9, 25.8],
  nights: [25.8, 32.9],
  breath: [32.9, 37.4],
  reach: [37.4, 44.45],
  grab: [44.45, 49.3],
  fight: [49.3, 56.3],
  morning: [56.3, 64.4],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) =>
  Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// ---------------------------------------------------------------------------
const Porthole: React.FC<{ x: number; y: number; r: number; open: number; f: number; day?: boolean }> = ({ x, y, r, open, f, day }) => (
  <g transform={`translate(${x} ${y})`}>
    <defs>
      <clipPath id={`ph-${x}-${y}-${r}`}><circle r={r} /></clipPath>
    </defs>
    <circle r={r + 26} fill="#3a3a3e" />
    <g clipPath={`url(#ph-${x}-${y}-${r})`}>
    <circle r={r} fill={day ? '#c8d8e0' : '#0c2a3a'} />
    {!day ? <circle cx={r * 0.35} cy={-r * 0.3} r={r * 0.28} fill="#f4f8f0" /> : null}
    {/* the sea, rolling */}
    <path d={`M ${-r} ${r * 0.25 + 8 * Math.sin(f * 0.08)} Q 0 ${r * 0.1 - 8 * Math.sin(f * 0.08)} ${r} ${r * 0.25 + 8 * Math.sin(f * 0.08)} L ${r} ${r} L ${-r} ${r} Z`} fill={day ? '#7a98a8' : SEA} opacity={0.85} />
    </g>
    {/* the glass cover, swung open on its hinge (left) */}
    <g transform={`translate(${-r} 0) scale(${1 - 0.85 * open} 1) translate(${r} 0)`}>
      <circle r={r} fill="#9ab8c4" opacity={0.35} />
      <circle r={r} fill="none" stroke="#5a5a60" strokeWidth={14} />
      <rect x={r - 18} y={-10} width={36} height={20} fill="#6a6a70" />
    </g>
  </g>
);

const Bunks: React.FC<{ f: number; lump?: number; wet?: number; curtain?: number; day?: boolean }> = ({ f, lump = 0, wet = 0, curtain = 0, day }) => {
  const wood = day ? '#5a4632' : '#1a120c';
  return (
    <g>
      <rect x={60} y={420} width={540} height={760} fill={wood} />
      <rect x={90} y={460} width={480} height={240} fill={day ? '#3a2e22' : '#0c0806'} />
      <rect x={90} y={820} width={480} height={240} fill={day ? '#3a2e22' : '#0c0806'} />
      <rect x={90} y={680} width={480} height={30} fill={day ? '#c8c0b0' : '#2a2420'} />
      <rect x={90} y={1040} width={480} height={30} fill={day ? '#c8c0b0' : '#2a2420'} />
      {/* the thing in the upper berth */}
      <path d={`M 160 690 Q 300 ${600 - 10 * Math.sin(f * 0.12) * lump} 520 680 L 520 690 Z`} fill="#1c2c2a" opacity={lump} />
      {/* the curtain on the upper berth, breathing */}
      <path d={`M 90 460 L 330 460 Q ${330 + 30 * curtain * Math.sin(f * 0.15)} 580 330 700 L 90 700 Z`} fill={day ? '#6a5a48' : '#2a1c14'} opacity={0.85} />
      {/* drips */}
      {wet > 0.01
        ? Array.from({ length: 5 }, (_, i) => {
            const y = 720 + (((f * 4 + i * 60) % 300));
            return <ellipse key={i} cx={180 + i * 80} cy={y} rx={5} ry={9} fill={SEA} opacity={0.7 * wet} />;
          })
        : null}
      {wet > 0.01 ? <ellipse cx={330} cy={FLOOR - 8} rx={220 * wet} ry={18} fill={SEA} opacity={0.35 * wet} /> : null}
    </g>
  );
};

const Man: React.FC<{ x: number; y: number; s?: number; lean?: number; arm?: number; flip?: boolean; cap?: boolean; fill?: string }> = ({ x, y, s = 1, lean = 0, arm = 0, flip, cap, fill = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${lean})`} fill={fill}>
    <circle cx={0} cy={-300} r={34} />
    {cap ? <path d="M -40 -320 L 44 -320 L 52 -306 L -40 -306 Z" /> : null}
    <path d="M -48 -262 Q 0 -280 48 -262 L 62 -110 L -62 -110 Z" />
    <rect x={-40} y={-112} width={26} height={112} rx={10} />
    <rect x={14} y={-112} width={26} height={112} rx={10} />
    <g transform={`translate(36 -240) rotate(${-150 * arm + 20})`}><rect x={-11} y={0} width={22} height={130} rx={11} /></g>
  </g>
);

const Steamer: React.FC<{ f: number }> = ({ f }) => (
  <g transform={`translate(0 ${6 * Math.sin(f * 0.06)})`} fill="#0a0c12">
    <path d="M 120 1020 L 960 1020 L 900 1110 L 180 1110 Z" />
    <rect x={260} y={900} width={520} height={120} />
    <rect x={380} y={760} width={70} height={150} />
    <rect x={560} y={760} width={70} height={150} />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={300 + i * 62} cy={960} r={12} fill={i === 5 ? '#ffe9a0' : '#2a3040'} />)}
  </g>
);

// =============================================================================
const Tale18UpperBerth: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const loopBack = prog(f, F(64.4), F(65.4));
  const hookOp = Math.max(sceneOp(f, S.hook), loopBack);
  const titleOp = Math.max(1 - prog(f, F(6.0), F(6.8)), prog(f, F(66.8), F(68.2)));

  const label = (text: string, at: number, op: number, color = PALE, y = 340, size = 60) => (
    <text x={540} y={y} fill={color} fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={size} textAnchor="middle" opacity={op * prog(f, F(at), F(at) + 5)} style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.85))' }}>
      {text}
    </text>
  );

  const hookOpen = t < 7 ? Math.max(0.15, EASE(prog(f, F(5.1), F(5.7)))) : 1;
  const runner = EASE(prog(f, F(14.6), F(16.0)));
  const splash = prog(f, F(18.8), F(19.0)) * (1 - prog(f, F(19.4), F(19.8)));
  const screwShut = 1 - EASE(prog(f, F(29.1), F(29.6)));
  const reopen = EASE(prog(f, F(30.9), F(31.6)));
  const reachUp = EASE(prog(f, F(37.7), F(38.6)));
  const shake = t > 44.6 && t < 49.2 ? Math.sin(f * 2.1) * 10 : 0;
  const slip = EASE(prog(f, F(53.5), F(54.8)));
  const fall = EASE(prog(f, F(51.8), F(52.6)));

  return (
    <AbsoluteFill style={{ background: INK }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* ---------- HOOK / LOOP: the cabin, the open porthole, something above ---------- */}
        <g opacity={hookOp}>
          <rect width={1080} height={1920} fill="#1a3a44" />
          <circle cx={830} cy={640} r={330} fill={SEA} opacity={0.22} />
          <Bunks f={f} lump={1} wet={1} />
          <Porthole x={830} y={640} r={170} open={t > 60 ? 1 : hookOpen} f={f} />
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- THE SHIP; CABIN 105 ---------- */}
        <g opacity={sceneOp(f, S.ship)}>
          <rect width={1080} height={1920} fill="#1c2a44" />
          <circle cx={820} cy={460} r={110} fill="#f4f8f0" />
          <Steamer f={f} />
          <rect x={0} y={1080} width={1080} height={100} fill="#123040" />
          {label('CABIN 105', 9.2, 1, SEA, 330, 80)}
          {label('"TAKE ANY OTHER ROOM"', 11.0, 1, PALE, 420, 46)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- THE DECK: OVERBOARD ---------- */}
        <g opacity={sceneOp(f, S.deck)}>
          <rect width={1080} height={1920} fill="#1c2a44" />
          <circle cx={240} cy={420} r={90} fill="#f4f8f0" />
          <rect x={0} y={900} width={1080} height={280} fill="#123040" />
          <rect x={0} y={820} width={1080} height={16} fill="#0a0c12" />
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 120} y={820} width={12} height={110} fill="#0a0c12" />)}
          <g opacity={1 - prog(f, F(17.7), F(18.0))}>
            <Man x={200 + 600 * runner} y={FLOOR - 250} s={0.8} lean={14 * runner} />
          </g>
          <ellipse cx={840} cy={960} rx={120 * splash} ry={40 * splash} fill={PALE} opacity={splash} />
          {label('GONE', 17.9, 1 - prog(f, F(18.8), F(18.85)), PALE, 330, 90)}
          {label('OVERBOARD', 18.85, 1, SEA, 330, 90)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- PAUSE ---------- */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect width={1080} height={1920} fill="#14262e" />
          <Bunks f={f} />
          <Porthole x={830} y={720} r={170} open={0} f={f} />
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- EVERY NIGHT: OPEN AGAIN ---------- */}
        <g opacity={sceneOp(f, S.nights)}>
          <rect width={1080} height={1920} fill="#14262e" />
          <Porthole x={540} y={700} r={280} open={t < 30.5 ? 0.6 * screwShut : reopen} f={f} />
          <g opacity={prog(f, F(29.0), F(29.3)) * (1 - prog(f, F(30.0), F(30.4)))}>
            <path d="M 760 1100 L 840 900 L 880 920 L 820 1120 Z" fill={INK} />
          </g>
          {label('SCREWED SHUT', 29.4, 1 - prog(f, F(30.8), F(30.9)), PALE, 300)}
          {label('OPEN AGAIN', 31.0, 1, SEA, 300, 80)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- BREATHING ABOVE ME ---------- */}
        <g opacity={sceneOp(f, S.breath)}>
          <rect width={1080} height={1920} fill="#0e1a20" />
          <Bunks f={f} curtain={1} />
          <Porthole x={830} y={640} r={170} open={1} f={f} />
          {label('BREATHING', 33.8, 1 - prog(f, F(35.2), F(35.3)), PALE, 300, 80)}
          {label('ABOVE ME', 35.3, 1, SEA, 300, 80)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- I REACH UP ---------- */}
        <g opacity={sceneOp(f, S.reach)} transform={`translate(540 700) scale(${1 + 0.2 * EASE(prog(f, F(37.4), F(44.4)))}) translate(-540 -700)`}>
          <rect width={1080} height={1920} fill="#0e1a20" />
          <Bunks f={f} lump={prog(f, F(39.4), F(40.4))} wet={prog(f, F(40.9), F(41.5))} />
          <g transform={`translate(330 ${1180 - 420 * reachUp}) rotate(-8)`}>
            <rect x={-26} y={0} width={52} height={460} rx={24} fill="#c8b8a4" />
            <ellipse cx={0} cy={-10} rx={40} ry={30} fill="#c8b8a4" />
          </g>
          {label('SOAKING WET', 41.4, 1 - prog(f, F(42.9), F(43.0)), SEA, 300, 72)}
          {label("A DROWNED MAN'S SKIN", 43.0, 1, PALE, 300, 54)}
        </g>

        {/* ---------- IT GRABS ME ---------- */}
        <g opacity={sceneOp(f, S.grab)} transform={`translate(${shake} 0)`}>
          <rect width={1080} height={1920} fill="#08121a" />
          <Man x={540} y={FLOOR} s={1.3} arm={0.6} fill="#2a2420" />
          {[0, 1].map((k) => (
            <path key={k} d={`M ${k ? 1080 : 0} ${560 + k * 80} Q 540 ${520 + k * 60 + 20 * Math.sin(f * 0.3 + k)} ${k ? 600 : 480} ${760 + k * 40}`} stroke="#1c3a3a" strokeWidth={60} fill="none" strokeLinecap="round" opacity={prog(f, F(44.7), F(45.1))} />
          ))}
          {label('IT GRABS ME', 44.8, 1 - prog(f, F(47.5), F(47.6)), '#ff7a6a', 300, 80)}
          {label('THE DEEP SEA', 48.2, 1, SEA, 300, 72)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- THE FIGHT ---------- */}
        <g opacity={sceneOp(f, S.fight)}>
          <rect width={1080} height={1920} fill="#0e1a20" />
          <Porthole x={830} y={640} r={170} open={1} f={f} />
          <Man x={300} y={FLOOR} s={1.05} lean={-80 * fall} arm={0.7} />
          <Man x={480} y={FLOOR} s={1.1} lean={-75 * fall} arm={0.9} cap />
          {/* the thing, squeezing out through the porthole */}
          <path d={`M ${620 + 210 * slip} ${760 - 120 * slip} Q ${720 + 110 * slip} ${600} ${840} 640 Q ${760 + 80 * slip} ${720} ${620 + 210 * slip} ${860 - 220 * slip} Z`} fill="#1c3a3a" opacity={1 - prog(f, F(54.8), F(55.3))} />
          {label('THE CAPTAIN AND I', 49.6, 1 - prog(f, F(51.6), F(51.7)), PALE, 300, 56)}
          {label('OUT THROUGH THE PORTHOLE', 53.7, 1, SEA, 300, 50)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- MORNING ---------- */}
        <g opacity={sceneOp(f, S.morning)}>
          <rect width={1080} height={1920} fill="#a8b8c0" />
          <Bunks f={f} wet={1} day />
          <Porthole x={830} y={640} r={170} open={1} f={f} day />
          {label('SOAKING WET', 58.0, 1 - prog(f, F(60.8), F(60.9)), '#1c4a50', 300, 72)}
          {label('NO ONE SLEEPS IN 105', 60.9, 1, '#1c2a30', 300, 60)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill="#2a3438" />
        </g>
      </svg>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: PALE, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>THE</div>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 112, color: SEA, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)', marginTop: -16 }}>UPPER BERTH</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: PALE, opacity: 0.9, letterSpacing: 8 }}>TOLD BY BRISBANE</div>
      </div>

      <Sequence from={F(19.98)} durationInFrames={F(5.6)}>
        <PauseCard title="PAUSE" subtitle="your cabinmate vanished at sea. sleep there again?" durSec={5.6} accent={SEA} y={300} />
      </Sequence>

      <Captions lines={VO} y={1480} accent={SEA} />
      <ProgressBar color={SEA} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#8b8fa5', opacity: 0.7 }}>
        retold from F. Marion Crawford, 1886
      </div>
    </AbsoluteFill>
  );
};

export default Tale18UpperBerth;
