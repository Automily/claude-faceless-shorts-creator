import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #57: "Yuki-onna" (Hearn, Kwaidan 1904; Minokichi POV)
// Retention rules v2: bright snowfield + woman in white over the frozen old man at frame 0, danger in line 1, pause at 20.8s, 63.2s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale57YukiOnna',
  durationInSeconds: 63.2,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const NIGHT = '#08070a';
const ICE = '#9fd8ff';

const S = {
  hook: [0, 7.1],
  setup: [7.1, 13.6],
  spare: [13.6, 20.5],
  pause: [20.5, 26.2],
  wife: [26.2, 33.0],
  age: [33.0, 38.0],
  tell: [38.0, 43.6],
  reveal: [43.6, 49.6],
  end: [49.6, 57.0],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// falling snow
const Snow: React.FC<{ f: number; n?: number; speed?: number; wind?: number; op?: number }> = ({ f, n = 60, speed = 3, wind = 1.5, op = 0.9 }) => (
  <g opacity={op}>
    {Array.from({ length: n }, (_, i) => {
      const sx = (i * 197) % 1080;
      const sy = (i * 331) % 1350;
      const y = (sy + f * speed * (0.6 + (i % 5) * 0.15)) % 1350;
      const x = (sx + f * wind * (0.5 + (i % 3) * 0.3) + Math.sin(f * 0.05 + i) * 20 + 1080) % 1080;
      return <circle key={i} cx={x} cy={y} r={3 + (i % 4) * 1.5} fill="#ffffff" />;
    })}
  </g>
);

// the snow woman, kneeling, leaning left, breath streaming out
const YukiWoman: React.FC<{ x: number; y: number; s?: number; f: number; breath?: number }> = ({ x, y, s = 1, f, breath = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 200 Q -140 40 -60 -60 L 60 -60 Q 150 60 150 200 Z" fill="#f8fbff" stroke="#7fa6cc" strokeWidth={5} />
    <path d="M -20 -60 L 10 60 L 40 -60" stroke="#c8dcf0" strokeWidth={6} fill="none" />
    {/* long black hair */}
    <path d="M -70 -150 Q -20 -230 50 -170 Q 90 -60 110 120 L 60 40 Q 50 -80 0 -110 Z" fill="#0c0c14" />
    <ellipse cx={-10} cy={-130} rx={52} ry={62} fill="#f4f8ff" stroke="#7fa6cc" strokeWidth={4} />
    <path d="M -60 -160 Q -10 -215 55 -165 L 40 -140 Q -10 -175 -55 -135 Z" fill="#0c0c14" />
    <path d="M -38 -132 Q -30 -126 -22 -132" stroke="#1a2a3a" strokeWidth={4} fill="none" />
    <path d="M 2 -132 Q 10 -126 18 -132" stroke="#1a2a3a" strokeWidth={4} fill="none" />
    <ellipse cx={-28} cy={-98} rx={9} ry={5} fill="#5a8ac8" />
    {/* breath */}
    <g opacity={breath}>
      {[0, 1, 2, 3, 4].map((i) => {
        const p = ((f * 0.02 + i * 0.2) % 1);
        return <circle key={i} cx={-40 - p * 260} cy={-95 + p * 140} r={16 + p * 40} fill={ICE} opacity={0.55 * (1 - p)} />;
      })}
    </g>
  </g>
);

// old man lying on his back
const Sleeper: React.FC<{ x: number; y: number; s?: number; frost?: number }> = ({ x, y, s = 1, frost = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-20} width={400} height={60} rx={20} fill="#6a5a3a" />
    <ellipse cx={20} cy={-30} rx={170} ry={44} fill={frost > 0.5 ? '#a8c8e8' : '#5a4a6a'} />
    <circle cx={-170} cy={-40} r={44} fill={frost > 0.5 ? '#cfe6ff' : '#d8b898'} />
    <path d="M -200 -60 Q -170 -90 -140 -60" stroke="#e8e8e8" strokeWidth={10} fill="none" />
    <rect x={-210} y={-90} width={420} height={140} fill={ICE} opacity={0.35 * frost} />
  </g>
);

const Hut: React.FC<{ x: number; y: number; s?: number; snow?: number }> = ({ x, y, s = 1, snow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-110} width={300} height={200} fill="#5a3e24" />
    <path d="M -190 -100 L 0 -230 L 190 -100 Z" fill="#3a2a1a" />
    <path d="M -195 -98 L 0 -236 L 195 -98 L 160 -98 L 0 -205 L -160 -98 Z" fill="#ffffff" opacity={snow} />
    <rect x={-40} y={-10} width={80} height={100} fill="#1a120c" />
  </g>
);

// O-Yuki as a young wife (human form)
const Wife: React.FC<{ x: number; y: number; s?: number; hair?: string; face?: string }> = ({ x, y, s = 1, hair = '#0c0c14', face = '#f0e8e0' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 260 L -60 0 Q 0 -30 60 0 L 80 260 Z" fill="#8a4a5a" />
    <rect x={-62} y={90} width={124} height={30} fill="#d8b860" />
    <ellipse cx={0} cy={-50} rx={46} ry={54} fill={face} />
    <path d="M -50 -60 Q 0 -130 50 -60 Q 40 -100 0 -105 Q -40 -100 -50 -60 Z" fill={hair} />
    <circle cx={0} cy={-112} r={26} fill={hair} />
    <path d="M -22 -52 Q -16 -48 -10 -52" stroke="#2a1a1a" strokeWidth={4} fill="none" />
    <path d="M 10 -52 Q 16 -48 22 -52" stroke="#2a1a1a" strokeWidth={4} fill="none" />
    <ellipse cx={0} cy={-22} rx={7} ry={4} fill="#b84a5a" />
  </g>
);

// =============================================================================
const Tale57YukiOnna: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(57.0), F(57.3));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.15 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.6), F(3.2)), prog(f, F(60.0), F(61.0)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const flick = 0.85 + 0.15 * Math.sin(f * 0.4) * Math.sin(f * 0.13);
  const frost = Math.max(loopState, prog(f, F(3.6), F(4.6)));
  const lean = prog(f, F(13.6), F(15.0));
  const eyesGlow = prog(f, F(17.3), F(17.8));
  const pauseDim = prog(f, F(20.8), F(21.2)) * (1 - prog(f, F(25.9), F(26.2)));
  const kids = (i: number) => prog(f, F(30.44) + i * 3, F(30.44) + i * 3 + 5);
  const old = prog(f, F(33.6), F(35.0));
  const told = prog(f, F(41.15), F(41.6));
  const rise = prog(f, F(44.0), F(44.8));
  const storm = prog(f, F(45.5), F(46.2));
  const melt = prog(f, F(52.9), F(55.8));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright snowfield, the woman in white over my frozen master */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#7f9cc4" />
          <rect width={1080} height={600} fill="#a9c1e0" opacity={0.6} />
          <path d="M 0 760 Q 200 700 420 740 T 1080 720 L 1080 1350 L 0 1350 Z" fill="#eef3fa" />
          <path d="M 0 700 L 120 520 L 240 700 Z M 820 700 L 960 480 L 1080 700 Z" fill="#5a7a9a" />
          <Hut x={860} y={760} s={0.9} />
          <Sleeper x={300} y={990} s={1.05} frost={frost} />
          <YukiWoman x={610} y={850} s={1.1} f={f} />
          <Snow f={f} n={70} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: two woodcutters inside the ferryman's hut, storm at the door */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#2a1e14" />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 180} y={0} width={8} height={1350} fill="#1a120c" />)}
          <rect x={700} y={520} width={260} height={560} fill="#cfdcec" />
          <g transform="translate(700 520)"><svg width={260} height={560}><Snow f={f} n={30} speed={5} wind={6} /></svg></g>
          <rect x={700} y={520} width={260} height={560} fill="none" stroke="#3a2a1a" strokeWidth={14} />
          <rect x={0} y={1080} width={1080} height={270} fill="#3a2a1a" />
          <circle cx={360} cy={1060} r={30} fill="#5a3a2a" />
          <path d="M 330 1080 L 390 1080 L 360 1050 Z" fill="#7a3a2a" opacity={0.4 * flick} />
          <Sleeper x={260} y={1040} s={0.75} />
          {/* young me, sitting awake */}
          <g transform="translate(560 900)">
            <path d="M -70 180 L -50 0 Q 0 -20 50 0 L 70 180 Z" fill="#4a5a3a" />
            <circle cx={0} cy={-46} r={44} fill="#d8b898" />
            <path d="M -44 -60 Q 0 -110 44 -60 Q 0 -80 -44 -60 Z" fill="#1a1a1a" />
            <circle cx={-14} cy={-48} r={5} fill="#111" />
            <circle cx={14} cy={-48} r={5} fill="#111" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SPARE + PAUSE: her face close to mine, the warning */}
        <g opacity={Math.max(sceneOp(f, S.spare), sceneOp(f, S.pause))}>
          <rect width={1080} height={1350} fill="#0e1626" />
          <Snow f={f} n={40} speed={2} wind={2} op={0.5} />
          <g transform={`translate(540 ${880 - 60 * lean}) scale(${1.7 + 0.3 * lean})`}>
            <path d="M -170 220 Q -150 -60 -110 -170 Q 0 -260 110 -170 Q 150 -60 170 220 Z" fill="#0c0c14" />
            <ellipse cx={0} cy={-40} rx={100} ry={128} fill="#f4f8ff" stroke="#7fa6cc" strokeWidth={4} />
            <path d="M -110 -110 Q 0 -230 110 -110 L 90 -70 Q 0 -160 -90 -70 Z" fill="#0c0c14" />
            <ellipse cx={-38} cy={-40} rx={22} ry={eyesGlow > 0 ? 12 : 4} fill={eyesGlow > 0 ? ICE : '#1a2a3a'} />
            <ellipse cx={38} cy={-40} rx={22} ry={eyesGlow > 0 ? 12 : 4} fill={eyesGlow > 0 ? ICE : '#1a2a3a'} />
            <circle cx={-38} cy={-40} r={6 * eyesGlow} fill="#ffffff" />
            <circle cx={38} cy={-40} r={6 * eyesGlow} fill="#ffffff" />
            <path d="M -24 40 Q 0 52 24 40" stroke="#3a6aa8" strokeWidth={8} fill="none" />
            {[0, 1, 2].map((i) => {
              const p = ((f * 0.02 + i * 0.33) % 1);
              return <circle key={i} cx={0} cy={60 + p * 120} r={14 + p * 40} fill={ICE} opacity={0.4 * (1 - p)} />;
            })}
          </g>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* WIFE: a pale girl on the winter road; then ten children */}
        <g opacity={sceneOp(f, S.wife)}>
          <rect width={1080} height={1350} fill="#c8a8a0" />
          <rect width={1080} height={500} fill="#e8c8b0" opacity={0.7} />
          <path d="M 0 860 Q 300 820 540 850 T 1080 830 L 1080 1350 L 0 1350 Z" fill="#e8eef6" />
          <path d="M 420 1350 Q 500 1000 540 860 L 600 860 Q 620 1000 720 1350 Z" fill="#cfd8e4" />
          <g opacity={1 - kids(0) * 0.0}>
            <Wife x={360} y={780} s={1.0} face="#f8f4f4" />
            <g transform="translate(680 780)">
              <path d="M -70 260 L -50 0 Q 0 -20 50 0 L 70 260 Z" fill="#4a5a3a" />
              <circle cx={0} cy={-46} r={46} fill="#d8b898" />
              <path d="M -46 -60 Q 0 -112 46 -60 Q 0 -82 -46 -60 Z" fill="#1a1a1a" />
            </g>
          </g>
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i} opacity={kids(i)} transform={`translate(${130 + i * 92} ${1210 - (i % 2) * 30})`}>
              <path d="M -26 90 L -20 0 Q 0 -8 20 0 L 26 90 Z" fill={['#8a4a5a', '#4a5a7a', '#6a7a3a'][i % 3]} />
              <circle cx={0} cy={-20} r={22} fill="#e8d0b8" />
              <path d="M -22 -26 Q 0 -54 22 -26 Z" fill="#1a1a1a" />
            </g>
          ))}
          <Snow f={f} n={30} speed={1.5} wind={0.5} op={0.7} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* AGE: the village women grow old; O-Yuki does not */}
        <g opacity={sceneOp(f, S.age)}>
          <rect width={1080} height={1350} fill="#3a2e28" />
          <rect x={0} y={1120} width={1080} height={230} fill="#5a4630" />
          {[150, 330, 750, 930].map((x, i) => (
            <g key={x} transform={`translate(${x} ${880 + old * 30}) rotate(${(i < 2 ? 1 : -1) * old * 6})`}>
              <Wife x={0} y={0} s={0.8} hair={old > 0.5 ? '#c8c8c8' : '#1a1a1a'} face={old > 0.5 ? '#c8a888' : '#e0c8b0'} />
            </g>
          ))}
          <circle cx={540} cy={820} r={200} fill="#ffffff" opacity={0.08 + 0.06 * old} />
          <Wife x={540} y={840} s={1.0} face="#f8f4f4" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* TELL: by the paper lamp, her face so white */}
        <g opacity={sceneOp(f, S.tell)}>
          <rect width={1080} height={1350} fill="#1e140c" />
          <circle cx={780} cy={720} r={420} fill={AMBER} opacity={0.12 * flick} />
          <rect x={720} y={620} width={120} height={170} rx={30} fill="#ffe0a0" opacity={0.85 * flick} />
          <rect x={770} y={790} width={20} height={300} fill="#3a2a1a" />
          <rect x={0} y={1100} width={1080} height={250} fill="#3a2a1a" />
          <Wife x={420} y={860} s={1.15} face="#ffffff" />
          <path d="M 380 960 L 480 1000" stroke="#d8c8a8" strokeWidth={6} />
          <g transform="translate(140 920)">
            <path d="M -60 200 L -50 0 Q 0 -20 50 0 L 60 200 Z" fill="#4a5a3a" />
            <circle cx={0} cy={-46} r={44} fill="#d8b898" />
            <path d="M -44 -60 Q 0 -110 44 -60 Q 0 -80 -44 -60 Z" fill="#5a5a5a" />
            <ellipse cx={22} cy={-18} rx={12} ry={8 * told} fill="#2a1a1a" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* REVEAL: she rises; the room fills with blizzard */}
        <g opacity={sceneOp(f, S.reveal)}>
          <rect width={1080} height={1350} fill="#1e140c" />
          <rect width={1080} height={1350} fill="#24405e" opacity={storm} />
          <rect x={0} y={1100} width={1080} height={250} fill="#3a2a1a" />
          <rect x={0} y={1090} width={1080} height={30} fill="#ffffff" opacity={0.8 * storm} />
          <g opacity={1 - storm}><Wife x={540} y={900 - 120 * rise} s={1.2 + 0.2 * rise} face="#ffffff" /></g>
          <g opacity={storm}>
            <path d={`M 400 440 Q ${300 + Math.sin(f * 0.3) * 40} 700 ${180 + Math.sin(f * 0.25) * 60} 1000 L 540 700 Z`} fill="#0c0c14" />
            <path d={`M 680 440 Q ${780 - Math.sin(f * 0.3) * 40} 700 ${900 - Math.sin(f * 0.25) * 60} 1000 L 540 700 Z`} fill="#0c0c14" />
            <YukiWoman x={560} y={860} s={1.6} f={f} breath={0} />
            <ellipse cx={518} cy={652} rx={14} ry={8} fill={ICE} />
            <ellipse cx={582} cy={652} rx={14} ry={8} fill={ICE} />
          </g>
          <Snow f={f} n={80} speed={8} wind={9} op={storm} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: she melts into white mist and rises through the smoke hole */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#1a1410" />
          <path d="M 0 400 L 540 140 L 1080 400 Z" fill="#2a1e14" />
          <rect x={490} y={150} width={100} height={60} fill="#9ab4d4" />
          <rect x={0} y={1100} width={1080} height={250} fill="#3a2a1a" />
          {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={180 + i * 180} cy={1150} rx={70} ry={26} fill="#4a5a7a" />)}
          <g opacity={1 - melt}><YukiWoman x={560} y={880} s={1.3} f={f} breath={0} /></g>
          {Array.from({ length: 9 }, (_, i) => {
            const p = Math.max(0, Math.min(1, melt * 1.3 - i * 0.04));
            return <ellipse key={i} cx={540 + Math.sin(i * 1.7 + f * 0.05) * (120 - 100 * p)} cy={900 - p * 720 - i * 20} rx={90 - p * 40} ry={60 - p * 20} fill="#f4f8ff" opacity={0.6 * melt * (1 - p * 0.6)} />;
          })}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(3.43), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#0e2a4a', textShadow: '0 0 18px rgba(255,255,255,0.95)' }}>HER BREATH TURNED HIM TO ICE</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(5.29), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#c0141a', textShadow: '0 0 18px rgba(255,255,255,0.9)' }}>THEN SHE LOOKED AT ME</div>
        </>
      ) : null}

      {/* labels */}
      {label('I WAS EIGHTEEN', 7.45, 10.5, PALE, 66)}
      {label('TRAPPED BY A BLIZZARD', 10.6, 13.5, ICE, 60)}
      {label("I'LL SPARE YOU", 15.7, 17.2, ICE, 66)}
      {label('TELL ANYONE, AND I WILL KILL YOU', 17.28, 20.5, RED, 48)}
      {label('O-YUKI', 28.76, 30.4, PALE, 72)}
      {label('TEN CHILDREN', 31.32, 32.9, AMBER, 66)}
      {label('THE VILLAGE GREW OLD', 33.31, 35.2, PALE, 60)}
      {label('SHE NEVER AGED A DAY', 35.25, 37.9, ICE, 60)}
      {label('SO WHITE IN THE LAMPLIGHT', 39.44, 41.1, AMBER, 54)}
      {label('I TOLD HER', 41.15, 43.5, RED, 66)}
      {label('THAT WAS ME!', 45.54, 46.7, RED, 72)}
      {label('YOU SPOKE', 46.77, 49.5, ICE, 66)}
      {label('FOR OUR CHILDREN', 49.97, 52.7, AMBER, 62)}
      {label('WHITE MIST', 53.86, 54.9, PALE, 66, 420)}
      {label('THROUGH THE SMOKE HOLE', 54.93, 56.9, ICE, 56, 420)}

      <Sequence from={F(20.8)} durationInFrames={F(5.3)}>
        <PauseCard title="PAUSE" subtitle="you've kept a secret your whole life. would you tell the person you love?" durSec={5.3} accent={ICE} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${ICE}` }}>YUKI-ONNA</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: ICE, letterSpacing: 8 }}>JAPANESE FOLKLORE</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={ICE} />
      <ProgressBar color={ICE} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        after Lafcadio Hearn's Kwaidan (1904) · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale57YukiOnna;
