import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #41: "Check Rear Seat" (ORIGINAL car horror)
// Retention rules v2: bright dusk windshield + glowing dash alert at frame 0, danger in line 1, pause at 19.52s, 65.0s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale41RearSeat',
  durationInSeconds: 65.0,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff5a4a';
const PALE = '#eef0f4';
const BLUE = '#5aa8ff';
const NIGHT = '#08070a';

const S = {
  hook: [0, 6.5],
  setup: [6.5, 12.9],
  empty: [12.9, 19.38],
  pause: [19.38, 25.38],
  belt: [25.38, 32.58],
  home: [32.58, 37.57],
  app: [37.57, 43.68],
  twist: [43.68, 52.05],
  end: [52.05, 59.05],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the view in the rear-view mirror: an empty back bench
const MirrorView: React.FC<{ x: number; y: number; w: number; h: number; belt?: number; dim?: number; streak?: number }> = ({ x, y, w, h, belt = 0, dim = 0, streak = 0 }) => (
  <g>
    <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={h * 0.28} fill="#0a0a0c" />
    <clipPath id={`mv-${x}-${y}`}>
      <rect x={x} y={y} width={w} height={h} rx={h * 0.24} />
    </clipPath>
    <g clipPath={`url(#mv-${x}-${y})`}>
      <rect x={x} y={y} width={w} height={h} fill="#2a3040" />
      <rect x={x + w * 0.12} y={y + h * 0.08} width={w * 0.76} height={h * 0.4} rx={20} fill="#1a2232" />
      <rect x={x + ((streak * w * 1.6) % (w * 1.6)) - w * 0.3} y={y + h * 0.1} width={w * 0.08} height={h * 0.36} fill="#ffd890" opacity={0.25} />
      <rect x={x} y={y + h * 0.5} width={w} height={h * 0.5} fill="#3a3a44" />
      <rect x={x + w * 0.2} y={y + h * 0.36} width={w * 0.14} height={h * 0.2} rx={10} fill="#4a4a56" />
      <rect x={x + w * 0.66} y={y + h * 0.36} width={w * 0.14} height={h * 0.2} rx={10} fill="#4a4a56" />
      <g opacity={belt}>
        <line x1={x + w * 0.62} y1={y + h * 0.42} x2={x + w * 0.42} y2={y + h * 0.92} stroke="#1a1a1e" strokeWidth={h * 0.05} />
        <rect x={x + w * 0.39} y={y + h * 0.86} width={w * 0.07} height={h * 0.1} fill="#9aa0aa" />
      </g>
      <rect x={x} y={y} width={w} height={h} fill="#000" opacity={dim} />
    </g>
  </g>
);

// =============================================================================
const Tale41RearSeat: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(58.9), F(59.2));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 6.6 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.6), F(4.2)), prog(f, F(62.9), F(63.9)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );
  const notif = (title: string, body: string, at: number, top: number, accent = BLUE, op = 1) => (
    <div style={{ position: 'absolute', left: 250, width: 580, top, opacity: op * prog(f, F(at), F(at) + 5), transform: `translateY(${(1 - EASE(prog(f, F(at), F(at) + 8))) * -30}px)`, padding: '18px 22px', borderRadius: 22, background: 'rgba(240,242,246,0.96)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22, color: accent }}>{title}</div>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, color: '#14161c' }}>{body}</div>
    </div>
  );

  const swayHook = Math.sin(f * 0.05) * 6;
  const chime = (at: number) => prog(f, F(at), F(at) + 4) * (0.6 + 0.4 * Math.abs(Math.sin(f * 0.35)));
  const pullOver = prog(f, F(16.3), F(16.9));
  const pauseDim = prog(f, F(19.52), F(19.9)) * (1 - prog(f, F(24.9), F(25.3)));
  const beltOn = prog(f, F(30.6), F(31.3));
  const phoneUp = EASE(prog(f, F(35.9), F(36.6)));
  const doorAjar = EASE(prog(f, F(49.3), F(50.4)));
  const ghostDoor = EASE(prog(f, F(55.6), F(56.6)));

  // dashboard + windshield used by hook and setup-ish scenes
  const Dash = (alert: string, alertColor: string, glow: number, dusk: boolean) => (
    <g>
      <rect width={1080} height={900} fill={dusk ? 'url(#dusk)' : '#0c1220'} />
      <path d="M 0 900 L 400 640 L 680 640 L 1080 900 Z" fill={dusk ? '#4a4a56' : '#16161c'} />
      <path d="M 540 650 L 540 900" stroke={dusk ? '#e8d890' : '#5a5630'} strokeWidth={10} strokeDasharray="40 40" strokeDashoffset={-f * 6} />
      <rect x={0} y={0} width={1080} height={120} fill="#0a0a0c" />
      <line x1={540} y1={120} x2={540} y2={300} stroke="#0a0a0c" strokeWidth={18} />
      <MirrorView x={330} y={300} w={420} h={150} streak={t * 0.6} />
      <path d="M 0 880 Q 540 820 1080 880 L 1080 1350 L 0 1350 Z" fill="#111216" />
      <circle cx={540} cy={1500} r={420} fill="none" stroke="#1e2026" strokeWidth={70} />
      <rect x={300} y={950} width={480} height={250} rx={24} fill="#0a0c10" stroke="#2a2e36" strokeWidth={6} />
      <rect x={316} y={966} width={448} height={218} rx={18} fill={alertColor} opacity={0.12 + 0.88 * glow} />
      <g opacity={glow} transform="translate(540 1050)">
        <path d="M -60 40 L -60 -30 Q -60 -50 -40 -50 L 40 -50 Q 60 -50 60 -30 L 60 40" fill="none" stroke="#14161c" strokeWidth={12} />
        <circle cx={0} cy={-6} r={14} fill="#14161c" />
        <path d="M -24 36 Q 0 4 24 36" fill="#14161c" />
      </g>
      <text x={540} y={1160} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={34} fill="#14161c" opacity={glow}>{alert}</text>
    </g>
  );

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6a8ac8" />
            <stop offset="60%" stopColor="#f2b07a" />
            <stop offset="100%" stopColor="#ffe0b0" />
          </linearGradient>
        </defs>

        {/* HOOK / LOOP: bright dusk road, the dash alert glowing */}
        <g opacity={hookOp} transform={`translate(0 ${swayHook * 0})`}>
          {Dash('CHECK REAR SEAT', AMBER, 1, true)}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the used car, the night drive, the chime */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#0c1220" />
          <circle cx={820} cy={300} r={50} fill="#dfe8f5" opacity={0.8} />
          <rect x={0} y={1000} width={1080} height={350} fill="#16161c" />
          <path d={`M ${-((f * 14) % 240)} 1150 h 2000`} stroke="#5a5630" strokeWidth={10} strokeDasharray="120 120" />
          <g transform="translate(0 0)">
            <path d="M 220 980 L 300 860 L 700 860 L 820 960 L 900 980 L 900 1060 L 180 1060 L 180 990 Z" fill="#3a4a5a" />
            <path d="M 320 875 L 480 875 L 480 960 L 260 960 Z" fill="#1a2232" />
            <path d="M 500 875 L 690 875 L 780 960 L 500 960 Z" fill="#1a2232" />
            <circle cx={320} cy={1060} r={50} fill="#0a0a0c" />
            <circle cx={760} cy={1060} r={50} fill="#0a0a0c" />
            <polygon points="900,990 1080,950 1080,1060 900,1030" fill="#ffe6a8" opacity={0.35} />
          </g>
          <g opacity={prog(f, F(7.9), F(8.3)) * (1 - prog(f, F(9.4), F(9.8)))} transform="rotate(-8 640 760)">
            <rect x={520} y={700} width={260} height={110} rx={12} fill="#f2e6c0" />
            <text x={650} y={770} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={40} fill="#c8323e">GREAT PRICE</text>
          </g>
          <circle cx={540} cy={920} r={160} fill={AMBER} opacity={0.25 * chime(11.95)} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* EMPTY: the mirror, the pull-over */}
        <g opacity={sceneOp(f, S.empty)}>
          <rect width={1080} height={1350} fill="#0c1220" />
          <MirrorView x={140} y={470} w={800} h={300} streak={t * (1 - pullOver) * 0.6} />
          <rect x={300} y={950} width={480} height={160} rx={24} fill="#0a0c10" stroke="#2a2e36" strokeWidth={6} />
          <rect x={316} y={966} width={448} height={128} rx={18} fill={AMBER} opacity={0.15 + 0.6 * chime(13.0)} />
          <text x={540} y={1045} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={36} fill="#14161c">REAR SEAT OCCUPIED</text>
          <rect width={1080} height={1350} fill={AMBER} opacity={0.12 * pullOver * Math.abs(Math.sin(f * 0.25))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PAUSE */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect width={1080} height={1350} fill="#0a0e18" />
          <MirrorView x={140} y={470} w={800} h={300} dim={0.2} />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* BELT: rear seatbelt fastened around nothing */}
        <g opacity={sceneOp(f, S.belt)}>
          <rect width={1080} height={1350} fill="#0c1220" />
          <MirrorView x={140} y={470} w={800} h={300} belt={beltOn} streak={t * 0.6} />
          <rect x={300} y={950} width={480} height={160} rx={24} fill="#0a0c10" stroke="#2a2e36" strokeWidth={6} />
          <rect x={316} y={966} width={448} height={128} rx={18} fill={RED} opacity={0.15 + 0.6 * chime(27.0)} />
          <text x={540} y={1045} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={32} fill="#14161c" opacity={prog(f, F(28.4), F(28.7))}>REAR BELT FASTENED</text>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* HOME: garage, the phone buzzes */}
        <g opacity={sceneOp(f, S.home)}>
          <rect width={1080} height={1350} fill="#14161c" />
          <rect x={60} y={420} width={960} height={840} fill="#1e2026" />
          <rect x={60} y={1180} width={960} height={80} fill="#2a2c32" />
          <path d="M 160 1100 L 220 990 L 560 990 L 660 1080 L 720 1100 L 720 1170 L 140 1170 L 140 1110 Z" fill="#3a4a5a" />
          <circle cx={250} cy={1170} r={40} fill="#0a0a0c" />
          <circle cx={620} cy={1170} r={40} fill="#0a0a0c" />
          <rect x={820} y={880} width={150} height={300} fill="#3a2a1c" />
          <circle cx={835} cy={1030} r={8} fill="#c8b48a" />
          <rect x={830} y={760} width={130} height={90} fill="#ffe6a8" opacity={0.5} />
          <g transform={`translate(0 ${400 * (1 - phoneUp)})`} opacity={phoneUp}>
            <rect x={380} y={560} width={320} height={560} rx={40} fill="#0a0a0c" stroke="#3a3a44" strokeWidth={6} />
            <rect x={398} y={580} width={284} height={520} rx={30} fill="#1a2232" />
            <circle cx={540} cy={840} r={60} fill={BLUE} opacity={0.3 + 0.3 * Math.abs(Math.sin(f * 0.5))} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* APP / TWIST / END backgrounds: a phone held up */}
        {(['app', 'twist', 'end'] as const).map((k) => (
          <g key={k} opacity={sceneOp(f, S[k])}>
            <rect width={1080} height={1350} fill={k === 'end' ? '#10141e' : '#0e1018'} />
            <rect x={210} y={380} width={660} height={940} rx={60} fill="#0a0a0c" stroke="#3a3a44" strokeWidth={8} />
            <rect x={230} y={400} width={620} height={900} rx={46} fill="#1a2232" />
            <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
          </g>
        ))}
        {/* app: garage camera thumbnail, empty */}
        <g opacity={sceneOp(f, S.app) * prog(f, F(41.3), F(41.7))}>
          <rect x={260} y={820} width={560} height={320} rx={16} fill="#2a2c32" />
          <path d="M 300 1060 L 340 1000 L 560 1000 L 620 1050 L 660 1060 L 660 1110 L 290 1110 Z" fill="#3a4a5a" opacity={0.8} />
          <rect x={720} y={900} width={70} height={210} fill="#3a2a1c" />
          <text x={280} y={850} fontFamily="monospace" fontSize={22} fill="#9aa0aa">GARAGE CAM · LIVE</text>
        </g>
        {/* twist: the door into the house, swinging open */}
        <g opacity={sceneOp(f, S.twist) * prog(f, F(49.3), F(49.7))}>
          <rect x={260} y={820} width={560} height={420} rx={16} fill="#1e2026" />
          <rect x={440} y={880} width={200} height={340} fill="#ffe6a8" opacity={0.6} />
          <polygon points={`440,880 ${440 + 200 * (1 - doorAjar * 0.6)},${880 + 20 * doorAjar} ${440 + 200 * (1 - doorAjar * 0.6)},${1220 - 20 * doorAjar} 440,1220`} fill="#3a2a1c" />
          <text x={280} y={850} fontFamily="monospace" fontSize={22} fill="#9aa0aa">DOOR TO HOUSE · UNLOCKED</text>
        </g>
        {/* end: doorbell camera, the front door opening */}
        <g opacity={sceneOp(f, S.end)}>
          <rect x={250} y={560} width={580} height={620} rx={16} fill="#2a3040" />
          <rect x={400} y={680} width={280} height={500} fill="#4a3a2a" />
          <rect x={400} y={680} width={280} height={500} fill="#0a0806" opacity={ghostDoor} />
          <polygon points={`680,680 ${680 - 220 * ghostDoor},${700} ${680 - 220 * ghostDoor},${1160} 680,1180`} fill="#5a4a36" opacity={ghostDoor > 0.01 ? 1 : 0} />
          <circle cx={430} cy={940} r={10} fill="#c8b48a" opacity={1 - ghostDoor} />
          <circle cx={270} cy={590} r={8} fill={RED} opacity={Math.abs(Math.sin(f * 0.2))} />
          <text x={290} y={598} fontFamily="monospace" fontSize={22} fill={PALE}>FRONT DOOR · 8:02 AM</text>
        </g>
      </svg>

      {/* phone notifications */}
      {sceneOp(f, S.app) > 0.01 ? (
        <div style={{ opacity: sceneOp(f, S.app) }}>
          {notif('CAR APP · now', 'Rear door opened', 38.85, 450)}
          {notif('CAR APP · now', 'Rear door closed', 40.05, 620)}
        </div>
      ) : null}
      {sceneOp(f, S.twist) > 0.01 ? (
        <div style={{ opacity: sceneOp(f, S.twist) }}>
          {notif('CAR APP · now', 'Rear seat: empty', 45.35, 520, RED)}
        </div>
      ) : null}
      {sceneOp(f, S.end) > 0.01 ? (
        <div style={{ opacity: sceneOp(f, S.end) }}>
          {notif('DOORBELL · 8:02 AM', 'Front door opened', 55.55, 420, RED)}
        </div>
      ) : null}

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 460, textAlign: 'center', opacity: hookOp * hk(3.1), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: '#ffffff', textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>I LIVE ALONE</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 550, textAlign: 'center', opacity: hookOp * hk(4.25), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#8a0e00', textShadow: '0 0 18px rgba(255,236,200,0.95)' }}>NOBODY OPENED THE BACK DOOR</div>
        </>
      ) : null}

      {/* labels */}
      {label('A USED CAR', 6.9, 7.9)}
      {label('THE FIRST NIGHT', 9.5, 11.9)}
      {label('*CHIME*', 11.95, 12.8, AMBER, 72)}
      {label('I CHECKED THE MIRROR', 14.5, 15.6)}
      {label('EMPTY', 15.6, 16.25, PALE, 80)}
      {label('I PULLED OVER', 16.3, 17.7)}
      {label('STILL EMPTY', 17.7, 19.2, RED, 72)}
      {label('I KEPT DRIVING', 25.6, 27.0)}
      {label('A SECOND CHIME', 27.05, 28.4, AMBER)}
      {label('THE BUCKLE WAS CLICKED IN', 30.6, 32.4, RED, 56)}
      {label('THE GARAGE', 32.9, 35.0)}
      {label('MY PHONE BUZZED', 35.9, 37.4, BLUE)}
      {label('NO ONE ON CAMERA', 41.4, 43.5, PALE, 60, 1210)}
      {label('ONE MORE ALERT', 43.9, 45.3)}
      {label('IT GOT OUT', 46.7, 49.2, RED, 76)}
      {label("I NEVER LOCK THAT DOOR", 49.35, 51.9, RED, 60, 1255)}
      {label('QUIET SINCE', 52.4, 53.9)}
      {label('EVERY MORNING', 56.5, 57.5, RED, 66, 1210)}
      {label('RIGHT AFTER I LEAVE', 57.55, 58.95, RED, 62, 1210)}

      <Sequence from={F(19.52)} durationInFrames={F(5.6)}>
        <PauseCard title="PAUSE" subtitle="your car says someone is in the back. the seat is empty. do you keep driving?" durSec={5.6} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${AMBER}` }}>CHECK REAR SEAT</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>A CANDLELIT ORIGINAL</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        a Candlelit Tales original · fiction
      </div>
    </AbsoluteFill>
  );
};

export default Tale41RearSeat;
