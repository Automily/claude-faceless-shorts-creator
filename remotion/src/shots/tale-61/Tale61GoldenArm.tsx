import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #61: "The Golden Arm" (American folk tale; husband POV)
// Retention rules v2: bright moonlit snowy graveyard + glinting golden arm at frame 0, danger in line 1, pause at 21.35s, 64.8s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale61GoldenArm',
  durationInSeconds: 64.8,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const GOLD = '#ffc93a';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const ICE = '#bfe4ff';
const NIGHT = '#08070a';

const S = {
  hook: [0, 6.9],
  setup: [6.9, 13.3],
  buried: [13.3, 26.3],
  dig: [26.3, 32.9],
  wind: [32.9, 39.9],
  bed: [39.9, 45.0],
  stairs: [45.0, 50.1],
  end: [50.1, 58.0],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the golden arm: forearm + hand, gold with highlight
const Arm: React.FC<{ x: number; y: number; s?: number; r?: number; glow?: number }> = ({ x, y, s = 1, r = 0, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle cx={0} cy={-150} r={110} fill={GOLD} opacity={0.25 * glow} />
    <rect x={-26} y={-60} width={52} height={200} rx={24} fill="#d9a21e" />
    <rect x={-14} y={-50} width={12} height={180} rx={6} fill="#fff0a8" opacity={0.8} />
    <ellipse cx={0} cy={-90} rx={46} ry={50} fill="#d9a21e" />
    {[-30, -12, 6, 24].map((fx, i) => <rect key={fx} x={fx - 8} y={-190 + (i === 0 || i === 3 ? 20 : 0)} width={16} height={80} rx={8} fill="#d9a21e" />)}
    <rect x={34} y={-120} width={16} height={56} rx={8} fill="#d9a21e" transform="rotate(30 42 -92)" />
    <path d="M -10 -120 L 4 -150" stroke="#fff6c8" strokeWidth={5} opacity={0.9} />
  </g>
);

const Snow: React.FC<{ f: number; n?: number; op?: number; wind?: number }> = ({ f, n = 40, op = 0.8, wind = 0 }) => (
  <g opacity={op}>
    {Array.from({ length: n }).map((_, i) => {
      const x = ((i * 137 + f * (1.2 + wind) * (1 + (i % 3) * 0.4)) % 1160) - 40;
      const y = ((i * 251 + f * (2 + (i % 4) * 0.6)) % 1360) - 10;
      return <circle key={i} cx={x} cy={y} r={3 + (i % 3) * 2} fill="#ffffff" />;
    })}
  </g>
);

const Stone: React.FC<{ x: number; y: number; s?: number; text?: boolean }> = ({ x, y, s = 1, text = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 0 L -80 -150 Q 0 -230 80 -150 L 80 0 Z" fill="#9aa2b0" stroke="#6a7280" strokeWidth={6} />
    {text ? <path d="M -30 -110 L 30 -110 M 0 -140 L 0 -60" stroke="#5a6270" strokeWidth={10} /> : null}
  </g>
);

// =============================================================================
const Tale61GoldenArm: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(58.0), F(58.3));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 6.95 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(61.8), F(62.8)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const glint = 0.75 + 0.25 * Math.sin(f * 0.3);
  const pauseDim = prog(f, F(21.35), F(21.7)) * (1 - prog(f, F(26.0), F(26.3)));
  const lid = prog(f, F(29.7), F(30.4));
  const lift = prog(f, F(31.0), F(31.9));
  const run = prog(f, F(33.2), F(39.6));
  const whisper = prog(f, F(37.4), F(37.9));
  const steps = [45.6, 47.1, 47.9, 48.5].filter((s) => t > s).length;
  const doorOpen = prog(f, F(50.6), F(51.4));
  const lean = prog(f, F(52.4), F(54.4));
  const flash = prog(f, F(56.1), F(56.2)) * (1 - prog(f, F(56.4), F(57.2)));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright moonlit snowy graveyard, the golden arm raised from an open grave */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#5a78b8" />
          <rect width={1080} height={700} fill="#8aa8e0" />
          <circle cx={820} cy={300} r={120} fill="#fffbe8" />
          <circle cx={820} cy={300} r={200} fill="#fffbe8" opacity={0.18} />
          <path d="M 0 860 Q 300 780 600 840 T 1080 820 L 1080 1350 L 0 1350 Z" fill="#eef4ff" />
          <rect x={720} y={600} width={160} height={150} fill="#2a2a40" />
          <path d="M 700 610 L 800 520 L 900 610 Z" fill="#1a1a2e" />
          <rect x={780} y={650} width={40} height={40} fill="#ffcf70" />
          <Stone x={160} y={1000} s={0.9} text />
          <Stone x={900} y={1030} s={0.8} />
          <Stone x={520} y={960} s={1.0} text />
          <ellipse cx={520} cy={1090} rx={220} ry={56} fill="#3a2a1e" />
          <path d="M 320 1090 Q 520 1150 720 1090 L 720 1130 Q 520 1190 320 1130 Z" fill="#c8d4e8" />
          <Arm x={500} y={1000} s={0.85} r={-8} glow={glint} />
          <Snow f={f} n={30} op={0.7} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: her portrait, golden arm, warm parlor */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#4a2e22" />
          <rect x={290} y={430} width={500} height={640} fill="#7a5a2a" />
          <rect x={320} y={460} width={440} height={580} fill="#e8d8c0" />
          <circle cx={540} cy={640} r={90} fill="#e8b898" />
          <path d="M 440 600 Q 540 480 640 600 L 650 700 Q 540 640 430 700 Z" fill="#3a2418" />
          <path d="M 410 1040 Q 420 780 540 760 Q 660 780 670 1040 Z" fill="#5a3a6a" />
          <g opacity={prog(f, F(9.4), F(10.1))}><Arm x={620} y={960} s={0.6} r={-20} glow={glint} /></g>
          <rect x={0} y={1270} width={1080} height={80} fill="#2a1a12" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* BURIED + PAUSE: grave in snow, gold glowing underground */}
        <g opacity={sceneOp(f, S.buried)}>
          <rect width={1080} height={1350} fill="#1a2440" />
          <circle cx={200} cy={260} r={70} fill="#e8ecf8" />
          <rect x={0} y={760} width={1080} height={590} fill="#d8e0ee" />
          <Stone x={540} y={780} s={1.4} text />
          <rect x={0} y={900} width={1080} height={450} fill="#3a2a22" />
          <rect x={360} y={1060} width={360} height={140} rx={16} fill="#5a3a26" stroke="#2a1a10" strokeWidth={8} />
          <g opacity={prog(f, F(17.6), F(18.4))}><Arm x={540} y={1180} s={0.5} r={90} glow={glint} /></g>
          <Snow f={f} n={36} op={0.8} />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* DIG: midnight, shovel, open coffin, take the arm */}
        <g opacity={sceneOp(f, S.dig)}>
          <rect width={1080} height={1350} fill="#0c1020" />
          <circle cx={880} cy={220} r={60} fill="#d8dcea" />
          <rect x={0} y={700} width={1080} height={650} fill="#2a1e18" />
          <rect x={260} y={820} width={560} height={300} rx={20} fill="#4a3020" stroke="#1a100a" strokeWidth={10} />
          <rect x={290} y={850} width={500} height={240} fill="#e8e0d0" opacity={lid} />
          <g transform={`translate(${260 + 520 * lid} ${820 - 200 * lid}) rotate(${-30 * lid})`}><rect x={0} y={0} width={560} height={60} rx={14} fill="#5a3a26" stroke="#1a100a" strokeWidth={8} /></g>
          <g opacity={lid}><Arm x={540} y={1040 - 260 * lift} s={0.7} r={90 - 90 * lift} glow={glint} /></g>
          <g transform="translate(150 500) rotate(-25)">
            <rect x={-8} y={0} width={16} height={340} fill="#8a6a40" />
            <path d="M -50 340 L 50 340 L 40 440 Q 0 470 -40 440 Z" fill="#7a8290" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* WIND: running home through the snow, the wind whispering */}
        <g opacity={sceneOp(f, S.wind)}>
          <rect width={1080} height={1350} fill="#141c34" />
          <rect x={0} y={900} width={1080} height={450} fill="#d8e0ee" />
          <rect x={820} y={640} width={200} height={260} fill="#2a2a40" />
          <path d="M 800 650 L 920 540 L 1040 650 Z" fill="#1a1a2e" />
          <rect x={890} y={720} width={60} height={60} fill="#ffcf70" />
          <g transform={`translate(${120 + 600 * run} 1200) scale(1.5)`}>
            <circle cx={0} cy={-200} r={30} fill="#1a1a22" />
            <path d="M -30 -170 L 30 -170 L 40 -60 L -40 -60 Z" fill="#1a1a22" />
            <path d={`M -20 -60 L ${-40 + 30 * Math.sin(f * 0.6)} 0 M 20 -60 L ${40 - 30 * Math.sin(f * 0.6)} 0`} stroke="#1a1a22" strokeWidth={18} strokeLinecap="round" />
            <circle cx={36} cy={-130} r={14} fill={GOLD} />
          </g>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${-200 + ((f * 12 + i * 380) % 1400)} ${520 + i * 110} q 80 -40 160 0 t 160 0`} stroke={ICE} strokeWidth={6} fill="none" opacity={0.25 + 0.5 * whisper} strokeLinecap="round" />
          ))}
          <Snow f={f} n={50} op={0.9} wind={4} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* BED: hiding under the covers, gold glowing */}
        <g opacity={sceneOp(f, S.bed)}>
          <rect width={1080} height={1350} fill="#120e14" />
          <rect x={160} y={300} width={240} height={340} fill="#1e2a44" stroke="#3a3a4a" strokeWidth={14} />
          <path d="M 280 300 L 280 640 M 160 470 L 400 470" stroke="#3a3a4a" strokeWidth={10} />
          <rect x={120} y={960} width={840} height={220} rx={20} fill="#4a3424" />
          <path d="M 140 990 Q 300 820 540 860 Q 780 820 940 990 L 940 1040 L 140 1040 Z" fill="#c8c0b0" />
          <circle cx={540} cy={920} r={80} fill={GOLD} opacity={0.22 * glint * prog(f, F(42.5), F(43.2))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* STAIRS: steps creaking up, frosty footprints appearing one by one */}
        <g opacity={sceneOp(f, S.stairs)}>
          <rect width={1080} height={1350} fill="#0e0c12" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect x={160 + i * 120} y={1200 - i * 130} width={760 - i * 120} height={30} fill="#3a2a20" />
              <rect x={160 + i * 120} y={1230 - i * 130} width={760 - i * 120} height={100} fill="#2a1e16" />
            </g>
          ))}
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={260 + i * 120 + (i % 2) * 40} cy={1190 - i * 130} rx={22} ry={10} fill={ICE} opacity={i < steps ? 0.9 : 0} />
          ))}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: door creaks, cold pale shape leans over the bed, "YOU'VE GOT IT!" */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#0c0a10" />
          <rect x={700} y={380} width={260} height={560} fill={ICE} opacity={0.25 * doorOpen} />
          <g transform="translate(700 380)"><rect x={0} y={0} width={260 * (1 - doorOpen * 0.85)} height={560} fill="#3a2a1e" stroke="#1a100a" strokeWidth={8} /></g>
          <rect x={120} y={1000} width={840} height={200} rx={20} fill="#4a3424" />
          <path d="M 140 1030 Q 300 880 540 910 Q 780 880 940 1030 L 940 1080 L 140 1080 Z" fill="#c8c0b0" />
          <g opacity={lean} transform={`translate(${760 - 260 * lean} ${560 + 120 * lean})`}>
            <ellipse cx={0} cy={0} rx={110} ry={130} fill="#dfe8f0" opacity={0.85} />
            <path d="M -110 40 Q -140 360 -60 420 L 60 420 Q 140 360 110 40 Z" fill="#dfe8f0" opacity={0.7} />
            <ellipse cx={-36} cy={-10} rx={16} ry={22} fill="#0a0a10" />
            <ellipse cx={36} cy={-10} rx={16} ry={22} fill="#0a0a10" />
            <ellipse cx={0} cy={60} rx={20} ry={30} fill="#0a0a10" />
            <path d="M -100 120 Q -220 180 -260 260" stroke="#dfe8f0" strokeWidth={30} fill="none" strokeLinecap="round" opacity={0.8} />
          </g>
          <rect width={1080} height={1350} fill="#ffffff" opacity={0.85 * flash} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1180, textAlign: 'center', opacity: hookOp * hk(1.5), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: '#1a1d2e', textShadow: '0 0 16px rgba(255,255,255,0.95)' }}>I DUG UP MY WIFE'S GRAVE</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1260, textAlign: 'center', opacity: hookOp * hk(4.13), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#c0141a', textShadow: '0 0 16px rgba(255,255,255,0.95), 0 0 6px rgba(255,255,255,0.95)' }}>NOW IT'S ON MY STAIRS</div>
        </>
      ) : null}

      {/* labels */}
      {label('SHE LOST HER ARM AS A GIRL', 7.09, 8.9, PALE, 54)}
      {label('ONE OF PURE GOLD', 9.44, 12.8, GOLD, 64)}
      {label('BURIED WITH IT', 14.59, 17.5, PALE, 62)}
      {label('ALL THAT GOLD', 18.87, 21.1, GOLD, 66)}
      {label('MIDNIGHT', 26.83, 29.5, PALE, 66)}
      {label('I TOOK HER GOLDEN ARM', 30.97, 32.7, GOLD, 58)}
      {label('THE WIND BEGAN TO WHISPER', 34.96, 37.4, ICE, 52)}
      {label('"WHO\'S GOT MY GOLDEN ARM?"', 37.49, 39.7, RED, 50)}
      {label('UNDER THE COVERS', 41.27, 44.5, PALE, 62)}
      {label('A STEP ON THE STAIRS', 45.65, 47.0, PALE, 60)}
      {label('THEN ANOTHER', 47.07, 47.85, ICE, 62)}
      {label('"WHO\'S GOT MY GOLDEN ARM?"', 47.89, 49.9, RED, 50)}
      {label('THE DOOR CREAKED OPEN', 50.63, 51.8, PALE, 58, 160)}
      {label('SOMETHING COLD', 51.85, 54.3, ICE, 62, 160)}
      {label('"WHO\'S GOT MY GOLDEN ARM?"', 54.42, 56.1, RED, 50, 160)}
      {label('"YOU\'VE GOT IT!"', 56.14, 57.9, '#d0101a', 92, 160)}

      <Sequence from={F(21.35)} durationInFrames={F(4.9)}>
        <PauseCard title="PAUSE" subtitle="it's buried with someone you loved. would you dig it up?" durSec={4.9} accent={GOLD} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 66, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${GOLD}` }}>THE GOLDEN ARM</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: GOLD, letterSpacing: 8 }}>AMERICAN FOLK TALE</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={GOLD} />
      <ProgressBar color={GOLD} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        from American folk tradition · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale61GoldenArm;
