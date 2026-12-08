import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #33: An Occurrence at Owl Creek Bridge (Bierce, 1890)
// Farquhar first-person. Retention rules v2: bright dawn bridge at frame 0, danger in line 1,
// pause at 20.0s, 64.5s. The hanging stays off-screen: only an empty noose / taut rope.
// =============================================================================
export const compositionConfig = {
  id: 'Tale33OwlCreek',
  durationInSeconds: 64.5,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb86b';
const PALE = '#f2ead8';
const RED = '#ff5a4a';
const NIGHT = '#06080d';

const S = {
  hook: [0, 6.85],
  scout: [6.85, 14.55],
  river: [14.55, 25.7],
  forest: [25.7, 38.55],
  gate: [38.55, 45.8],
  flash: [45.8, 52.8],
  truth: [52.8, 58.8],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// railroad trestle silhouette across the frame
const Bridge: React.FC<{ color: string }> = ({ color }) => (
  <g fill={color}>
    <rect x={0} y={760} width={1080} height={44} />
    <rect x={0} y={740} width={1080} height={14} />
    {[60, 300, 540, 780, 1020].map((x) => (
      <g key={x}>
        <rect x={x - 18} y={804} width={36} height={560} />
        <polygon points={`${x - 18},820 ${x + 220},1300 ${x + 200},1310 ${x - 30},830`} />
      </g>
    ))}
  </g>
);

// =============================================================================
const Tale33OwlCreek: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(58.6), F(58.9));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const snapped = loopState < 0.5 && t > 5.6 && t < 7.2 ? 1 : 0;
  const plankTip = loopState < 0.5 && t > 4.4 && t < 7.2 ? 1 : 0;
  const titleOp = Math.max(1 - prog(f, F(4.2), F(4.8)), prog(f, F(63.0), F(64.0)));

  const label = (text: string, at: number, until: number, color = PALE, size = 64, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.9)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  // river splashes (deterministic, appear one by one)
  const splashes = [
    [260, 1080], [720, 1010], [480, 1180], [860, 1160], [180, 1240], [620, 1260], [380, 960], [900, 1060],
  ];
  const pauseDim = prog(f, F(20.0), F(20.4)) * (1 - prog(f, F(25.3), F(25.7)));
  const wrongStars = prog(f, F(31.1), F(31.5));
  const wife = prog(f, F(41.0), F(41.5));
  const hand = prog(f, F(44.1), F(44.8));
  const white = prog(f, F(47.2), F(47.5)) * (1 - prog(f, F(49.9), F(50.3)));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffcf8a" />
            <stop offset="0.55" stopColor="#f08a6a" />
            <stop offset="1" stopColor="#6a3a5a" />
          </linearGradient>
          <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5a6478" />
            <stop offset="1" stopColor="#1a1e2a" />
          </linearGradient>
          <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a5a6a" />
            <stop offset="1" stopColor="#14222c" />
          </linearGradient>
        </defs>

        {/* ---------- HOOK / LOOP: dawn, the bridge, the empty noose ---------- */}
        <g opacity={hookOp}>
          <rect width={1080} height={1920} fill="url(#dawn)" />
          <circle cx={540} cy={1180} r={170} fill="#ffe2a8" opacity={0.85} />
          <rect x={0} y={1180} width={1080} height={200} fill="#4a2a3a" opacity={0.6} />
          <Bridge color="#1a0f14" />
          {/* crossbeam + rope + noose */}
          <rect x={420} y={520} width={24} height={240} fill="#1a0f14" />
          <rect x={420} y={520} width={240} height={22} fill="#1a0f14" />
          <line x1={620} y1={542} x2={620} y2={snapped ? 640 : 900} stroke="#2a1a14" strokeWidth={8} />
          {!snapped ? <ellipse cx={620} cy={930} rx={30} ry={40} fill="none" stroke="#2a1a14" strokeWidth={8} /> : null}
          {snapped ? <line x1={620} y1={700} x2={636} y2={760} stroke="#2a1a14" strokeWidth={8} /> : null}
          {/* the plank */}
          <g transform={`rotate(${plankTip * 24} 540 800)`}>
            <rect x={540} y={792} width={170} height={16} fill="#2a1a14" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- THE SCOUT ---------- */}
        <g opacity={sceneOp(f, S.scout)}>
          <rect width={1080} height={1920} fill="#2a2a34" />
          <rect x={0} y={1060} width={1080} height={300} fill="#1a1a20" />
          {/* rider silhouette */}
          <g transform="translate(540 760)" fill="#0a0a10">
            <ellipse cx={0} cy={220} rx={190} ry={80} />
            <rect x={-150} y={250} width={26} height={180} />
            <rect x={-80} y={250} width={26} height={180} />
            <rect x={60} y={250} width={26} height={180} />
            <rect x={130} y={250} width={26} height={180} />
            <polygon points="150,180 250,80 280,110 200,220" />
            <rect x={-30} y={30} width={70} height={170} rx={20} />
            <circle cx={5} cy={0} r={38} />
            <rect x={-46} y={-40} width={100} height={20} rx={6} />
            <rect x={-26} y={-70} width={62} height={40} rx={8} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- THE RIVER ---------- */}
        <g opacity={sceneOp(f, S.river)}>
          <rect width={1080} height={1920} fill="url(#water)" />
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M 0 ${560 + i * 80} Q 270 ${540 + i * 80} 540 ${560 + i * 80} T 1080 ${560 + i * 80}`} fill="none" stroke="#5a7a8a" strokeWidth={4} opacity={0.4} />
          ))}
          <rect x={0} y={420} width={1080} height={60} fill="#0e1418" opacity={0.85} />
          {/* the swimmer's head */}
          <circle cx={540} cy={900} r={34} fill="#0e1418" />
          <ellipse cx={540} cy={930} rx={90} ry={16} fill="none" stroke="#9ab8c8" strokeWidth={4} opacity={0.7} />
          {splashes.map(([x, y], i) => {
            const at = F(17.2) + i * 7;
            const o = prog(f, at, at + 3);
            return (
              <g key={i} opacity={o}>
                <ellipse cx={x} cy={y} rx={34} ry={10} fill="none" stroke="#e8f4fa" strokeWidth={5} />
                <rect x={x - 4} y={y - 50} width={8} height={44} fill="#e8f4fa" />
              </g>
            );
          })}
          <rect width={1080} height={1920} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- THE ENDLESS FOREST ---------- */}
        <g opacity={sceneOp(f, S.forest)}>
          <rect width={1080} height={1920} fill="#05070e" />
          {Array.from({ length: 40 }, (_, i) => {
            const x = (i * 137) % 1080;
            const y = 140 + ((i * 89) % 420);
            return <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 4 : 2.5} fill="#cfd8f0" opacity={0.7 * (1 - wrongStars)} />;
          })}
          {/* the wrong stars: a too-regular grid, tinted red */}
          {Array.from({ length: 24 }, (_, i) => (
            <circle key={i} cx={180 + (i % 6) * 144} cy={170 + Math.floor(i / 6) * 100} r={5} fill={RED} opacity={0.85 * wrongStars} />
          ))}
          {/* straight road to a vanishing point */}
          <polygon points="540,640 560,640 900,1350 180,1350" fill="#1a1c24" />
          <line x1={550} y1={660} x2={550} y2={1350} stroke="#3a3c44" strokeWidth={6} strokeDasharray="30 30" />
          {/* walls of trees */}
          {Array.from({ length: 8 }, (_, i) => {
            const k = i / 7;
            const h = 180 + 700 * k;
            const xL = 520 - 40 - 460 * k;
            const xR = 580 + 40 + 460 * k;
            const yB = 640 + 710 * k;
            return (
              <g key={i} fill="#0b0f0c">
                <polygon points={`${xL},${yB - h} ${xL - 40 - 60 * k},${yB} ${xL + 40 + 60 * k},${yB}`} />
                <polygon points={`${xR},${yB - h} ${xR - 40 - 60 * k},${yB} ${xR + 40 + 60 * k},${yB}`} />
              </g>
            );
          })}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- THE GATE AT DAWN ---------- */}
        <g opacity={sceneOp(f, S.gate)}>
          <rect width={1080} height={1920} fill="url(#dawn)" />
          {/* house */}
          <rect x={300} y={520} width={480} height={420} fill="#e8dcc8" />
          <polygon points="270,530 540,360 810,530" fill="#7a4a3a" />
          <rect x={490} y={760} width={100} height={180} fill="#4a3a30" />
          <rect x={360} y={600} width={90} height={90} fill="#ffe2a8" />
          <rect x={630} y={600} width={90} height={90} fill="#ffe2a8" />
          {/* steps */}
          <rect x={470} y={940} width={140} height={24} fill="#c8bca8" />
          <rect x={450} y={964} width={180} height={24} fill="#b8ac98" />
          {/* wife, arms open */}
          <g opacity={wife} fill="#3a2a3a">
            <circle cx={540} cy={800} r={26} />
            <polygon points="510,830 570,830 600,940 480,940" />
            <polygon points="512,840 450,800 444,812 510,856" />
            <polygon points="568,840 630,800 636,812 570,856" />
          </g>
          {/* picket gate */}
          {Array.from({ length: 13 }, (_, i) => (
            <polygon key={i} points={`${120 + i * 66},1120 ${150 + i * 66},1090 ${180 + i * 66},1120 ${180 + i * 66},1340 ${120 + i * 66},1340`} fill="#f4efe4" stroke="#c8bca8" strokeWidth={3} />
          ))}
          <rect x={100} y={1180} width={880} height={22} fill="#e8e2d4" />
          {/* his reaching hand */}
          <g opacity={hand} transform={`translate(-552 ${-1286 + (1 - hand) * 120}) scale(2)`} fill="#4a3428">
            <rect x={500} y={1230} width={80} height={140} rx={30} />
            <rect x={496} y={1180} width={18} height={70} rx={9} />
            <rect x={518} y={1168} width={18} height={80} rx={9} />
            <rect x={540} y={1170} width={18} height={78} rx={9} />
            <rect x={562} y={1184} width={18} height={66} rx={9} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- THE BLOW: white, then nothing ---------- */}
        <g opacity={sceneOp(f, S.flash, 4)}>
          <rect width={1080} height={1920} fill="#000" />
          <rect width={1080} height={1920} fill="#ffffff" opacity={white} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- THE TRUTH: the bridge, the rope taut ---------- */}
        <g opacity={sceneOp(f, S.truth)}>
          <rect width={1080} height={1920} fill="url(#dusk)" />
          <Bridge color="#0c0e14" />
          <rect x={420} y={520} width={24} height={240} fill="#0c0e14" />
          <rect x={420} y={520} width={240} height={22} fill="#0c0e14" />
          <line x1={620} y1={542} x2={620} y2={1350} stroke="#1a1a1a" strokeWidth={9} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* labels */}
      {label('THE ROPE SNAPS', 5.6, 6.8, '#1a0f14', 80, 330)}
      {label('PEYTON FARQUHAR', 7.6, 10.5, PALE, 70)}
      {label('IT WAS A TRAP', 13.1, 14.5, RED, 80)}
      {label('BULLETS', 17.2, 19.9, PALE, 84)}
      {label('THE FOREST NEVER ENDS', 28.1, 30.9, PALE, 58)}
      {label('THE STARS LOOK WRONG', 31.1, 34.3, RED, 58)}
      {label('MY NECK ACHES', 34.5, 38.4, PALE, 70)}
      {label('HOME', 39.5, 43.9, '#3a1a1a', 96, 200)}
      {label('THEN SILENCE.', 51.1, 52.7, PALE, 80, 820)}
      {label('I NEVER LEFT THE BRIDGE', 53.4, 58.7, PALE, 60)}

      <Sequence from={F(20.0)} durationInFrames={F(5.6)}>
        <PauseCard title="PAUSE" subtitle="you just escaped your own hanging. run home, or hide?" durSec={5.6} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 96, color: '#1a0f14', letterSpacing: 1, lineHeight: 1.0 }}>OWL CREEK<br />BRIDGE</div>
        <div style={{ marginTop: 10, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: '#3a1a1a', letterSpacing: 6 }}>AMBROSE BIERCE · 1890</div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        retold from Ambrose Bierce (1890)
      </div>
    </AbsoluteFill>
  );
};

export default Tale33OwlCreek;
