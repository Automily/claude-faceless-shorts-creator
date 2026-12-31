import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #14: "Shared Location" (ORIGINAL text-message horror)
// Retention rules v2: bright lock-screen notification as frame 0, danger in line 1, pause at 18s, 64.6s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale14SharedLocation',
  durationInSeconds: 64.6,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const RED = '#ff4a5a';
const GREEN = '#34c759';
const BLUE = '#2f7cf6';
const MUTED = '#8b96a5';
const NEWNUM = '+1 (555) 014-8820';

type Msg = { at: number; who: 'me' | 'jess' | 'new'; t: string };
const MSGS: Msg[] = [
  { at: 9.35, who: 'me', t: "you're home??" },
  { at: 10.45, who: 'jess', t: "no?? i'm at my mom's. why" },
  { at: 24.9, who: 'new', t: "it's me. jess" },
  { at: 26.05, who: 'new', t: 'my phone got stolen yesterday. on my mom\'s ipad' },
  { at: 38.5, who: 'jess', t: "open up. it's me" },
  { at: 42.2, who: 'new', t: "that's not me. DON'T open it" },
];
const TYPING = [9.9, 23.6, 37.4, 41.2];

// floorplan (inside the phone's map panel, 872 × 640)
const ME = { x: 650, y: 530 };
const PATH: { t: number; x: number; y: number }[] = [
  { t: 0, x: 210, y: 190 },
  { t: 14.5, x: 210, y: 190 },
  { t: 15.5, x: 210, y: 368 },
  { t: 17.0, x: 420, y: 368 },
  { t: 34.0, x: 420, y: 368 },
  { t: 35.2, x: 560, y: 392 },
  { t: 49.3, x: 560, y: 392 },
  { t: 50.2, x: 560, y: 450 },
  { t: 51.0, x: ME.x, y: ME.y },
];
const jessAt = (t: number) => {
  for (let i = 0; i < PATH.length - 1; i++) {
    const a = PATH[i];
    const b = PATH[i + 1];
    if (t < b.t) {
      const k = EASE(Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t))));
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
    }
  }
  return { x: ME.x, y: ME.y };
};

const Lock: React.FC<{ f: number }> = ({ f }) => (
  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #3a6ad8 0%, #1c2a6a 55%, #0e1230 100%)', padding: '120px 40px', textAlign: 'center' }}>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 170, color: '#ffffff', letterSpacing: -4 }}>2:41</div>
    <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 34, color: '#dfe6ff' }}>Monday, November 30</div>
    <div style={{ marginTop: 110, padding: '28px 30px', borderRadius: 34, background: 'rgba(255,255,255,0.22)', textAlign: 'left', transform: `scale(${1 + 0.02 * Math.sin(f * 0.2)})` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: '#e6ecff' }}>
        <span>📍 FIND MY</span><span>now</span>
      </div>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#ffffff', marginTop: 8 }}>Jess shared her location</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 40, color: '#ffffff' }}>
        Jess is at <b style={{ color: '#ffd0d4' }}>Home</b> · 46 ft away
      </div>
    </div>
    <div style={{ marginTop: 40, fontFamily: FONT_BODY, fontSize: 32, color: '#dfe6ff', opacity: 0.85 }}>Jess left for her mom's on Friday.</div>
  </div>
);

const MapPanel: React.FC<{ t: number; f: number; locked: number; shake: number }> = ({ t, f, locked, shake }) => {
  const j = jessAt(t);
  const dist = Math.round(Math.hypot(j.x - ME.x, j.y - ME.y) / 12);
  const pulse = 1 + 0.25 * Math.abs(Math.sin(f * 0.15));
  const room = (x: number, y: number, w: number, h: number, label: string) => (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#1b2130" stroke="#3a4458" strokeWidth={6} />
      <text x={x + 18} y={y + 40} fill={MUTED} fontFamily={FONT_MONO} fontWeight={700} fontSize={26}>{label}</text>
    </g>
  );
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 760, background: '#121722', transform: `translate(${shake}px, 0)` }}>
      <svg width={872} height={640} style={{ position: 'absolute', top: 30 }}>
        {room(40, 50, 360, 260, 'KITCHEN')}
        {room(470, 50, 360, 260, "JESS'S ROOM")}
        <rect x={40} y={330} width={790} height={80} fill="#171c28" stroke="#3a4458" strokeWidth={6} />
        <text x={60} y={380} fill="#4a5468" fontFamily={FONT_MONO} fontWeight={700} fontSize={24}>HALLWAY</text>
        {room(40, 430, 340, 190, 'BATH')}
        {room(450, 430, 380, 190, 'MY ROOM')}
        {/* my door */}
        <rect x={520} y={420} width={80} height={20} fill={locked > 0.5 ? '#ffcc33' : '#5a6478'} />
        {locked > 0.5 ? <text x={610} y={444} fontSize={34}>🔒</text> : null}
        {/* bed */}
        <rect x={590} y={490} width={200} height={110} rx={10} fill="#2a3246" />
        {/* me */}
        <circle cx={ME.x} cy={ME.y} r={26 * pulse} fill={BLUE} opacity={0.25} />
        <circle cx={ME.x} cy={ME.y} r={20} fill={BLUE} stroke="#fff" strokeWidth={5} />
        {/* jess */}
        <circle cx={j.x} cy={j.y} r={34 * pulse} fill={GREEN} opacity={0.25} />
        <circle cx={j.x} cy={j.y} r={28} fill={GREEN} stroke="#fff" strokeWidth={5} />
        <text x={j.x} y={j.y + 10} textAnchor="middle" fill="#fff" fontFamily={FONT_BODY} fontWeight={800} fontSize={28}>J</text>
      </svg>
      <div style={{ position: 'absolute', left: 30, right: 30, bottom: 18, display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 34 }}>
        <span style={{ color: GREEN }}>● Jess</span>
        <span style={{ color: dist < 3 ? RED : '#e6e9ee' }}>{dist < 1 ? 'with you' : `${dist} ft away`}</span>
      </div>
    </div>
  );
};

