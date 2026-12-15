import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #48: "The Juniper Tree" (Brothers Grimm, 1812; Marlinchen POV)
// Retention rules v2: bright orchard + open apple chest at frame 0, danger in line 1, pause at 20.38s, 65.6s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale48Juniper',
  durationInSeconds: 65.6,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff4a3a';
const APPLE = '#d42a2a';
const PALE = '#eef0f4';
const NIGHT = '#08070a';
const JUNIPER = '#2f5a3a';

const S = {
  hook: [0, 6.5],
  setup: [6.5, 13.65],
  scarf: [13.65, 20.05],
  pause: [20.05, 26.9],
  box: [26.9, 33.4],
  stew: [33.4, 39.2],
  bones: [39.2, 45.0],
  bird: [45.0, 52.35],
  end: [52.35, 60.1],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the apple chest: box + lid hinged at the back edge; open = 0 closed .. 1 open
const Chest: React.FC<{ x: number; y: number; open: number; s?: number }> = ({ x, y, open, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-220} y={0} width={440} height={240} rx={10} fill="#6a3e1e" stroke="#3a2010" strokeWidth={8} />
    {[60, 140].map((yy) => <rect key={yy} x={-220} y={yy} width={440} height={14} fill="#4a2a12" />)}
    <rect x={-20} y={10} width={40} height={50} rx={6} fill="#c8a040" />
    {open > 0.05 ? [-150, -80, -10, 60, 130].map((ax, i) => <circle key={ax} cx={ax + 10} cy={-8 + (i % 2) * 6} r={34} fill={APPLE} opacity={open} />) : null}
    {/* lid: rotates around the back edge, drawn as a squashed polygon */}
    <polygon points={`-226,0 226,0 226,${-34 - 170 * open} -226,${-34 - 170 * open}`} fill="#7a4a24" stroke="#3a2010" strokeWidth={8} transform={`translate(0 ${open < 0.5 ? 0 : 0})`} />
    <rect x={-226} y={-20 - 170 * open} width={452} height={12} fill="#4a2a12" />
  </g>
);

// a small boy silhouette (brother); headDrop moves the head down/away
const Boy: React.FC<{ x: number; y: number; s?: number; op?: number; scarf?: number; apple?: number; headDrop?: number; color?: string }> = ({ x, y, s = 1, op = 1, scarf = 0, apple = 0, headDrop = 0, color = '#626a7c' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-50} y={0} width={100} height={150} rx={22} fill={color} />
    <rect x={-44} y={140} width={34} height={100} fill={color} />
    <rect x={10} y={140} width={34} height={100} fill={color} />
    <rect x={-76} y={10} width={26} height={110} rx={12} fill={color} />
    <rect x={50} y={10} width={26} height={110} rx={12} fill={color} />
    <circle cx={63} cy={124} r={22} fill={APPLE} opacity={apple} />
    <rect x={-40} y={-12} width={80} height={26} rx={12} fill="#f4f4f0" opacity={scarf} />
    <g transform={`translate(${headDrop * 150} ${headDrop * 250})`}>
      <circle cx={0} cy={-52} r={42} fill={color} />
      <path d="M -40 -64 Q 0 -110 40 -64 Q 0 -84 -40 -64 Z" fill="#2a1c12" />
    </g>
  </g>
);

const Woman: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -70 0 L 70 0 L 120 420 L -120 420 Z" fill="#14101a" />
    <circle cx={0} cy={-50} r={50} fill="#14101a" />
    <path d="M -56 -70 Q 0 -140 56 -70 L 50 -20 Q 0 -60 -50 -20 Z" fill="#0a080e" />
    <ellipse cx={-16} cy={-52} rx={7} ry={4} fill={RED} />
    <ellipse cx={16} cy={-52} rx={7} ry={4} fill={RED} />
  </g>
);

const Juniper: React.FC<{ x: number; y: number; s?: number; dark?: boolean }> = ({ x, y, s = 1, dark = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-22} y={-40} width={44} height={140} fill={dark ? '#1e140c' : '#5a3a1e'} />
    {[0, 1, 2, 3].map((i) => (
      <polygon key={i} points={`0,${-420 + i * 90} ${-110 - i * 30},${-240 + i * 80} ${110 + i * 30},${-240 + i * 80}`} fill={dark ? '#13241a' : JUNIPER} />
    ))}
  </g>
);

