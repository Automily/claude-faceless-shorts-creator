import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #38: "Obstacle Detected" (ORIGINAL device horror)
// Retention rules v2: bright vacuum-app map at frame 0, danger in line 1, pause at 23.0s, 62.1s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale38Obstacle',
  durationInSeconds: 62.1,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const BLUE = '#4aa8ff';
const RED = '#ff4a5a';
const PALE = '#e8eef6';
const NIGHT = '#06080d';

const S = {
  hook: [0, 8.95],
  setup: [8.95, 16.6],
  clue: [16.6, 22.85],
  pause: [22.85, 28.3],
  check: [28.3, 34.5],
  night: [34.5, 41.3],
  map: [41.3, 52.5],
  end: [52.5, 57.1],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// person-shaped obstacle block (map coords)
const Person: React.FC<{ x: number; y: number; op: number; flag: boolean; dark?: boolean }> = ({ x, y, op, flag, dark }) => (
  <g opacity={op} transform={`translate(${x} ${y})`}>
    <circle cx={0} cy={-34} r={15} fill={dark ? '#5a606c' : '#7a808c'} stroke={flag ? RED : 'none'} strokeWidth={5} />
    <rect x={-20} y={-16} width={40} height={52} rx={10} fill={dark ? '#5a606c' : '#7a808c'} stroke={flag ? RED : 'none'} strokeWidth={5} />
  </g>
);

// the vacuum-app floor plan; viewBox 0 0 700 640
const FloorPlan: React.FC<{ dark?: boolean; person: { x: number; y: number; op: number; flag: boolean }; blocks?: number[]; pathOp?: number }> = ({ dark, person, blocks = [0, 0, 0], pathOp = 1 }) => {
  const c = dark
    ? { living: '#1a2638', kitchen: '#2a2a1c', bed: '#241c34', hall: '#1a2a22', wall: '#3a4456', path: '#2a3a52' }
    : { living: '#cfe6ff', kitchen: '#fff1c4', bed: '#e4d8ff', hall: '#d6f2df', wall: '#ffffff', path: '#9cc2ec' };
  return (
    <svg viewBox="0 0 700 640" width="100%" height="100%">
      <rect x={0} y={0} width={400} height={360} fill={c.living} />
      <rect x={400} y={0} width={300} height={260} fill={c.kitchen} />
      <rect x={400} y={260} width={300} height={380} fill={c.bed} />
      <rect x={0} y={360} width={400} height={280} fill={c.hall} />
      {[[0, 360, 400, 360], [400, 0, 400, 640], [400, 260, 700, 260]].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={c.wall} strokeWidth={10} />
      ))}
      {/* doorway gaps */}
      <rect x={395} y={420} width={10} height={70} fill={c.bed} />
      <rect x={160} y={355} width={80} height={10} fill={c.hall} />
      {/* cleaning path */}
      <g opacity={pathOp} stroke={c.path} strokeWidth={4} fill="none">
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1={20} y1={30 + i * 42} x2={380} y2={30 + i * 42} />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`b${i}`} x1={420} y1={490 + i * 24} x2={600} y2={490 + i * 24} />
        ))}
      </g>
      {/* bed (head at top) */}
      <rect x={560} y={290} width={120} height={170} rx={8} fill="none" stroke={dark ? '#5a5070' : '#9a88c8'} strokeWidth={5} />
      <rect x={575} y={300} width={90} height={34} rx={8} fill={dark ? '#3a3050' : '#c8baf0'} />
      {/* furniture blocks: chair, shoes, dog */}
      <rect x={120} y={120} width={44} height={44} rx={6} fill="#7a808c" opacity={blocks[0]} />
      <rect x={60} y={560} width={36} height={22} rx={6} fill="#7a808c" opacity={blocks[1]} />
      <ellipse cx={260} cy={470} rx={34} ry={20} fill="#7a808c" opacity={blocks[2]} />
      {/* dock */}
      <rect x={20} y={300} width={40} height={20} rx={4} fill={BLUE} />
      <Person x={person.x} y={person.y} op={person.op} flag={person.flag} dark={dark} />
    </svg>
  );
};

