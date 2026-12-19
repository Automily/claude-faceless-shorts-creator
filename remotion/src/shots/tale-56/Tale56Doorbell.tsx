import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #56: "Someone Is At Your Door" (ORIGINAL video-doorbell horror; no brands)
// Retention rules v2: bright phone doorbell alert at frame 0, danger in line 1, pause at 21.56s, 62.7s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale56Doorbell',
  durationInSeconds: 62.7,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const NIGHT = '#08070a';
const NV = '#9ab8a0';

const S = {
  hook: [0, 7.7],
  setup: [7.7, 13.9],
  again: [13.9, 21.3],
  pause: [21.3, 27.5],
  police: [27.5, 33.6],
  watch: [33.6, 38.2],
  closer: [38.2, 44.3],
  whisper: [44.3, 49.6],
  end: [49.6, 58.8],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the smiling stranger, night-vision palette; s = how close he is
const Stranger: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 330 L -90 80 Q 0 30 90 80 L 110 330 Z" fill="#2a3a30" />
    <ellipse cx={0} cy={-10} rx={62} ry={76} fill="#c8dcc8" transform="rotate(-8)" />
    <circle cx={-22} cy={-22} r={9} fill="#f4fff4" />
    <circle cx={22} cy={-26} r={9} fill="#f4fff4" />
    <path d="M -34 22 Q 0 52 34 18" stroke="#1a2a20" strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M -60 -50 Q 0 -100 60 -54" stroke="#3a4a40" strokeWidth={16} fill="none" />
  </g>
);

// night-vision doorbell clip: porch, fisheye vignette, timestamp
const Clip: React.FC<{ x: number; y: number; w: number; h: number; man: number; manOp: number; stamp: string; f: number }> = ({ x, y, w, h, man, manOp, stamp, f }) => (
  <g>
    <clipPath id={`clip-${x}-${y}-${w}`}><rect x={x} y={y} width={w} height={h} rx={24} /></clipPath>
    <g clipPath={`url(#clip-${x}-${y}-${w})`}>
      <rect x={x} y={y} width={w} height={h} fill={NV} />
      <rect x={x} y={y + h * 0.72} width={w} height={h * 0.28} fill="#6a8a72" />
      <rect x={x + w * 0.08} y={y + h * 0.1} width={w * 0.08} height={h * 0.62} fill="#7a9a82" />
      <rect x={x + w * 0.84} y={y + h * 0.1} width={w * 0.08} height={h * 0.62} fill="#7a9a82" />
      <g opacity={manOp}><Stranger x={x + w / 2} y={y + h * 0.42} s={man * (w / 700)} /></g>
      <rect x={x} y={y} width={w} height={h} fill="url(#vig)" />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={x} y={y + ((f * 7 + i * 97) % h)} width={w} height={2} fill="#ffffff" opacity={0.08} />
      ))}
      <circle cx={x + 34} cy={y + 34} r={10} fill={RED} opacity={0.6 + 0.4 * Math.sin(f * 0.3)} />
      <text x={x + 56} y={y + 44} fontFamily="monospace" fontWeight={700} fontSize={Math.max(22, w / 26)} fill="#f4fff4">{stamp}</text>
      <text x={x + w - 20} y={y + 44} textAnchor="end" fontFamily="monospace" fontWeight={700} fontSize={Math.max(20, w / 30)} fill="#f4fff4">FRONT DOOR</text>
    </g>
  </g>
);

