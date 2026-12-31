import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #49: "Vasilisa and Baba Yaga" (Russian folk tale; Vasilisa POV)
// Retention rules v2: bright birch forest + bone fence at frame 0, danger in line 1, pause at 20.90s, 65.7s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale49Yaga',
  durationInSeconds: 65.7,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const BONE = '#ece4d0';
const GLOW = '#ffcf3a';
const NIGHT = '#08070a';

const S = {
  hook: [0, 6.95],
  setup: [6.95, 13.6],
  hut: [13.6, 20.6],
  pause: [20.6, 27.9],
  tasks: [27.9, 34.9],
  doll: [34.9, 40.6],
  ask: [40.6, 46.35],
  skull: [46.35, 52.75],
  end: [52.75, 59.55],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Skull: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 ? <circle cx={0} cy={0} r={90} fill={GLOW} opacity={0.22 * glow} /> : null}
    <path d="M -36 -10 Q -36 -52 0 -52 Q 36 -52 36 -10 Q 36 14 22 20 L 22 34 L -22 34 L -22 20 Q -36 14 -36 -10 Z" fill={BONE} />
    <ellipse cx={-14} cy={-10} rx={10} ry={12} fill={glow > 0.05 ? GLOW : '#2a2420'} />
    <ellipse cx={14} cy={-10} rx={10} ry={12} fill={glow > 0.05 ? GLOW : '#2a2420'} />
    <polygon points="0,4 -6,14 6,14" fill="#2a2420" />
    {[-12, -4, 4, 12].map((tx) => <line key={tx} x1={tx} y1={22} x2={tx} y2={34} stroke="#2a2420" strokeWidth={3} />)}
  </g>
);

const Fence: React.FC<{ x0: number; y: number; n: number; glow?: number; gap?: number }> = ({ x0, y, n, glow = 0, gap = 110 }) => (
  <g>
    <rect x={x0 - 20} y={y + 60} width={(n - 1) * gap + 40} height={14} fill={BONE} opacity={0.85} />
    <rect x={x0 - 20} y={y + 150} width={(n - 1) * gap + 40} height={14} fill={BONE} opacity={0.85} />
    {Array.from({ length: n }, (_, i) => (
      <g key={i}>
        <rect x={x0 + i * gap - 10} y={y} width={20} height={240} rx={8} fill={BONE} />
        <Skull x={x0 + i * gap} y={y - 30} s={0.8} glow={glow} />
      </g>
    ))}
  </g>
);

