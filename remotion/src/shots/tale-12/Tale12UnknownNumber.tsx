import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #12: "Unknown Number" (ORIGINAL text-message horror)
// Retention rules v2: bright phone glow as frame 0, danger in line 1, pause at 17s, 61.5s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale12UnknownNumber',
  durationInSeconds: 61.5,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const RED = '#ff4a5a';
const MUTED = '#8b96a5';
const MYNUM = '(555) 013-0307';

type Msg = { at: number; me: boolean; t: string };
const MSGS: Msg[] = [
  { at: 4.0, me: false, t: 'are you home?' },
  { at: 6.3, me: true, t: 'who is this?' },
  { at: 9.8, me: false, t: "i'm outside your door" },
  { at: 15.0, me: true, t: "there's no one there" },
  { at: 23.0, me: true, t: "i'm calling the police" },
  { at: 25.3, me: false, t: "don't. they'll take too long." },
  { at: 28.6, me: false, t: 'look at your photos' },
  { at: 41.8, me: false, t: "i'm not outside anymore" },
];
const TYPING = [3.0, 8.9, 24.4, 27.8, 40.9];

const S = {
  chat: [0.5, 30.6],
  peep: [12.4, 14.9],
  photos: [30.6, 40.7],
  chat2: [40.7, 45.0],
  behind: [45.0, 49.6],
  number: [49.6, 55.4],
} as const;
const inWin = (t: number, [a, b]: readonly [number, number]) => t >= a && t < b;
const win = (f: number, [a, b]: readonly [number, number], fade = 6) =>
  Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// =============================================================================
const LockScreen: React.FC<{ f: number }> = ({ f }) => (
  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #1a2240, #0a0c18)', padding: '120px 40px', textAlign: 'center' }}>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 170, color: '#e6e9ee', letterSpacing: -4 }}>3:07</div>
    <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 34, color: '#b8c0d0' }}>Sunday, November 29</div>
    <div style={{ marginTop: 120, padding: '28px 30px', borderRadius: 34, background: 'rgba(255,255,255,0.14)', textAlign: 'left', transform: `scale(${1 + 0.02 * Math.sin(f * 0.2)})` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: '#cfd6e4' }}>
        <span>💬 MESSAGES</span><span>now</span>
      </div>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#ffffff', marginTop: 8 }}>Unknown Number</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 40, color: '#e6e9ee' }}>are you home?</div>
    </div>
  </div>
);

const Chat: React.FC<{ t: number; f: number; header: string; headerRed?: number }> = ({ t, f, header, headerRed = 0 }) => {
  const shown = MSGS.filter((m) => t >= m.at);
  const typing = TYPING.some((x) => t >= x && t < x + 0.9);
  const last = shown.slice(-6);
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#0d0f14' }}>
      <div style={{ padding: '60px 30px 24px', borderBottom: '2px solid #1c1f26', textAlign: 'center', background: '#12151c' }}>
        <div style={{ width: 110, height: 110, borderRadius: 55, background: headerRed > 0.5 ? '#3a1418' : '#2a2d36', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontSize: 54, color: headerRed > 0.5 ? RED : MUTED }}>{headerRed > 0.5 ? '!' : '?'}</div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: headerRed > 0.5 ? RED : '#e6e9ee', marginTop: 12 }}>{header}</div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 26, color: '#6b7280' }}>Today 3:07 AM</div>
      </div>
      <div style={{ padding: 34, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {last.map((m, i) => {
          const k = prog(f, F(m.at), F(m.at) + 6);
          return (
            <div key={m.at} style={{ alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: '80%', padding: '22px 30px', borderRadius: 38, background: m.me ? '#2f7cf6' : '#262a33', color: '#fff', fontFamily: FONT_BODY, fontSize: 44, lineHeight: 1.25, opacity: k, transform: `translateY(${(1 - k) * 30}px) scale(${0.9 + 0.1 * k})` }}>
              {m.t}
            </div>
          );
        })}
        {typing ? (
          <div style={{ alignSelf: 'flex-start', padding: '24px 30px', borderRadius: 38, background: '#262a33', display: 'flex', gap: 12 }}>
            {[0, 1, 2].map((k) => <div key={k} style={{ width: 18, height: 18, borderRadius: 9, background: MUTED, opacity: (f + k * 5) % 15 < 8 ? 1 : 0.35 }} />)}
          </div>
        ) : null}
      </div>
    </div>
  );
};

