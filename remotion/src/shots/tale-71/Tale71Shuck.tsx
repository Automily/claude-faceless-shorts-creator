import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #71: Black Shuck (East Anglian legend, Bungay 1577, parishioner POV)
// Retention rules v2: bright Suffolk fields + flint church at frame 0, danger in line 1, pause at 21.97s, 64.7s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale71Shuck',
  durationInSeconds: 64.7,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff3a2a';
const EMBER = '#ff7a2a';
const PALE = '#eef0f4';
const NIGHT = '#08070a';

const S = {
  hook: [0, 8.2],
  setup: [8.2, 15.0],
  odd: [15.0, 28.6],
  dog: [28.6, 37.6],
  next: [37.6, 45.6],
  claw: [45.6, 51.7],
  end: [51.7, 58.7],
  loop: [58.7, 64.7],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// big black dog, facing right; eyes glow
const Dog: React.FC<{ x: number; y: number; s?: number; f: number; run?: boolean; eyes?: number; flip?: boolean }> = ({ x, y, s = 1, f, run = false, eyes = 1, flip = false }) => {
  const g = run ? Math.sin(f * 0.6) * 18 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={0} rx={130} ry={56} fill="#050406" />
      <rect x={-110} y={20} width={26} height={90} rx={10} fill="#050406" transform={`rotate(${g} -97 20)`} />
      <rect x={-70} y={20} width={26} height={90} rx={10} fill="#050406" transform={`rotate(${-g} -57 20)`} />
      <rect x={60} y={20} width={26} height={90} rx={10} fill="#050406" transform={`rotate(${-g} 73 20)`} />
      <rect x={95} y={20} width={26} height={90} rx={10} fill="#050406" transform={`rotate(${g} 108 20)`} />
      <path d="M -125 -20 Q -200 -60 -190 -110" stroke="#050406" strokeWidth={22} fill="none" strokeLinecap="round" />
      <ellipse cx={150} cy={-40} rx={64} ry={50} fill="#050406" />
      <path d="M 190 -40 L 250 -24 L 246 0 L 190 -6 Z" fill="#050406" />
      <path d="M 120 -80 L 130 -130 L 150 -84 Z" fill="#050406" />
      <path d="M 160 -84 L 176 -132 L 186 -80 Z" fill="#050406" />
      <circle cx={180} cy={-50} r={11} fill={RED} opacity={eyes} />
      <circle cx={180} cy={-50} r={32} fill={EMBER} opacity={eyes * 0.3} />
    </g>
  );
};

const Church: React.FC<{ x: number; y: number; s?: number; c?: string; door?: string }> = ({ x, y, s = 1, c = '#8a8a8e', door = '#3a2a1a' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={0} y={-340} width={150} height={340} fill={c} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 40} y={-370} width={26} height={30} fill={c} />)}
    <rect x={150} y={-200} width={360} height={200} fill={c} />
    <path d="M 140 -200 L 330 -300 L 520 -200 Z" fill="#5a5a60" />
    <path d="M 290 0 L 290 -100 Q 330 -150 370 -100 L 370 0 Z" fill={door} />
    {[0, 1].map((i) => <path key={i} d={`M ${190 + i * 230} -60 L ${190 + i * 230} -130 Q ${210 + i * 230} -160 ${230 + i * 230} -130 L ${230 + i * 230} -60 Z`} fill="#2a3040" />)}
    <path d="M 55 -260 L 55 -300 Q 75 -326 95 -300 L 95 -260 Z" fill="#2a3040" />
  </g>
);

