import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #15: The Legend of Sleepy Hollow (Irving, 1820), told by Ichabod
// Retention rules v2: orange-moon chase as frame 0; danger in line 1; pause at 18.6s; 66.7s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale15SleepyHollow',
  durationInSeconds: 66.7,
  fps: 30,
  width: 1080,
  height: 1920,
};

const INK = '#0a0608';
const PALE = '#fbeed2';
const PUMPKIN = '#ff8a1f';
const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const GROUND = 1160;

const S = {
  hook: [0, 6.0],
  intro: [6.0, 12.25],
  hoof: [12.25, 18.5],
  pause: [18.5, 24.4],
  look: [24.4, 29.65],
  nohead: [29.65, 32.65],
  head: [32.65, 36.8],
  chase: [36.8, 45.75],
  bridge: [45.75, 50.3],
  throw: [50.3, 54.45],
  morning: [54.45, 62.4],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) =>
  Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// ---------------------------------------------------------------------------
const JackO: React.FC<{ x: number; y: number; r: number; f: number; glow?: number }> = ({ x, y, r, f, glow = 1 }) => {
  const flick = 0.85 + 0.15 * Math.sin(f * 0.9) * Math.sin(f * 0.37);
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.9} fill={PUMPKIN} opacity={0.22 * glow * flick} />
      <ellipse rx={r * 1.12} ry={r} fill="#e8661a" />
      <ellipse rx={r * 0.55} ry={r} fill="#f07a24" />
      <rect x={-r * 0.1} y={-r * 1.25} width={r * 0.2} height={r * 0.35} fill="#3a2a10" />
      <path d={`M ${-r * 0.55} ${-r * 0.2} L ${-r * 0.25} ${-r * 0.5} L ${-r * 0.1} ${-r * 0.15} Z`} fill="#ffd25a" opacity={flick} />
      <path d={`M ${r * 0.55} ${-r * 0.2} L ${r * 0.25} ${-r * 0.5} L ${r * 0.1} ${-r * 0.15} Z`} fill="#ffd25a" opacity={flick} />
      <path d={`M ${-r * 0.65} ${r * 0.2} L ${-r * 0.35} ${r * 0.4} L ${-r * 0.15} ${r * 0.25} L ${0} ${r * 0.45} L ${r * 0.15} ${r * 0.25} L ${r * 0.35} ${r * 0.4} L ${r * 0.65} ${r * 0.2} L ${r * 0.35} ${r * 0.65} L ${-r * 0.35} ${r * 0.65} Z`} fill="#ffd25a" opacity={flick} />
    </g>
  );
};

