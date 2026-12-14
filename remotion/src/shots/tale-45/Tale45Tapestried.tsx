import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #45: "The Tapestried Chamber" (Scott, 1829; General Browne POV)
// Retention rules v2: bright firelit chamber at frame 0, danger in line 1, pause at 21.61s, 65.1s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale45Tapestried',
  durationInSeconds: 65.1,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff5a4a';
const PALE = '#eef0f4';
const SILK = '#8a7a9a';
const NIGHT = '#08070a';

const S = {
  hook: [0, 7.6],
  setup: [7.6, 15.2],
  midnight: [15.2, 21.4],
  pause: [21.4, 27.7],
  face: [27.7, 32.7],
  bed: [32.7, 38.3],
  frozen: [38.3, 43.7],
  gallery: [43.7, 50.0],
  end: [50.0, 57.4],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the tapestried wall + fireplace + four-poster bed; `light` 0..1 sets how bright the room is
const Chamber: React.FC<{ f: number; light: number }> = ({ f, light }) => {
  const flick = 0.85 + 0.15 * Math.sin(f * 0.4) * Math.sin(f * 0.13);
  return (
    <g>
      <rect width={1080} height={1350} fill="#1a1008" />
      {/* tapestry */}
      <rect x={40} y={260} width={1000} height={620} fill="#3a2a1e" />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} opacity={0.55}>
          <circle cx={110 + i * 110} cy={420} r={34} fill="#5a4a2a" />
          <rect x={95 + i * 110} y={450} width={30} height={160} fill="#4a3a22" />
          <path d={`M ${60 + i * 110} 700 q 50 -40 100 0`} stroke="#6a5a34" strokeWidth={10} fill="none" />
        </g>
      ))}
      <rect x={40} y={860} width={1000} height={20} fill="#2a1c12" />
      {/* floor */}
      <rect x={0} y={880} width={1080} height={470} fill="#24170e" />
      {/* fireplace (right) */}
      <rect x={700} y={640} width={300} height={260} fill="#4a3a30" />
      <rect x={740} y={700} width={220} height={200} fill="#0a0604" />
      <path d={`M 770 900 Q 800 ${780 - 30 * flick} 830 900 Q 850 ${760 - 40 * flick} 880 900 Q 905 ${800 - 20 * flick} 930 900 Z`} fill={AMBER} opacity={0.9} />
      <circle cx={850} cy={880} r={260} fill={AMBER} opacity={0.12 * flick} />
      {/* four-poster bed (left) */}
      <rect x={70} y={560} width={24} height={420} fill="#2a1a10" />
      <rect x={470} y={560} width={24} height={420} fill="#2a1a10" />
      <rect x={60} y={540} width={445} height={40} fill="#3a2414" />
      <path d="M 94 580 Q 120 760 94 900 L 140 900 Q 160 740 140 580 Z" fill="#5a1e22" />
      <path d="M 470 580 Q 444 760 470 900 L 424 900 Q 404 740 424 580 Z" fill="#5a1e22" />
      <rect x={94} y={820} width={376} height={120} fill="#c8c0b0" />
      <rect x={110} y={790} width={120} height={50} rx={18} fill="#e8e0d0" />
      {/* overall light */}
      <rect width={1080} height={1350} fill="#000" opacity={1 - light} />
    </g>
  );
};

