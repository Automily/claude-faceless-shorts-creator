import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #134: the free shipping threshold trap (immersive, 66.5s)
// =============================================================================
export const compositionConfig = {
  id: 'Short153Shipping',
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

// THE MATH: $15 unneeded add-on - $6 shipping avoided = $9 lost/order x 24 orders = $216/yr x 10 = $2,160. Illustrative.

const ADD = F(1.5); // "add fifteen dollars more" @ 1.51
const SOMETHING = F(4.3); // "So you add something" @ 4.34
const LOST = F(5.35); // "You just lost money" @ 5.36
const SETUP = F(7.3);
const SIX = F(7.9); // "Shipping was six dollars" @ 7.91
const FIFTEEN = F(9.4); // "The thing you grabbed was fifteen" @ 9.39
const WORD = F(12.4); // "You needed the word free" @ 12.41
const COST = F(14.6);
const NINE = F(14.9); // "nine dollars lost" @ 14.94
const TWICE = F(17.2); // "Twice a month" @ 17.22
const PAUSE_FROM = F(20.4);
const PAUSE_DUR = F(5.6);
const REVEAL = F(26.05); // "Twenty-one hundred sixty" @ 26.06
const ALT = F(30.5); // "Pay the six dollars" @ 30.50
const BUNDLE = F(32.4); // "Or wait, and bundle" @ 32.40
const STORE = F(36.0); // "pick it up in the store" @ 36.03
const TAB = F(38.05); // "close the tab" @ 38.05
const PRINT = F(42.15); // "Here's the fine print" @ 42.18
const ANYWAY = F(43.8); // "If the add-on is something you'd buy" @ 43.82
const REALLY = F(48.15); // "then free shipping really is free" @ 48.16
const TRAP = F(50.55); // "The trap is only" @ 50.57
const ACTION = F(53.75); // "So next time" @ 53.78
const WOULD = F(55.45); // "would I buy this" @ 55.49
const PAYSIX = F(58.4); // "If not, just pay the six" @ 58.40
const OUTRO = F(61.15); // loop line @ 61.20
const LOOP = F(65.1);
const END = F(66.5);

const Short153Shipping: React.FC = () => {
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
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const total = Math.round(2160 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

  const cart = (op: number) => (
    <div style={{ width: 760, margin: '0 auto', padding: '26px 34px', borderRadius: 18, background: '#f4f2ec', opacity: op, textAlign: 'left', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 34, color: '#2a2e36' }}>
      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, marginBottom: 14 }}>🛒 Your cart · $35.00</div>
      <div style={{ height: 22, borderRadius: 11, background: '#d8d4cc', overflow: 'hidden' }}>
        <div style={{ width: `${70 + 30 * hk(SOMETHING)}%`, height: '100%', background: hk(SOMETHING) > 0.5 ? TEAL : GOLD }} />
      </div>
      <div style={{ marginTop: 14, color: RED, opacity: Math.max(0.35, hk(ADD)) }}>Add $15.00 more for FREE shipping!</div>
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
        <div style={{ opacity: Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18)) }}>
          <BigTitle
            lines={[
              { text: '"FREE" SHIPPING', color: '#ffffff' },
              { text: 'COSTS $9', color: RED },
            ]}
            subtitle="every order"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE CART" color={TEAL} y={200} at={SETUP} until={F(20.1)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(41.9)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.9)} />

        {/* hook */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 500, opacity: hookOp, textAlign: 'center' }}>
            {cart(1)}
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: RED, opacity: hk(LOST) }}>you just lost money</div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp, textAlign: 'center' }}>
            {chip('shipping: $6', TEAL, Math.max(0.3, r(SIX)), 48)}
            {chip('the add-on: $15', RED, r(FIFTEEN), 48)}
            {chip('you needed the word "free"', GOLD, r(WORD), 42)}
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: costOp, textAlign: 'center' }}>
            {chip('$15 − $6 = $9 lost', RED, Math.max(0.3, r(NINE)), 48)}
            {chip('× 2 orders a month', GOLD, r(TWICE), 44)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 104, color: RED, marginTop: 16, opacity: r(TWICE + 30) }}>$216/yr</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$216 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>"free": $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16 }}>for "free"</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('pay the $6', TEAL, 1, 46)}
              {chip('bundle with a real order', TEAL, r(BUNDLE), 44)}
              {chip('free in-store pickup', TEAL, r(STORE), 44)}
              {chip('close the tab · decide tomorrow', GOLD, r(TAB), 40)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp, textAlign: 'center' }}>
            {chip("add-on you'd buy anyway?", GOLD, Math.max(0.3, r(ANYWAY)), 44)}
            {chip('(soap, paper towels)', MUTED, Math.max(0.3, r(ANYWAY + 60)), 40)}
            {chip('then free really is free', TEAL, r(REALLY), 44)}
            {chip("the trap: stuff you didn't need", RED, r(TRAP), 40)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('next time, ask:', GOLD, 1, 46)}
            {chip('would I buy this anyway?', TEAL, r(WOULD), 46)}
            {chip('if not: just pay the $6', TEAL, r(PAYSIX), 46)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$216 a year, for ten years. what does free shipping really cost you?" durSec={5.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short153Shipping;