const Peephole: React.FC<{ f: number }> = ({ f }) => (
  <div style={{ position: 'absolute', inset: 0, background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ width: 760, height: 760, borderRadius: 380, overflow: 'hidden', position: 'relative', background: 'radial-gradient(circle, #8a7a5a 0%, #3a3024 60%, #0a0806 100%)', boxShadow: 'inset 0 0 120px #000' }}>
      {/* the empty hallway, fisheyed */}
      <div style={{ position: 'absolute', left: 230, right: 230, top: 160, bottom: 120, background: '#5a4a34', borderRadius: '50% 50% 10% 10%' }} />
      <div style={{ position: 'absolute', left: 330, right: 330, top: 260, bottom: 160, background: '#2a2018' }} />
      <div style={{ position: 'absolute', left: 365, top: 120, width: 30, height: 30, borderRadius: 15, background: '#ffe9a0', opacity: 0.6 + 0.4 * Math.sin(f * 0.7) }} />
    </div>
  </div>
);

const Photos: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const open = EASE(prog(f, F(33.3), F(33.9)));
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#0d0f14', padding: '60px 26px' }}>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 52, color: '#e6e9ee' }}>Recents</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 24, opacity: 1 - open }}>
        {Array.from({ length: 9 }, (_, i) => (
          <div key={i} style={{ height: 240, background: i === 0 ? '#1a1820' : ['#3a5a7a', '#6a4a3a', '#4a6a3a', '#7a6a4a', '#5a3a5a'][i % 5], position: 'relative', outline: i === 0 ? `6px solid ${RED}` : 'none', outlineOffset: -6 }}>
            {i === 0 ? <div style={{ position: 'absolute', right: 10, bottom: 8, fontFamily: FONT_MONO, fontSize: 22, color: RED }}>11 min ago</div> : null}
          </div>
        ))}
      </div>
      {open > 0.01 ? (
        <div style={{ position: 'absolute', left: 26, right: 26, top: 200, height: 1100, opacity: open, background: '#141218', overflow: 'hidden', filter: 'contrast(1.1) brightness(0.9)' }}>
          {/* the photo: a dark bedroom from the corner, someone asleep */}
          <svg width="100%" height="100%" viewBox="0 0 1028 1100">
            <rect width="1028" height="1100" fill="#16141c" />
            <path d="M 0 0 L 400 320 L 1028 320 L 1028 0 Z" fill="#1c1a24" />
            <rect x="620" y="120" width="220" height="180" fill="#2a3048" opacity="0.7" />
            <path d="M 120 1100 L 300 620 L 1028 620 L 1028 1100 Z" fill="#221e28" />
            {/* bed */}
            <path d="M 260 860 L 420 640 L 980 640 L 980 860 Z" fill="#3a3448" />
            <ellipse cx="520" cy="680" rx="80" ry="44" fill="#d8d0c4" opacity="0.8" />
            <path d="M 470 700 Q 700 660 960 700 L 960 840 L 330 840 Z" fill="#4a4258" />
            <circle cx="540" cy="680" r="34" fill="#2a2420" />
            {/* grain */}
            {Array.from({ length: 60 }, (_, i) => <rect key={i} x={(i * 173 + f * 13) % 1028} y={(i * 97 + f * 7) % 1100} width="3" height="3" fill="#ffffff" opacity="0.08" />)}
          </svg>
          <div style={{ position: 'absolute', left: 20, top: 20, fontFamily: FONT_MONO, fontSize: 28, color: RED }}>Today · 2:56 AM</div>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#ffffff', opacity: prog(f, F(37.6), F(38.0)), textShadow: '0 4px 20px #000' }}>I live alone.</div>
        </div>
      ) : null}
    </div>
  );
};