const Girl: React.FC<{ x: number; y: number; s?: number; op?: number; flip?: boolean }> = ({ x, y, s = 1, op = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={op}>
    <path d="M -50 0 L 50 0 L 80 210 L -80 210 Z" fill="#b8282a" />
    <rect x={-30} y={210} width={20} height={50} fill="#3a2a20" />
    <rect x={10} y={210} width={20} height={50} fill="#3a2a20" />
    <circle cx={0} cy={-40} r={40} fill="#f0c8a0" />
    <path d="M -44 -50 Q 0 -100 44 -50 L 44 -30 Q 0 -60 -44 -30 Z" fill="#e8d860" />
    <path d="M 30 -30 Q 70 40 50 120" stroke="#c8a040" strokeWidth={16} fill="none" strokeLinecap="round" />
  </g>
);

const Doll: React.FC<{ x: number; y: number; s?: number; op?: number; glow?: number }> = ({ x, y, s = 1, op = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    {glow > 0 ? <circle cx={0} cy={20} r={160} fill={AMBER} opacity={0.18 * glow} /> : null}
    <path d="M -40 0 L 40 0 L 60 130 L -60 130 Z" fill="#d43a3a" />
    <path d="M -40 40 L 40 40" stroke="#f2c040" strokeWidth={8} />
    <circle cx={0} cy={-26} r={32} fill="#f4dcc0" />
    <path d="M -38 -30 Q 0 -80 38 -30 L 46 6 Q 0 -10 -46 6 Z" fill="#2a6ab0" />
    <circle cx={-10} cy={-24} r={4} fill="#1a1a1a" />
    <circle cx={10} cy={-24} r={4} fill="#1a1a1a" />
    <path d="M -8 -12 Q 0 -6 8 -12" stroke="#c83a3a" strokeWidth={3} fill="none" />
  </g>
);

const Yaga: React.FC<{ x: number; y: number; s?: number; op?: number; squint?: number; mouth?: number }> = ({ x, y, s = 1, op = 1, squint = 0, mouth = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -110 60 Q -60 -20 30 0 L 130 520 L -170 520 Z" fill="#2a2420" />
    <circle cx={0} cy={-40} r={84} fill="#9aa07a" />
    <path d="M -96 -60 Q -20 -170 96 -70 L 110 40 Q 80 -40 60 -80 Q -30 -100 -80 -20 Z" fill="#4a3a52" />
    <path d="M 40 -40 L 140 10 L 46 6 Z" fill="#8a9068" />
    <ellipse cx={-10} cy={-56} rx={14} ry={14 * (1 - 0.8 * squint)} fill="#1a1a10" />
    <ellipse cx={34} cy={-56} rx={12} ry={12 * (1 - 0.8 * squint)} fill="#1a1a10" />
    <circle cx={-10} cy={-56} r={4} fill={RED} opacity={1 - squint * 0.6} />
    <path d={`M -30 ${10 - mouth * 4} Q 10 ${30 + mouth * 30} 40 ${6 - mouth * 4}`} fill="#1a0a0a" stroke="#1a0a0a" strokeWidth={6} />
    {[-20, -6, 8, 22].map((tx) => <rect key={tx} x={tx} y={12 + mouth * 2} width={8} height={12 + mouth * 8} fill="#8a8e96" />)}
    <path d="M -60 140 L -150 300" stroke="#9aa07a" strokeWidth={22} strokeLinecap="round" />
    {[-160, -150, -140].map((nx, i) => <line key={nx} x1={-150} y1={300} x2={nx - 10} y2={340 + i * 4} stroke="#9aa07a" strokeWidth={8} strokeLinecap="round" />)}
  </g>
);

// hut on chicken legs; turn: 0 = side-on, 1 = facing; door opens with doorOpen
const Hut: React.FC<{ x: number; y: number; s?: number; turn: number; doorOpen?: number; bob: number }> = ({ x, y, s = 1, turn, doorOpen = 0, bob }) => (
  <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
    {[-80, 80].map((lx, i) => (
      <g key={lx}>
        <path d={`M ${lx} 0 L ${lx + (i ? 30 : -30)} 160 L ${lx} 300`} stroke="#d8a040" strokeWidth={26} fill="none" strokeLinejoin="round" />
        {[-40, 0, 40].map((tx) => <line key={tx} x1={lx} y1={300} x2={lx + tx} y2={330} stroke="#d8a040" strokeWidth={12} strokeLinecap="round" />)}
      </g>
    ))}
    <g transform={`scale(${0.6 + 0.4 * turn} 1)`}>
      <rect x={-200} y={-340} width={400} height={340} fill="#4a3424" />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-200} y1={-300 + i * 68} x2={200} y2={-300 + i * 68} stroke="#2a1c12" strokeWidth={8} />)}
      <polygon points="-240,-340 0,-520 240,-340" fill="#3a2a1a" />
      <g opacity={turn}>
        <rect x={-60} y={-230} width={120} height={230} fill="#1a1008" />
        <rect x={-60} y={-230} width={120 * (1 - doorOpen * 0.8)} height={230} fill="#6a4a2a" />
        <rect x={-60} y={-230} width={120} height={230} fill={GLOW} opacity={0.5 * doorOpen} />
      </g>
      <rect x={110} y={-260} width={60} height={60} fill={GLOW} opacity={0.4 + 0.3 * turn} />
    </g>
  </g>
);