// =============================================================================
const Tale38Obstacle: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(56.85), F(57.15));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 9.0 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.4), F(4.0)), prog(f, F(59.6), F(60.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 60, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(23.0), F(23.4)) * (1 - prog(f, F(27.9), F(28.3)));
  // night: vacuum rolls in, stops, turns, arcs around the corner
  const roll = EASE(prog(f, F(35.4), F(36.8)));
  const turn = EASE(prog(f, F(37.8), F(38.5)));
  const arc = EASE(prog(f, F(38.9), F(40.9)));
  const vx = 120 + 420 * roll + Math.sin(arc * Math.PI) * 0 + 220 * arc;
  const vy = 1150 - 280 * roll - Math.sin(arc * Math.PI) * 200;
  const refresh = prog(f, F(47.7), F(48.9));
  const moved = f > F(48.95);
  const spin = (f * 12) % 360;

  const card = (op: number, children: React.ReactNode, dark = false) => (
    <div style={{ position: 'absolute', left: 150, width: 780, top: 420, opacity: op, background: dark ? '#0e131c' : '#f6f8fb', borderRadius: 48, padding: '28px 30px 30px', boxShadow: dark ? '0 0 80px rgba(74,168,255,0.15)' : '0 0 120px rgba(74,168,255,0.35)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 30, color: dark ? '#7a8aa6' : '#6a7280', letterSpacing: 3 }}>LAST CLEAN · MAP</div>
        <div style={{ width: 22, height: 22, borderRadius: 11, background: BLUE }} />
      </div>
      <div style={{ width: 720, height: 658 }}>{children}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* bright backdrop for hook / setup / clue (app scenes) */}
        <g opacity={Math.max(hookOp, sceneOp(f, S.setup), sceneOp(f, S.clue))}>
          <rect width={1080} height={1920} fill="#0d1a2a" />
          <circle cx={540} cy={800} r={640} fill={BLUE} opacity={0.14} />
          <circle cx={540} cy={800} r={380} fill={BLUE} opacity={0.1} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PAUSE + CHECK: dark bedroom corner */}
        <g opacity={Math.max(sceneOp(f, S.pause), sceneOp(f, S.check))}>
          <rect width={1080} height={1350} fill="#0b0e16" />
          <polygon points="0,0 540,420 540,1350 0,1350" fill="#0e121c" />
          <polygon points="1080,0 540,420 540,1350 1080,1350" fill="#121826" />
          <polygon points="0,1350 540,1050 1080,1350" fill="#080a10" />
          {/* foot of the bed */}
          <rect x={720} y={1080} width={360} height={140} fill="#1a1e2a" />
          {/* flashlight cone in CHECK */}
          <polygon points="1080,1350 420,520 700,520" fill="#fff6d8" opacity={0.18 * prog(f, F(28.6), F(29.0)) * (1 - prog(f, F(33.9), F(34.4)))} />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* NIGHT: top-down bedroom, the vacuum goes around nothing */}
        <g opacity={sceneOp(f, S.night)}>
          <rect width={1080} height={1350} fill="#080b12" />
          <rect x={80} y={380} width={920} height={900} fill="#0e121c" stroke="#1c2434" strokeWidth={12} />
          <rect x={640} y={420} width={320} height={460} rx={14} fill="#161b28" />
          <rect x={670} y={440} width={260} height={90} rx={14} fill="#20283a" />
          <circle cx={vx} cy={vy} r={70} fill="#1a1f2a" stroke="#3a4456" strokeWidth={6} />
          <circle cx={vx + Math.cos((turn * 90 - 90) * Math.PI / 180) * 40} cy={vy + Math.sin((turn * 90 - 90) * Math.PI / 180) * 40} r={9} fill={BLUE} />
          {/* the path it took, curving around empty space */}
          <path d={`M 120 1150 L 540 870 Q 860 ${870 - 380} 980 870`} fill="none" stroke={BLUE} strokeWidth={5} strokeDasharray="14 12" opacity={0.35 * arc} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* MAP + TWIST: dark phone glow */}
        <g opacity={sceneOp(f, S.map)}>
          <rect width={1080} height={1350} fill="#05070c" />
          <circle cx={540} cy={800} r={560} fill={BLUE} opacity={0.08} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* HOOK / LOOP: the app map, person in the corner */}
      {hookOp > 0.01
        ? card(
            hookOp,
            <FloorPlan person={{ x: 650, y: 590, op: hk(4.85), flag: hk(7.4) > 0.5 }} blocks={[1, 1, 1]} />,
          )
        : null}
      {hookOp > 0.01 ? (
        <div style={{ position: 'absolute', left: 40, right: 40, top: 1225, textAlign: 'center', opacity: hookOp * hk(7.4), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 54, color: RED, textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>⚠ OBSTACLE: BEDROOM CORNER</div>
      ) : null}

      {/* SETUP: chairs, shoes, the dog */}
      {sceneOp(f, S.setup) > 0.01
        ? card(sceneOp(f, S.setup), <FloorPlan person={{ x: 650, y: 590, op: 0, flag: false }} blocks={[prog(f, F(11.4), F(11.7)), prog(f, F(12.1), F(12.4)), prog(f, F(12.85), F(13.15))]} pathOp={prog(f, F(14.9), F(15.4))} />)
        : null}
      {sceneOp(f, S.setup) > 0.01 ? (
        <div style={{ position: 'absolute', left: 150, width: 780, top: 1230, display: 'flex', justifyContent: 'space-around', opacity: sceneOp(f, S.setup), fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: PALE }}>
          <span style={{ opacity: prog(f, F(11.4), F(11.7)) }}>🪑 chair</span>
          <span style={{ opacity: prog(f, F(12.1), F(12.4)) }}>👟 shoes</span>
          <span style={{ opacity: prog(f, F(12.85), F(13.15)) }}>🐕 dog</span>
        </div>
      ) : null}

      {/* CLUE: the bedroom, the block, the timestamps */}
      {sceneOp(f, S.clue) > 0.01 ? (
        <div style={{ position: 'absolute', left: 150, width: 780, top: 420, opacity: sceneOp(f, S.clue), background: '#f6f8fb', borderRadius: 48, padding: '30px', boxShadow: '0 0 120px rgba(74,168,255,0.35)' }}>
          <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 30, color: '#6a7280', letterSpacing: 3 }}>BEDROOM · OBSTACLE LOG</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 26, marginTop: 20 }}>
            <svg width={160} height={180} viewBox="-40 -60 80 110">
              <Person x={0} y={0} op={1} flag={true} />
            </svg>
            <div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: '#1a1d24' }}>foot of bed</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 40, color: '#c8323e', opacity: prog(f, F(19.35), F(19.65)) }}>2:00 → 4:00 AM</div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 34, color: '#6a7280', opacity: prog(f, F(21.25), F(21.55)) }}>position change: none</div>
            </div>
          </div>
        </div>
      ) : null}

      {/* CHECK: the schedule */}
      {sceneOp(f, S.check) > 0.01 ? (
        <div style={{ position: 'absolute', left: 190, width: 700, top: 1150, opacity: sceneOp(f, S.check) * prog(f, F(30.9), F(31.2)), padding: '22px 30px', borderRadius: 26, background: '#f6f8fb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: '#1a1d24' }}>⏰ Clean at 3:00 AM</span>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: '#2a8a6a' }}>ON</span>
        </div>
      ) : null}

      {/* MAP + TWIST: the live map in the dark */}
      {sceneOp(f, S.map) > 0.01
        ? card(
            sceneOp(f, S.map),
            <FloorPlan dark person={{ x: moved ? 548 : 650, y: moved ? 330 : 590, op: f > F(47.7) && f < F(48.95) ? 0 : prog(f, F(42.7), F(43.0)), flag: true }} blocks={[1, 1, 1]} />,
            true,
          )
        : null}
      {sceneOp(f, S.map) > 0.01 && refresh > 0 && refresh < 1 ? (
        <div style={{ position: 'absolute', left: 510, top: 760, width: 60, height: 60, borderRadius: 30, border: `8px solid ${BLUE}`, borderTopColor: 'transparent', transform: `rotate(${spin}deg)` }} />
      ) : null}

      {/* labels */}
      {label('CHAIRS. SHOES. THE DOG.', 11.4, 13.8, PALE, 56)}
      {label('GRAY BLOCKS', 13.85, 16.4, PALE, 64)}
      {label('IT NEVER MOVED', 21.25, 22.7, RED, 68)}
      {label('NOTHING THERE', 29.5, 30.8, PALE, 68)}
      {label('I STAYED AWAKE', 32.8, 34.3, PALE, 66)}
      {label('3:00 AM', 34.6, 36.7, PALE, 80)}
      {label('IT STOPPED', 37.0, 37.8, PALE, 70)}
      {label('IT TURNED', 37.8, 38.9, PALE, 70)}
      {label('AROUND SOMETHING', 38.95, 41.2, RED, 66)}
      {label('WHERE I WAS STARING', 45.25, 47.2, PALE, 60)}
      {label('MAP REFRESHED', 47.7, 48.9, BLUE, 62)}
      {label('BESIDE MY PILLOW', 50.4, 52.4, RED, 68)}
      {label('I DIDN\'T TURN ON THE LIGHT', 52.6, 54.2, PALE, 56, 800)}
      {label('WHAT THE VACUUM SEES', 54.8, 57.0, RED, 62, 900)}

      <Sequence from={F(23.0)} durationInFrames={F(5.2)}>
        <PauseCard title="PAUSE" subtitle="something stood by your bed for two hours. check the corner?" durSec={5.2} accent={BLUE} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 96, color: '#ffffff', textShadow: `0 0 40px ${BLUE}` }}>OBSTACLE DETECTED</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: BLUE, letterSpacing: 8 }}>BEDROOM · 2:00 AM</div>
      </div>

      <Captions lines={VO} y={1500} accent={BLUE} />
      <ProgressBar color={BLUE} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit Tale
      </div>
    </AbsoluteFill>
  );
};

export default Tale38Obstacle;
