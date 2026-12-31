import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #58: "Rawhead and Bloody Bones" (English folklore; child POV)
// Retention rules v2: bright hallway + raw face in the cupboard gap at frame 0, danger in line 1, pause at 20.22s, 62.9s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale58Rawhead',
  durationInSeconds: 62.9,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const NIGHT = '#08070a';
const BONE = '#e8e0c8';
const WET = '#7ab8d8';

const S = {
  hook: [0, 6.5],
  setup: [6.5, 13.7],
  lie: [13.7, 20.0],
  pause: [20.0, 26.4],
  drip: [26.4, 32.8],
  see: [32.8, 39.2],
  bones: [39.2, 45.1],
  confess: [45.1, 50.7],
  end: [50.7, 56.8],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// raw, skinless face: red muscle, white eyes, long teeth
const RawFace: React.FC<{ x: number; y: number; s?: number; f: number; jaw?: number }> = ({ x, y, s = 1, f, jaw = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={70} ry={86} fill="#a0242a" />
    {[-40, -20, 0, 20, 40].map((dx) => <path key={dx} d={`M ${dx} -80 Q ${dx * 1.2} 0 ${dx * 0.8} 70`} stroke="#6a1018" strokeWidth={4} fill="none" />)}
    <circle cx={-26} cy={-18} r={17} fill="#fff8e8" />
    <circle cx={26} cy={-18} r={17} fill="#fff8e8" />
    <circle cx={-26 + Math.sin(f * 0.07) * 4} cy={-16} r={6} fill="#111" />
    <circle cx={26 + Math.sin(f * 0.07) * 4} cy={-16} r={6} fill="#111" />
    <path d="M -8 8 L 0 22 L 8 8 Z" fill="#3a0a0e" />
    <rect x={-42} y={36} width={84} height={18 + jaw * 26} rx={6} fill="#2a0408" />
    {[-36, -24, -12, 0, 12, 24].map((dx) => <path key={dx} d={`M ${dx} 36 L ${dx + 6} ${54 + jaw * 10} L ${dx + 12} 36 Z`} fill={BONE} />)}
  </g>
);

const BonePile: React.FC<{ x: number; y: number; s?: number; f: number; rattle?: number }> = ({ x, y, s = 1, f, rattle = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 11 }, (_, i) => {
      const bx = -150 + (i * 53) % 300;
      const by = -((i * 37) % 70);
      const rot = (i * 47) % 180 + Math.sin(f * 0.9 + i) * 12 * rattle;
      return (
        <g key={i} transform={`translate(${bx} ${by}) rotate(${rot})`}>
          <rect x={-50} y={-7} width={100} height={14} rx={6} fill={BONE} />
          <circle cx={-50} cy={-7} r={10} fill={BONE} />
          <circle cx={-50} cy={7} r={10} fill={BONE} />
          <circle cx={50} cy={-7} r={10} fill={BONE} />
          <circle cx={50} cy={7} r={10} fill={BONE} />
        </g>
      );
    })}
    <g transform={`translate(30 ${-80 + Math.sin(f * 0.8) * 4 * rattle})`}>
      <ellipse cx={0} cy={0} rx={40} ry={44} fill={BONE} />
      <circle cx={-14} cy={-4} r={10} fill="#1a1410" />
      <circle cx={14} cy={-4} r={10} fill="#1a1410" />
      <rect x={-16} y={22} width={32} height={14} fill="#c8c0a8" />
    </g>
  </g>
);

// staircase rising left->right, with the cupboard under it
const Stairs: React.FC<{ wall: string; step: string; door: string; open: number; wet?: number; f: number; faceOp?: number; faceS?: number }> = ({ wall, step, door, open, wet = 0, f, faceOp = 0, faceS = 0.9 }) => (
  <g>
    <rect width={1080} height={1350} fill={wall} />
    <path d="M 120 1250 L 1000 330 L 1080 330 L 1080 1250 Z" fill={step} />
    {Array.from({ length: 12 }, (_, i) => (
      <g key={i}>
        <rect x={120 + i * 74} y={1250 - (i + 1) * 77} width={74 + (11 - i) * 0} height={10} fill="#00000033" />
        <ellipse cx={160 + i * 74} cy={1250 - (i + 1) * 77 + 4} rx={22} ry={6} fill={WET} opacity={wet * (i < 8 ? 0.8 : 0)} />
      </g>
    ))}
    {/* cupboard under stairs */}
    <rect x={560} y={860} width={260} height={390} fill="#050304" />
    <g opacity={faceOp}>
      <RawFace x={700} y={1020} s={faceS} f={f} />
      <BonePile x={690} y={1210} s={0.6} f={f} />
    </g>
    <g transform={`translate(560 860) scale(${1 - open * 0.75} 1)`}>
      <rect x={0} y={0} width={260} height={390} fill={door} stroke="#2a1a10" strokeWidth={8} />
      <circle cx={225} cy={200} r={12} fill="#c8a050" />
    </g>
    <rect x={0} y={1250} width={1080} height={100} fill="#4a3424" />
  </g>
);

