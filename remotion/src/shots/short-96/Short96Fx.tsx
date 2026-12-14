import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #77: airport currency exchange (immersive, 65.3s)
// =============================================================================
export const compositionConfig = {
  id: 'Short96Fx',
  durationInSeconds: 65.3,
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

// THE MATH: airport booth "zero commission" but rate ~12% worse than mid-market (booth spreads commonly 10%+).
// $1,000 -> ~$880 of value. No-FX-fee card ~ mid-market. Keep ~$120. Illustrative.

const THOUSAND = F(3.9); // "a thousand dollars" @ 3.96
const ZERO = F(5.6); // "Zero commission" @ 5.66
const SETUP = F(8.4);
const TRUE_ = F(9.95); // "That part is true" @ 9.96
const HIDING = F(11.25); // "The fee is hiding in the rate" @ 11.28
const COST = F(13.6);
const TWELVE = F(14.7); // "twelve percent worse" @ 14.75
const BUYS = F(17.2); // "Your thousand buys about 880" @ 17.20
const ALT = F(20.85);
const ATM = F(25.1); // "And a bank ATM abroad" @ 25.14
const PAUSE_FROM = F(28.85);
const PAUSE_DUR = F(5.9);
const REVEAL = F(34.9); // "About a hundred twenty" @ 34.95
const DINNER = F(37.1); // "That's a nice dinner" @ 37.12
const SAME = F(39.45); // "Same money" @ 39.52
const TRIP = F(40.4); // "Same trip" @ 40.44
const BETTER = F(41.35); // "Better rate" @ 41.38
const PRINT = F(42.65); // "Here's the fine print" @ 42.71
const LOCAL = F(44.5); // "When a card machine asks" @ 44.50
const DOLLARS = F(49.3); // "Choosing dollars brings the markup back" @ 49.30
const FEES = F(52.2); // "check your bank's ATM fees" @ 52.24
const ACTION = F(55.5); // "Need some cash" @ 55.54
const FIFTY = F(57.7); // "Exchange fifty" @ 57.71
const OUTRO = F(60.7); // loop line @ 60.76
const LOOP = F(63.8);
const END = F(65.3);

const Short96Fx: React.FC = () => {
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
  const kept = Math.round(120 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));
  const value = Math.round(1000 - 120 * EASE_INOUT(prog(f, BUYS, BUYS + 24)));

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
      <ShortsBackdrop base={INK} glow="#1c2a2e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'AIRPORT CURRENCY BOOTH?', color: '#ffffff' },
              { text: '= ~$120 GONE', color: RED },
            ]}
            subtitle="the fee hides in the rate"
            y={110}
            size={60}
            warm
          />
        </div>

        <Kicker text="NO COMMISSION" color={TEAL} y={200} at={SETUP} until={F(20.6)} />
        <Kicker text="THE REAL RATE" color={GOLD} y={200} at={ALT} until={F(28.6)} />
        <Kicker text="SAME TRIP" color={TEAL} y={200} at={REVEAL} until={F(42.4)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.5)} />

        {/* hook: the booth board */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>💱 CURRENCY EXCHANGE · ARRIVALS</div>
              {row('you hand over', '$1,000', '#1a1d24', Math.max(0.3, hk(THOUSAND)))}
              {row('commission', '$0', '#1f8a70', hk(ZERO))}
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD, opacity: hk(ZERO) }}>✨ ZERO COMMISSION ✨</div>
          </div>
        ) : null}

        {/* what: no commission, fee in the rate */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: whatOp }}>
            {chip('commission: $0 ✓', TEAL, 1, 56)}
            {chip('that part is true', MUTED, r(TRUE_), 50)}
            {chip('the fee hides in the rate 🔍', RED, r(HIDING), 50)}
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: Math.max(0.3, r(TWELVE)) }}>BOOTH RATE · ~12% WORSE</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginTop: 10 }}>YOUR $1,000 BUYS</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: value < 995 ? RED : '#e6e9ee' }}>${value.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: MUTED, opacity: r(BUYS) }}>worth of local cash</div>
          </div>
        ) : null}

        {/* alternative */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('💳 no foreign-fee card', TEAL, 1, 54)}
            {chip('≈ the real rate', TEAL, r(F(23.25)), 50)}
            {chip('🏧 bank ATM abroad beats it too', GOLD, r(ATM), 44)}
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>booth <span style={{ color: RED }}>12% worse</span></div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>card <span style={{ color: TEAL }}>real rate</span></div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>you keep $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>YOU KEEP · PER $1,000</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 160, color: GOLD }}>${kept}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: TEAL, opacity: r(DINNER) }}>a nice dinner 🍝</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same money', TEAL, 1)}
            {chip('same trip', TEAL, r(TRIP))}
            {chip('better rate', GOLD, r(BETTER))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('card machine asks? pay in LOCAL', TEAL, Math.max(0.3, r(LOCAL)), 44)}
            {chip('choosing dollars = markup back ✗', RED, r(DOLLARS), 44)}
            {chip("check your bank's ATM fees", MUTED, r(FEES), 46)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('need cash on landing?', MUTED, 1, 52)}
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD, opacity: r(FIFTY) }}>exchange $50, not $1,000</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$1,000 at the booth vs your card at the real rate. how much do you keep?" durSec={5.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · rates and fees vary by booth and bank · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short96Fx;
