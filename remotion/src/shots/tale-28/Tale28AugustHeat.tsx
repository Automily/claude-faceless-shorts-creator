import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #28: "August Heat" (W. F. Harvey, 1910), told by the artist
// Retention rules v2: sun-bleached sketch + gravestone as frame 0, danger in line 1, pause at 20.25s, 64.2s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale28AugustHeat',
  durationInSeconds: 64.2,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const INK = '#120c08';
const PALE = '#fff4e0';
const HEAT = '#ff8a3d';
const RED = '#e0453a';
const STONE = '#b9b2a6';

const S = {
  hook: [0, 6.9],
  setup: [6.9, 15.45],
  walk: [15.45, 20.1],
  pause: [20.1, 25.85],
  stone: [25.85, 37.9],
  bday: [37.9, 41.85],
  stay: [41.85, 47.45],
  now: [47.45, 56.25],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Face: React.FC<{ draw: number; x: number; y: number; s: number }> = ({ draw, x, y, s }) => {
  const d = (len: number) => ({ strokeDasharray: len, strokeDashoffset: len * (1 - draw) });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#2a221a" strokeWidth={5} strokeLinecap="round">
      <path d="M -70 -10 C -80 -110, 80 -110, 70 -10 C 76 50, 50 96, 0 100 C -50 96, -76 50, -70 -10 Z" style={d(560)} />
      <path d="M -60 40 C -70 80, -40 120, 0 124 C 40 120, 70 80, 60 40" style={d(260)} />
      <path d="M -38 -14 L -16 -14 M 16 -14 L 38 -14" style={d(60)} />
      <circle cx={-27} cy={-2} r={5} style={d(40)} />
      <circle cx={27} cy={-2} r={5} style={d(40)} />
      <path d="M 0 0 L -8 34 L 6 36" style={d(70)} />
      <path d="M -24 60 Q 0 50 24 60" style={d(60)} />
      <path d="M -120 220 L -90 140 Q 0 160 90 140 L 120 220" style={d(320)} />
    </g>
  );
};

const Stone: React.FC<{ x: number; y: number; w: number; h: number; lines: { text: string; op: number; color?: string; size: number }[] }> = ({ x, y, w, h, lines }) => (
  <g>
    <path d={`M ${x} ${y + h} L ${x} ${y + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} L ${x + w} ${y + h} Z`} fill={STONE} stroke="#7d766a" strokeWidth={6} />
    {lines.map((l, i) => (
      <text key={i} x={x + w / 2} y={y + w / 2 + 10 + lines.slice(0, i + 1).reduce((a, b) => a + b.size + 22, 0) - l.size} textAnchor="middle" fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={l.size} fill={l.color ?? '#3a342c'} opacity={l.op}>
        {l.text}
      </text>
    ))}
  </g>
);