// the lady in the sacque, back turned (turn = 0) or facing (turn = 1)
const Lady: React.FC<{ x: number; y: number; s?: number; turn?: number; op?: number }> = ({ x, y, s = 1, turn = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -70 0 Q -90 120 -110 230 L 110 230 Q 90 120 70 0 Q 40 -30 0 -30 Q -40 -30 -70 0 Z" fill={SILK} />
    <path d="M -40 -20 Q 0 40 40 -20" stroke="#6a5a7a" strokeWidth={8} fill="none" />
    <ellipse cx={0} cy={-70} rx={36} ry={44} fill={turn > 0.5 ? '#d8d4c4' : '#c8c0b8'} />
    <ellipse cx={0} cy={-118} rx={46} ry={34} fill="#d8d8d8" opacity={1 - turn} />
    <g opacity={turn}>
      <ellipse cx={-13} cy={-78} rx={9} ry={11} fill="#100808" />
      <ellipse cx={13} cy={-78} rx={9} ry={11} fill="#100808" />
      <path d="M -18 -48 Q 0 -36 18 -48" stroke="#100808" strokeWidth={4} fill="none" />
      <ellipse cx={0} cy={-120} rx={44} ry={22} fill="#d8d8d8" />
    </g>
  </g>
);

// big corpse face
const Face: React.FC<{ cx: number; cy: number; s: number; grin: number; f: number }> = ({ cx, cy, s, grin, f }) => (
  <g transform={`translate(${cx} ${cy}) scale(${s})`}>
    <ellipse cx={0} cy={-150} rx={190} ry={110} fill="#d0d0cc" />
    <ellipse cx={0} cy={0} rx={160} ry={200} fill="#d8d4c0" />
    <ellipse cx={-60} cy={-30} rx={40} ry={48} fill="#120808" />
    <ellipse cx={60} cy={-30} rx={40} ry={48} fill="#120808" />
    <circle cx={-60} cy={-28} r={6} fill={RED} opacity={0.6 + 0.4 * Math.sin(f * 0.3)} />
    <circle cx={60} cy={-28} r={6} fill={RED} opacity={0.6 + 0.4 * Math.sin(f * 0.3)} />
    <path d="M -10 20 L 0 60 L 10 20" stroke="#8a8478" strokeWidth={6} fill="none" />
    <path d={`M -80 ${110 - 10 * grin} Q 0 ${110 + 50 * grin} 80 ${110 - 10 * grin}`} stroke="#120808" strokeWidth={10} fill={grin > 0.3 ? '#120808' : 'none'} />
    {grin > 0.3 ? Array.from({ length: 7 }, (_, i) => <rect key={i} x={-63 + i * 18} y={108} width={12} height={16} fill="#c8c0a0" opacity={grin} />) : null}
    <path d="M -150 -40 Q -170 100 -100 170" stroke="#a8a494" strokeWidth={6} fill="none" opacity={0.5} />
  </g>
);

// =============================================================================
const Tale45Tapestried: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(57.4), F(57.7));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.7 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.0), F(3.6)), prog(f, F(62.6), F(63.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(21.61), F(22.0)) * (1 - prog(f, F(27.1), F(27.5)));
  const turn = EASE(prog(f, F(28.3), F(28.9)));
  const lunge = EASE(prog(f, F(33.4), F(34.4)));
  const grin = EASE(prog(f, F(37.2), F(37.7)));
  const dawn = EASE(prog(f, F(41.6), F(43.4)));
  const pan = EASE(prog(f, F(44.0), F(45.9)));
  const sway = Math.sin(f * 0.05) * 4;

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright firelit chamber, the lady by the fire, back turned */}
        <g opacity={hookOp}>
          <Chamber f={f} light={1} />
          <rect width={1080} height={1350} fill={AMBER} opacity={0.12} />
          <Lady x={620 + sway} y={760} s={1.1} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: castle at dusk, then the chamber */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#2a2a48" />
          <circle cx={860} cy={560} r={60} fill="#f2e6c0" opacity={0.8} />
          <rect x={0} y={1060} width={1080} height={290} fill="#141420" />
          <g opacity={1 - prog(f, F(11.6), F(12.2))}>
            <rect x={240} y={620} width={600} height={440} fill="#1a1a28" />
            <rect x={180} y={480} width={140} height={580} fill="#1a1a28" />
            <rect x={760} y={480} width={140} height={580} fill="#1a1a28" />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={180 + i * 40} y={450} width={24} height={30} fill="#1a1a28" />)}
            {[0, 1, 2, 3].map((i) => <rect key={i} x={760 + i * 40} y={450} width={24} height={30} fill="#1a1a28" />)}
            <rect x={500} y={700} width={40} height={60} fill={AMBER} opacity={0.8} />
            <rect x={620} y={820} width={40} height={60} fill={AMBER} opacity={0.6} />
          </g>
          <g opacity={prog(f, F(11.6), F(12.2))}>
            <Chamber f={f} light={0.85} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* MIDNIGHT: dark chamber, rustle of silk, her back by the fire */}
        <g opacity={sceneOp(f, S.midnight)}>
          <Chamber f={f} light={0.45} />
          <Lady x={640 + sway} y={760} s={1.1} op={prog(f, F(17.4), F(18.2))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PAUSE */}
        <g opacity={sceneOp(f, S.pause)}>
          <Chamber f={f} light={0.4} />
          <Lady x={640} y={760} s={1.1} />
          <rect width={1080} height={1350} fill="#000" opacity={0.4 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* FACE: she turns */}
        <g opacity={sceneOp(f, S.face)}>
          <Chamber f={f} light={0.4} />
          <Lady x={640} y={760} s={1.1} turn={turn} />
          <g opacity={prog(f, F(29.2), F(29.7))}>
            <rect width={1080} height={1350} fill="#000" opacity={0.55} />
            <Face cx={540} cy={680} s={1.2} grin={0} f={f} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* BED: half a yard from mine, grinning */}
        <g opacity={sceneOp(f, S.bed)}>
          <rect width={1080} height={1350} fill="#0e0806" />
          <rect x={0} y={1000} width={1080} height={350} fill="#c8c0b0" opacity={0.25} />
          <Face cx={540} cy={700 + 60 * (1 - lunge)} s={0.6 + 1.0 * lunge} grin={grin} f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* FROZEN: until dawn */}
        <g opacity={sceneOp(f, S.frozen)}>
          <rect width={1080} height={1350} fill="#0c0a10" />
          <rect x={340} y={380} width={400} height={600} fill="#1a2240" />
          <rect x={340} y={380} width={400} height={600} fill="#f2c890" opacity={0.85 * dawn} />
          <line x1={540} y1={380} x2={540} y2={980} stroke="#0c0a10" strokeWidth={18} />
          <line x1={340} y1={680} x2={740} y2={680} stroke="#0c0a10" strokeWidth={18} />
          <rect x={340} y={980} width={400} height={500} fill="#f2c890" opacity={0.12 * dawn} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* GALLERY: portraits; the same face */}
        <g opacity={sceneOp(f, S.gallery)}>
          <rect width={1080} height={1350} fill="#2a1e16" />
          <rect x={0} y={1080} width={1080} height={270} fill="#1a120c" />
          <g transform={`translate(${-560 * pan} 0)`}>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <rect x={90 + i * 330} y={460} width={240} height={330} fill="#8a6a2a" />
                <rect x={106 + i * 330} y={476} width={208} height={298} fill="#3a2a22" />
                <ellipse cx={210 + i * 330} cy={580} rx={44} ry={56} fill="#b89a80" />
                <rect x={160 + i * 330} y={640} width={100} height={130} fill={['#2a3a2a', '#3a2a40', '#40302a'][i]} />
              </g>
            ))}
            <g>
              <rect x={1080} y={400} width={380} height={520} fill="#c8a040" />
              <rect x={1104} y={424} width={332} height={472} fill="#2a1e22" />
              <g transform="translate(1270 700) scale(0.9)"><Lady x={0} y={0} turn={1} /></g>
            </g>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: the portrait, close, by candle */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#140c08" />
          <rect x={250} y={400} width={580} height={780} fill="#c8a040" />
          <rect x={280} y={430} width={520} height={720} fill="#2a1e22" />
          <g transform="translate(540 860) scale(1.5)"><Lady x={0} y={0} turn={1} /></g>
          <circle cx={540} cy={800} r={420} fill={AMBER} opacity={0.08 + 0.04 * Math.sin(f * 0.4)} />
          <rect width={1080} height={1350} fill="#000" opacity={0.3 * prog(f, F(54.3), F(56.5))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(2.9), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 66, color: '#ffffff', textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>AT MIDNIGHT</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(5.8), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: RED, textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>SHE TURNED AROUND</div>
        </>
      ) : null}

      {/* labels */}
      {label('HOME FROM THE WAR', 8.0, 10.5)}
      {label('THE TAPESTRIED CHAMBER', 11.8, 15.0, AMBER, 58)}
      {label('THE RUSTLE OF SILK', 16.2, 17.4)}
      {label('HER BACK TO ME', 18.8, 21.2, RED, 62)}
      {label('THEN SHE TURNED', 28.0, 29.1, RED, 66)}
      {label('A CORPSE', 29.8, 31.0, PALE, 74, 1190)}
      {label('EVERY EVIL PASSION', 31.0, 32.6, RED, 58, 1190)}
      {label('HALF A YARD FROM MINE', 35.1, 37.2, PALE, 58, 1220)}
      {label('GRINNING', 37.3, 38.2, RED, 80, 1200)}
      {label('UNDER CANNON FIRE', 38.7, 40.4)}
      {label('FROZEN UNTIL DAWN', 41.0, 43.6, AMBER, 62)}
      {label('THE PORTRAIT GALLERY', 44.4, 46.7)}
      {label('THE SAME FACE', 47.9, 49.9, RED, 70)}
      {label('AN ANCESTOR', 50.3, 52.2, AMBER, 66)}
      {label('TERRIBLE THINGS', 52.3, 54.2, RED, 62)}
      {label('HE PUT ME THERE', 54.3, 55.6, PALE, 62)}
      {label('TO SEE IF SHE WAS STILL IN IT', 55.6, 57.3, RED, 52)}

      <Sequence from={F(21.61)} durationInFrames={F(5.8)}>
        <PauseCard title="PAUSE" subtitle="a stranger is in your room at midnight. her back is turned. do you speak?" durSec={5.8} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${AMBER}` }}>THE TAPESTRIED CHAMBER</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>SIR WALTER SCOTT · 1829</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        after Sir Walter Scott · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale45Tapestried;
