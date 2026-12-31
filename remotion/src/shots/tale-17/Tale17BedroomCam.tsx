import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #17: "Bedroom Cam" (ORIGINAL phone horror)
// Retention rules v2: bright lock-screen camera alert as frame 0, danger in line 1, pause at 20.5s, 65.6s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale17BedroomCam',
  durationInSeconds: 65.6,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const RED = '#ff4a5a';
const MUTED = '#8b96a5';
const NV_BG = '#1c2a24';
const NV_MID = '#3e5a4c';
const NV_HI = '#9fc4b0';

const S = {
  front: [1.0, 8.55],
  back: [8.55, 13.5],
  notif: [13.5, 26.6],
  feed1: [26.6, 39.9],
  room: [39.9, 49.6],
  feed2: [49.6, 61.3],
} as const;
const win = (f: number, [a, b]: readonly [number, number], fade = 6) =>
  Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const pad = (n: number) => String(n).padStart(2, '0');
const stamp = (f: number, base: number) => {
  const s = 12 * 60 + base + Math.floor(f / 30);
  return `03:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
};

const Grain: React.FC<{ f: number; w: number; h: number }> = ({ f, w, h }) => (
  <g>
    {Array.from({ length: 80 }, (_, i) => (
      <rect key={i} x={(i * 173 + f * 29) % w} y={(i * 97 + f * 17) % h} width={3} height={3} fill="#ffffff" opacity={0.1} />
    ))}
  </g>
);

const LiveBar: React.FC<{ name: string; f: number; base: number }> = ({ name, f, base }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 0, padding: '18px 22px', display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#e6efe9', background: 'rgba(0,0,0,0.35)' }}>
    <span><span style={{ color: RED, opacity: f % 30 < 18 ? 1 : 0.3 }}>●</span> LIVE · {name}</span>
    <span>{stamp(f, base)}</span>
  </div>
);

const Porch: React.FC<{ f: number }> = ({ f }) => (
  <svg width="100%" height="100%" viewBox="0 0 872 620">
    <rect width={872} height={620} fill={NV_BG} />
    <rect x={300} y={80} width={270} height={460} fill={NV_MID} />
    <rect x={320} y={100} width={230} height={440} fill="#2a3c34" />
    <circle cx={520} cy={330} r={10} fill={NV_HI} />
    <rect x={160} y={130} width={40} height={60} fill={NV_HI} opacity={0.8} />
    <rect x={0} y={540} width={872} height={80} fill="#2a3c34" />
    <rect x={330} y={540} width={210} height={30} fill={NV_MID} />
    <Grain f={f} w={872} h={620} />
  </svg>
);

const Yard: React.FC<{ f: number }> = ({ f }) => (
  <svg width="100%" height="100%" viewBox="0 0 872 620">
    <rect width={872} height={620} fill={NV_BG} />
    <rect x={0} y={380} width={872} height={240} fill="#2a3c34" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 76} y={300} width={60} height={110} fill={NV_MID} />)}
    <rect x={640} y={160} width={30} height={260} fill="#17221d" />
    <circle cx={655} cy={150} r={110} fill="#17221d" />
    <Grain f={f} w={872} h={620} />
  </svg>
);

// the bedroom, seen from the top corner
const Bedroom: React.FC<{ f: number; figure?: number; wave?: number }> = ({ f, figure = 0, wave = 0 }) => {
  const waveA = wave > 0 ? -150 + 25 * Math.sin(f * 0.5) * Math.min(1, wave * 2) : 10;
  return (
    <svg width="100%" height="100%" viewBox="0 0 872 620">
      <rect width={872} height={620} fill={NV_BG} />
      {/* floor in perspective */}
      <path d="M 0 620 L 120 260 L 872 260 L 872 620 Z" fill="#24342d" />
      <path d="M 120 260 L 120 0 L 0 0 L 0 620 Z" fill="#1a2620" />
      {/* bed */}
      <path d="M 260 560 L 340 330 L 700 330 L 700 560 Z" fill={NV_MID} />
      <path d="M 340 330 L 700 330 L 700 380 L 330 380 Z" fill="#567868" />
      <ellipse cx={420} cy={360} rx={60} ry={24} fill="#7aa08c" />
      {/* me: head on pillow, phone glow */}
      <circle cx={430} cy={352} r={26} fill="#2a3c34" />
      <path d="M 450 380 Q 560 370 690 400 L 690 540 L 300 540 Z" fill="#4a6a5a" />
      <rect x={462} y={360} width={26} height={40} rx={4} fill="#e8fff2" />
      <circle cx={474} cy={370} r={60} fill="#e8fff2" opacity={0.18} />
      {/* the figure beside the bed */}
      <g opacity={figure}>
        <g transform="translate(250 300)">
          <ellipse cx={0} cy={-150} rx={30} ry={36} fill="#0c1410" />
          <path d="M -40 -112 Q 0 -126 40 -112 L 50 160 L -50 160 Z" fill="#0c1410" />
          <g transform={`translate(34 -100) rotate(${waveA})`}>
            <rect x={-10} y={0} width={20} height={120} rx={10} fill="#0c1410" />
          </g>
          <rect x={-44} y={-100} width={18} height={130} rx={9} fill="#0c1410" />
          <circle cx={-10} cy={-156} r={4} fill={NV_HI} opacity={0.9} />
          <circle cx={10} cy={-156} r={4} fill={NV_HI} opacity={0.9} />
        </g>
      </g>
      <Grain f={f} w={872} h={620} />
    </svg>
  );
};

const Lock: React.FC<{ f: number }> = ({ f }) => (
  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #2fb58c 0%, #17603e 55%, #0a2018 100%)', padding: '120px 40px', textAlign: 'center' }}>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 170, color: '#ffffff', letterSpacing: -4 }}>3:12</div>
    <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 34, color: '#e0fff0' }}>Tuesday, December 1</div>
    <div style={{ marginTop: 100, padding: '24px 26px', borderRadius: 34, background: 'rgba(255,255,255,0.22)', textAlign: 'left', transform: `scale(${1 + 0.02 * Math.sin(f * 0.2)})` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: '#e6fff3' }}>
        <span>🔔 HOMECAM</span><span>now</span>
      </div>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: '#ffffff', marginTop: 8 }}>Motion at Front Door</div>
      <div style={{ marginTop: 14, height: 300, borderRadius: 18, overflow: 'hidden' }}><Porch f={f} /></div>
    </div>
  </div>
);

const DeviceList: React.FC<{ f: number; newOp: number; hi: number }> = ({ f, newOp, hi }) => (
  <div style={{ position: 'absolute', inset: 0, background: '#0d0f14', padding: '70px 34px' }}>
    <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 52, color: '#e6e9ee' }}>My cameras</div>
    {[
      { n: 'Front Door', s: 'motion 3:12 AM' },
      { n: 'Back Door', s: 'motion 3:12 AM' },
    ].map((d) => (
      <div key={d.n} style={{ marginTop: 26, padding: '26px 28px', borderRadius: 24, background: '#1a1e26', display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontSize: 38, color: '#e6e9ee' }}>
        <span>📷 {d.n}</span><span style={{ color: MUTED, fontSize: 30 }}>{d.s}</span>
      </div>
    ))}
    <div style={{ marginTop: 26, padding: '26px 28px', borderRadius: 24, background: hi > 0.5 ? '#3a1418' : '#1a1e26', border: `4px solid ${RED}`, opacity: newOp, display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 38, color: '#ffffff', transform: `scale(${1 + 0.03 * hi * Math.sin(f * 0.3)})` }}>
      <span>📷 Bedroom Cam</span><span style={{ color: RED, fontSize: 30 }}>NEW · motion</span>
    </div>
  </div>
);

// =============================================================================
const Tale17BedroomCam: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const lockOp = Math.max(1 - prog(f, F(0.8), F(1.2)), prog(f, F(61.2), F(61.8)));
  const banner = prog(f, F(13.6), F(13.9)) * (1 - prog(f, F(16.9), F(17.2)));
  const newOp = prog(f, F(17.1), F(17.4));
  const info = prog(f, F(33.1), F(33.4));
  const byMe = prog(f, F(37.7), F(38.0));
  const lightOn = prog(f, F(42.6), F(42.8)) * (1 - prog(f, F(46.9), F(47.1)));
  const figure = EASE(prog(f, F(50.8), F(52.2)));
  const wave = prog(f, F(58.6), F(59.4));
  const zoom = 1 + 0.25 * EASE(prog(f, F(50.1), F(60.8)));
  const flicker = t > 59.3 && t < 60.6 ? (Math.sin(f * 2.3) > 0.5 ? 0.2 : 0) : 0;
  const glow = 0.85 + 0.15 * Math.sin(f * 0.1);

  const roomOp = win(f, S.room);
  const feedBox = (content: React.ReactNode, name: string, base: number) => (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 120, height: 680, overflow: 'hidden', background: '#000' }}>
      {content}
      <LiveBar name={name} f={f} base={base} />
    </div>
  );

  return (
    <AbsoluteFill style={{ background: '#040607' }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(80,200,150,${0.3 * glow * (1 - roomOp)}) 0%, rgba(0,0,0,0) 65%)` }} />

      {/* the real room (when I look up from the phone) */}
      <AbsoluteFill style={{ opacity: roomOp }}>
        <svg width={1080} height={1920}>
          <rect width={1080} height={1920} fill={lightOn > 0.5 ? '#d8c8a8' : '#181a26'} />
          <path d="M 0 0 L 540 520 L 1080 0 Z" fill={lightOn > 0.5 ? '#efe2c6' : '#20222e'} />
          <path d="M 540 520 L 540 1920" stroke={lightOn > 0.5 ? '#b8a888' : '#2e3040'} strokeWidth={8} />
          <path d="M 0 0 L 540 520 L 1080 0" stroke={lightOn > 0.5 ? '#b8a888' : '#2e3040'} strokeWidth={8} fill="none" />
          {lightOn > 0.5 ? <circle cx={540} cy={120} r={50} fill="#fff8e0" /> : null}
        </svg>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: lightOn > 0.5 ? '#2a2018' : '#c8c8d0', opacity: prog(f, F(41.3), F(41.6)) }}>
          {lightOn > 0.5 ? 'empty.' : t < 42.6 ? 'nothing.' : ''}
        </div>
      </AbsoluteFill>

      {/* the phone */}
      <div style={{ position: 'absolute', left: 90, right: 90, top: 70, height: 1360, borderRadius: 80, border: '14px solid #1c1f26', overflow: 'hidden', background: '#0d0f14', boxShadow: '0 0 140px rgba(60,200,140,0.4)', opacity: 1 - roomOp }}>
        {/* app header */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 120, background: '#12151c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#e6e9ee' }}>HomeCam</div>

        <div style={{ position: 'absolute', inset: 0, opacity: win(f, S.front) }}>{feedBox(<Porch f={f} />, 'Front Door', 41)}</div>
        <div style={{ position: 'absolute', inset: 0, opacity: win(f, S.back) }}>{feedBox(<Yard f={f} />, 'Back Door', 49)}</div>
        <div style={{ position: 'absolute', inset: 0, opacity: win(f, S.notif) }}>
          <DeviceList f={f} newOp={newOp} hi={prog(f, F(18.2), F(18.4))} />
        </div>
        <div style={{ position: 'absolute', inset: 0, opacity: win(f, S.feed1) }}>
          {feedBox(<Bedroom f={f} />, 'Bedroom Cam', 74)}
          <div style={{ position: 'absolute', left: 30, right: 30, top: 840, opacity: info }}>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 46, color: '#e6e9ee' }}>Bedroom Cam</div>
            <div style={{ marginTop: 10, fontFamily: FONT_MONO, fontSize: 32, color: MUTED }}>Added · 2:58 AM</div>
            <div style={{ marginTop: 10, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 36, color: byMe > 0.5 ? RED : MUTED, padding: '10px 14px', borderRadius: 10, background: byMe > 0.5 ? '#3a1418' : 'transparent', display: 'inline-block' }}>Added by: You</div>
          </div>
        </div>
        <div style={{ position: 'absolute', inset: 0, opacity: win(f, S.feed2) }}>
          {feedBox(<div style={{ width: '100%', height: '100%', transform: `scale(${zoom})`, transformOrigin: '35% 50%' }}><Bedroom f={f} figure={figure} wave={wave} /></div>, 'Bedroom Cam', 74)}
          <div style={{ position: 'absolute', left: 30, right: 30, top: 860, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED, opacity: prog(f, F(53.1), F(53.4)), textAlign: 'center' }}>right next to me.</div>
        </div>

        {/* banner notification */}
        {banner > 0.01 ? (
          <div style={{ position: 'absolute', left: 20, right: 20, top: 20 + (1 - banner) * -200, padding: '22px 26px', borderRadius: 30, background: 'rgba(40,44,52,0.96)', border: `3px solid ${RED}`, fontFamily: FONT_BODY, color: '#fff' }}>
            <div style={{ fontWeight: 700, fontSize: 26, color: '#c8ccd6' }}>🔔 HOMECAM · now</div>
            <div style={{ fontWeight: 700, fontSize: 40, marginTop: 6 }}>Motion detected: Bedroom Cam</div>
          </div>
        ) : null}

        <div style={{ position: 'absolute', inset: 0, background: '#ff0000', opacity: flicker }} />
        <div style={{ position: 'absolute', inset: 0, opacity: lockOp }}>
          <Lock f={f} />
        </div>
      </div>

      <Sequence from={F(20.5)} durationInFrames={F(5.4)}>
        <PauseCard title="PAUSE" subtitle="there's a camera in your bedroom. do you open the feed?" durSec={5.4} accent={RED} y={1100} />
      </Sequence>

      <Captions lines={VO} y={1560} accent={RED} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit Tale
      </div>
    </AbsoluteFill>
  );
};

export default Tale17BedroomCam;
