import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #50: "Moving With You" (ORIGINAL item-tracker horror; no brands)
// Retention rules v2: bright lock screen + tracker alert at frame 0, danger in line 1, pause at 20.72s, 63.5s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale50Moving',
  durationInSeconds: 63.5,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const NIGHT = '#08070a';
const UI = '-apple-system, "Segoe UI", Roboto, sans-serif';

const S = {
  hook: [0, 6.65],
  setup: [6.65, 13.5],
  map: [13.5, 20.4],
  pause: [20.4, 27.1],
  sound: [27.1, 33.9],
  search: [33.9, 42.1],
  under: [42.1, 48.8],
  end: [48.8, 58.1],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the tracker: small white disc
const Tag: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 ? <circle cx={0} cy={0} r={70} fill="#ffffff" opacity={0.18 * glow} /> : null}
    <circle cx={0} cy={0} r={34} fill="#f4f6f8" stroke="#c8ccd4" strokeWidth={4} />
    <circle cx={0} cy={0} r={22} fill="none" stroke="#d8dce4" strokeWidth={3} />
  </g>
);

const Waves: React.FC<{ x: number; y: number; f: number; op?: number; s?: number }> = ({ x, y, f, op = 1, s = 1 }) => (
  <g opacity={op}>
    {[0, 1, 2].map((i) => {
      const p = ((f + i * 12) % 36) / 36;
      return <circle key={i} cx={x} cy={y} r={(30 + p * 120) * s} fill="none" stroke="#e8ecf2" strokeWidth={5} opacity={1 - p} />;
    })}
  </g>
);

// open pale hand, palm up, coming from the left
const Hand: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-420} y={-30} width={340} height={70} rx={30} fill="#b8bcc4" />
    <path d="M -100 -40 Q 40 -60 70 -10 Q 80 40 -10 50 L -100 40 Z" fill="#c8ccd2" />
    {[-36, -14, 8, 30].map((fx, i) => <rect key={fx} x={50} y={fx - 4} width={90 - i * 8} height={20} rx={10} fill="#c8ccd2" />)}
    <rect x={-60} y={-70} width={70} height={22} rx={11} fill="#c8ccd2" transform="rotate(-30 -60 -70)" />
  </g>
);

