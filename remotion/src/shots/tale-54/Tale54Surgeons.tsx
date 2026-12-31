import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #54: "The Three Army Surgeons" (Brothers Grimm, KHM 118; inn maid POV)
// Retention rules v2: bright inn table + the plate at frame 0, danger in line 1, pause at 21.25s, 64.4s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale54Surgeons',
  durationInSeconds: 64.4,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const NIGHT = '#08070a';
const SKIN = '#d8b898';
const FLESH = '#b8484a';

const S = {
  hook: [0, 8.8],
  setup: [8.8, 15.0],
  cat: [15.0, 21.0],
  pause: [21.0, 28.3],
  replace: [28.3, 35.6],
  morning: [35.6, 41.7],
  hand: [41.7, 46.5],
  heart: [46.5, 50.8],
  eyes: [50.8, 56.5],
  gold: [56.5, 58.85],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Hand: React.FC<{ x: number; y: number; s?: number; rot?: number; color?: string }> = ({ x, y, s = 1, rot = 0, color = SKIN }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-40} y={-30} width={80} height={70} rx={22} fill={color} />
    {[-34, -12, 10, 30].map((fx, i) => <rect key={fx} x={fx} y={-80 - (i === 1 || i === 2 ? 10 : 0)} width={18} height={60} rx={9} fill={color} />)}
    <rect x={-62} y={-20} width={36} height={18} rx={9} fill={color} transform="rotate(-30 -44 -11)" />
    <rect x={-40} y={36} width={80} height={14} rx={4} fill={FLESH} />
  </g>
);
const Heart: React.FC<{ x: number; y: number; s?: number; beat?: number }> = ({ x, y, s = 1, beat = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + beat)})`}>
    <path d="M 0 40 C -70 -10 -50 -70 0 -36 C 50 -70 70 -10 0 40 Z" fill="#a8282e" />
    <rect x={-8} y={-62} width={16} height={30} rx={6} fill="#c84a4e" />
  </g>
);
const Eye: React.FC<{ x: number; y: number; r?: number; cat?: boolean; glow?: number }> = ({ x, y, r = 26, cat = false, glow = 0 }) => (
  <g>
    {glow > 0 ? <circle cx={x} cy={y} r={r * 2.2} fill="#d8f040" opacity={0.25 * glow} /> : null}
    <circle cx={x} cy={y} r={r} fill={cat ? '#d8e040' : '#f4f0e8'} />
    {cat ? <ellipse cx={x} cy={y} rx={r * 0.18} ry={r * 0.85} fill="#111" /> : <circle cx={x} cy={y} r={r * 0.45} fill="#3a6aa8" />}
  </g>
);
const Man: React.FC<{ x: number; y: number; s?: number; coat?: string }> = ({ x, y, s = 1, coat = '#3a4a6a' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 300 L -70 40 Q 0 0 70 40 L 90 300 Z" fill={coat} />
    <circle cx={0} cy={-30} r={60} fill={SKIN} />
    <path d="M -60 -50 Q 0 -110 60 -50 L 60 -70 Q 0 -120 -60 -70 Z" fill="#2a1e14" />
  </g>
);

// =============================================================================
const Tale54Surgeons: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(58.85), F(59.15));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8.85 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.0), F(3.6)), prog(f, F(61.1), F(62.1)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const flick = 0.85 + 0.15 * Math.sin(f * 0.4) * Math.sin(f * 0.13);
  const beat = 0.04 * Math.max(0, Math.sin(f * 0.35));
  const part = (at: number) => Math.max(loopState, t < 8.85 ? prog(f, F(at), F(at) + 5) : 0);
  const salve = prog(f, F(9.9), F(10.4));
  const lick = Math.sin(f * 0.5) * 6;
  const catIn = prog(f, F(18.4), F(18.8));
  const pauseDim = prog(f, F(21.25), F(21.6)) * (1 - prog(f, F(27.7), F(28.1)));
  const it = (at: number) => prog(f, F(at), F(at) + 6);
  const dawn = prog(f, F(35.8), F(37.0));
  const ride = prog(f, F(40.2), F(41.6));
  const reach = prog(f, F(43.4), F(44.3));
  const root = Math.sin(f * 0.6) * 8;
  const noon = prog(f, F(54.2), F(54.6));
  const coins = prog(f, F(57.4), F(57.9));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright inn table, a hand, a heart and two eyes on a plate */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#f2dcb0" />
          <rect x={0} y={380} width={1080} height={30} fill="#8a5a32" />
          <rect x={120} y={470} width={250} height={300} fill="#9ad0f0" stroke="#7a5232" strokeWidth={14} />
          <circle cx={810} cy={600} r={180} fill={AMBER} opacity={0.18 * flick} />
          <rect x={790} y={560} width={40} height={130} fill="#f4ecd8" />
          <path d="M 790 560 Q 810 500 830 560 Z" fill="#ffd060" />
          <rect x={0} y={880} width={1080} height={470} fill="#8a5a32" />
          <ellipse cx={540} cy={960} rx={330} ry={80} fill="#e8e4dc" />
          <ellipse cx={540} cy={960} rx={280} ry={60} fill="#f6f2ea" />
          <g opacity={part(3.28)}><Hand x={380} y={950} s={0.8} rot={-70} /></g>
          <g opacity={part(4.08)}><Heart x={560} y={950} s={0.85} beat={beat} /></g>
          <g opacity={part(4.94)}><Eye x={700} y={940} r={22} /><Eye x={760} y={960} r={22} /></g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the three surgeons, the glowing salve */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#2a1c10" />
          <circle cx={540} cy={760} r={480} fill={AMBER} opacity={0.08 * flick} />
          <Man x={230} y={820} s={0.95} coat="#3a4a6a" />
          <Man x={540} y={780} s={1.05} coat="#5a2a2a" />
          <Man x={850} y={820} s={0.95} coat="#2a4a3a" />
          <g transform="translate(540 1110)">
            <circle cx={0} cy={0} r={150} fill="#9af0c0" opacity={0.25 * salve} />
            <rect x={-60} y={-60} width={120} height={110} rx={18} fill="#c8d8c8" />
            <rect x={-66} y={-78} width={132} height={30} rx={8} fill="#6a5a3a" />
            <ellipse cx={0} cy={0} rx={40} ry={22} fill="#7af0b0" opacity={0.4 + 0.6 * salve} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CAT + PAUSE: cupboard open, the cat licking the empty plate */}
        <g opacity={Math.max(sceneOp(f, S.cat), sceneOp(f, S.pause))}>
          <rect width={1080} height={1350} fill="#1e140c" />
          <circle cx={540} cy={760} r={460} fill={AMBER} opacity={0.06 * flick} />
          <rect x={200} y={400} width={680} height={860} fill="#4a2e1a" />
          <rect x={230} y={430} width={620} height={800} fill="#1a100a" />
          <rect x={230} y={760} width={620} height={24} fill="#5a3a22" />
          <rect x={60} y={400} width={140} height={860} fill="#5a3a22" transform="skewY(-8)" />
          <ellipse cx={600} cy={750} rx={150} ry={28} fill="#e8e4dc" />
          <g opacity={catIn} transform={`translate(420 690)`}>
            <ellipse cx={0} cy={30} rx={110} ry={60} fill="#2a2a2e" />
            <circle cx={100} cy={-10} r={52} fill="#2a2a2e" />
            <path d="M 66 -50 L 80 -100 L 100 -56 Z" fill="#2a2a2e" />
            <path d="M 112 -56 L 134 -100 L 144 -44 Z" fill="#2a2a2e" />
            <ellipse cx={92} cy={-16} rx={8} ry={12} fill="#d8e040" />
            <ellipse cx={124} cy={-16} rx={8} ry={12} fill="#d8e040" />
            <ellipse cx={150 + lick * 0.4} cy={22} rx={12} ry={8} fill="#e86a8a" />
            <path d="M -100 40 Q -170 -20 -140 -80" stroke="#2a2a2e" strokeWidth={22} fill="none" strokeLinecap="round" />
          </g>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* REPLACE: night gallows, three substitutes appear */}
        <g opacity={sceneOp(f, S.replace)}>
          <rect width={1080} height={1350} fill="#0a0e18" />
          <circle cx={860} cy={500} r={56} fill="#dfe8f5" opacity={0.85} />
          <rect x={0} y={1080} width={1080} height={270} fill="#121612" />
          <rect x={140} y={560} width={30} height={520} fill="#2a2018" />
          <rect x={140} y={560} width={300} height={26} fill="#2a2018" />
          <line x1={400} y1={586} x2={400} y2={720} stroke="#6a5a3a" strokeWidth={6} />
          <g opacity={it(31.5)}><Hand x={330} y={1000} s={0.9} rot={-80} color="#b8a888" /></g>
          <g opacity={it(32.85)}><Heart x={560} y={1000} s={0.95} beat={beat} /></g>
          <g opacity={it(33.95)}><Eye x={740} y={990} r={26} cat glow={1} /><Eye x={810} y={1010} r={26} cat glow={1} /></g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* MORNING: sunrise, the salve, they ride away */}
        <g opacity={sceneOp(f, S.morning)}>
          <rect width={1080} height={1350} fill="#3a2a3a" />
          <rect width={1080} height={1350} fill="#f4c890" opacity={0.85 * dawn} />
          <circle cx={540} cy={1000} r={130} fill="#fff0b0" opacity={dawn} />
          <rect x={0} y={1000} width={1080} height={350} fill="#6a8a4a" />
          <g transform={`translate(${-ride * 700} 0)`}>
            <Man x={260} y={760} s={0.85} coat="#3a4a6a" />
            <Man x={540} y={740} s={0.9} coat="#5a2a2a" />
            <Man x={820} y={760} s={0.85} coat="#2a4a3a" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* HAND: the new hand slips into a stranger's pocket */}
        <g opacity={sceneOp(f, S.hand)}>
          <rect width={1080} height={1350} fill="#d8c8a8" />
          <rect x={0} y={1150} width={1080} height={200} fill="#9a8a6a" />
          <Man x={760} y={760} s={1.1} coat="#6a4a2a" />
          <rect x={620} y={980} width={120} height={90} rx={10} fill="#4a301a" />
          <circle cx={680} cy={1000} r={22} fill="#e8c040" opacity={1 - reach * 0.8} />
          <path d={`M 0 ${1080 - reach * 40} L ${300 + reach * 260} ${1040 - reach * 40} L ${300 + reach * 260} ${1100 - reach * 40} L 0 ${1140 - reach * 40} Z`} fill="#3a4a6a" />
          <Hand x={330 + reach * 270} y={1060 - reach * 40} s={0.75} rot={90} color="#b8a888" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* HEART: on his knees, rooting in the mud */}
        <g opacity={sceneOp(f, S.heart)}>
          <rect width={1080} height={1350} fill="#a8b8c8" />
          <rect x={0} y={1000} width={1080} height={350} fill="#5a4030" />
          <ellipse cx={540} cy={1060} rx={360} ry={50} fill="#3a2a1e" />
          <g transform={`translate(0 ${root})`}>
            <path d="M 380 1040 L 440 860 Q 560 820 680 880 L 720 1040 Z" fill="#5a2a2a" />
            <circle cx={360} cy={980} r={60} fill={SKIN} />
            <ellipse cx={312} cy={1010} rx={26} ry={18} fill="#e8a0a0" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* EYES: sees in the dark; blind at noon */}
        <g opacity={sceneOp(f, S.eyes)}>
          <rect width={1080} height={1350} fill="#06080e" />
          <rect width={1080} height={1350} fill="#f4e8b8" opacity={noon} />
          <circle cx={540} cy={500} r={80} fill="#fff6c8" opacity={noon} />
          <Man x={540} y={820} s={1.4} coat="#2a4a3a" />
          <g opacity={1 - noon}><Eye x={510} y={770} r={18} cat glow={1} /><Eye x={570} y={770} r={18} cat glow={1} /></g>
          <g opacity={noon}>
            <rect x={480} y={756} width={120} height={28} rx={8} fill="#2a2a2e" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* GOLD: they came back for my master's gold */}
        <g opacity={sceneOp(f, S.gold)}>
          <rect width={1080} height={1350} fill="#2a1c10" />
          <circle cx={540} cy={900} r={360} fill={AMBER} opacity={0.12 * flick} />
          <rect x={0} y={1000} width={1080} height={350} fill="#6a4226" />
          <g opacity={coins}>
            {Array.from({ length: 14 }, (_, i) => (
              <ellipse key={i} cx={360 + (i % 7) * 60} cy={1000 - Math.floor(i / 7) * 30 - (i % 3) * 6} rx={34} ry={14} fill="#e8c040" stroke="#a88020" strokeWidth={4} />
            ))}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(3.28), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: '#ffffff', textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>A HAND. A HEART. TWO EYES.</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(6.1), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#c0141a', textShadow: '0 0 18px rgba(255,255,255,0.9)' }}>GUARD THEM OVERNIGHT</div>
        </>
      ) : null}

      {/* labels */}
      {label('A MAGIC SALVE', 9.9, 11.9, AMBER, 62)}
      {label('WHOLE BY MORNING', 11.96, 14.9, PALE, 62)}
      {label('ONE MINUTE', 16.45, 18.35, PALE, 66)}
      {label('THE CAT', 18.4, 19.7, AMBER, 70)}
      {label('THE EMPTY PLATE', 19.7, 20.95, RED, 62)}
      {label('A GALLOWS HAND', 31.5, 32.8, PALE, 62)}
      {label("A PIG'S HEART", 32.85, 33.9, RED, 64)}
      {label("THE CAT'S EYES", 33.95, 35.5, AMBER, 64)}
      {label('THE SALVE', 36.6, 37.9, '#2a1a10', 62)}
      {label('IT ALL GREW BACK', 37.9, 39.2, '#2a1a10', 60)}
      {label('RODE AWAY', 40.2, 41.6, '#2a1a10', 66)}
      {label('THE THIEF\'S HAND', 42.4, 43.7, '#2a1a10', 60)}
      {label('KEPT STEALING', 43.75, 46.4, '#c0141a', 66)}
      {label('ON HIS KNEES', 47.5, 48.5, '#2a1a10', 62)}
      {label('ROOTING LIKE A PIG', 48.55, 50.7, '#c0141a', 60)}
      {label('SEES IN THE DARK', 51.75, 53.95, AMBER, 60)}
      {label('BLIND AT NOON', 54.0, 56.4, '#c0141a', 66)}
      {label("MY MASTER'S GOLD", 56.6, 58.75, AMBER, 62)}

      <Sequence from={F(21.25)} durationInFrames={F(6.9)}>
        <PauseCard title="PAUSE" subtitle="three men wake at dawn wanting their body parts back. what do you put on the plate?" durSec={6.9} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>THE THREE SURGEONS</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>BROTHERS GRIMM</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        after the Brothers Grimm · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale54Surgeons;