// =============================================================================
const Tale71Shuck: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(62.6), F(62.9));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8.25 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(62.7), F(63.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 200) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const flash = (at: number) => (t > at && t < at + 0.25 ? 1 - (t - at) / 0.25 : 0);
  const lightning = Math.max(flash(16.2), flash(19.9), flash(33.4), flash(39.5));
  const pauseDim = prog(f, F(21.97), F(22.25)) * (1 - prog(f, F(28.3), F(28.6)));
  const candles = 1 - prog(f, F(17.9), F(18.3));
  const doors = prog(f, F(19.95), F(20.3));
  const aisle = prog(f, F(29.7), F(36.6));
  const fell = prog(f, F(35.5), F(36.0));
  const away = prog(f, F(38.4), F(44.4));
  const paws = prog(f, F(55.4), F(56.0));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright Suffolk summer, flint church, black dog at the door */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#a8d4ff" />
          <circle cx={880} cy={420} r={56} fill="#fff6c0" />
          <path d="M 0 860 Q 540 780 1080 860 L 1080 1350 L 0 1350 Z" fill="#e0c060" />
          <path d="M 0 960 Q 540 900 1080 980 L 1080 1350 L 0 1350 Z" fill="#c8a848" />
          <Church x={190} y={960} s={1.2} />
          <Dog x={430} y={1030} s={0.42} f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the lonely road at dusk, the dog far off */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#c88a6a" />
          <rect width={1080} height={600} fill="#8a5a6a" />
          <path d="M 0 820 Q 540 760 1080 820 L 1080 1350 L 0 1350 Z" fill="#3a3a2a" />
          <path d="M 470 800 L 610 800 L 900 1350 L 180 1350 Z" fill="#6a5a4a" />
          {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={80 + i * 190} cy={790} rx={110} ry={50} fill="#2a2a1e" />)}
          <Dog x={545} y={860} s={0.22 + prog(f, F(11.0), F(14.6)) * 0.12} f={f} eyes={prog(f, F(11.7), F(12.1))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: inside the church in the storm, candles die, doors burst open */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#14121a" />
          <path d="M 340 1000 L 340 420 Q 540 240 740 420 L 740 1000 Z" fill={`rgba(${200 * doors},${200 * doors},${230 * doors},1)`} />
          <path d="M 340 1000 L 340 420 Q 440 330 540 300 L 540 1000 Z" fill="#3a2a1a" transform={`translate(340 0) scale(${1 - doors * 0.85} 1) translate(-340 0)`} />
          <path d="M 740 1000 L 740 420 Q 640 330 540 300 L 540 1000 Z" fill="#3a2a1a" transform={`translate(740 0) scale(${1 - doors * 0.85} 1) translate(-740 0)`} />
          {doors > 0.5 ? <Dog x={540} y={940} s={0.5} f={f} eyes={1} /> : null}
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={40} y={1060 + i * 70} width={400} height={40} fill="#2a1e14" />
              <rect x={640} y={1060 + i * 70} width={400} height={40} fill="#2a1e14" />
            </g>
          ))}
          {[160, 920].map((cx) => (
            <g key={cx} transform={`translate(${cx} 900)`}>
              <rect x={-14} y={0} width={28} height={110} fill="#efe6d0" />
              <ellipse cx={0} cy={-18} rx={12 * candles} ry={24 * candles} fill="#ffcc66" />
              <circle cx={0} cy={-18} r={70} fill="#ffcc66" opacity={0.12 * candles} />
            </g>
          ))}
          <rect width={1080} height={1350} fill="#dfe6ff" opacity={lightning * 0.5} />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* DOG: down the aisle toward us, eyes burning; two fall */}
        <g opacity={sceneOp(f, S.dog)}>
          <rect width={1080} height={1350} fill="#0e0c12" />
          <path d="M 440 500 L 640 500 L 980 1350 L 100 1350 Z" fill="#2a2228" />
          {Array.from({ length: 6 }).map((_, i) => {
            const k = i / 6;
            const yy = 540 + k * k * 760;
            const w = 120 + k * 300;
            return (
              <g key={i}>
                <rect x={440 - w - k * 140} y={yy} width={w} height={20 + k * 40} fill="#2a1e14" />
                <rect x={640 + k * 140} y={yy} width={w} height={20 + k * 40} fill="#2a1e14" />
              </g>
            );
          })}
          <g opacity={1 - fell}>
            <ellipse cx={250} cy={1000} rx={40} ry={60} fill="#4a4050" />
            <ellipse cx={830} cy={1080} rx={44} ry={64} fill="#4a4050" />
          </g>
          <g opacity={fell}>
            <ellipse cx={250} cy={1060} rx={70} ry={26} fill="#4a4050" />
            <ellipse cx={830} cy={1140} rx={74} ry={28} fill="#4a4050" />
          </g>
          <g transform={`translate(540 ${560 + aisle * 560}) scale(${0.25 + aisle * 1.1})`}>
            <ellipse cx={0} cy={0} rx={110} ry={90} fill="#050406" />
            <ellipse cx={0} cy={-90} rx={80} ry={70} fill="#050406" />
            <path d="M -60 -130 L -70 -200 L -30 -140 Z M 60 -130 L 70 -200 L 30 -140 Z" fill="#050406" />
            <circle cx={-28} cy={-96} r={12} fill={RED} />
            <circle cx={28} cy={-96} r={12} fill={RED} />
            <circle cx={-28} cy={-96} r={36} fill={EMBER} opacity={0.3} />
            <circle cx={28} cy={-96} r={36} fill={EMBER} opacity={0.3} />
          </g>
          <rect width={1080} height={1350} fill="#dfe6ff" opacity={lightning * 0.4} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* NEXT: rain over the fields, the dog running toward a distant church */}
        <g opacity={sceneOp(f, S.next)}>
          <rect width={1080} height={1350} fill="#2a3040" />
          <path d="M 0 860 Q 540 800 1080 860 L 1080 1350 L 0 1350 Z" fill="#2a3424" />
          <Church x={720} y={870} s={0.45} c="#4a4a50" />
          <Dog x={200 + away * 520} y={1100 - away * 220} s={0.5 - away * 0.35} f={f} run />
          {Array.from({ length: 60 }).map((_, i) => {
            const x = (i * 97) % 1080;
            const y = ((f * 30 + i * 131) % 1350);
            return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 40} stroke="#9ab0d0" strokeWidth={3} opacity={0.5} />;
          })}
          <rect width={1080} height={1350} fill="#dfe6ff" opacity={lightning * 0.4} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CLAW: the north door at Blythburgh, scorch marks like claws */}
        <g opacity={sceneOp(f, S.claw)}>
          <rect width={1080} height={1350} fill="#6a6a70" />
          <path d="M 240 1350 L 240 520 Q 540 280 840 520 L 840 1350 Z" fill="#6a4a2a" stroke="#3a2a1a" strokeWidth={14} />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={300 + i * 120} x2={300 + i * 120} y1={480} y2={1350} stroke="#4a3220" strokeWidth={6} />)}
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M ${430 + i * 60} ${700 + i * 10} Q ${450 + i * 60} ${860} ${420 + i * 60} ${1060 - i * 10}`} stroke="#14100c" strokeWidth={22} fill="none" strokeLinecap="round" opacity={prog(f, F(49.2) + i * 4, F(49.6) + i * 4)} />
          ))}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: old now, the lonely road at night, a lantern; eyes in the dark behind */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#06070c" />
          <path d="M 470 700 L 610 700 L 900 1350 L 180 1350 Z" fill="#14141a" />
          <g transform="translate(560 1060)">
            <path d="M -40 0 L -50 220 L 50 220 L 40 0 Z" fill="#2a2a34" />
            <circle cx={0} cy={-30} r={34} fill="#3a3a44" />
            <line x1={50} y1={40} x2={90} y2={110} stroke="#3a3a44" strokeWidth={10} />
            <rect x={78} y={110} width={30} height={40} fill="#ffcc66" />
            <circle cx={93} cy={130} r={120} fill="#ffcc66" opacity={0.12} />
          </g>
          <g opacity={paws}>
            <circle cx={500} cy={760} r={9} fill={RED} />
            <circle cx={540} cy={760} r={9} fill={RED} />
            <circle cx={500} cy={760} r={28} fill={EMBER} opacity={0.3} />
            <circle cx={540} cy={760} r={28} fill={EMBER} opacity={0.3} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: walking on, not looking back; dawn begins */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <rect width={1080} height={1350} fill="#14141c" />
          <rect width={1080} height={1350} fill="#c88a6a" opacity={prog(f, F(60.0), F(62.5)) * 0.8} />
          <path d="M 470 700 L 610 700 L 900 1350 L 180 1350 Z" fill="#2a2420" />
          <g transform="translate(560 1100) scale(0.9)">
            <path d="M -40 0 L -50 220 L 50 220 L 40 0 Z" fill="#2a2a34" />
            <circle cx={0} cy={-30} r={34} fill="#3a3a44" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(1.98), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>A BLACK DOG IN OUR CHURCH</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(5.92), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>PEOPLE FELL WHERE IT PASSED</div>
        </>
      ) : null}

      {/* labels */}
      {label('BLACK SHUCK', 9.74, 12.9, PALE, 70, 200)}
      {label('AND DEATH FOLLOWS', 13.16, 14.9, RED, 60, 200)}
      {label('THUNDER', 16.22, 19.5, PALE, 66, 160)}
      {label('THE DOORS BURST OPEN', 19.61, 21.9, RED, 58, 160)}
      {label('HUGE AND BLACK', 31.08, 34.2, PALE, 62, 200)}
      {label('TWO FELL DEAD', 34.33, 37.5, RED, 66, 200)}
      {label('INTO THE RAIN', 38.47, 42.3, PALE, 62, 200)}
      {label('IT STRUCK AT BLYTHBURGH TOO', 42.45, 45.5, RED, 50, 200)}
      {label('THE NORTH DOOR', 47.88, 49.9, PALE, 62, 150)}
      {label('LIKE CLAWS', 50.05, 51.6, RED, 70, 150)}
      {label('PAWS BEHIND ME', 55.49, 57.1, PALE, 62, 200)}
      {label('HEAVY. PATIENT.', 57.22, 58.6, RED, 62, 200)}
      {label('NEVER LOOK BACK', 61.54, 62.6, RED, 66, 200)}

      <Sequence from={F(21.97)} durationInFrames={F(6.3)}>
        <PauseCard title="PAUSE" subtitle="a dog with burning eyes stands in the doorway. do you run, or hide under the pew?" durSec={6.3} accent={EMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 76, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>BLACK SHUCK</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: EMBER, letterSpacing: 8 }}>SUFFOLK, 1577</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={EMBER} />
      <ProgressBar color={EMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        from English folklore · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale71Shuck;