const Horse: React.FC<{ x: number; y: number; s?: number; f: number; speed?: number; rider: 'ichabod' | 'hessian' | 'none'; hold?: boolean; rise?: number; fill?: string }> = ({ x, y, s = 1, f, speed = 1, rider, hold, rise = 0, fill = INK }) => {
  const ph = f * 0.45 * speed;
  const bob = speed > 0 ? Math.sin(ph * 2) * 8 * Math.min(1, speed) : 0;
  const leg = (lx: number, off: number) => (
    <g transform={`translate(${lx} 30) rotate(${speed > 0 ? Math.sin(ph + off) * 32 * Math.min(1, speed) : 0})`}>
      <rect x={-9} y={0} width={18} height={120} rx={8} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`} fill={fill}>
      {/* tail */}
      <path d="M -140 -20 Q -220 0 -230 90 Q -190 30 -130 10 Z" />
      {leg(-100, 0)}
      {leg(-70, 1.6)}
      {leg(90, 3.1)}
      {leg(120, 4.7)}
      <ellipse cx={0} cy={0} rx={150} ry={62} />
      <path d="M 100 -30 L 170 -140 L 215 -128 L 150 10 Z" />
      <path d="M 170 -140 L 265 -100 L 258 -76 L 196 -96 Z" />
      <path d="M 180 -146 L 186 -176 L 198 -144 Z" />
      {rider === 'ichabod' ? (
        <g transform="translate(10 -60)">
          {/* thin, gangly schoolteacher */}
          <rect x={-14} y={-130} width={28} height={130} rx={10} />
          <path d="M 0 -120 L 70 -60 L 64 -48 L -4 -100 Z" />
          <circle cx={4} cy={-158} r={24} />
          <path d="M -26 -176 L 34 -176 L 24 -194 L -16 -194 Z" />
          <rect x={-40} y={-178} width={80} height={6} />
        </g>
      ) : null}
      {rider === 'hessian' ? (
        <g transform={`translate(0 ${-60 - 50 * rise})`}>
          <path d="M -40 0 L -24 -170 L 34 -170 L 46 0 Z" />
          <path d={`M -24 -160 Q -140 ${-120 + Math.sin(f * 0.3) * 20} -190 ${-20 + Math.sin(f * 0.25) * 25} L -40 -10 Z`} />
          <rect x={-34} y={-182} width={70} height={18} rx={8} />
          {/* no head */}
          {hold ? <path d="M 20 -150 L 120 -170 L 124 -154 L 26 -132 Z" /> : null}
        </g>
      ) : null}
    </g>
  );
};

const Trees: React.FC<{ f: number; scroll?: number; y?: number; op?: number }> = ({ scroll = 0, y = GROUND, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: 9 }, (_, i) => {
      const x = (((i * 173 - scroll) % 1560) + 1560) % 1560 - 240;
      const h = 380 + (i % 3) * 90;
      return (
        <g key={i} transform={`translate(${x} ${y})`} fill="#140c14">
          <rect x={-14} y={-h} width={28} height={h} />
          <path d={`M 0 ${-h + 60} L -90 ${-h - 40} M 0 ${-h + 120} L 80 ${-h + 10} M 0 ${-h + 30} L 40 ${-h - 70}`} stroke="#140c14" strokeWidth={14} />
        </g>
      );
    })}
  </g>
);

const Sky: React.FC<{ warm?: number }> = ({ warm = 1 }) => (
  <>
    <rect width={1080} height={1920} fill="#2a0f2a" />
    <rect width={1080} height={1920} fill="url(#skyWarm)" opacity={warm} />
  </>
);

// =============================================================================
const Tale15SleepyHollow: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const loopBack = prog(f, F(62.4), F(63.4));
  const hookOp = Math.max(sceneOp(f, S.hook), loopBack);
  const titleOp = Math.max(1 - prog(f, F(5.2), F(5.9)), prog(f, F(65.0), F(66.4)));

  const label = (text: string, at: number, op: number, color = PALE, y = 380, size = 60) => (
    <text x={540} y={y} fill={color} fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={size} textAnchor="middle" opacity={op * prog(f, F(at), F(at) + 5)} style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.8))' }}>
      {text}
    </text>
  );

  // hoofbeats scene: Ichabod slows, stops
  const ichSpeed = t < 14.2 ? 0.5 : t < 16.2 ? 0.25 : 0;
  // chase: bridge comes in from the right
  const bridgeIn = EASE(prog(f, F(40.8), F(45.7)));
  // throw: head arcs toward camera
  const th = EASE(prog(f, F(52.0), F(53.3)));
  const flash = prog(f, F(53.2), F(53.35)) * (1 - prog(f, F(53.35), F(54.0)));
  const smashed = prog(f, F(58.5), F(58.8));

  return (
    <AbsoluteFill style={{ background: INK }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="skyWarm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a1450" />
            <stop offset="45%" stopColor="#c2442a" />
            <stop offset="60%" stopColor="#ff9a3c" />
            <stop offset="61%" stopColor="#0a0608" />
          </linearGradient>
          <linearGradient id="skyDawn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8a9ab8" />
            <stop offset="60%" stopColor="#e8d0b8" />
            <stop offset="61%" stopColor="#3a3028" />
          </linearGradient>
        </defs>

        {/* ---------- HOOK / LOOP: the chase under an orange moon ---------- */}
        <g opacity={hookOp}>
          <Sky />
          <circle cx={540} cy={760} r={300} fill="#ffd9a0" />
          <Trees f={f} scroll={f * 14} />
          <Horse x={720} y={GROUND - 150} s={0.9} f={f} speed={1.4} rider="ichabod" />
          <Horse x={290} y={GROUND - 160} s={1.1} f={f + 7} speed={1.4} rider="hessian" hold />
          <JackO x={430} y={GROUND - 420} r={46} f={f} />
          <rect x={0} y={GROUND} width={1080} height={760} fill={INK} />
        </g>

        {/* ---------- I'M ICHABOD; MIDNIGHT ---------- */}
        <g opacity={sceneOp(f, S.intro)}>
          <rect width={1080} height={1920} fill="#1c1030" />
          <circle cx={820} cy={480} r={110} fill="#f4e6c4" />
          <Trees f={f} scroll={f * 3} />
          <Horse x={520} y={GROUND - 150} s={1.0} f={f} speed={0.5} rider="ichabod" />
          <g transform={`translate(180 ${GROUND})`} fill="#140c14">
            <rect x={-8} y={-260} width={16} height={260} />
            <rect x={-10} y={-250} width={240} height={56} rx={6} fill="#3a2a20" />
          </g>
          <text x={300} y={GROUND - 210} fill={PALE} fontFamily={FONT_MONO} fontWeight={700} fontSize={26} textAnchor="middle" opacity={0.9}>SLEEPY HOLLOW</text>
          {label('MIDNIGHT', 8.9, 1, PALE, 330, 70)}
          <rect x={0} y={GROUND} width={1080} height={760} fill={INK} />
        </g>

        {/* ---------- HOOFBEATS BEHIND ME ---------- */}
        <g opacity={sceneOp(f, S.hoof)}>
          <rect width={1080} height={1920} fill="#1c1030" />
          <circle cx={820} cy={480} r={110} fill="#f4e6c4" />
          <Trees f={f} scroll={1200 + Math.min(f, F(16.2)) * 2} />
          <Horse x={640} y={GROUND - 150} s={1.0} f={f} speed={ichSpeed} rider="ichabod" />
          {/* something in the dark, left edge */}
          <ellipse cx={60} cy={GROUND - 20} rx={140} ry={30} fill="#3a2a3a" opacity={0.5 + 0.3 * Math.sin(f * 0.6)} />
          <circle cx={40} cy={GROUND - 360} r={14} fill={PUMPKIN} opacity={0.5 + 0.4 * Math.sin(f * 0.8)} />
          {label('THEY SLOW DOWN', 15.1, 1 - prog(f, F(16.9), F(17.0)), PALE, 330)}
          {label('THEY STOP', 17.1, 1, PUMPKIN, 330, 76)}
          <rect x={0} y={GROUND} width={1080} height={760} fill={INK} />
        </g>

        {/* ---------- PAUSE ---------- */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect width={1080} height={1920} fill="#1c1030" />
          <circle cx={820} cy={480} r={110} fill="#f4e6c4" />
          <Trees f={f} scroll={1200 + F(16.2) * 2} />
          <Horse x={640} y={GROUND - 150} s={1.0} f={f} speed={0} rider="ichabod" />
          <circle cx={40} cy={GROUND - 360} r={14} fill={PUMPKIN} opacity={0.5 + 0.4 * Math.sin(f * 0.8)} />
          <rect x={0} y={GROUND} width={1080} height={760} fill={INK} />
        </g>

        {/* ---------- I LOOK BACK ---------- */}
        <g opacity={sceneOp(f, S.look)}>
          <rect width={1080} height={1920} fill="#2a1438" />
          <circle cx={540} cy={640} r={330 * (0.6 + 0.4 * EASE(prog(f, F(25.6), F(26.4))))} fill="#f4e6c4" />
          <Horse x={500} y={GROUND - 190} s={1.6} f={f} speed={0} rider="hessian" />
          {label('MOONLIGHT', 25.7, 1 - prog(f, F(27.0), F(27.1)), PALE, 260)}
          {label('A HUGE BLACK HORSE', 27.1, 1, PALE, 260, 56)}
          <rect x={0} y={GROUND} width={1080} height={760} fill={INK} />
        </g>

        {/* ---------- NO HEAD ---------- */}
        <g opacity={sceneOp(f, S.nohead)} transform={`translate(540 700) scale(${1 + 0.15 * EASE(prog(f, F(29.7), F(32.6)))}) translate(-540 -700)`}>
          <rect width={1080} height={1920} fill="#2a1438" />
          <circle cx={540} cy={560} r={420} fill="#f4e6c4" />
          {/* shoulders, close */}
          <path d="M 160 1300 L 300 700 L 780 700 L 920 1300 Z" fill={INK} />
          <rect x={430} y={650} width={220} height={70} rx={30} fill={INK} />
          {label('NOTHING', 31.2, 1, '#ff5a3a', 420, 96)}
        </g>

        {/* ---------- THE HEAD IN HIS HAND ---------- */}
        <g opacity={sceneOp(f, S.head)}>
          <rect width={1080} height={1920} fill="#120812" />
          <JackO x={540} y={760} r={160 + 20 * EASE(prog(f, F(34.5), F(36.0)))} f={f} />
          <path d="M 240 1200 Q 420 960 520 920 L 600 940 Q 560 1000 360 1220 Z" fill="#1c1018" />
          {label('GLOWING', 34.5, 1 - prog(f, F(35.4), F(35.5)), PUMPKIN, 360, 72)}
          {label('GRINNING', 35.5, 1, '#ffd25a', 360, 72)}
        </g>

        {/* ---------- THE CHASE ---------- */}
        <g opacity={sceneOp(f, S.chase)}>
          <Sky />
          <circle cx={540} cy={760} r={260} fill="#ffd9a0" />
          <Trees f={f} scroll={f * 22} />
          {/* the bridge slides in from the right */}
          <g transform={`translate(${1080 - 620 * bridgeIn} 0)`}>
            <rect x={0} y={GROUND - 40} width={700} height={40} fill="#3a2418" />
            {Array.from({ length: 6 }, (_, i) => <rect key={i} x={20 + i * 120} y={GROUND - 120} width={14} height={80} fill="#3a2418" />)}
            <rect x={0} y={GROUND - 124} width={700} height={12} fill="#3a2418" />
          </g>
          <Horse x={640} y={GROUND - 150} s={0.9} f={f} speed={1.6} rider="ichabod" />
          <Horse x={250 + 30 * Math.sin(f * 0.05)} y={GROUND - 160} s={1.1} f={f + 7} speed={1.6} rider="hessian" hold />
          <JackO x={390 + 30 * Math.sin(f * 0.05)} y={GROUND - 420} r={44} f={f} />
          {label('THE CHURCH BRIDGE', 41.0, 1, PALE, 330, 64)}
          <rect x={0} y={GROUND} width={1080} height={760} fill={INK} />
        </g>

        {/* ---------- OVER THE BRIDGE ---------- */}
        <g opacity={sceneOp(f, S.bridge)}>
          <Sky />
          <circle cx={540} cy={760} r={260} fill="#ffd9a0" />
          <rect x={120} y={GROUND - 40} width={600} height={40} fill="#3a2418" />
          {Array.from({ length: 5 }, (_, i) => <rect key={i} x={140 + i * 140} y={GROUND - 120} width={14} height={80} fill="#3a2418" />)}
          <rect x={120} y={GROUND - 124} width={600} height={12} fill="#3a2418" />
          <Horse x={850} y={GROUND - 125} s={0.65} f={f} speed={t < 48.0 ? 1.4 : 0} rider="ichabod" fill="#0a0608" />
          <Horse x={300} y={GROUND - 200} s={0.95} f={f} speed={t < 47.5 ? 1.4 : 0} rider="hessian" hold />
          <JackO x={420} y={GROUND - 440} r={40} f={f} />
          {label("I'M OVER", 47.9, 1, PALE, 330, 72)}
          <rect x={0} y={GROUND} width={1080} height={760} fill={INK} />
        </g>

        {/* ---------- HE THROWS HIS HEAD ---------- */}
        <g opacity={sceneOp(f, S.throw)}>
          <Sky />
          <circle cx={540} cy={760} r={260} fill="#ffd9a0" />
          <Horse x={360} y={GROUND - 200} s={1.0} f={f} speed={0} rider="hessian" hold={th < 0.05} rise={EASE(prog(f, F(50.6), F(51.6)))} />
          <JackO x={460 + 80 * th} y={GROUND - 460 - 300 * Math.sin(Math.PI * th * 0.7) + 300 * th} r={40 + 600 * th * th} f={f} />
          {label('HE THROWS IT', 52.1, 1 - prog(f, F(52.9), F(53.0)), PALE, 300, 70)}
          <rect x={0} y={GROUND} width={1080} height={760} fill={INK} />
        </g>

        {/* ---------- MORNING ---------- */}
        <g opacity={sceneOp(f, S.morning)}>
          <rect width={1080} height={1920} fill="url(#skyDawn)" />
          <Trees f={f} scroll={300} op={0.5} />
          <Horse x={760} y={GROUND - 150} s={0.75} f={f} speed={0} rider="none" fill="#2a2420" />
          {/* the hat on the road */}
          <g transform={`translate(420 ${GROUND - 20})`} opacity={prog(f, F(56.5), F(56.9))}>
            <path d="M -60 0 L 60 0 L 40 -60 L -40 -60 Z" fill="#1c1418" />
            <rect x={-90} y={-6} width={180} height={12} fill="#1c1418" />
          </g>
          {/* the smashed pumpkin */}
          <g transform={`translate(600 ${GROUND - 14}) scale(1.9)`} opacity={smashed}>
            {[[-70, -10, 34, 20], [-10, -24, 40, 30], [50, -8, 30, 18], [20, 6, 22, 12], [-40, 8, 18, 10]].map(([dx, dy, rx, ry], i) => (
              <ellipse key={i} cx={dx} cy={dy} rx={rx} ry={ry} fill={i % 2 ? '#e8661a' : '#c4501a'} transform={`rotate(${i * 30} ${dx} ${dy})`} />
            ))}
          </g>
          {label('A SMASHED PUMPKIN', 58.6, 1 - prog(f, F(59.6), F(59.7)), '#7a2008', 360, 64)}
          {label('NO ONE EVER SEES ME AGAIN', 59.7, 1, '#2a1a20', 360, 50)}
          <rect x={0} y={GROUND} width={1080} height={760} fill="#3a3028" />
        </g>
      </svg>

      <AbsoluteFill style={{ background: '#fff4d0', opacity: flash }} />

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: PALE, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>THE LEGEND OF</div>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 104, color: '#ffd25a', letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>SLEEPY HOLLOW</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: PALE, opacity: 0.9, letterSpacing: 8 }}>TOLD BY ICHABOD CRANE</div>
      </div>

      <Sequence from={F(18.56)} durationInFrames={F(5.4)}>
        <PauseCard title="PAUSE" subtitle="something is matching your pace. do you look back?" durSec={5.4} accent={PUMPKIN} y={300} />
      </Sequence>

      <Captions lines={VO} y={1480} accent={PUMPKIN} />
      <ProgressBar color={PUMPKIN} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#8b8fa5', opacity: 0.7 }}>
        retold from Washington Irving, 1820
      </div>
    </AbsoluteFill>
  );
};

export default Tale15SleepyHollow;