// =============================================================================
const Tale49Yaga: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(59.55), F(59.85));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.0 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.0), F(3.6)), prog(f, F(62.9), F(63.9)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const flick = 0.85 + 0.15 * Math.sin(f * 0.4) * Math.sin(f * 0.13);
  const bob = Math.sin(f * 0.12) * 10;
  const turn = EASE(prog(f, F(15.8), F(16.7)));
  const fenceGlow = prog(f, F(18.7), F(19.3));
  const pauseDim = prog(f, F(20.9), F(21.3)) * (1 - prog(f, F(27.2), F(27.6)));
  const door = Math.max(t > 20.6 ? 1 : 0, 0) * prog(f, F(22.6), F(23.2));
  const eat = prog(f, F(33.4), F(33.8));
  const sorted = prog(f, F(38.2), F(38.9));
  const squint = prog(f, F(41.6), F(42.0));
  const shriek = prog(f, F(46.9), F(47.2));
  const runX = EASE(prog(f, F(49.4), F(52.6)));
  const stare = prog(f, F(54.4), F(55.0));
  const ash = prog(f, F(57.6), F(58.3));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="day49" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9cc8ea" />
            <stop offset="100%" stopColor="#eef4f2" />
          </linearGradient>
        </defs>

        {/* HOOK / LOOP: bright birch forest, Vasilisa on the path, the bone fence ahead */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="url(#day49)" />
          {[60, 230, 880, 1010].map((bx, i) => (
            <g key={bx}>
              <rect x={bx - 16} y={300 + (i % 2) * 40} width={32} height={720} fill="#f4f2ea" />
              {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={bx - 16} y={380 + k * 120 + (i % 2) * 40} width={20} height={10} fill="#2a2a2a" />)}
              <circle cx={bx} cy={300 + (i % 2) * 40} r={110} fill="#7ab05a" />
            </g>
          ))}
          <rect x={0} y={1000} width={1080} height={350} fill="#8ab866" />
          <path d="M 120 1350 Q 380 1100 520 1000 L 600 1000 Q 520 1120 420 1350 Z" fill="#c8b088" />
          <Fence x0={560} y={780} n={4} gap={120} />
          <Girl x={280} y={860} s={0.9} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: mother's deathbed, the little doll */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#1c140e" />
          <circle cx={540} cy={820} r={360} fill={AMBER} opacity={0.08 * flick} />
          <rect x={140} y={900} width={800} height={160} fill="#3a2a1c" />
          <rect x={140} y={860} width={800} height={60} fill="#e8e0d0" opacity={0.7} />
          <circle cx={240} cy={850} r={56} fill="#d8c8b0" opacity={0.8} />
          <path d="M 300 880 Q 420 840 520 900" stroke="#d8c8b0" strokeWidth={26} strokeLinecap="round" fill="none" opacity={prog(f, F(8.6), F(9.2))} />
          <Doll x={560} y={700} s={1.3} op={Math.max(0.3, prog(f, F(9.1), F(9.6)))} glow={prog(f, F(11.8), F(12.4))} />
          <rect x={820} y={760} width={30} height={90} fill="#e8dcc0" />
          <path d={`M 835 760 Q ${825 + 10 * flick} 730 835 710 Q ${845 - 10 * flick} 730 835 760 Z`} fill={AMBER} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* HUT: night clearing, hut turns to face me, skulls light up */}
        <g opacity={Math.max(sceneOp(f, S.hut), sceneOp(f, S.pause))}>
          <rect width={1080} height={1350} fill="#0a0e16" />
          {[40, 170, 920, 1040].map((bx) => <rect key={bx} x={bx - 14} y={300} width={28} height={800} fill="#1a1e24" />)}
          <rect x={0} y={1080} width={1080} height={270} fill="#10140e" />
          <Hut x={540} y={900} s={0.95} turn={Math.max(t > 20.6 ? 1 : 0, turn)} doorOpen={door} bob={bob} />
          <Fence x0={120} y={1000} n={8} gap={120} glow={Math.max(t > 20.6 ? 1 : 0, fenceGlow)} />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* TASKS: Baba Yaga, the grain, "or I eat you" */}
        <g opacity={sceneOp(f, S.tasks)}>
          <rect width={1080} height={1350} fill="#1a120c" />
          <rect x={0} y={1080} width={1080} height={270} fill="#120c08" />
          <circle cx={820} cy={980} r={200} fill="#ff7a2a" opacity={0.12 * flick} />
          <rect x={700} y={880} width={240} height={200} fill="#3a2a20" />
          <Yaga x={320} y={680} s={1.05} mouth={eat} />
          <g opacity={prog(f, F(30.8), F(31.3))}>
            <ellipse cx={780} cy={1180} rx={180} ry={60} fill="#c8a860" />
            {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={640 + ((i * 37) % 280)} cy={1150 + ((i * 23) % 50)} r={5} fill={i % 3 ? '#8a6a30' : '#3a2a1a'} />)}
          </g>
          <rect width={1080} height={1350} fill={RED} opacity={0.16 * eat * (1 - prog(f, F(34.4), F(34.9)))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* DOLL: fed the last crust; by morning, sorted */}
        <g opacity={sceneOp(f, S.doll)}>
          <rect width={1080} height={1350} fill={sorted > 0.5 ? '#2a2620' : '#0e0c10'} />
          <rect width={1080} height={1350} fill="#3a3428" opacity={sorted * 0.6} />
          <rect x={160} y={980} width={760} height={30} fill="#5a3a1e" />
          <Doll x={540} y={830} s={1.0} glow={1 - sorted * 0.5} />
          <path d="M 640 960 Q 680 930 720 960 L 716 980 L 644 980 Z" fill="#c89a5a" opacity={1 - prog(f, F(37.6), F(38.0))} />
          <g opacity={sorted}>
            <ellipse cx={300} cy={970} rx={110} ry={34} fill="#c8a860" />
            <ellipse cx={800} cy={970} rx={110} ry={34} fill="#3a2a1a" />
            {[0, 1, 2, 3, 4, 5].map((i) => <text key={i} x={200 + i * 140} y={720 + (i % 2) * 60} fontSize={44} fill={GLOW} opacity={0.7}>✦</text>)}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ASK: Baba Yaga squints */}
        <g opacity={sceneOp(f, S.ask)}>
          <rect width={1080} height={1350} fill="#140e0a" />
          <circle cx={540} cy={820} r={380} fill="#ff7a2a" opacity={0.08 * flick} />
          <Yaga x={540} y={820} s={1.7} squint={squint} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SKULL: thrown out with a glowing skull on a stick */}
        <g opacity={sceneOp(f, S.skull)}>
          <rect width={1080} height={1350} fill="#0a0e16" />
          <rect x={0} y={1080} width={1080} height={270} fill="#10140e" />
          <g opacity={1 - runX * 0.7}>
            <Yaga x={260} y={650} s={0.8} mouth={shriek} />
          </g>
          <g transform={`translate(${520 + runX * 260} 0)`} opacity={prog(f, F(49.3), F(49.8))}>
            <Girl x={0} y={830} s={0.85} />
            <line x1={50} y1={900} x2={110} y2={700} stroke="#5a3a1e" strokeWidth={12} strokeLinecap="round" />
            <Skull x={112} y={668} s={1.0} glow={prog(f, F(50.5), F(51.0))} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: at home, the skull stares; by morning, ash */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#120e0c" />
          <rect x={0} y={1080} width={1080} height={270} fill="#0e0a08" />
          <rect x={100} y={1000} width={300} height={24} fill="#4a3020" />
          <Skull x={250} y={950} s={1.3} glow={Math.max(0.4, stare)} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <polygon points={`270,940 ${640 + i * 140},${760} ${640 + i * 140},${840}`} fill={GLOW} opacity={0.18 * stare * (1 - ash)} />
              <g opacity={1 - ash}>
                <path d={`M ${600 + i * 140} 820 L ${680 + i * 140} 820 L ${700 + i * 140} 1080 L ${580 + i * 140} 1080 Z`} fill="#2a1e26" />
                <circle cx={640 + i * 140} cy={790} r={38} fill="#2a1e26" />
              </g>
              <ellipse cx={640 + i * 140} cy={1080} rx={60 * ash} ry={18 * ash} fill="#6a6460" />
            </g>
          ))}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(3.1), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: '#ffffff', textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>TO BABA YAGA</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(4.4), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: '#c0141a', textShadow: '0 0 18px rgba(255,255,255,0.9)' }}>A FENCE OF HUMAN BONES</div>
        </>
      ) : null}

      {/* labels */}
      {label('MY MOTHER', 7.6, 9.1, AMBER, 66)}
      {label('A LITTLE DOLL', 9.15, 10.4, PALE, 66)}
      {label('"FEED HER"', 10.45, 11.75, AMBER, 66)}
      {label('"SHE WILL HELP YOU"', 11.8, 13.4, PALE, 60)}
      {label('CHICKEN LEGS', 14.8, 15.8, AMBER, 66)}
      {label('IT TURNED TO FACE ME', 15.85, 17.3, PALE, 58)}
      {label('GLOWING EYES', 18.75, 20.4, GLOW, 70)}
      {label('"WORK FOR IT"', 29.6, 30.8, AMBER, 64)}
      {label('SORT THE GRAIN', 30.85, 31.9, PALE, 62)}
      {label('COOK MY SUPPER', 31.95, 33.1, PALE, 62)}
      {label('"OR I EAT YOU"', 33.15, 34.7, RED, 70)}
      {label('MY LAST CRUST', 36.7, 38.1, PALE, 62)}
      {label('EVERY TASK WAS DONE', 38.2, 40.4, AMBER, 58)}
      {label('"HOW DID YOU DO IT?"', 42.65, 44.4, RED, 58)}
      {label("MY MOTHER'S BLESSING", 44.5, 46.2, AMBER, 58)}
      {label('"NO BLESSINGS IN MY HOUSE!"', 47.6, 49.2, RED, 50)}
      {label('A GLOWING SKULL', 50.5, 52.5, GLOW, 64)}
      {label('THE EYES STARED', 54.4, 56.9, GLOW, 62)}
      {label('ASH', 57.95, 59.4, PALE, 100)}

      <Sequence from={F(20.9)} durationInFrames={F(6.3)}>
        <PauseCard title="PAUSE" subtitle="a witch who eats people opens her door. she asks why you came. what do you say?" durSec={6.3} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>BABA YAGA</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>RUSSIAN FOLK TALE</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        after the Russian folk tale · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale49Yaga;
