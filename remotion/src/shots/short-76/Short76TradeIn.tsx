import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #57: the trade-in lowball (immersive, 64.6s)
// =============================================================================
export const compositionConfig = {
  id: 'Short76TradeIn',
  durationInSeconds: 64.6,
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

// THE MATH: dealer trade offer $11,500 vs ~$15,000 private party -> $3,500 gap.
// Most states tax only (new price - trade): 7% x $11,500 = $805 saved -> real gap ≈ $2,695 ≈ $2,700. Illustrative.

const OFFER = F(2.75); // "offers eleven-five" @ 2.79
const YES = F(4.2); // "say yes" @ 4.25
const SETUP = F(7.8);
const PRIVATE = F(9.2); // "fifteen thousand" @ 9.22
const GAP = F(11.3); // "thirty-five hundred" @ 11.33
const RESELL = F(14.85); // "even more" @ 14.89
const MARGIN = F(16.35); // "margin" @ 16.38
const HIDDEN = F(18.7); // "And it's hidden" @ 18.74
const BUNDLE = F(20.1); // "bundle" @ 20.13
const ONE = F(22.9); // "one number" @ 22.96
const PAUSE_FROM = F(26.6);
const PAUSE_DUR = F(9.0);
const TAXCUT = F(29.65); // "cuts the sales tax" @ 29.68
const REVEAL = F(35.7); // "With seven percent sales tax" @ 35.78
const K800 = F(38.95); // "eight hundred" @ 38.98
const REAL = F(41.2); // "real gap" @ 41.23
const K2700 = F(42.0); // "twenty-seven hundred" @ 42.06
const CONV = F(44.0); // "convenience" @ 44.06
const PRINT = F(45.6); // "Here's the fine print" @ 45.65
const OFFERS = F(48.85); // "two or three instant online offers" @ 48.90
const TEN = F(51.2); // "ten minutes" @ 51.26
const NEGO = F(52.2); // "Then negotiate" @ 52.25
const AFTER = F(55.3); // "Bring up the trade only after" @ 55.32
const BEAT = F(57.8); // "Make them beat your best offer" @ 57.82
const OUTRO = F(59.9); // loop line @ 59.98
const LOOP = F(63.3);
const END = F(64.6);

const Short76TradeIn: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const gapOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, HIDDEN - 8, HIDDEN));
  const hideOp = prog(f, HIDDEN, HIDDEN + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const merge = EASE_INOUT(prog(f, ONE - 10, ONE + 14));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 6, REVEAL));
  const revOp = prog(f, REVEAL, REVEAL + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, NEGO - 8, NEGO));
  const negoOp = prog(f, NEGO, NEGO + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const card = (label: string, amt: string, color: string, op: number) => (
    <div style={{ opacity: op, flex: 1, textAlign: 'center', background: '#1d232b', border: `5px solid ${color}`, borderRadius: 20, padding: '20px 8px' }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>{label}</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 76, color }}>{amt}</div>
    </div>
  );

  const bar = (label: string, w: number, color: string, amt: string, op: number) => (
    <div style={{ opacity: op, marginTop: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>
        <span>{label}</span>
        <span style={{ color }}>{amt}</span>
      </div>
      <div style={{ marginTop: 8, height: 64, width: `${w * 100}%`, borderRadius: 14, background: color, opacity: 0.85 }} />
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2230" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'WORTH $15,000', color: TEAL },
              { text: 'DEALER: $11,500', color: RED },
            ]}
            subtitle="the trade-in lowball"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="THE GAP" color={RED} y={200} at={SETUP} until={F(26.3)} />
        <Kicker text="THE TAX CREDIT" color={TEAL} y={200} at={REVEAL} until={F(45.4)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.7)} />

        {/* hook: the offer */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ fontSize: 190, lineHeight: 1 }}>🚙</div>
            <div style={{ marginTop: 30, display: 'inline-block', padding: '24px 44px', borderRadius: 20, background: '#1a0f12', border: `6px solid ${RED}`, boxShadow: '0 0 60px rgba(239,95,107,0.3)', opacity: hk(OFFER) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>TRADE-IN OFFER</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: RED, lineHeight: 1.05 }}>$11,500</div>
            </div>
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee', opacity: hk(YES) }}>"sure, deal." 🤝</div>
          </div>
        ) : null}

        {/* the gap */}
        {gapOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: gapOp }}>
            {bar('DEALER OFFER', 11500 / 17000, RED, '$11,500', 1)}
            {bar('PRIVATE SALE', 15000 / 17000, TEAL, '~$15,000', r(PRIVATE))}
            {bar('DEALER RESELLS', 1, GOLD, 'even more', r(RESELL))}
            <div style={{ marginTop: 40, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: RED, opacity: r(GAP) }}>−$3,500</div>
            <div style={{ textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(MARGIN) }}>their margin, built into your trade</div>
          </div>
        ) : null}

        {/* hidden: three numbers merge into one payment */}
        {hideOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: hideOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', gap: 20, opacity: r(HIDDEN) * (1 - merge * 0.85), transform: `scale(${1 - merge * 0.25}) translateY(${merge * 80}px)` }}>
              {card('TRADE', '?', MUTED, 1)}
              {card('PRICE', '?', MUTED, 1)}
              {card('RATE', '?', MUTED, 1)}
            </div>
            <div style={{ marginTop: 40, padding: '28px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}`, opacity: r(ONE) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>YOUR NEW PAYMENT</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: GOLD }}>$489/mo</div>
            </div>
            <div style={{ marginTop: 24, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: RED, opacity: r(F(24.5)) }}>where did $3,500 go?</div>
          </div>
        ) : null}

        {/* the quiz during the pause */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '26px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: r(TAXCUT) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>MOST STATES TAX ONLY</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee', marginTop: 8 }}>new price − trade</div>
            </div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 100, color: RED }}>−$3,500 + ?</div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>7% × $11,500</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: TEAL, opacity: r(K800) }}>+$805 tax saved</div>
            <div style={{ marginTop: 30, height: 4, background: '#2a323d', opacity: r(REAL) }} />
            <div style={{ marginTop: 24, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(REAL) }}>$3,500 − $805 = REAL COST</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 160, color: RED, opacity: r(K2700) }}>≈ $2,700</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: GOLD, opacity: r(CONV) }}>the price of convenience</div>
          </div>
        ) : null}

        {/* fine print: instant offers */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: printOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>BEFORE YOU WALK IN</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 24 }}>
              {['$13,900', '$14,200', '$14,600'].map((v, i) => (
                <div key={v} style={{ opacity: r(OFFERS + i * 6), display: 'flex', justifyContent: 'space-between', padding: '18px 30px', borderRadius: 18, background: '#1d232b', border: `4px solid ${TEAL}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: '#e6e9ee' }}>
                  <span>instant offer {i + 1}</span>
                  <span style={{ color: TEAL }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD, opacity: r(TEN) }}>⏱ 10 minutes</div>
          </div>
        ) : null}

        {/* fine print: order of negotiation */}
        {negoOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: negoOp }}>
            {[
              ['1', 'new car price', NEGO, TEAL],
              ['2', 'then the trade', AFTER, GOLD],
              ['3', '"beat $14,600"', BEAT, RED],
            ].map(([n, t, at, c]) => (
              <div key={n as string} style={{ opacity: r(at as number), display: 'flex', alignItems: 'center', gap: 30, marginTop: 30 }}>
                <div style={{ width: 110, height: 110, borderRadius: 55, border: `6px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: c as string }}>{n}</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee' }}>{t}</div>
              </div>
            ))}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="the trade cuts your sales tax. what did the easy trade really cost?" durSec={9.0} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · tax rules vary by state · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short76TradeIn;
