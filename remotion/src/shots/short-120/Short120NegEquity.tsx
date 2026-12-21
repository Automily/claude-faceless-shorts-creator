import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #101: rolling negative equity (immersive, 61.9s)
// =============================================================================
export const compositionConfig = {
  id: 'Short120NegEquity',
  durationInSeconds: 61.9,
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

// THE MATH (illustrative): owe $22,000 on a trade worth $17,000 -> $5,000 negative equity.
// New $30,000 + $5,000 rolled = $35,000 at 8% / 72 mo: $613.66 vs $526.00 -> +$87.67/mo x 72 = $6,312.

const COSTYOU = F(4.4); // "cost you sixty three hundred" @ 4.43
const SETUP = F(6.7);
const WORTH = F(9.1); // "It was worth seventeen" @ 9.16
const NEG = F(11.05); // "That's called negative equity" @ 11.10
const COST = F(14.05);
const ROLL = F(14.6); // "rolled it into your new" @ 14.66
const BORROW = F(17.4); // "Now you're borrowing thirty five" @ 17.46
const PAUSE_FROM = F(20.15);
const PAUSE_DUR = F(5.6);
const REVEAL = F(25.75); // "Sixty three hundred dollars" @ 25.82
const MONTH = F(27.7); // "About eighty eight dollars more" @ 27.77
const ALT = F(31.75); // "And your new car starts out" @ 31.81
const UNDER = F(33.7); // "five thousand underwater" @ 33.77
const SAME = F(37.8); // "paying for two cars" @ 37.87
const ONE = F(39.9); // "and only driving one" @ 39.94
const PRINT = F(42.7); // "Here's the fine print" @ 42.78
const BURY = F(46.0); // "some deals bury the old balance" @ 46.05
const READ = F(49.3); // "read the buyer's order" @ 49.32
const ACTION = F(52.05); // "So pay down the old loan" @ 52.11
const DONT = F(55.25); // "Don't roll the debt" @ 55.31
const OUTRO = F(57.2); // loop line @ 57.26
const LOOP = F(60.5);
const END = F(61.9);

const Short120NegEquity: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const whatOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, COST - 8, COST));
  const costOp = prog(f, COST, COST + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, ALT - 8, ALT));
  const altOp = prog(f, ALT, ALT + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const paid = Math.round(6312 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));
  const loanAmt = 30000 + 5000 * EASE_INOUT(prog(f, ROLL + 20, BORROW));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  // two horizontal bars: owed vs worth
  const bar = (k: string, v: number, max: number, color: string, op: number) => (
    <div style={{ opacity: op, marginTop: 26 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 42, color: '#e6e9ee' }}>
        <span style={{ color: MUTED }}>{k}</span><span>${v.toLocaleString('en-US')}</span>
      </div>
      <div style={{ height: 50, marginTop: 8, borderRadius: 12, background: '#1d232b', overflow: 'hidden' }}>
        <div style={{ width: `${(v / max) * 100}%`, height: '100%', background: color }} />
      </div>
    </div>
  );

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
      <ShortsBackdrop base={INK} glow="#1a2434" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'STILL OWED $5,000', color: '#ffffff' },
              { text: 'COST YOU $6,312', color: RED },
            ]}
            subtitle="rolling negative equity"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="THE TRADE-IN" color={TEAL} y={200} at={SETUP} until={F(19.9)} />
        <Kicker text="TWO CARS, ONE DRIVEN" color={TEAL} y={200} at={ALT} until={F(42.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.0)} />

        {/* hook: buyer's order stub */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🚗 BUYER'S ORDER</div>
              {row('new car', '$30,000', '#1a1d24')}
              {row('old loan rolled in', '+$5,000', '#c0303a')}
              {row('cost of that $5K', '$6,312', '#c0303a', Math.max(0.3, hk(COSTYOU)))}
            </div>
          </div>
        ) : null}

        {/* what: owed vs worth */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: whatOp }}>
            {bar('you owed', 22000, 22000, RED, 1)}
            {bar('car worth', 17000, 22000, TEAL, Math.max(0.3, r(WORTH)))}
            {chip('−$5,000 negative equity', RED, r(NEG), 54)}
          </div>
        ) : null}

        {/* cost: the loan balloons */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>NEW LOAN</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: loanAmt > 30001 ? RED : '#e6e9ee' }}>${Math.round(loanAmt).toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: GOLD, opacity: r(BORROW) }}>$30K car + $5K old debt</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$5,000 at 8%, 6 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED }}>for a car you don't own</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>you pay $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>FOR THE OLD CAR</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>${paid.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: GOLD, opacity: r(MONTH) }}>+$88 every month 📅</div>
          </div>
        ) : null}

        {/* alt + same */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('new car: day one', MUTED, 1, 48)}
            {chip('−$5,000 underwater 🌊', RED, Math.max(0.3, r(UNDER)), 56)}
            {chip('paying for 2 cars 🚗🚗', GOLD, r(SAME), 52)}
            {chip('driving 1', TEAL, r(ONE), 52)}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('rates and terms vary', MUTED, 1, 48)}
            {chip('old balance buried in a bigger price', RED, r(BURY), 44)}
            {chip("read the buyer's order line by line", GOLD, r(READ), 44)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('pay down the old loan first', TEAL, 1, 50)}
            {chip('…or keep the car longer', TEAL, r(F(53.8)), 50)}
            {chip("don't roll the debt ✋", GOLD, r(DONT), 56)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$5,000 of old car debt at 8% for 6 years. how much do you pay for it?" durSec={5.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · rates and terms vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short120NegEquity;
