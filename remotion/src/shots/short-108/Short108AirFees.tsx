import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #89: airline bag and seat fees (immersive, 65.6s)
// =============================================================================
export const compositionConfig = {
  id: 'Short108AirFees',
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

// THE MATH: 4 basic-economy tickets = $1,200. First checked bag ~$35 each way (major US airlines, 2024+): 4 x 2 x $35 = $280.
// Seat selection ~$30/seat each way (varies widely): 4 x 2 x $30 = $240. Total $1,720 = +43%. Illustrative.

const FOUR = F(2.55); // "Four tickets" @ 2.59
const BASIC = F(3.6); // "Basic economy" @ 3.62
const BOOK = F(4.9); // "You click book" @ 4.92
const GOING = F(5.95); // "Then the checkout keeps going" @ 5.97
const SETUP = F(7.75);
const BAGS = F(7.85); // "Bags, thirty five dollars each way" @ 7.89
const SEATS = F(10.8); // "Seats together, about thirty each" @ 10.83
const COST = F(14.1);
const B280 = F(16.65); // "Two eighty" @ 16.69
const S4 = F(18.2); // "Four seats, two flights" @ 18.26
const S240 = F(20.6); // "Another two forty" @ 20.64
const PAUSE_FROM = F(22.65);
const PAUSE_DUR = F(6.9);
const REVEAL = F(29.6); // "Seventeen hundred twenty dollars" @ 29.67
const PCT = F(32.25); // "Over forty percent more" @ 32.30
const ALT = F(35.55); // "Now compare" @ 35.64
const REG = F(37.25); // "Regular economy may include your seats" @ 37.29
const CARD = F(40.3); // "some airline cards give a free first checked bag" @ 40.34
const SAME = F(44.1); // "Same plane" @ 44.18
const SBAGS = F(44.95); // "Same bags" @ 44.97
const TOTAL = F(46.0); // "Very different total" @ 46.04
const PRINT = F(48.05); // "Here's the fine print" @ 48.14
const VARY = F(49.8); // "Fees vary by airline and fare" @ 49.81
const BLOCK = F(52.25); // "basic economy can block seat picks" @ 52.26
const ACTION = F(55.6); // "So add the bags and seats first" @ 55.70
const COMPARE = F(58.2); // "Then compare totals, not fares" @ 58.21
const OUTRO = F(61.45); // loop line @ 61.50
const LOOP = F(64.2);
const END = F(65.6);

const Short108AirFees: React.FC = () => {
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
  const altOp = prog(f, ALT, ALT + 8) * (1 - prog(f, SAME - 8, SAME));
  const sameOp = prog(f, SAME, SAME + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const total = Math.round(1200 + 520 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));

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
      <ShortsBackdrop base={INK} glow="#1a2434" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$1,200 FAMILY FLIGHT', color: '#ffffff' },
              { text: '= $1,720 AT CHECKOUT', color: RED },
            ]}
            subtitle="bags + seats, added up"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="THE ADD-ONS" color={TEAL} y={200} at={SETUP} until={F(22.4)} />
        <Kicker text="COMPARE" color={TEAL} y={200} at={ALT} until={F(47.8)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(61.2)} />

        {/* hook: booking card */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>✈️ ROUND TRIP · 4 TRAVELERS</div>
              {row('fare', '$1,200', '#1a1d24')}
              {row('4 tickets · basic economy', '✓', '#1a1d24', Math.max(0.3, hk(BASIC)))}
              {row('booked', '✅', '#1f8a5a', hk(BOOK))}
            </div>
            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: GOLD, opacity: hk(GOING) }}>checkout keeps going… ⏳</div>
          </div>
        ) : null}

        {/* what: the fees */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {chip('🧳 bag: $35 each way', GOLD, Math.max(0.3, r(BAGS)), 52)}
            {chip('💺 seats together: ~$30 each way', GOLD, r(SEATS), 44)}
          </div>
        ) : null}

        {/* cost: totals */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp }}>
            {row('🧳 4 bags × 2 flights', '$280', RED, Math.max(0.3, r(B280)))}
            {row('💺 4 seats × 2 flights', '$240', RED, Math.max(0.3, r(S240)))}
            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: r(S240) }}>+$520</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee' }}>$1,200 fare</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: MUTED }}>+ bags + seats</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>real cost $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>THE REAL TOTAL</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: RED, opacity: r(PCT) }}>+43% vs the price you clicked</div>
          </div>
        ) : null}

        {/* alt */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('regular economy may include seats', TEAL, Math.max(0.3, r(REG)), 42)}
            {chip('airline card: free 1st checked bag 💳', TEAL, r(CARD), 40)}
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same plane ✈️', TEAL, 1)}
            {chip('same bags', TEAL, r(SBAGS))}
            {chip('very different total', GOLD, r(TOTAL))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('fees vary by airline + fare', MUTED, Math.max(0.3, r(VARY)), 46)}
            {chip('basic economy can block', RED, r(BLOCK), 48)}
            {chip('seat picks entirely 🚫', RED, r(BLOCK + 40), 48)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('1. add bags + seats first', TEAL, 1, 50)}
            {chip('2. compare totals, not fares', GOLD, r(COMPARE), 48)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$1,200 fare, plus bags, plus seats for 4. what did the trip really cost?" durSec={6.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · fees vary by airline and fare · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short108AirFees;
