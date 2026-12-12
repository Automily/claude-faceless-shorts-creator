import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #20: "Voicemail" (ORIGINAL phone horror)
// Retention rules v2: bright lock-screen voicemail as frame 0, danger in line 1, pause at 17.3s, 63.7s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale20Voicemail',
  durationInSeconds: 63.7,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff4a5a';
const MUTED = '#8b96a5';
const ME = 'Me · (555) 013-0331';

const win = (f: number, a: number, b: number, fade = 6) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// clock shown on the phone, by story time
const clockAt = (t: number) =>
  t < 23.4 ? '3:21' : t < 30.6 ? '3:26' : t < 40.9 ? '3:28' : t < 46.4 ? '3:30' : '3:31';

const Wave: React.FC<{ f: number; active: number; color?: string; bars?: number }> = ({ f, active, color = '#e6e9ee', bars = 40 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 5, height: 120 }}>
    {Array.from({ length: bars }, (_, i) => {
      const h = 12 + active * (40 + 50 * Math.abs(Math.sin(f * 0.35 + i * 0.7) * Math.sin(i * 0.31 + f * 0.11)));
      return <div key={i} style={{ width: 10, height: h, borderRadius: 5, background: color, opacity: 0.85 }} />;
    })}
  </div>
);

const VoicemailCard: React.FC<{ f: number; playing: number; recording?: number; t: number }> = ({ f, playing, recording = 0, t }) => (
  <div style={{ margin: '0 30px', padding: '30px 30px', borderRadius: 34, background: '#1a1e26' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#fff' }}>
      <span>{ME}</span>
    </div>
    <div style={{ marginTop: 6, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: recording > 0.5 ? RED : '#ffb020' }}>
      {recording > 0.5 ? '● RECORDING · 3:31 AM' : 'Today · 3:31 AM'}
    </div>
    <div style={{ marginTop: 20 }}>
      <Wave f={f} active={Math.max(playing, recording)} color={recording > 0.5 ? RED : '#e6e9ee'} />
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: FONT_MONO, fontSize: 26, color: MUTED }}>
      <span>{playing > 0.5 || recording > 0.5 ? `0:0${Math.min(9, Math.floor((t * 10) % 9))}` : '0:00'}</span>
      <span>0:09</span>
    </div>
  </div>
);

