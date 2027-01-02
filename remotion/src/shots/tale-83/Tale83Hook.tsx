import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #83: The Hook (Lovers' Lane, 1959, first person)
// Retention rules v2: moonlit overlook + glowing town, a hooked silhouette in the trees at frame 0, pause at 20.77s, 62.4s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale83Hook',
  durationInSeconds: 62.4,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff3b3b';
const AMBER = '#ffb84a';
const PALE = '#eef0f4';
const NIGHT = '#07080c';
const STEEL = '#c8ccd4';

const S = {
  hook: [0, 8.0],
  setup: [8.0, 14.1],
  odd: [14.1, 29.4],
  drive: [29.4, 36.3],
  door: [36.3, 42.8],
  reveal: [42.8, 48.5],
  end: [48.5, 55.1],
  loop: [55.1, 62.4],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const OldCar: React.FC<{ x: number; y: number; s?: number; lights?: number }> = ({ x, y, s = 1, lights = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={120} rx={400} ry={26} fill="#000" opacity={0.4} />
    <path d="M -380 100 Q -390 20 -300 10 L -180 0 Q -140 -110 -40 -115 L 90 -115 Q 180 -110 220 0 L 330 10 Q 400 20 390 100 Z" fill="#8a2a3a" />
    <path d="M -150 -5 Q -120 -95 -40 -98 L 30 -98 L 30 -5 Z" fill="#1a2436" />
    <path d="M 50 -98 L 90 -98 Q 160 -94 195 -5 L 50 -5 Z" fill="#1a2436" />
    <rect x={-380} y={60} width={770} height={14} fill={STEEL} />
    <circle cx={-220} cy={100} r={56} fill="#111" />
    <circle cx={-220} cy={100} r={26} fill={STEEL} />
    <circle cx={230} cy={100} r={56} fill="#111" />
    <circle cx={230} cy={100} r={26} fill={STEEL} />
    <circle cx={378} cy={36} r={18} fill="#fff4d0" opacity={0.4 + 0.6 * lights} />
    <path d="M 390 36 L 1100 -60 L 1100 160 Z" fill="#fff4d0" opacity={0.18 * lights} />
  </g>
);

const Hook: React.FC<{ x: number; y: number; s?: number; swing?: number; color?: string }> = ({ x, y, s = 1, swing = 0, color = STEEL }) => (
  <g transform={`translate(${x} ${y}) rotate(${swing}) scale(${s})`}>
    <rect x={-10} y={-60} width={20} height={70} fill={color} />
    <path d="M 0 10 L 0 90 Q 0 150 -50 150 Q -95 150 -95 105 L -70 105 Q -70 125 -50 125 Q -25 125 -25 90 L -25 10 Z" fill={color} />
  </g>
);

const Overlook: React.FC<{ f: number; dim?: number; figure?: number }> = ({ f, dim = 0, figure = 1 }) => (
  <g>
    <rect width={1080} height={1350} fill="#1a2444" />
    <circle cx={800} cy={380} r={110} fill="#f0f2f6" />
    <circle cx={800} cy={380} r={190} fill="#f0f2f6" opacity={0.12} />
    {/* town lights below */}
    <rect y={760} width={1080} height={200} fill="#101830" />
    {Array.from({ length: 40 }).map((_, i) => (
      <circle key={i} cx={(i * 97) % 1080} cy={790 + ((i * 53) % 140)} r={5} fill={AMBER} opacity={0.5 + 0.5 * Math.sin(f / 10 + i)} />
    ))}
    <path d="M 0 960 Q 540 880 1080 960 L 1080 1350 L 0 1350 Z" fill="#0e1220" />
    {/* trees */}
    {[60, 220, 900, 1020].map((tx, i) => (
      <path key={i} d={`M ${tx} 1000 L ${tx - 110} 1000 L ${tx} 520 L ${tx + 110} 1000 Z`} fill="#0a0e18" />
    ))}
    <g opacity={figure}>
      <rect x={352} y={740} width={70} height={240} rx={30} fill="#05070c" />
      <circle cx={387} cy={710} r={36} fill="#05070c" />
      <Hook x={442} y={850} s={0.55} color="#d8dce4" />
    </g>
    <OldCar x={600} y={1020} s={0.82} />
    <rect x={500} y={950} width={60} height={30} rx={8} fill={AMBER} opacity={0.6} />
    <rect width={1080} height={1350} fill="#000" opacity={dim} />
  </g>
);

// =============================================================================
const Tale83Hook: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(60.3), F(60.6));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8.05 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(60.4), F(61.2)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 200) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(20.77), F(21.1)) * (1 - prog(f, F(29.1), F(29.4)));
  const scrape = prog(f, F(15.63), F(19.5));
  const road = (f * 24) % 200;
  const swing = Math.sin(f / 6) * 14 * (1 - prog(f, F(44.5), F(48.5)) * 0.6);

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: the overlook */}
        <g opacity={hookOp}>
          <Overlook f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: inside, fogged windows, the radio */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#1a1620" />
          <rect x={60} y={120} width={960} height={620} rx={60} fill="#2a3450" />
          <rect x={60} y={120} width={960} height={620} rx={60} fill="#d8dce4" opacity={0.35 * prog(f, F(10.71), F(11.6))} />
          {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={120 + (i * 83) % 900} cy={560 + ((i * 37) % 120)} r={4} fill={AMBER} opacity={0.5} />)}
          <rect y={740} width={1080} height={610} fill="#3a1a22" />
          <rect x={340} y={820} width={400} height={140} rx={20} fill="#1a1010" />
          <rect x={370} y={850} width={340} height={80} rx={10} fill={AMBER} opacity={0.75} />
          <rect x={400 + ((f * 2) % 260)} y={850} width={6} height={80} fill="#5a1a1a" />
          <g opacity={prog(f, F(9.71), F(10.1))}>
            {[0, 1, 2].map((i) => <text key={i} x={760 + i * 70} y={800 - ((f * 2 + i * 40) % 160)} fontSize={60} fill={AMBER} opacity={0.6}>♪</text>)}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: the scraping, along my door */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#140e14" />
          <rect x={100} y={140} width={880} height={600} rx={40} fill="#1e2840" />
          <rect x={100} y={140} width={880} height={600} rx={40} fill="#d8dce4" opacity={0.35} />
          <g opacity={prog(f, F(15.63), F(16.2))}>
            <ellipse cx={560} cy={440} rx={150} ry={240} fill="#05070c" opacity={0.6} />
          </g>
          <rect y={740} width={1080} height={610} fill="#6a2230" />
          <rect x={120} y={780} width={840} height={20} fill={STEEL} opacity={0.5} />
          <rect x={700} y={900} width={160} height={40} rx={20} fill={STEEL} />
          {[0, 1, 2].map((i) => (
            <line key={i} x1={160} y1={860 + i * 26} x2={160 + scrape * 760} y2={860 + i * 26 + scrape * 20} stroke="#f0e8e0" strokeWidth={5} opacity={0.75} />
          ))}
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* DRIVE: floored it */}
        <g opacity={sceneOp(f, S.drive)}>
          <rect width={1080} height={1350} fill="#0c1020" />
          <rect y={900} width={1080} height={450} fill="#1a1c22" />
          {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={(i * 200 - road + 1400) % 1400 - 200} y={1120} width={120} height={14} fill={AMBER} opacity={0.6} />)}
          {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={940 + i * 30} x2={1080} y2={940 + i * 30} stroke={PALE} strokeWidth={2} opacity={0.05} />)}
          <OldCar x={420} y={1000} s={0.9} lights={1} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* DOOR: the porch, he stopped */}
        <g opacity={sceneOp(f, S.door)}>
          <rect width={1080} height={1350} fill="#141a2e" />
          <rect x={560} y={320} width={480} height={640} fill="#2a2a38" />
          <path d="M 540 330 L 800 180 L 1060 330 Z" fill="#1e1e2a" />
          <rect x={760} y={760} width={100} height={200} fill="#3a2e24" />
          <circle cx={730} cy={720} r={16} fill="#ffe2a8" />
          <ellipse cx={730} cy={780} rx={230} ry={200} fill={AMBER} opacity={0.2} />
          <rect y={960} width={1080} height={390} fill="#22242c" />
          <OldCar x={360} y={1090} s={0.75} />
          <g transform={`translate(${720 - 160 * prog(f, F(36.73), F(38.6))} 0)`}>
            <rect x={-30} y={880} width={60} height={170} rx={24} fill="#2a3a5a" />
            <circle cx={0} cy={850} r={30} fill="#d8b89a" />
          </g>
          <g opacity={prog(f, F(41.23), F(41.5))}>
            <rect width={1080} height={1350} fill={RED} opacity={0.12} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* REVEAL: the hook on the handle */}
        <g opacity={sceneOp(f, S.reveal)}>
          <rect width={1080} height={1350} fill="#5a1a26" />
          <rect y={0} width={1080} height={300} fill="#1a2436" />
          <rect x={0} y={300} width={1080} height={18} fill={STEEL} />
          <rect x={300} y={520} width={480} height={90} rx={45} fill={STEEL} />
          <Hook x={540} y={640} s={2.2} swing={swing} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: scratches, it had been trying */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#4a1620" />
          <rect x={300} y={520} width={480} height={90} rx={45} fill={STEEL} />
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={200 + i * 30} y1={640 + i * 40} x2={860 - i * 20} y2={700 + i * 46} stroke="#f0e8e0" strokeWidth={5} opacity={0.6 * prog(f, F(48.8 + i * 0.5), F(49.2 + i * 0.5))} />
          ))}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: back to the overlook, empty */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <Overlook f={f} dim={0.35} figure={prog(f, F(58.45), F(59.5))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1180, textAlign: 'center', opacity: hookOp * hk(2.94), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>AN ESCAPED MAN</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1260, textAlign: 'center', opacity: hookOp * hk(5.8), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>WITH A HOOK FOR A HAND</div>
        </>
      ) : null}

      {/* labels */}
      {label('HE LAUGHED', 8.94, 10.6, PALE, 64, 200)}
      {label('A SCRAPING', 15.63, 17.6, PALE, 66, 860 - 660)}
      {label('METAL ON METAL', 18.41, 20.6, RED, 66, 200)}
      {label('"DRIVE!"', 30.29, 32.4, PALE, 80, 200)}
      {label('HE SCREAMED', 41.23, 42.7, RED, 72, 200)}
      {label('STILL SWINGING', 45.22, 48.3, RED, 66, 200)}
      {label('IT HAD BEEN TRYING', 52.31, 54.9, RED, 60, 200)}
      {label('EVERY SINGLE TIME', 58.99, 60.2, PALE, 60, 200)}

      <Sequence from={F(20.77)} durationInFrames={F(8.4)}>
        <PauseCard title="PAUSE" subtitle="parked in the dark, the radio warned you, something is scraping your door. lock it, or drive?" durSec={8.4} accent={RED} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 80, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>THE HOOK</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>LOVERS' LANE, 1959</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an American urban legend · retold
      </div>
    </AbsoluteFill>
  );
};

export default Tale83Hook;
