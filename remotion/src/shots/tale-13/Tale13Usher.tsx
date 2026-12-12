import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #13: The Fall of the House of Usher (Poe, 1839), told by Roderick
// Retention rules v2: glowing-crack mansion as frame 0; danger in line 1; pause at ~21s; 67s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale13Usher',
  durationInSeconds: 67.1,
  fps: 30,
  width: 1080,
  height: 1920,
};

const INK = '#05060a';
const PALE = '#f7ecd0';
const GOLD = '#ffcf6b';
const CRACK = '#ff7a3a';
const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const LAKE = 1180;

const S = {
  hook: [0, 4.6],
  sister: [4.6, 12.6],
  vault: [12.6, 20.6],
  pause: [20.6, 26.2],
  seal: [26.2, 29.6],
  storm: [29.6, 37.6],
  heard: [37.6, 44.4],
  stairs: [44.4, 46.9],
  door: [46.9, 51.1],
  fall: [51.1, 62.2],
  end: [62.2, 67.1],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) =>
  Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the crack: a jagged path from roof to lake
const CRACK_PATH = 'M 560 520 L 548 600 L 572 660 L 540 740 L 566 820 L 536 900 L 560 980 L 544 1060 L 562 1180';

const Mansion: React.FC<{ crack: number; split?: number; sink?: number; f: number; lit?: number }> = ({ crack, split = 0, sink = 0, f, lit = 1 }) => (
  <g transform={`translate(0 ${520 * sink})`} opacity={1 - 0.6 * sink}>
    <g transform={`translate(${-40 * split} 0) rotate(${-4 * split} 540 ${LAKE})`}>
      <path d={`M 160 ${LAKE} L 160 640 L 230 560 L 300 640 L 300 600 L 420 520 L 540 600 L 540 ${LAKE} Z`} fill="#0c0a12" />
      {[220, 400, 470].map((x, i) => <rect key={i} x={x} y={720 + (i % 2) * 140} width={40} height={60} fill={GOLD} opacity={0.55 * lit * (0.8 + 0.2 * Math.sin(f * 0.2 + i))} />)}
    </g>
    <g transform={`translate(${40 * split} 0) rotate(${4 * split} 540 ${LAKE})`}>
      <path d={`M 540 600 L 660 520 L 780 600 L 780 640 L 850 560 L 920 640 L 920 ${LAKE} L 540 ${LAKE} Z`} fill="#0c0a12" />
      {[600, 700, 840].map((x, i) => <rect key={i} x={x} y={760 + (i % 2) * 120} width={40} height={60} fill={GOLD} opacity={0.55 * lit * (0.8 + 0.2 * Math.sin(f * 0.25 + i))} />)}
    </g>
    <path d={CRACK_PATH} fill="none" stroke={CRACK} strokeWidth={6 + 26 * split} strokeDasharray="900" strokeDashoffset={900 * (1 - crack)} style={{ filter: `drop-shadow(0 0 ${10 + 30 * split}px ${CRACK})` }} />
  </g>
);

const Lake: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={0} y={LAKE} width={1080} height={740} fill="#06070c" />
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x={((i * 151 + f * 0.8) % 1200) - 100} y={LAKE + 30 + i * 22} width={160} height={3} fill="#2a2a40" opacity={0.6} />
    ))}
  </g>
);