const Bird: React.FC<{ x: number; y: number; flap: number; s?: number; op?: number }> = ({ x, y, flap, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d={`M 0 0 Q -60 ${-60 * flap} -120 ${-20 * flap} Q -60 ${-10} 0 10 Z`} fill="#e8b830" />
    <path d={`M 0 0 Q 60 ${-60 * flap} 120 ${-20 * flap} Q 60 ${-10} 0 10 Z`} fill="#e8b830" />
    <ellipse cx={0} cy={6} rx={40} ry={22} fill="#d82a2a" />
    <circle cx={34} cy={-6} r={18} fill="#2a6a3a" />
    <polygon points="50,-8 70,-2 50,2" fill="#f2c040" />
  </g>
);

// =============================================================================
const Tale48Juniper: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(60.1), F(60.4));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 6.55 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.0), F(3.6)), prog(f, F(62.9), F(63.9)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const slam = t < 6.55 ? EASE(prog(f, F(3.2), F(3.45))) : 0;
  const hookLid = 1 - slam;
  const shake = t > 3.4 && t < 3.9 ? Math.sin(f * 2.1) * 8 : 0;
  const pauseDim = prog(f, F(20.38), F(20.8)) * (1 - prog(f, F(26.3), F(26.7)));
  const headDrop = EASE(prog(f, F(30.5), F(31.2)));
  const bubble = (i: number) => (f * 0.9 + i * 37) % 60;
  const spoon = Math.sin(f * 0.25) * 18;
  const bundle = prog(f, F(42.4), F(43.0));
  const mist = prog(f, F(45.3), F(46.2));
  const birdUp = EASE(prog(f, F(46.4), F(47.6)));
  const flap = Math.sin(f * 0.6);
  const drop = EASE(prog(f, F(56.1), F(56.7)));
  const crash = prog(f, F(56.7), F(56.85)) * (1 - prog(f, F(56.9), F(57.6)));
  const brother = prog(f, F(57.8), F(58.5));
  const flick = 0.85 + 0.15 * Math.sin(f * 0.4) * Math.sin(f * 0.13);

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="day48" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8cc0ee" />
            <stop offset="100%" stopColor="#eaf2f6" />
          </linearGradient>
        </defs>

        {/* HOOK / LOOP: sunny orchard, the juniper, the open apple chest */}
        <g opacity={hookOp} transform={`translate(${shake} 0)`}>
          <rect width={1080} height={1350} fill="url(#day48)" />
          <circle cx={880} cy={330} r={70} fill="#fff2b0" />
          <rect x={0} y={760} width={1080} height={590} fill="#86b862" />
          <Juniper x={170} y={760} s={1.0} />
          {[760, 950].map((tx) => (
            <g key={tx}>
              <rect x={tx - 16} y={560} width={32} height={210} fill="#5a3a1e" />
              <circle cx={tx} cy={540} r={110} fill="#4a8a3a" />
              {[-50, 10, 60].map((ax, i) => <circle key={ax} cx={tx + ax} cy={510 + i * 24} r={16} fill={APPLE} />)}
            </g>
          ))}
          <Chest x={560} y={830} open={hookLid} />
          <rect width={1080} height={1350} fill="#fff" opacity={0.5 * (t < 6.5 ? prog(f, F(3.2), F(3.3)) * (1 - prog(f, F(3.35), F(3.8))) : 0)} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: stepmother holds the heavy lid open; my brother leans in */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#2a1e16" />
          <rect x={0} y={1000} width={1080} height={350} fill="#1e140e" />
          <rect x={700} y={360} width={240} height={300} fill="#6a8aa8" opacity={0.5} />
          <Woman x={250} y={640} s={1.0} />
          <Chest x={600} y={1000} open={1} s={0.9} />
          <Boy x={820} y={790} s={0.9} op={prog(f, F(10.0), F(10.6))} />
          <circle cx={360} cy={760} r={26} fill={APPLE} opacity={prog(f, F(10.6), F(11.0))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SCARF: sat in a chair, white scarf, apple in his hand */}
        <g opacity={Math.max(sceneOp(f, S.scarf), sceneOp(f, S.pause))}>
          <rect width={1080} height={1350} fill="#22180f" />
          <rect x={0} y={1080} width={1080} height={270} fill="#18100a" />
          <circle cx={540} cy={820} r={340} fill={AMBER} opacity={0.07 * flick} />
          <rect x={420} y={760} width={240} height={30} fill="#5a3a1e" />
          <rect x={420} y={520} width={30} height={560} fill="#5a3a1e" />
          <rect x={630} y={760} width={30} height={320} fill="#5a3a1e" />
          <Boy x={540} y={620} s={1.05} op={prog(f, F(14.4), F(15.0))} scarf={Math.max(t > 20 ? 1 : 0, prog(f, F(16.0), F(16.5)))} apple={Math.max(t > 20 ? 1 : 0, prog(f, F(18.1), F(18.5)))} />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* BOX: I touched him and his head fell */}
        <g opacity={sceneOp(f, S.box)}>
          <rect width={1080} height={1350} fill="#22180f" />
          <rect x={0} y={1080} width={1080} height={270} fill="#18100a" />
          <rect x={420} y={760} width={240} height={30} fill="#5a3a1e" />
          <rect x={420} y={520} width={30} height={560} fill="#5a3a1e" />
          <rect x={630} y={760} width={30} height={320} fill="#5a3a1e" />
          <Boy x={540} y={620} s={1.05} scarf={1} apple={1} headDrop={headDrop} />
          <g opacity={prog(f, F(29.4), F(29.9))}>
            <rect x={130} y={720} width={30} height={90} rx={12} fill="#c8a080" transform="rotate(-50 145 765)" />
          </g>
          <rect width={1080} height={1350} fill={RED} opacity={0.18 * prog(f, F(30.9), F(31.2)) * (1 - prog(f, F(32.6), F(33.2)))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* STEW: the black pot; father eats, asks for more */}
        <g opacity={sceneOp(f, S.stew)}>
          <rect width={1080} height={1350} fill="#140c08" />
          <circle cx={540} cy={1060} r={300} fill="#ff7a2a" opacity={0.12 * flick} />
          <path d="M 300 820 L 780 820 Q 780 1080 540 1080 Q 300 1080 300 820 Z" fill="#1a1a1e" stroke="#3a3a40" strokeWidth={10} />
          <ellipse cx={540} cy={820} rx={240} ry={36} fill="#060606" />
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={400 + i * 70} cy={810 - bubble(i)} r={10 + (i % 2) * 6} fill="none" stroke="#5a5a60" strokeWidth={4} opacity={1 - bubble(i) / 60} />)}
          {[0, 1, 2].map((i) => <path key={i} d={`M ${420 + i * 100} 1080 Q ${400 + i * 100} 1130 ${440 + i * 100} 1180 L ${400 + i * 100} 1180 Z`} fill="#ff8a2a" opacity={flick} />)}
          <g opacity={prog(f, F(35.9), F(36.5))}>
            <path d="M 760 1260 L 790 700 Q 900 640 1010 700 L 1040 1260 Z" fill="#2a2420" />
            <circle cx={900} cy={620} r={64} fill="#2a2420" />
            <line x1={830} y1={820} x2={760} y2={760 + spoon} stroke="#8a8a90" strokeWidth={10} strokeLinecap="round" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* BONES: night, the juniper, my silk scarf bundle at its roots */}
        <g opacity={sceneOp(f, S.bones)}>
          <rect width={1080} height={1350} fill="#0a1018" />
          <circle cx={860} cy={560} r={56} fill="#dfe8f5" opacity={0.8} />
          <rect x={0} y={1060} width={1080} height={290} fill="#121a14" />
          <Juniper x={540} y={1060} s={1.4} dark />
          <g opacity={Math.max(0.35, bundle)} transform={`translate(0 ${-30 * (1 - bundle)})`}>
            <ellipse cx={540} cy={1150} rx={120} ry={44} fill="#e8e0f0" />
            <path d="M 520 1110 Q 540 1070 560 1110" stroke="#c8b8d8" strokeWidth={8} fill="none" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* BIRD: mist rises from the juniper; a bird flies out singing */}
        <g opacity={sceneOp(f, S.bird)}>
          <rect width={1080} height={1350} fill="#0c1420" />
          <rect x={0} y={1060} width={1080} height={290} fill="#121a14" />
          <Juniper x={540} y={1060} s={1.4} dark />
          {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={420 + i * 80} cy={900 - mist * (120 + i * 40)} rx={180} ry={50} fill="#c8d4e0" opacity={0.25 * mist * (1 - birdUp * 0.5)} />)}
          <Bird x={540 + 180 * birdUp} y={880 - 420 * birdUp} flap={flap} s={1.2} op={prog(f, F(46.4), F(46.7))} />
          {[0, 1, 2].map((i) => {
            const p = ((f - F(47.4) + i * 20) % 60) / 60;
            return t > 47.4 ? <text key={i} x={760 + p * 120} y={440 - p * 140} fontSize={60} fill="#f2c040" opacity={1 - p}>♪</text> : null;
          })}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: the millstone falls; crash; my brother stands there */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#101820" />
          <rect x={0} y={1080} width={1080} height={270} fill="#1e2418" />
          <rect x={620} y={640} width={380} height={440} fill="#3a2a20" />
          <polygon points="600,640 810,480 1020,640" fill="#2a1c14" />
          <rect x={760} y={880} width={100} height={200} fill="#ffb23a" opacity={0.6} />
          <Bird x={180} y={560} flap={flap} s={0.9} />
          <Woman x={360} y={700} s={0.8} op={prog(f, F(54.6), F(55.2)) * (1 - prog(f, F(56.65), F(56.75)))} />
          <g transform={`translate(${360} ${-220 + drop * 1000})`} opacity={(t > 53.5 ? 1 : 0) * (1 - prog(f, F(57.2), F(57.8)))}>
            <circle cx={0} cy={0} r={110} fill="#7a7a80" stroke="#4a4a50" strokeWidth={10} />
            <circle cx={0} cy={0} r={26} fill="#2a2a30" />
          </g>
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={260 + i * 50} cy={1060 - crash * 60} r={40 + crash * 40} fill="#8a8070" opacity={0.6 * crash} />)}
          <rect width={1080} height={1350} fill="#fff" opacity={0.7 * crash} />
          <Boy x={360} y={820} s={0.95} op={brother} color="#4a5060" />
          <circle cx={360} cy={800} r={240} fill={AMBER} opacity={0.12 * brother} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(2.5), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: '#ffffff', textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>SHE SLAMMED THE LID</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(4.4), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#c0141a', textShadow: '0 0 18px rgba(255,255,255,0.9)' }}>AMONG THE APPLES</div>
        </>
      ) : null}

      {/* labels */}
      {label('SHE HATED HIM', 6.9, 7.85, RED, 66)}
      {label('EVERYTHING FOR ME', 7.9, 9.7, AMBER, 60)}
      {label('"TAKE AN APPLE"', 10.2, 13.4, PALE, 62)}
      {label('A WHITE SCARF', 16.0, 18.0, PALE, 64)}
      {label('AN APPLE IN HIS HAND', 18.1, 19.9, RED, 58)}
      {label('"BOX HIS EARS"', 28.0, 29.4, AMBER, 64)}
      {label('I TOUCHED HIM', 29.45, 30.9, PALE, 62)}
      {label('I THOUGHT I HAD KILLED HIM', 31.5, 33.2, RED, 52)}
      {label('A BLACK STEW', 34.6, 35.9, PALE, 66)}
      {label('HE ASKED FOR MORE', 37.3, 39.0, RED, 60)}
      {label('MY BEST SILK SCARF', 41.2, 42.4, PALE, 60)}
      {label('UNDER THE JUNIPER TREE', 42.45, 44.8, AMBER, 56)}
      {label('MIST ROSE', 45.35, 46.4, PALE, 66)}
      {label('"MY MOTHER, SHE KILLED ME"', 48.4, 50.3, RED, 52, 1150)}
      {label('"MY FATHER, HE ATE ME"', 50.35, 52.2, AMBER, 56, 1150)}
      {label('A MILLSTONE', 53.5, 54.4, PALE, 66)}
      {label('CRASH', 56.7, 57.5, RED, 96)}
      {label('ALIVE', 58.7, 60.0, AMBER, 90)}

      <Sequence from={F(20.38)} durationInFrames={F(6.0)}>
        <PauseCard title="PAUSE" subtitle="your brother sits very still, holding an apple. he won't answer you. what do you do?" durSec={6.0} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>THE JUNIPER TREE</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>BROTHERS GRIMM · 1812</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        after the Brothers Grimm · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale48Juniper;
