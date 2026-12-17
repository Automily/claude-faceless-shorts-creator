import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #51: "The Hand" (Guy de Maupassant, 1883; magistrate POV)
// Retention rules v2: sunny villa wall + chained hand at frame 0, danger in line 1, pause at 20.85s, 62.8s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale51Hand',
  durationInSeconds: 62.8,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const NIGHT = '#08070a';
const HANDC = '#2a1e18';

const S = {
  hook: [0, 8.9],
  setup: [8.9, 15.15],
  why: [15.15, 20.5],
  pause: [20.5, 27.8],
  night: [27.8, 35.4],
  marks: [35.4, 42.0],
  chain: [42.0, 48.95],
  grave: [48.95, 55.9],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// mummified hand, fingers pointing down from a wrist at (0,0); fingers = how many remain; twitch in px
const DeadHand: React.FC<{ x: number; y: number; s?: number; fingers?: number; twitch?: number; rot?: number }> = ({ x, y, s = 1, fingers = 5, twitch = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-46} y={-40} width={92} height={70} rx={20} fill={HANDC} />
    <path d="M -70 20 Q -80 120 -50 160 L 60 160 Q 80 120 70 20 Z" fill={HANDC} />
    {[-48, -18, 12, 40].map((fx, i) => (i < fingers - 1 || (fingers === 5 && i === 3) ? (
      <g key={fx} transform={`rotate(${(i % 2 ? 1 : -1) * twitch} ${fx + 12} 150)`}>
        <rect x={fx} y={140} width={24} height={[100, 120, 112, 90][i]} rx={12} fill={HANDC} />
        <rect x={fx + 4} y={140 + [100, 120, 112, 90][i] - 22} width={16} height={18} rx={6} fill="#c8b450" />
      </g>
    ) : null))}
    <g transform={`rotate(${-twitch} -70 60)`}>
      <rect x={-104} y={40} width={26} height={90} rx={12} fill={HANDC} transform="rotate(20 -90 40)" />
    </g>
    <rect x={-56} y={-28} width={112} height={22} rx={8} fill="#6a6e76" />
  </g>
);

const Chain: React.FC<{ x1: number; y1: number; x2: number; y2: number; broken?: number; sway?: number }> = ({ x1, y1, x2, y2, broken = 0, sway = 0 }) => {
  const n = 9;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const p = i / (n - 1);
        if (broken > 0 && p > 0.45) return null;
        const x = x1 + (x2 - x1) * p + (broken > 0 ? Math.sin(sway) * 30 * p : 0);
        const yy = y1 + (y2 - y1) * p + Math.sin(p * Math.PI) * 40;
        return <ellipse key={i} cx={x} cy={yy} rx={18} ry={11} fill="none" stroke="#8a8e96" strokeWidth={7} transform={`rotate(${i % 2 ? 60 : -20} ${x} ${yy})`} />;
      })}
      <circle cx={x1} cy={y1} r={18} fill="#4a4e56" />
    </g>
  );
};