// =============================================================================
const Tale12UnknownNumber: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const loopBack = prog(f, F(60.0), F(61.3));
  const lockOp = Math.max(1 - prog(f, F(0.5), F(1.0)), prog(f, F(55.4), F(55.9)));
  const phoneGlow = 0.85 + 0.15 * Math.sin(f * 0.1);
  const behindLight = prog(f, F(47.2), F(47.6));
  const numberReveal = prog(f, F(53.1), F(53.5));
  const flicker = t > 53.1 && t < 55.4 ? (Math.sin(f * 2.3) > 0.6 ? 0.25 : 0) : 0;

  // the phone fills most of the frame; the room around it is dark
  return (
    <AbsoluteFill style={{ background: '#030306' }}>
      {/* the room: your face lit by the screen, and later, the light behind you */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 55%, rgba(120,150,220,${0.18 * phoneGlow}) 0%, rgba(0,0,0,0) 60%)` }} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 88% 22%, rgba(220,230,255,${0.55 * behindLight * win(f, S.behind)}) 0%, rgba(0,0,0,0) 22%)` }} />

      {/* the phone */}
      <div style={{ position: 'absolute', left: 90, right: 90, top: 70, height: 1360, borderRadius: 80, border: '14px solid #1c1f26', overflow: 'hidden', background: '#0d0f14', boxShadow: '0 0 120px rgba(80,120,220,0.35)', transform: inWin(t, S.behind) ? `translateX(${-60 * behindLight}px) rotate(${-3 * behindLight}deg)` : 'none' }}>
        {/* chat */}
        <div style={{ position: 'absolute', inset: 0, opacity: Math.max(win(f, S.chat), win(f, S.chat2), win(f, S.behind), win(f, S.number)) }}>
          <Chat t={t} f={f} header={numberReveal > 0.5 ? MYNUM : 'Unknown Number'} headerRed={numberReveal} />
          {numberReveal > 0.01 ? (
            <div style={{ position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: RED, opacity: numberReveal }}>
              ↳ MY NUMBER
            </div>
          ) : null}
        </div>
        {/* peephole */}
        <div style={{ position: 'absolute', inset: 0, opacity: win(f, S.peep) }}>
          <Peephole f={f} />
        </div>
        {/* photos */}
        <div style={{ position: 'absolute', inset: 0, opacity: win(f, S.photos) }}>
          <Photos f={f} t={t} />
        </div>
        {/* lock screen (frame 0 and loop) */}
        <div style={{ position: 'absolute', inset: 0, opacity: Math.max(lockOp, loopBack) }}>
          <LockScreen f={f} />
        </div>
        <div style={{ position: 'absolute', inset: 0, background: '#ff0000', opacity: flicker }} />
      </div>

      {/* the phone behind you */}
      {inWin(t, S.behind) ? (
        <div style={{ position: 'absolute', right: 40, top: 300, width: 70, height: 130, borderRadius: 14, background: '#dfe8ff', opacity: behindLight * win(f, S.behind), boxShadow: `0 0 ${80 * behindLight}px #dfe8ff` }} />
      ) : null}

      <Sequence from={F(17.35)} durationInFrames={F(4.4)}>
        <PauseCard title="PAUSE" subtitle="unknown number, 3 AM. do you keep texting?" durSec={4.4} accent={RED} y={1100} />
      </Sequence>

      <Captions lines={VO} y={1560} accent={RED} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit Tale
      </div>
    </AbsoluteFill>
  );
};

export default Tale12UnknownNumber;
