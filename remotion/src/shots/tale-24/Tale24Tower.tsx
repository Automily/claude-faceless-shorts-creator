import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #24: The Room in the Tower (E. F. Benson, 1912), told by the dreamer
// Retention rules v2: glowing tower window at dusk as frame 0; danger in line 1; pause at 19.6s; 64.2s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale24Tower',
  durationInSeconds: 64.2,
  fps: 30,
  width: 1080,
  height: 1920,
};

const INK = '#08060c';
const PALE = '#f4ecdc';
const GLOW = '#ffcf6b';
const DREAM = '#8ab0e0';
const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const FLOOR = 1180;

const S = {
  hook: [0, 7.7],
  dream: [7.7, 19.6],
  pause: [19.6, 26.4],
  arrive: [26.4, 34.6],
  portrait: [34.6, 41.0],
  night: [41.0, 53.8],
  morning: [53.8, 60.4],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) =>
  Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Manor: React.FC<{ f: number; lit?: number; fill?: string }> = ({ f, lit = 1, fill = '#0c0a12' }) => (
  <g fill={fill}>
    <rect x={120} y={760} width={700} height={420} />
    <path d="M 100 770 L 470 560 L 840 770 Z" />
    {/* the tower */}
    <rect x={720} y={340} width={200} height={840} />
    <path d="M 700 350 L 820 200 L 940 350 Z" />
    {[220, 360, 500, 620].map((x, i) => <rect key={x} x={x} y={860 + (i % 2) * 120} width={60} height={80} fill={GLOW} opacity={0.35 * lit} />)}
    {/* the one window at the top of the tower */}
    <circle cx={820} cy={460} r={110} fill={GLOW} opacity={0.18 * lit * (0.9 + 0.1 * Math.sin(f * 0.2))} />
    <rect x={785} y={410} width={70} height={110} rx={30} fill={GLOW} opacity={0.95 * lit} />
  </g>
);

