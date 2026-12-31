import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #23: "Delivered" (ORIGINAL phone horror)
// Retention rules v2: bright lock-screen delivery alert as frame 0, danger in line 1, pause at 19.9s, 64.9s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale23Delivered',
  durationInSeconds: 64.9,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const RED = '#ff4a5a';
const MUTED = '#8b96a5';
const ORANGE = '#ff8a2a';

const win = (f: number, a: number, b: number, fade = 6) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// proof photo 1: the front door, seen from INSIDE the hallway
const HallPhoto: React.FC<{ f: number; mark?: number }> = ({ f, mark = 0 }) => (
  <svg width="100%" height="100%" viewBox="0 0 800 560">
    <rect width={800} height={560} fill="#3a342e" />
    <path d="M 0 0 L 260 140 L 260 470 L 0 560 Z" fill="#4a423a" />
    <path d="M 800 0 L 540 140 L 540 470 L 800 560 Z" fill="#4a423a" />
    <path d="M 0 560 L 260 470 L 540 470 L 800 560 Z" fill="#2a241e" />
    <rect x={300} y={160} width={200} height={310} fill="#6a5040" />
    <rect x={350} y={190} width={100} height={70} fill="#1a2232" />
    <circle cx={470} cy={330} r={9} fill="#d4b070" />
    {[60, 110].map((x) => <rect key={x} x={x} y={200} width={14} height={60} fill="#2a241e" />)}
    <rect width={800} height={560} fill="#ffe6b0" opacity={0.08} />
    {Array.from({ length: 50 }, (_, i) => <rect key={i} x={(i * 173 + f * 13) % 800} y={(i * 97 + f * 7) % 560} width={3} height={3} fill="#fff" opacity={0.07} />)}
    {mark > 0.01 ? <rect x={8} y={8} width={784} height={544} fill="none" stroke={RED} strokeWidth={10} opacity={mark} /> : null}
  </svg>
);

// proof photo 2: my bed, from the bedroom doorway
const BedPhoto: React.FC<{ f: number }> = ({ f }) => (
  <svg width="100%" height="100%" viewBox="0 0 800 560">
    <rect width={800} height={560} fill="#22202a" />
    <rect x={40} y={40} width={30} height={520} fill="#4a3a2e" />
    <rect x={730} y={40} width={30} height={520} fill="#4a3a2e" />
    <rect x={540} y={110} width={150} height={190} fill="#2a3048" />
    <path d="M 170 470 L 250 300 L 620 300 L 620 470 Z" fill="#5a5068" />
    <ellipse cx={330} cy={320} rx={70} ry={28} fill="#d8d0c4" />
    <path d="M 290 340 Q 480 320 620 350 L 620 460 L 220 460 Z" fill="#6a6078" />
    {Array.from({ length: 50 }, (_, i) => <rect key={i} x={(i * 173 + f * 13) % 800} y={(i * 97 + f * 7) % 560} width={3} height={3} fill="#fff" opacity={0.07} />)}
  </svg>
);

const OrderCard: React.FC<{ f: number; where: string; photo: React.ReactNode; stamp: string; stampColor?: string }> = ({ where, photo, stamp, stampColor = '#ffb020' }) => (
  <div style={{ margin: '0 28px', borderRadius: 30, background: '#1a1e26', overflow: 'hidden' }}>
    <div style={{ padding: '24px 28px 10px' }}>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 46, color: '#3ad27a' }}>✓ Delivered</div>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 36, color: '#e6e9ee' }}>{where}</div>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: stampColor }}>{stamp}</div>
    </div>
    <div style={{ height: 560, position: 'relative' }}>{photo}</div>
    <div style={{ padding: '16px 28px', fontFamily: FONT_MONO, fontSize: 26, color: MUTED }}>Proof of delivery · photo by driver</div>
  </div>
);

