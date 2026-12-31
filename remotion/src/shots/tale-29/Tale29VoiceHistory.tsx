import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #29: "Voice History" (ORIGINAL device horror)
// Retention rules v2: glowing speaker ring as frame 0, danger in line 1, pause at 21.35s, 64.7s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale29VoiceHistory',
  durationInSeconds: 64.7,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const CYAN = '#5fe3ff';
const RED = '#ff4a5a';
const PALE = '#e8eef6';
const NIGHT = '#070a12';

const S = {
  hook: [0, 6.55],
  room: [6.55, 13.3],
  history: [13.3, 33.0],
  check: [33.0, 37.45],
  unplug: [37.45, 42.3],
  buzz: [42.3, 53.0],
  door: [53.0, 56.8],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Speaker: React.FC<{ x: number; y: number; s: number; lit: number; f: number }> = ({ x, y, s, lit, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={150} ry={36} fill={CYAN} opacity={0.35 * lit} />
    <rect x={-110} y={0} width={220} height={260} rx={26} fill="#1c2230" />
    {Array.from({ length: 6 }, (_, i) => (
      <line key={i} x1={-90} y1={50 + i * 34} x2={90} y2={50 + i * 34} stroke="#283042" strokeWidth={8} />
    ))}
    <ellipse cx={0} cy={0} rx={110} ry={26} fill="#2a3244" />
    <ellipse cx={0} cy={0} rx={100} ry={22} fill="none" stroke={CYAN} strokeWidth={10} opacity={lit * (0.8 + 0.2 * Math.sin(f * 0.3))} />
  </g>
);

// =============================================================================
const Tale29VoiceHistory: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(56.8), F(57.1));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const lit = Math.max(loopState, t < 7 ? prog(f, F(2.4), F(2.6)) : 0);
  const say1 = Math.max(loopState, t < 7 ? prog(f, F(3.5), F(3.7)) : 0);
  const say2 = Math.max(loopState, t < 7 ? prog(f, F(5.1), F(5.3)) : 0);
  const titleOp = Math.max(1 - prog(f, F(4.7), F(5.3)), prog(f, F(63.0), F(64.0)));

  const label = (text: string, at: number, until: number, color = PALE, size = 60) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 300, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.9)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  // voice-history rows
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
  const rowAt = (i: number) => F(13.7) + i * 12;
  const pauseDim = prog(f, F(21.3), F(21.7)) * (1 - prog(f, F(27.4), F(27.8)));
  const satOp = prog(f, F(27.8), F(28.2));
  const unknownGlow = prog(f, F(19.5), F(19.9));

  const plugOut = EASE(prog(f, F(38.3), F(38.9)));
  const drawer = EASE(prog(f, F(39.9), F(40.6)));
  const banner = prog(f, F(44.0), F(44.3));
  const shake = t > 44.0 && t < 44.8 ? Math.sin(f * 3) * 8 : 0;
  const feet = prog(f, F(54.8), F(55.3));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* ---------- HOOK / LOOP: the speaker lights up ---------- */}
        <g opacity={hookOp}>
          <rect width={1080} height={1920} fill="#0c1524" />
          <circle cx={540} cy={1000} r={620} fill={CYAN} opacity={0.32 * lit} />
          <circle cx={540} cy={1000} r={360} fill={CYAN} opacity={0.25 * lit} />
          <rect x={160} y={1180} width={760} height={60} rx={10} fill="#3a2c22" />
          <rect x={200} y={1240} width={680} height={110} fill="#2a2018" />
          <Speaker x={540} y={920} s={1.15} lit={lit} f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- I LIVE ALONE (dark bedroom) ---------- */}
        <g opacity={sceneOp(f, S.room)}>
          <rect width={1080} height={1920} fill="#0a0f1a" />
          <rect x={120} y={980} width={600} height={240} rx={30} fill="#141c2c" />
          <ellipse cx={260} cy={1000} rx={90} ry={34} fill="#1e2840" />
          <rect x={760} y={1060} width={200} height={160} fill="#2a2018" />
          <Speaker x={860} y={960} s={0.45} lit={0.15} f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- UNPLUG + DRAWER ---------- */}
        <g opacity={sceneOp(f, S.unplug)}>
          <rect width={1080} height={1920} fill="#0a0f1a" />
          <rect x={160} y={1000} width={760} height={350} fill="#3a2c22" />
          <rect x={200} y={1040 + 0} width={680} height={150} fill="#2a2018" transform={`translate(0 ${-60 * (1 - drawer)})`} />
          <g opacity={1 - drawer}>
            <Speaker x={540} y={760 + 200 * prog(f, F(39.7), F(40.2))} s={0.8} lit={1 - plugOut} f={f} />
          </g>
          <path d={`M 640 ${940} Q 760 ${980 + 40 * plugOut} ${820 + 60 * plugOut} ${1000 - 120 * plugOut}`} fill="none" stroke="#c8ccd4" strokeWidth={8} opacity={1 - drawer} />
          <circle cx={540} cy={1115} r={14} fill="#c8a06a" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- THE DOOR ---------- */}
        <g opacity={sceneOp(f, S.door)}>
          <rect width={1080} height={1920} fill="#05070c" />
          <rect x={290} y={420} width={500} height={900} fill="#141a26" stroke="#222a3a" strokeWidth={10} />
          <circle cx={720} cy={880} r={16} fill="#6a7080" />
          <rect x={290} y={1312} width={500} height={14} fill="#ffd9a0" opacity={0.85} />
          <rect x={430} y={1312} width={70} height={14} fill="#05070c" opacity={feet} />
          <rect x={560} y={1312} width={70} height={14} fill="#05070c" opacity={feet} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook speech bubble */}
      <div style={{ position: 'absolute', left: 120, right: 120, top: 470, textAlign: 'center', opacity: hookOp }}>
        <span style={{ opacity: say1, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: CYAN, textShadow: `0 0 30px ${CYAN}` }}>"Okay. I'll stop.</span>
        <span style={{ opacity: say2, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: '#ffffff', textShadow: `0 0 30px ${CYAN}` }}> He's awake."</span>
      </div>

      {/* phone: voice history (setup end -> louder) */}
      {(() => {
        const op = Math.max(prog(f, F(9.9), F(10.3)) * (1 - prog(f, F(13.0), F(13.3))) * 0.0, sceneOp(f, S.history), t > 9.9 && t < 13.4 ? prog(f, F(9.9), F(10.3)) : 0);
        if (op < 0.01) return null;
        return (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 420, opacity: op * (1 - 0.55 * pauseDim), background: '#0f141e', border: '6px solid #2a3244', borderRadius: 54, padding: '40px 30px', boxShadow: `0 0 80px rgba(95,227,255,0.15)` }}>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: PALE }}>Voice history</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 24, color: '#7a8496', marginBottom: 14 }}>Bedroom speaker</div>
            {days.map((d, i) => (
              <div key={d} style={{ opacity: prog(f, rowAt(i), rowAt(i) + 5), display: 'flex', alignItems: 'center', gap: 18, padding: '12px 0', borderTop: '2px solid #1c2230' }}>
                <div style={{ width: 52, height: 52, borderRadius: 26, background: '#1c2a38', color: CYAN, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>▶</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: PALE }}>{d} · 3:00 AM</div>
                  <div style={{ fontFamily: FONT_BODY, fontStyle: 'italic', fontSize: 28, color: unknownGlow > 0.5 ? '#ffd27a' : '#7a8496' }}>"unknown"</div>
                </div>
                <svg width={150} height={40}>
                  {Array.from({ length: 15 }, (_, k) => (
                    <rect key={k} x={k * 10} y={20 - (3 + ((k * 7 + i * 3) % 5))} width={6} height={2 * (3 + ((k * 7 + i * 3) % 5))} fill="#3a4a60" />
                  ))}
                </svg>
              </div>
            ))}
            <div style={{ opacity: satOp, display: 'flex', alignItems: 'center', gap: 18, padding: '14px 0', borderTop: `3px solid ${RED}` }}>
              <div style={{ width: 52, height: 52, borderRadius: 26, background: '#3a1a22', color: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>▶</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: PALE }}>SAT · 3:00 AM</div>
                <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontStyle: 'italic', fontSize: 34, color: RED, opacity: prog(f, F(30.8), F(31.1)) }}>"Is he asleep yet?"</div>
              </div>
              <svg width={150} height={60}>
                {Array.from({ length: 15 }, (_, k) => (
                  <rect key={k} x={k * 10} y={30 - (8 + ((k * 7) % 11) * 2)} width={6} height={2 * (8 + ((k * 7) % 11) * 2)} fill={RED} />
                ))}
              </svg>
            </div>
          </div>
        );
      })()}

      {/* checking the house */}
      {sceneOp(f, S.check) > 0.01 ? (
        <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: sceneOp(f, S.check) }}>
          {[
            { t: '🚪 front door · locked', at: 33.9 },
            { t: '🪟 windows · locked', at: 34.7 },
            { t: '🚪 back door · locked', at: 35.1 },
          ].map((x) => (
            <div key={x.t} style={{ opacity: prog(f, F(x.at), F(x.at) + 5), marginTop: 24, padding: '24px 28px', borderRadius: 18, border: '3px solid #3a4a60', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: PALE }}>{x.t} ✓</div>
          ))}
          <div style={{ marginTop: 50, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 96, color: CYAN, opacity: prog(f, F(35.8), F(36.1)) }}>NOBODY.</div>
        </div>
      ) : null}

      {/* the phone buzz + transcript */}
      {sceneOp(f, S.buzz) > 0.01 ? (
        <div style={{ position: 'absolute', left: 140, width: 800, top: 460, opacity: sceneOp(f, S.buzz), transform: `translateX(${shake}px)` }}>
          <div style={{ textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 90, color: PALE, opacity: prog(f, F(42.4), F(42.8)) }}>3:00 AM</div>
          <div style={{ marginTop: 30, opacity: banner, background: 'rgba(30,36,50,0.95)', borderRadius: 28, padding: '24px 28px', border: '2px solid #3a4a60' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 24, color: '#7a8496' }}>SPEAKER APP · now</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: PALE, marginTop: 6 }}>New voice recording</div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 32, color: prog(f, F(46.0), F(46.3)) > 0.5 ? RED : '#a8b0c0' }}>Bedroom speaker {prog(f, F(46.0), F(46.3)) > 0.5 ? '(unplugged · in the drawer)' : ''}</div>
          </div>
          <div style={{ marginTop: 40, opacity: prog(f, F(48.4), F(48.8)), background: '#0f141e', borderRadius: 24, padding: '30px 30px', border: `3px solid ${RED}` }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 26, color: '#7a8496' }}>TRANSCRIPT</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontStyle: 'italic', fontSize: 52, color: PALE, marginTop: 8, opacity: prog(f, F(49.7), F(50.0)) }}>"He unplugged it.</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontStyle: 'italic', fontSize: 52, color: RED, opacity: prog(f, F(51.1), F(51.4)) }}>Doesn't matter."</div>
          </div>
        </div>
      ) : null}

      {/* labels */}
      {label('I LIVE ALONE', 7.0, 9.8, PALE, 74)}
      {label('EVERY NIGHT. 3:00 AM.', 14.7, 21.2, CYAN, 56)}
      {label('UNPLUGGED', 38.6, 40.3, PALE, 80)}
      {label('IN A DRAWER', 40.3, 42.2, PALE, 72)}
      {label('SOMEONE WHISPERED', 55.4, 56.8, RED, 66)}

      <Sequence from={F(21.35)} durationInFrames={F(6.2)}>
        <PauseCard title="PAUSE" subtitle="someone talks to your speaker every night at 3 AM. check the house?" durSec={6.2} accent={CYAN} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 104, color: '#ffffff', letterSpacing: 2, textShadow: `0 0 40px ${CYAN}` }}>VOICE HISTORY</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: CYAN, letterSpacing: 8 }}>3:00 AM</div>
      </div>

      <Captions lines={VO} y={1500} accent={CYAN} />
      <ProgressBar color={CYAN} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit Tale
      </div>
    </AbsoluteFill>
  );
};

export default Tale29VoiceHistory;