// =============================================================================
const Tale20Voicemail: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const lockOp = Math.max(1 - prog(f, F(5.7), F(6.2)), prog(f, F(58.2), F(58.8)));
  const glow = 0.85 + 0.15 * Math.sin(f * 0.1);
  const playing = t > 10.7 && t < 17.2 ? 1 : 0;
  const recording = t > 49.8 && t < 58.2 ? 1 : 0;
  const motion = t > 33.5 && t < 34.6 ? 1 : 0;
  const flicker = t > 56.1 && t < 57.6 ? (Math.sin(f * 2.3) > 0.5 ? 0.22 : 0) : 0;

  const panel = (from: number, to: number, children: React.ReactNode) => (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 380, opacity: win(f, from, to) }}>{children}</div>
  );
  const big = (text: string, color: string, at: number, size = 64) => (
    <div style={{ marginTop: 34, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: size, color, opacity: prog(f, F(at), F(at) + 5) }}>{text}</div>
  );

  return (
    <AbsoluteFill style={{ background: '#04050a' }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(150,90,230,${0.32 * glow}) 0%, rgba(0,0,0,0) 65%)` }} />
      {/* the motion light outside, through the window */}
      <AbsoluteFill style={{ background: `radial-gradient(circle at 90% 12%, rgba(255,250,220,${0.6 * motion}) 0%, rgba(0,0,0,0) 30%)` }} />

      {/* the phone */}
      <div style={{ position: 'absolute', left: 90, right: 90, top: 70, height: 1360, borderRadius: 80, border: '14px solid #1c1f26', overflow: 'hidden', background: '#0d0f14', boxShadow: '0 0 140px rgba(150,90,230,0.4)' }}>
        {/* status + the clock */}
        <div style={{ padding: '40px 40px 0', display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: t > 37.5 && t < 46 ? RED : '#c8ccd6' }}>
          <span>{clockAt(t)} AM</span>
          <span>{t > 37.5 ? 'No Service' : '▂▄▆█'}</span>
        </div>
        <div style={{ textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: '#ffffff', marginTop: 40, letterSpacing: -4 }}>{clockAt(t)}</div>

        {panel(6.2, 17.25, (
          <>
            <VoicemailCard f={f} playing={playing} t={t} />
            {big('timestamp: 3:31 AM', '#ffb020', 3.7, 52)}
            {big('"don\'t go downstairs"', '#e6e9ee', 12.5, 58)}
          </>
        ))}
        {panel(17.25, 23.4, <VoicemailCard f={f} playing={0} t={t} />)}
        {panel(23.4, 30.6, (
          <>
            <div style={{ textAlign: 'center', fontSize: 150, opacity: prog(f, F(25.4), F(25.8)) }}>🔊</div>
            {big('kitchen', '#e6e9ee', 26.1, 60)}
            {big('a drawer… sliding open', RED, 27.4, 56)}
          </>
        ))}
        {panel(30.6, 36.7, (
          <>
            <div style={{ margin: '0 auto', width: 300, height: 300, borderRadius: 20, border: '10px solid #3a3e48', background: motion ? '#fff8d8' : '#14161e' }} />
            {big('motion light: on', '#ffe08a', 33.4, 56)}
            {big('…then off', MUTED, 34.6, 50)}
          </>
        ))}
        {panel(36.7, 40.9, (
          <>
            <div style={{ textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 60, color: '#fff' }}>Calling 911…</div>
            {big('No Service', RED, 39.3, 96)}
          </>
        ))}
        {panel(40.9, 46.4, (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} style={{ width: 200 + i * 60, height: 34, borderRadius: 6, background: '#2a2e38', opacity: prog(f, F(43.4) + i * 6, F(43.4) + i * 6 + 4) ? 1 : 0.3 }} />
              ))}
            </div>
            {big('footsteps. coming up.', RED, 43.4, 56)}
          </>
        ))}
        {panel(46.4, 58.3, (
          <>
            <VoicemailCard f={f} playing={0} recording={recording} t={t} />
            {big('to: my own number', '#ffb020', 51.3, 54)}
            {big('"don\'t go downstairs"', RED, 56.1, 58)}
          </>
        ))}

        <div style={{ position: 'absolute', inset: 0, background: '#ff0000', opacity: flicker }} />

        {/* lock screen: frame 0 and loop */}
        <div style={{ position: 'absolute', inset: 0, opacity: lockOp, background: 'linear-gradient(180deg, #8a5ae8 0%, #4a2a9a 55%, #160c30 100%)', padding: '120px 40px', textAlign: 'center' }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 170, color: '#ffffff', letterSpacing: -4 }}>3:21</div>
          <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 34, color: '#ece4ff' }}>Thursday, December 3</div>
          <div style={{ marginTop: 110, padding: '28px 30px', borderRadius: 34, background: 'rgba(255,255,255,0.22)', textAlign: 'left', transform: `scale(${1 + 0.02 * Math.sin(f * 0.2)})` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: '#f0eaff' }}>
              <span>📞 VOICEMAIL</span><span>3:31 AM</span>
            </div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: '#ffffff', marginTop: 8 }}>New voicemail from Me</div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 36, color: '#ffffff' }}>(555) 013-0331 · 0:09</div>
          </div>
          <div style={{ marginTop: 40, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: '#ffd0e0' }}>it's 3:21.</div>
        </div>
      </div>

      <Sequence from={F(17.31)} durationInFrames={F(5.6)}>
        <PauseCard title="PAUSE" subtitle="your own voice warns you from 10 minutes ahead. listen?" durSec={5.6} accent={RED} y={1100} />
      </Sequence>

      <Captions lines={VO} y={1560} accent={RED} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit Tale
      </div>
    </AbsoluteFill>
  );
};

export default Tale20Voicemail;