const Person: React.FC<{ x: number; y: number; s?: number; shroud?: boolean; lean?: number; arm?: number; flip?: boolean }> = ({ x, y, s = 1, shroud, lean = 0, arm = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${lean})`} fill={shroud ? '#e8e2d6' : INK}>
    <circle cx={0} cy={-300} r={34} />
    {shroud ? (
      <>
        <path d="M -40 -330 Q 0 -360 40 -330 L 70 0 L -70 0 Z" />
        {[[-20, -200], [14, -150], [-8, -90], [24, -240]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={10 + (i % 2) * 6} fill="#8a1020" opacity={0.85} />)}
      </>
    ) : (
      <>
        <path d="M -48 -262 Q 0 -280 48 -262 L 62 -110 L -62 -110 Z" />
        <rect x={-40} y={-112} width={26} height={112} rx={10} />
        <rect x={14} y={-112} width={26} height={112} rx={10} />
      </>
    )}
    <g transform={`translate(36 -240) rotate(${-150 * arm + 20})`}>
      <rect x={-11} y={0} width={22} height={120} rx={11} />
    </g>
  </g>
);

const Coffin: React.FC<{ x: number; y: number; lid: number; face?: number; f: number }> = ({ x, y, lid, face = 1, f }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -300 -60 L -230 -120 L 300 -120 L 340 -60 L 300 0 L -230 0 Z" fill="#2a1a10" stroke="#4a2e1a" strokeWidth={6} />
    {/* Madeline inside */}
    <g opacity={face}>
      <ellipse cx={-150} cy={-62} rx={50} ry={40} fill="#efe2d6" />
      <circle cx={-170} cy={-52} r={12} fill="#e88a8a" opacity={0.6} />
      <path d="M -165 -40 Q -150 -32 -135 -40" stroke="#a04050" strokeWidth={4} fill="none" />
      <path d="M -100 -80 L 280 -80 L 280 -40 L -100 -40 Z" fill="#e8e2d6" />
    </g>
    {/* the lid */}
    <g transform={`translate(0 ${-220 * (1 - lid)}) rotate(${-12 * (1 - lid)} -300 -60)`} opacity={0.3 + 0.7 * lid}>
      <path d="M -300 -64 L -230 -126 L 300 -126 L 340 -64 L 300 -10 L -230 -10 Z" fill="#3a2414" stroke="#5a3a20" strokeWidth={6} />
      <path d="M 20 -110 L 20 -30 M -20 -70 L 60 -70" stroke="#8a6a3a" strokeWidth={8} />
    </g>
  </g>
);

// =============================================================================
const Tale13Usher: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const loopBack = prog(f, F(65.6), F(67.0));
  const hookOp = Math.max(1 - prog(f, F(S.hook[1]) - 10, F(S.hook[1])), loopBack);
  const titleOp = Math.max(1 - prog(f, F(4.0), F(4.6)), loopBack);

  const label = (text: string, at: number, op: number, color = PALE, y = 380, x = 540, size = 58) => (
    <text x={x} y={y} fill={color} fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={size} textAnchor="middle" opacity={op * prog(f, F(at), F(at) + 5)}>
      {text}
    </text>
  );
  const push = (a: number, b: number, amt = 0.12) => 1 + amt * EASE(prog(f, F(a), F(b)));
  const pushT = (k: number, cx = 540, cy = 1000) => `translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})`;

  const crackGrow = EASE(prog(f, F(8.8), F(11.6)));
  const lidClose = EASE(prog(f, F(26.5), F(27.3)));
  const doorBolt = prog(f, F(28.0), F(28.3));
  const lightning = (t > 29.6 && t < 37.6) || (t > 46.9 && t < 51.1) ? (Math.sin(f * 0.37) > 0.93 ? 1 : 0) : 0;
  const doorOpen = EASE(prog(f, F(47.5), F(48.2)));
  const fallTogether = EASE(prog(f, F(51.4), F(52.4)));
  const run = prog(f, F(54.2), F(56.0));
  const split = EASE(prog(f, F(56.9), F(57.8)));
  const sink = EASE(prog(f, F(59.0), F(61.8)));

  return (
    <AbsoluteFill style={{ background: INK }}>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, #1a1030 0%, #5a2a4a 55%, #2a1020 100%)' }} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* ---------- HOOK / LOOP: the house, the glowing crack ---------- */}
        <g opacity={hookOp}>
          <circle cx={880} cy={450} r={60} fill={PALE} opacity={0.8} />
          <Mansion crack={1} f={f} />
          <Lake f={f} />
          <path d={CRACK_PATH} transform={`translate(0 ${2 * LAKE}) scale(1 -1)`} fill="none" stroke={CRACK} strokeWidth={4} opacity={0.25} />
        </g>

        {/* ---------- MY SISTER IS DYING; THE CRACK ---------- */}
        <g opacity={sceneOp(f, S.sister)}>
          <g opacity={1 - prog(f, F(6.8), F(7.2))}>
            <rect x={0} y={0} width={1080} height={1920} fill="#1a1218" />
            <rect x={240} y={900} width={600} height={60} fill="#2a1a10" />
            <ellipse cx={330} cy={890} rx={46} ry={36} fill="#efe2d6" />
            <path d="M 370 880 L 820 880 L 820 920 L 370 920 Z" fill="#cfc6b8" />
            {label('MADELINE IS DYING', 5.2, 1, PALE, 600)}
          </g>
          <g opacity={prog(f, F(6.8), F(7.2))}>
            <circle cx={880} cy={450} r={60} fill={PALE} opacity={0.8} />
            <Mansion crack={crackGrow} f={f} />
            <Lake f={f} />
            {label('A CRACK, ROOF TO LAKE', 9.0, 1, CRACK, 300, 540, 52)}
          </g>
        </g>

        {/* ---------- THE VAULT: still pink ---------- */}
        <g opacity={sceneOp(f, S.vault)} transform={pushT(push(15.9, 20.4, 0.25), 400, 900)}>
          <rect x={0} y={0} width={1080} height={1920} fill="#120c10" />
          <path d="M 0 400 Q 540 200 1080 400 L 1080 1180 L 0 1180 Z" fill="#1c1418" />
          <circle cx={820} cy={760} r={140} fill={GOLD} opacity={0.12} />
          <rect x={808} y={760} width={24} height={60} fill="#efe3c8" />
          <ellipse cx={820} cy={748} rx={10} ry={20} fill={GOLD} />
          <Coffin x={480} y={1000} lid={0} f={f} />
          {label('STILL PINK', 16.6, 1 - prog(f, F(17.8), F(17.9)), '#ff9aa8', 380)}
          {label('STILL SMILING', 18.0, 1, '#ff9aa8', 380)}
          <rect x={0} y={LAKE} width={1080} height={740} fill="#0a0608" />
        </g>

        {/* ---------- PAUSE ---------- */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect x={0} y={0} width={1080} height={1920} fill="#120c10" />
          <Coffin x={480} y={1000} lid={0.25 + 0.05 * Math.sin(f * 0.1)} f={f} />
          <rect x={0} y={LAKE} width={1080} height={740} fill="#0a0608" />
        </g>

        {/* ---------- SEALED ---------- */}
        <g opacity={sceneOp(f, S.seal)}>
          <rect x={0} y={0} width={1080} height={1920} fill="#120c10" />
          <g opacity={1 - doorBolt}>
            <Coffin x={480} y={1000} lid={lidClose} f={f} />
          </g>
          <g opacity={doorBolt}>
            <rect x={240} y={400} width={600} height={780} fill="#2a2a30" stroke="#4a4a52" strokeWidth={12} />
            {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={300 + (i % 3) * 240} cy={460 + Math.floor(i / 3) * 660} r={16} fill="#5a5a62" />)}
            <rect x={760} y={760} width={120} height={40} rx={8} fill="#6a6a72" />
          </g>
          {label('SCREWED DOWN', 27.0, 1 - prog(f, F(27.9), F(28.0)), PALE, 330)}
          {label('BOLTED', 28.0, 1, '#c8c8d0', 330, 540, 70)}
          <rect x={0} y={LAKE} width={1080} height={740} fill="#0a0608" />
        </g>

        {/* ---------- THE STORM; SOUNDS FROM BELOW ---------- */}
        <g opacity={sceneOp(f, S.storm)}>
          <rect x={0} y={0} width={1080} height={1920} fill="#141020" />
          <rect x={620} y={300} width={300} height={400} fill="#2a3048" />
          <rect x={620} y={300} width={300} height={400} fill="#dfe8ff" opacity={0.8 * lightning} />
          <Person x={300} y={LAKE} s={1.0} arm={0.3} />
          <Person x={560} y={LAKE} s={0.95} arm={0.5} flip />
          <rect x={470} y={LAKE - 200} width={70} height={50} fill="#cfc6b8" />
          {label('CRACKING WOOD', 35.0, 1 - prog(f, F(35.9), F(36.0)), CRACK, 900, 540, 60)}
          {label('GRINDING METAL', 36.0, 1, '#c8c8d0', 900, 540, 60)}
          <rect x={0} y={LAKE} width={1080} height={740} fill="#0a0608" />
        </g>

        {/* ---------- I HEARD IT FOR DAYS ---------- */}
        <g opacity={sceneOp(f, S.heard)} transform={pushT(push(37.6, 44.3, 0.15), 540, 900)}>
          <rect x={0} y={0} width={1080} height={1920} fill="#0c080a" />
          {/* inside the coffin: scratch marks */}
          <rect x={140} y={500} width={800} height={600} fill="#2a1a10" />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1={260 + i * 50} y1={600 + (i % 3) * 40} x2={240 + i * 50} y2={800 + (i % 4) * 50} stroke="#d8c8b0" strokeWidth={5} opacity={prog(f, F(39.2) + i * 5, F(39.2) + i * 5 + 4) * 0.8} />
          ))}
          {label('HER FIRST MOVEMENTS', 39.3, 1 - prog(f, F(41.6), F(41.7)), PALE, 380, 540, 54)}
          {label("I DIDN'T DARE SPEAK", 41.7, 1, '#ff8a8a', 380, 540, 56)}
        </g>

        {/* ---------- FOOTSTEPS ---------- */}
        <g opacity={sceneOp(f, S.stairs)}>
          <rect x={0} y={0} width={1080} height={1920} fill="#0c080a" />
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={140 + i * 90} y={1100 - i * 80} width={200} height={30} fill="#2a2024" opacity={0.3 + 0.7 * prog(f, F(44.6) + i * 3, F(44.6) + i * 3 + 3)} />
          ))}
          {label('FOOTSTEPS', 44.7, 1, PALE, 380, 540, 64)}
        </g>

        {/* ---------- THE DOOR ---------- */}
        <g opacity={sceneOp(f, S.door)} transform={pushT(push(48.4, 51.0, 0.12), 540, 900)}>
          <rect x={0} y={0} width={1080} height={1920} fill="#141020" />
          <rect x={300} y={400} width={480} height={780} fill="#dfe8ff" opacity={0.25 + 0.6 * lightning} />
          <rect x={300} y={400} width={480 * (1 - 0.85 * doorOpen)} height={780} fill="#2a1a10" />
          <g opacity={doorOpen}>
            <Person x={540} y={LAKE} s={1.15} shroud arm={0.4} />
          </g>
          {label('IN HER BLOODY SHROUD', 49.3, 1, '#ff8a8a', 320, 540, 52)}
          <rect x={0} y={LAKE} width={1080} height={740} fill="#0a0608" />
        </g>

        {/* ---------- THE FALL ---------- */}
        <g opacity={sceneOp(f, S.fall)}>
          <g opacity={1 - prog(f, F(53.9), F(54.3))}>
            <rect x={0} y={0} width={1080} height={1920} fill="#141020" />
            <Person x={540} y={LAKE} s={1.1} shroud lean={-70 * fallTogether} />
            <Person x={420} y={LAKE} s={1.05} lean={-80 * fallTogether} />
            <rect x={0} y={LAKE} width={1080} height={740} fill="#0a0608" />
          </g>
          <g opacity={prog(f, F(53.9), F(54.3))}>
            <circle cx={880} cy={450} r={60} fill="#ff6a3a" opacity={0.85} />
            <Mansion crack={1} split={split} sink={sink} f={f} lit={1 - split} />
            <Lake f={f} />
            {/* the friend fleeing across the causeway */}
            <Person x={300 - 260 * run} y={LAKE + 60} s={0.45} lean={14} />
            {label('THE CRACK SPLITS', 57.0, 1 - prog(f, F(58.7), F(58.8)), CRACK, 300)}
            {label('INTO THE LAKE', 59.4, 1, PALE, 300)}
          </g>
        </g>

        {/* ---------- END: only the lake ---------- */}
        <g opacity={sceneOp(f, S.end) * (1 - loopBack)}>
          <circle cx={880} cy={450} r={60} fill={PALE} opacity={0.6} />
          <Lake f={f} />
          <ellipse cx={540} cy={LAKE + 20} rx={300 - 200 * prog(f, F(62.2), F(65.0))} ry={12} fill={CRACK} opacity={0.4} />
        </g>
      </svg>

      <AbsoluteFill style={{ background: '#ffffff', opacity: 0.25 * lightning }} />

      {/* title card on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: PALE, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>THE FALL OF THE</div>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 96, color: CRACK, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>HOUSE OF USHER</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: PALE, opacity: 0.85, letterSpacing: 8 }}>TOLD BY RODERICK</div>
      </div>

      <Sequence from={F(20.85)} durationInFrames={F(5.2)}>
        <PauseCard title="PAUSE" subtitle="her cheeks are still pink. do you close the lid?" durSec={5.2} accent={GOLD} y={300} />
      </Sequence>

      <Captions lines={VO} y={1480} accent={GOLD} />
      <ProgressBar color={CRACK} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#8b8fa5', opacity: 0.7 }}>
        retold from Edgar Allan Poe, 1839
      </div>
    </AbsoluteFill>
  );
};

export default Tale13Usher;
