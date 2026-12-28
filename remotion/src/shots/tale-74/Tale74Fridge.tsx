import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #74: "The Fridge Cam" (ORIGINAL device horror, no brands)
// Retention rules v2: bright kitchen + phone notification at frame 0, danger in line 1, pause at 20.43s, 63.4s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale74Fridge',
  durationInSeconds: 63.4,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const ICE = '#7ad8ff';
const RED = '#ff3a3a';
const PALE = '#eef0f4';
const NIGHT = '#07080c';

const S = {
  hook: [0, 6.3],
  setup: [6.3, 12.1],
  odd: [12.1, 27.3],
  kitchen: [27.3, 35.1],
  buzz: [35.1, 42.4],
  photo: [42.4, 51.1],
  end: [51.1, 56.6],
  loop: [56.6, 63.4],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// phone with a notification banner
const Phone: React.FC<{ x: number; y: number; s?: number; time: string; show?: number; dark?: boolean }> = ({ x, y, s = 1, time, show = 1, dark = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-280} width={300} height={560} rx={40} fill="#14161c" />
    <rect x={-135} y={-260} width={270} height={520} rx={28} fill={dark ? '#0a0c12' : '#2a3448'} />
    <text x={0} y={-150} textAnchor="middle" fontFamily="sans-serif" fontWeight={300} fontSize={70} fill="#e6e9ee">{time}</text>
    <g opacity={show}>
      <rect x={-120} y={-80} width={240} height={110} rx={20} fill="#f4f6f8" />
      <rect x={-104} y={-62} width={44} height={44} rx={10} fill={ICE} />
      <text x={-48} y={-46} fontFamily="sans-serif" fontWeight={700} fontSize={22} fill="#1a1d24">Fridge Cam</text>
      <text x={-48} y={-14} fontFamily="sans-serif" fontSize={20} fill="#3a3e48">New photo</text>
      <text x={-104} y={18} fontFamily="monospace" fontSize={16} fill="#6a6e78">{time} AM</text>
    </g>
  </g>
);

// fridge interior (photo framing)
const Inside: React.FC<{ dark: number; milk: boolean; eyes?: number; face?: number; shelvesAside?: number }> = ({ dark, milk, eyes = 0, face = 0, shelvesAside = 0 }) => (
  <g>
    <rect x={140} y={300} width={800} height={1000} rx={20} fill="#eef4f8" />
    <rect x={180} y={340} width={720} height={920} fill="#d8e6ee" />
    <g transform={`translate(${-shelvesAside * 240} 0)`}>
      {[620, 900].map((y) => <rect key={y} x={180} y={y} width={720} height={14} fill="#b8ccd8" opacity={0.9} />)}
    </g>
    {milk ? (
      <g transform="translate(260 430)">
        <rect x={0} y={40} width={110} height={150} rx={10} fill="#ffffff" stroke="#c8d0d8" strokeWidth={4} />
        <path d="M 0 40 L 55 0 L 110 40 Z" fill="#ffffff" stroke="#c8d0d8" strokeWidth={4} />
        <rect x={10} y={90} width={90} height={40} fill={ICE} />
      </g>
    ) : null}
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={560 + i * 60} cy={870} rx={26} ry={32} fill="#f4ead0" opacity={1 - shelvesAside} />)}
    <rect x={300} y={1080} width={220} height={130} rx={14} fill="#c87a4a" opacity={1 - shelvesAside} />
    <g opacity={face}>
      <ellipse cx={540} cy={800} rx={170} ry={220} fill="#c8c4bc" />
      <ellipse cx={480} cy={760} rx={28} ry={18} fill="#14161c" />
      <ellipse cx={600} cy={760} rx={28} ry={18} fill="#14161c" />
      <path d="M 440 880 Q 540 960 640 880" stroke="#14161c" strokeWidth={14} fill="none" strokeLinecap="round" />
    </g>
    <rect x={140} y={300} width={800} height={1000} fill="#000" opacity={dark} />
    <g opacity={eyes}>
      <circle cx={500} cy={760} r={12} fill={PALE} />
      <circle cx={580} cy={760} r={12} fill={PALE} />
      <circle cx={500} cy={760} r={36} fill={PALE} opacity={0.15} />
      <circle cx={580} cy={760} r={36} fill={PALE} opacity={0.15} />
    </g>
  </g>
);

