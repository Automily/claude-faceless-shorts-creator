import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #35: "Code Used: Mom" (ORIGINAL device horror)
// Retention rules v2: bright lock-app card at frame 0, danger in line 1, pause at 21.75s, 62.5s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale35DoorCode',
  durationInSeconds: 62.5,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const GREEN = '#3ec98a';
const RED = '#ff4a5a';
const PALE = '#e8eef6';
const NIGHT = '#070a12';

const S = {
  hook: [0, 8.05],
  codes: [8.05, 14.65],
  cam: [14.65, 27.15],
  reset: [27.15, 33.35],
  log: [33.35, 44.75],
  stairs: [44.75, 54.4],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// =============================================================================
const Tale35DoorCode: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(54.4), F(54.7));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8.1 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.9), F(4.5)), prog(f, F(61.0), F(62.0)));

  const label = (text: string, at: number, until: number, color = PALE, size = 60, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.9)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(21.75), F(22.15)) * (1 - prog(f, F(26.7), F(27.1)));
  const doorOpen = EASE(prog(f, F(16.4), F(17.4))) * (1 - EASE(prog(f, F(19.7), F(20.6))));
  const shake = t > 35.7 && t < 36.4 ? Math.sin(f * 3) * 8 : 0;
  const wrong = prog(f, F(50.3), F(50.7));

  const row = (icon: string, title: string, sub: string, color: string, op: number, big = false) => (
    <div style={{ opacity: op, display: 'flex', alignItems: 'center', gap: 22, padding: big ? '22px 0' : '16px 0', borderTop: '2px solid #e2e4e8' }}>
      <div style={{ width: big ? 84 : 64, height: big ? 84 : 64, borderRadius: 42, background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: big ? 46 : 34 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: big ? 42 : 34, color: '#1a1d24' }}>{title}</div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: big ? 32 : 28, color }}>{sub}</div>
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* hook / loop backdrop */}
        <g opacity={hookOp}>
          <rect width={1080} height={1920} fill="#0e1a16" />
          <circle cx={540} cy={860} r={640} fill={GREEN} opacity={0.14} />
          <circle cx={540} cy={860} r={380} fill={GREEN} opacity={0.12} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* doorbell camera */}
        <g opacity={sceneOp(f, S.cam)}>
          <rect width={1080} height={1920} fill="#05070a" />
          <clipPath id="fish">
            <circle cx={540} cy={860} r={470} />
          </clipPath>
          <g clipPath="url(#fish)">
            <rect x={70} y={390} width={940} height={940} fill="#1a2420" />
            {/* porch floor */}
            <polygon points="70,1100 1010,1100 1010,1330 70,1330" fill="#2a3430" />
            {/* the door, seen from outside */}
            <rect x={380} y={520} width={320} height={580} fill="#3a2a22" stroke="#5a4a3a" strokeWidth={10} />
            <rect x={380} y={520} width={320 * doorOpen} height={580} fill="#000000" />
            <circle cx={660 - 260 * doorOpen} cy={820} r={12} fill="#c8a06a" opacity={1 - doorOpen} />
            {/* porch light */}
            <circle cx={760} cy={560} r={18} fill="#d8e8c8" />
            <circle cx={760} cy={560} r={80} fill="#d8e8c8" opacity={0.12} />
          </g>
          <circle cx={540} cy={860} r={470} fill="none" stroke="#000" strokeWidth={40} opacity={0.6} />
          <rect width={1080} height={1920} fill="#000" opacity={0.5 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* stairwell */}
        <g opacity={sceneOp(f, S.stairs)}>
          <rect width={1080} height={1920} fill="#05060a" />
          {Array.from({ length: 9 }, (_, i) => {
            const y = 420 + i * 100;
            const inset = 140 + i * 30;
            return <rect key={i} x={inset} y={y} width={1080 - inset * 2} height={100} fill={i % 2 ? '#0e1018' : '#121520'} />;
          })}
          <rect x={430} y={1240} width={220} height={110} fill="#ffd9a0" opacity={0.55} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook: the lock app */}
      {hookOp > 0.01 ? (
        <div style={{ position: 'absolute', left: 150, width: 780, top: 440, opacity: hookOp, background: '#f6f7f9', borderRadius: 48, padding: '34px 34px 20px', boxShadow: '0 0 120px rgba(62,201,138,0.3)' }}>
          <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 30, color: '#6a7280', letterSpacing: 3 }}>FRONT DOOR</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, margin: '10px 0 20px' }}>
            <div style={{ fontSize: 90 }}>🔓</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 78, color: '#c8323e', opacity: hk(1.9) }}>Unlocked</div>
          </div>
          {row('🔑', '2:14 AM', 'Code used: Mom', '#c8323e', hk(4.25), true)}
          <div style={{ opacity: hk(5.9), padding: '14px 0', borderTop: '2px solid #e2e4e8', fontFamily: FONT_BODY, fontSize: 28, color: '#6a7280' }}>Mom · code added 2 years ago</div>
        </div>
      ) : null}
      {hookOp > 0.01 ? (
        <div style={{ position: 'absolute', left: 40, right: 40, top: 1150, textAlign: 'center', opacity: hookOp * hk(6.4), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: RED, textShadow: '0 4px 24px rgba(0,0,0,0.9)' }}>SHE DIED LAST YEAR</div>
      ) : null}

      {/* access codes list */}
      {sceneOp(f, S.codes) > 0.01 ? (
        <div style={{ position: 'absolute', left: 150, width: 780, top: 470, opacity: sceneOp(f, S.codes), background: '#f6f7f9', borderRadius: 48, padding: '34px 34px 24px' }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: '#1a1d24', marginBottom: 12 }}>Access codes</div>
          {row('👤', 'Me', 'Owner', '#2a8a6a', 1)}
          {row('❤️', 'Mom', 'Guest · always allowed', '#c8323e', prog(f, F(8.6), F(8.9)))}
          <div style={{ marginTop: 20, padding: '18px 0', borderRadius: 18, background: '#e8e9ec', textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 34, color: '#a0a6b0', opacity: prog(f, F(12.9), F(13.2)) }}>Delete code</div>
        </div>
      ) : null}

      {/* camera overlays */}
      {sceneOp(f, S.cam) > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 120, top: 420, opacity: sceneOp(f, S.cam), fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: '#d8e8c8' }}>● FRONT DOOR · 02:14:07</div>
        </>
      ) : null}

      {/* reset checklist */}
      {sceneOp(f, S.reset) > 0.01 ? (
        <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: sceneOp(f, S.reset) }}>
          {[
            { t: 'code "Mom" deleted', at: 28.0 },
            { t: 'new batteries', at: 29.3 },
            { t: 'factory reset', at: 31.4 },
          ].map((x) => (
            <div key={x.t} style={{ opacity: prog(f, F(x.at), F(x.at) + 5), marginTop: 26, padding: '26px 30px', borderRadius: 20, border: '3px solid #2a4a3e', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: PALE }}>
              <span style={{ color: GREEN }}>✓</span> {x.t}
            </div>
          ))}
        </div>
      ) : null}

      {/* the next night's log */}
      {sceneOp(f, S.log) > 0.01 ? (
        <div style={{ position: 'absolute', left: 150, width: 780, top: 440, opacity: sceneOp(f, S.log), transform: `translateX(${shake}px)` }}>
          <div style={{ textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 90, color: PALE, opacity: prog(f, F(34.3), F(34.7)) }}>2:14 AM</div>
          <div style={{ marginTop: 30, background: '#f6f7f9', borderRadius: 40, padding: '28px 30px 14px', opacity: prog(f, F(35.7), F(36.0)) }}>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 30, color: '#6a7280', letterSpacing: 3 }}>ACTIVITY</div>
            {row('🔓', 'Unlocked · 2:14 AM', prog(f, F(37.3), F(37.6)) > 0.5 ? 'Code used: Mom' : '…', '#c8323e', prog(f, F(36.6), F(36.9)), true)}
            {row('🔒', 'Locked · 2:14 AM', 'From the inside', '#c8323e', prog(f, F(42.1), F(42.4)), true)}
          </div>
          <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_MONO, fontSize: 26, color: '#7a8496', opacity: prog(f, F(38.3), F(38.6)) }}>(that code was deleted)</div>
        </div>
      ) : null}

      {/* humming notes */}
      {sceneOp(f, S.stairs) > 0.01 ? (
        <div style={{ position: 'absolute', inset: 0, opacity: sceneOp(f, S.stairs) }}>
          {Array.from({ length: 7 }, (_, i) => {
            const born = F(46.2) + i * 18;
            const age = Math.max(0, f - born);
            const op = prog(f, born, born + 8) * (1 - prog(f, born + 70, born + 90));
            const isWrong = wrong > 0.5 && i % 2 === 1;
            return (
              <div key={i} style={{ position: 'absolute', left: 420 + ((i * 97) % 240), top: 1220 - age * 4, opacity: op, fontSize: 80, color: isWrong ? RED : '#ffd9a0', transform: `rotate(${isWrong ? 35 : -8}deg)` }}>{i % 2 ? '♪' : '♫'}</div>
            );
          })}
        </div>
      ) : null}

      {/* labels */}
      {label('I NEVER DELETED IT', 11.9, 14.4, PALE, 62)}
      {label('NOBODY ON THE STEP', 18.0, 21.5, PALE, 60)}
      {label('THE NEXT NIGHT', 33.4, 34.2, PALE, 66)}
      {label('DOWNSTAIRS', 44.9, 46.0, PALE, 74)}
      {label('HER SONG', 46.6, 50.2, '#ffd9a0', 74)}
      {label('WRONG NOTES', 50.4, 52.3, RED, 74)}
      {label('THROUGH A WALL', 52.4, 54.3, RED, 70)}

      <Sequence from={F(21.75)} durationInFrames={F(5.4)}>
        <PauseCard title="PAUSE" subtitle="a dead woman's code just opened your door. delete it?" durSec={5.4} accent={GREEN} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 100, color: '#ffffff', textShadow: `0 0 40px ${GREEN}` }}>CODE USED: MOM</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: GREEN, letterSpacing: 8 }}>2:14 AM</div>
      </div>

      <Captions lines={VO} y={1500} accent={GREEN} />
      <ProgressBar color={GREEN} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit Tale
      </div>
    </AbsoluteFill>
  );
};

export default Tale35DoorCode;
