import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #86: the big tax refund (immersive, 66.5s)
// =============================================================================
export const compositionConfig = {
  id: 'Short105Refund',
  durationInSeconds: 66.5,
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

// THE MATH: $3,000 refund / 12 = $250/mo overwithheld. Applied monthly to a 24% APR (2%/mo) card balance instead of a
// year-end lump: 250 * sum(1.02^j, j=0..11) - 3000 = ~$353 interest saved. Illustrative.

const HITS = F(1.5); // "Your refund hits" @ 1.51
const THREE = F(2.7); // "Three thousand dollars" @ 2.72
const BONUS = F(4.25); // "It feels like a bonus" @ 4.29
const SETUP = F(6.05);
const OWN = F(7.6); // "It's your own paycheck" @ 7.61
const ZERO = F(10.45); // "handed back with zero interest" @ 10.47
const COST = F(13.2);
const MONTH = F(15.9); // "That's two hundred fifty dollars a month" @ 15.93
const FREE = F(18.85); // "interest free" @ 18.86
const ALT = F(20.9);
const CAR = F(22.15); // "a car payment" @ 22.17
const GROC = F(23.05); // "or most of a grocery bill" @ 23.05
const IRS = F(24.9); // "Every single month, sitting with the IRS" @ 24.90
const PAUSE_FROM = F(28.3);
const PAUSE_DUR = F(8.9);
const CARD = F(29.4); // "credit card at twenty four percent" @ 29.42
const PUT = F(31.4); // "Put that two fifty toward it" @ 31.42
const REVEAL = F(37.45); // "About three hundred fifty dollars" @ 37.50
const SOONER = F(39.6); // "Just by getting your own money sooner" @ 39.64
const SAME = F(42.35); // "Same paycheck" @ 42.49
const TAXES = F(43.5); // "Same taxes" @ 43.53
const TIMING = F(44.5); // "Different timing" @ 44.55
const PRINT = F(46.3); // "Here's the fine print" @ 46.46
const OWE = F(48.3); // "Withhold too little, and you could owe" @ 48.34
const CREDITS = F(52.2); // "some refunds come from credits" @ 52.21
const ACTION = F(55.9); // "So run the IRS withholding estimator" @ 56.03
const W4 = F(58.75); // "Then update your W four at work" @ 58.79
const TEN = F(60.9); // "It takes ten minutes" @ 60.91
const OUTRO = F(62.95); // loop line @ 63.03
const LOOP = F(65.0);
const END = F(66.5);

const Short105Refund: React.FC = () => {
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
  const saved = Math.round(353 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));
  const months = Math.max(1, Math.min(12, Math.ceil(12 * EASE_INOUT(prog(f, COST + 2, MONTH + 20)))));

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
      <ShortsBackdrop base={INK} glow="#1a2a22" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'BIG TAX REFUND?', color: '#ffffff' },
              { text: "IT'S NOT A BONUS", color: RED },
            ]}
            subtitle="it's a 0% loan you made"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE REFUND" color={TEAL} y={200} at={SETUP} until={F(28.1)} />
        <Kicker text="SAME MONEY" color={GOLD} y={200} at={REVEAL} until={F(46.1)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(62.7)} />

        {/* hook: refund deposit */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', textAlign: 'center' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🏦 DEPOSIT · IRS TREAS 310</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: '#1f8a5a', opacity: Math.max(0.3, hk(THREE)) }}>+$3,000</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: '#1a1d24', opacity: hk(BONUS) }}>feels like a bonus 🎉</div>
            </div>
          </div>
        ) : null}

        {/* what: it's yours */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: RED, textDecoration: 'line-through' }}>bonus</div>
            {chip('your own paycheck, overwithheld', TEAL, Math.max(0.3, r(OWN)), 44)}
            {chip('returned with 0% interest', GOLD, r(ZERO), 48)}
          </div>
        ) : null}

        {/* cost: month counter */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>$3,000 ÷ 12 · MONTH {months}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: '#e6e9ee', opacity: Math.max(0.3, r(MONTH)) }}>$250<span style={{ fontSize: 60, color: MUTED }}>/mo</span></div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: RED, opacity: r(FREE) }}>lent to the IRS, interest-free</div>
          </div>
        ) : null}

        {/* alt: what $250 is */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('$250 = a car payment 🚗', TEAL, Math.max(0.3, r(CAR)), 50)}
            {chip('or most of a grocery bill 🛒', TEAL, r(GROC), 46)}
            {chip('every month, held by the IRS', GOLD, r(IRS), 44)}
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee', opacity: Math.max(0.3, r(CARD)) }}>💳 card at <span style={{ color: RED }}>24%</span></div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: MUTED, opacity: Math.max(0.3, r(PUT)) }}>+$250 toward it monthly</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 68, color: GOLD }}>interest saved $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>INTEREST SAVED</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: TEAL }}>~${saved}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: MUTED, opacity: r(SOONER) }}>just by getting it sooner</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same paycheck', TEAL, 1)}
            {chip('same taxes', TEAL, r(TAXES))}
            {chip('different timing ⏱️', GOLD, r(TIMING))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('withhold too little → you owe', RED, Math.max(0.3, r(OWE)), 44)}
            {chip('…or pay a penalty', RED, r(OWE + F(2.3)), 48)}
            {chip('some credits only come at filing', MUTED, r(CREDITS), 42)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('1. IRS withholding estimator', TEAL, 1, 48)}
            {chip('2. update your W-4 at work', TEAL, r(W4), 48)}
            <div style={{ marginTop: 26, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD, opacity: r(TEN) }}>10 minutes ⏱️</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$250 a month toward a 24% card instead of waiting for a refund. how much interest do you save?" durSec={8.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · everyone's taxes differ · not tax advice
      </div>
    </AbsoluteFill>
  );
};

export default Short105Refund;
