import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #42: "Markheim" (Stevenson, 1885), Markheim POV
// Retention rules v2: bright candlelit antique shop at frame 0, danger in line 1, pause at 19.97s, 65.4s. Violence off-screen.
// =============================================================================
export const compositionConfig = {
  id: 'Tale42Markheim',
  durationInSeconds: 65.4,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const GOLD = '#f2c46a';
const RED = '#ff5a4a';
const PALE = '#f3ead8';
const SNOW = '#e8eef6';
const NIGHT = '#08070a';

const S = {
  hook: [0, 5.93],
  setup: [5.93, 13.48],
  clocks: [13.48, 19.85],
  pause: [19.85, 26.4],
  stairs: [26.4, 33.7],
  visitor: [33.7, 41.15],
  bell: [41.15, 47.07],
  twist: [47.07, 53.36],
  end: [53.36, 59.15],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Clock: React.FC<{ cx: number; cy: number; r: number; t: number; speed?: number; face: string; rim: string }> = ({ cx, cy, r, t, speed = 1, face, rim }) => {
  const m = t * 40 * speed;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={face} stroke={rim} strokeWidth={r * 0.14} />
      <line x1={cx} y1={cy} x2={cx + Math.sin((m * Math.PI) / 180) * r * 0.75} y2={cy - Math.cos((m * Math.PI) / 180) * r * 0.75} stroke="#1a120a" strokeWidth={Math.max(3, r * 0.07)} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={cx + Math.sin((m * Math.PI) / 2160) * r * 0.5} y2={cy - Math.cos((m * Math.PI) / 2160) * r * 0.5} stroke="#1a120a" strokeWidth={Math.max(4, r * 0.1)} strokeLinecap="round" />
    </g>
  );
};

// the wall of clocks behind the counter
const ClockWall: React.FC<{ t: number; face: string; rim: string; speed?: number }> = ({ t, face, rim, speed = 1 }) => (
  <g>
    {[
      [140, 420, 60], [300, 380, 44], [460, 430, 70], [640, 390, 50], [820, 430, 66], [970, 380, 40],
      [200, 600, 48], [380, 620, 58], [560, 600, 40], [730, 620, 56], [920, 600, 50],
    ].map(([x, y, r], i) => (
      <Clock key={i} cx={x} cy={y} r={r} t={t + i * 0.37} speed={speed * (0.8 + (i % 3) * 0.3)} face={face} rim={rim} />
    ))}
  </g>
);

const Counter: React.FC<{ color: string }> = ({ color }) => (
  <g>
    <rect x={0} y={1060} width={1080} height={290} fill={color} />
    <rect x={0} y={1040} width={1080} height={30} fill="#000" opacity={0.25} />
  </g>
);

// =============================================================================
const Tale42Markheim: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(59.0), F(59.3));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 6.0 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.6), F(4.2)), prog(f, F(62.9), F(63.9)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const mirrorFace = prog(f, F(10.6), F(11.2));
  const strike = prog(f, F(12.35), F(12.45)) * (1 - prog(f, F(12.5), F(13.3)));
  const tickFast = 1 + 4 * prog(f, F(16.0), F(17.5));
  const pauseDim = prog(f, F(19.97), F(20.3)) * (1 - prog(f, F(25.9), F(26.3)));
  const steps = Math.floor(prog(f, F(22.4), F(25.5)) * 6);
  const climb = EASE(prog(f, F(26.6), F(28.6)));
  const doorOpen = EASE(prog(f, F(29.3), F(30.0)));
  const stranger = prog(f, F(30.3), F(31.0));
  const smile = prog(f, F(31.4), F(31.9));
  const bellSwing = t > 41.6 && t < 43.2 ? Math.sin(f * 1.4) * 22 * (1 - prog(f, F(41.6), F(43.2))) : 0;
  const shopDoor = EASE(prog(f, F(47.9), F(48.6)));
  const fadeOut = prog(f, F(54.6), F(55.4));
  const dawn = prog(f, F(56.0), F(57.8));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="candle" cx="50%" cy="55%" r="75%">
            <stop offset="0%" stopColor="#ffe2a0" />
            <stop offset="50%" stopColor="#d8963c" />
            <stop offset="100%" stopColor="#3a1e0a" />
          </radialGradient>
          <radialGradient id="dimshop" cx="50%" cy="55%" r="75%">
            <stop offset="0%" stopColor="#5a3a1a" />
            <stop offset="100%" stopColor="#0c0806" />
          </radialGradient>
          <linearGradient id="dawn42" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a5a88" />
            <stop offset="100%" stopColor="#f2c49a" />
          </linearGradient>
        </defs>

        {/* HOOK / LOOP: bright candlelit shop, clocks, the mirror */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="url(#candle)" />
          <ClockWall t={t} face="#f6ecd2" rim="#8a5a22" />
          <rect x={360} y={700} width={360} height={340} rx={180} fill="#8a5a22" />
          <rect x={385} y={725} width={310} height={300} rx={155} fill="#cfd8e0" />
          <ellipse cx={540} cy={860} rx={60} ry={74} fill="#2a1e14" />
          <rect x={470} y={920} width={140} height={110} rx={50} fill="#2a1e14" />
          <Counter color="#5a3414" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the dealer, the mirror, the face — then the strike (off-screen) */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="url(#dimshop)" />
          <ClockWall t={t} face="#8a7a5a" rim="#4a2e12" />
          <g>
            <circle cx={300} cy={760} r={70} fill="#120c08" />
            <path d="M 180 1060 Q 300 830 420 1060 Z" fill="#120c08" />
          </g>
          <g opacity={prog(f, F(8.6), F(9.0))}>
            <rect x={560} y={640} width={320} height={420} rx={160} fill="#8a5a22" />
            <rect x={582} y={662} width={276} height={376} rx={138} fill="#9aa8b4" />
            <g opacity={mirrorFace}>
              <ellipse cx={720} cy={820} rx={74} ry={92} fill="#e0c8a8" />
              <ellipse cx={692} cy={808} rx={12} ry={7} fill="#1a120a" />
              <ellipse cx={748} cy={808} rx={12} ry={7} fill="#1a120a" />
              <path d="M 690 868 Q 720 856 750 868" stroke="#1a120a" strokeWidth={6} fill="none" />
            </g>
          </g>
          <Counter color="#3a2210" />
          <rect width={1080} height={1350} fill={RED} opacity={0.75 * strike} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CLOCKS: every clock ticking at once */}
        <g opacity={sceneOp(f, S.clocks)}>
          <rect width={1080} height={1350} fill="url(#dimshop)" />
          <ClockWall t={t * tickFast} face="#c8b48a" rim="#5a3a16" speed={1.5} />
          {[[150, 820, 54], [330, 860, 44], [520, 840, 62], [720, 860, 46], [900, 830, 56]].map(([x, y, r], i) => (
            <Clock key={i} cx={x} cy={y} r={r} t={t * tickFast + i} speed={2} face="#c8b48a" rim="#5a3a16" />
          ))}
          <Counter color="#2a180a" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PAUSE: dark shop, footsteps upstairs */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect width={1080} height={1350} fill="#0e0a08" />
          <path d="M 100 1350 L 100 1200 L 250 1200 L 250 1050 L 400 1050 L 400 900 L 550 900 L 550 750 L 700 750 L 700 600 L 1080 600 L 1080 1350 Z" fill="#1a120c" />
          {Array.from({ length: 6 }, (_, i) => (
            <ellipse key={i} cx={760 + i * 50} cy={560 - (i % 2) * 14} rx={18} ry={9} fill={GOLD} opacity={i < steps ? 0.55 : 0} />
          ))}
          <rect width={1080} height={1350} fill="#000" opacity={0.4 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* STAIRS: up to find the money — a door opens, a stranger */}
        <g opacity={sceneOp(f, S.stairs)}>
          <rect width={1080} height={1350} fill="#120c08" />
          <path d="M 0 1350 L 0 1200 L 180 1200 L 180 1050 L 360 1050 L 360 900 L 540 900 L 540 750 L 1080 750 L 1080 1350 Z" fill="#24180e" />
          <rect x={700} y={380} width={240} height={370} fill="#ffe6a8" opacity={doorOpen * 0.9} />
          <polygon points={`700,380 ${700 + 240 * (1 - doorOpen * 0.7)},${380 + 20 * doorOpen} ${700 + 240 * (1 - doorOpen * 0.7)},${750 - 20 * doorOpen} 700,750`} fill="#3a2414" />
          <g opacity={stranger}>
            <circle cx={820} cy={470} r={40} fill="#0a0604" />
            <path d="M 760 750 Q 820 500 880 750 Z" fill="#0a0604" />
            <path d="M 800 482 Q 820 496 840 482" stroke={PALE} strokeWidth={5} fill="none" opacity={smile} />
          </g>
          <g transform={`translate(${70 + 380 * climb} ${-470 * climb})`}>
            <circle cx={90} cy={1070} r={34} fill="#3a2a1c" />
            <rect x={66} y={1100} width={48} height={100} rx={18} fill="#3a2a1c" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* VISITOR: the stranger, close */}
        <g opacity={sceneOp(f, S.visitor)}>
          <rect width={1080} height={1350} fill="#0c0806" />
          <circle cx={540} cy={760} r={420} fill={GOLD} opacity={0.08 + 0.04 * Math.sin(f * 0.15)} />
          <circle cx={540} cy={640} r={150} fill="#050302" />
          <path d="M 300 1350 Q 540 760 780 1350 Z" fill="#050302" />
          <ellipse cx={490} cy={620} rx={16} ry={9} fill={GOLD} opacity={0.85} />
          <ellipse cx={590} cy={620} rx={16} ry={9} fill={GOLD} opacity={0.85} />
          <path d="M 470 700 Q 540 740 610 700" stroke={PALE} strokeWidth={7} fill="none" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* BELL: the shop doorbell rings */}
        <g opacity={sceneOp(f, S.bell)}>
          <rect width={1080} height={1350} fill="#120c08" />
          <rect x={330} y={420} width={420} height={900} fill="#3a2414" />
          <rect x={380} y={480} width={320} height={360} fill="#1a2438" />
          {Array.from({ length: 14 }, (_, i) => (
            <circle key={i} cx={400 + ((i * 73 + f * (1 + (i % 3))) % 300)} cy={490 + ((i * 41 + f * 2) % 340)} r={4} fill={SNOW} opacity={0.8} />
          ))}
          <circle cx={710} cy={890} r={14} fill={GOLD} />
          <line x1={540} y1={300} x2={540} y2={380} stroke="#6a5030" strokeWidth={8} />
          <g transform={`rotate(${bellSwing} 540 380)`}>
            <path d="M 500 450 Q 500 390 540 382 Q 580 390 580 450 L 595 470 L 485 470 Z" fill={GOLD} />
            <circle cx={540} cy={480} r={11} fill={GOLD} />
          </g>
          <g opacity={prog(f, F(42.9), F(43.3))}>
            <circle cx={170} cy={760} r={40} fill="#050302" />
            <path d="M 110 1080 Q 170 800 230 1080 Z" fill="#050302" />
            <path d="M 150 772 Q 170 786 190 772" stroke={PALE} strokeWidth={5} fill="none" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* TWIST: the door opens on snow — the maid with a lantern */}
        <g opacity={sceneOp(f, S.twist)}>
          <rect width={1080} height={1350} fill="#120c08" />
          <rect x={330} y={420} width={420} height={900} fill="#2a3a58" opacity={shopDoor} />
          <rect x={330} y={420} width={420} height={900} fill="#3a2414" opacity={1 - shopDoor} />
          <g opacity={shopDoor}>
            <rect x={330} y={1200} width={420} height={120} fill={SNOW} opacity={0.8} />
            {Array.from({ length: 18 }, (_, i) => (
              <circle key={i} cx={340 + ((i * 61 + f * (1 + (i % 3))) % 400)} cy={430 + ((i * 47 + f * 2) % 760)} r={5} fill={SNOW} opacity={0.85} />
            ))}
            <circle cx={560} cy={860} r={44} fill="#1a1410" />
            <path d="M 490 1220 Q 560 900 630 1220 Z" fill="#1a1410" />
            <circle cx={650} cy={1000} r={26} fill={GOLD} />
            <circle cx={650} cy={1000} r={90} fill={GOLD} opacity={0.25} />
          </g>
          <circle cx={190} cy={800} r={46} fill="#3a2a1c" />
          <path d="M 120 1320 Q 190 860 260 1320 Z" fill="#3a2a1c" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: the stranger gone; free */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="url(#dawn42)" />
          <rect width={1080} height={1350} fill="#0a0806" opacity={0.75 * (1 - dawn)} />
          {Array.from({ length: 22 }, (_, i) => (
            <circle key={i} cx={(i * 97 + f * (1 + (i % 3))) % 1080} cy={(i * 59 + f * 2) % 1350} r={5} fill={SNOW} opacity={0.7} />
          ))}
          <g opacity={1 - fadeOut}>
            <circle cx={760} cy={720} r={40} fill="#050302" />
            <path d="M 700 1040 Q 760 760 820 1040 Z" fill="#050302" />
          </g>
          <rect x={0} y={1180} width={1080} height={170} fill={SNOW} opacity={0.75} />
          <circle cx={320} cy={900} r={46} fill="#3a2a1c" />
          <path d="M 250 1200 Q 320 960 390 1200 Z" fill="#3a2a1c" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(2.5), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: PALE, textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>ON CHRISTMAS DAY</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(4.5), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: RED, textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>I AM NOT ALONE</div>
        </>
      ) : null}

      {/* labels */}
      {label('THE DEALER', 6.5, 8.5)}
      {label('A MIRROR', 8.65, 10.5)}
      {label('MY OWN FACE', 10.6, 12.3)}
      {label('BEHIND THE COUNTER', 13.6, 15.4)}
      {label('EVERY CLOCK, AT ONCE', 15.5, 18.2, GOLD)}
      {label('HUNDREDS', 18.3, 19.7, RED, 76)}
      {label('HIS MONEY', 27.0, 28.9)}
      {label('A DOOR OPENED', 29.0, 30.2)}
      {label('A STRANGER, SMILING', 30.3, 33.5, GOLD)}
      {label('HE KNEW EVERYTHING', 33.9, 35.4)}
      {label('"THE MAID IS COMING"', 35.5, 37.8, GOLD)}
      {label('"KILL HER TOO"', 37.9, 41.0, RED, 70)}
      {label('THE DOORBELL', 41.3, 42.8, GOLD, 62, 1200)}
      {label('"IT\'S EASY NOW"', 44.0, 46.9, RED, 66, 1200)}
      {label('I OPENED THE DOOR', 47.4, 49.2)}
      {label('"GO FOR THE POLICE"', 49.3, 51.4, GOLD, 60)}
      {label('"I HAVE KILLED YOUR MASTER"', 51.45, 53.2, RED, 54)}
      {label('THE STRANGER WAS GONE', 54.4, 55.9)}
      {label('FREE', 57.6, 59.0, GOLD, 90)}

      <Sequence from={F(19.97)} durationInFrames={F(6.0)}>
        <PauseCard title="PAUSE" subtitle="alone in a dead man's shop. footsteps start upstairs. do you run?" durSec={6.0} accent={GOLD} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(10,6,2,0.82)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 80, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${GOLD}` }}>MARKHEIM</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: GOLD, letterSpacing: 8 }}>STEVENSON · 1885</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={GOLD} />
      <ProgressBar color={GOLD} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        after Robert Louis Stevenson's "Markheim" (1885)
      </div>
    </AbsoluteFill>
  );
};

export default Tale42Markheim;