// =============================================================================
const Tale23Delivered: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const lockOp = Math.max(1 - prog(f, F(6.4), F(6.9)), prog(f, F(60.3), F(60.9)));
  const glow = 0.85 + 0.15 * Math.sin(f * 0.1);
  const mark = prog(f, F(16.3), F(16.6));
  const doorPOV = win(f, 26.6, 38.2);
  const boxOpen = EASE(prog(f, F(33.2), F(33.8)));
  const hallPOV = win(f, 49.4, 55.5);
  const doorGap = EASE(prog(f, F(51.6), F(54.0)));
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.4);
  const flicker = t > 57.8 && t < 59.6 ? (Math.sin(f * 2.3) > 0.5 ? 0.22 : 0) : 0;
  const phoneOp = 1 - Math.max(doorPOV, hallPOV);

  return (
    <AbsoluteFill style={{ background: '#05060a' }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(255,140,40,${0.3 * glow * phoneOp}) 0%, rgba(0,0,0,0) 65%)` }} />

      {/* POV: the front door, the box, the key */}
      <AbsoluteFill style={{ opacity: doorPOV }}>
        <svg width={1080} height={1920}>
          <rect width={1080} height={1920} fill="#141820" />
          <rect x={240} y={280} width={600} height={1000} fill="#0a0e18" />
          <rect x={240} y={280} width={600} height={1000} fill="#2a3450" opacity={0.6} />
          <rect x={150} y={1280} width={780} height={60} fill="#2a2420" />
          <rect x={300} y={1250} width={480} height={40} fill="#4a3e2e" />
          {/* the box */}
          <g transform="translate(540 1200)">
            <rect x={-130} y={-110} width={260} height={110} fill="#b0844a" />
            <rect x={-130} y={-110} width={260} height={20} fill="#9a7038" />
            <g transform={`translate(-130 -110) rotate(${-110 * boxOpen})`}><rect x={0} y={-6} width={260} height={16} fill="#c8985a" /></g>
            <g opacity={boxOpen}>
              <rect x={-40} y={-150} width={70} height={18} rx={4} fill="#c8c8d0" />
              <circle cx={-50} cy={-141} r={22} fill="none" stroke="#c8c8d0" strokeWidth={8} />
            </g>
          </g>
        </svg>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 320, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee', opacity: prog(f, F(29.8), F(30.2)) * (1 - boxOpen) }}>no label. no name.</div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 320, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: boxOpen }}>my spare key.</div>
      </AbsoluteFill>

      {/* POV: the hallway, my bedroom door behind me */}
      <AbsoluteFill style={{ opacity: hallPOV }}>
        <svg width={1080} height={1920}>
          <rect width={1080} height={1920} fill="#14121a" />
          <path d="M 0 0 L 300 300 L 300 1260 L 0 1560 Z" fill="#1c1a24" />
          <path d="M 1080 0 L 780 300 L 780 1260 L 1080 1560 Z" fill="#1c1a24" />
          <rect x={360} y={360} width={360} height={900} fill="#3a3040" />
          <rect x={360} y={360} width={360 * doorGap * 0.45} height={900} fill="#030305" />
          <circle cx={360 + 160 * doorGap * 0.45} cy={760} r={4} fill="#c8c8d0" opacity={doorGap > 0.6 ? 0.8 : 0} />
          <circle cx={360 + 176 * doorGap * 0.45} cy={760} r={4} fill="#c8c8d0" opacity={doorGap > 0.6 ? 0.8 : 0} />
        </svg>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: prog(f, F(53.4), F(53.8)) }}>it's open.</div>
      </AbsoluteFill>

      {/* the phone */}
      <div style={{ position: 'absolute', left: 90, right: 90, top: 70, height: 1360, borderRadius: 80, border: '14px solid #1c1f26', overflow: 'hidden', background: '#0d0f14', boxShadow: '0 0 140px rgba(255,140,40,0.35)', opacity: phoneOp }}>
        <div style={{ height: 120, background: '#12151c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_BODY, fontWeight: 800, fontSize: 40, color: ORANGE }}>📦 Parcel</div>

        <div style={{ position: 'absolute', left: 0, right: 0, top: 160, opacity: win(f, 6.9, 26.6) }}>
          <OrderCard f={f} where="Left at front door" stamp="11:40 PM · you didn't order this" photo={<HallPhoto f={f} mark={mark} />} />
          <div style={{ marginTop: 26, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED, opacity: mark }}>taken from INSIDE</div>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 160, opacity: win(f, 38.2, 49.4) }}>
          <OrderCard f={f} where="Left in bedroom" stamp={t > 48.1 ? 'NOW' : '11:52 PM'} stampColor={t > 48.1 ? RED : '#ffb020'} photo={<BedPhoto f={f} />} />
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 160, opacity: win(f, 55.5, 60.4) }}>
          <div style={{ margin: '0 28px', borderRadius: 30, background: '#1a1e26', padding: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>DRIVER LOCATION</div>
            <svg width="100%" height={520} viewBox="0 0 800 520">
              <rect width={800} height={520} fill="#1f2630" />
              {[0, 1, 2, 3].map((i) => <line key={`h${i}`} x1={0} y1={80 + i * 130} x2={800} y2={80 + i * 130} stroke="#2c3542" strokeWidth={18} />)}
              {[0, 1, 2, 3].map((i) => <line key={`v${i}`} x1={100 + i * 200} y1={0} x2={100 + i * 200} y2={520} stroke="#2c3542" strokeWidth={18} />)}
              <rect x={340} y={200} width={120} height={100} fill="#3a4454" />
              <text x={400} y={262} textAnchor="middle" fontSize={50}>🏠</text>
              <circle cx={400} cy={250} r={60 + 40 * pulse} fill={RED} opacity={0.25} />
              <circle cx={400} cy={250} r={20} fill={RED} />
            </svg>
            <div style={{ marginTop: 20, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 48, color: RED, opacity: prog(f, F(57.7), F(58.1)) }}>Your driver is still on site.</div>
          </div>
        </div>

        <div style={{ position: 'absolute', inset: 0, background: '#ff0000', opacity: flicker }} />

        {/* lock screen: frame 0 and loop */}
        <div style={{ position: 'absolute', inset: 0, opacity: lockOp, background: 'linear-gradient(180deg, #ffa040 0%, #e05a1a 55%, #3a1408 100%)', padding: '120px 40px', textAlign: 'center' }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 170, color: '#ffffff', letterSpacing: -4 }}>11:40</div>
          <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 34, color: '#fff0e0' }}>Friday, December 4</div>
          <div style={{ marginTop: 90, padding: '24px 26px', borderRadius: 34, background: 'rgba(255,255,255,0.24)', textAlign: 'left', transform: `scale(${1 + 0.02 * Math.sin(f * 0.2)})` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: '#fff4e8' }}>
              <span>📦 PARCEL</span><span>now</span>
            </div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: '#ffffff', marginTop: 8 }}>Delivered · Left at front door</div>
            <div style={{ marginTop: 14, height: 300, borderRadius: 18, overflow: 'hidden' }}><HallPhoto f={f} /></div>
          </div>
        </div>
      </div>

      <Sequence from={F(19.94)} durationInFrames={F(5.6)}>
        <PauseCard title="PAUSE" subtitle="the delivery photo was taken inside your home. open the door?" durSec={5.6} accent={RED} y={1100} />
      </Sequence>

      <Captions lines={VO} y={1560} accent={RED} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit Tale
      </div>
    </AbsoluteFill>
  );
};

export default Tale23Delivered;