const Figure: React.FC<{ x: number; y: number; s?: number; fill?: string; dress?: boolean; eyes?: number }> = ({ x, y, s = 1, fill = INK, dress, eyes = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <circle cx={0} cy={-300} r={32} />
    {dress ? <path d="M -40 -270 Q 0 -285 40 -270 L 90 0 L -90 0 Z" /> : <path d="M -46 -262 Q 0 -280 46 -262 L 58 0 L -58 0 Z" />}
    {eyes > 0.01 ? (
      <>
        <circle cx={-11} cy={-304} r={5} fill="#ff6a5a" opacity={eyes} />
        <circle cx={11} cy={-304} r={5} fill="#ff6a5a" opacity={eyes} />
      </>
    ) : null}
  </g>
);

const TowerRoom: React.FC<{ f: number; day?: boolean; portrait?: number; soil?: number; dark?: number }> = ({ day, portrait = 1, soil = 0, dark = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill={day ? '#b8aca0' : '#2a2230'} />
    {/* curved tower wall */}
    <path d="M 0 0 Q 540 120 1080 0 L 1080 1180 L 0 1180 Z" fill={day ? '#a89c90' : '#241c2a'} />
    {/* arched window */}
    <rect x={780} y={380} width={160} height={260} rx={70} fill={day ? '#e8eef2' : '#1a2440'} />
    {/* the portrait */}
    <rect x={190} y={360} width={300} height={380} fill="#8a6a2a" />
    <rect x={210} y={380} width={260} height={340} fill={day ? '#c8bcae' : '#3a2e28'} />
    <g opacity={portrait}>
      <rect x={210} y={380} width={260} height={340} fill="#4a3a30" />
      <ellipse cx={340} cy={500} rx={60} ry={76} fill="#d8ccb8" />
      <path d="M 270 720 Q 340 560 410 720 Z" fill="#2a2024" />
      <path d="M 300 470 Q 340 430 380 470" stroke="#2a2024" strokeWidth={10} fill="none" />
      <circle cx={318} cy={500} r={7} fill="#2a2024" />
      <circle cx={362} cy={500} r={7} fill="#2a2024" />
    </g>
    {/* the bed */}
    <rect x={180} y={960} width={720} height={180} fill={day ? '#6a5446' : '#1a141c'} />
    <rect x={180} y={920} width={720} height={60} fill={day ? '#ece4d8' : '#4a4452'} />
    {soil > 0.01
      ? [[260, 940, 60], [420, 950, 46], [560, 935, 70], [720, 948, 52], [820, 940, 38]].map(([x, y, rx], i) => (
          <ellipse key={i} cx={x} cy={y} rx={rx * soil} ry={18 * soil} fill="#3a2a1a" opacity={0.9} />
        ))
      : null}
    <rect width={1080} height={1920} fill={INK} opacity={dark} />
    <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
  </g>
);

// =============================================================================
const Tale24Tower: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const loopBack = prog(f, F(60.4), F(61.4));
  const hookOp = Math.max(sceneOp(f, S.hook), loopBack);
  const titleOp = Math.max(1 - prog(f, F(6.8), F(7.6)), prog(f, F(62.6), F(64.0)));

  const label = (text: string, at: number, op: number, color = PALE, y = 340, size = 60) => (
    <text x={540} y={y} fill={color} fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={size} textAnchor="middle" opacity={op * prog(f, F(at), F(at) + 5)} style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.85))' }}>
      {text}
    </text>
  );

  const hookZoom = t > 60 ? 1 : 1 + 0.12 * EASE(prog(f, F(3.3), F(7.6)));
  const motherTurn = prog(f, F(11.1), F(11.6));
  const scream = prog(f, F(16.85), F(16.95)) * (1 - prog(f, F(16.95), F(17.6)));
  const wave = Math.sin(f * 0.12) * 6;
  const doorway = prog(f, F(30.9), F(31.4));
  const figureIn = prog(f, F(44.4), F(45.4));
  const lean = EASE(prog(f, F(48.6), F(51.5)));
  const portraitGone = 1 - prog(f, F(55.2), F(55.5));
  const soil = EASE(prog(f, F(57.5), F(58.4)));

  return (
    <AbsoluteFill style={{ background: INK }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a2a6a" />
            <stop offset="50%" stopColor="#c86a5a" />
            <stop offset="62%" stopColor="#f4b46a" />
          </linearGradient>
        </defs>

        {/* ---------- HOOK / LOOP: the house, the tower window ---------- */}
        <g opacity={hookOp} transform={`translate(820 460) scale(${hookZoom}) translate(-820 -460)`}>
          <rect width={1080} height={1920} fill="url(#dusk)" />
          <Manor f={f} />
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- THE DREAM: tea, silence, the mother ---------- */}
        <g opacity={sceneOp(f, S.dream)}>
          <rect width={1080} height={1920} fill="#1a2440" />
          <g transform={`translate(${wave} 0)`}>
            <rect x={200} y={940} width={680} height={40} fill="#0c1020" />
            <rect x={240} y={980} width={30} height={200} fill="#0c1020" />
            <rect x={810} y={980} width={30} height={200} fill="#0c1020" />
            {[300, 460, 620].map((x) => <Figure key={x} x={x} y={1000} s={0.9} fill="#0c1020" />)}
            <g transform={`translate(800 1000) rotate(${-8 * motherTurn})`}>
              <Figure x={0} y={0} s={1.0} fill="#0c1020" dress eyes={motherTurn} />
            </g>
          </g>
          <rect width={1080} height={1920} fill={DREAM} opacity={0.08} />
          {label('SILENT AT TEA', 9.2, 1 - prog(f, F(12.9), F(13.0)), DREAM, 340, 64)}
          {label('"THE ROOM IN THE TOWER"', 13.0, 1 - prog(f, F(16.8), F(16.9)), PALE, 340, 54)}
          {label('I WAKE SCREAMING', 16.9, 1, '#ff8a7a', 340, 66)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- PAUSE: the tower stair ---------- */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect width={1080} height={1920} fill="#14101a" />
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M ${540 - 400 + i * 20} ${1180 - i * 80} L ${540 + 400 - i * 20} ${1180 - i * 80} L ${540 + 360 - i * 20} ${1140 - i * 80} L ${540 - 360 + i * 20} ${1140 - i * 80} Z`} fill={`rgba(70,56,80,${0.9 - i * 0.07})`} />
          ))}
          <rect x={470} y={300} width={140} height={200} rx={60} fill={GLOW} opacity={0.6} />
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- I ARRIVE: it's the house ---------- */}
        <g opacity={sceneOp(f, S.arrive)}>
          <rect width={1080} height={1920} fill="url(#dusk)" />
          <Manor f={f} />
          <rect x={430} y={980} width={120} height={200} fill={GLOW} opacity={0.85 * doorway} />
          <g opacity={doorway}><Figure x={490} y={FLOOR} s={0.62} dress /></g>
          {label("IT'S THE HOUSE FROM MY DREAM", 29.1, 1 - prog(f, F(32.1), F(32.2)), PALE, 260, 48)}
          {label('"THE ROOM IN THE TOWER"', 32.2, 1, GLOW, 260, 54)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- THE PORTRAIT ---------- */}
        <g opacity={sceneOp(f, S.portrait)}>
          <TowerRoom f={f} />
          {label('THE WOMAN FROM MY DREAM', 37.4, 1 - prog(f, F(39.0), F(39.1)), PALE, 260, 50)}
          {label('LONG DEAD', 39.05, 1, '#ff8a7a', 260, 80)}
        </g>

        {/* ---------- NIGHT: at the foot of my bed ---------- */}
        <g opacity={sceneOp(f, S.night)}>
          <TowerRoom f={f} dark={0.45} />
          <g opacity={figureIn} transform={`translate(540 ${FLOOR}) scale(${1 + 0.7 * lean}) translate(-540 ${-FLOOR + 60 * lean})`}>
            <Figure x={540} y={FLOOR} s={1.4} fill="#c8c0b4" dress />
            <circle cx={526} cy={FLOOR - 426} r={7} fill="#1a1418" />
            <circle cx={554} cy={FLOOR - 426} r={7} fill="#1a1418" />
          </g>
          {label('DAMP EARTH', 43.2, 1 - prog(f, F(44.4), F(44.5)), PALE, 260, 70)}
          {label('AT THE FOOT OF MY BED', 44.5, 1 - prog(f, F(47.1), F(47.2)), '#ff8a7a', 260, 52)}
          {label("IT'S HER", 47.2, 1 - prog(f, F(49.6), F(49.7)), PALE, 260, 80)}
          {label('"I KNEW YOU WOULD COME"', 50.4, 1, '#ff8a7a', 260, 52)}
        </g>

        {/* ---------- MORNING ---------- */}
        <g opacity={sceneOp(f, S.morning)}>
          <TowerRoom f={f} day portrait={portraitGone} soil={soil} />
          {label('THE PORTRAIT IS GONE', 55.3, 1 - prog(f, F(57.5), F(57.6)), '#2a1a14', 260, 56)}
          {label('GRAVEYARD SOIL', 57.6, 1, '#4a2a14', 260, 70)}
        </g>
      </svg>

      <AbsoluteFill style={{ background: '#fff4e8', opacity: scream }} />

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: PALE, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>THE ROOM IN</div>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 120, color: GLOW, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)', marginTop: -16 }}>THE TOWER</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: PALE, opacity: 0.9, letterSpacing: 8 }}>A DREAM THAT CAME TRUE</div>
      </div>

      <Sequence from={F(19.64)} durationInFrames={F(6.2)}>
        <PauseCard title="PAUSE" subtitle="your recurring nightmare just came true. climb the tower?" durSec={6.2} accent={GLOW} y={300} />
      </Sequence>

      <Captions lines={VO} y={1480} accent={GLOW} />
      <ProgressBar color={GLOW} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#8b8fa5', opacity: 0.7 }}>
        retold from E. F. Benson, 1912
      </div>
    </AbsoluteFill>
  );
};

export default Tale24Tower;
