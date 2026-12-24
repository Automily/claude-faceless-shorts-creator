import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #66: "Krampus" (Alpine folklore; child POV)
// Retention rules v2: bright snowy village + warm windows at frame 0, danger in line 1, pause at 21.71s, 64.2s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale66Krampus',
  durationInSeconds: 64.2,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff3a2a';
const PALE = '#eef0f4';
const WARM = '#ffcf70';
const SNOW = '#f4f8ff';
const NIGHT = '#08070a';

const S = {
  hook: [0, 9.0],
  setup: [9.0, 13.4],
  krampus: [13.4, 27.2],
  look: [27.2, 34.3],
  knock: [34.3, 40.1],
  list: [40.1, 45.5],
  grandpa: [45.5, 53.0],
  end: [53.0, 59.5],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Chalet: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-120} width={180} height={120} fill="#8a5a3a" />
    <path d="M -120 -110 L 0 -210 L 120 -110 Z" fill="#5a3a2a" />
    <path d="M -126 -106 L 0 -214 L 126 -106 L 110 -100 L 0 -192 L -110 -100 Z" fill={SNOW} />
    <rect x={-60} y={-95} width={44} height={44} fill={WARM} opacity={lit} />
    <rect x={16} y={-95} width={44} height={44} fill={WARM} opacity={lit} />
    <rect x={-18} y={-50} width={36} height={50} fill="#4a2a1a" />
  </g>
);

