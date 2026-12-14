import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #79: the 84-month car loan (immersive, 65.3s)
// =============================================================================
export const compositionConfig = {
  id: 'Short98Long',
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

// THE MATH: $35,000 at 9% APR. 84 mo -> $563.12/mo, total interest $12,302. 60 mo -> $726.54/mo, interest $8,593.
// Difference ~$3,709 (same rate; longer terms often carry higher rates, so real gap is often larger). Illustrative.

const UNDER = F(3.4); // "under six hundred" @ 3.40
const SMILE = F(5.1); // "He comes back smiling" @ 5.15
const FIVE63 = F(6.35); // "Five sixty three" @ 6.38
const EIGHTY4 = F(7.8); // "Eighty four months" @ 7.80
const SETUP = F(9.2);
const STRETCH = F(12.1); // "just stretched out" @ 12.10
const COST = F(15.85);
const INTEREST = F(19.0); // "seven years of interest" @ 19.03
const ALT = F(22.3);
const SEVEN27 = F(24.0); // "seven twenty seven" @ 24.01
const INT60 = F(26.0); // "Interest, about eighty six hundred" @ 25.99
const PAUSE_FROM = F(29.1);
const PAUSE_DUR = F(7.9);
const REVEAL = F(37.05); // "About thirty seven hundred" @ 37.06
const EXTRA = F(39.25); // "Plus two extra years" @ 39.27
const SAME = F(41.6); // "Same car" @ 41.67
const PRICE = F(42.4); // "Same price" @ 42.45
const RATE = F(43.2); // "Same rate" @ 43.21
const PRINT = F(44.6); // "Here's the fine print" @ 44.68
const HIGHER = F(46.55); // "Longer loans often carry higher rates" @ 46.58
const OWE = F(51.1); // "And for years, you can owe more" @ 51.10
const ACTION = F(55.1); // "So negotiate the price" @ 55.14
const NOTPAY = F(56.65); // "not the payment" @ 56.67
const SHORT = F(57.7); // "Then pick the shortest term" @ 57.74
const OUTRO = F(60.9); // loop line @ 60.97
const LOOP = F(63.8);
const END = F(65.3);

const Short98Long: React.FC = () => {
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
  const more = Math.round(3709 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));
  const int84 = Math.round(12302 * EASE_INOUT(prog(f, COST + 6, INTEREST + 30)));
  const stretch = EASE_INOUT(prog(f, STRETCH - 4, STRETCH + 16));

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
              { text: 'AN 84-MONTH CAR LOAN?', color: '#ffffff' },
              { text: '= ~$3,700 EXTRA', color: RED },
            ]}
            subtitle="same car, same price, same rate"
            y={110}
            size={62}
            warm
          />
        </div>

        <Kicker text="SEVEN YEARS" color={TEAL} y={200} at={SETUP} until={F(22.0)} />
        <Kicker text="FIVE YEARS" color={GOLD} y={200} at={ALT} until={F(28.8)} />
        <Kicker text="SAME EVERYTHING" color={TEAL} y={200} at={REVEAL} until={F(44.4)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.7)} />

        {/* hook: the four-square sheet */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🚗 DEAL SHEET</div>
              {row('you want', 'under $600', '#1a1d24', Math.max(0.3, hk(UNDER)))}
              {row('payment', '$563/mo', '#1f8a70', hk(FIVE63))}
              {row('term', '84 months', '#c8323e', hk(EIGHTY4))}
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontSize: 80, opacity: hk(SMILE) }}>😁</div>
          </div>
        ) : null}

        {/* what: stretched out */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: '#e6e9ee' }}>7 YEARS</div>
            <div style={{ margin: '24px auto 0', height: 60, borderRadius: 14, width: 420 + 360 * stretch, background: RED }} />
            <div style={{ marginTop: 26, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: MUTED }}>same car · same price</div>
            <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: GOLD, opacity: r(F(13.55)) }}>just stretched out</div>
          </div>
        ) : null}

        {/* cost: 84 months */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>$35,000 · 9% · 84 MONTHS</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginTop: 10, opacity: Math.max(0.3, r(INTEREST)) }}>INTEREST</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>${int84.toLocaleString('en-US')}</div>
          </div>
        ) : null}

        {/* 60 months */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: altOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>SAME LOAN · 60 MONTHS</div>
              {row('payment', '$727/mo', '#1a1d24', Math.max(0.3, r(SEVEN27)))}
              {row('interest', '~$8,600', '#1f8a70', Math.max(0.3, r(INT60)))}
            </div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}><span style={{ color: RED }}>$563</span> × 7 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}><span style={{ color: TEAL }}>$727</span> × 5 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 68, color: GOLD }}>long loan costs $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>EXTRA INTEREST</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 160, color: RED }}>${more.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: r(EXTRA) }}>+ 2 more years of payments</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same car', TEAL, 1)}
            {chip('same price', TEAL, r(PRICE))}
            {chip('same rate', GOLD, r(RATE))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('longer loans often = higher rates', RED, Math.max(0.3, r(HIGHER)), 44)}
            {chip('→ the real gap can be bigger', MUTED, r(F(48.8)), 46)}
            {chip('you can owe more than it’s worth', RED, r(OWE), 44)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('negotiate the PRICE ✓', TEAL, 1, 52)}
            {chip('not the payment ✗', RED, r(NOTPAY), 52)}
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: r(SHORT) }}>shortest term you can afford</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$563 for 7 years vs $727 for 5. what does the long loan cost you?" durSec={7.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · $35K at 9% APR · rates vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short98Long;
