import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #84: latte factor, honest math (immersive, 65.6s)
// =============================================================================
export const compositionConfig = {
  id: 'Short103Latte',
  durationInSeconds: 65.6,
  fps: 30,
  width: 1080,
  height: 1920,
};

const TEAL = '#4db8a8';
const GOLD = '#f5d76e';
const RED = '#ef5f6b';
const MUTED = '#8b96a5';
const INK = '#0f1216';
const EASE_INOUT = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);

// THE MATH: $5/day x 365 = $1,825/yr = ~$152/mo. FV of $152/mo for 30y at 7% (monthly) = ~$185.5K.
// A "million" needs ~40y at 10% (~$962K). $500/mo for 30y at 7% = ~$610K (> 3 x $185K). Illustrative, not guaranteed.

const MILLION = F(2.8); // "Someone online says ... a million dollars" @ 2.81
const HONEST = F(5.9); // "Let's do the honest math" @ 5.92
const SETUP = F(7.7);
const YEAR = F(9.15); // "eighteen twenty five a year" @ 9.18
const MONTH = F(10.85); // "About a hundred fifty two a month" @ 10.88
const COST = F(13.8);
const THIRTY = F(15.55); // "for thirty years, at seven percent" @ 15.56
const HAVE = F(18.45); // "You'd have about 185K" @ 18.49
const ALT = F(21.2);
const NOTMIL = F(22.25); // "But not a million" @ 22.26
const FORTY = F(23.85); // "forty years at ten percent" @ 23.86
const PAUSE_FROM = F(28.6);
const PAUSE_DUR = F(7.6);
const CAR = F(30.35); // "A five hundred dollar car payment" @ 30.35
const REVEAL = F(36.4); // "About six hundred ten thousand dollars" @ 36.44
const THREE = F(38.8); // "More than three coffee habits combined" @ 38.81
const SAME = F(41.1); // "Same thirty years" @ 41.23
const PCT = F(42.65); // "Same seven percent" @ 42.68
const LEAK = F(44.4); // "Different size of leak" @ 44.41
const PRINT = F(46.5); // "Here's the fine print" @ 46.64
const NOTG = F(48.45); // "Seven percent isn't guaranteed" @ 48.47
const BIG = F(51.6); // "the big lever is housing, cars, and food" @ 51.60
const TREAT = F(54.4); // "not the small treat you actually enjoy" @ 54.42
const ACTION = F(56.7); // "So fix the car payment first" @ 56.82
const KEEP = F(58.85); // "Then keep the coffee" @ 58.85
const OUTRO = F(61.9); // loop line @ 61.96
const LOOP = F(64.1);
const END = F(65.6);

const Short103Latte: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const whatOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, COST - 8, COST));
  const costOp = prog(f, COST, COST + 8) * (1 - prog(f, ALT - 8, ALT));
  const altOp = prog(f, ALT, ALT + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, SAME - 8, SAME));
  const sameOp = prog(f, SAME, SAME + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const grow = Math.round(185537 * EASE_INOUT(prog(f, HAVE - 4, HAVE + 26)));
  const car = Math.round(609985 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const chip = (text: string, color: string, op: number, size = 56) => (
    <div style={{ opacity: op, marginTop: 22, padding: '20px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${color}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: size, color: '#e6e9ee', textAlign: 'center' }}>{text}</div>
  );
  const row = (k: string, v: string, color = '#1a1d24', op = 1) => (
    <div style={{ opacity: op, display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color }}>
      <span style={{ color: color === '#1a1d24' ? '#6a6458' : color }}>{k}</span>
      <span>{v}</span>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#2a2218" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'YOUR $5 COFFEE', color: '#ffffff' },
              { text: '≠ A MILLION', color: RED },
            ]}
            subtitle="the honest math"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE HABIT" color={TEAL} y={200} at={SETUP} until={F(28.3)} />
        <Kicker text="THE BIGGER LEAK" color={GOLD} y={200} at={REVEAL} until={F(46.2)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(61.7)} />

        {/* hook */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ fontSize: 170 }}>☕</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: '#e6e9ee' }}>$5</div>
            <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: RED, opacity: Math.max(0.3, hk(MILLION)) }}>"costs you $1,000,000" 🙄</div>
            <div style={{ marginTop: 16, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: GOLD, opacity: hk(HONEST) }}>let's check →</div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {row('per day', '$5', '#e6e9ee')}
            {row('per year', '$1,825', '#e6e9ee', Math.max(0.3, r(YEAR)))}
            {row('per month', '~$152', GOLD, r(MONTH))}
          </div>
        ) : null}

        {/* cost: invested */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            {chip('$152/mo · 30 yrs · 7%', TEAL, Math.max(0.3, r(THIRTY)), 50)}
            <div style={{ marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: TEAL, opacity: r(HAVE) }}>${grow.toLocaleString('en-US')}</div>
          </div>
        ) : null}

        {/* alt: not a million */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee' }}>real money ✅</div>
            <div style={{ marginTop: 14, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: r(NOTMIL), textDecoration: 'line-through' }}>$1,000,000</div>
            <div style={{ marginTop: 18, opacity: r(FORTY) }}>{chip('needs 40 yrs at 10%, every year', MUTED, 1, 44)}</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee', opacity: Math.max(0.3, r(CAR)) }}>🚗 <span style={{ color: RED }}>$500</span>/mo car</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: MUTED }}>30 yrs · 7%</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>grows to $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>THE CAR PAYMENT</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: RED }}>${car.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: MUTED, opacity: r(THREE) }}>more than ☕☕☕ combined</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same 30 years', TEAL, 1)}
            {chip('same 7%', TEAL, r(PCT))}
            {chip('different size leak 💧', GOLD, r(LEAK))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('7% is not guaranteed 📉', MUTED, Math.max(0.3, r(NOTG)), 48)}
            {chip('big lever: 🏠 🚗 🛒', TEAL, r(BIG), 52)}
            {chip('not the treat you enjoy ☕', GOLD, r(TREAT), 46)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('1. fix the car payment 🚗', TEAL, 1, 50)}
            {chip('2. keep the coffee ☕', GOLD, r(KEEP), 50)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$500 a month, invested for 30 years at 7%. what does it grow to?" durSec={7.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · returns not guaranteed · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short103Latte;
