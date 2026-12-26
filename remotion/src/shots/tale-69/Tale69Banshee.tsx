import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #69: The Banshee (Irish folklore, grandchild POV)
// Retention rules v2: bright green hills + white cottage at frame 0, danger in line 1, pause at 21.22s, 64.5s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale69Banshee',
  durationInSeconds: 64.5,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff3a3a';
const PALE = '#eef0f4';
const SILVER = '#d8dde8';
const MOON = '#e8ecff';
const NIGHT = '#08070a';

const S = {
  hook: [0, 8.4],
  setup: [8.4, 15.4],
  odd: [15.4, 27.1],
  look: [27.1, 35.9],
  grand: [35.9, 44.0],
  comb: [44.0, 53.4],
  end: [53.4, 58.8],
  loop: [58.8, 64.5],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Comb: React.FC<{ x: number; y: number; s?: number; r?: number; glint?: number }> = ({ x, y, s = 1, r = 0, glint = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -90 0 Q 0 -40 90 0 L 90 14 L -90 14 Z" fill={SILVER} stroke="#9aa3b8" strokeWidth={3} />
    {Array.from({ length: 15 }).map((_, i) => <rect key={i} x={-86 + i * 12} y={12} width={6} height={44} rx={2} fill={SILVER} />)}
    <circle cx={30} cy={-12} r={8 + glint * 14} fill="#fff" opacity={glint * 0.9} />
  </g>
);

const Cottage: React.FC<{ x: number; y: number; s?: number; lit?: boolean }> = ({ x, y, s = 1, lit = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={0} y={80} width={420} height={220} fill="#f4f1ea" />
    <path d="M -30 90 Q 210 -60 450 90 L 430 110 L -10 110 Z" fill="#c8a050" />
    <rect x={180} y={180} width={70} height={120} fill="#4a3a2a" />
    <rect x={50} y={160} width={80} height={70} fill={lit ? '#ffd27a' : '#6a8ab0'} stroke="#3a2a1a" strokeWidth={6} />
    <rect x={300} y={160} width={80} height={70} fill={lit ? '#ffd27a' : '#6a8ab0'} stroke="#3a2a1a" strokeWidth={6} />
    <rect x={330} y={10} width={40} height={70} fill="#8a7a6a" />
  </g>
);

const StoneWall: React.FC<{ y: number; c?: string }> = ({ y, c = '#6a6a72' }) => (
  <g>
    {Array.from({ length: 12 }).map((_, i) => (
      <ellipse key={i} cx={i * 100 + (i % 2) * 30} cy={y} rx={62} ry={38} fill={c} stroke="#2a2a30" strokeWidth={4} />
    ))}
    {Array.from({ length: 11 }).map((_, i) => (
      <ellipse key={`b${i}`} cx={50 + i * 100} cy={y - 50} rx={56} ry={34} fill={c} stroke="#2a2a30" strokeWidth={4} />
    ))}
  </g>
);

// the banshee seated, combing; eyes fade red
const Banshee: React.FC<{ x: number; y: number; f: number; eyes: number; s?: number }> = ({ x, y, f, eyes, s = 1 }) => {
  const stroke = Math.sin(f * 0.12);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -120 0 Q -140 -200 -60 -300 L 60 -300 Q 140 -200 120 0 Z" fill="#3a4a46" />
      <path d={`M -70 -330 Q -150 -150 ${-110 + stroke * 8} 40 L -40 40 Q -60 -200 -40 -330 Z`} fill={SILVER} opacity={0.95} />
      <path d={`M 70 -330 Q 150 -150 ${110 + stroke * 8} 40 L 40 40 Q 60 -200 40 -330 Z`} fill={SILVER} opacity={0.95} />
      <ellipse cx={0} cy={-360} rx={52} ry={64} fill="#e8eef0" />
      <path d="M -60 -380 Q 0 -460 60 -380 Q 40 -420 0 -424 Q -40 -420 -60 -380 Z" fill={SILVER} />
      <ellipse cx={-20} cy={-362} rx={9} ry={6} fill={RED} opacity={eyes} />
      <ellipse cx={20} cy={-362} rx={9} ry={6} fill={RED} opacity={eyes} />
      <circle cx={-20} cy={-362} r={22} fill={RED} opacity={eyes * 0.25} />
      <circle cx={20} cy={-362} r={22} fill={RED} opacity={eyes * 0.25} />
      <g transform={`translate(${100} ${-180 + stroke * 90})`}>
        <ellipse cx={0} cy={0} rx={22} ry={16} fill="#e8eef0" />
        <Comb x={-10} y={-10} s={0.45} r={80} />
      </g>
    </g>
  );
};

// =============================================================================
const Tale69Banshee: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(62.4), F(62.7));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8.45 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(62.6), F(63.5)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 240) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const scream = (from: number, to: number) => (t > from && t < to ? 1 : 0);
  const pauseDim = prog(f, F(21.22), F(21.5)) * (1 - prog(f, F(26.8), F(27.1)));
  const taps = [19.05, 19.35, 19.6];
  const eyes = prog(f, F(32.3), F(32.9));
  const slap = prog(f, F(47.7), F(48.2));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright green hills, white cottage; scream waves from the field */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#a8d8ff" />
          <circle cx={880} cy={380} r={60} fill="#fff6c0" />
          <path d="M 0 760 Q 300 620 600 720 T 1080 680 L 1080 1350 L 0 1350 Z" fill="#7ac060" />
          <path d="M 0 880 Q 400 780 1080 860 L 1080 1350 L 0 1350 Z" fill="#5aa848" />
          <Cottage x={300} y={600} s={1.1} />
          <StoneWall y={1010} c="#9a9aa2" />
          <g opacity={Math.max(scream(2.9, 4.6), 0)}>
            {[0, 1, 2].map((i) => {
              const k = ((f + i * 10) % 30) / 30;
              return <circle key={i} cx={160} cy={820} r={30 + k * 160} fill="none" stroke={RED} strokeWidth={6} opacity={1 - k} />;
            })}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the bog at dusk, peat and reeds, the cottage small */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#e8a878" />
          <rect y={0} width={1080} height={500} fill="#c87a68" />
          <path d="M 0 700 Q 540 620 1080 700 L 1080 1350 L 0 1350 Z" fill="#5a4a32" />
          {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={140 + i * 200} cy={900 + (i % 2) * 120} rx={90} ry={24} fill="#8aa0b8" opacity={0.7} />)}
          {Array.from({ length: 18 }).map((_, i) => <line key={i} x1={40 + i * 58} y1={1250} x2={50 + i * 58 + Math.sin(f * 0.05 + i) * 10} y2={1130} stroke="#3a3020" strokeWidth={6} />)}
          <Cottage x={640} y={520} s={0.5} lit />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: inside at midnight, the window, taps on the glass */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#0c0c14" />
          <rect x={270} y={360} width={540} height={640} fill="#0a1228" stroke="#3a2a1a" strokeWidth={26} />
          <line x1={540} y1={360} x2={540} y2={1000} stroke="#3a2a1a" strokeWidth={16} />
          <line x1={270} y1={680} x2={810} y2={680} stroke="#3a2a1a" strokeWidth={16} />
          <circle cx={700} cy={470} r={50} fill={MOON} opacity={0.9} />
          <rect x={200} y={1000} width={680} height={40} fill="#3a2a1a" />
          <g transform="translate(540 1060)">
            <rect x={-12} y={-80} width={24} height={80} fill="#f4ead8" />
            <ellipse cx={0} cy={-96} rx={10} ry={18} fill="#ffcc66" />
          </g>
          {taps.map((k, i) => {
            const p = t > k && t < k + 0.5 ? (t - k) / 0.5 : -1;
            return p >= 0 ? <circle key={i} cx={400} cy={560} r={20 + p * 140} fill="none" stroke={PALE} strokeWidth={5} opacity={1 - p} /> : null;
          })}
          <g opacity={scream(16.5, 18.2)}>
            {[0, 1, 2].map((i) => {
              const k = ((f + i * 10) % 30) / 30;
              return <circle key={i} cx={400} cy={560} r={40 + k * 220} fill="none" stroke={RED} strokeWidth={5} opacity={(1 - k) * 0.7} />;
            })}
          </g>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOK: moonlit stone wall, the banshee combing silver hair */}
        <g opacity={sceneOp(f, S.look)}>
          <rect width={1080} height={1350} fill="#0a1020" />
          <circle cx={820} cy={430} r={90} fill={MOON} />
          <circle cx={820} cy={430} r={180} fill={MOON} opacity={0.08} />
          <rect y={980} width={1080} height={370} fill="#141c18" />
          <Banshee x={540} y={1010} f={f} eyes={eyes} s={1.4} />
          <StoneWall y={1040} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* GRAND: morning, the empty bed, the good suit laid out */}
        <g opacity={sceneOp(f, S.grand)}>
          <rect width={1080} height={1350} fill="#e8e0d0" />
          <rect x={620} y={260} width={300} height={320} fill="#cfe6ff" stroke="#fff" strokeWidth={16} />
          <rect x={120} y={760} width={560} height={200} rx={18} fill="#8a6a4a" />
          <rect x={130} y={700} width={540} height={90} rx={20} fill="#f4f1ea" />
          <ellipse cx={210} cy={710} rx={70} ry={36} fill="#ffffff" />
          <g opacity={prog(f, F(41.6), F(42.1))}>
            <rect x={760} y={740} width={160} height={260} fill="#5a3a26" />
            <path d="M 770 700 L 910 700 L 900 900 L 780 900 Z" fill="#2a2e38" />
            <path d="M 820 700 L 840 760 L 860 700 Z" fill="#f4f4f4" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* COMB: grass by the wall, the silver comb glints; grandmother's hand slaps it away */}
        <g opacity={sceneOp(f, S.comb)}>
          <rect width={1080} height={1350} fill="#9ab8c8" />
          <rect y={540} width={1080} height={810} fill="#5a9048" />
          <StoneWall y={560} c="#8a8a92" />
          {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={(i * 37) % 1080} y1={1300} x2={(i * 37) % 1080 + 8} y2={1240 - (i % 3) * 20} stroke="#3a7030" strokeWidth={5} />)}
          <Comb x={540 + slap * 300} y={920 - slap * 120} s={1.6} r={-10 + slap * 60} glint={(1 - slap) * (0.5 + 0.5 * Math.sin(f * 0.3))} />
          <g transform={`translate(${200 + slap * 240} ${1120 - slap * 160})`} opacity={prog(f, F(45.3), F(45.6)) * (1 - prog(f, F(47.6), F(47.8)))}>
            <ellipse cx={0} cy={0} rx={70} ry={44} fill="#f0d0b0" />
            <rect x={-130} y={-30} width={90} height={60} rx={20} fill="#f0d0b0" />
          </g>
          <g opacity={slap * (1 - prog(f, F(49.5), F(50.0)))}>
            <ellipse cx={720} cy={860} rx={90} ry={50} fill="#e0c0a0" />
            <rect x={790} y={830} width={160} height={70} rx={26} fill="#4a3a4a" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: forty years later, my house at night, crying outside */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#0a0c16" />
          <circle cx={200} cy={440} r={50} fill={MOON} opacity={0.8} />
          <rect y={1060} width={1080} height={290} fill="#101410" />
          <rect x={340} y={600} width={400} height={460} fill="#1c1e28" />
          <path d="M 300 610 L 540 420 L 780 610 Z" fill="#14161e" />
          <rect x={390} y={700} width={110} height={110} fill="#ffd27a" opacity={0.85} />
          <rect x={580} y={860} width={100} height={200} fill="#2a2430" />
          <g opacity={scream(56.4, 58.6)}>
            {[0, 1, 2].map((i) => {
              const k = ((f + i * 12) % 36) / 36;
              return <circle key={i} cx={160} cy={1000} r={30 + k * 200} fill="none" stroke={RED} strokeWidth={5} opacity={(1 - k) * 0.7} />;
            })}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: doorstep in morning light, a silver comb on the mat */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <rect width={1080} height={1350} fill="#d8d4cc" />
          <rect x={260} y={300} width={560} height={720} fill="#6a3a2a" stroke="#3a2a1a" strokeWidth={16} />
          <circle cx={740} cy={640} r={22} fill="#c8a860" />
          <rect y={1020} width={1080} height={330} fill="#a8a29a" />
          <rect x={300} y={1060} width={480} height={180} rx={12} fill="#6a5a3a" />
          <g opacity={prog(f, F(61.3), F(61.7))}>
            <Comb x={540} y={1130} s={1.3} r={-6} glint={0.5 + 0.5 * Math.sin(f * 0.3)} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(2.92), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>A WOMAN SCREAMED</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(5.97), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>"DON'T LOOK."</div>
        </>
      ) : null}

      {/* labels */}
      {label('WEST OF IRELAND', 9.99, 11.3, '#2a1a1a', 58, 200)}
      {label('A WOMAN WHO WEEPS FOR THEM', 13.24, 15.3, '#2a1a1a', 50, 200)}
      {label('MIDNIGHT', 16.03, 18.3, PALE, 64, 180)}
      {label('TAP. TAP. TAP.', 19.05, 21.1, RED, 64, 180)}
      {label('COMBING SILVER HAIR', 29.51, 31.6, SILVER, 58, 200)}
      {label('EYES RED FROM CRYING', 32.36, 35.8, RED, 56, 200)}
      {label('GONE. PEACEFULLY.', 37.8, 41.5, '#2a2a3a', 60, 200)}
      {label('HIS GOOD SUIT, LAID OUT', 41.66, 43.9, '#2a2a3a', 54, 200)}
      {label('A SILVER COMB', 45.81, 49.6, '#ffffff', 62, 200)}
      {label('"NEVER TOUCH IT."', 49.77, 51.1, RED, 66, 200)}
      {label("SHE'LL COME BACK FOR IT", 51.2, 53.3, RED, 56, 200)}
      {label('FORTY YEARS LATER', 53.68, 56.4, PALE, 60, 200)}
      {label('CRYING OUTSIDE MY HOUSE', 56.55, 58.7, RED, 54, 200)}
      {label('A SILVER COMB', 61.4, 62.4, '#ffffff', 64, 160)}

      <Sequence from={F(21.22)} durationInFrames={F(5.6)}>
        <PauseCard title="PAUSE" subtitle="a woman is wailing outside your window. do you look, or do you hide?" durSec={5.6} accent={SILVER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 76, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>THE BANSHEE</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: SILVER, letterSpacing: 8 }}>IRISH FOLKLORE</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={SILVER} />
      <ProgressBar color={SILVER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        from Irish folklore · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale69Banshee;