// Krampus silhouette: shaggy body, curled horns, red tongue, birch bundle, basket
const Krampus: React.FC<{ x: number; y: number; s?: number; f: number; tongue?: number; eyes?: number; op?: number }> = ({ x, y, s = 1, f, tongue = 1, eyes = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y + Math.sin(f * 0.07) * 4}) scale(${s})`} opacity={op}>
    <path d="M -120 0 Q -140 -200 -90 -330 Q 0 -380 90 -330 Q 140 -200 120 0 Q 90 -14 60 0 Q 30 -16 0 0 Q -30 -16 -60 0 Q -90 -14 -120 0 Z" fill="#140c0a" />
    <rect x={70} y={-320} width={110} height={170} rx={20} fill="#3a2a1a" transform="rotate(12 125 -235)" />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={78 + i * 26} y1={-322} x2={86 + i * 26} y2={-160} stroke="#5a4a2a" strokeWidth={6} transform="rotate(12 125 -235)" />)}
    <ellipse cx={0} cy={-400} rx={62} ry={70} fill="#140c0a" />
    <path d="M -40 -450 Q -110 -520 -150 -470 Q -170 -430 -130 -420 Q -150 -460 -110 -470 Q -80 -470 -60 -440 Z" fill="#2a1e14" />
    <path d="M 40 -450 Q 110 -520 150 -470 Q 170 -430 130 -420 Q 150 -460 110 -470 Q 80 -470 60 -440 Z" fill="#2a1e14" />
    <circle cx={-22} cy={-410} r={9} fill={RED} opacity={eyes} />
    <circle cx={22} cy={-410} r={9} fill={RED} opacity={eyes} />
    <path d={`M -10 -370 Q 0 ${-370 + 90 * tongue} 14 ${-370 + 120 * tongue} Q 24 ${-370 + 90 * tongue} 12 -370 Z`} fill="#d8202a" />
    <g transform={`rotate(${-20 + Math.sin(f * 0.12) * 6} -110 -240)`}>
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-110} y1={-240} x2={-180 - i * 10} y2={-420 + i * 8} stroke="#7a5a3a" strokeWidth={5} />)}
    </g>
  </g>
);

const Flakes: React.FC<{ f: number; n?: number; c?: string; op?: number }> = ({ f, n = 40, c = '#ffffff', op = 0.8 }) => (
  <g opacity={op}>
    {Array.from({ length: n }).map((_, i) => {
      const x = (i * 137) % 1080;
      const y = ((i * 89 + f * (2 + (i % 3))) % 1350);
      return <circle key={i} cx={x + Math.sin(f * 0.03 + i) * 14} cy={y} r={3 + (i % 3)} fill={c} />;
    })}
  </g>
);

// =============================================================================
const Tale66Krampus: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(59.5), F(59.8));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 9.05 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(61.2), F(62.2)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(21.71), F(22.0)) * (1 - prog(f, F(26.9), F(27.2)));
  const tap = (s: number) => Math.max(0, 1 - Math.abs(t - s) * 8);
  const tapK = Math.max(tap(36.15), tap(36.45), tap(36.75));
  const flare = prog(f, F(47.5), F(48.9));
  const fadeK = prog(f, F(50.4), F(51.6));
  const listA = prog(f, F(41.6), F(42.0));
  const listB = prog(f, F(42.9), F(43.3));
  const prints = prog(f, F(53.6), F(55.6));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright snowy village, warm windows, grandfather's door */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#bcd8f4" />
          <rect width={1080} height={420} fill="#d8e8fa" />
          <path d="M 0 560 L 180 340 L 330 500 L 520 280 L 720 520 L 880 360 L 1080 540 L 1080 700 L 0 700 Z" fill="#e8f0fa" />
          <path d="M 470 340 L 520 280 L 570 340 Z" fill="#ffffff" />
          <rect x={0} y={700} width={1080} height={650} fill={SNOW} />
          <Chalet x={190} y={900} s={0.9} />
          <Chalet x={860} y={880} s={0.8} />
          <Chalet x={540} y={1120} s={1.5} />
          <g transform="translate(540 1120)">
            <rect x={-30} y={-80} width={60} height={80} fill="#3a1a0e" />
            <circle cx={18} cy={-40} r={6} fill={WARM} />
          </g>
          <Flakes f={f} n={30} op={0.6} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: Saint Nicholas in the snow with a gift sack */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#1a2a4a" />
          <rect x={0} y={900} width={1080} height={450} fill="#c8d4e8" />
          <g transform="translate(420 1000)">
            <path d="M -100 0 L -70 -380 L 70 -380 L 100 0 Z" fill="#b8202a" />
            <path d="M -70 -380 L 0 -520 L 70 -380 Z" fill="#e8d8a0" />
            <ellipse cx={0} cy={-330} rx={56} ry={60} fill="#f0d8c0" />
            <path d="M -56 -320 Q 0 -200 56 -320 Q 0 -290 -56 -320 Z" fill="#ffffff" />
            <line x1={130} y1={-560} x2={130} y2={0} stroke="#e8c870" strokeWidth={12} />
            <path d="M 130 -560 Q 190 -580 170 -510" stroke="#e8c870" strokeWidth={12} fill="none" />
          </g>
          <ellipse cx={640} cy={960} rx={110} ry={90} fill="#8a5a3a" />
          <rect x={590} y={870} width={40} height={40} fill="#d8202a" />
          <rect x={650} y={880} width={36} height={36} fill="#2a8a4a" />
          <g opacity={prog(f, F(12.0), F(12.6))}>
            <Krampus x={900} y={1000} s={0.75} f={f} tongue={0.3} op={0.55} />
          </g>
          <Flakes f={f} n={30} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* KRAMPUS + PAUSE */}
        <g opacity={sceneOp(f, S.krampus)}>
          <rect width={1080} height={1350} fill="#0a0e1a" />
          <circle cx={540} cy={560} r={360} fill="#3a1a1a" opacity={0.4} />
          <rect x={0} y={1080} width={1080} height={270} fill="#1a2230" />
          <Krampus x={540} y={1180} s={1.6} f={f} tongue={prog(f, F(15.97), F(16.6))} />
          <Flakes f={f} n={30} op={0.5} />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOK: down from the window, a tall horned shape by the door */}
        <g opacity={sceneOp(f, S.look)}>
          <rect width={1080} height={1350} fill="#0c1424" />
          <rect x={0} y={700} width={1080} height={650} fill="#a8b8d0" />
          <rect x={120} y={540} width={240} height={420} fill="#4a2a1a" />
          <rect x={160} y={600} width={160} height={360} fill="#2a1a10" />
          <Krampus x={790} y={1000} s={1.05} f={f} tongue={0.6} />
          <rect x={0} y={0} width={1080} height={70} fill="#3a2418" />
          <rect x={0} y={0} width={70} height={1350} fill="#3a2418" />
          <rect x={1010} y={0} width={70} height={1350} fill="#3a2418" />
          <rect x={505} y={0} width={70} height={1350} fill="#3a2418" opacity={0.85} />
          <Flakes f={f} n={30} op={0.6} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* KNOCK: frosted glass, birch switch taps three times, red eyes */}
        <g opacity={sceneOp(f, S.knock)}>
          <rect width={1080} height={1350} fill="#06080e" />
          <g transform={`translate(${tapK * 8} 0)`}>
            <rect x={100} y={300} width={880} height={900} fill="#1a2438" />
            <rect x={100} y={300} width={880} height={900} fill="#c8e0ff" opacity={0.12} />
            <line x1={540} y1={300} x2={540} y2={1200} stroke="#3a2418" strokeWidth={28} />
            <line x1={100} y1={750} x2={980} y2={750} stroke="#3a2418" strokeWidth={28} />
            <circle cx={700} cy={560} r={14} fill={RED} />
            <circle cx={780} cy={560} r={14} fill={RED} />
            <g transform={`rotate(${-30 + 22 * tapK} 300 1100)`}>
              {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={300} y1={1100} x2={380 + i * 14} y2={500 + i * 10} stroke="#8a6a4a" strokeWidth={8} />)}
            </g>
            {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${130 + i * 140} 320 l 30 60 l -20 40`} stroke="#e8f4ff" strokeWidth={3} fill="none" opacity={0.4} />)}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LIST: the scroll of everything it knew */}
        <g opacity={sceneOp(f, S.list)}>
          <rect width={1080} height={1350} fill="#0a0808" />
          <rect x={190} y={330} width={700} height={820} rx={20} fill="#e8d8b0" />
          <rect x={160} y={300} width={760} height={56} rx={28} fill="#c8b080" />
          <rect x={160} y={1124} width={760} height={56} rx={28} fill="#c8b080" />
          <text x={540} y={460} textAnchor="middle" fontFamily="serif" fontSize={56} fontWeight={700} fill="#5a1a1a">NAUGHTY</text>
          <line x1={260} y1={500} x2={820} y2={500} stroke="#8a6a4a" strokeWidth={4} />
          <g opacity={listA}>
            <text x={270} y={620} fontFamily="serif" fontSize={46} fill="#2a1a10">✗ lied to mother</text>
          </g>
          <g opacity={listB}>
            <text x={270} y={720} fontFamily="serif" fontSize={46} fill="#2a1a10">✗ coins, church plate</text>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* GRANDPA: shutters thrown open, lantern flare, the shape fades */}
        <g opacity={sceneOp(f, S.grandpa)}>
          <rect width={1080} height={1350} fill="#0c1424" />
          <rect x={0} y={760} width={1080} height={590} fill="#a8b8d0" />
          <Krampus x={600} y={1060} s={1.0} f={f} op={1 - fadeK} />
          <circle cx={300} cy={700} r={80 + 600 * flare} fill={WARM} opacity={0.35 * flare} />
          <g transform="translate(300 700)">
            <rect x={-30} y={-50} width={60} height={80} rx={10} fill={WARM} />
            <rect x={-38} y={-60} width={76} height={14} fill="#3a2a1a" />
            <path d="M -14 -60 Q 0 -100 14 -60" stroke="#3a2a1a" strokeWidth={6} fill="none" />
          </g>
          <g transform={`translate(${-260 * flare} 0)`}><rect x={0} y={0} width={520} height={1350} fill="#3a2418" opacity={1 - flare * 0.2} /></g>
          <g transform={`translate(${260 * flare} 0)`}><rect x={560} y={0} width={520} height={1350} fill="#3a2418" opacity={1 - flare * 0.2} /></g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: morning, hoof prints circling the house, an empty basket waiting */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#d8e8f8" />
          <rect x={0} y={640} width={1080} height={710} fill={SNOW} />
          <Chalet x={540} y={860} s={1.4} lit={0} />
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const px = 540 + Math.cos(a) * 400;
            const py = 1030 + Math.sin(a) * 180;
            return (
              <g key={i} opacity={prints > i / 16 ? 1 : 0} transform={`translate(${px} ${py}) rotate(${(a * 180) / Math.PI + 90})`}>
                <ellipse cx={-7} cy={0} rx={6} ry={12} fill="#5a6a80" />
                <ellipse cx={7} cy={0} rx={6} ry={12} fill="#5a6a80" />
              </g>
            );
          })}
          <g opacity={prog(f, F(56.0), F(56.5))} transform="translate(560 900)">
            <path d="M -70 0 L -55 -80 L 55 -80 L 70 0 Z" fill="#8a6a3a" />
            {[0, 1, 2, 3].map((i) => <line key={i} x1={-60 + i * 4} y1={-20 - i * 18} x2={60 - i * 4} y2={-20 - i * 18} stroke="#5a4a2a" strokeWidth={4} />)}
            <path d="M -55 -80 Q 0 -150 55 -80" stroke="#5a4a2a" strokeWidth={8} fill="none" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1170, textAlign: 'center', opacity: hookOp * hk(3.21), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>LOCK EVERY DOOR</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1255, textAlign: 'center', opacity: hookOp * hk(5.73), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>BELLS AND CHAINS</div>
        </>
      ) : null}

      {/* labels */}
      {label('SAINT NICHOLAS', 9.59, 11.9, PALE, 60, 240)}
      {label('BUT NOT ALONE', 12.03, 13.3, RED, 64, 240)}
      {label('KRAMPUS', 14.18, 18.2, RED, 96, 200)}
      {label('A BASKET FOR THE NAUGHTY', 18.36, 21.6, PALE, 52, 200)}
      {label('TALLER THAN THE DOOR', 30.25, 31.7, PALE, 58, 240)}
      {label("HORNS LIKE A RAM'S", 31.83, 34.2, RED, 58, 240)}
      {label('TAP. TAP. TAP.', 36.11, 38.1, PALE, 66, 180)}
      {label('IT SAID MY NAME', 38.24, 40.0, RED, 66, 180)}
      {label('IT KNEW EVERYTHING', 40.58, 45.4, RED, 58, 180)}
      {label('A LANTERN HELD HIGH', 48.83, 50.4, '#ffd88a', 58, 240)}
      {label('THE BELLS WENT QUIET', 50.48, 52.9, PALE, 56, 240)}
      {label('HOOF PRINTS', 54.05, 55.9, '#2a3a5a', 66, 240)}
      {label('AN EMPTY BASKET', 56.03, 57.7, '#8a1a1a', 62, 240)}
      {label('WAITING', 57.8, 59.4, '#8a1a1a', 72, 240)}

      <Sequence from={F(21.71)} durationInFrames={F(5.4)}>
        <PauseCard title="PAUSE" subtitle="you hear bells and chains outside your window. do you look?" durSec={5.4} accent={RED} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 76, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>KRAMPUS</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: WARM, letterSpacing: 8 }}>ALPINE FOLKLORE</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={RED} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        from Alpine folk tradition · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale66Krampus;
