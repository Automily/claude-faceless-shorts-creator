import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #70: "Room Five" (ORIGINAL robot vacuum horror, no brands)
// Retention rules v2: bright apartment noon + vacuum + map at frame 0, danger in line 1, pause at 21.16s, 65.0s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale70Vacuum',
  durationInSeconds: 65.0,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff3a3a';
const PALE = '#eef0f4';
const CYAN = '#5ad8e8';
const NIGHT = '#08070a';

const S = {
  hook: [0, 7.9],
  setup: [7.9, 14.1],
  odd: [14.1, 27.2],
  wall: [27.2, 34.2],
  night: [34.2, 42.0],
  end: [42.0, 47.2],
  app: [47.2, 57.4],
  loop: [57.4, 65.0],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Phone: React.FC<{ x: number; y: number; s?: number; children: React.ReactNode; bg?: string }> = ({ x, y, s = 1, children, bg = '#0e1220' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-22} y={-22} width={444} height={844} rx={60} fill="#15161a" stroke="#3a3c44" strokeWidth={6} />
    <svg x={0} y={0} width={400} height={800} viewBox="0 0 400 800">
      <rect width={400} height={800} rx={42} fill={bg} />
      {children}
    </svg>
  </g>
);

const ROOMS = [
  { n: 'living', x: 20, y: 140, w: 360, h: 200 },
  { n: 'kitchen', x: 20, y: 340, w: 150, h: 140 },
  { n: 'bath', x: 170, y: 340, w: 210, h: 140 },
  { n: 'bedroom', x: 20, y: 480, w: 270, h: 200 },
];

// floor-plan map UI; drawn = how many rooms are shown (0..4), r5 / under = red hidden rooms, obstacle = person shape
const MapUI: React.FC<{ drawn?: number; r5?: number; under?: number; obstacle?: number; title?: string; dark?: boolean }> = ({ drawn = 4, r5 = 0, under = 0, obstacle = 0, title = 'Home map', dark = false }) => (
  <g>
    <text x={30} y={90} fontFamily="sans-serif" fontWeight={700} fontSize={36} fill={dark ? '#fff' : '#1a1d24'}>{title}</text>
    {ROOMS.map((r, i) => (
      <g key={r.n} opacity={Math.min(1, Math.max(0, drawn - i))}>
        <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={dark ? '#1c2a3a' : '#cfeef4'} stroke={dark ? '#4a6a8a' : '#4aa8b8'} strokeWidth={4} />
        <text x={r.x + 14} y={r.y + 34} fontFamily="monospace" fontSize={22} fill={dark ? '#9ab8d8' : '#2a6a78'}>{r.n}</text>
      </g>
    ))}
    <g opacity={r5}>
      <rect x={290} y={480} width={90} height={200} fill="rgba(255,58,58,0.25)" stroke={RED} strokeWidth={5} strokeDasharray="10 6" />
      <text x={335} y={600} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={56} fill={RED}>5</text>
    </g>
    <g opacity={under}>
      <rect x={50} y={560} width={150} height={80} fill="rgba(255,58,58,0.3)" stroke={RED} strokeWidth={5} strokeDasharray="10 6" />
      <text x={125} y={608} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={20} fill={RED}>room 6</text>
    </g>
    <g opacity={obstacle} transform="translate(335 560)">
      <ellipse cx={0} cy={30} rx={26} ry={44} fill="#ffb0b0" stroke={RED} strokeWidth={3} />
      <circle cx={-6} cy={-28} r={18} fill="#ffb0b0" stroke={RED} strokeWidth={3} />
    </g>
  </g>
);

const Vacuum: React.FC<{ x: number; y: number; s?: number; light?: number }> = ({ x, y, s = 1, light = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={18} rx={100} ry={26} fill="#000" opacity={0.25} />
    <ellipse cx={0} cy={0} rx={100} ry={36} fill="#2a2e38" />
    <ellipse cx={0} cy={-8} rx={96} ry={30} fill="#3a404c" />
    <ellipse cx={0} cy={-14} rx={26} ry={9} fill="#1a1d24" />
    <circle cx={50} cy={-10} r={6} fill={CYAN} opacity={0.5 + light * 0.5} />
    {light > 0 ? <ellipse cx={0} cy={-10} rx={160} ry={50} fill={CYAN} opacity={0.08 * light} /> : null}
  </g>
);

// =============================================================================
const Tale70Vacuum: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(62.9), F(63.2));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.95 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(63.0), F(63.9)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 200) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(21.16), F(21.45)) * (1 - prog(f, F(26.9), F(27.2)));
  const knocks = [28.2, 28.5, 28.8];
  const roll = prog(f, F(38.4), F(40.3));
  const latch = prog(f, F(42.95), F(43.4));
  const enter = prog(f, F(45.0), F(46.6));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright apartment at noon, vacuum on the floor, phone shows the map with room 5 */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#f4efe6" />
          <rect x={620} y={180} width={360} height={440} fill="#bfe6ff" stroke="#ffffff" strokeWidth={18} />
          <line x1={800} y1={180} x2={800} y2={620} stroke="#fff" strokeWidth={10} />
          <circle cx={900} cy={280} r={46} fill="#fff4b0" />
          <rect y={960} width={1080} height={390} fill="#c8a47a" />
          {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={0} x2={1080} y1={990 + i * 60} y2={990 + i * 60} stroke="#b08a60" strokeWidth={3} />)}
          <Vacuum x={790} y={1080} s={1.1} />
          <Phone x={90} y={340} s={0.85} bg="#f4f5f8">
            <MapUI r5={1} />
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the app draws the map, room by room */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#dfe8ee" />
          <Phone x={250} y={330} s={0.95} bg="#f4f5f8">
            <MapUI drawn={4 * prog(f, F(9.6), F(12.8))} />
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: a new room appears behind the bedroom wall */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#0c1018" />
          <Phone x={250} y={330} s={0.95} bg="#f4f5f8">
            <MapUI r5={prog(f, F(15.6), F(16.2)) * (0.75 + 0.25 * Math.sin(f * 0.25))} />
          </Phone>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* WALL: the bedroom wall, knocking, solid plaster */}
        <g opacity={sceneOp(f, S.wall)}>
          <rect width={1080} height={1350} fill="#e6e0d6" />
          <rect y={1120} width={1080} height={230} fill="#c8a47a" />
          <rect y={1100} width={1080} height={24} fill="#f4f1ea" />
          <rect x={60} y={760} width={380} height={340} rx={20} fill="#8a9ab8" />
          <rect x={60} y={720} width={380} height={80} rx={20} fill="#f4f1ea" />
          {knocks.map((k, i) => {
            const p = t > k && t < k + 0.5 ? (t - k) / 0.5 : -1;
            return p >= 0 ? <circle key={i} cx={760} cy={640} r={30 + p * 160} fill="none" stroke="#6a5a4a" strokeWidth={6} opacity={1 - p} /> : null;
          })}
          <g transform="translate(760 640)" opacity={1 - prog(f, F(29.4), F(29.8))}>
            <ellipse cx={0} cy={0} rx={60} ry={44} fill="#e8c0a0" />
            <rect x={20} y={-20} width={140} height={60} rx={24} fill="#3a4a6a" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* NIGHT: 3:00 AM, the vacuum lights up and rolls past the bed to the wall */}
        <g opacity={sceneOp(f, S.night)}>
          <rect width={1080} height={1350} fill="#080a12" />
          <rect y={1120} width={1080} height={230} fill="#14121a" />
          <rect x={60} y={760} width={380} height={340} rx={20} fill="#1c2232" />
          <rect x={60} y={720} width={380} height={80} rx={20} fill="#2a2e3a" />
          <g transform="translate(300 300)">
            <rect x={-110} y={-50} width={220} height={100} rx={14} fill="#111" stroke="#333" strokeWidth={4} />
            <text x={0} y={22} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={64} fill={RED}>3:00</text>
          </g>
          <Vacuum x={300 + roll * 500} y={1230} s={0.9} light={prog(f, F(35.9), F(36.3))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: the wall clicks open at the floor, the vacuum rolls inside */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#080a12" />
          <rect y={1120} width={1080} height={230} fill="#14121a" />
          <rect x={620} y={1120 - 220 * latch} width={300} height={220 * latch} fill="#000" />
          <rect x={620} y={1120 - 220 * latch} width={300} height={220 * latch} fill="none" stroke="#3a3a4a" strokeWidth={4} />
          <line x1={620} x2={620} y1={700} y2={1120} stroke="#2a2a36" strokeWidth={4} opacity={latch} />
          <line x1={920} x2={920} y1={700} y2={1120} stroke="#2a2a36" strokeWidth={4} opacity={latch} />
          <g opacity={1 - prog(f, F(46.2), F(46.7))}>
            <Vacuum x={770 - 0} y={1230 - enter * 150} s={0.9 - enter * 0.4} light={1} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* APP: morning cleaning report, room 5 cleaned around a person-shaped obstacle */}
        <g opacity={sceneOp(f, S.app)}>
          <rect width={1080} height={1350} fill="#0c1018" />
          <Phone x={250} y={330} s={0.95}>
            <MapUI r5={1} obstacle={prog(f, F(54.1), F(54.6))} title="Cleaning report" dark />
            <rect x={20} y={700} width={360} height={80} rx={18} fill="#1c2234" opacity={prog(f, F(50.4), F(50.8))} />
            <text x={40} y={750} fontFamily="monospace" fontWeight={700} fontSize={22} fill={RED} opacity={prog(f, F(50.4), F(50.8))}>room 5: 1 obstacle avoided</text>
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: next morning, a new room under the bed */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <rect width={1080} height={1350} fill="#dfe8ee" />
          <Phone x={250} y={330} s={0.95} bg="#f4f5f8">
            <MapUI under={prog(f, F(60.4), F(60.9)) * (0.75 + 0.25 * Math.sin(f * 0.25))} />
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(2.33), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>A ROOM THAT DOESN'T EXIST</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(6.13), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>AND IT WENT INSIDE</div>
        </>
      ) : null}

      {/* labels */}
      {label('I LIVE ALONE', 8.44, 10.6, '#1a2a4a', 60, 170)}
      {label('A MAP OF EVERY ROOM', 12.11, 14.0, '#1a2a4a', 58, 170)}
      {label('A NEW ROOM', 15.61, 19.4, PALE, 64, 170)}
      {label('"ROOM 5"', 19.54, 21.1, RED, 70, 170)}
      {label('SOLID PLASTER', 28.82, 31.9, '#2a2a3a', 62, 200)}
      {label('I RESET THE MAP', 32.33, 34.1, '#2a2a3a', 60, 200)}
      {label('I NEVER SCHEDULED THAT', 36.91, 40.2, PALE, 54, 440)}
      {label('FACING THE WALL', 40.37, 41.9, RED, 62, 440)}
      {label('CLICK.', 42.95, 45.1, PALE, 80, 300)}
      {label('IT ROLLED INSIDE', 45.27, 47.1, RED, 62, 300)}
      {label('ROOM 5: CLEANED', 50.44, 53.9, PALE, 60, 170)}
      {label('SHAPED LIKE A PERSON', 54.08, 57.3, RED, 58, 170)}
      {label('UNDER MY BED', 61.77, 62.9, RED, 66, 170)}

      <Sequence from={F(21.16)} durationInFrames={F(5.7)}>
        <PauseCard title="PAUSE" subtitle="your vacuum found a room that isn't there. do you check the wall, or delete the map?" durSec={5.7} accent={CYAN} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 76, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>ROOM FIVE</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: CYAN, letterSpacing: 8 }}>AN ORIGINAL TALE</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={CYAN} />
      <ProgressBar color={CYAN} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit tale · fiction
      </div>
    </AbsoluteFill>
  );
};

export default Tale70Vacuum;