// =============================================================================
const Tale50Moving: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(58.1), F(58.4));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 6.7 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.0), F(3.6)), prog(f, F(61.0), F(62.0)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(20.72), F(21.1)) * (1 - prog(f, F(26.5), F(26.9)));
  const pin = (at: number) => (t > 20.3 ? 1 : prog(f, F(at), F(at) + 6));
  const homePulse = 0.5 + 0.5 * Math.sin(f * 0.25);
  const press = prog(f, F(27.9), F(28.1)) * (1 - prog(f, F(28.3), F(28.6)));
  const chirp = prog(f, F(28.7), F(29.0));
  const toss = EASE(prog(f, F(35.6), F(37.4)));
  const low = prog(f, F(39.8), F(40.2));
  const peek = EASE(prog(f, F(42.5), F(44.6)));
  const handIn = prog(f, F(46.8), F(47.5));
  const slide = EASE(prog(f, F(49.6), F(50.6)));
  const buzz = t > 51.6 && t < 52.4 ? Math.sin(f * 2.4) * 10 : 0;
  const owner = prog(f, F(52.6), F(53.0));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="wall50" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffd6a8" />
            <stop offset="55%" stopColor="#f6a6b8" />
            <stop offset="100%" stopColor="#9cc4f2" />
          </linearGradient>
        </defs>

        {/* HOOK / LOOP: bright room, phone lock screen with the alert */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#e8eef4" />
          <rect x={250} y={360} width={580} height={980} rx={70} fill="#1a1c22" />
          <rect x={272} y={382} width={536} height={936} rx={54} fill="url(#wall50)" />
          <rect x={470} y={398} width={140} height={30} rx={15} fill="#1a1c22" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: emptied bag, car, coat; nothing */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#1c1a20" />
          <rect x={0} y={1040} width={1080} height={310} fill="#14121a" />
          {[
            { x: 230, at: 7.7, e: '👜' },
            { x: 540, at: 8.8, e: '🚗' },
            { x: 850, at: 9.45, e: '🧥' },
          ].map((it) => (
            <g key={it.x} opacity={Math.max(0.25, prog(f, F(it.at), F(it.at) + 5))}>
              <circle cx={it.x} cy={760} r={130} fill="#2a2830" />
              <text x={it.x} y={800} textAnchor="middle" fontSize={130}>{it.e}</text>
              <text x={it.x + 90} y={680} textAnchor="middle" fontSize={80} fill={RED} opacity={prog(f, F(10.25), F(10.5))}>✕</text>
            </g>
          ))}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* MAP: pins at work, gym, mom's, and home every night */}
        <g opacity={Math.max(sceneOp(f, S.map), sceneOp(f, S.pause))}>
          <rect width={1080} height={1350} fill="#0c0e12" />
          <rect x={250} y={360} width={580} height={980} rx={70} fill="#1a1c22" />
          <rect x={272} y={382} width={536} height={936} rx={54} fill="#dfe6da" />
          {[480, 640, 820, 1000, 1160].map((yy) => <rect key={yy} x={272} y={yy} width={536} height={18} fill="#ffffff" />)}
          {[360, 520, 690].map((xx) => <rect key={xx} x={xx} y={382} width={18} height={936} fill="#ffffff" />)}
          <rect x={540} y={700} width={140} height={110} fill="#b8d8a8" />
          <polyline points="380,560 620,620 420,900 700,1080 540,1240" fill="none" stroke="#3a7af2" strokeWidth={10} strokeDasharray="22 14" opacity={pin(14.6)} />
          {[
            { x: 380, y: 560, at: 13.85, c: '#3a7af2' },
            { x: 620, y: 620, at: 14.8, c: '#3a7af2' },
            { x: 420, y: 900, at: 15.8, c: '#3a7af2' },
            { x: 700, y: 1080, at: 17.7, c: RED },
          ].map((p, i) => (
            <g key={i} opacity={pin(p.at)}>
              {i === 3 ? <circle cx={p.x} cy={p.y} r={40 + 30 * homePulse} fill={RED} opacity={0.25} /> : null}
              <path d={`M ${p.x} ${p.y} q -30 -40 -30 -60 a 30 30 0 1 1 60 0 q 0 20 -30 60 Z`} fill={p.c} />
              <circle cx={p.x} cy={p.y - 62} r={11} fill="#ffffff" />
            </g>
          ))}
          <rect width={1080} height={1350} fill="#000" opacity={0.5 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SOUND: play sound; chirp from the bedroom door */}
        <g opacity={sceneOp(f, S.sound)}>
          <rect width={1080} height={1350} fill="#101014" />
          <rect x={0} y={1080} width={1080} height={270} fill="#16141a" />
          <rect x={600} y={480} width={300} height={600} fill="#06060a" stroke="#2a2830" strokeWidth={16} />
          <Waves x={750} y={900} f={f} op={chirp * prog(f, F(32.7), F(33.1))} s={1.2} />
          <g opacity={1 - prog(f, F(32.5), F(33.0)) * 0.6}>
            <rect x={140} y={560} width={360} height={640} rx={50} fill="#1a1c22" />
            <rect x={156} y={576} width={328} height={608} rx={38} fill="#f2f4f8" />
            <Tag x={320} y={740} s={1.4} />
            <rect x={196} y={960} width={248} height={90} rx={45} fill={press > 0 ? '#2a5ad8' : '#3a7af2'} transform={`translate(${320 * press * 0.05} 0)`} />
            <Waves x={320} y={740} f={f} op={chirp * (1 - prog(f, F(32.5), F(33.0)))} s={0.6} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SEARCH: tearing the bed apart; the chirp is low, near the floor */}
        <g opacity={sceneOp(f, S.search)}>
          <rect width={1080} height={1350} fill="#14121a" />
          <rect x={0} y={1120} width={1080} height={230} fill="#1c1820" />
          <rect x={180} y={820} width={720} height={60} fill="#3a3040" />
          <rect x={180} y={880} width={720} height={240} fill="#0a080c" />
          <rect x={200} y={760} width={680} height={70} rx={20} fill="#d8d4e0" transform={`translate(${toss * 60} ${-toss * 30}) rotate(${toss * 8} 540 790)`} opacity={1 - toss * 0.3} />
          <rect x={220} y={680} width={200} height={90} rx={40} fill="#eceaf2" transform={`translate(${-toss * 260} ${-toss * 300}) rotate(${-toss * 40} 320 720)`} />
          <rect x={460} y={680} width={200} height={90} rx={40} fill="#eceaf2" transform={`translate(${toss * 300} ${-toss * 260}) rotate(${toss * 50} 560 720)`} />
          <Waves x={540} y={1060} f={f} op={low} s={0.9} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* UNDER: under the bed: the tracker, resting in an open hand */}
        <g opacity={sceneOp(f, S.under)}>
          <rect width={1080} height={1350} fill="#08070a" />
          <rect x={0} y={400 - 200 * (1 - peek)} width={1080} height={180} fill="#2a2430" />
          <rect x={0} y={1120} width={1080} height={230} fill="#16121a" />
          <rect x={0} y={580 - 200 * (1 - peek)} width={1080} height={540 + 200 * (1 - peek)} fill="#020203" />
          <g opacity={peek}>
            <Hand x={560} y={900} s={1.2} op={handIn} />
            <Tag x={600} y={880} s={1.1} glow={1} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: the hand slides it over; owner nearby */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#020203" />
          <rect x={0} y={1120} width={1080} height={230} fill="#16121a" />
          <Hand x={560 + slide * 120} y={1000} s={1.2} op={1 - prog(f, F(54.6), F(56.0))} />
          <Tag x={600 + slide * 260} y={980 + slide * 80} s={1.1} glow={1} />
          <g transform={`translate(${buzz} 0)`} opacity={prog(f, F(51.1), F(51.5))}>
            <rect x={160} y={420} width={760} height={240} rx={40} fill="#f2f4f8" opacity={0.96} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook: lock screen text + alert card */}
      {hookOp > 0.01 ? (
        <div style={{ position: 'absolute', left: 272, width: 536, top: 382, opacity: hookOp, textAlign: 'center' }}>
          <div style={{ marginTop: 150, fontFamily: UI, fontWeight: 300, fontSize: 130, color: '#ffffff', textShadow: '0 2px 12px rgba(0,0,0,0.25)' }}>7:42</div>
          <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 30, color: '#ffffff' }}>Tuesday, March 4</div>
          <div style={{ margin: '120px 20px 0', padding: '24px 26px', borderRadius: 30, background: 'rgba(255,255,255,0.92)', textAlign: 'left' }}>
            <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 24, color: '#6a6e78' }}>⚠️ TRACKING ALERT · now</div>
            <div style={{ marginTop: 8, fontFamily: UI, fontWeight: 800, fontSize: 34, color: '#14161c' }}>Unknown Item Found Moving With You</div>
            <div style={{ marginTop: 8, fontFamily: UI, fontWeight: 500, fontSize: 28, color: '#c0141a', opacity: hk(3.85) }}>Seen with you for 23 days</div>
          </div>
        </div>
      ) : null}

      {/* sound screen button text */}
      {sceneOp(f, S.sound) > 0.01 ? (
        <div style={{ position: 'absolute', left: 196, width: 248, top: 985, textAlign: 'center', fontFamily: UI, fontWeight: 700, fontSize: 30, color: '#ffffff', opacity: sceneOp(f, S.sound) * (1 - prog(f, F(32.5), F(33.0)) * 0.6) }}>▶ Play Sound</div>
      ) : null}

      {/* end notification text */}
      {sceneOp(f, S.end) > 0.01 ? (
        <div style={{ position: 'absolute', left: 200, width: 680, top: 450, opacity: sceneOp(f, S.end) * prog(f, F(51.1), F(51.5)), transform: `translateX(${buzz}px)` }}>
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 26, color: '#6a6e78' }}>⚠️ TRACKING ALERT · now</div>
          <div style={{ marginTop: 10, fontFamily: UI, fontWeight: 800, fontSize: 44, color: '#14161c', opacity: Math.max(0.3, owner) }}>Owner of this item</div>
          <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 44, color: '#c0141a', opacity: owner }}>is nearby.</div>
        </div>
      ) : null}

      {/* labels */}
      {label('MY BAG', 7.7, 8.8, PALE, 60)}
      {label('MY CAR · MY COAT', 8.8, 10.25, PALE, 58)}
      {label('NOTHING', 10.3, 13.3, RED, 80)}
      {label('WORK', 13.85, 14.8, PALE, 60, 240)}
      {label('THE GYM', 14.8, 15.8, PALE, 60, 240)}
      {label("MY MOTHER'S HOUSE", 15.8, 17.6, PALE, 56, 240)}
      {label('EVERY NIGHT: HOME', 17.7, 20.2, RED, 60, 240)}
      {label('A TINY CHIRP', 28.7, 30.1, PALE, 60)}
      {label('NOT MY BAG', 30.2, 31.0, PALE, 58)}
      {label('NOT MY COAT', 31.0, 32.1, PALE, 58)}
      {label('THE BEDROOM', 32.8, 33.8, RED, 70)}
      {label('PILLOWS · SHEETS', 35.6, 38.2, PALE, 58)}
      {label('LOW', 39.85, 40.4, AMBER, 76)}
      {label('CLOSE TO THE FLOOR', 40.45, 42.0, RED, 58)}
      {label('UNDER THE BED', 44.25, 45.4, PALE, 62)}
      {label('THE TRACKER', 45.45, 46.8, PALE, 62)}
      {label('IN AN OPEN HAND', 46.85, 48.6, RED, 62)}
      {label('IT WAS NEVER LOST', 54.5, 57.9, RED, 60, 800)}

      <Sequence from={F(20.72)} durationInFrames={F(5.8)}>
        <PauseCard title="PAUSE" subtitle="something has followed you for 23 days. you can't find it. what do you do?" durSec={5.8} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>MOVING WITH YOU</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>A CANDLELIT ORIGINAL</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        a Candlelit Tales original · fiction
      </div>
    </AbsoluteFill>
  );
};

export default Tale50Moving;
