import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #78: "Continue Watching" (ORIGINAL device horror, smart TV, no brands)
// Retention rules v2: bright TV "continue watching?" dialog at frame 0, danger in line 1, pause at 21.40s, 64.6s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale78TV',
  durationInSeconds: 64.6,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff3b3b';
const AMBER = '#ffb84a';
const PALE = '#eef0f4';
const NIGHT = '#07080c';
const GLOW = '#9ec4ff';

const S = {
  hook: [0, 7.1],
  setup: [7.1, 13.9],
  odd: [13.9, 29.0],
  play: [29.0, 37.0],
  film: [37.0, 44.0],
  next: [44.0, 49.2],
  end: [49.2, 57.7],
  loop: [57.7, 64.6],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the living room, filmed from behind the couch (drawn in a 900x520 box)
const RoomFeed: React.FC<{ sleeper?: number; stander?: number; riser?: number; tone?: string }> = ({ sleeper = 0, stander = 0, riser = 0, tone = '#3a4660' }) => (
  <g>
    <rect width={900} height={520} fill={tone} />
    <rect y={330} width={900} height={190} fill="#2a3246" />
    <rect x={330} y={120} width={240} height={150} fill="#10141e" stroke="#5a6478" strokeWidth={6} />
    <rect x={330} y={120} width={240} height={150} fill={GLOW} opacity={0.35} />
    <g opacity={stander}>
      <circle cx={450} cy={232} r={20} fill="#14161c" />
      <rect x={428} y={250} width={44} height={90} rx={14} fill="#14161c" />
    </g>
    <rect x={120} y={380} width={660} height={140} rx={30} fill="#1e2232" />
    <g opacity={sleeper}>
      <circle cx={260} cy={385} r={34} fill="#c8a88a" />
      <path d="M 280 380 Q 480 340 700 380 L 700 410 L 280 410 Z" fill="#6a7a9a" />
    </g>
    <g opacity={riser}>
      <circle cx={640} cy={520 - riser * 150} r={46} fill="#08090c" />
      <rect x={590} y={560 - riser * 150} width={100} height={200} rx={30} fill="#08090c" />
    </g>
    <text x={30} y={50} fontFamily="monospace" fontWeight={700} fontSize={30} fill={RED}>● REC</text>
  </g>
);

// =============================================================================
const Tale78TV: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(62.6), F(62.9));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.15 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(62.7), F(63.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 200) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(21.4), F(21.7)) * (1 - prog(f, F(28.7), F(29.0)));
  const night = t < 33.4 ? 1 : t < 34.67 ? 2 : 3;
  const hours = Math.floor(prog(f, F(37.3), F(43.6)) * 5 * 3600);
  const hms = `0${Math.floor(hours / 3600)}:${String(Math.floor((hours % 3600) / 60)).padStart(2, '0')}:${String(hours % 60).padStart(2, '0')}`;
  const riser = prog(f, F(55.9), F(57.2));
  const flicker = t > 58.9 && t < 59.2 ? 0.3 : 1;

  const TVFrame: React.FC<{ children: React.ReactNode; glow?: number }> = ({ children, glow = 1 }) => (
    <g>
      <rect x={70} y={300} width={940} height={560} rx={14} fill="#050608" />
      <rect x={40} y={270} width={1000} height={620} rx={40} fill={GLOW} opacity={0.08 * glow} />
      <g transform="translate(90 320)">
        <clipPath id="scr">
          <rect width={900} height={520} />
        </clipPath>
        <g clipPath="url(#scr)">{children}</g>
      </g>
      <rect x={500} y={860} width={80} height={40} fill="#050608" />
      <rect x={400} y={900} width={280} height={14} rx={6} fill="#050608" />
    </g>
  );

  const Dialog: React.FC<{ op?: number }> = ({ op = 1 }) => (
    <g opacity={op}>
      <rect width={900} height={520} fill="#dfe8f6" />
      <g transform="translate(60 70) scale(0.42)">
        <RoomFeed />
      </g>
      <rect x={60} y={70} width={378} height={218} fill="none" stroke="#14161c" strokeWidth={4} />
      <text x={470} y={140} fontFamily="sans-serif" fontWeight={800} fontSize={46} fill="#14161c">Continue</text>
      <text x={470} y={196} fontFamily="sans-serif" fontWeight={800} fontSize={46} fill="#14161c">watching?</text>
      <text x={470} y={250} fontFamily="monospace" fontSize={24} fill="#5a6478">LIVING ROOM · TONIGHT</text>
      <rect x={60} y={340} width={360} height={110} rx={18} fill="#14161c" />
      <text x={240} y={410} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={44} fill={PALE}>▶ Play</text>
      <rect x={470} y={340} width={360} height={110} rx={18} fill="#b8c4d8" />
      <text x={650} y={410} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={40} fill="#3a4660">Cancel</text>
    </g>
  );

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: the TV glowing in a dark living room */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#283452" />
          <rect y={940} width={1080} height={410} fill="#1a2034" />
          <TVFrame>
            <Dialog />
          </TVFrame>
          <rect x={60} y={1100} width={960} height={250} rx={40} fill="#10131e" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: dark hallway, blue glow at the end */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#0c0e16" />
          <path d="M 0 0 L 360 380 L 360 1000 L 0 1350 Z" fill="#141826" />
          <path d="M 1080 0 L 720 380 L 720 1000 L 1080 1350 Z" fill="#141826" />
          <rect x={360} y={380} width={360} height={620} fill={GLOW} opacity={0.75} />
          <path d="M 360 1000 L 720 1000 L 1080 1350 L 0 1350 Z" fill={GLOW} opacity={0.15} />
          <g opacity={prog(f, F(10.76), F(11.2))} transform={`translate(0 ${-prog(f, F(10.76), F(13.5)) * 60})`}>
            <ellipse cx={540} cy={1240} rx={60} ry={20} fill="#000" opacity={0.5} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: the thumbnail, close */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#0a0c14" />
          <TVFrame>
            <RoomFeed />
            <g opacity={prog(f, F(17.46), F(17.9))}>
              <rect x={110} y={370} width={680} height={160} rx={30} fill="none" stroke={RED} strokeWidth={8} strokeDasharray="20 14" />
            </g>
            <g opacity={prog(f, F(19.13), F(19.5))}>
              <rect x={560} y={20} width={320} height={50} rx={8} fill="#000" opacity={0.6} />
              <text x={720} y={56} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={30} fill={PALE}>TONIGHT 3:02 AM</text>
            </g>
          </TVFrame>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PLAY: me, asleep, night after night */}
        <g opacity={sceneOp(f, S.play)}>
          <rect width={1080} height={1350} fill="#0a0c14" />
          <TVFrame>
            <RoomFeed sleeper={prog(f, F(29.9), F(30.4))} tone="#2a3450" />
            <rect x={600} y={460} width={290} height={46} rx={8} fill="#000" opacity={0.6} />
            <text x={745} y={494} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={28} fill={AMBER}>{`NIGHT ${night} OF ${night}`}</text>
          </TVFrame>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* FILM: hours of stillness */}
        <g opacity={sceneOp(f, S.film)}>
          <rect width={1080} height={1350} fill="#0a0c14" />
          <TVFrame>
            <RoomFeed sleeper={1} tone="#2a3450" />
            <rect x={600} y={460} width={290} height={46} rx={8} fill="#000" opacity={0.6} />
            <text x={745} y={494} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={30} fill={PALE}>{hms}</text>
          </TVFrame>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* NEXT: up next, LIVE */}
        <g opacity={sceneOp(f, S.next)}>
          <rect width={1080} height={1350} fill="#0a0c14" />
          <TVFrame>
            <rect width={900} height={520} fill="#10141e" />
            <text x={450} y={150} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={40} fill="#8a94a8" opacity={prog(f, F(45.65), F(46.0))}>UP NEXT</text>
            <g opacity={prog(f, F(48.28), F(48.5))}>
              <rect x={250} y={210} width={400} height={150} rx={20} fill={RED} />
              <text x={450} y={315} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={90} fill="#ffffff">● LIVE</text>
            </g>
          </TVFrame>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: the live feed, me at the TV, someone behind the couch */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#0a0c14" />
          <TVFrame>
            <RoomFeed stander={prog(f, F(51.87), F(52.3))} riser={riser} tone="#34405c" />
            <rect x={680} y={20} width={200} height={50} rx={8} fill={RED} />
            <text x={780} y={56} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={30} fill="#fff">● LIVE</text>
          </TVFrame>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: black screen, then the question again */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <rect width={1080} height={1350} fill="#0a0c14" />
          <g opacity={flicker}>
            <TVFrame glow={0.2}>
              <rect width={900} height={520} fill="#020203" />
              <g opacity={prog(f, F(61.31), F(61.9)) * 0.9}>
                <text x={450} y={280} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={60} fill="#5a6478">Continue watching?</text>
              </g>
            </TVFrame>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1180, textAlign: 'center', opacity: hookOp * hk(2.65), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>3 A.M. · IT TURNED ITSELF ON</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1260, textAlign: 'center', opacity: hookOp * hk(5.17), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>"CONTINUE WATCHING?"</div>
        </>
      ) : null}

      {/* labels */}
      {label('I LIVE ALONE', 7.45, 10.6, PALE, 68, 200)}
      {label('OF MY LIVING ROOM', 16.0, 17.4, PALE, 60, 200)}
      {label('FROM BEHIND THE COUCH', 17.46, 19.0, RED, 56, 200)}
      {label('DATED TONIGHT', 19.13, 21.3, RED, 64, 200)}
      {label('IT WAS ME, ASLEEP', 29.99, 32.3, PALE, 60, 200)}
      {label('NIGHT AFTER NIGHT', 32.36, 36.8, RED, 60, 200)}
      {label('IT NEVER MOVED', 38.55, 40.7, PALE, 64, 200)}
      {label('JUST WATCHED', 40.8, 43.8, RED, 66, 200)}
      {label('RIGHT NOW', 50.69, 54.7, PALE, 70, 200)}
      {label('BEHIND THE COUCH', 54.98, 57.5, RED, 62, 200)}
      {label('IT ASKED AGAIN', 59.83, 62.5, PALE, 62, 200)}

      <Sequence from={F(21.4)} durationInFrames={F(7.0)}>
        <PauseCard title="PAUSE" subtitle="your TV wants you to keep watching a video of your own living room. press play, or run?" durSec={7.0} accent={RED} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 66, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>CONTINUE WATCHING</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>3:00 A.M.</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit tale · fiction
      </div>
    </AbsoluteFill>
  );
};

export default Tale78TV;
