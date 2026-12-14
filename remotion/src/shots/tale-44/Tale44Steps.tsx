import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #44: "1,400 Steps" (ORIGINAL smartwatch horror)
// Retention rules v2: bright morning window + glowing watch face at frame 0, danger in line 1, pause at 20.83s, 65.2s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale44Steps',
  durationInSeconds: 65.2,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const TEAL = '#3ee6c2';
const RED = '#ff5a4a';
const PALE = '#eef0f4';
const BLUE = '#5aa8ff';
const WARM = '#ff9a4a';
const NIGHT = '#08070a';

const S = {
  hook: [0, 6.9],
  setup: [6.9, 15.1],
  map: [15.1, 20.7],
  pause: [20.7, 26.75],
  dresser: [26.75, 31.75],
  heart: [31.75, 39.8],
  warm: [39.8, 45.35],
  car: [45.35, 53.05],
  end: [53.05, 58.75],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// a smartwatch face, centred at (cx, cy)
const Watch: React.FC<{ cx: number; cy: number; s?: number; children?: React.ReactNode; strap?: string }> = ({ cx, cy, s = 1, children, strap = '#2a2c34' }) => (
  <g transform={`translate(${cx} ${cy}) scale(${s})`}>
    <rect x={-120} y={-330} width={240} height={660} rx={60} fill={strap} />
    <rect x={-200} y={-230} width={400} height={460} rx={110} fill="#101216" stroke="#5a5e68" strokeWidth={10} />
    <rect x={-176} y={-206} width={352} height={412} rx={92} fill="#05070a" />
    <rect x={198} y={-70} width={22} height={70} rx={10} fill="#5a5e68" />
    {children}
  </g>
);

// top-down floor plan of a small house
const Plan: React.FC<{ route: number; dim?: number; f: number }> = ({ route, dim = 0, f }) => (
  <g>
    <rect x={100} y={420} width={880} height={860} fill="#141a24" stroke="#5a6478" strokeWidth={8} />
    <line x1={540} y1={420} x2={540} y2={760} stroke="#5a6478" strokeWidth={8} />
    <line x1={100} y1={760} x2={460} y2={760} stroke="#5a6478" strokeWidth={8} />
    <line x1={620} y1={760} x2={980} y2={760} stroke="#5a6478" strokeWidth={8} />
    <line x1={540} y1={940} x2={540} y2={1280} stroke="#5a6478" strokeWidth={8} />
    <line x1={100} y1={940} x2={460} y2={940} stroke="#5a6478" strokeWidth={8} />
    <line x1={620} y1={940} x2={980} y2={940} stroke="#5a6478" strokeWidth={8} />
    <rect x={340} y={750} width={80} height={20} fill="#141a24" />
    <path d="M 340 760 A 80 80 0 0 1 420 680" fill="none" stroke="#5a6478" strokeWidth={4} strokeDasharray="8 8" />
    {/* bedroom: bed */}
    <rect x={180} y={470} width={220} height={250} rx={14} fill="#2a3242" />
    <rect x={200} y={480} width={80} height={50} rx={10} fill="#4a5468" />
    <rect x={300} y={480} width={80} height={50} rx={10} fill="#4a5468" />
    <circle cx={240} cy={600} r={22} fill={TEAL} opacity={0.5 + 0.3 * Math.sin(f * 0.15)} />
    {/* kitchen counters */}
    <rect x={640} y={980} width={300} height={60} fill="#2a3242" />
    <rect x={880} y={980} width={60} height={260} fill="#2a3242" />
    <text x={320} y={410} textAnchor="middle" fontFamily="monospace" fontSize={26} fill="#8a94a8">BEDROOM</text>
    <text x={790} y={1310} textAnchor="middle" fontFamily="monospace" fontSize={26} fill="#8a94a8">KITCHEN</text>
    <text x={460} y={910} textAnchor="middle" fontFamily="monospace" fontSize={26} fill="#8a94a8">HALLWAY</text>
    {/* the route: bed -> hallway -> kitchen -> back to the bedroom door */}
    <path d="M 240 600 L 240 850 L 760 850 L 760 1120 L 700 1180 L 600 1120 L 600 850 L 380 850 L 380 770" fill="none" stroke={RED} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2400" strokeDashoffset={2400 * (1 - route)} />
    <rect x={100} y={420} width={880} height={860} fill="#000" opacity={dim} />
  </g>
);

// =============================================================================
const Tale44Steps: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(58.6), F(58.9));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.0 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.6), F(4.2)), prog(f, F(62.9), F(63.9)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );
  const notif = (title: string, body: string, at: number, top: number, accent = BLUE, op = 1) => (
    <div style={{ position: 'absolute', left: 230, width: 620, top, opacity: op * prog(f, F(at), F(at) + 5), transform: `translateY(${(1 - EASE(prog(f, F(at), F(at) + 8))) * -30}px)`, padding: '18px 22px', borderRadius: 22, background: 'rgba(240,242,246,0.96)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22, color: accent }}>{title}</div>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, color: '#14161c' }}>{body}</div>
    </div>
  );

  const route = EASE(prog(f, F(16.8), F(19.6)));
  const pauseDim = prog(f, F(20.83), F(21.2)) * (1 - prog(f, F(26.2), F(26.6)));
  const charge = 0.5 + 0.5 * Math.abs(Math.sin(f * 0.06));
  // slow heartbeat: 52 bpm = one beat every ~34.6 frames
  const beatPh = (f % 34.6) / 34.6;
  const beat = Math.max(0, 1 - beatPh * 4);
  const ecg = Array.from({ length: 60 }, (_, i) => {
    const x = -150 + i * 5;
    const ph = ((i * 5 + f * 6) % 160) / 160;
    const y = ph > 0.45 && ph < 0.5 ? -60 : ph >= 0.5 && ph < 0.55 ? 30 : 0;
    return `${i === 0 ? 'M' : 'L'} ${x} ${y + 120}`;
  }).join(' ');
  const shimmer = 0.5 + 0.5 * Math.sin(f * 0.12);
  const radar = (f % 60) / 60;

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="morning" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bcd6f2" />
            <stop offset="55%" stopColor="#f6dcb8" />
            <stop offset="100%" stopColor="#fff2dc" />
          </linearGradient>
          <radialGradient id="warmglow">
            <stop offset="0%" stopColor={WARM} stopOpacity={0.7} />
            <stop offset="100%" stopColor={WARM} stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* HOOK / LOOP: bright morning window, the watch face glowing */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="url(#morning)" />
          <rect x={120} y={360} width={840} height={560} fill="#ffffff" opacity={0.35} />
          <line x1={540} y1={360} x2={540} y2={920} stroke="#e0c8a8" strokeWidth={14} />
          <line x1={120} y1={640} x2={960} y2={640} stroke="#e0c8a8" strokeWidth={14} />
          <rect x={0} y={1060} width={1080} height={290} fill="#e8dccb" />
          <Watch cx={540} cy={900} s={0.95}>
            <circle cx={0} cy={-10} r={140} fill="none" stroke="#1a2a28" strokeWidth={22} />
            <circle cx={0} cy={-10} r={140} fill="none" stroke={TEAL} strokeWidth={22} strokeDasharray={`${2 * Math.PI * 140 * 0.82} 2000`} transform="rotate(-90 0 -10)" strokeLinecap="round" />
            <text x={0} y={10} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={84} fill={PALE}>1,400</text>
            <text x={0} y={60} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={30} fill={TEAL}>STEPS</text>
            <text x={0} y={180} textAnchor="middle" fontFamily="monospace" fontSize={26} fill={RED}>3:12 AM</text>
          </Watch>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the sleep graph with a gap */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#dfe6f0" />
          <Watch cx={540} cy={880} s={1.15}>
            <text x={0} y={-140} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={28} fill={BLUE}>SLEEP</text>
            {[60, 90, 70, 110, 80, 100, 0, 0, 90, 70, 100, 60].map((h, i) => (
              <rect key={i} x={-150 + i * 25} y={60 - h} width={20} height={h} rx={4} fill={BLUE} opacity={0.85} />
            ))}
            <rect x={0} y={-60} width={45} height={120} rx={6} fill={RED} opacity={prog(f, F(10.3), F(10.6)) * (0.6 + 0.4 * Math.abs(Math.sin(f * 0.2)))} />
            <text x={0} y={120} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={30} fill={RED} opacity={prog(f, F(12.1), F(12.4))}>AWAKE</text>
            <text x={0} y={160} textAnchor="middle" fontFamily="monospace" fontSize={26} fill={PALE} opacity={prog(f, F(12.9), F(13.2))}>3:12 - 3:40</text>
          </Watch>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* MAP: the route through the house */}
        <g opacity={sceneOp(f, S.map)}>
          <rect width={1080} height={1350} fill="#0c1018" />
          <Plan route={route} f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PAUSE */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect width={1080} height={1350} fill="#0a0e16" />
          <Plan route={1} dim={0.25} f={f} />
          <rect width={1080} height={1350} fill="#000" opacity={0.4 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* DRESSER: dark bedroom, watch charging across the room */}
        <g opacity={sceneOp(f, S.dresser)}>
          <rect width={1080} height={1350} fill="#0e1220" />
          <rect x={0} y={1080} width={1080} height={270} fill="#141822" />
          <rect x={60} y={860} width={520} height={260} rx={20} fill="#2a3044" />
          <rect x={60} y={800} width={60} height={320} fill="#20263a" />
          <rect x={150} y={830} width={150} height={70} rx={20} fill="#3a4258" />
          <rect x={720} y={760} width={280} height={360} fill="#3a2a1c" />
          <rect x={740} y={800} width={240} height={10} fill="#2a1e14" />
          <rect x={740} y={920} width={240} height={10} fill="#2a1e14" />
          <circle cx={860} cy={740} r={70} fill={TEAL} opacity={0.18 * charge} />
          <rect x={830} y={720} width={60} height={40} rx={12} fill="#05070a" stroke="#5a5e68" strokeWidth={4} />
          <rect x={842} y={730} width={36} height={20} rx={6} fill={TEAL} opacity={charge} />
          <path d="M 860 760 Q 880 900 1000 1000" stroke="#1a1a1e" strokeWidth={6} fill="none" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* HEART: 52 bpm all night */}
        <g opacity={sceneOp(f, S.heart)}>
          <rect width={1080} height={1350} fill="#140c10" />
          <Watch cx={540} cy={860} s={1.15}>
            <path d="M 0 -40 C -20 -90 -100 -80 -90 -20 C -80 20 -20 50 0 80 C 20 50 80 20 90 -20 C 100 -80 20 -90 0 -40 Z" fill={RED} transform={`translate(0 -40) scale(${0.8 + 0.18 * beat})`} />
            <text x={0} y={-150} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={26} fill={RED}>HEART RATE · ALL NIGHT</text>
            <text x={0} y={80} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={64} fill={PALE} opacity={prog(f, F(35.2), F(35.5))}>52 BPM</text>
            <path d={ecg} stroke={RED} strokeWidth={5} fill="none" opacity={0.8} transform="translate(0 30)" />
            <text x={0} y={190} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={28} fill={BLUE} opacity={prog(f, F(38.6), F(38.9))}>ASLEEP</text>
          </Watch>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* WARM: the strap, still warm; the dent on the other pillow */}
        <g opacity={sceneOp(f, S.warm)}>
          <rect width={1080} height={1350} fill="#0e1220" />
          <rect x={80} y={720} width={920} height={420} rx={30} fill="#2a3044" />
          <rect x={140} y={640} width={360} height={130} rx={50} fill="#4a5470" />
          <rect x={580} y={640} width={360} height={130} rx={50} fill="#4a5470" />
          <ellipse cx={760} cy={705} rx={110} ry={34} fill="#262c3c" opacity={prog(f, F(41.9), F(42.6))} />
          <path d="M 620 800 Q 760 860 900 800 L 900 1000 Q 760 1040 620 1000 Z" fill="#20263a" opacity={prog(f, F(41.9), F(42.6))} />
          <g opacity={prog(f, F(43.1), F(43.5))}>
            <circle cx={760} cy={920} r={150} fill="url(#warmglow)" opacity={0.6 + 0.4 * shimmer} />
            <rect x={700} y={900} width={120} height={40} rx={20} fill="#2a2c34" />
            <rect x={735} y={890} width={50} height={60} rx={14} fill="#05070a" stroke="#5a5e68" strokeWidth={4} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CAR: locked in the car, the phone lights up */}
        <g opacity={sceneOp(f, S.car)}>
          <rect width={1080} height={1350} fill="#0a0e18" />
          <rect x={0} y={1120} width={1080} height={230} fill="#16181e" />
          <path d="M 140 1100 L 220 980 L 600 980 L 720 1080 L 800 1100 L 800 1180 L 120 1180 L 120 1110 Z" fill="#2a3444" />
          <path d="M 240 995 L 400 995 L 400 1080 L 190 1080 Z" fill="#141a26" />
          <path d="M 420 995 L 590 995 L 680 1080 L 420 1080 Z" fill="#141a26" />
          <circle cx={240} cy={1180} r={46} fill="#0a0a0c" />
          <circle cx={680} cy={1180} r={46} fill="#0a0a0c" />
          <circle cx={300} cy={1050} r={6} fill={TEAL} opacity={0.4 + 0.4 * Math.sin(f * 0.15)} />
          <circle cx={540} cy={600} r={260} fill={BLUE} opacity={0.12 * prog(f, F(48.9), F(49.4))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: find-my-watch radar, right beside me */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#06080c" />
          <rect x={250} y={420} width={580} height={880} rx={56} fill="#0a0a0c" stroke="#3a3a44" strokeWidth={8} />
          <rect x={268} y={438} width={544} height={844} rx={44} fill="#101826" />
          <text x={540} y={520} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={28} fill={TEAL}>FIND MY WATCH</text>
          {[90, 170, 250].map((rr) => (
            <circle key={rr} cx={540} cy={840} r={rr} fill="none" stroke="#24344a" strokeWidth={3} />
          ))}
          <circle cx={540} cy={840} r={250 * radar} fill="none" stroke={TEAL} strokeWidth={4} opacity={1 - radar} />
          <circle cx={540} cy={840} r={16} fill={BLUE} />
          <text x={540} y={890} textAnchor="middle" fontFamily="monospace" fontSize={22} fill="#9aa0aa">YOU</text>
          <g opacity={prog(f, F(55.4), F(55.8))}>
            <circle cx={600} cy={800} r={16} fill={RED} />
            <circle cx={600} cy={800} r={30} fill="none" stroke={RED} strokeWidth={3} opacity={Math.abs(Math.sin(f * 0.2))} />
          </g>
          <text x={540} y={1180} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={34} fill={PALE} opacity={prog(f, F(54.3), F(54.7))}>NIGHTSTAND</text>
          <text x={540} y={1230} textAnchor="middle" fontFamily="monospace" fontSize={28} fill={RED} opacity={prog(f, F(55.4), F(55.8))}>0 FT AWAY</text>
          <rect width={1080} height={1350} fill="#000" opacity={0.25 * prog(f, F(56.9), F(58.0))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* phone notifications */}
      {sceneOp(f, S.car) > 0.01 ? (
        <div style={{ opacity: sceneOp(f, S.car) }}>
          {notif('WATCH · 3:12 AM', 'Watch reconnected', 50.2, 480, TEAL)}
          {notif('WATCH · 3:12 AM', 'Nearby', 51.95, 650, RED)}
        </div>
      ) : null}

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 420, textAlign: 'center', opacity: hookOp * hk(3.7), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: '#14161c', textShadow: '0 0 18px rgba(255,255,255,0.9)' }}>I NEVER GOT OUT OF BED</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 510, textAlign: 'center', opacity: hookOp * hk(5.15), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: '#8a0e00', textShadow: '0 0 18px rgba(255,236,200,0.95)' }}>I SLEEP ALONE</div>
        </>
      ) : null}

      {/* labels */}
      {label('A NEW SMARTWATCH', 7.1, 8.8, '#14161c', 60, 260)}
      {label('THE FIRST MORNING', 8.9, 10.2, '#14161c', 60, 260)}
      {label('A GAP', 10.3, 12.0, '#b0201a', 76, 260)}
      {label('KITCHEN', 17.15, 17.95, PALE, 60, 290)}
      {label('HALLWAY', 18.0, 18.9, PALE, 60, 290)}
      {label('MY BEDROOM DOOR', 18.9, 20.6, RED, 62, 290)}
      {label('I TOOK IT OFF', 26.95, 28.6)}
      {label('ACROSS THE ROOM', 30.0, 31.6)}
      {label('ALL NIGHT', 33.9, 35.1)}
      {label('SLOW', 37.1, 37.9, PALE, 66, 1220)}
      {label('CALM', 37.9, 38.55, PALE, 66, 1220)}
      {label('SOMETHING HAD WORN IT', 40.0, 41.9, RED, 58)}
      {label('LAIN DOWN WITH IT', 41.95, 43.15, RED, 58)}
      {label('STILL WARM', 43.2, 45.2, WARM, 76)}
      {label('LOCKED IN THE CAR', 46.2, 47.6)}
      {label('3:12 AM', 47.7, 50.1, RED, 80)}
      {label('RIGHT BESIDE ME', 55.4, 56.9, RED, 64, 300)}
      {label("I HAVEN'T TURNED ON THE LIGHT", 56.95, 58.6, PALE, 52, 300)}

      <Sequence from={F(20.83)} durationInFrames={F(5.6)}>
        <PauseCard title="PAUSE" subtitle="your watch logged a walk you never took. you were asleep. do you keep wearing it?" durSec={5.6} accent={TEAL} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${TEAL}` }}>1,400 STEPS</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: TEAL, letterSpacing: 8 }}>A CANDLELIT ORIGINAL</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={TEAL} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        a Candlelit Tales original · fiction
      </div>
    </AbsoluteFill>
  );
};

export default Tale44Steps;
