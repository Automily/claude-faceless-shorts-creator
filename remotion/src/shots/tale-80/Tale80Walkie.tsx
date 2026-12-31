import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #80: "Channel Nine" (ORIGINAL walkie-talkie horror, father POV)
// Retention rules v2: lamp-lit nightstand with a crackling radio at frame 0, pause at 21.53s, 64.7s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale80Walkie',
  durationInSeconds: 64.7,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff3b3b';
const AMBER = '#ffb84a';
const PALE = '#eef0f4';
const NIGHT = '#07080c';
const GREEN = '#7dff9a';

const S = {
  hook: [0, 7.2],
  setup: [7.2, 14.6],
  odd: [14.6, 28.8],
  answer: [28.8, 38.0],
  closet: [38.0, 44.4],
  trash: [44.4, 52.6],
  end: [52.6, 58.4],
  loop: [58.4, 64.7],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Walkie: React.FC<{ x: number; y: number; s?: number; on?: boolean; f: number; color?: string; noBatt?: boolean }> = ({ x, y, s = 1, on = true, f, color = '#ffcf33', noBatt = false }) => {
  const blink = on ? (Math.floor(f / 6) % 2 === 0 ? 1 : 0.35) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={50} y={-170} width={22} height={150} rx={10} fill="#222" />
      <rect x={-80} y={-40} width={160} height={300} rx={30} fill={color} />
      <rect x={-56} y={-14} width={112} height={56} rx={8} fill={on ? '#1a3a22' : '#1a1a1a'} />
      {on ? <text x={0} y={26} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={34} fill={GREEN}>CH 09</text> : null}
      {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={-50} y={70 + i * 22} width={100} height={8} rx={4} fill="#00000055" />)}
      <circle cx={52} cy={-26} r={9} fill={RED} opacity={blink} />
      <rect x={-104} y={40} width={24} height={80} rx={8} fill="#333" />
      {noBatt ? null : null}
    </g>
  );
};

const Waves: React.FC<{ x: number; y: number; f: number; op?: number }> = ({ x, y, f, op = 1 }) => (
  <g opacity={op}>
    {[0, 1, 2].map((i) => {
      const k = ((f / 24 + i / 3) % 1);
      return <circle key={i} cx={x} cy={y} r={40 + k * 200} fill="none" stroke={GREEN} strokeWidth={6} opacity={(1 - k) * 0.7} />;
    })}
  </g>
);

const Static: React.FC<{ f: number; x: number; y: number; w: number; h: number; op?: number }> = ({ f, x, y, w, h, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: 14 }).map((_, i) => {
      const r = Math.sin(f * 1.7 + i * 12.9) * 0.5 + 0.5;
      return <rect key={i} x={x + r * w * 0.6} y={y + i * (h / 14)} width={w * 0.15 + r * w * 0.3} height={4} fill={PALE} opacity={0.5} />;
    })}
  </g>
);

const Nightstand: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect width={1080} height={1350} fill="#2a2030" />
    <ellipse cx={240} cy={420} rx={420} ry={360} fill={AMBER} opacity={0.18} />
    <rect y={900} width={1080} height={450} fill="#3a2a22" />
    <rect x={80} y={860} width={920} height={60} fill="#5a3e2e" />
    {/* lamp */}
    <path d="M 140 420 L 340 420 L 300 260 L 180 260 Z" fill="#ffe2a8" />
    <rect x={232} y={420} width={16} height={380} fill="#8a6a4a" />
    <rect x={170} y={800} width={140} height={60} rx={10} fill="#8a6a4a" />
    {/* clock */}
    <rect x={720} y={740} width={240} height={120} rx={16} fill="#111" />
    <text x={840} y={825} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={72} fill={RED}>3:00</text>
    <Walkie x={500} y={600} f={f} />
    <Waves x={561} y={430} f={f} />
  </g>
);