const Child: React.FC<{ x: number; y: number; s?: number; mouth?: number; face?: string }> = ({ x, y, s = 1, mouth = 0, face = '#f0d0b0' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -60 200 L -46 0 Q 0 -16 46 0 L 60 200 Z" fill="#e8e4dc" />
    <circle cx={0} cy={-50} r={52} fill={face} />
    <path d="M -54 -60 Q 0 -130 54 -60 Q 30 -90 0 -88 Q -30 -90 -54 -60 Z" fill="#7a4a2a" />
    <circle cx={-18} cy={-54} r={6} fill="#111" />
    <circle cx={18} cy={-54} r={6} fill="#111" />
    <ellipse cx={0} cy={-22} rx={10 + mouth * 8} ry={4 + mouth * 18} fill="#3a1010" />
  </g>
);

// =============================================================================
const Tale58Rawhead: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(56.8), F(57.1));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 6.55 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(59.9), F(60.9)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const flick = 0.85 + 0.15 * Math.sin(f * 0.4) * Math.sin(f * 0.13);
  const handGrow = prog(f, F(10.7), F(12.4));
  const smash = prog(f, F(15.0), F(15.3));
  const creak = prog(f, F(18.2), F(19.4));
  const pauseDim = prog(f, F(20.22), F(20.6)) * (1 - prog(f, F(26.1), F(26.4)));
  const wetSteps = prog(f, F(28.2), F(32.0));
  const drop = (k: number) => ((f + k * 11) % 40) / 40;
  const reveal = prog(f, F(35.0), F(35.6));
  const rattle = prog(f, F(39.6), F(40.2));
  const scream = t > 45.5 && t < 48.7 ? 1 : 0;
  const stop = prog(f, F(49.1), F(49.6));
  const prints = prog(f, F(52.0), F(55.8));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright hallway, the cupboard under the stairs ajar, a raw face inside */}
        <g opacity={hookOp}>
          <Stairs wall="#f2e6c8" step="#b8865a" door="#8a5a34" open={0.85} f={f} faceOp={1} faceS={1.3} />
          <rect x={80} y={380} width={200} height={260} fill="#bfe0f5" stroke="#7a5a3a" strokeWidth={12} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: a child, and the long clawed shadow on the wall */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#3a3044" />
          <circle cx={540} cy={1100} r={420} fill={AMBER} opacity={0.12} />
          <g opacity={0.25 + 0.6 * handGrow} transform={`translate(700 ${760 - 140 * handGrow}) scale(${0.8 + 0.6 * handGrow})`}>
            <path d="M -120 300 L -100 0 L -140 -220 L -110 -230 L -60 -20 L -50 -260 L -20 -262 L -10 -20 L 20 -250 L 50 -244 L 40 -10 L 110 -180 L 136 -166 L 70 40 L 80 300 Z" fill="#0c0810" />
          </g>
          <Child x={380} y={1040} s={1.1} />
          <rect x={0} y={1240} width={1080} height={110} fill="#2a2030" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LIE + PAUSE: the broken blue jug; then the cupboard creaks open at night */}
        <g opacity={Math.max(sceneOp(f, S.lie), sceneOp(f, S.pause))}>
          <Stairs wall="#2a2434" step="#4a3424" door="#3a2618" open={0.35 * creak} f={f} faceOp={0} />
          <rect width={1080} height={1350} fill="#000" opacity={0.25 * creak} />
          <g transform="translate(300 1190)">
            <g opacity={1 - smash}>
              <path d="M -50 0 Q -70 -90 -30 -140 L 30 -140 Q 70 -90 50 0 Z" fill="#3a6ac8" />
              <path d="M 40 -120 Q 90 -100 50 -50" stroke="#3a6ac8" strokeWidth={12} fill="none" />
            </g>
            <g opacity={smash}>
              {[[-90, 0, 20], [-30, 10, -30], [40, 4, 50], [100, -2, -10], [-5, -20, 80]].map(([dx, dy, rot], i) => (
                <path key={i} d="M -24 0 L 0 -36 L 30 -6 Z" fill="#3a6ac8" transform={`translate(${dx} ${dy + 40}) rotate(${rot})`} />
              ))}
            </g>
          </g>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* DRIP: something wet climbing the stairs */}
        <g opacity={sceneOp(f, S.drip)}>
          <Stairs wall="#161220" step="#2e2218" door="#241810" open={1} wet={wetSteps} f={f} faceOp={0} />
          {[0, 1, 2].map((k) => (
            <ellipse key={k} cx={300 + k * 230} cy={420 + drop(k) * 700} rx={10} ry={18} fill={WET} opacity={0.9 * (1 - drop(k))} />
          ))}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SEE: by the candle, the face with no skin */}
        <g opacity={sceneOp(f, S.see)}>
          <rect width={1080} height={1350} fill="#0c0808" />
          <circle cx={300} cy={1080} r={460} fill={AMBER} opacity={0.14 * flick} />
          <g opacity={reveal}><RawFace x={640} y={700} s={2.6} f={f} jaw={0.4} /></g>
          <rect x={270} y={1060} width={50} height={160} fill="#f4ecd8" />
          <path d={`M 295 ${1060 - 70 * flick} Q 320 1030 295 1060 Q 270 1030 295 ${1060 - 70 * flick} Z`} fill="#ffd060" />
          <rect x={210} y={1200} width={170} height={150} rx={30} fill="#f0d0b0" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* BONES: it rattles; made of children's bones */}
        <g opacity={sceneOp(f, S.bones)}>
          <rect width={1080} height={1350} fill="#140c0a" />
          <circle cx={540} cy={1000} r={460} fill="#5a1a1a" opacity={0.25} />
          <BonePile x={540} y={1150} s={2.0} f={f} rattle={rattle} />
          <rect x={0} y={1240} width={1080} height={110} fill="#2a1a14" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CONFESS: I scream the truth; the dripping stops */}
        <g opacity={sceneOp(f, S.confess)}>
          <rect width={1080} height={1350} fill="#1a1420" />
          <circle cx={540} cy={900} r={380} fill={PALE} opacity={0.06 + 0.08 * scream} />
          <Child x={540 + (scream ? Math.sin(f * 2.1) * 6 : 0)} y={900} s={1.8} mouth={scream ? 1 : 0.2} />
          <g opacity={1 - stop}>
            {[0, 1].map((k) => <ellipse key={k} cx={180 + k * 720} cy={420 + drop(k) * 600} rx={10} ry={18} fill={WET} opacity={0.8 * (1 - drop(k))} />)}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: morning light; wet footprints lead back down to the cupboard */}
        <g opacity={sceneOp(f, S.end)}>
          <Stairs wall="#d8ccb0" step="#a07650" door="#7a4e2c" open={0.12} f={f} faceOp={0} />
          {Array.from({ length: 7 }, (_, i) => {
            const show = prog(prints * 7, i, i + 0.6);
            const sx = 900 - i * 60;
            const sy = 1250 - (11 - i) * 77 + 70 + i * 0;
            return (
              <g key={i} opacity={show}>
                <ellipse cx={sx - 12} cy={sy - 8} rx={14} ry={22} fill="#3a4a3a" opacity={0.75} />
                <ellipse cx={sx + 14} cy={sy + 4} rx={14} ry={22} fill="#3a4a3a" opacity={0.75} />
              </g>
            );
          })}
          <rect x={0} y={0} width={1080} height={360} fill="#000" opacity={0.6} />
          <ellipse cx={600} cy={1235} rx={30} ry={10} fill="#3a4a3a" opacity={0.7 * prints} />
          <ellipse cx={660} cy={1238} rx={30} ry={10} fill="#3a4a3a" opacity={0.7 * prog(prints, 0.9, 1)} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 340, textAlign: 'center', opacity: hookOp * hk(3.1), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#2a0a0a', textShadow: '0 0 18px rgba(255,255,255,0.95)' }}>ITS FACE WAS RAW</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 430, textAlign: 'center', opacity: hookOp * hk(4.27), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#c0141a', textShadow: '0 0 18px rgba(255,255,255,0.95), 0 0 6px rgba(255,255,255,0.9)' }}>IT SAT ON A PILE OF BONES</div>
        </>
      ) : null}

      {/* labels */}
      {label('THE NORTH OF ENGLAND', 6.8, 8.45, PALE, 58)}
      {label('RAWHEAD AND BLOODY BONES', 8.5, 10.65, RED, 52)}
      {label('HE TAKES CHILDREN WHO LIE', 10.7, 13.6, AMBER, 52)}
      {label("MY MOTHER'S BLUE JUG", 14.48, 15.6, PALE, 60)}
      {label("I SWORE I DIDN'T", 15.64, 17.0, AMBER, 62)}
      {label('THE CUPBOARD CREAKED OPEN', 17.71, 19.95, RED, 52)}
      {label('DRIP. DRIP.', 26.68, 28.15, PALE, 72)}
      {label('ONE SLOW STEP AT A TIME', 30.31, 32.7, WET, 56)}
      {label('A FACE WITH NO SKIN', 35.05, 36.85, RED, 62, 220)}
      {label("TEETH LIKE A DROWNED DOG'S", 36.89, 39.1, PALE, 50, 220)}
      {label('IT WAS MADE OF BONES', 41.26, 42.5, PALE, 60)}
      {label('CHILDREN WHO LIED', 42.56, 45.0, RED, 64)}
      {label('IT WAS ME!', 47.79, 48.85, AMBER, 72)}
      {label('THE DRIPPING STOPPED', 48.87, 50.6, PALE, 60)}
      {label('WET, MUDDY FOOTPRINTS', 52.1, 54.45, PALE, 60, 200)}
      {label('BACK TO THE CUPBOARD', 54.5, 56.7, RED, 60, 200)}

      <Sequence from={F(20.22)} durationInFrames={F(6.2)}>
        <PauseCard title="PAUSE" subtitle="you told one small lie, and something under the stairs heard it. do you confess?" durSec={6.2} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>RAWHEAD & BLOODY BONES</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>ENGLISH FOLKLORE</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        from English folklore · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale58Rawhead;