// =============================================================================
const Tale51Hand: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(55.9), F(56.2));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8.95 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.0), F(3.6)), prog(f, F(59.5), F(60.5)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const flick = 0.85 + 0.15 * Math.sin(f * 0.4) * Math.sin(f * 0.13);
  // hook: the hand vanishes off the wall on "The hand was gone" (only in the hook, not the loop)
  const gone = t < 8.95 && t > 1 ? prog(f, F(7.3), F(7.7)) : 0;
  const twitchWhy = t > 18.6 && t < 20.4 ? Math.sin(f * 0.9) * 6 : 0;
  const pauseDim = prog(f, F(20.85), F(21.2)) * (1 - prog(f, F(27.2), F(27.6)));
  const dawn = prog(f, F(28.2), F(29.4));
  const marks = (i: number) => prog(f, F(36.5 + i * 0.22), F(36.7 + i * 0.22));
  const sway = f * 0.08;
  const found = prog(f, F(51.4), F(52.0));
  const lost = prog(f, F(53.1), F(53.6));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: sunny whitewashed wall, window to the sea, the chained hand on a plaque */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#f4ecdc" />
          <rect x={90} y={380} width={300} height={420} fill="#6ab4e8" />
          <rect x={90} y={640} width={300} height={160} fill="#2a7ac8" />
          <circle cx={300} cy={470} r={40} fill="#fff6c8" />
          <rect x={90} y={380} width={300} height={420} fill="none" stroke="#7a5a3a" strokeWidth={16} />
          <line x1={240} y1={380} x2={240} y2={800} stroke="#7a5a3a" strokeWidth={10} />
          <rect x={0} y={1080} width={1080} height={270} fill="#c89a6a" />
          <rect x={560} y={420} width={360} height={520} rx={16} fill="#5a3a22" />
          <rect x={580} y={440} width={320} height={480} rx={10} fill="#7a5232" />
          <g opacity={1 - gone}>
            <Chain x1={740} y1={470} x2={740} y2={590} />
            <DeadHand x={740} y={620} s={0.95} />
          </g>
          <g opacity={gone}>
            <Chain x1={740} y1={470} x2={740} y2={590} broken={1} sway={sway} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: candlelit study, close on the hand */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#1e140c" />
          <circle cx={540} cy={760} r={420} fill={AMBER} opacity={0.08 * flick} />
          <rect x={300} y={360} width={480} height={760} rx={20} fill="#4a2e1a" />
          <Chain x1={540} y1={410} x2={540} y2={560} />
          <DeadHand x={540} y={600} s={1.4} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* WHY: Sir John smiling beside it; the fingers twitch */}
        <g opacity={Math.max(sceneOp(f, S.why), sceneOp(f, S.pause))}>
          <rect width={1080} height={1350} fill="#1a120c" />
          <circle cx={540} cy={760} r={420} fill={AMBER} opacity={0.07 * flick} />
          <rect x={560} y={400} width={360} height={620} rx={16} fill="#4a2e1a" />
          <Chain x1={740} y1={440} x2={740} y2={560} />
          <DeadHand x={740} y={600} s={1.0} twitch={twitchWhy} />
          <g>
            <path d="M 120 1300 L 150 760 Q 280 690 410 760 L 440 1300 Z" fill="#2a2a30" />
            <circle cx={280} cy={660} r={84} fill="#d8b898" />
            <path d="M 200 640 Q 280 560 360 640 L 360 610 Q 280 540 200 610 Z" fill="#c8c8c8" />
            <path d="M 240 700 Q 280 730 320 700" stroke="#3a1a10" strokeWidth={8} fill="none" />
            <circle cx={252} cy={650} r={7} fill="#1a1a1a" />
            <circle cx={308} cy={650} r={7} fill="#1a1a1a" />
            <path d="M 236 680 Q 280 676 324 680" stroke="#b8b8b8" strokeWidth={14} fill="none" />
          </g>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* NIGHT: grey dawn, Sir John on the floor */}
        <g opacity={sceneOp(f, S.night)}>
          <rect width={1080} height={1350} fill="#14161c" />
          <rect width={1080} height={1350} fill="#5a6070" opacity={0.25 * dawn} />
          <rect x={700} y={380} width={260} height={360} fill="#8a96a8" opacity={0.3 + 0.4 * dawn} />
          <rect x={0} y={980} width={1080} height={370} fill="#2a2420" />
          <g opacity={prog(f, F(31.1), F(31.8))}>
            <rect x={280} y={1040} width={480} height={90} rx={40} fill="#2a2a30" />
            <circle cx={240} cy={1080} r={56} fill="#c8b8a0" />
            <circle cx={226} cy={1068} r={11} fill="#ffffff" />
            <circle cx={256} cy={1068} r={11} fill="#ffffff" />
            <circle cx={226} cy={1068} r={4} fill="#1a1a1a" opacity={prog(f, F(32.8), F(33.2))} />
            <circle cx={256} cy={1068} r={4} fill="#1a1a1a" opacity={prog(f, F(32.8), F(33.2))} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* MARKS: the throat, five black marks appear */}
        <g opacity={sceneOp(f, S.marks)}>
          <rect width={1080} height={1350} fill="#14100e" />
          <path d="M 300 380 L 780 380 L 820 1220 L 260 1220 Z" fill="#c8b098" />
          <path d="M 260 1220 Q 540 1100 820 1220 L 1080 1350 L 0 1350 Z" fill="#e8e4dc" />
          {[
            [380, 700], [470, 650], [560, 640], [650, 660], [720, 760],
          ].map(([mx, my], i) => <ellipse key={i} cx={mx} cy={my} rx={34} ry={54} fill="#3a1a1e" opacity={0.85 * marks(i)} transform={`rotate(${(i - 2) * 14} ${mx} ${my})`} />)}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CHAIN: the broken chain swings on the empty plaque */}
        <g opacity={sceneOp(f, S.chain)}>
          <rect width={1080} height={1350} fill="#14161c" />
          <rect x={300} y={360} width={480} height={760} rx={20} fill="#3a261a" />
          <Chain x1={540} y1={410} x2={540} y2={700} broken={1} sway={sway} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* GRAVE: moonlit cemetery; the hand on the grave, a finger missing */}
        <g opacity={sceneOp(f, S.grave)}>
          <rect width={1080} height={1350} fill="#0a0e16" />
          <circle cx={880} cy={560} r={56} fill="#dfe8f5" opacity={0.85} />
          <rect x={0} y={960} width={1080} height={390} fill="#121a14" />
          <path d="M 360 960 L 360 560 Q 540 440 720 560 L 720 960 Z" fill="#6a6e76" />
          <text x={540} y={700} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={38} fill="#2a2e36">SIR JOHN</text>
          <text x={540} y={750} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={38} fill="#2a2e36">ROWELL</text>
          <ellipse cx={540} cy={1080} rx={320} ry={70} fill="#2a2418" />
          <g opacity={found}>
            <ellipse cx={600} cy={1040} rx={240} ry={90} fill="#dfe8f5" opacity={0.14} />
            <DeadHand x={470} y={1030} s={1.15} rot={-80} fingers={lost > 0.5 ? 4 : 5} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(2.4), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#ffffff', textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>A SEVERED HAND, CHAINED</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(6.0), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: '#c0141a', textShadow: '0 0 18px rgba(255,255,255,0.9)' }}>FOUND STRANGLED</div>
        </>
      ) : null}

      {/* labels */}
      {label('THE MAGISTRATE', 9.3, 11.0, AMBER, 62)}
      {label('BLACK AND DRIED', 11.9, 13.1, PALE, 62)}
      {label('CHAINED AT THE WRIST', 13.1, 15.0, RED, 58)}
      {label('"WHY THE CHAIN?"', 15.5, 17.2, AMBER, 62)}
      {label('"IT ALWAYS WANTS TO GET AWAY"', 18.0, 20.4, RED, 48)}
      {label('AT DAWN', 30.2, 31.1, PALE, 66)}
      {label('ON THE FLOOR', 31.15, 32.8, PALE, 62)}
      {label('THROAT CRUSHED', 33.8, 35.3, RED, 66)}
      {label('FIVE BLACK MARKS', 36.5, 37.6, PALE, 62)}
      {label('FIVE FINGERS', 37.6, 38.6, RED, 66)}
      {label('A FINGER IN HIS TEETH', 39.1, 41.8, RED, 58)}
      {label('BROKEN', 44.2, 46.7, PALE, 76)}
      {label('THE HAND WAS GONE', 46.8, 48.8, RED, 62)}
      {label("ON SIR JOHN'S GRAVE", 51.4, 53.0, PALE, 58)}
      {label('MISSING ONE FINGER', 53.1, 54.4, RED, 60)}
      {label('IT HAD COME FOR HIM', 54.45, 55.8, AMBER, 60)}

      <Sequence from={F(20.85)} durationInFrames={F(6.4)}>
        <PauseCard title="PAUSE" subtitle="a dead hand, chained to a wall. its owner says it wants to escape. do you stay the night?" durSec={6.4} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>THE HAND</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>MAUPASSANT · 1883</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        after Guy de Maupassant · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale51Hand;
