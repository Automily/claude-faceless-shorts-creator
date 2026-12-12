import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #39: "The Pit and the Pendulum" (Poe, 1842), prisoner POV
// Retention rules v2: bright torchlit cell + swinging blade at frame 0, danger in line 1, pause at 20.05s, 65.3s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale39Pendulum',
  durationInSeconds: 65.3,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const TORCH = '#f5c26b';
const AMBER = '#d9852e';
const RED = '#ff5a3a';
const PALE = '#f3e6cf';
const STEEL = '#d6dde6';
const NIGHT = '#08070a';
const END_S = 65.3;
const SWING = END_S / 30; // 30 full swings across the video, so frame 0 == last frame

const S = {
  hook: [0, 6.95],
  cell: [6.95, 14.15],
  pit: [14.15, 19.8],
  pause: [19.8, 25.5],
  blade: [25.5, 32.9],
  rats: [32.9, 38.9],
  free: [38.9, 45.4],
  twist: [45.4, 51.5],
  end: [51.5, 59.25],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// pendulum: pivot above frame, rod of length L, crescent blade at its end
const Pendulum: React.FC<{ L: number; angle: number; op?: number; glow?: string }> = ({ L, angle, op = 1, glow = TORCH }) => (
  <g opacity={op} transform={`translate(540 -120) rotate(${angle})`}>
    <line x1={0} y1={0} x2={0} y2={L} stroke="#2a2420" strokeWidth={16} />
    <g transform={`translate(0 ${L})`}>
      <path d="M -170 -10 Q 0 110 170 -10 Q 0 50 -170 -10 Z" fill={STEEL} stroke={glow} strokeWidth={4} />
      <circle cx={0} cy={0} r={16} fill="#2a2420" />
    </g>
  </g>
);

// the prisoner, lying on his back, side view
const Prisoner: React.FC<{ x?: number; color: string; straps?: number; meat?: number; robe?: string }> = ({ x = 0, color, straps = 0, meat = 0, robe }) => (
  <g transform={`translate(${x} 0)`}>
    <circle cx={270} cy={1205} r={52} fill={color} />
    <rect x={320} y={1180} width={500} height={72} rx={30} fill={robe ?? color} />
    <rect x={810} y={1200} width={140} height={44} rx={20} fill={color} />
    {[420, 580, 740].map((sx) => (
      <g key={sx} opacity={straps}>
        <rect x={sx} y={1165} width={34} height={100} fill="#3a2414" />
        <rect x={sx} y={1165} width={34} height={100} fill="#8a2a1a" opacity={meat} />
      </g>
    ))}
  </g>
);

const Floor: React.FC<{ color: string }> = ({ color }) => <rect x={0} y={1262} width={1080} height={88} fill={color} />;

const Stones: React.FC<{ color: string; op?: number }> = ({ color, op = 1 }) => (
  <g opacity={op} stroke={color} strokeWidth={6} fill="none">
    {Array.from({ length: 8 }, (_, r) => (
      <g key={r}>
        <line x1={0} y1={r * 160 + 40} x2={1080} y2={r * 160 + 40} />
        {Array.from({ length: 5 }, (_, c) => {
          const x = c * 240 + (r % 2 ? 120 : 0);
          return <line key={c} x1={x} y1={r * 160 + 40} x2={x} y2={r * 160 + 200} />;
        })}
      </g>
    ))}
  </g>
);

// =============================================================================
const Tale39Pendulum: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const swing = Math.sin((2 * Math.PI * t) / SWING);

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(59.0), F(59.3));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.0 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.6), F(4.2)), prog(f, F(63.2), F(64.2)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  // cell
  const judges = 1 - prog(f, F(9.3), F(9.7));
  const wake = prog(f, F(10.5), F(11.2));
  // pit
  const crawl = EASE(prog(f, F(14.4), F(16.3)));
  const pitIn = prog(f, F(17.5), F(18.0));
  const pauseDim = prog(f, F(20.05), F(20.4)) * (1 - prog(f, F(25.1), F(25.5)));
  // blade
  const bladeIn = prog(f, F(28.7), F(29.3));
  const bladeL = 950 + 210 * EASE(prog(f, F(28.8), F(32.8)));
  // rats
  const meat = prog(f, F(34.5), F(35.3));
  // free
  const slide = EASE(prog(f, F(40.6), F(41.6)));
  const rise = EASE(prog(f, F(43.7), F(45.0)));
  const freeL = 1180 - 1100 * rise;
  const cut = prog(f, F(42.5), F(42.7));
  // twist
  const heat = prog(f, F(47.0), F(47.8));
  const close = EASE(prog(f, F(48.6), F(51.4)));
  // end
  const slip = EASE(prog(f, F(52.2), F(52.9)));
  const light = prog(f, F(53.7), F(54.4));
  const reach = EASE(prog(f, F(55.4), F(56.2)));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="torch" cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor="#ffd890" />
            <stop offset="55%" stopColor={AMBER} />
            <stop offset="100%" stopColor="#3a1a08" />
          </radialGradient>
          <radialGradient id="dim" cx="50%" cy="60%" r="70%">
            <stop offset="0%" stopColor="#6a3a1a" />
            <stop offset="100%" stopColor="#0c0806" />
          </radialGradient>
          <linearGradient id="hotL" x1="0" x2="1">
            <stop offset="0%" stopColor="#ff8a3a" />
            <stop offset="100%" stopColor="#c8200e" />
          </linearGradient>
          <linearGradient id="hotR" x1="1" x2="0">
            <stop offset="0%" stopColor="#ff8a3a" />
            <stop offset="100%" stopColor="#c8200e" />
          </linearGradient>
        </defs>

        {/* HOOK / LOOP: bright torchlit cell, the blade swinging over his chest */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="url(#torch)" />
          <Stones color="#a8601e" op={0.45} />
          <Floor color="#5a3214" />
          <Prisoner color="#1a0e06" straps={1} />
          <Pendulum L={1110} angle={24 * swing} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CELL: the tribunal, then darkness, waking on stone */}
        <g opacity={sceneOp(f, S.cell)}>
          <rect width={1080} height={1350} fill="#0c0a0a" />
          <g opacity={judges}>
            <rect width={1080} height={1350} fill="#3a0e0a" />
            {[270, 540, 810].map((x) => (
              <g key={x}>
                <path d={`M ${x - 110} 1000 L ${x - 70} 560 Q ${x} 420 ${x + 70} 560 L ${x + 110} 1000 Z`} fill="#0a0404" />
                <ellipse cx={x} cy={600} rx={34} ry={22} fill="#000" />
              </g>
            ))}
            <rect x={60} y={980} width={960} height={70} fill="#1a0806" />
            {[160, 920].map((x) => (
              <g key={x}>
                <rect x={x - 10} y={900} width={20} height={80} fill="#e8dcc0" />
                <ellipse cx={x} cy={885} rx={12} ry={22} fill={TORCH} />
              </g>
            ))}
          </g>
          <g opacity={wake}>
            <Stones color="#2a2a30" op={0.6} />
            <Floor color="#16161a" />
            <Prisoner color="#3a3a44" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PIT: crawling along the wall, then the edge */}
        <g opacity={sceneOp(f, S.pit)}>
          <rect width={1080} height={1350} fill="#101216" />
          <Stones color="#24262e" op={0.7} />
          <rect x={0} y={1020} width={1080} height={330} fill="#1a1c22" />
          <g opacity={pitIn}>
            <ellipse cx={600} cy={1190} rx={360} ry={90} fill="#000" />
            <ellipse cx={600} cy={1190} rx={360} ry={90} fill="none" stroke="#3a4a3a" strokeWidth={6} />
          </g>
          <g transform={`translate(${-200 + 300 * crawl} 0)`}>
            <g transform={t > 16.5 ? 'translate(0 40)' : ''}>
              <ellipse cx={200} cy={1080} rx={110} ry={38} fill="#4a4a56" />
              <circle cx={320} cy={t > 16.5 ? 1090 : 1060} r={36} fill="#4a4a56" />
            </g>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PAUSE: the pit, in the dark */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect width={1080} height={1350} fill="#0c0d10" />
          <rect x={0} y={1020} width={1080} height={330} fill="#15161b" />
          <ellipse cx={600} cy={1190} rx={360} ry={90} fill="#000" />
          <ellipse cx={600} cy={1190} rx={360} ry={90} fill="none" stroke="#3a4a3a" strokeWidth={6} opacity={0.6} />
          <ellipse cx={180} cy={1110} rx={46} ry={18} fill="#3a3a44" />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* BLADE: tied down, the crescent descending */}
        <g opacity={sceneOp(f, S.blade)}>
          <rect width={1080} height={1350} fill="url(#dim)" />
          <Stones color="#4a2a14" op={0.4} />
          <Floor color="#2a180c" />
          <Prisoner color="#0e0804" straps={prog(f, F(27.1), F(27.5))} />
          <Pendulum L={bladeL} angle={26 * swing} op={bladeIn} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* RATS: meat on the straps, the swarm */}
        <g opacity={sceneOp(f, S.rats)}>
          <rect width={1080} height={1350} fill="url(#dim)" />
          <Floor color="#2a180c" />
          <Prisoner color="#0e0804" straps={1} meat={meat} />
          <Pendulum L={1160} angle={26 * swing} op={0.8} />
          {Array.from({ length: 44 }, (_, i) => {
            const p = EASE(prog(f, F(36.3) + i, F(36.3) + i + 22));
            const fromLeft = i % 2 === 0;
            const sx = fromLeft ? -60 : 1140;
            const tx = 380 + ((i * 53) % 420);
            const ty = 1170 + ((i * 17) % 80);
            const x = sx + (tx - sx) * p;
            const dir = fromLeft ? 1 : -1;
            return (
              <g key={i} opacity={p > 0 ? 1 : 0} transform={`translate(${x} ${ty + Math.sin(f * 0.9 + i) * 4})`}>
                <ellipse cx={0} cy={0} rx={34} ry={17} fill="#7a6656" />
                <circle cx={24 * dir} cy={-4} r={10} fill="#7a6656" />
                <line x1={-26 * dir} y1={2} x2={-60 * dir} y2={10} stroke="#7a6656" strokeWidth={4} />
              </g>
            );
          })}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* FREE: straps fall, slide away, the blade cuts the robe and rises */}
        <g opacity={sceneOp(f, S.free)}>
          <rect width={1080} height={1350} fill="url(#dim)" />
          <Floor color="#2a180c" />
          {[420, 580, 740].map((sx, i) => (
            <rect key={sx} x={sx + i * 10} y={1250} width={60} height={14} fill="#3a2414" opacity={prog(f, F(39.3), F(39.6))} />
          ))}
          <Prisoner x={-520 * slide} color="#0e0804" straps={1 - prog(f, F(39.3), F(39.8))} />
          <rect x={560} y={1200} width={70} height={40} fill="#5a4030" opacity={cut} transform="rotate(-20 595 1220)" />
          <Pendulum L={freeL} angle={26 * swing} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* TWIST: red-hot walls closing in toward the pit */}
        <g opacity={sceneOp(f, S.twist)}>
          <rect width={1080} height={1350} fill="#1a0a06" />
          <rect x={0} y={1060} width={1080} height={290} fill="#2a120a" />
          <ellipse cx={540} cy={1200} rx={230} ry={70} fill="#000" />
          <rect x={0} y={0} width={180 + 240 * close} height={1350} fill="url(#hotL)" opacity={0.35 + 0.65 * heat} />
          <rect x={900 - 240 * close} y={0} width={180 + 240 * close} height={1350} fill="url(#hotR)" opacity={0.35 + 0.65 * heat} />
          <g transform={`translate(${-150 * close} 0)`}>
            <rect x={830} y={980} width={60} height={200} rx={24} fill="#0a0402" />
            <circle cx={860} cy={940} r={40} fill="#0a0402" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: the slip, the trumpets, the hand */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#1a0a06" />
          <rect x={0} y={0} width={240} height={1350} fill="url(#hotL)" opacity={1 - light * 0.7} />
          <rect x={840} y={0} width={240} height={1350} fill="url(#hotR)" opacity={1 - light * 0.7} />
          <rect x={0} y={1060} width={1080} height={290} fill="#2a120a" />
          <ellipse cx={540} cy={1220} rx={330} ry={90} fill="#000" />
          <rect width={1080} height={1350} fill="#fff4d8" opacity={light * 0.35} />
          <g transform={`rotate(${-32 * slip} 720 1170)`}>
            <rect x={690} y={950} width={60} height={220} rx={24} fill="#0a0402" />
            <circle cx={720} cy={910} r={40} fill="#0a0402" />
          </g>
          <g opacity={prog(f, F(55.4), F(55.6))}>
            <line x1={1180} y1={760} x2={1180 - 470 * reach} y2={760 + 200 * reach} stroke="#2a1e14" strokeWidth={46} strokeLinecap="round" />
            <circle cx={1180 - 470 * reach} cy={760 + 200 * reach} r={30} fill="#3a2a1c" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 430, textAlign: 'center', opacity: hookOp * hk(2.7), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#fff6e0', textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>IT DROPS LOWER</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 520, textAlign: 'center', opacity: hookOp * hk(5.4), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#8a0e00', textShadow: '0 0 18px rgba(255,236,190,0.95)' }}>I'M STRAPPED DOWN</div>
        </>
      ) : null}

      {/* labels */}
      {label('THE INQUISITION', 7.4, 9.2, RED)}
      {label('DARKNESS', 9.3, 10.4)}
      {label('NO LIGHT AT ALL', 12.9, 14.1)}
      {label('I MEASURED THE WALLS', 14.6, 16.2)}
      {label('I TRIPPED', 16.4, 17.5)}
      {label('THE EDGE OF A PIT', 17.6, 19.7, RED, 66)}
      {label('TIED DOWN', 26.9, 28.7)}
      {label('A CRESCENT OF STEEL', 28.8, 30.7, STEEL)}
      {label('LOWER', 30.8, 31.4, RED, 80)}
      {label('EVERY SWING, LOWER', 31.5, 32.8, RED)}
      {label('MEAT ON MY STRAPS', 34.4, 36.1)}
      {label('HUNDREDS OF THEM', 37.1, 38.8, RED, 66)}
      {label('THE STRAPS FELL', 39.3, 40.5)}
      {label('IT CUT MY ROBE', 42.1, 43.6, RED)}
      {label('IT ROSE INTO THE CEILING', 43.7, 45.3, PALE, 56)}
      {label('RED HOT', 47.2, 48.5, RED, 80)}
      {label('CLOSING IN', 48.6, 49.6)}
      {label('TOWARD THE PIT', 49.7, 51.4, RED, 66)}
      {label('MY FOOT SLIPPED', 52.0, 53.6)}
      {label('TRUMPETS', 53.7, 55.3, TORCH, 76)}
      {label('A HAND CAUGHT MY ARM', 55.5, 56.9)}
      {label('TOLEDO HAD FALLEN', 57.0, 58.2, TORCH)}
      {label('I WAS SAVED', 58.3, 59.1, TORCH, 70)}

      <Sequence from={F(20.05)} durationInFrames={F(5.4)}>
        <PauseCard title="PAUSE" subtitle="total darkness. one step forward is the pit. do you move?" durSec={5.4} accent={TORCH} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(10,6,2,0.82)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${TORCH}` }}>THE PIT AND THE PENDULUM</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: TORCH, letterSpacing: 8 }}>POE · 1842</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={TORCH} />
      <ProgressBar color={TORCH} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        after Edgar Allan Poe's "The Pit and the Pendulum" (1842)
      </div>
    </AbsoluteFill>
  );
};

export default Tale39Pendulum;
