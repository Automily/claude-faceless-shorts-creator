import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #43: "The Man and the Snake" (Bierce, 1890), Brayton POV
// Retention rules v2: bright lamplit bedroom + eyes under the bed at frame 0, danger in line 1, pause at 20.98s, 63.1s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale43Snake',
  durationInSeconds: 63.1,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const EYE = '#b8ff6a';
const RED = '#ff5a4a';
const PALE = '#f3ead8';
const GOLD = '#f2c46a';
const NIGHT = '#08070a';

const S = {
  hook: [0, 6.65],
  setup: [6.65, 13.9],
  read: [13.9, 20.65],
  pause: [20.65, 27.75],
  stare: [27.75, 34.48],
  pull: [34.48, 41.8],
  fall: [41.8, 47.85],
  end: [47.85, 53.18],
  twist: [53.18, 57.2],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// side view of a bed; the dark gap underneath
const Bed: React.FC<{ frame: string; sheet: string; under: string }> = ({ frame, sheet, under }) => (
  <g>
    <rect x={120} y={1090} width={840} height={180} fill={under} />
    <rect x={100} y={760} width={50} height={510} fill={frame} />
    <rect x={930} y={900} width={40} height={370} fill={frame} />
    <rect x={120} y={1010} width={840} height={80} fill={frame} />
    <rect x={150} y={940} width={790} height={80} rx={20} fill={sheet} />
    <rect x={170} y={900} width={200} height={60} rx={26} fill={sheet} opacity={0.9} />
  </g>
);

const Eyes: React.FC<{ x: number; y: number; s?: number; op: number; color?: string }> = ({ x, y, s = 1, op, color = EYE }) => (
  <g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={-34} cy={0} r={26} fill={color} opacity={0.25} />
    <circle cx={34} cy={0} r={26} fill={color} opacity={0.25} />
    <ellipse cx={-34} cy={0} rx={13} ry={10} fill={color} />
    <ellipse cx={34} cy={0} rx={13} ry={10} fill={color} />
    <rect x={-36} y={-9} width={4} height={18} fill="#0a0a04" />
    <rect x={32} y={-9} width={4} height={18} fill="#0a0a04" />
  </g>
);

const Coil: React.FC<{ x: number; y: number; op: number; color: string }> = ({ x, y, op, color }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={50} rx={190} ry={36} fill={color} />
    <ellipse cx={-10} cy={22} rx={150} ry={30} fill={color} stroke="#000" strokeOpacity={0.3} strokeWidth={4} />
    <ellipse cx={10} cy={-2} rx={110} ry={26} fill={color} stroke="#000" strokeOpacity={0.3} strokeWidth={4} />
  </g>
);

// =============================================================================
const Tale43Snake: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(57.05), F(57.35));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 6.7 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.6), F(4.2)), prog(f, F(60.6), F(61.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const blink = (base: number) => base * (Math.sin(f * 0.07) > 0.97 ? 0.2 : 1);
  const lock = prog(f, F(11.6), F(12.0));
  const magnet = prog(f, F(18.6), F(19.0));
  const pauseDim = prog(f, F(20.98), F(21.3)) * (1 - prog(f, F(27.0), F(27.4)));
  const eyesIn = prog(f, F(30.2), F(30.6));
  const coilIn = prog(f, F(32.2), F(32.7));
  const grow = 1 + 1.6 * EASE(prog(f, F(36.4), F(41.0)));
  const sink = EASE(prog(f, F(44.0), F(45.0)));
  const scream = prog(f, F(46.7), F(46.8)) * (1 - prog(f, F(46.9), F(47.6)));
  const morning = prog(f, F(48.0), F(48.8));
  const doctor = prog(f, F(50.9), F(51.4));
  const buttons = prog(f, F(54.8), F(55.3));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="lamp43" cx="80%" cy="35%" r="90%">
            <stop offset="0%" stopColor="#fff2c8" />
            <stop offset="55%" stopColor="#d8b478" />
            <stop offset="100%" stopColor="#5a3a1a" />
          </radialGradient>
          <radialGradient id="dark43" cx="50%" cy="70%" r="80%">
            <stop offset="0%" stopColor="#2a2418" />
            <stop offset="100%" stopColor="#08070a" />
          </radialGradient>
          <linearGradient id="morn43" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fff2d0" />
            <stop offset="100%" stopColor="#c8b490" />
          </linearGradient>
        </defs>

        {/* HOOK / LOOP: bright lamplit room, eyes under the bed */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="url(#lamp43)" />
          <rect x={0} y={1270} width={1080} height={80} fill="#6a4a2a" />
          <g transform="translate(975 520)">
            <rect x={-10} y={0} width={20} height={240} fill="#5a3a1a" />
            <path d="M -70 0 L 70 0 L 45 -90 L -45 -90 Z" fill="#fff0c0" />
            <circle cx={0} cy={-20} r={120} fill="#fff6d8" opacity={0.35} />
            <rect x={-60} y={240} width={120} height={20} fill="#5a3a1a" />
          </g>
          <Bed frame="#5a3a1a" sheet="#f6efe0" under="#120c06" />
          <Coil x={540} y={1170} op={0.9} color="#1e2a14" />
          <Eyes x={540} y={1160} op={blink(1)} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the doctor's house, the locked far wing */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#1e1810" />
          <polygon points="0,1350 380,820 700,820 1080,1350" fill="#2e2418" />
          <rect x={380} y={420} width={320} height={400} fill="#120c06" />
          <rect x={430} y={480} width={220} height={340} fill="#3a2a1a" />
          {[[120, 520], [120, 760], [880, 520], [880, 760]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 70} y={y - 80} width={140} height={150} fill="#2a3a2a" opacity={0.6} stroke="#5a4a2a" strokeWidth={6} />
              <path d={`M ${x - 40} ${y + 30} q 20 -30 40 0 q 20 30 40 0`} stroke="#4a6a3a" strokeWidth={10} fill="none" />
            </g>
          ))}
          <g opacity={lock} transform="translate(540 650)">
            <rect x={-34} y={0} width={68} height={56} rx={8} fill={GOLD} />
            <path d="M -22 0 L -22 -24 Q 0 -50 22 -24 L 22 0" fill="none" stroke={GOLD} strokeWidth={10} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* READ: the old book */}
        <g opacity={sceneOp(f, S.read)}>
          <rect width={1080} height={1350} fill="url(#dark43)" />
          <circle cx={880} cy={560} r={260} fill={GOLD} opacity={0.18} />
          <rect x={870} y={600} width={22} height={110} fill="#e8dcc0" />
          <ellipse cx={881} cy={585} rx={12} ry={24} fill={GOLD} />
          <g transform="translate(540 900)">
            <path d="M -380 -200 Q -190 -240 0 -200 L 0 220 Q -190 180 -380 220 Z" fill="#e8dcc0" />
            <path d="M 380 -200 Q 190 -240 0 -200 L 0 220 Q 190 180 380 220 Z" fill="#ddd0b0" />
            {Array.from({ length: 8 }, (_, i) => (
              <rect key={i} x={-340} y={-160 + i * 44} width={290 - (i % 3) * 40} height={10} fill="#8a7a5a" opacity={0.6} />
            ))}
            <path d="M 60 80 q 50 -80 100 0 q 50 80 100 0 q 30 -50 60 -30" stroke="#3a2a1a" strokeWidth={12} fill="none" />
            <circle cx={318} cy={44} r={8} fill="#3a2a1a" />
            <g opacity={magnet}>
              <ellipse cx={210} cy={-90} rx={40} ry={26} fill="none" stroke="#3a2a1a" strokeWidth={6} />
              <circle cx={210} cy={-90} r={12} fill="#3a2a1a" />
              {[0, 1, 2].map((k) => (
                <path key={k} d={`M ${260 + k * 18} -90 q 10 -12 0 -24`} stroke="#3a2a1a" strokeWidth={4} fill="none" transform={`translate(0 ${12})`} />
              ))}
            </g>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PAUSE: dark room, eyes */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect width={1080} height={1350} fill="#0e0c08" />
          <Bed frame="#1e160c" sheet="#3a362e" under="#050403" />
          <Eyes x={540} y={1160} op={blink(0.9)} />
          <rect width={1080} height={1350} fill="#000" opacity={0.35 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* STARE: he sees them */}
        <g opacity={sceneOp(f, S.stare)}>
          <rect width={1080} height={1350} fill="url(#dark43)" />
          <Bed frame="#2a1e10" sheet="#5a5448" under="#050403" />
          <Coil x={540} y={1170} op={coilIn * 0.95} color="#1a2410" />
          <Eyes x={540} y={1160} op={eyesIn * blink(1)} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PULL: drawn toward it — the eyes grow */}
        <g opacity={sceneOp(f, S.pull)}>
          <rect width={1080} height={1350} fill="#050403" />
          <circle cx={540} cy={760} r={200 * grow} fill={EYE} opacity={0.05 * grow} />
          <Eyes x={540} y={760} s={2.2 * grow} op={1} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* FALL: on the floor, face to face */}
        <g opacity={sceneOp(f, S.fall)}>
          <rect width={1080} height={1350} fill="#0a0806" />
          <rect x={0} y={1180} width={1080} height={170} fill="#1a120a" />
          <Coil x={800} y={1130} op={1} color="#1a2410" />
          <Eyes x={800} y={1120} op={1} />
          <g opacity={prog(f, F(42.2), F(42.6))} transform={`translate(0 ${-90 * (1 - sink)})`}>
            <circle cx={520} cy={1150} r={42} fill="#3a2e22" />
            <rect x={140} y={1130} width={340} height={56} rx={24} fill="#3a2e22" />
          </g>
          <rect width={1080} height={1350} fill={RED} opacity={0.6 * scream} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: morning, the doctor at the door */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#2a2418" />
          <rect width={1080} height={1350} fill="url(#morn43)" opacity={0.65 * morning} />
          <rect x={720} y={300} width={260} height={360} fill="#fff6dc" opacity={0.4 + 0.6 * morning} />
          <Bed frame="#5a3a1a" sheet="#e6dfd0" under="#2a1e10" />
          <g opacity={0.95}>
            <circle cx={300} cy={1300} r={34} fill="#3a2e22" />
            <rect x={340} y={1282} width={300} height={44} rx={20} fill="#3a2e22" />
          </g>
          <g opacity={doctor}>
            <circle cx={140} cy={560} r={40} fill="#1a140e" />
            <path d="M 80 900 Q 140 600 200 900 Z" fill="#1a140e" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* TWIST: stuffed, shoe-button eyes */}
        <g opacity={sceneOp(f, S.twist)}>
          <rect width={1080} height={1350} fill="#e8dcc0" />
          <rect width={1080} height={1350} fill="#000" opacity={0.15} />
          <ellipse cx={540} cy={1040} rx={360} ry={70} fill="#3a4a2a" />
          <ellipse cx={520} cy={960} rx={280} ry={60} fill="#46582f" />
          <path d="M 300 860 Q 540 700 760 820 L 800 860 Q 560 780 330 900 Z" fill="#52663a" />
          <ellipse cx={780} cy={800} rx={120} ry={70} fill="#52663a" />
          <path d="M 400 960 L 680 960" stroke="#c8b48a" strokeWidth={4} strokeDasharray="14 10" />
          {[[740, 780], [820, 780]].map(([x, y], i) => (
            <g key={i} opacity={buttons}>
              <circle cx={x} cy={y} r={22} fill="#1a120a" />
              {[[-6, -6], [6, -6], [-6, 6], [6, 6]].map(([dx, dy], k) => (
                <circle key={k} cx={x + dx} cy={y + dy} r={3} fill="#8a7a5a" />
              ))}
            </g>
          ))}
          <g transform="translate(240 1140) rotate(-6)">
            <rect x={0} y={0} width={300} height={80} fill="#f6efe0" stroke="#8a7a5a" strokeWidth={3} />
            <text x={150} y={52} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={30} fill="#3a2a1a">SPECIMEN</text>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 520, textAlign: 'center', opacity: hookOp * hk(2.4), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: '#1a1204', textShadow: '0 0 18px rgba(255,244,210,0.95)' }}>ITS EYES ON MINE</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 610, textAlign: 'center', opacity: hookOp * hk(4.3), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: '#9a1200', textShadow: '0 0 18px rgba(255,244,210,0.95)' }}>I CANNOT LOOK AWAY</div>
        </>
      ) : null}

      {/* labels */}
      {label("DOCTOR DRURING'S HOUSE", 7.3, 9.5, PALE, 58)}
      {label('HE COLLECTS SNAKES', 9.55, 10.8, EYE)}
      {label('ALL LOCKED AWAY', 11.0, 13.7)}
      {label('AN OLD BOOK', 14.5, 15.9)}
      {label("A SERPENT'S EYES", 16.0, 18.3, EYE)}
      {label('HOLD A MAN', 18.35, 20.4)}
      {label('I LAUGHED', 28.2, 29.5)}
      {label('TWO POINTS OF LIGHT', 30.2, 32.2, EYE)}
      {label('A COIL', 32.3, 34.3)}
      {label('I TOLD MYSELF TO LEAVE', 34.9, 36.4)}
      {label('A STEP TOWARD IT', 37.0, 38.6)}
      {label('THE EYES GREW LARGER', 39.5, 41.6, EYE)}
      {label('NOT MY BODY ANYMORE', 42.2, 43.9)}
      {label('FACE TO FACE', 45.0, 46.6)}
      {label('I SCREAMED', 46.7, 47.8, RED, 76)}
      {label('DEAD OF FRIGHT', 49.8, 50.8, RED)}
      {label('UNDER THE BED…', 50.9, 53.0)}
      {label('STUFFED', 53.8, 54.7, RED, 90)}
      {label('TWO SHOE BUTTONS', 54.75, 57.0, '#3a2a1a', 66)}

      <Sequence from={F(20.98)} durationInFrames={F(6.3)}>
        <PauseCard title="PAUSE" subtitle="two eyes glow under your bed in the dark. call for help, or stay perfectly still?" durSec={6.3} accent={EYE} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(10,8,4,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${EYE}` }}>THE MAN AND THE SNAKE</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: EYE, letterSpacing: 8 }}>BIERCE · 1890</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={EYE} />
      <ProgressBar color={EYE} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        after Ambrose Bierce's "The Man and the Snake" (1890)
      </div>
    </AbsoluteFill>
  );
};

export default Tale43Snake;
