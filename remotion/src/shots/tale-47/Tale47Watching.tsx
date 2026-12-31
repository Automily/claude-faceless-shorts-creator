import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #47: "Still Watching?" (ORIGINAL streaming-TV horror)
// Retention rules v2: bright TV dialog at frame 0, danger in line 1, pause at 20.23s, 65.5s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale47Watching',
  durationInSeconds: 65.5,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const RED = '#ff4a5a';
const PALE = '#eef0f4';
const BLUE = '#5aa8ff';
const ACCENT = '#e5484d';
const NIGHT = '#08070a';

const S = {
  hook: [0, 5.85],
  setup: [5.85, 13.2],
  history: [13.2, 20.05],
  pause: [20.05, 26.2],
  home: [26.2, 33.55],
  profile: [33.55, 40.25],
  created: [40.25, 45.15],
  nightly: [45.15, 51.55],
  end: [51.55, 59.7],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// a living-room TV, screen content passed as children (screen box: x 120..960, y 420..900)
const TV: React.FC<{ on: number; children?: React.ReactNode; glow?: string }> = ({ on, children, glow = '#bcd6ff' }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1350} fill={glow} opacity={0.18 * on} />
    <rect x={100} y={400} width={880} height={520} rx={18} fill="#050507" stroke="#2a2a30" strokeWidth={10} />
    <g opacity={on}>{children}</g>
    <rect x={500} y={920} width={80} height={60} fill="#1a1a1e" />
    <rect x={380} y={980} width={320} height={16} rx={8} fill="#1a1a1e" />
  </g>
);

// profile picker tile
const Tile: React.FC<{ x: number; y: number; name: string; color: string; sel: number; s?: number }> = ({ x, y, name, color, sel, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-80} width={160} height={160} rx={18} fill={color} />
    <rect x={-88} y={-88} width={176} height={176} rx={22} fill="none" stroke="#ffffff" strokeWidth={8} opacity={sel} />
    <text x={0} y={130} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={40} fill={PALE}>{name}</text>
  </g>
);