// =============================================================================
const Tale80Walkie: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(62.7), F(63.0));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.25 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(62.8), F(63.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 200) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(21.53), F(21.9)) * (1 - prog(f, F(28.5), F(28.8)));
  const press = prog(f, F(29.19), F(29.5)) * (1 - prog(f, F(31.8), F(32.2)));
  const quiet = prog(f, F(32.9), F(33.3));
  const yours = prog(f, F(36.19), F(36.5));
  const gap = 18 + prog(f, F(41.3), F(43.5)) * 30;

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: the nightstand, 3:00, the radio crackles */}
        <g opacity={hookOp}>
          <Nightstand f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the pair, bought for fun, channel nine */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#3a4a5a" />
          <rect y={950} width={1080} height={400} fill="#6a5040" />
          <Walkie x={360} y={640} f={f} color="#ffcf33" on={t > 10.1} />
          <Walkie x={720} y={640} f={f} color="#ff7a3a" on={t > 10.1} />
          <g opacity={prog(f, F(13.6), F(14.0))}>
            <text x={540} y={1200} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={52} fill={GREEN}>"...OVER!"</text>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: her room, asleep, the dead radio on the dresser */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#1a1e34" />
          <rect x={720} y={330} width={240} height={300} fill="#2a3458" />
          <circle cx={840} cy={430} r={40} fill="#dfe4ee" opacity={0.8} />
          <rect y={1000} width={1080} height={350} fill="#241c2a" />
          {/* bed */}
          <rect x={60} y={780} width={560} height={260} rx={30} fill="#c8a0c8" />
          <rect x={60} y={720} width={180} height={110} rx={40} fill="#f0e8f0" />
          <circle cx={170} cy={760} r={46} fill="#e8c8a8" />
          <path d="M 220 790 Q 420 720 600 790 L 600 860 L 220 860 Z" fill="#a878a8" />
          <text x={340} y={700} fontFamily="serif" fontSize={56} fill={PALE} opacity={0.7}>z z z</text>
          {/* dresser */}
          <rect x={680} y={720} width={340} height={320} fill="#6a4a3a" />
          <rect x={680} y={700} width={340} height={30} fill="#7a5a48" />
          <g opacity={prog(f, F(17.75), F(18.2))}>
            <Walkie x={790} y={590} s={0.55} f={f} on={false} />
            <g opacity={prog(f, F(19.43), F(19.8))}>
              <rect x={880} y={660} width={60} height={26} rx={6} fill="#c8c8c8" />
              <rect x={900} y={630} width={60} height={26} rx={6} fill="#c8c8c8" />
              <rect x={936} y={666} width={8} height={14} fill="#888" />
            </g>
          </g>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ANSWER: pressing the button, static, "Yours." */}
        <g opacity={sceneOp(f, S.answer)}>
          <rect width={1080} height={1350} fill="#14121c" />
          <Walkie x={540} y={560} s={1.7} f={f} on />
          <circle cx={540 - 177} cy={700} r={60} fill="#e8c8a8" opacity={press} />
          <Static f={f} x={240} y={1060} w={600} h={200} op={1 - quiet} />
          <g opacity={yours}>
            <rect width={1080} height={1350} fill={RED} opacity={0.12} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CLOSET: open an inch */}
        <g opacity={sceneOp(f, S.closet)}>
          <rect width={1080} height={1350} fill="#22202a" />
          <rect x={300} y={240} width={480} height={960} fill="#0a0a10" />
          <rect x={300 + gap} y={240} width={480 - gap} height={960} fill="#5a5060" />
          <circle cx={360 + gap} cy={740} r={16} fill="#c8b878" />
          <rect y={1200} width={1080} height={150} fill="#3a3030" />
          <g opacity={prog(f, F(42.74), F(43.2))}>
            {[0, 1, 2].map((i) => <path key={i} d={`M ${280 - i * 20} ${560 + i * 120} q -60 -20 -120 0`} stroke="#9ac8ff" strokeWidth={6} fill="none" opacity={0.6} />)}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* TRASH: both radios in, lid shut */}
        <g opacity={sceneOp(f, S.trash)}>
          <rect width={1080} height={1350} fill="#0c1020" />
          <circle cx={200} cy={240} r={50} fill="#dfe4ee" />
          <rect y={1060} width={1080} height={290} fill="#2a2a30" />
          <rect x={360} y={600} width={360} height={480} rx={20} fill="#3a4a3a" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={400 + i * 80} y={640} width={20} height={400} rx={10} fill="#2a3a2a" />)}
          <g transform={`translate(0 ${-140 * (1 - prog(f, F(49.36), F(49.9)))})`}>
            <rect x={340} y={560} width={400} height={50} rx={14} fill="#4a5a4a" />
          </g>
          <g opacity={1 - prog(f, F(49.36), F(49.7))}>
            <Walkie x={480} y={470} s={0.45} f={f} on={false} />
            <Walkie x={610} y={480} s={0.45} f={f} on={false} color="#ff7a3a" />
          </g>
          <g opacity={prog(f, F(50.63), F(51.0))}>
            <rect x={760} y={260} width={200} height={260} fill="#ffcf80" opacity={0.85} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: morning curb, the can hisses */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#4a5466" />
          <rect y={1000} width={1080} height={350} fill="#5a5e66" />
          <rect y={1000} width={1080} height={30} fill="#a8acb4" />
          <rect x={360} y={540} width={360} height={480} rx={20} fill="#3a4a3a" />
          <rect x={340} y={500} width={400} height={50} rx={14} fill="#4a5a4a" />
          <Static f={f} x={300} y={330} w={480} h={150} op={0.9} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: the nightstand again, darker */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <Nightstand f={f} />
          <rect width={1080} height={1350} fill="#000" opacity={0.35} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1180, textAlign: 'center', opacity: hookOp * hk(2.76), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>"DAD, COME GET ME."</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1260, textAlign: 'center', opacity: hookOp * hk(5.33), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>"I'M IN THE CLOSET."</div>
        </>
      ) : null}

      {/* labels */}
      {label('CHANNEL 9', 10.19, 12.8, GREEN, 70, 200)}
      {label('FAST ASLEEP', 16.36, 17.7, PALE, 64, 200)}
      {label('BATTERIES OUT', 19.43, 21.4, RED, 70, 200)}
      {label('"WHICH CLOSET?"', 30.5, 32.2, PALE, 64, 200)}
      {label('"NOT MINE, DAD."', 34.77, 36.1, PALE, 64, 200)}
      {label('"YOURS."', 36.19, 37.8, RED, 90, 200)}
      {label('OPEN AN INCH', 39.16, 41.2, PALE, 64, 200)}
      {label('AND THE COLD', 42.74, 44.2, '#9ac8ff', 64, 200)}
      {label('LID SHUT TIGHT', 49.36, 50.5, PALE, 62, 200)}
      {label('"...OVER."', 57.18, 58.3, RED, 84, 200)}
      {label('3:00 A.M. AGAIN', 59.46, 62.5, PALE, 60, 200)}

      <Sequence from={F(21.53)} durationInFrames={F(7.1)}>
        <PauseCard title="PAUSE" subtitle="your child is asleep. her radio is dead. a voice just called you dad. do you answer it?" durSec={7.1} accent={RED} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 76, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>CHANNEL NINE</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>3:00 A.M.</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit tale
      </div>
    </AbsoluteFill>
  );
};

export default Tale80Walkie;
