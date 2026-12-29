import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #76: "The Lock" (ORIGINAL device horror, smart lock, no brands)
// Retention rules v2: bright phone notification over a bedroom at frame 0, danger in line 1, pause at 21.77s, 62.3s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale76Lock',
  durationInSeconds: 62.3,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff3b3b';
const AMBER = '#ffb84a';
const PALE = '#eef0f4';
const NIGHT = '#07080c';

const S = {
  hook: [0, 8.3],
  setup: [8.3, 13.4],
  odd: [13.4, 28.8],
  police: [28.8, 36.4],
  log: [36.4, 44.9],
  twist: [44.9, 50.5],
  end: [50.5, 56.9],
  loop: [56.9, 62.3],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Phone: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-180} y={-340} width={360} height={680} rx={44} fill="#101218" stroke="#3a3e48" strokeWidth={8} />
    <rect x={-160} y={-310} width={320} height={620} rx={30} fill="#1a1f2c" />
    {children}
  </g>
);

const Notif: React.FC<{ y: number; title: string; body: string; color?: string; op?: number }> = ({ y, title, body, color = RED, op = 1 }) => (
  <g opacity={op}>
    <rect x={-150} y={y} width={300} height={120} rx={20} fill="#f4f5f8" />
    <rect x={-134} y={y + 18} width={36} height={36} rx={8} fill={color} />
    <text x={-86} y={y + 46} fontFamily="sans-serif" fontWeight={700} fontSize={22} fill="#14161c">{title}</text>
    <text x={-134} y={y + 92} fontFamily="sans-serif" fontWeight={600} fontSize={24} fill="#3a3e48">{body}</text>
  </g>
);