// =============================================================================
const Tale47Watching: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(59.7), F(60.0));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 5.9 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.6), F(3.1)), prog(f, F(63.2), F(64.2)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );
  const notif = (title: string, body: string, at: number, top: number, accent = ACCENT, op = 1) => (
    <div style={{ position: 'absolute', left: 230, width: 620, top, opacity: op * prog(f, F(at), F(at) + 5), transform: `translateY(${(1 - EASE(prog(f, F(at), F(at) + 8))) * -30}px)`, padding: '18px 22px', borderRadius: 22, background: 'rgba(240,242,246,0.96)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22, color: accent }}>{title}</div>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 34, color: '#14161c' }}>{body}</div>
    </div>
  );

  const pressed = hk(4.6);
  const pauseDim = prog(f, F(20.23), F(20.6)) * (1 - prog(f, F(25.6), F(26.0)));
  const warm = prog(f, F(32.3), F(32.8));
  const guestIn = prog(f, F(38.9), F(39.3));
  const scroll = EASE(prog(f, F(45.6), F(51.2)));
  const tvOn = prog(f, F(53.3), F(53.8));
  const cursor = EASE(prog(f, F(57.6), F(58.4)));
  const flick = 0.9 + 0.1 * Math.sin(f * 0.7) * Math.sin(f * 0.21);

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright TV, "Are you still watching?" */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#1a2030" />
          <TV on={1}>
            <rect x={110} y={410} width={860} height={500} rx={10} fill="#e8eef8" />
            <text x={540} y={560} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} fill="#14161c">Are you still watching?</text>
            <rect x={300} y={640} width={480} height={86} rx={12} fill={pressed > 0.5 ? ACCENT : '#c8ccd4'} />
            <text x={540} y={696} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={40} fill={pressed > 0.5 ? '#ffffff' : '#14161c'}>Yes, continue</text>
            <rect x={300} y={750} width={480} height={86} rx={12} fill="#c8ccd4" />
            <text x={540} y={806} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={40} fill="#14161c">Back</text>
          </TV>
          <path d="M 0 1350 L 0 1100 Q 300 1040 540 1060 Q 780 1040 1080 1100 L 1080 1350 Z" fill="#2a2a36" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: away at my sister's, the phone buzzes */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#2a1e18" />
          <rect x={120} y={420} width={300} height={360} fill="#ffe6a8" opacity={0.35} />
          <rect x={660} y={420} width={300} height={360} fill="#ffe6a8" opacity={0.35} />
          <rect x={0} y={1000} width={1080} height={350} fill="#3a2a20" />
          <rect x={340} y={520} width={400} height={720} rx={50} fill="#0a0a0c" stroke="#3a3a44" strokeWidth={8} />
          <rect x={358} y={540} width={364} height={680} rx={38} fill="#1a2232" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* HISTORY: continue watching card */}
        <g opacity={sceneOp(f, S.history)}>
          <rect width={1080} height={1350} fill="#0c0e14" />
          <rect x={200} y={380} width={680} height={920} rx={60} fill="#0a0a0c" stroke="#3a3a44" strokeWidth={8} />
          <rect x={220} y={400} width={640} height={880} rx={46} fill="#141018" />
          <text x={260} y={500} fontFamily="sans-serif" fontWeight={800} fontSize={40} fill={PALE}>Continue watching</text>
          <rect x={260} y={540} width={560} height={320} rx={14} fill="#2a1e2e" />
          <circle cx={540} cy={700} r={60} fill="#0a0a0c" opacity={0.5} />
          <polygon points="525,670 525,730 575,700" fill={PALE} />
          <rect x={260} y={846} width={560} height={14} fill="#3a3a44" />
          <rect x={260} y={846} width={330} height={14} fill={ACCENT} />
          <text x={260} y={920} fontFamily="sans-serif" fontWeight={800} fontSize={40} fill={PALE} opacity={Math.max(0.3, prog(f, F(16.5), F(16.9)))}>S1 : E4</text>
          <text x={260} y={980} fontFamily="monospace" fontSize={30} fill={RED} opacity={prog(f, F(17.5), F(17.9))}>last watched · 10 min ago</text>
          <text x={260} y={1040} fontFamily="monospace" fontSize={26} fill="#8a8e96" opacity={prog(f, F(15.2), F(15.6))}>(you never started this show)</text>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PAUSE */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect width={1080} height={1350} fill="#0c0e18" />
          <TV on={0.7} glow="#5a6a9a">
            <rect x={110} y={410} width={860} height={500} rx={10} fill="#1a2030" />
            <circle cx={540} cy={660} r={90} fill="#2a3448" />
          </TV>
          <path d="M 0 1350 L 0 1100 Q 300 1040 540 1060 Q 780 1040 1080 1100 L 1080 1350 Z" fill="#1a1a22" />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* HOME: dark, TV off, the remote on the couch, warm */}
        <g opacity={sceneOp(f, S.home)}>
          <rect width={1080} height={1350} fill="#06070c" />
          <TV on={0} />
          <path d="M 80 1300 L 80 1120 Q 80 1060 140 1060 L 940 1060 Q 1000 1060 1000 1120 L 1000 1300 Z" fill="#1e1e28" />
          <rect x={120} y={1150} width={840} height={80} rx={20} fill="#26263a" />
          <g opacity={Math.max(0.4, prog(f, F(30.5), F(31.0)))}>
            <circle cx={640} cy={1180} r={110} fill="#ff8a3a" opacity={0.35 * warm} />
            <rect x={570} y={1165} width={140} height={34} rx={14} fill="#0a0a0c" stroke="#4a4a54" strokeWidth={3} />
            <circle cx={600} cy={1182} r={6} fill={RED} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PROFILE: who's watching, a second profile */}
        <g opacity={sceneOp(f, S.profile)}>
          <rect width={1080} height={1350} fill="#0c0c12" />
          <text x={540} y={520} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={56} fill={PALE}>Who's watching?</text>
          <Tile x={360} y={760} name="Me" color="#3a6ad8" sel={0} />
          <g opacity={prog(f, F(35.1), F(35.5))}>
            <Tile x={720} y={760} name={guestIn > 0.5 ? 'Guest' : ''} color="#3a3a44" sel={0} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CREATED: two years before I moved in */}
        <g opacity={sceneOp(f, S.created)}>
          <rect width={1080} height={1350} fill="#0c0c12" />
          <rect x={180} y={480} width={720} height={560} rx={30} fill="#16161e" stroke="#2a2a34" strokeWidth={4} />
          <Tile x={540} y={630} name="" color="#3a3a44" sel={0} s={0.7} />
          <text x={540} y={800} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={44} fill={PALE}>Guest</text>
          <text x={540} y={880} textAnchor="middle" fontFamily="monospace" fontSize={32} fill="#9aa0aa" opacity={prog(f, F(41.8), F(42.2))}>profile created · 2 years ago</text>
          <text x={540} y={950} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={32} fill={RED} opacity={prog(f, F(43.0), F(43.4))}>you moved in · last year</text>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* NIGHTLY: watch history, 3:00 AM, muted */}
        <g opacity={sceneOp(f, S.nightly)}>
          <rect width={1080} height={1350} fill="#0a0a10" />
          <text x={540} y={430} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={44} fill={PALE}>Guest · history</text>
          <clipPath id="hist"><rect x={140} y={470} width={800} height={705} /></clipPath>
          <g clipPath="url(#hist)">
            <g transform={`translate(0 ${-1400 * scroll})`}>
              {Array.from({ length: 24 }, (_, i) => (
                <g key={i}>
                  <rect x={160} y={490 + i * 90} width={760} height={74} rx={12} fill="#16161e" />
                  <text x={190} y={538 + i * 90} fontFamily="monospace" fontSize={30} fill="#9aa0aa">{`night ${730 - i}`}</text>
                  <text x={620} y={538 + i * 90} fontFamily="monospace" fontWeight={700} fontSize={30} fill={RED}>3:00 AM</text>
                  <text x={860} y={540 + i * 90} fontSize={34}>🔇</text>
                </g>
              ))}
            </g>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: the TV wakes; who's watching; the cursor moves to Guest */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#04050a" />
          <TV on={tvOn * flick} glow="#3a4a7a">
            <rect x={110} y={410} width={860} height={500} rx={10} fill="#0c0c12" />
            <text x={540} y={500} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={46} fill={PALE}>Who's watching?</text>
            <Tile x={400} y={660} name="Me" color="#3a6ad8" sel={1 - cursor} s={0.8} />
            <Tile x={680} y={660} name="Guest" color="#3a3a44" sel={cursor} s={0.8} />
          </TV>
          <path d="M 0 1350 L 0 1100 Q 300 1040 540 1060 Q 780 1040 1080 1100 L 1080 1350 Z" fill="#12121a" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* phone notification at the sister's */}
      {sceneOp(f, S.setup) > 0.01 ? (
        <div style={{ opacity: sceneOp(f, S.setup) }}>
          {notif('STREAMING · now', 'Continue watching where you left off?', 10.4, 640)}
        </div>
      ) : null}

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(3.1), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: '#ffffff', textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>I WASN'T HOME</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(4.25), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: RED, textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>SOMEONE PRESSED YES</div>
        </>
      ) : null}

      {/* labels */}
      {label('I LIVE ALONE', 6.1, 7.6)}
      {label("AT MY SISTER'S", 7.7, 10.3)}
      {label('A SHOW I NEVER STARTED', 14.5, 16.4, PALE, 56)}
      {label('TEN MINUTES AGO', 17.5, 19.9, RED, 64)}
      {label('THE TV WAS OFF', 29.1, 30.4)}
      {label('THE REMOTE', 30.5, 32.2)}
      {label('WARM', 32.3, 33.4, '#ff8a3a', 86)}
      {label('A SECOND PROFILE', 34.8, 37.0)}
      {label('NO PICTURE', 37.0, 38.0, PALE, 60)}
      {label('GUEST', 38.9, 40.1, RED, 86)}
      {label('TWO YEARS AGO', 41.8, 43.0, PALE, 66)}
      {label('BEFORE I MOVED IN', 43.0, 45.0, RED, 62)}
      {label('EVERY NIGHT', 46.5, 47.9, PALE, 62, 1230)}
      {label('3 A.M.', 47.9, 49.4, RED, 80, 1215)}
      {label('SOUND OFF', 49.4, 51.4, PALE, 66, 1225)}
      {label('TONIGHT, AT THREE', 51.8, 53.3, RED, 62)}
      {label('IT WOKE UP BY ITSELF', 53.3, 55.0)}
      {label('THE CURSOR MOVED', 57.0, 58.6, RED, 62)}
      {label('TO GUEST', 58.6, 59.6, RED, 76)}

      <Sequence from={F(20.23)} durationInFrames={F(5.8)}>
        <PauseCard title="PAUSE" subtitle="something is watching TV in your empty apartment. do you go home?" durSec={5.8} accent={ACCENT} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${ACCENT}` }}>STILL WATCHING?</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: ACCENT, letterSpacing: 8 }}>A CANDLELIT ORIGINAL</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={ACCENT} />
      <ProgressBar color={ACCENT} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        a Candlelit Tales original · fiction
      </div>
    </AbsoluteFill>
  );
};

export default Tale47Watching;
