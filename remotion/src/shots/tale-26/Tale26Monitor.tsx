import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #26: "The Baby Monitor" (ORIGINAL device horror)
// Retention rules v2: glowing monitor in a dim bedroom as frame 0, danger in line 1, pause at 19.5s, 65.9s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale26Monitor',
  durationInSeconds: 65.9,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const RED = '#ff4a5a';
const NV0 = '#14261c';
const NV1 = '#2e5240';
const NV2 = '#8ac8a4';

const win = (f: number, a: number, b: number, fade = 6) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Grain: React.FC<{ f: number }> = ({ f }) => (
  <g>{Array.from({ length: 60 }, (_, i) => <rect key={i} x={(i * 173 + f * 29) % 700} y={(i * 97 + f * 17) % 520} width={3} height={3} fill="#fff" opacity={0.1} />)}</g>
);

// what the monitor shows
const Nursery: React.FC<{ f: number; figure?: number; turn?: number; near?: number }> = ({ f, figure = 0, turn = 0, near = 0 }) => (
  <svg width="100%" height="100%" viewBox="0 0 700 520">
    <rect width={700} height={520} fill={NV0} />
    <path d="M 0 520 L 120 300 L 580 300 L 700 520 Z" fill="#1c3428" />
    {/* the crib */}
    <rect x={220} y={250} width={260} height={150} fill="none" stroke={NV2} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={240 + i * 28} y1={250} x2={240 + i * 28} y2={400} stroke={NV2} strokeWidth={4} />)}
    <rect x={225} y={360} width={250} height={34} fill={NV1} />
    {/* the figure over the crib */}
    <g opacity={figure} transform={`translate(${420 - 120 * near} ${400 + 60 * near}) scale(${1 + 1.6 * near})`}>
      <ellipse cx={0} cy={-230} rx={26} ry={32} fill="#060c08" />
      <path d="M -40 -200 Q 0 -212 40 -200 L 52 0 L -52 0 Z" fill="#060c08" />
      <circle cx={-9 + 6 * turn} cy={-234} r={4} fill={NV2} opacity={turn} />
      <circle cx={9 + 6 * turn} cy={-234} r={4} fill={NV2} opacity={turn} />
    </g>
    <Grain f={f} />
  </svg>
);

const BedroomCam: React.FC<{ f: number }> = ({ f }) => (
  <svg width="100%" height="100%" viewBox="0 0 700 520">
    <rect width={700} height={520} fill={NV0} />
    <path d="M 0 520 L 100 280 L 600 280 L 700 520 Z" fill="#1c3428" />
    <rect x={440} y={110} width={140} height={150} fill={NV1} />
    {/* bed with someone in it */}
    <path d="M 140 460 L 220 300 L 560 300 L 560 460 Z" fill={NV1} />
    <ellipse cx={300} cy={318} rx={60} ry={22} fill={NV2} opacity={0.8} />
    <circle cx={310} cy={316} r={26} fill="#0a140e" />
    <path d={`M 330 340 Q 440 ${326 + 3 * Math.sin(f * 0.1)} 560 350 L 560 450 L 230 450 Z`} fill="#3e6a54" />
    {/* the glow of my nightstand lamp */}
    <circle cx={610} cy={330} r={40} fill={NV2} opacity={0.25} />
    <Grain f={f} />
  </svg>
);

const Device: React.FC<{ f: number; children: React.ReactNode; label: string; rec?: boolean; sound?: number }> = ({ f, children, label, rec, sound = 0 }) => (
  <div style={{ width: 860, margin: '0 auto', background: '#ecece6', borderRadius: 90, padding: '50px 44px 60px', boxShadow: '0 0 160px rgba(140,220,170,0.35), 0 30px 60px rgba(0,0,0,0.6)' }}>
    <div style={{ width: 70, height: 70, borderRadius: 35, background: '#c8c8c0', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 22, height: 22, borderRadius: 11, background: '#3ad27a', boxShadow: '0 0 20px #3ad27a' }} />
    </div>
    <div style={{ position: 'relative', height: 560, borderRadius: 24, overflow: 'hidden', background: '#000' }}>
      {children}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, padding: '14px 20px', display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#dff4e6', background: 'rgba(0,0,0,0.35)' }}>
        <span>{label}</span>
        <span style={{ color: rec ? RED : '#dff4e6', opacity: rec ? (f % 30 < 18 ? 1 : 0.3) : 1 }}>{rec ? '● REC' : '2:00 AM'}</span>
      </div>
    </div>
    {/* sound bars */}
    <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center', gap: 12 }}>
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} style={{ width: 34, height: 34, borderRadius: 8, background: sound > 0.5 && (Math.sin(f * 0.4 + i) + 1) * 2.5 > i ? (i > 2 ? '#ffb020' : '#3ad27a') : '#c8c8c0' }} />
      ))}
    </div>
  </div>
);

