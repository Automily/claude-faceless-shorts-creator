import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #53: "Two People Home" (ORIGINAL smart-thermostat horror; no brands)
// Retention rules v2: bright thermostat-app alert at frame 0, danger in line 1, pause at 20.6s, 64.7s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale53TwoHome',
  durationInSeconds: 64.7,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const NIGHT = '#08070a';
const TEAL = '#3fd0b8';

const S = {
  hook: [0, 6.3],
  setup: [6.3, 12.9],
  history: [12.9, 20.4],
  pause: [20.4, 26.9],
  night: [26.9, 33.4],
  change: [33.4, 39.7],
  search: [39.7, 45.2],
  attic: [45.2, 52.2],
  end: [52.2, 59.65],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the thermostat app on a phone
const PhoneApp: React.FC<{ temp: number; people: number; alertOp: number; dark?: boolean }> = ({ temp, people, alertOp, dark }) => (
  <g>
    <rect x={310} y={380} width={460} height={700} rx={48} fill="#14161c" />
    <rect x={326} y={396} width={428} height={668} rx={36} fill={dark ? '#0e1418' : '#f6f8fb'} />
    <text x={540} y={460} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={26} fill={dark ? '#8aa0a8' : '#5a6470'}>HOME · CLIMATE</text>
    <circle cx={540} cy={660} r={150} fill="none" stroke={dark ? '#1e3a3a' : '#dde6ec'} strokeWidth={26} />
    <path d="M 420 750 A 150 150 0 1 1 660 750" fill="none" stroke={AMBER} strokeWidth={26} strokeLinecap="round" />
    <text x={540} y={690} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={110} fill={dark ? '#eef0f4' : '#1a1d24'}>{temp}°</text>
    <g opacity={alertOp}>
      <rect x={350} y={860} width={380} height={150} rx={22} fill={RED} />
      <text x={540} y={922} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={38} fill="#ffffff">{people} PEOPLE HOME</text>
      <text x={540} y={970} textAnchor="middle" fontFamily="sans-serif" fontWeight={600} fontSize={24} fill="#ffe0dc">occupancy detected</text>
    </g>
  </g>
);

const Panel: React.FC<{ x: number; y: number; temp: number; glow: number; s?: number }> = ({ x, y, temp, glow, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={120} fill={TEAL} opacity={0.12 * glow} />
    <rect x={-80} y={-80} width={160} height={160} rx={80} fill="#22262e" stroke="#4a4e56" strokeWidth={6} />
    <text x={0} y={22} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={64} fill={TEAL} opacity={0.25 + 0.75 * glow}>{temp}</text>
  </g>
);

// =============================================================================
const Tale53TwoHome: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(59.65), F(59.95));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 6.35 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.0), F(3.6)), prog(f, F(61.6), F(62.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const setTemp = t < 10.6 ? 68 : 74;
  const rows = (i: number) => prog(f, F(14.7 + i * 0.9), F(14.9 + i * 0.9));
  const pauseDim = prog(f, F(20.6), F(21.0)) * (1 - prog(f, F(26.2), F(26.6)));
  const buzz = t > 31.1 && t < 32.6 ? Math.sin(f * 2.2) * 6 : 0;
  const notif = prog(f, F(31.1), F(31.4));
  const panelOn = prog(f, F(34.3), F(34.7));
  const panelTemp = t < 35.85 ? 71 : 74;
  const lights = prog(f, F(40.5), F(40.9));
  const gap = prog(f, F(48.7), F(49.2));
  const torch = 0.9 + 0.1 * Math.sin(f * 0.5);

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright bedroom, the thermostat app alert */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#dfeaf2" />
          <rect x={0} y={1120} width={1080} height={230} fill="#b8c8d4" />
          <PhoneApp temp={74} people={2} alertOp={Math.max(loopState, t < 6.35 ? prog(f, F(1.6), F(1.9)) : 0)} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the wall thermostat, 68 before work -> 74 on return */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#e8e0d4" />
          <rect x={0} y={1160} width={1080} height={190} fill="#a88a68" />
          <rect x={700} y={430} width={240} height={730} fill="#8a6a4a" />
          <circle cx={900} cy={780} r={14} fill="#d8c080" />
          <Panel x={420} y={720} temp={setTemp} glow={1} s={1.9} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* HISTORY + PAUSE: the change log, 3:12 AM every night */}
        <g opacity={Math.max(sceneOp(f, S.history), sceneOp(f, S.pause))}>
          <rect width={1080} height={1350} fill="#1a2028" />
          <rect x={160} y={400} width={760} height={880} rx={40} fill="#f6f8fb" />
          <text x={540} y={470} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={34} fill="#1a1d24">HISTORY</text>
          {['MON', 'TUE', 'WED', 'THU', 'FRI'].map((d, i) => (
            <g key={d} opacity={rows(i)}>
              <rect x={200} y={510 + i * 148} width={680} height={124} rx={18} fill={i === 4 ? '#ffe4e0' : '#eef2f6'} />
              <text x={230} y={562 + i * 148} fontFamily="sans-serif" fontWeight={800} fontSize={34} fill={RED}>{d} 3:12 AM</text>
              <text x={230} y={606 + i * 148} fontFamily="sans-serif" fontWeight={600} fontSize={28} fill="#4a5260">Manual change · Hallway panel</text>
              <text x={850} y={590 + i * 148} textAnchor="end" fontFamily="sans-serif" fontWeight={800} fontSize={40} fill="#1a1d24">74°</text>
            </g>
          ))}
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* NIGHT: dark bedroom, phone buzzing on the duvet */}
        <g opacity={sceneOp(f, S.night)}>
          <rect width={1080} height={1350} fill="#0a0c12" />
          <rect x={0} y={900} width={1080} height={450} fill="#1a1e2a" />
          <rect x={80} y={760} width={920} height={180} rx={30} fill="#232838" />
          <g transform={`translate(${buzz} 0)`}>
            <circle cx={540} cy={1060} r={240} fill="#9ad0ff" opacity={0.08 + 0.1 * notif} />
            <rect x={420} y={940} width={240} height={330} rx={30} fill="#14161c" />
            <rect x={432} y={952} width={216} height={306} rx={22} fill={notif > 0 ? '#e8f0f8' : '#1a2230'} />
            <text x={540} y={1030} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={44} fill={notif > 0 ? '#1a1d24' : '#5a6a80'}>3:11</text>
            <g opacity={notif}>
              <rect x={444} y={1070} width={192} height={110} rx={16} fill={RED} />
              <text x={540} y={1116} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={28} fill="#fff">MOTION</text>
              <text x={540} y={1156} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={24} fill="#ffe0dc">Hallway</text>
            </g>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CHANGE: dark hallway, the panel wakes up by itself */}
        <g opacity={sceneOp(f, S.change)}>
          <rect width={1080} height={1350} fill="#07090c" />
          <path d="M 0 380 L 380 600 L 380 1080 L 0 1350 Z" fill="#0e1218" />
          <path d="M 1080 380 L 700 600 L 700 1080 L 1080 1350 Z" fill="#0e1218" />
          <rect x={380} y={600} width={320} height={480} fill="#05060a" />
          <Panel x={190} y={760} temp={panelTemp} glow={panelOn} s={1.3} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SEARCH: every light on, every door open, nobody */}
        <g opacity={sceneOp(f, S.search)}>
          <rect width={1080} height={1350} fill="#0e1218" />
          <rect width={1080} height={1350} fill="#e8dcc0" opacity={0.85 * lights} />
          <path d="M 0 380 L 380 600 L 380 1080 L 0 1350 Z" fill="#c8b898" opacity={lights} />
          <path d="M 1080 380 L 700 600 L 700 1080 L 1080 1350 Z" fill="#c8b898" opacity={lights} />
          {[[90, 700], [250, 760], [830, 760], [990, 700]].map(([dx, dy], i) => (
            <rect key={i} x={dx - 50} y={dy - 160} width={100} height={340} fill="#1a1410" opacity={0.6 + 0.4 * prog(f, F(41.4 + i * 0.35), F(41.6 + i * 0.35))} />
          ))}
          <rect x={380} y={600} width={320} height={480} fill="#a89878" opacity={lights} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ATTIC: the hatch above the panel, open an inch, warm air falling */}
        <g opacity={sceneOp(f, S.attic)}>
          <rect width={1080} height={1350} fill="#d8ccb0" />
          <rect x={0} y={380} width={1080} height={260} fill="#c8bca0" />
          <rect x={300} y={440} width={480} height={170} fill="#b8ac90" stroke="#8a7e66" strokeWidth={10} />
          <rect x={300} y={440} width={480} height={22 * gap + 4} fill="#050403" />
          <g opacity={gap}>
            {[0, 1, 2, 3].map((i) => {
              const ph = (f * 0.03 + i / 4) % 1;
              return <path key={i} d={`M ${360 + i * 110} ${470 + ph * 420} q 20 30 0 60 q -20 30 0 60`} stroke="#ff9a4a" strokeWidth={5} fill="none" opacity={0.5 * (1 - ph)} />;
            })}
          </g>
          <Panel x={540} y={1000} temp={74} glow={1} s={1.1} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: flashlight in the attic — blankets, wrappers, my schedule */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#050404" />
          <path d="M 0 520 L 540 380 L 1080 520 L 1080 1350 L 0 1350 Z" fill="#100c08" />
          <ellipse cx={540} cy={960} rx={440 * torch} ry={300 * torch} fill="#fff2c8" opacity={0.12} />
          <g opacity={prog(f, F(53.2), F(53.6))}>
            <path d="M 200 1080 Q 320 960 480 1040 Q 560 1100 420 1160 L 220 1160 Z" fill="#5a4a6a" />
            <path d="M 260 1060 Q 360 1000 460 1060" stroke="#7a6a8a" strokeWidth={10} fill="none" />
          </g>
          <g opacity={prog(f, F(54.7), F(55.0))}>
            <rect x={560} y={1120} width={70} height={40} rx={6} fill="#c84a3a" transform="rotate(-18 595 1140)" />
            <rect x={660} y={1150} width={60} height={34} rx={6} fill="#e8c040" transform="rotate(24 690 1167)" />
          </g>
          <g opacity={prog(f, F(55.9), F(56.3))}>
            <rect x={600} y={830} width={300} height={220} rx={8} fill="#ece4d0" transform="rotate(-6 750 940)" />
            <g transform="rotate(-6 750 940)">
              {['MON 7:40 leaves', 'TUE 7:40 leaves', 'home 6:15', 'bed 11:30', 'likes 68. ✗'].map((l, i) => (
                <text key={l} x={624} y={872 + i * 38} fontFamily="monospace" fontSize={24} fill="#2a2a3a">{l}</text>
              ))}
            </g>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(3.45), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#1a1d24', textShadow: '0 0 18px rgba(255,255,255,0.9)' }}>I LIVE ALONE</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(4.67), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: '#c0141a', textShadow: '0 0 18px rgba(255,255,255,0.9)' }}>AND I'M IN BED</div>
        </>
      ) : null}

      {/* labels */}
      {label('68° BEFORE WORK', 8.9, 10.5, '#1a1d24', 62)}
      {label('HOME TO 74°', 10.55, 12.8, '#c0141a', 66)}
      {label('MANUAL CHANGE', 14.7, 15.85, PALE, 62)}
      {label('HALLWAY PANEL', 15.88, 17.0, AMBER, 62)}
      {label('3:12 A.M.', 17.05, 18.35, RED, 70)}
      {label('EVERY NIGHT', 18.39, 20.3, RED, 70)}
      {label('3:11 A.M.', 28.88, 31.1, PALE, 70)}
      {label('MOTION. HALLWAY.', 31.15, 33.3, RED, 64)}
      {label('BY ITSELF', 34.3, 35.8, TEAL, 66)}
      {label('74°', 35.85, 37.3, AMBER, 90)}
      {label('THE WAY SOMEBODY LIKES IT', 37.35, 39.6, RED, 52)}
      {label('EVERY ROOM', 41.4, 43.8, '#1a1d24', 64)}
      {label('EMPTY', 43.85, 45.1, RED, 80)}
      {label('THE ATTIC HATCH', 46.0, 48.4, '#1a1d24', 62)}
      {label('OPEN AN INCH', 48.4, 49.85, RED, 64)}
      {label('WARM AIR FALLING', 49.9, 52.1, '#b0201a', 60)}
      {label('BLANKETS', 53.2, 54.6, PALE, 66)}
      {label('FOOD WRAPPERS', 54.65, 55.5, PALE, 62)}
      {label('MY SCHEDULE', 55.55, 58.3, RED, 68)}
      {label('NEVER FOUND', 58.4, 59.6, AMBER, 70)}

      <Sequence from={F(20.6)} durationInFrames={F(5.8)}>
        <PauseCard title="PAUSE" subtitle="someone changes your thermostat every night at 3:12. do you check the hallway?" durSec={5.8} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>TWO PEOPLE HOME</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>A CANDLELIT ORIGINAL</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original story · fiction
      </div>
    </AbsoluteFill>
  );
};

export default Tale53TwoHome;
