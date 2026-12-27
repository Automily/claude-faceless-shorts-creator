import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #72: "The Speaker" (ORIGINAL device horror, no brands)
// Retention rules v2: bright kitchen + glowing speaker at frame 0, danger in line 1, pause at 21.69s, 62.7s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale72Speaker',
  durationInSeconds: 62.7,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const BLUE = '#3aa8ff';
const RED = '#ff3a3a';
const PALE = '#eef0f4';
const NIGHT = '#07080c';

const S = {
  hook: [0, 7.0],
  setup: [7.0, 13.8],
  odd: [13.8, 27.7],
  reply: [27.7, 35.2],
  check: [35.2, 42.0],
  log: [42.0, 48.1],
  end: [48.1, 54.6],
  loop: [54.6, 62.7],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// cylindrical smart speaker with a light ring
const Speaker: React.FC<{ x: number; y: number; s?: number; on?: number; pulse?: number }> = ({ x, y, s = 1, on = 1, pulse = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={150 + pulse * 40} ry={40 + pulse * 12} fill={BLUE} opacity={on * (0.25 - pulse * 0.15)} />
    <rect x={-90} y={-230} width={180} height={230} rx={30} fill="#2a2e36" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-70} x2={70} y1={-190 + i * 22} y2={-190 + i * 22} stroke="#22252c" strokeWidth={6} />)}
    <ellipse cx={0} cy={-230} rx={90} ry={24} fill="#3a3e48" />
    <ellipse cx={0} cy={-230} rx={80} ry={19} fill="none" stroke={BLUE} strokeWidth={9} opacity={0.15 + on * 0.85} />
    <ellipse cx={0} cy={-230} rx={130} ry={50} fill={BLUE} opacity={on * 0.18} />
  </g>
);