const Chat: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const shown = MSGS.filter((m) => t >= m.at).slice(-3);
  const typing = TYPING.some((x) => t >= x && t < x + 0.9);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 760, bottom: 0, background: '#0d0f14', padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 14 }}>
      <div style={{ alignSelf: 'center', fontFamily: FONT_MONO, fontSize: 24, color: '#6b7280', marginBottom: 'auto', paddingTop: 10, opacity: shown.length < 3 ? 1 : 0 }}>Jess is sharing her location with you · 2:41 AM</div>
      {shown.map((m) => {
        const k = prog(f, F(m.at), F(m.at) + 6);
        const me = m.who === 'me';
        return (
          <div key={m.at} style={{ alignSelf: me ? 'flex-end' : 'flex-start', maxWidth: '84%', opacity: k, transform: `translateY(${(1 - k) * 30}px)` }}>
            {!me ? <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: m.who === 'new' ? '#ffb020' : GREEN, margin: '0 0 4px 16px' }}>{m.who === 'new' ? NEWNUM : 'Jess'}</div> : null}
            <div style={{ padding: '18px 28px', borderRadius: 34, background: me ? BLUE : '#262a33', color: '#fff', fontFamily: FONT_BODY, fontSize: 40, lineHeight: 1.22 }}>{m.t}</div>
          </div>
        );
      })}
      {typing ? (
        <div style={{ alignSelf: 'flex-start', padding: '22px 28px', borderRadius: 34, background: '#262a33', display: 'flex', gap: 12 }}>
          {[0, 1, 2].map((k) => <div key={k} style={{ width: 16, height: 16, borderRadius: 8, background: MUTED, opacity: (f + k * 5) % 15 < 8 ? 1 : 0.35 }} />)}
        </div>
      ) : null}
    </div>
  );
};

// =============================================================================
const Tale14SharedLocation: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const lockOp = Math.max(1 - prog(f, F(0.5), F(1.0)), prog(f, F(58.6), F(59.2)));
  const locked = prog(f, F(32.0), F(32.3));
  const knockShake = t > 34.9 && t < 35.6 ? Math.sin(f * 2.2) * 6 : 0;
  const under = prog(f, F(56.9), F(57.3));
  const shake = t > 56.9 && t < 58.6 ? Math.sin(f * 2.7) * 16 * (1 - prog(f, F(57.6), F(58.6))) : knockShake;
  const flicker = t > 56.9 && t < 58.4 ? (Math.sin(f * 2.3) > 0.5 ? 0.22 : 0) : 0;
  const glow = 0.85 + 0.15 * Math.sin(f * 0.1);

  return (
    <AbsoluteFill style={{ background: '#05060c' }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(90,130,240,${0.35 * glow}) 0%, rgba(0,0,0,0) 65%)` }} />

      {/* the phone */}
      <div style={{ position: 'absolute', left: 90, right: 90, top: 70, height: 1360, borderRadius: 80, border: '14px solid #1c1f26', overflow: 'hidden', background: '#0d0f14', boxShadow: '0 0 140px rgba(80,120,240,0.45)' }}>
        <MapPanel t={t} f={f} locked={locked} shake={shake} />
        <Chat t={t} f={f} />
        {under > 0.01 ? (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: under * (1 - prog(f, F(58.3), F(58.6))), textShadow: '0 4px 20px #000' }}>
            under the bed.
          </div>
        ) : null}
        <div style={{ position: 'absolute', inset: 0, background: '#ff0000', opacity: flicker }} />
        <div style={{ position: 'absolute', inset: 0, opacity: lockOp }}>
          <Lock f={f} />
        </div>
      </div>

      <Sequence from={F(18.15)} durationInFrames={F(4.4)}>
        <PauseCard title="PAUSE" subtitle="the dot is in your hallway. do you open the door?" durSec={4.4} accent={RED} y={1100} />
      </Sequence>

      <Captions lines={VO} y={1560} accent={RED} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit Tale
      </div>
    </AbsoluteFill>
  );
};

export default Tale14SharedLocation;