// =============================================================================
const Tale56Doorbell: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(58.8), F(59.1));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.75 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.0), F(3.6)), prog(f, F(59.7), F(60.7)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const leave = prog(f, F(12.1), F(13.2));
  const step = prog(f, F(19.3), F(19.9));
  const pauseDim = prog(f, F(21.56), F(21.9)) * (1 - prog(f, F(27.0), F(27.4)));
  const glow = 0.85 + 0.15 * Math.sin(f * 0.2);
  const filled = prog(f, F(41.6), F(42.6));
  const wave = (i: number) => (Math.sin(f * 0.5 - i) + 1) / 2;
  const crackle = t > 45.5 && t < 49.3 ? 1 : 0;
  const prints = (i: number) => prog(f, F(52.4 + i * 0.35), F(52.6 + i * 0.35));
  const pad = (n: number) => String(n).padStart(2, '0');
  const sec = (from: number) => `03:${pad(Math.floor(Math.max(0, t - from) / 60) % 60)}:${pad(Math.floor(Math.max(0, t - from)) % 60)}`;

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="vig" cx="50%" cy="50%" r="70%">
            <stop offset="60%" stopColor="#000" stopOpacity={0} />
            <stop offset="100%" stopColor="#000" stopOpacity={0.7} />
          </radialGradient>
        </defs>

        {/* HOOK / LOOP: bright room, the phone shows the doorbell alert */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#dfe8f0" />
          <rect x={0} y={1120} width={1080} height={230} fill="#b8c4cc" />
          <rect x={270} y={380} width={540} height={720} rx={50} fill="#14161c" />
          <rect x={286} y={396} width={508} height={688} rx={38} fill="#f6f8fb" />
          <rect x={306} y={420} width={468} height={120} rx={22} fill="#1a1d24" />
          <text x={330} y={468} fontFamily="sans-serif" fontWeight={800} fontSize={28} fill="#ffffff">🔔 FRONT DOOR · 3:00 AM</text>
          <text x={330} y={512} fontFamily="sans-serif" fontWeight={600} fontSize={26} fill="#c8ccd4">Someone is at your door</text>
          <Clip x={306} y={570} w={468} h={470} man={1.55} manOp={1} stamp="03:00:14" f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: full-screen clip, he stands far back smiling, then leaves */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#0a0c0a" />
          <Clip x={60} y={390} w={960} h={900} man={0.75} manOp={1 - leave} stamp={sec(7.7)} f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* AGAIN + PAUSE: next night, one step closer */}
        <g opacity={Math.max(sceneOp(f, S.again), sceneOp(f, S.pause))}>
          <rect width={1080} height={1350} fill="#0a0c0a" />
          <Clip x={60} y={390} w={960} h={900} man={0.75 + 0.3 * step} manOp={1} stamp={sec(13.9)} f={f} />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* POLICE: the same clip on their screen — an empty porch */}
        <g opacity={sceneOp(f, S.police)}>
          <rect width={1080} height={1350} fill="#1a1e28" />
          <rect x={120} y={420} width={840} height={620} rx={20} fill="#2a2e38" />
          <Clip x={150} y={450} w={780} h={560} man={1} manOp={0} stamp="03:00:14" f={f} />
          <path d="M 180 1350 L 220 1110 Q 330 1060 440 1110 L 480 1350 Z" fill="#1a2a4a" />
          <circle cx={330} cy={1060} r={56} fill="#c8a888" />
          <rect x={272} y={996} width={116} height={30} rx={8} fill="#1a2a4a" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* WATCH: dark bedroom, phone glow, 2:59 */}
        <g opacity={sceneOp(f, S.watch)}>
          <rect width={1080} height={1350} fill="#06070c" />
          <circle cx={540} cy={900} r={360} fill="#9ad0ff" opacity={0.08 * glow} />
          <rect x={60} y={880} width={960} height={470} fill="#141824" />
          <path d="M 380 1350 L 420 900 Q 540 850 660 900 L 700 1350 Z" fill="#232838" />
          <circle cx={540} cy={800} r={90} fill="#8aa0b8" opacity={0.7} />
          <rect x={470} y={900} width={140} height={220} rx={20} fill="#14161c" />
          <rect x={480} y={910} width={120} height={200} rx={14} fill="#a8d0ff" opacity={glow} />
          <rect x={780} y={460} width={200} height={90} rx={12} fill="#14161c" />
          <text x={880} y={522} textAnchor="middle" fontFamily="monospace" fontWeight={800} fontSize={52} fill={RED}>{t < 36.9 ? '2:59' : '3:00'}</text>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CLOSER: his face fills the screen */}
        <g opacity={sceneOp(f, S.closer)}>
          <rect width={1080} height={1350} fill="#0a0c0a" />
          <Clip x={60} y={390} w={960} h={900} man={1.3 + 2.2 * filled} manOp={1} stamp={sec(38.2)} f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* WHISPER: the doorbell speaker crackles */}
        <g opacity={sceneOp(f, S.whisper)}>
          <rect width={1080} height={1350} fill="#0c0e12" />
          <rect x={390} y={460} width={300} height={680} rx={150} fill="#22262e" />
          <circle cx={540} cy={640} r={100} fill="#0a0c10" />
          <circle cx={540} cy={640} r={50} fill="#1a2a3a" />
          <circle cx={540} cy={640} r={18} fill="#4a8aff" opacity={0.8} />
          {Array.from({ length: 5 }, (_, i) => <rect key={i} x={460} y={850 + i * 30} width={160} height={10} rx={5} fill="#0a0c10" />)}
          <circle cx={540} cy={1060} r={40} fill="#3a3e48" stroke="#4a8aff" strokeWidth={6} />
          <g opacity={crackle}>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M ${720 + i * 50} ${880 - 60 - i * 30} Q ${770 + i * 60} 940 ${720 + i * 50} ${1000 + 60 + i * 30}`} stroke={NV} strokeWidth={8} fill="none" opacity={wave(i)} />
            ))}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: the back door open, wet footprints down the hall to my closet */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#0e1016" />
          <path d="M 0 380 L 340 620 L 340 1060 L 0 1350 Z" fill="#161a22" />
          <path d="M 1080 380 L 740 620 L 740 1060 L 1080 1350 Z" fill="#161a22" />
          <rect x={340} y={620} width={400} height={440} fill="#1e2230" />
          <rect x={430} y={680} width={220} height={380} fill="#3a2a1e" />
          <rect x={430} y={680} width={60} height={380} fill="#05060a" opacity={prog(f, F(55.3), F(56.0))} />
          <path d="M 340 1060 L 740 1060 L 1080 1350 L 0 1350 Z" fill="#2a2420" />
          {Array.from({ length: 8 }, (_, i) => {
            const p = i / 7;
            const px = 540 + (i % 2 ? 26 : -26) * (1 - p * 0.6);
            const py = 1330 - p * 250;
            return <ellipse key={i} cx={px} cy={py} rx={24 - p * 12} ry={12 - p * 6} fill="#6a8aa8" opacity={0.75 * prints(i)} />;
          })}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(3.27), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: '#1a1d24', textShadow: '0 0 18px rgba(255,255,255,0.9)' }}>SOMEONE IS AT YOUR DOOR</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(5.1), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#c0141a', textShadow: '0 0 18px rgba(255,255,255,0.9)' }}>STARING INTO THE LENS</div>
        </>
      ) : null}

      {/* labels */}
      {label('HE NEVER RANG', 8.0, 9.4, PALE, 64)}
      {label('11 MINUTES', 10.45, 11.8, AMBER, 70)}
      {label('THEN HE LEFT', 11.85, 13.8, PALE, 64)}
      {label('THE NEXT NIGHT', 14.25, 15.75, PALE, 62)}
      {label('SAME SMILE', 15.8, 18.35, AMBER, 66)}
      {label('ONE STEP CLOSER', 18.4, 21.2, RED, 64)}
      {label('THE POLICE', 28.2, 29.7, PALE, 66)}
      {label('AN EMPTY PORCH', 31.15, 33.5, RED, 62)}
      {label('EVERY NIGHT AT 3', 35.2, 38.1, AMBER, 62)}
      {label('ONE STEP CLOSER', 38.4, 40.7, PALE, 62)}
      {label('HIS FACE FILLED THE SCREEN', 41.4, 44.2, RED, 50)}
      {label('THE SPEAKER CRACKLED', 44.8, 47.1, PALE, 58)}
      {label('"YOU LEFT THE BACK DOOR OPEN"', 47.15, 49.5, RED, 46)}
      {label('IT WAS OPEN', 50.95, 51.9, PALE, 66)}
      {label('WET FOOTPRINTS', 52.1, 54.2, AMBER, 62)}
      {label('TO MY CLOSET', 55.25, 57.2, RED, 66)}
      {label('TONIGHT. 3 A.M.', 57.35, 58.75, AMBER, 64)}

      <Sequence from={F(21.56)} durationInFrames={F(5.9)}>
        <PauseCard title="PAUSE" subtitle="a stranger shows up at your door every night at 3 a.m. do you open it?" durSec={5.9} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>SOMEONE AT YOUR DOOR</div>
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

export default Tale56Doorbell;
