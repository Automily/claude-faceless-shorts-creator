import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #40: "The Premature Burial" (Poe, 1844), narrator POV
// Retention rules v2: bright moonlit grave cross-section at frame 0, danger in line 1, pause at 21.55s, 65.4s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale40Burial',
  durationInSeconds: 65.4,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const MOON = '#dfe8f5';
const RED = '#ff5a4a';
const PALE = '#f0ece2';
const GOLD = '#f2c46a';
const EARTH = '#4a3220';
const NIGHT = '#08070a';

const S = {
  hook: [0, 7.33],
  setup: [7.33, 14.45],
  tomb: [14.45, 21.5],
  pause: [21.5, 27.5],
  creep: [27.5, 34.35],
  scream: [34.35, 40.55],
  voice: [40.55, 46.68],
  twist: [46.68, 52.68],
  end: [52.68, 59.45],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// coffin cross-section with a figure inside
const Coffin: React.FC<{ y?: number; wood: string; body: string; jaw?: number }> = ({ y = 1000, wood, body, jaw = 0 }) => (
  <g transform={`translate(0 ${y})`}>
    <path d="M 130 0 L 950 0 L 990 60 L 950 180 L 130 180 L 90 60 Z" fill={wood} />
    <path d="M 160 22 L 920 22 L 950 70 L 920 158 L 160 158 L 130 70 Z" fill="#120a06" />
    <circle cx={240} cy={88} r={42} fill={body} />
    <rect x={238} y={102} width={44} height={14} fill={PALE} opacity={jaw} />
    <rect x={290} y={62} width={480} height={58} rx={24} fill={body} />
    <rect x={760} y={72} width={150} height={38} rx={16} fill={body} />
  </g>
);

const Headstone: React.FC<{ x: number; y: number; s?: number; color: string }> = ({ x, y, s = 1, color }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 0 L -50 -110 Q 0 -170 50 -110 L 50 0 Z" fill={color} />
    <rect x={-6} y={-130} width={12} height={60} fill="#000" opacity={0.25} />
    <rect x={-26} y={-110} width={52} height={12} fill="#000" opacity={0.25} />
  </g>
);

// =============================================================================
const Tale40Burial: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(59.3), F(59.6));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.4 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.6), F(4.2)), prog(f, F(63.3), F(64.3)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  // setup: pulse goes flat
  const flat = prog(f, F(11.0), F(11.4));
  const pulseX = (f * 9) % 900;
  // tomb
  const holes = prog(f, F(16.9), F(17.2));
  const food = prog(f, F(17.7), F(18.0));
  const bell = prog(f, F(18.8), F(19.1));
  const bellSwing = Math.sin(f * 0.5) * 10 * bell;
  const pauseDim = prog(f, F(21.55), F(21.9)) * (1 - prog(f, F(27.0), F(27.4)));
  // creep
  const squeeze = EASE(prog(f, F(31.1), F(33.4)));
  const jaw = prog(f, F(29.5), F(29.9));
  // scream
  const ring = prog(f, F(39.6), F(40.5));
  // voice
  const crack = EASE(prog(f, F(42.2), F(43.0)));
  const lift = EASE(prog(f, F(44.9), F(46.4)));
  // twist
  const bob = Math.sin(f * 0.12) * 10;
  // end
  const dawn = prog(f, F(56.1), F(57.6));
  const drift = EASE(prog(f, F(53.6), F(56.0)));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7f9cc8" />
            <stop offset="100%" stopColor={MOON} />
          </linearGradient>
          <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a4a78" />
            <stop offset="70%" stopColor="#f2a86a" />
            <stop offset="100%" stopColor="#ffe2a8" />
          </linearGradient>
          <radialGradient id="lantern" cx="50%" cy="0%" r="80%">
            <stop offset="0%" stopColor="#ffe6a8" />
            <stop offset="100%" stopColor="#ffe6a8" stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* HOOK / LOOP: bright moonlit grave, cut away to show the coffin */}
        <g opacity={hookOp}>
          <rect width={1080} height={640} fill="url(#sky)" />
          <circle cx={810} cy={330} r={90} fill="#ffffff" opacity={0.95} />
          <Headstone x={540} y={640} s={1.3} color="#8a93a3" />
          <rect x={0} y={630} width={1080} height={26} fill="#3e5a34" />
          <rect x={0} y={656} width={1080} height={694} fill={EARTH} />
          <rect x={0} y={656} width={1080} height={694} fill="#000" opacity={0.15} />
          <Coffin y={1000} wood="#7a4e2a" body="#c8c2b4" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the trance — on a bier, the pulse going flat */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#14100c" />
          <rect x={0} y={1100} width={1080} height={250} fill="#1e1610" />
          <rect x={160} y={1000} width={760} height={50} fill="#4a3220" />
          <rect x={200} y={1050} width={30} height={120} fill="#3a2414" />
          <rect x={850} y={1050} width={30} height={120} fill="#3a2414" />
          <circle cx={260} cy={970} r={44} fill="#a8a296" />
          <rect x={310} y={945} width={460} height={56} rx={24} fill="#a8a296" />
          <rect x={940} y={900} width={24} height={120} fill="#e8dcc0" />
          <ellipse cx={952} cy={884} rx={14} ry={26} fill={GOLD} />
          <circle cx={952} cy={900} r={110} fill={GOLD} opacity={0.12} />
          <g transform="translate(90 600)">
            <rect x={0} y={-120} width={900} height={240} rx={20} fill="#0a0806" stroke="#3a2a1a" strokeWidth={4} />
            <path
              d={Array.from({ length: 46 }, (_, i) => {
                const x = i * 20;
                const local = ((x - pulseX + 900) % 900) / 900;
                const beat = flat < 1 && local < 0.06 ? (1 - flat) * (local < 0.03 ? -80 : 60) : 0;
                return `${i === 0 ? 'M' : 'L'} ${x} ${beat}`;
              }).join(' ')}
              fill="none"
              stroke={flat > 0.5 ? RED : '#7ad89a'}
              strokeWidth={6}
            />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* TOMB: opens from inside, air holes, food, bell rope */}
        <g opacity={sceneOp(f, S.tomb)}>
          <rect width={1080} height={1350} fill="#1c2232" />
          <rect x={0} y={1180} width={1080} height={170} fill="#2a2018" />
          <rect x={170} y={420} width={740} height={760} fill="#5a5e68" />
          <polygon points="140,430 540,250 940,430" fill="#4a4e58" />
          <rect x={420} y={760} width={240} height={420} fill="#0e0e12" />
          <polygon points="660,760 760,790 760,1150 660,1180" fill="#3a3e48" />
          <g opacity={holes} fill="#0e0e12">
            {[260, 330, 750, 820].map((x) => <circle key={x} cx={x} cy={560} r={16} />)}
          </g>
          <g opacity={food}>
            <rect x={230} y={1080} width={70} height={90} fill="#8a6a3a" />
            <rect x={320} y={1060} width={46} height={110} rx={10} fill="#6a9ac8" opacity={0.8} />
          </g>
          <g opacity={bell} transform={`rotate(${bellSwing} 540 250)`}>
            <path d="M 500 330 Q 500 270 540 262 Q 580 270 580 330 L 595 350 L 485 350 Z" fill={GOLD} />
            <circle cx={540} cy={360} r={10} fill={GOLD} />
          </g>
          <line x1={540} y1={360} x2={540} y2={1150} stroke="#c8b48a" strokeWidth={6} strokeDasharray="14 8" opacity={bell} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PAUSE: the coffin, buried */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect width={1080} height={1350} fill="#2a1c12" />
          <Coffin y={900} wood="#5a3a20" body="#7a766c" />
          <rect width={1080} height={1350} fill="#000" opacity={0.5 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CREEP: close, closer — jaw bound, walls tightening */}
        <g opacity={sceneOp(f, S.creep)}>
          <rect width={1080} height={1350} fill="#2a1a0e" />
          <rect x={120 + 140 * squeeze} y={380 + 100 * squeeze} width={840 - 280 * squeeze} height={880 - 200 * squeeze} fill="#0a0604" />
          <ellipse cx={540} cy={820} rx={170} ry={220} fill="#9a9488" />
          <ellipse cx={480} cy={770} rx={22} ry={10} fill="#1a1410" />
          <ellipse cx={600} cy={770} rx={22} ry={10} fill="#1a1410" />
          <rect x={380} y={900} width={320} height={60} fill={PALE} opacity={jaw} />
          <rect x={380} y={900} width={320} height={60} fill="#000" opacity={0.15 * jaw} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SCREAM: strangers' graves, a cry from underground */}
        <g opacity={sceneOp(f, S.scream)}>
          <rect width={1080} height={700} fill="#1a2238" />
          {[[160, 700, 0.8], [360, 690, 1.0], [720, 700, 0.9], [910, 695, 0.7]].map(([x, y, s], i) => (
            <Headstone key={i} x={x} y={y} s={s} color="#3a4252" />
          ))}
          <rect x={0} y={690} width={1080} height={20} fill="#1e2a1c" />
          <rect x={0} y={710} width={1080} height={640} fill="#2a1c12" />
          <Coffin y={1060} wood="#4a3018" body="#7a766c" jaw={1} />
          {[0, 1, 2].map((i) => {
            const k = Math.max(0, Math.min(1, ring * 1.5 - i * 0.25));
            return <ellipse key={i} cx={260} cy={1140} rx={60 + 420 * k} ry={30 + 200 * k} fill="none" stroke={RED} strokeWidth={6} opacity={(1 - k) * (k > 0 ? 1 : 0)} />;
          })}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* VOICE: light breaks in from above */}
        <g opacity={sceneOp(f, S.voice)}>
          <rect width={1080} height={1350} fill="#0e0a08" />
          <rect x={120} y={380} width={840} height={60} fill="#3a2414" />
          <rect x={500 - 300 * crack} y={380} width={80 + 600 * crack} height={60} fill="#ffe6a8" opacity={crack} />
          <rect x={0} y={380} width={1080} height={970} fill="url(#lantern)" opacity={crack * 0.7} />
          <g transform={`translate(0 ${-260 * lift})`} opacity={prog(f, F(44.3), F(44.6))}>
            <rect x={600} y={150} width={46} height={300} rx={20} fill="#2a1e14" />
            <circle cx={623} cy={460} r={30} fill="#3a2a1c" />
          </g>
          <g transform={`translate(0 ${-200 * lift})`}>
            <ellipse cx={540} cy={900} rx={160} ry={200} fill="#9a9488" opacity={0.5 + 0.5 * crack} />
            <rect x={380} y={980} width={320} height={56} fill={PALE} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* TWIST: it was a ship's berth — the boat hauling soil */}
        <g opacity={sceneOp(f, S.twist)}>
          <rect width={1080} height={760} fill="#1e2a48" />
          <circle cx={830} cy={260} r={60} fill={MOON} opacity={0.9} />
          <rect x={0} y={760} width={1080} height={590} fill="#16324a" />
          <g transform={`translate(0 ${bob})`}>
            <rect x={530} y={300} width={14} height={380} fill="#2a1e14" />
            <polygon points="544,320 760,640 544,640" fill="#d8d0bc" opacity={0.85} />
            <path d="M 120 680 L 960 680 L 860 1000 L 220 1000 Z" fill="#5a3a20" />
            <path d="M 170 720 L 910 720 L 830 960 L 250 960 Z" fill="#1a1008" />
            <rect x={270} y={840} width={300} height={22} fill="#7a5a34" />
            <circle cx={310} cy={815} r={24} fill="#c8c2b4" />
            <rect x={334} y={802} width={200} height={34} rx={14} fill="#c8c2b4" />
            {[[640, 900], [720, 900], [680, 850], [780, 900]].map(([x, y], i) => (
              <ellipse key={i} cx={x} cy={y} rx={46} ry={34} fill="#6a5034" opacity={prog(f, F(49.9), F(50.3))} />
            ))}
          </g>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M ${i * 300 - 60 + ((f * 2) % 300)} 1050 q 40 -20 80 0`} stroke="#3a5a7a" strokeWidth={6} fill="none" />
          ))}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: the scarf drifts off; dawn */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={900} fill="url(#dawn)" />
          <rect width={1080} height={900} fill="#0a0e1a" opacity={0.6 * (1 - dawn)} />
          <circle cx={540} cy={900} r={150} fill="#ffd890" opacity={0.3 + 0.7 * dawn} />
          <rect x={0} y={880} width={1080} height={470} fill="#1e3a56" />
          <rect x={0} y={880} width={1080} height={470} fill="#f2a86a" opacity={0.25 * dawn} />
          <path d={`M ${300 + 500 * drift} ${700 - 300 * drift} q 60 -40 120 0 q 60 40 120 0`} stroke={PALE} strokeWidth={28} fill="none" strokeLinecap="round" opacity={prog(f, F(53.6), F(53.9)) * (1 - prog(f, F(56.4), F(57.0)))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 760, textAlign: 'center', opacity: hookOp * hk(2.6), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: PALE, textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>WOOD, INCHES ABOVE MY FACE</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 850, textAlign: 'center', opacity: hookOp * hk(6.1), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 72, color: RED, textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>BURIED ALIVE</div>
        </>
      ) : null}

      {/* labels */}
      {label('FITS', 8.4, 9.5)}
      {label('A TRANCE LIKE DEATH', 9.6, 10.95)}
      {label('NO PULSE. NO BREATH.', 11.0, 12.9, RED)}
      {label('SOMETIMES FOR DAYS', 12.95, 14.3)}
      {label('IT OPENS FROM INSIDE', 15.5, 16.85)}
      {label('AIR · FOOD · WATER', 16.9, 18.75)}
      {label('A BELL ROPE', 18.8, 21.3, GOLD, 62, 1220)}
      {label('NO ROPE', 28.5, 29.4, RED, 76)}
      {label('MY JAW BOUND SHUT', 29.5, 31.1)}
      {label("I COULDN'T TURN", 32.7, 34.2, RED)}
      {label('NOT MY TOMB', 34.9, 36.1, RED)}
      {label('FAR FROM HOME', 36.9, 39.5)}
      {label('I SCREAMED', 39.6, 40.5, RED, 76)}
      {label('A VOICE ANSWERED', 41.1, 42.2)}
      {label('"WHAT\'S ALL THAT NOISE?"', 42.25, 44.2, GOLD, 58, 1220)}
      {label('"GET HIM OUT"', 44.3, 46.5, GOLD, 62, 1220)}
      {label("A SHIP'S BERTH", 47.2, 48.9, GOLD, 72)}
      {label('HAULING GARDEN SOIL', 49.9, 51.5)}
      {label('THAT WAS THE SMELL', 51.5, 52.6, GOLD)}
      {label('MY OWN SCARF', 53.6, 56.0)}
      {label('THE TERROR LEFT ME', 56.1, 57.7, GOLD)}
      {label('IT NEVER CAME BACK', 57.75, 59.3)}

      <Sequence from={F(21.55)} durationInFrames={F(5.6)}>
        <PauseCard title="PAUSE" subtitle="you wake in a box and can't sit up. do you scream, or save your air?" durSec={5.6} accent={GOLD} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(6,8,14,0.82)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${MOON}` }}>THE PREMATURE BURIAL</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: GOLD, letterSpacing: 8 }}>POE · 1844</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={GOLD} />
      <ProgressBar color={GOLD} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        after Edgar Allan Poe's "The Premature Burial" (1844)
      </div>
    </AbsoluteFill>
  );
};

export default Tale40Burial;
