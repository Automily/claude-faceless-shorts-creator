import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #31: "The Black Cat" (Poe, 1843), narrator POV
// Retention rules v2: lamp-lit cellar wall with eyes in a crack as frame 0, danger in line 1, pause at 19.8s, 63.1s.
// Violence stays off-screen (cut to black).
// =============================================================================
export const compositionConfig = {
  id: 'Tale31BlackCat',
  durationInSeconds: 63.1,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const INK = '#060406';
const PALE = '#f4ecdc';
const LAMP = '#ffbf66';
const RED = '#e0453a';
const EYE = '#f5e04a';

const on = (f: number, a: number, b: number, fade = 6) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const ROWS = 11;
const COLS = 6;
const BW = 140;
const BH = 70;
const WX = 120;
const WY = 520;

const Cat: React.FC<{ x: number; y: number; s: number; op: number; oneEye?: boolean; patch?: number; gallows?: number }> = ({ x, y, s, op, oneEye, patch = 0, gallows = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -70 0 Q -80 -120 -30 -150 L 30 -150 Q 80 -120 70 0 Z" fill="#0a0708" />
    <circle cx={0} cy={-180} r={52} fill="#0a0708" />
    <path d="M -46 -210 L -40 -260 L -14 -226 Z M 46 -210 L 40 -260 L 14 -226 Z" fill="#0a0708" />
    <path d="M 60 -10 Q 140 -30 120 -120" stroke="#0a0708" strokeWidth={18} fill="none" strokeLinecap="round" />
    {oneEye ? null : <ellipse cx={-20} cy={-186} rx={9} ry={12} fill={EYE} />}
    <ellipse cx={20} cy={-186} rx={9} ry={12} fill={EYE} />
    <ellipse cx={0} cy={-90} rx={26} ry={30} fill="#f4f0e8" opacity={patch * (1 - gallows)} />
    <g opacity={gallows} stroke="#f4f0e8" strokeWidth={8} strokeLinecap="round" fill="none">
      <path d="M -20 -60 L -20 -120 L 16 -120 L 16 -104" />
      <circle cx={16} cy={-96} r={7} />
    </g>
  </g>
);

// =============================================================================
const Tale31BlackCat: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(55.4), F(55.7));
  const loopState = Math.max(early, loopIn);

  // wall completeness: whole (hook/setup/cat2...); torn open in the outro; rebuilt on screen 36.9-38.8
  const built = t < 36.8 ? 1 : t < 51.0 ? EASE(prog(f, F(37.0), F(38.9))) : 0;
  const wallWhole = 1;
  const torn = loopState > 0.5 ? 0 : prog(f, F(51.0), F(51.6));
  const eyesInCrack = Math.max(loopState, on(f, 0.7, 6.4)) * (t > 36 && t < 55 ? 0 : 1);
  const scream = (t > 5.3 && t < 6.4) || (t > 47.7 && t < 50.0) || (t > 61.0 && t < 61.9) ? Math.sin(f * 2.6) * 7 : 0;
  const redPulse = (t > 5.3 && t < 6.4) || (t > 47.7 && t < 50.0) || (t > 61.0 && t < 61.9) ? 0.18 : 0;

  const pluto = on(f, 6.6, 9.1);
  const cat2 = on(f, 13.7, 29.0);
  const patch = prog(f, F(17.9), F(18.3));
  const gallows = prog(f, F(26.5), F(28.3));
  const zoomCat = EASE(prog(f, F(24.8), F(25.8))) * (1 - EASE(prog(f, F(28.6), F(29.0))));
  const axe = on(f, 31.8, 34.6);
  const black = on(f, 34.6, 36.6, 3);
  const flash = prog(f, F(35.0), F(35.05)) * (1 - prog(f, F(35.05), F(35.5)));
  const police = on(f, 43.6, 47.5);
  const tap = prog(f, F(46.8), F(47.5));
  const catOnHead = prog(f, F(52.6), F(53.0)) * (1 - loopIn);

  const fireGlow = loopState > 0.5 ? 1 : 0.9 + 0.1 * Math.sin(f * 0.31);
  const titleOp = Math.max(1 - prog(f, F(4.4), F(5.0)), prog(f, F(61.9), F(62.9)));

  const label = (text: string, at: number, until: number, color = PALE, size = 60) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 300, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const bricks: React.ReactNode[] = [];
  for (let r = 0; r < ROWS; r++) {
    const rowVisible = wallWhole > 0.5 ? 1 : 0;
    const rowBuilt = t >= 36.8 && t < 51.0 && loopState < 0.5 ? (built * ROWS > ROWS - 1 - r ? 1 : 0) : 1;
    for (let c = 0; c < COLS + 1; c++) {
      const x = WX + c * BW - (r % 2 ? BW / 2 : 0);
      const y = WY + r * BH;
      const inHole = torn > 0 && r >= 2 && r <= 9 && c >= 2 && c <= 4;
      const op = rowVisible * rowBuilt * (inHole ? 1 - torn : 1);
      if (op < 0.01) continue;
      bricks.push(<rect key={`${r}-${c}`} x={Math.max(WX, x)} y={y} width={Math.min(x + BW, WX + COLS * BW) - Math.max(WX, x) - 6} height={BH - 6} fill={(r * 7 + c * 3) % 5 === 0 ? '#7a3a28' : '#8a4a32'} opacity={op} />);
    }
  }

  return (
    <AbsoluteFill style={{ background: INK }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <rect width={1080} height={1350} fill="#1a100c" />
        <circle cx={540} cy={900} r={700} fill={LAMP} opacity={0.3 * fireGlow * (1 - black)} />
        <g transform={`translate(${scream} 0) translate(540 900) scale(${1 + 0.9 * zoomCat}) translate(-540 -900)`}>
          {/* mortar background + the hole */}
          <rect x={WX} y={WY} width={COLS * BW} height={ROWS * BH} fill="#3a2418" />
          <rect x={WX + 2 * BW - BW / 2} y={WY + 2 * BH} width={3 * BW} height={8 * BH} fill="#050304" opacity={torn} />
          {bricks}
          {/* eyes in a crack (hook/loop) */}
          <g opacity={eyesInCrack}>
            <rect x={500} y={WY + 4 * BH - 6} width={110} height={12} fill="#050304" />
            <ellipse cx={530} cy={WY + 4 * BH} rx={13} ry={6} fill={EYE} />
            <ellipse cx={580} cy={WY + 4 * BH} rx={13} ry={6} fill={EYE} />
          </g>
          {/* the cats */}
          <Cat x={540} y={1250} s={1.3} op={pluto} oneEye={f > F(9.0)} />
          <Cat x={540} y={1250} s={1.3} op={cat2} oneEye={f > F(15.6)} patch={patch} gallows={gallows} />
          <circle cx={540} cy={WY + 3 * BH} r={150} fill={LAMP} opacity={0.18 * catOnHead} />
          <Cat x={540} y={WY + 5 * BH} s={1.0} op={catOnHead} />
          {/* the axe */}
          <g opacity={axe} transform={`rotate(${-30 + 50 * prog(f, F(33.0), F(34.5))} 860 1300)`}>
            <rect x={850} y={760} width={20} height={540} fill="#3a2a1c" />
            <path d="M 870 770 L 960 740 Q 990 820 960 900 L 870 870 Z" fill="#9aa0a8" />
          </g>
          {/* police lanterns + tap */}
          <g opacity={police}>
            {[260, 820].map((x) => (
              <g key={x}>
                <circle cx={x} cy={1180} r={90} fill={LAMP} opacity={0.35} />
                <rect x={x - 40} y={1020} width={80} height={330} fill="#0a0810" />
                <circle cx={x} cy={990} r={34} fill="#0a0810" />
              </g>
            ))}
          </g>
          <circle cx={540} cy={WY + 6 * BH} r={30 + 120 * tap} fill="none" stroke={PALE} strokeWidth={6} opacity={tap > 0 && tap < 1 ? 1 - tap : 0} />
        </g>
        <rect width={1080} height={1350} fill={RED} opacity={redPulse} />
        <rect width={1080} height={1350} fill="#000" opacity={black} />
        <rect width={1080} height={1350} fill={RED} opacity={0.6 * flash} />
        <rect x={0} y={1350} width={1080} height={570} fill={INK} />
      </svg>

      {/* labels */}
      {label('DRINK MADE ME CRUEL', 7.6, 11.9, PALE, 60)}
      {label('A SECOND BLACK CAT', 13.8, 15.6, PALE, 62)}
      {label('MISSING ONE EYE', 15.7, 17.8, PALE, 64)}
      {label('A WHITE PATCH', 17.9, 19.7, '#ffffff', 66)}
      {label('INTO A GALLOWS', 27.8, 29.0, '#ffffff', 70)}
      {label('THE CELLAR STAIRS', 29.2, 31.7, PALE, 60)}
      {label('THE CAT WAS GONE', 40.1, 42.6, PALE, 62)}
      {label('NOTHING.', 44.7, 46.4, PALE, 80)}
      {label('"SO WELL BUILT."', 46.4, 47.6, LAMP, 66)}
      {label('A CRY FROM INSIDE THE WALL', 47.7, 50.1, '#ffd0c0', 52)}
      {label('I WALLED IT IN WITH HER', 53.6, 55.4, '#ffd0c0', 56)}

      <Sequence from={F(19.8)} durationInFrames={F(4.9)}>
        <PauseCard title="PAUSE" subtitle="a cat wearing your future on its chest. keep it?" durSec={4.9} accent={LAMP} y={300} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: PALE, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>THE</div>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 104, color: EYE, letterSpacing: 2, textShadow: '0 4px 30px rgba(0,0,0,0.8)', marginTop: -16 }}>BLACK CAT</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: PALE, opacity: 0.9, letterSpacing: 8 }}>EDGAR ALLAN POE</div>
      </div>

      <Captions lines={VO} y={1480} accent={LAMP} />
      <ProgressBar color={LAMP} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#a08a70', opacity: 0.7 }}>
        retold from Edgar Allan Poe, 1843
      </div>
    </AbsoluteFill>
  );
};

export default Tale31BlackCat;