const Mason: React.FC<{ x: number; y: number; s: number; arm?: number }> = ({ x, y, s, arm = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={INK}>
    <circle cx={0} cy={-200} r={34} />
    <path d="M -60 -160 Q 0 -176 60 -160 L 74 0 L -74 0 Z" />
    <path d={`M 50 -140 L ${110 + 10 * arm} ${-96 - 20 * arm}`} stroke={INK} strokeWidth={20} strokeLinecap="round" />
  </g>
);

// =============================================================================
const Tale28AugustHeat: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const loopIn = prog(f, F(56.3), F(56.6));
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, prog(f, F(56.45), F(56.9)));
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const sketchOp = Math.max(loopState, t < 7 ? prog(f, F(1.1), F(1.4)) : prog(f, F(56.6), F(57.3)));
  const stoneOp = Math.max(loopState, t < 7 ? prog(f, F(4.6), F(4.9)) : prog(f, F(60.7), F(61.2)));
  const titleOp = Math.max(1 - prog(f, F(4.7), F(5.3)), prog(f, F(62.6), F(63.6)));

  const shimmer = (k: number) => Math.sin(f * 0.25 + k) * 3;

  const label = (text: string, at: number, until: number, color = PALE, size = 60) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 300, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.85)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const draw = EASE(prog(f, F(10.3), F(14.0)));
  const sparks = t > 51.1 && t < 56.3;

  return (
    <AbsoluteFill style={{ background: INK }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6c27a" />
            <stop offset="1" stopColor="#f08a46" />
          </linearGradient>
        </defs>

        {/* ---------- HOOK / LOOP: the sketch and the stone ---------- */}
        <g opacity={hookOp}>
          <rect width={1080} height={1920} fill="url(#sky)" />
          <circle cx={820} cy={430} r={110} fill="#fff1c8" />
          <circle cx={820} cy={430} r={220} fill="#fff1c8" opacity={0.25} />
          <rect x={0} y={1260} width={1080} height={660} fill="#5a3a22" />
          <g opacity={sketchOp} transform="rotate(-6 320 760)">
            <rect x={110} y={520} width={420} height={500} fill="#fbf7ee" stroke="#d8cdb8" strokeWidth={4} />
            <Face draw={1} x={320} y={720} s={1.05} />
            <text x={320} y={990} textAnchor="middle" fontFamily={FONT_MONO} fontSize={24} fill="#6a5a48">this morning</text>
          </g>
          <g opacity={stoneOp}>
            <Stone x={600} y={640} w={360} h={620} lines={[{ text: 'J. C.', op: 1, size: 44 }, { text: 'WITHENCROFT', op: 1, size: 40 }, { text: 'DIED', op: 1, size: 34 }, { text: 'AUG. 20', op: 1, size: 52, color: RED }]} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={INK} />
        </g>

        {/* ---------- THE HEAT; THE SKETCH ---------- */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1920} fill="#f08a46" />
          <circle cx={540} cy={560} r={260 + shimmer(0)} fill="#fff1c8" opacity={0.35} />
          <rect x={170} y={520} width={740} height={820} fill="#fbf7ee" stroke="#d8cdb8" strokeWidth={6} />
          <Face draw={draw} x={540} y={850} s={1.6} />
          <rect x={0} y={1350} width={1080} height={570} fill={INK} />
        </g>

        {/* ---------- THE STONEMASON'S YARD ---------- */}
        <g opacity={Math.max(sceneOp(f, S.walk), sceneOp(f, S.pause) * 0.55)}>
          <rect width={1080} height={1920} fill="url(#sky)" />
          <rect x={0} y={1180} width={1080} height={740} fill="#6a4a30" />
          <rect x={120} y={560} width={840} height={110} fill="#3a2a1c" />
          <text x={540} y={634} textAnchor="middle" fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={48} fill="#f4d9a8">MONUMENTS · STONEMASON</text>
          {[[150, 900, 180, 300], [380, 960, 150, 240], [800, 920, 170, 280]].map(([x, y, w, h], i) => (
            <Stone key={i} x={x} y={y} w={w} h={h} lines={[]} />
          ))}
          <Mason x={640} y={1180} s={1.3} />
          <circle cx={640} cy={920} r={150} fill="none" stroke={RED} strokeWidth={8} opacity={prog(f, F(18.7), F(19.0))} />
          <rect x={0} y={1350} width={1080} height={570} fill={INK} />
        </g>

        {/* ---------- THE HEADSTONE ---------- */}
        <g opacity={sceneOp(f, S.stone)}>
          <rect width={1080} height={1920} fill="#e89a5a" />
          <rect x={0} y={1250} width={1080} height={670} fill="#6a4a30" />
          <Stone
            x={190}
            y={460}
            w={700}
            h={860}
            lines={[
              { text: 'SACRED TO THE MEMORY OF', op: prog(f, F(26.8), F(27.2)), size: 38 },
              { text: 'JAMES CLARENCE', op: prog(f, F(28.2), F(28.5)), size: 62 },
              { text: 'WITHENCROFT', op: prog(f, F(28.2), F(28.5)), size: 62 },
              { text: 'BORN JAN. 18', op: prog(f, F(29.3), F(29.6)), size: 50 },
              { text: 'DIED AUG. 20', op: prog(f, F(30.3), F(30.6)), size: 66, color: RED },
            ]}
          />
          <g opacity={prog(f, F(32.0), F(32.4))}>
            <Mason x={930} y={1250} s={0.9} arm={Math.abs(Math.sin(f * 0.3))} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={INK} />
        </g>

        {/* ---------- THE SAME BIRTHDAY ---------- */}
        <g opacity={sceneOp(f, S.bday)}>
          <rect width={1080} height={1920} fill="#2a1a10" />
          {[
            { y: 560, who: 'HIM', op: prog(f, F(38.3), F(38.7)) },
            { y: 860, who: 'ME', op: prog(f, F(38.9), F(39.3)) },
          ].map((c) => (
            <g key={c.who} opacity={c.op}>
              <rect x={190} y={c.y} width={700} height={220} rx={20} fill="#3a2618" stroke={prog(f, F(40.0), F(40.3)) > 0.5 ? RED : '#7a5a3a'} strokeWidth={8} />
              <text x={250} y={c.y + 132} fontFamily={FONT_MONO} fontWeight={700} fontSize={44} fill="#c8a880">{c.who}</text>
              <text x={840} y={c.y + 140} textAnchor="end" fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={90} fill={PALE}>JAN. 18</text>
            </g>
          ))}
        </g>

        {/* ---------- STAY UNTIL MIDNIGHT (clock) ---------- */}
        <g opacity={sceneOp(f, S.stay)}>
          <rect width={1080} height={1920} fill="#1e140c" />
          <circle cx={540} cy={860} r={300} fill="#f4e6c8" stroke="#7a5a3a" strokeWidth={16} />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1={540 + 250 * Math.sin((i * Math.PI) / 6)} y1={860 - 250 * Math.cos((i * Math.PI) / 6)} x2={540 + 280 * Math.sin((i * Math.PI) / 6)} y2={860 - 280 * Math.cos((i * Math.PI) / 6)} stroke="#3a2a1c" strokeWidth={10} />
          ))}
          {(() => {
            const hr = 9 + 2 * EASE(prog(f, F(42.0), F(47.0)));
            const ha = (hr / 12) * Math.PI * 2;
            const ma = (hr % 1) * Math.PI * 2;
            return (
              <g stroke="#2a1c10" strokeLinecap="round">
                <line x1={540} y1={860} x2={540 + 150 * Math.sin(ha)} y2={860 - 150 * Math.cos(ha)} strokeWidth={18} />
                <line x1={540} y1={860} x2={540 + 230 * Math.sin(ma)} y2={860 - 230 * Math.cos(ma)} strokeWidth={10} />
              </g>
            );
          })()}
          <line x1={540} y1={580} x2={540} y2={630} stroke={RED} strokeWidth={14} opacity={prog(f, F(43.8), F(44.1))} />
        </g>

        {/* ---------- THE WORKSHOP: 11 PM ---------- */}
        <g opacity={sceneOp(f, S.now)}>
          <rect width={1080} height={1920} fill="#4a2e1a" />
          <circle cx={540} cy={900} r={520} fill="#ffb460" opacity={0.22} />
          <rect x={0} y={1080} width={1080} height={840} fill="#2a1a10" />
          {/* my desk + letter */}
          <rect x={80} y={1000} width={460} height={30} fill="#5a3a22" />
          <rect x={150} y={930} width={260} height={80} fill={PALE} transform="rotate(-4 280 970)" />
          {[0, 1, 2].map((i) => (
            <line key={i} x1={170} y1={952 + i * 18} x2={170 + 200 * prog(f, F(49.3 + i * 0.5), F(49.8 + i * 0.5))} y2={950 + i * 18} stroke="#3a2a1c" strokeWidth={4} />
          ))}
          <circle cx={300} cy={960} r={14} fill="#ffd27a" />
          {/* the mason at his bench */}
          <rect x={600} y={1020} width={400} height={30} fill="#5a3a22" />
          <Mason x={800} y={1080} s={1.5} arm={sparks ? Math.abs(Math.sin(f * 0.6)) : 0} />
          {sparks
            ? Array.from({ length: 8 }, (_, i) => (
                <circle key={i} cx={970 + ((i * 37 + f * 11) % 90) - 20} cy={930 - ((i * 53 + f * 7) % 70)} r={5} fill="#ffd27a" opacity={(f + i) % 4 < 2 ? 1 : 0.3} />
              ))
            : null}
          <text x={540} y={560} textAnchor="middle" fontFamily={FONT_MONO} fontWeight={700} fontSize={56} fill="#ffd27a" opacity={prog(f, F(47.9), F(48.3))}>11:00 PM</text>
          <rect x={0} y={1350} width={1080} height={570} fill={INK} />
        </g>

        {/* heat haze in the outro */}
        <rect width={1080} height={1350} fill={RED} opacity={t > 53.2 && t < 56.3 ? 0.18 + 0.06 * Math.sin(f * 0.5) : 0} />
      </svg>

      {/* labels */}
      {label('AUGUST. THE HEAT.', 7.4, 10.2, PALE, 66)}
      {label('FAT. BALD. A STRANGER.', 12.15, 15.4, '#2a1a10', 58)}
      {label('THE MAN FROM MY DRAWING', 18.7, 20.1, PALE, 56)}
      {label('MY NAME', 28.2, 29.3, PALE, 64)}
      {label('MY BIRTHDAY', 29.3, 30.3, PALE, 64)}
      {label("TODAY'S DATE", 30.3, 31.9, '#ffd0c0', 70)}
      {label('"I MADE THE NAME UP."', 36.2, 37.9, PALE, 58)}
      {label('THE SAME DAY', 40.0, 41.85, RED, 72)}
      {label('STAY UNTIL MIDNIGHT', 43.8, 47.4, PALE, 62)}
      {label('HE IS SHARPENING A CHISEL', 51.1, 53.1, '#ffd27a', 52)}
      {label('ENOUGH TO DRIVE A MAN MAD', 53.5, 56.2, '#ffb0a0', 54)}

      <Sequence from={F(20.25)} durationInFrames={F(5.5)}>
        <PauseCard title="PAUSE" subtitle="the stranger you drew is real. walk into that yard?" durSec={5.5} accent={HEAT} y={320} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 116, color: '#2a1408', letterSpacing: 2 }}>AUGUST HEAT</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: '#3a2010', opacity: 0.9, letterSpacing: 8 }}>TOLD BY THE ARTIST</div>
      </div>

      <Captions lines={VO} y={1480} accent={HEAT} />
      <ProgressBar color={HEAT} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#a08a70', opacity: 0.7 }}>
        retold from W. F. Harvey, 1910
      </div>
    </AbsoluteFill>
  );
};

export default Tale28AugustHeat;