// =============================================================================
const Tale76Lock: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(60.3), F(60.6));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8.35 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(60.4), F(61.3)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 200) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(21.77), F(22.1)) * (1 - prog(f, F(28.5), F(28.8)));
  const buzz = (a: number) => (t > a && t < a + 0.6 ? Math.sin(f * 2.2) * 6 : 0);
  const siren = Math.sin(f * 0.5) > 0;
  const scroll = prog(f, F(37.8), F(44.5)) * 900;
  const days = Math.floor(30 * prog(f, F(45.3), F(49.8)));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bedroom, hallway light through the door, phone lit up */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#2a3450" />
          <rect x={700} y={260} width={260} height={720} fill="#141a2a" />
          <path d="M 700 260 L 960 260 L 960 980 L 700 980 Z" fill="#ffd89a" opacity={0.85} />
          <path d="M 700 980 L 960 980 L 1080 1350 L 520 1350 Z" fill="#ffd89a" opacity={0.25} />
          <rect x={700} y={260} width={70} height={720} fill="#3a2a20" />
          <rect x={0} y={980} width={600} height={370} fill="#3a4466" />
          <rect x={0} y={940} width={600} height={60} rx={20} fill="#c8d0e8" />
          <g transform={`translate(${buzz(0.4) + buzz(2.6)} 0)`}>
            <Phone x={330} y={720} s={1.05}>
              <text x={0} y={-200} textAnchor="middle" fontFamily="sans-serif" fontWeight={300} fontSize={96} fill={PALE}>2:04</text>
              <Notif y={-120} title="FRONT DOOR" body="Unlocked" op={hk(2.6)} />
            </Phone>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the lock on the front door */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#14161e" />
          <rect x={240} y={160} width={600} height={1190} fill="#3a2a20" />
          <rect x={270} y={190} width={540} height={500} fill="#4a3628" />
          <rect x={270} y={730} width={540} height={600} fill="#4a3628" />
          <rect x={620} y={640} width={150} height={300} rx={24} fill="#1a1c22" stroke="#5a5e68" strokeWidth={4} />
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={i} cx={655 + (i % 3) * 40} cy={700 + Math.floor(i / 3) * 50} r={14} fill={AMBER} opacity={0.4 + 0.6 * prog(f, F(10.5) + i * 2, F(10.7) + i * 2)} />
          ))}
          <circle cx={695} cy={890} r={10} fill="#4aff8a" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: the log */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#0c0e14" />
          <Phone x={540} y={720} s={1.25}>
            <text x={0} y={-250} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={28} fill={PALE}>ACTIVITY</text>
            <g opacity={prog(f, F(14.4), F(14.7))}>
              <rect x={-150} y={-210} width={300} height={110} rx={16} fill="#242a38" />
              <text x={-130} y={-165} fontFamily="monospace" fontWeight={700} fontSize={26} fill={RED}>2:04 UNLOCKED</text>
              <text x={-130} y={-125} fontFamily="monospace" fontSize={22} fill="#a8aebc" opacity={prog(f, F(16.6), F(16.9))}>code: YOURS</text>
            </g>
            <g opacity={prog(f, F(18.3), F(18.6))}>
              <rect x={-150} y={-80} width={300} height={110} rx={16} fill="#242a38" />
              <text x={-130} y={-35} fontFamily="monospace" fontWeight={700} fontSize={26} fill={AMBER}>2:05 LOCKED</text>
              <text x={-130} y={5} fontFamily="monospace" fontSize={22} fill="#a8aebc" opacity={prog(f, F(19.6), F(19.9))}>from: INSIDE</text>
            </g>
          </Phone>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* POLICE: red/blue light through the window, open closet */}
        <g opacity={sceneOp(f, S.police)}>
          <rect width={1080} height={1350} fill="#10121a" />
          <rect x={120} y={260} width={360} height={440} fill={siren ? '#3a1a2a' : '#1a2a4a'} />
          <rect x={120} y={260} width={360} height={440} fill="none" stroke="#2a2e38" strokeWidth={16} />
          <line x1={300} y1={260} x2={300} y2={700} stroke="#2a2e38" strokeWidth={10} />
          <rect x={600} y={300} width={360} height={1050} fill="#1e2028" />
          <rect x={600} y={300} width={180} height={1050} fill="#2a2e38" transform="skewY(-8) translate(0 80)" opacity={prog(f, F(31.7), F(32.4))} />
          <path d="M 540 1350 L 640 500 L 900 560 Z" fill="#f4f0d8" opacity={0.18 * prog(f, F(31.6), F(32.0))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOG: every night, scrolling */}
        <g opacity={sceneOp(f, S.log)}>
          <rect width={1080} height={1350} fill="#0c0e14" />
          <Phone x={540} y={720} s={1.25}>
            <defs>
              <clipPath id="logclip">
                <rect x={-160} y={-280} width={320} height={580} />
              </clipPath>
            </defs>
            <g clipPath="url(#logclip)">
              <g transform={`translate(0 ${-scroll})`}>
                {Array.from({ length: 30 }).map((_, i) => (
                  <g key={i} transform={`translate(0 ${-260 + i * 64})`}>
                    <rect x={-150} y={0} width={300} height={56} rx={12} fill="#242a38" />
                    <text x={-136} y={36} fontFamily="monospace" fontWeight={700} fontSize={20} fill="#a8aebc">{`DAY ${30 - i}`}</text>
                    <text x={-40} y={36} fontFamily="monospace" fontWeight={700} fontSize={20} fill={RED}>2:04 ↑</text>
                    <text x={62} y={36} fontFamily="monospace" fontWeight={700} fontSize={20} fill={AMBER}>2:05 ↓</text>
                  </g>
                ))}
              </g>
            </g>
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* TWIST: thirty nights crossed off */}
        <g opacity={sceneOp(f, S.twist)}>
          <rect width={1080} height={1350} fill="#14161e" />
          <rect x={130} y={380} width={820} height={720} rx={20} fill="#e8e4d8" />
          <rect x={130} y={380} width={820} height={100} rx={20} fill={RED} />
          {Array.from({ length: 30 }).map((_, i) => {
            const cx = 190 + (i % 6) * 140;
            const cy = 540 + Math.floor(i / 6) * 115;
            return (
              <g key={i}>
                <text x={cx} y={cy + 10} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={34} fill="#3a3e48">{i + 1}</text>
                <g opacity={i < days ? 1 : 0}>
                  <line x1={cx - 30} y1={cy - 30} x2={cx + 30} y2={cy + 30} stroke={RED} strokeWidth={8} strokeLinecap="round" />
                  <line x1={cx + 30} y1={cy - 30} x2={cx - 30} y2={cy + 30} stroke={RED} strokeWidth={8} strokeLinecap="round" />
                </g>
              </g>
            );
          })}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: code updated, by guest */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#0c0e14" />
          <g transform={`translate(${buzz(53.4)} 0)`}>
            <Phone x={540} y={720} s={1.25}>
              <text x={0} y={-200} textAnchor="middle" fontFamily="sans-serif" fontWeight={300} fontSize={80} fill={PALE}>3:11</text>
              <Notif y={-120} title="FRONT DOOR" body="Code updated" color={AMBER} op={prog(f, F(54.2), F(54.5))} />
              <g opacity={prog(f, F(55.6), F(55.9))}>
                <rect x={-150} y={20} width={300} height={80} rx={16} fill="#242a38" />
                <text x={0} y={72} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={30} fill={RED}>by: GUEST</text>
              </g>
            </Phone>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: awake in bed, clock at 1:59 */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <rect width={1080} height={1350} fill="#0e1220" />
          <rect x={700} y={260} width={260} height={720} fill="#06080e" />
          <rect x={0} y={980} width={600} height={370} fill="#1a2034" />
          <rect x={0} y={940} width={600} height={60} rx={20} fill="#3a4258" />
          <rect x={160} y={560} width={300} height={130} rx={16} fill="#0a0a0e" />
          <text x={310} y={652} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={84} fill={RED}>1:59</text>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1180, textAlign: 'center', opacity: hookOp * hk(4.05), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>FRONT DOOR: UNLOCKED</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1260, textAlign: 'center', opacity: hookOp * hk(6.79), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>I LIVE ALONE</div>
        </>
      ) : null}

      {/* labels */}
      {label('IT LOGS EVERYTHING', 10.5, 13.2, PALE, 60, 200)}
      {label('WITH MY CODE', 16.35, 18.2, RED, 64, 200)}
      {label('LOCKED FROM INSIDE', 19.45, 21.6, RED, 60, 200)}
      {label('NOBODY', 33.51, 36.2, PALE, 72, 200)}
      {label('EVERY NIGHT', 39.75, 44.7, RED, 70, 200)}
      {label('THIRTY NIGHTS', 45.22, 47.7, RED, 66, 200)}
      {label('LOCKING UP BEHIND THEM', 48.58, 50.3, PALE, 54, 200)}
      {label('I CHANGED THE CODE', 50.78, 53.3, PALE, 60, 200)}
      {label('BY: GUEST', 55.58, 56.8, RED, 72, 200)}
      {label('WAITING FOR 2 A.M.', 58.79, 60.2, PALE, 60, 200)}

      <Sequence from={F(21.77)} durationInFrames={F(6.7)}>
        <PauseCard title="PAUSE" subtitle="your door unlocks with your code, then locks from inside. do you search the house, or hide?" durSec={6.7} accent={RED} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 80, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>THE LOCK</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>2:04 A.M.</div>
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

export default Tale76Lock;
