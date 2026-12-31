import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #16: The Body Snatcher (Stevenson, 1884), told by Fettes
// Retention rules v2: lantern-lit cart as frame 0; danger in line 1; pause at 19.7s; 67.1s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale16BodySnatcher',
  durationInSeconds: 67.1,
  fps: 30,
  width: 1080,
  height: 1920,
};

const INK = '#07070a';
const PALE = '#f6ead0';
const LAMP = '#ffc65a';
const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const GROUND = 1160;

const S = {
  hook: [0, 5.45],
  intro: [5.45, 11.48],
  gray: [11.48, 19.7],
  pause: [19.7, 25.0],
  church: [25.0, 32.0],
  road: [32.0, 37.4],
  whisper: [37.4, 43.3],
  lamp: [43.3, 49.8],
  face: [49.8, 55.95],
  flee: [55.95, 63.4],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) =>
  Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// ---------------------------------------------------------------------------
const Man: React.FC<{ x: number; y: number; s?: number; hat?: boolean; lean?: number; arm?: number; flip?: boolean; fill?: string }> = ({ x, y, s = 1, hat = true, lean = 0, arm = 0, flip, fill = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${lean})`} fill={fill}>
    <circle cx={0} cy={-170} r={30} />
    {hat ? <><rect x={-26} y={-236} width={52} height={50} /><rect x={-44} y={-192} width={88} height={10} /></> : null}
    <path d="M -46 -136 Q 0 -150 46 -136 L 56 0 L -56 0 Z" />
    <g transform={`translate(34 -120) rotate(${-120 * arm + 20})`}><rect x={-10} y={0} width={20} height={100} rx={10} /></g>
  </g>
);

const Sack: React.FC<{ x: number; y: number; lean?: number; open?: number; fill?: string }> = ({ x, y, lean = 0, open = 0, fill = '#5a4a36' }) => (
  <g transform={`translate(${x} ${y}) rotate(${lean})`}>
    <path d="M -50 0 Q -60 -160 -30 -230 Q 0 -260 30 -230 Q 60 -160 50 0 Z" fill={fill} />
    <path d="M -34 -222 L 34 -222" stroke="#2a2016" strokeWidth={8} />
    {open > 0.01 ? <path d={`M -30 ${-230 + 10 * open} L 30 ${-230 + 10 * open} L ${18 + 30 * open} ${-140} L ${-18 - 30 * open} ${-140} Z`} fill="#1a140e" opacity={open} /> : null}
  </g>
);

const Cart: React.FC<{ x: number; y: number; f: number; speed?: number; sackLean?: number; sag?: number; fill?: string; men?: boolean }> = ({ x, y, f, speed = 1, sackLean = 0, sag = 0, fill = INK, men = true }) => {
  const bob = Math.sin(f * 0.5 * speed) * 5 * speed;
  return (
    <g transform={`translate(${x} ${y + bob})`} fill={fill}>
      {/* horse */}
      <g transform="translate(300 -40) scale(0.8)">
        <ellipse cx={0} cy={0} rx={130} ry={55} />
        <path d="M 90 -30 L 150 -130 L 190 -120 L 130 10 Z" />
        <path d="M 150 -130 L 235 -95 L 228 -74 L 172 -92 Z" />
        {[-90, -60, 80, 105].map((lx, i) => (
          <g key={lx} transform={`translate(${lx} 30) rotate(${Math.sin(f * 0.45 * speed + i * 1.6) * 28 * speed})`}><rect x={-8} y={0} width={16} height={110} rx={7} /></g>
        ))}
      </g>
      <rect x={120} y={-40} width={110} height={8} />
      {/* the gig */}
      <rect x={-220} y={-80 + 6 * sag} width={340} height={70} rx={8} />
      <circle cx={-50} cy={0} r={64} fill="none" stroke={fill} strokeWidth={12} />
      {[0, 45, 90, 135].map((a) => <rect key={a} x={-52} y={-60} width={4} height={120} transform={`rotate(${a + f * 6 * speed} -50 0)`} />)}
      {men ? (
        <>
          <Man x={40} y={-70} s={0.95} />
          <Man x={-120} y={-70} s={0.95} />
        </>
      ) : null}
      <Sack x={-40} y={-70} lean={sackLean} fill={fill === INK ? '#4a3c2c' : fill} />
    </g>
  );
};

const Rain: React.FC<{ f: number; op?: number }> = ({ f, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: 70 }, (_, i) => {
      const x = (i * 157) % 1180 - 50;
      const y = ((i * 263 + f * 38) % 2000) - 80;
      return <line key={i} x1={x} y1={y} x2={x - 18} y2={y + 60} stroke="#9ab0c8" strokeWidth={3} opacity={0.35} />;
    })}
  </g>
);

// =============================================================================
const Tale16BodySnatcher: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const loopBack = prog(f, F(63.4), F(64.4));
  const hookOp = Math.max(sceneOp(f, S.hook), loopBack);
  const titleOp = Math.max(1 - prog(f, F(4.6), F(5.3)), prog(f, F(65.4), F(66.8)));

  const label = (text: string, at: number, op: number, color = PALE, y = 380, size = 60) => (
    <text x={540} y={y} fill={color} fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={size} textAnchor="middle" opacity={op * prog(f, F(at), F(at) + 5)} style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.85))' }}>
      {text}
    </text>
  );

  // hook: the sack leans onto Fettes
  const hookLean = t < 6 ? -24 * EASE(prog(f, F(3.0), F(3.8))) : -24;
  const roadLean = -12 - 14 * Math.abs(Math.sin(f * 0.08));
  const sag = EASE(prog(f, F(35.9), F(37.3)));
  const lift = EASE(prog(f, F(44.6), F(45.4)));
  const tear = EASE(prog(f, F(46.0), F(46.7)));
  const eyes = prog(f, F(53.9), F(54.2));
  const bolt = EASE(prog(f, F(56.4), F(58.0)));
  const runAway = EASE(prog(f, F(58.3), F(63.2)));

  return (
    <AbsoluteFill style={{ background: INK }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="lampGlow" cx="0.5" cy="0.45" r="0.6">
            <stop offset="0%" stopColor="#ffd47a" />
            <stop offset="45%" stopColor="#c86a2a" />
            <stop offset="100%" stopColor="#2a1018" />
          </radialGradient>
          <radialGradient id="lampSmall" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#ffe6a0" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#ffb040" stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* ---------- HOOK / LOOP: lantern-lit cart, the sack leaning on me ---------- */}
        <g opacity={hookOp}>
          <rect width={1080} height={1920} fill="url(#lampGlow)" />
          <Rain f={f} op={0.6} />
          <Cart x={440} y={GROUND - 70} f={f} speed={0.8} sackLean={hookLean} />
          <circle cx={810} cy={GROUND - 230} r={90} fill="url(#lampSmall)" />
          <rect x={798} y={GROUND - 250} width={24} height={36} fill={LAMP} />
          <rect x={0} y={GROUND} width={1080} height={760} fill={INK} />
        </g>

        {/* ---------- I'M FETTES; THE ANATOMY ROOM ---------- */}
        <g opacity={sceneOp(f, S.intro)}>
          <rect width={1080} height={1920} fill="#2a2430" />
          <rect x={120} y={300} width={260} height={380} fill="#4a4a5a" />
          <rect x={700} y={300} width={260} height={380} fill="#4a4a5a" />
          {/* the table and the sheet */}
          <rect x={260} y={GROUND - 260} width={560} height={30} fill={INK} />
          <rect x={300} y={GROUND - 230} width={24} height={230} fill={INK} />
          <rect x={756} y={GROUND - 230} width={24} height={230} fill={INK} />
          <path d="M 270 920 Q 400 840 560 870 Q 700 850 810 900 L 810 905 L 270 905 Z" fill="#d8d2c4" />
          <Man x={160} y={GROUND} s={1.1} arm={0.3} />
          <Man x={940} y={GROUND} s={1.2} flip arm={0.6} />
          {label('EDINBURGH', 6.6, 1 - prog(f, F(8.6), F(8.7)), PALE, 220, 64)}
          {label('NO QUESTIONS ASKED', 9.8, 1, LAMP, 220, 58)}
          <rect x={0} y={GROUND} width={1080} height={760} fill={INK} />
        </g>

        {/* ---------- GRAY ---------- */}
        <g opacity={sceneOp(f, S.gray)}>
          <rect width={1080} height={1920} fill="#2a1c24" />
          <g opacity={1 - prog(f, F(15.0), F(15.4))}>
            {/* the tavern: Gray laughing, Macfarlane still */}
            <circle cx={540} cy={500} r={160} fill={LAMP} opacity={0.25} />
            <Man x={360} y={GROUND} s={1.15} arm={0.8} lean={-6 + 4 * Math.sin(f * 0.5)} />
            <Man x={720} y={GROUND} s={1.25} flip />
            {label('GRAY', 12.9, 1, PALE, 300, 80)}
            {label('LAUGHED AT HIM', 13.3, 1, '#ff8a6a', 380, 52)}
          </g>
          <g opacity={prog(f, F(15.0), F(15.4))}>
            <rect width={1080} height={1920} fill="#2a2430" />
            <rect x={260} y={GROUND - 260} width={560} height={30} fill={INK} />
            <path d="M 270 920 Q 400 840 560 870 Q 700 850 810 900 L 810 905 L 270 905 Z" fill="#d8d2c4" />
            <g transform="translate(780 940) rotate(8)">
              <rect x={0} y={0} width={150} height={70} fill="#e8dcc0" />
              <text x={75} y={48} fill={INK} fontFamily={FONT_MONO} fontWeight={700} fontSize={36} textAnchor="middle">GRAY</text>
            </g>
            {label('THE NEXT MORNING', 15.3, 1 - prog(f, F(18.0), F(18.1)), PALE, 300, 60)}
            {label('I SAID NOTHING', 18.1, 1, '#ff8a6a', 300, 66)}
          </g>
          <rect x={0} y={GROUND} width={1080} height={760} fill={INK} />
        </g>

        {/* ---------- PAUSE: Macfarlane in the doorway ---------- */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect width={1080} height={1920} fill="#1a1418" />
          <rect x={340} y={420} width={400} height={740} fill={LAMP} opacity={0.75} />
          <Man x={540} y={GROUND} s={2.1} />
          <rect x={0} y={GROUND} width={1080} height={760} fill={INK} />
        </g>

        {/* ---------- THE CHURCHYARD ---------- */}
        <g opacity={sceneOp(f, S.church)}>
          <rect width={1080} height={1920} fill="#2a3448" />
          <circle cx={820} cy={420} r={90} fill="#d8dce8" opacity={0.5} />
          <path d={`M 120 ${GROUND} L 120 640 L 200 560 L 280 640 L 280 ${GROUND} Z`} fill="#141822" />
          {[380, 520, 660, 900].map((x, i) => (
            <g key={x} fill="#141822">
              <rect x={x - 10} y={GROUND - 150 - (i % 2) * 30} width={20} height={150 + (i % 2) * 30} />
              <rect x={x - 45} y={GROUND - 120 - (i % 2) * 30} width={90} height={20} />
            </g>
          ))}
          <Man x={560} y={GROUND} s={1.05} arm={0.5 + 0.4 * Math.sin(f * 0.3)} />
          <Man x={760} y={GROUND} s={1.0} flip arm={0.5 + 0.4 * Math.sin(f * 0.3 + 2)} />
          <g opacity={prog(f, F(30.3), F(30.7))}><Sack x={660} y={GROUND} lean={-80} /></g>
          <Rain f={f} />
          {label('MIDNIGHT', 25.9, 1 - prog(f, F(28.2), F(28.3)), PALE, 300, 72)}
          {label("A FARMER'S WIFE", 28.9, 1, PALE, 300, 60)}
          <rect x={0} y={GROUND} width={1080} height={760} fill={INK} />
        </g>

        {/* ---------- THE ROAD ---------- */}
        <g opacity={sceneOp(f, S.road)}>
          <rect width={1080} height={1920} fill="#14161e" />
          <Rain f={f} />
          <Cart x={440} y={GROUND - 70} f={f} speed={1} sackLean={roadLean - 10 * sag} sag={sag} fill="#05050a" />
          {label('HEAVIER', 36.0, 1, '#ff8a6a', 360, 80)}
          <rect x={0} y={GROUND} width={1080} height={760} fill="#05050a" />
        </g>

        {/* ---------- THE WHISPER ---------- */}
        <g opacity={sceneOp(f, S.whisper)}>
          <rect width={1080} height={1920} fill="#1c1820" />
          <Rain f={f} op={0.5} />
          <Man x={250} y={GROUND + 200} s={2.2} />
          <Man x={830} y={GROUND + 200} s={2.2} flip />
          <Sack x={540} y={GROUND + 60} lean={-6 + 3 * Math.sin(f * 0.2)} />
          {label('"THAT\'S NOT A WOMAN"', 39.3, 1, '#ff8a6a', 360, 56)}
          {label('LIGHT THE LAMP', 41.8, 1, LAMP, 460, 52)}
        </g>

        {/* ---------- THE LAMP ---------- */}
        <g opacity={sceneOp(f, S.lamp)}>
          <rect width={1080} height={1920} fill="#100c10" />
          <circle cx={700} cy={760 - 200 * lift} r={300 + 200 * lift} fill="url(#lampSmall)" />
          <rect x={688} y={740 - 200 * lift} width={24} height={36} fill={LAMP} />
          <Man x={780} y={GROUND} s={1.4} arm={0.4 + 0.8 * lift} flip />
          <Man x={260} y={GROUND} s={1.4} arm={0.6 * tear} />
          <g transform={`translate(500 ${GROUND}) scale(1.6)`}>
            <Sack x={0} y={0} open={tear} fill="#6a5a44" />
          </g>
          {label("IT'S NOT THE FARMER'S WIFE", 47.65, 1, PALE, 300, 50)}
          <rect x={0} y={GROUND} width={1080} height={760} fill={INK} />
        </g>

        {/* ---------- THE FACE ---------- */}
        <g opacity={sceneOp(f, S.face)} transform={`translate(540 800) scale(${1 + 0.12 * EASE(prog(f, F(49.9), F(55.9)))}) translate(-540 -800)`}>
          <rect width={1080} height={1920} fill="#0c0a0c" />
          <circle cx={540} cy={800} r={460} fill="url(#lampSmall)" />
          {/* the torn sack framing a pale face */}
          <path d="M 220 1260 Q 200 700 360 480 L 720 480 Q 880 700 860 1260 Z" fill="#4a3c2c" />
          <ellipse cx={540} cy={790} rx={180} ry={230} fill="#cfd2cc" />
          <path d="M 380 620 Q 540 520 700 620 L 700 650 Q 540 590 380 650 Z" fill="#2a2420" />
          <g opacity={eyes}>
            <ellipse cx={470} cy={760} rx={42} ry={30} fill="#f4f4ee" />
            <ellipse cx={610} cy={760} rx={42} ry={30} fill="#f4f4ee" />
            <circle cx={470} cy={762} r={13} fill={INK} />
            <circle cx={610} cy={762} r={13} fill={INK} />
          </g>
          <g opacity={1 - eyes}>
            <path d="M 430 762 Q 470 772 510 762" stroke="#5a5a56" strokeWidth={6} fill="none" />
            <path d="M 570 762 Q 610 772 650 762" stroke="#5a5a56" strokeWidth={6} fill="none" />
          </g>
          <path d="M 490 900 L 590 900" stroke="#6a6a66" strokeWidth={6} />
          {label('GRAY', 50.2, 1, '#ff6a4a', 300, 110)}
        </g>

        {/* ---------- WE RUN ---------- */}
        <g opacity={sceneOp(f, S.flee)}>
          <rect width={1080} height={1920} fill="#3a4a66" />
          <circle cx={820} cy={460} r={120} fill="#e8ecf4" opacity={0.85} />
          <Rain f={f} />
          {/* the horse bolts right with the cart */}
          <g transform={`translate(${700 * bolt} 0)`}>
            <Cart x={480} y={GROUND - 70} f={f} speed={1.6 * Math.min(1, bolt * 3)} men={false} fill="#05050a" />
          </g>
          {/* the smashed lantern */}
          <g opacity={prog(f, F(57.1), F(57.3))}>
            <circle cx={460} cy={GROUND - 10} r={60 + 10 * Math.sin(f * 0.9)} fill="url(#lampSmall)" />
            <path d="M 440 1150 L 470 1120 L 480 1150 Z" fill={LAMP} />
          </g>
          {/* two men running left into the dark */}
          <g opacity={prog(f, F(58.0), F(58.3))}>
            <Man x={420 - 380 * runAway} y={GROUND} s={1.2} lean={-10} flip />
            <Man x={600 - 420 * runAway} y={GROUND} s={1.2} lean={-10} flip />
          </g>
          {label('WE RUN', 58.4, 1, PALE, 360, 80)}
          <rect x={0} y={GROUND} width={1080} height={760} fill="#05050a" />
        </g>
      </svg>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 112, color: PALE, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>THE BODY</div>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 112, color: '#ffe08a', letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)', marginTop: -20 }}>SNATCHER</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: PALE, opacity: 0.9, letterSpacing: 8 }}>TOLD BY FETTES</div>
      </div>

      <Sequence from={F(19.72)} durationInFrames={F(5.2)}>
        <PauseCard title="PAUSE" subtitle="your partner is a killer. do you still ride with him?" durSec={5.2} accent={LAMP} y={300} />
      </Sequence>

      <Captions lines={VO} y={1480} accent={LAMP} />
      <ProgressBar color={LAMP} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#8b8fa5', opacity: 0.7 }}>
        retold from Robert Louis Stevenson, 1884
      </div>
    </AbsoluteFill>
  );
};

export default Tale16BodySnatcher;