// =============================================================================
const Tale74Fridge: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(61.3), F(61.6));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 6.35 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.2), F(2.8)), prog(f, F(61.4), F(62.3)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 200) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(20.43), F(20.7)) * (1 - prog(f, F(27.0), F(27.3)));
  const eyes = prog(f, F(17.5), F(18.0));
  const buzz = t > 36.0 && t < 36.8 ? Math.sin(f * 2.2) * 8 : 0;
  const aside = prog(f, F(44.4), F(45.0));
  const face = prog(f, F(48.4), F(49.0));
  const plug = prog(f, F(51.6), F(52.1));
  const glow = t > 59.0 ? prog(f, F(59.5), F(60.0)) : 0;

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright kitchen, fridge, phone pings */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#eef0ea" />
          <rect x={0} y={1000} width={1080} height={350} fill="#c8c0b0" />
          <rect x={80} y={240} width={440} height={1000} rx={30} fill="#dfe4e8" stroke="#b8c0c8" strokeWidth={6} />
          <line x1={80} y1={560} x2={520} y2={560} stroke="#b8c0c8" strokeWidth={6} />
          <rect x={460} y={320} width={20} height={180} rx={10} fill="#a8b0b8" />
          <rect x={460} y={620} width={20} height={260} rx={10} fill="#a8b0b8" />
          <circle cx={300} cy={300} r={14} fill="#1a1d24" />
          <circle cx={300} cy={300} r={6} fill={ICE} />
          <Phone x={790} y={700} s={1.4} time="2:00" show={hk(3.41)} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: daytime inside the fridge */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#dfe8ee" />
          <Inside dark={0} milk />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: the 2 a.m. photo — dark, no milk, eyes in the back */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#0a0b10" />
          <Inside dark={0.82} milk={false} eyes={eyes} />
          <text x={180} y={290} fontFamily="monospace" fontWeight={700} fontSize={34} fill={ICE}>2:00 AM</text>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* KITCHEN: dark, phone flashlight, milk on the counter */}
        <g opacity={sceneOp(f, S.kitchen)}>
          <rect width={1080} height={1350} fill="#08090e" />
          <path d="M 900 1350 L 200 500 L 700 400 Z" fill="#f4f0e0" opacity={0.12} />
          <rect x={80} y={240} width={440} height={1000} rx={30} fill="#1e2228" />
          <rect x={0} y={1000} width={1080} height={350} fill="#16181e" />
          <g transform="translate(640 820)" opacity={prog(f, F(31.4), F(31.8))}>
            <rect x={0} y={40} width={110} height={150} rx={10} fill="#e8e8e8" />
            <path d="M 0 40 L 55 0 L 110 40 Z" fill="#e8e8e8" />
            <rect x={10} y={90} width={90} height={40} fill={ICE} opacity={0.7} />
            {[0, 1, 2].map((i) => <circle key={i} cx={20 + i * 36} cy={200} r={6} fill={ICE} opacity={0.6} />)}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* BUZZ: phone in hand, 2:07, fridge still shut */}
        <g opacity={sceneOp(f, S.buzz)}>
          <rect width={1080} height={1350} fill="#08090e" />
          <rect x={60} y={200} width={520} height={1100} rx={30} fill="#1e2228" />
          <g transform={`translate(${buzz} 0)`}>
            <Phone x={760} y={760} s={1.25} time="2:07" show={prog(f, F(36.9), F(37.2))} dark />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PHOTO: shelves pushed aside, a face pressed against the back wall */}
        <g opacity={sceneOp(f, S.photo)}>
          <rect width={1080} height={1350} fill="#0a0b10" />
          <Inside dark={0.55} milk={false} shelvesAside={aside} face={face} />
          <text x={180} y={290} fontFamily="monospace" fontWeight={700} fontSize={34} fill={ICE}>2:07 AM</text>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: unplugged; the app keeps logging 2:00 AM */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#cfd6dc" />
          <rect x={80} y={560} width={170} height={240} rx={14} fill="#e8e8e0" />
          <g transform={`translate(${plug * 120} ${plug * 140})`}>
            <rect x={110} y={610} width={100} height={90} rx={10} fill="#2a2a2e" />
            <path d="M 160 700 Q 180 900 120 1100" stroke="#2a2a2e" strokeWidth={14} fill="none" />
          </g>
          <rect x={430} y={260} width={520} height={980} rx={50} fill="#14161c" />
          <rect x={455} y={300} width={470} height={900} rx={30} fill="#f4f6f8" />
          <text x={690} y={370} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={32} fill="#1a1d24">Photos</text>
          {['Tonight', 'Yesterday', 'Mon', 'Sun', 'Sat'].map((d, i) => (
            <g key={d} opacity={prog(f, F(53.4) + i * 3, F(53.6) + i * 3)}>
              <rect x={480} y={410 + i * 150} width={420} height={128} rx={14} fill="#fff" stroke={RED} strokeWidth={4} />
              <rect x={496} y={424 + i * 150} width={100} height={100} rx={8} fill="#0e1016" />
              <text x={616} y={466 + i * 150} fontFamily="sans-serif" fontWeight={700} fontSize={26} fill="#1a1d24">{d}</text>
              <text x={616} y={502 + i * 150} fontFamily="monospace" fontSize={24} fill={RED}>2:00 AM</text>
            </g>
          ))}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: an empty fridge door shelf; the phone lights up */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <rect width={1080} height={1350} fill="#0c0e14" />
          <rect x={100} y={300} width={500} height={900} rx={20} fill="#1a1e26" />
          {[480, 760, 1040].map((y) => <rect key={y} x={130} y={y} width={440} height={20} fill="#2a303a" />)}
          <g opacity={0.3 + glow * 0.7}>
            <Phone x={800} y={760} s={1.25} time="2:00" show={glow} dark />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(2.37), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>A PHOTO AT 2 A.M.</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(4.96), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>I WAS IN BED</div>
        </>
      ) : null}

      {/* labels */}
      {label('MILK. EGGS. LEFTOVERS.', 9.24, 12.0, '#1a1d24', 56, 170)}
      {label('THE MILK WAS GONE', 14.48, 16.2, PALE, 62, 170)}
      {label('SOMETHING WAS LOOKING', 17.57, 20.3, RED, 58, 170)}
      {label('ON THE COUNTER. STILL COLD.', 31.35, 35.0, PALE, 52, 170)}
      {label('2:07', 37.7, 39.5, ICE, 90, 150)}
      {label('IT NEVER OPENED', 40.73, 42.3, RED, 64, 150)}
      {label('FROM INSIDE', 47.22, 48.4, PALE, 64, 170)}
      {label('A FACE. SMILING.', 48.49, 51.0, RED, 66, 170)}
      {label('EVERY NIGHT', 55.16, 56.5, RED, 66, 120)}
      {label('I DON\'T KEEP MILK ANYMORE', 57.16, 59.3, PALE, 54, 170)}

      <Sequence from={F(20.43)} durationInFrames={F(6.3)}>
        <PauseCard title="PAUSE" subtitle="your fridge sent a photo you didn't take, at 2 a.m. do you go check the kitchen?" durSec={6.3} accent={ICE} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 76, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${ICE}` }}>FRIDGE CAM</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: ICE, letterSpacing: 8 }}>NEW PHOTO · 2:00 AM</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={ICE} />
      <ProgressBar color={ICE} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit tale · fiction
      </div>
    </AbsoluteFill>
  );
};

export default Tale74Fridge;
