import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #46: "Lost Hearts" (M.R. James, 1895; Stephen POV)
// Retention rules v2: bright daylight garden + two pale children at frame 0, danger in line 1, pause at 22.07s, 65.4s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale46Hearts',
  durationInSeconds: 65.4,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff5a4a';
const PALE = '#eef0f4';
const GHOST = '#c8ccd4';
const NIGHT = '#08070a';

const S = {
  hook: [0, 8.05],
  setup: [8.05, 14.25],
  bath: [14.25, 21.9],
  pause: [21.9, 28.3],
  told: [28.3, 33.6],
  window: [33.6, 39.35],
  invite: [39.35, 43.95],
  study: [43.95, 49.85],
  end: [49.85, 58.4],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// a ghost child: grey, thin, with a dark wound over the heart
const Child: React.FC<{ x: number; y: number; s?: number; girl?: boolean; op?: number; f: number; nails?: number }> = ({ x, y, s = 1, girl = false, op = 1, f, nails = 0 }) => (
  <g transform={`translate(${x} ${y + Math.sin(f * 0.06 + x) * 4}) scale(${s})`} opacity={op}>
    {girl ? <path d="M -60 -10 L 60 -10 L 80 200 L -80 200 Z" fill={GHOST} /> : <rect x={-50} y={-10} width={100} height={170} rx={20} fill={GHOST} />}
    {!girl ? (
      <>
        <rect x={-46} y={150} width={34} height={110} fill={GHOST} />
        <rect x={12} y={150} width={34} height={110} fill={GHOST} />
      </>
    ) : (
      <>
        <rect x={-36} y={200} width={22} height={60} fill={GHOST} />
        <rect x={14} y={200} width={22} height={60} fill={GHOST} />
      </>
    )}
    <rect x={-80} y={0} width={26} height={130} rx={12} fill={GHOST} />
    <rect x={54} y={0} width={26} height={130} rx={12} fill={GHOST} />
    {nails > 0 ? (
      <g opacity={nails}>
        {[-78, -72, -66, -60].map((nx) => <line key={nx} x1={nx} y1={130} x2={nx - 6} y2={170} stroke="#e8e4d8" strokeWidth={3} />)}
        {[56, 62, 68, 74].map((nx) => <line key={nx} x1={nx} y1={130} x2={nx + 6} y2={170} stroke="#e8e4d8" strokeWidth={3} />)}
      </g>
    ) : null}
    <ellipse cx={-16} cy={50} rx={22} ry={26} fill="#2a0a0c" />
    <circle cx={0} cy={-56} r={44} fill={GHOST} />
    {girl ? <path d="M -46 -60 Q -50 20 -30 30 L -36 -70 Z M 46 -60 Q 50 20 30 30 L 36 -70 Z" fill="#8a8e96" /> : <path d="M -44 -70 Q 0 -110 44 -70 Q 0 -90 -44 -70 Z" fill="#6a6e76" />}
    <ellipse cx={-14} cy={-58} rx={8} ry={10} fill="#1a1a20" />
    <ellipse cx={14} cy={-58} rx={8} ry={10} fill="#1a1a20" />
  </g>
);

// =============================================================================
const Tale46Hearts: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(58.4), F(58.7));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8.1 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.0), F(3.6)), prog(f, F(62.8), F(63.8)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(22.07), F(22.5)) * (1 - prog(f, F(27.7), F(28.1)));
  const boyIn = prog(f, F(34.1), F(34.8));
  const nails = prog(f, F(35.9), F(36.4));
  const hole = prog(f, F(37.0), F(37.5));
  const doorOpen = EASE(prog(f, F(44.1), F(45.0)));
  const reveal = prog(f, F(47.9), F(48.4));
  const ghostsIn = prog(f, F(56.0), F(56.8));
  const flick = 0.85 + 0.15 * Math.sin(f * 0.4) * Math.sin(f * 0.13);

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="day" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9cc4ee" />
            <stop offset="100%" stopColor="#e8f0f6" />
          </linearGradient>
        </defs>

        {/* HOOK / LOOP: bright garden in front of the hall, two pale children on the lawn */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="url(#day)" />
          <rect x={120} y={380} width={840} height={420} fill="#b8b0a4" />
          <polygon points="120,380 540,250 960,380" fill="#8a8278" />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={170 + i * 130} y={450} width={70} height={110} fill="#5a6478" />)}
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={170 + i * 130} y={620} width={70} height={110} fill="#5a6478" />)}
          <rect x={0} y={800} width={1080} height={550} fill="#7ab05a" />
          <circle cx={100} cy={820} r={110} fill="#4a8a3a" />
          <circle cx={990} cy={830} r={120} fill="#4a8a3a" />
          <Child x={420} y={880} s={0.8} girl f={f} />
          <Child x={680} y={872} s={0.84} f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: Mr Abney in his study, asking my birthday */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#1e140c" />
          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              <rect x={60} y={300 + r * 150} width={960} height={14} fill="#3a2a1a" />
              {Array.from({ length: 22 }, (_, i) => <rect key={i} x={70 + i * 43} y={220 + r * 150} width={34} height={80} fill={['#5a2a22', '#2a3a4a', '#4a4a2a', '#3a2a3a'][(i + r) % 4]} />)}
            </g>
          ))}
          <rect x={0} y={900} width={1080} height={450} fill="#160e08" />
          <path d="M 400 1250 L 420 980 Q 540 900 660 980 L 680 1250 Z" fill="#2a2a30" />
          <circle cx={540} cy={920} r={70} fill="#c8b8a0" />
          <path d="M 470 890 Q 540 830 610 890" fill="#e8e8e8" />
          <rect x={760} y={1020} width={30} height={80} fill="#e8dcc0" />
          <path d={`M 775 1020 Q ${765 + 10 * flick} 990 775 970 Q ${785 - 10 * flick} 990 775 1020 Z`} fill={AMBER} />
          <circle cx={775} cy={1000} r={140} fill={AMBER} opacity={0.12 * flick} />
          <g opacity={prog(f, F(10.8), F(11.3))} transform="rotate(-6 300 1040)">
            <rect x={180} y={960} width={240} height={180} fill="#f2e6c0" />
            <text x={300} y={1010} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={30} fill="#5a2a22">MARCH</text>
            <text x={300} y={1100} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={90} fill="#8a1a1a">24</text>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* BATH: through a window, a grey girl lying in the bath */}
        <g opacity={sceneOp(f, S.bath)}>
          <rect width={1080} height={1350} fill="#0a0c14" />
          <rect x={150} y={420} width={780} height={700} fill="#141a26" stroke="#3a3a44" strokeWidth={20} />
          <line x1={540} y1={420} x2={540} y2={1120} stroke="#3a3a44" strokeWidth={14} />
          <line x1={150} y1={770} x2={930} y2={770} stroke="#3a3a44" strokeWidth={14} />
          <path d="M 220 880 L 860 880 Q 860 1060 700 1060 L 380 1060 Q 220 1060 220 880 Z" fill="#8a8e96" />
          <rect x={240} y={880} width={600} height={40} fill="#2a3448" />
          <g opacity={prog(f, F(16.3), F(17.0))}>
            <circle cx={340} cy={880} r={40} fill={GHOST} />
            <rect x={370} y={872} width={330} height={24} rx={12} fill={GHOST} opacity={0.8} />
            <ellipse cx={470} cy={884} rx={50} ry={16} fill="#2a0a0c" opacity={prog(f, F(19.2), F(19.8))} />
            <path d="M 430 870 Q 470 850 510 870" stroke={GHOST} strokeWidth={14} fill="none" opacity={prog(f, F(19.2), F(19.8))} />
          </g>
          
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PAUSE */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect width={1080} height={1350} fill="#0a0c14" />
          <rect x={150} y={420} width={780} height={700} fill="#141a26" stroke="#3a3a44" strokeWidth={20} />
          <path d="M 220 880 L 860 880 Q 860 1060 700 1060 L 380 1060 Q 220 1060 220 880 Z" fill="#6a6e76" />
          <circle cx={340} cy={880} r={40} fill={GHOST} />
          <rect x={370} y={872} width={330} height={24} rx={12} fill={GHOST} opacity={0.8} />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* TOLD: the housekeeper; two who stayed here before */}
        <g opacity={sceneOp(f, S.told)}>
          <rect width={1080} height={1350} fill="#1a120c" />
          <circle cx={540} cy={880} r={260} fill={AMBER} opacity={0.08 * flick} />
          <g opacity={Math.max(0.3, prog(f, F(29.4), F(30.0)))}>
            <rect x={170} y={560} width={300} height={400} fill="#3a2a1c" stroke="#8a6a2a" strokeWidth={10} />
            <Child x={320} y={760} s={0.55} girl f={f} op={0.85} />
            <text x={320} y={1010} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize={34} fill="#c8b8a0">vanished</text>
          </g>
          <g opacity={prog(f, F(32.1), F(32.6))}>
            <rect x={610} y={560} width={300} height={400} fill="#3a2a1c" stroke="#8a6a2a" strokeWidth={10} />
            <Child x={760} y={760} s={0.55} f={f} op={0.85} />
            <text x={760} y={1010} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize={34} fill="#c8b8a0">vanished</text>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* WINDOW: the boy outside my window */}
        <g opacity={sceneOp(f, S.window)}>
          <rect width={1080} height={1350} fill="#06080e" />
          <rect x={200} y={400} width={680} height={820} fill="#0e1424" stroke="#2a2a34" strokeWidth={24} />
          <circle cx={760} cy={500} r={46} fill="#dfe8f5" opacity={0.7} />
          <Child x={540} y={790} s={1.25} f={f} op={boyIn} nails={nails} />
          <ellipse cx={600} cy={860} rx={30} ry={40} fill="#000" opacity={hole * boyIn} />
          <line x1={540} y1={400} x2={540} y2={1220} stroke="#2a2a34" strokeWidth={16} />
          <line x1={200} y1={810} x2={880} y2={810} stroke="#2a2a34" strokeWidth={16} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* INVITE: eleven at night */}
        <g opacity={sceneOp(f, S.invite)}>
          <rect width={1080} height={1350} fill="#100a08" />
          <circle cx={540} cy={760} r={260} fill="#e8dcc0" />
          <circle cx={540} cy={760} r={240} fill="#f2ead8" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <rect key={i} x={540 + Math.sin(a) * 210 - 4} y={760 - Math.cos(a) * 210 - 14} width={8} height={28} fill="#3a2a1a" transform={`rotate(${i * 30} ${540 + Math.sin(a) * 210} ${760 - Math.cos(a) * 210})`} />;
          })}
          <line x1={540} y1={760} x2={540 - 90 * Math.sin(Math.PI / 6)} y2={760 - 90 * Math.cos(Math.PI / 6)} stroke="#1a1008" strokeWidth={16} strokeLinecap="round" />
          <line x1={540} y1={760} x2={540 + 4} y2={580} stroke="#1a1008" strokeWidth={10} strokeLinecap="round" />
          <circle cx={540} cy={760} r={14} fill="#1a1008" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* STUDY: the door open, the chair */}
        <g opacity={sceneOp(f, S.study)}>
          <rect width={1080} height={1350} fill="#0a0806" />
          <rect x={240} y={380} width={600} height={900} fill="#2a1c12" />
          <rect x={260} y={400} width={560} height={880} fill="#1e140c" />
          <g opacity={doorOpen}>
            <circle cx={700} cy={1000} r={240} fill={AMBER} opacity={0.12 * flick} />
            <path d="M 440 1260 L 460 960 Q 540 900 620 960 L 640 1260 Z" fill="#3a2a30" />
            <circle cx={540} cy={890} r={56} fill="#c8b8a0" transform="rotate(-20 540 890)" />
            <ellipse cx={540} cy={1060} rx={46} ry={56} fill="#5a0a0c" opacity={reveal} />
            <rect x={680} y={1060} width={24} height={60} fill="#e8dcc0" />
          </g>
          <polygon points={`260,400 ${260 + 560 * (1 - doorOpen * 0.85)},${400 + 30 * doorOpen} ${260 + 560 * (1 - doorOpen * 0.85)},${1280 - 30 * doorOpen} 260,1280`} fill="#3a2414" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: his papers, three hearts; the two came for him */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#140c08" />
          <rect x={150} y={420} width={780} height={560} fill="#e8dcc0" opacity={1 - ghostsIn * 0.6} />
          {[0, 1, 2].map((i) => (
            <g key={i} opacity={(1 - ghostsIn * 0.6) * prog(f, F(52.0 + i * 0.4), F(52.4 + i * 0.4))}>
              <path d={`M ${300 + i * 240} 640 C ${260 + i * 240} 590 ${210 + i * 240} 640 ${300 + i * 240} 720 C ${390 + i * 240} 640 ${340 + i * 240} 590 ${300 + i * 240} 640 Z`} fill="none" stroke="#8a1a1a" strokeWidth={8} />
              <text x={300 + i * 240} y={800} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize={34} fill="#5a2a22">{['I', 'II', 'III'][i]}</text>
            </g>
          ))}
          <circle cx={780} cy={680} r={110} fill="none" stroke={RED} strokeWidth={8} opacity={(1 - ghostsIn) * prog(f, F(54.9), F(55.3))} />
          <g opacity={ghostsIn}>
            <Child x={380} y={1000} s={1.0} girl f={f} />
            <Child x={700} y={990} s={1.05} f={f} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(3.45), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: '#ffffff', textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>THE CHILDREN IN HIS GARDEN</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(6.0), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#c0141a', textShadow: '0 0 18px rgba(255,255,255,0.9)' }}>CHESTS TORN OPEN</div>
        </>
      ) : null}

      {/* labels */}
      {label('MR. ABNEY', 8.4, 10.3, AMBER, 66)}
      {label('HE KEPT ASKING MY BIRTHDAY', 10.4, 12.3, PALE, 54)}
      {label('NEARLY TWELVE', 12.35, 14.1, RED, 66)}
      {label('THE OLD BATH', 16.3, 18.1)}
      {label('GREY', 18.1, 19.2, GHOST, 76)}
      {label('HANDS OVER HER HEART', 19.2, 21.8, RED, 58)}
      {label('THE HOUSEKEEPER', 28.6, 31.0, AMBER)}
      {label('THEN A BOY', 32.1, 33.5, RED, 66)}
      {label('OUTSIDE MY WINDOW', 34.2, 35.9)}
      {label('LONG NAILS', 35.9, 36.95, PALE, 70)}
      {label('A BLACK HOLE IN HIS SIDE', 37.0, 39.2, RED, 56)}
      {label('MY BIRTHDAY', 39.6, 42.2, AMBER, 66)}
      {label('ELEVEN AT NIGHT', 42.25, 43.9, RED, 66)}
      {label('THE DOOR WAS OPEN', 44.2, 45.4)}
      {label('HEAD THROWN BACK', 46.7, 47.9, PALE, 60)}
      {label('HIS CHEST WAS TORN OPEN', 47.95, 49.8, RED, 56)}
      {label('THREE HEARTS', 52.0, 53.8, RED, 66)}
      {label('TO LIVE FOREVER', 53.8, 54.9, AMBER, 62)}
      {label('I WAS THE THIRD', 54.9, 56.0, RED, 66)}
      {label('THE FIRST TWO CAME FOR HIM', 56.05, 58.2, PALE, 54)}

      <Sequence from={F(22.07)} durationInFrames={F(5.9)}>
        <PauseCard title="PAUSE" subtitle="you see a dead child in the bath. her hands are over her heart. do you tell anyone?" durSec={5.9} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>LOST HEARTS</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>M.R. JAMES · 1895</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        after M.R. James · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale46Hearts;