// =============================================================================
const Tale26Monitor: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const roomPOV = Math.max(win(f, 26.2, 36.4), win(f, 48.4, 54.3));
  const deviceOp = 1 - roomPOV;
  const humming = t > 16.6 && t < 19.35 ? 1 : 0;
  const figure = prog(f, F(40.4), F(41.0));
  const turn = prog(f, F(43.6), F(44.3));
  const near = EASE(prog(f, F(46.4), F(48.3)));
  const doorOpen = EASE(prog(f, F(31.8), F(32.5)));
  const flicker = t > 58.1 && t < 60.3 ? (Math.sin(f * 2.3) > 0.5 ? 0.22 : 0) : 0;
  const glow = 0.85 + 0.15 * Math.sin(f * 0.1);

  const showNursery = t < 54.4 || t > 61.2;

  return (
    <AbsoluteFill style={{ background: '#0a0e14' }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 42%, rgba(120,210,160,${0.45 * glow * deviceOp}) 0%, rgba(20,30,50,${0.9 * deviceOp}) 55%, rgba(0,0,0,0) 80%)` }} />

      {/* POV: the hallway / the spare room */}
      <AbsoluteFill style={{ opacity: roomPOV }}>
        <svg width={1080} height={1920}>
          <rect width={1080} height={1920} fill="#1a1c24" />
          <path d="M 0 0 L 260 320 L 260 1240 L 0 1560 Z" fill="#22242e" />
          <path d="M 1080 0 L 820 320 L 820 1240 L 1080 1560 Z" fill="#22242e" />
          {t < 37 ? (
            <>
              <rect x={320} y={360} width={440} height={880} fill="#0c0e14" />
              {/* boxes in the spare room */}
              {[[380, 1060, 180, 180], [560, 1100, 160, 140], [440, 940, 140, 120], [640, 980, 100, 120]].map(([x, y, w, h], i) => (
                <rect key={i} x={x} y={y} width={w} height={h} fill="#6a5440" stroke="#4a3a2a" strokeWidth={4} opacity={doorOpen} />
              ))}
              <rect x={320} y={360} width={440 * (1 - 0.85 * doorOpen)} height={880} fill="#3a3440" />
            </>
          ) : (
            <>
              <rect x={320} y={360} width={440} height={880} fill="#0c0e14" />
              {[[380, 1060, 180, 180], [560, 1100, 160, 140], [440, 940, 140, 120], [640, 980, 100, 120]].map(([x, y, w, h], i) => (
                <rect key={i} x={x} y={y} width={w} height={h} fill="#6a5440" stroke="#4a3a2a" strokeWidth={4} />
              ))}
            </>
          )}
        </svg>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee', opacity: t < 37 ? prog(f, F(33.4), F(33.8)) : prog(f, F(51.0), F(51.4)) }}>
          {t < 37 ? 'no crib. nothing.' : 'still empty.'}
        </div>
      </AbsoluteFill>

      {/* the monitor */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, opacity: deviceOp }}>
        {showNursery ? (
          <Device f={f} label="CAM 1 · NURSERY" sound={humming}>
            <Nursery f={f} figure={t > 60 ? 0 : figure} turn={turn} near={near} />
          </Device>
        ) : (
          <Device f={f} label="CAM 2 · BEDROOM" rec>
            <BedroomCam f={f} />
          </Device>
        )}
        <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#ffd27a', opacity: humming * prog(f, F(17.1), F(17.5)) }}>♪ someone is humming</div>
        <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: RED, opacity: t > 58 && t < 61.2 ? prog(f, F(58.7), F(59.0)) : 0, position: 'absolute', left: 0, right: 0, top: 820 }}>someone is in my bed.</div>
      </div>

      <AbsoluteFill style={{ background: '#ff0000', opacity: flicker }} />

      <Sequence from={F(19.48)} durationInFrames={F(6.0)}>
        <PauseCard title="PAUSE" subtitle="a monitor you never set up is humming. check the room?" durSec={6.0} accent={RED} y={1100} />
      </Sequence>

      <Captions lines={VO} y={1560} accent={RED} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit Tale
      </div>
    </AbsoluteFill>
  );
};

export default Tale26Monitor;