// =============================================================================
const Tale72Speaker: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(60.6), F(60.9));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.05 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(60.7), F(61.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 200) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pulse = (f % 40) / 40;
  const pauseDim = prog(f, F(21.69), F(21.95)) * (1 - prog(f, F(27.4), F(27.7)));
  const lit = prog(f, F(15.2), F(15.5));
  const talking = t > 17.2 && t < 20.6 ? 0.5 + 0.5 * Math.sin(f * 0.9) : 0;
  const unplug = prog(f, F(28.5), F(28.9));
  const chain = prog(f, F(40.0), F(40.4));
  const ajar = prog(f, F(50.4), F(51.4));
  const closetOpen = prog(f, F(55.9), F(56.6));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright kitchen, speaker glowing, microwave clock 3:00 */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#f4ead8" />
          <rect x={0} y={0} width={1080} height={120} fill="#e6d8c0" />
          {[0, 1, 2].map((i) => <rect key={i} x={80 + i * 320} y={130} width={280} height={300} rx={10} fill="#d8c8aa" stroke="#bfae8c" strokeWidth={6} />)}
          <rect x={620} y={560} width={340} height={200} rx={14} fill="#3a3e46" />
          <rect x={650} y={590} width={200} height={140} rx={8} fill="#1a1d22" />
          <text x={905} y={672} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={42} fill="#5aff8a">3:00</text>
          <rect x={0} y={900} width={1080} height={40} fill="#8a6a4a" />
          <rect x={0} y={940} width={1080} height={410} fill="#b89a74" />
          <Speaker x={330} y={900} s={1.05} on={1} pulse={pulse} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: daytime close-up, timer + rain icons */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#dfe8f0" />
          <rect x={0} y={960} width={1080} height={390} fill="#a8b4c0" />
          <Speaker x={540} y={980} s={1.5} on={prog(f, F(11.6), F(11.9)) * (1 - prog(f, F(12.9), F(13.3)))} />
          <g opacity={prog(f, F(9.0), F(9.3))} transform="translate(250 380)">
            <circle cx={0} cy={0} r={80} fill="#fff" stroke="#4a5060" strokeWidth={10} />
            <line x1={0} y1={0} x2={0} y2={-50} stroke="#4a5060" strokeWidth={10} strokeLinecap="round" />
            <line x1={0} y1={0} x2={36} y2={20} stroke="#4a5060" strokeWidth={10} strokeLinecap="round" />
          </g>
          <g opacity={prog(f, F(9.85), F(10.15))} transform="translate(830 380)">
            <ellipse cx={0} cy={-20} rx={100} ry={56} fill="#8a96a8" />
            {[-50, 0, 50].map((dx) => <line key={dx} x1={dx} y1={50} x2={dx - 16} y2={100} stroke={BLUE} strokeWidth={10} strokeLinecap="round" />)}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: dark kitchen, the speaker lights up by itself and talks */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#0b0d14" />
          <rect x={0} y={940} width={1080} height={410} fill="#14161e" />
          <text x={905} y={672} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={42} fill="#2a7a4a">3:00</text>
          <Speaker x={540} y={960} s={1.4} on={lit} pulse={talking * 0.6} />
          <g opacity={talking > 0 ? 1 : 0} transform="translate(540 420)">
            {Array.from({ length: 15 }).map((_, i) => {
              const h = 20 + Math.abs(Math.sin(f * 0.5 + i * 0.9)) * 120;
              return <rect key={i} x={-300 + i * 42} y={-h / 2} width={22} height={h} rx={11} fill={BLUE} opacity={0.85} />;
            })}
          </g>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* REPLY: plug pulled, light stays on; dark hallway beyond */}
        <g opacity={sceneOp(f, S.reply)}>
          <rect width={1080} height={1350} fill="#0c0e14" />
          <path d="M 700 200 L 1000 200 L 1000 1350 L 700 1350 Z" fill="#050608" />
          <rect x={120} y={460} width={150} height={220} rx={14} fill="#d8d8d0" />
          <rect x={160} y={510} width={18} height={44} fill="#333" />
          <rect x={212} y={510} width={18} height={44} fill="#333" />
          <g transform={`translate(${unplug * 160} ${unplug * 200})`}>
            <rect x={150} y={500} width={90} height={80} rx={10} fill="#2a2a2e" />
            <path d="M 195 580 Q 220 820 420 900" stroke="#2a2a2e" strokeWidth={14} fill="none" />
          </g>
          <Speaker x={480} y={1150} s={1.1} on={1} pulse={pulse * 0.5} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CHECK: front door, locked, chain on — lights on */}
        <g opacity={sceneOp(f, S.check)}>
          <rect width={1080} height={1350} fill="#e8e2d4" />
          <rect x={290} y={330} width={500} height={1020} fill="#7a5a3a" stroke="#5a3e24" strokeWidth={14} />
          <circle cx={720} cy={860} r={22} fill="#c8a848" />
          <rect x={700} y={760} width={40} height={50} rx={6} fill="#c8a848" />
          <g opacity={0.3 + chain * 0.7}>
            <rect x={740} y={640} width={60} height={24} fill="#9a9aa0" />
            {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={760 - i * 26} cy={660 + i * 10} rx={16} ry={10} fill="none" stroke="#9a9aa0" strokeWidth={7} />)}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOG: phone app voice history */}
        <g opacity={sceneOp(f, S.log)}>
          <rect width={1080} height={1350} fill="#cfd8e0" />
          <rect x={260} y={300} width={560} height={1000} rx={60} fill="#14161c" />
          <rect x={290} y={360} width={500} height={900} rx={30} fill="#f4f6f8" />
          <text x={540} y={440} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={36} fill="#1a1d24">Voice history</text>
          <g opacity={prog(f, F(44.2), F(44.6))}>
            <rect x={320} y={500} width={440} height={200} rx={20} fill="#fff" stroke={RED} strokeWidth={6} />
            <text x={350} y={560} fontFamily="monospace" fontWeight={700} fontSize={34} fill="#1a1d24">3:00 AM</text>
            {Array.from({ length: 16 }).map((_, i) => {
              const h = 14 + Math.abs(Math.sin(i * 1.7)) * 60;
              return <rect key={i} x={350 + i * 25} y={630 - h / 2} width={14} height={h} rx={7} fill={RED} />;
            })}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: bedroom closet door, a dark gap opening */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#0d0e16" />
          <rect x={300} y={300} width={480} height={1050} fill="#000" />
          <rect x={300} y={300} width={480 - ajar * 90} height={1050} fill="#2a2a36" stroke="#3a3a48" strokeWidth={8} />
          <circle cx={340} cy={860} r={16} fill="#5a5a68" />
          <g opacity={ajar}>
            <circle cx={735} cy={640} r={7} fill={PALE} opacity={0.8} />
            <circle cx={760} cy={640} r={7} fill={PALE} opacity={0.8} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: bed, closet wide open */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <rect width={1080} height={1350} fill="#10121a" />
          <rect x={620} y={260} width={380} height={900} fill="#000" />
          <rect x={620} y={260} width={380 - closetOpen * 330} height={900} fill="#2a2a36" />
          <rect x={60} y={900} width={600} height={260} rx={20} fill="#3a3e5a" />
          <rect x={60} y={840} width={180} height={90} rx={30} fill="#d8d8e8" />
          <path d="M 220 900 Q 420 860 640 900 L 640 1000 L 220 1000 Z" fill="#5a6090" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(2.72), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>IT SAID MY NAME</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(5.07), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>I NEVER TOLD IT MY NAME</div>
        </>
      ) : null}

      {/* labels */}
      {label('ONLY WHEN I SAID THE WORD', 11.24, 13.6, '#1a1d24', 54, 200)}
      {label('ON ITS OWN', 15.34, 17.0, BLUE, 66, 200)}
      {label('"SHE\'S ASLEEP."', 18.12, 19.3, PALE, 66, 200)}
      {label('"YOU CAN COME IN NOW."', 19.41, 21.6, RED, 58, 200)}
      {label('THE LIGHT STAYED ON', 29.52, 31.2, BLUE, 60, 200)}
      {label('"THANK YOU."', 33.77, 35.1, RED, 70, 200)}
      {label('THE CHAIN WAS STILL ON', 39.87, 41.9, '#1a1d24', 56, 180)}
      {label("IT WASN'T MY VOICE", 46.41, 48.0, RED, 62, 180)}
      {label('FROM MY CLOSET', 49.78, 51.8, PALE, 64, 180)}
      {label('"TELL HER TO GO BACK TO SLEEP."', 52.0, 54.5, RED, 46, 180)}

      <Sequence from={F(21.69)} durationInFrames={F(6.0)}>
        <PauseCard title="PAUSE" subtitle="your speaker is talking to someone who isn't you. answer it, or pull the plug?" durSec={6.0} accent={BLUE} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 76, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${BLUE}` }}>THE SPEAKER</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: BLUE, letterSpacing: 8 }}>3:00 AM</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={BLUE} />
      <ProgressBar color={BLUE} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit tale · fiction
      </div>
    </AbsoluteFill>
  );
};

export default Tale72Speaker;
