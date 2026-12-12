import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #66: skipping the ESPP (immersive, 64.6s)
// =============================================================================
export const compositionConfig = {
  id: 'Short85Espp',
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

// THE MATH: ESPP buys at 85% of price -> 1/0.85 - 1 = 17.6% gain if sold at purchase. $500/mo = $6,000 per year
// buys $7,058.82 of shares -> +$1,058.82/yr pre-tax; ~30% marginal tax -> ~$741 kept. Plans vary (discount, lookback,
// holding rules); same-day sale assumes no price move.

const SKIPB = F(5.5); // "You skip it" @ 5.54
const RISKY = F(6.95); // "Stocks feel risky" @ 6.98
const SETUP = F(9.05);
const SIX = F(13.1); // "Every six months" @ 13.12
const DISC = F(14.95); // "at a discount" @ 14.96
const K500 = F(16.3); // "Say five hundred a month" @ 16.30
const K6 = F(18.35); // "Six thousand dollars a year" @ 18.36
const K7 = F(21.15); // "seven thousand fifty-nine" @ 21.19
const SELL = F(23.3); // "many plans let you sell the day you get them" @ 23.30
const NOBET = F(26.65); // "bet on the stock" @ 26.69
const PAUSE_FROM = F(28.55);
const PAUSE_DUR = F(5.2);
const REVEAL = F(33.85); // "About seventeen point six percent" @ 33.85
const MONTHS = F(36.3); // "In six months or less" @ 36.30
const YEAR = F(37.95); // "Roughly a thousand fifty-nine" @ 37.95
const SAFE = F(41.15); // "Skipping it isn't playing it safe" @ 41.19
const RAISE = F(43.2); // "It's turning down a raise" @ 43.23
const PRINT = F(45.4); // "Here's the fine print" @ 45.40
const TAXED = F(47.6); // "taxed as income" @ 47.65
const KEEP = F(49.5); // "keep around seven hundred" @ 49.51
const PILE = F(51.65); // "don't let the shares pile up" @ 51.65
const DEPENDS = F(53.95); // "Your paycheck already depends" @ 53.97
const SPREAD = F(56.8); // "Sell, and spread it out" @ 56.83
const OUTRO = F(59.15); // loop line @ 59.19
const LOOP = F(63.3);
const END = F(64.6);

const Short85Espp: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const howOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, K500 - 8, K500));
  const numOp = prog(f, K500, K500 + 8) * (1 - prog(f, SELL - 8, SELL));
  const sellOp = prog(f, SELL, SELL + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, SAFE - 8, SAFE));
  const safeOp = prog(f, SAFE, SAFE + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, PILE - 8, PILE));
  const pileOp = prog(f, PILE, PILE + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const pct = (17.6 * EASE_INOUT(prog(f, REVEAL, REVEAL + 24))).toFixed(1);
  const shares = Math.round(6000 + 1059 * EASE_INOUT(prog(f, K7, K7 + 20)));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const chip = (text: string, color: string, op: number, size = 60) => (
    <div style={{ opacity: op, marginTop: 24, padding: '22px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${color}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: size, color: '#e6e9ee', textAlign: 'center' }}>{text}</div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a2e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'YOU SKIPPED THE STOCK PLAN', color: '#ffffff' },
              { text: '= YOU SKIPPED A RAISE', color: RED },
            ]}
            subtitle="15% off your company's stock"
            y={110}
            size={66}
            warm
          />
        </div>

        <Kicker text="HOW IT WORKS" color={TEAL} y={200} at={SETUP} until={F(28.3)} />
        <Kicker text="IF YOU SELL RIGHT AWAY" color={TEAL} y={200} at={REVEAL} until={F(45.2)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.0)} />

        {/* hook: the benefits enrollment card */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 480, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>BENEFITS ENROLLMENT</div>
              <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: '#1a1d24' }}>Employee Stock Purchase Plan</div>
              <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: '#1a7a6a' }}>15% off</div>
              <div style={{ display: 'flex', gap: 20, marginTop: 20 }}>
                <div style={{ flex: 1, padding: '16px 0', borderRadius: 14, border: '3px solid #1a7a6a', textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: '#1a7a6a' }}>Enroll</div>
                <div style={{ flex: 1, padding: '16px 0', borderRadius: 14, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: '#ffffff', background: hk(SKIPB) > 0.5 ? '#c8323e' : '#a0a6b0' }}>Skip</div>
              </div>
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED, opacity: hk(RISKY) }}>"stocks feel risky" 😬</div>
          </div>
        ) : null}

        {/* how it works */}
        {howOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: howOp }}>
            {chip('💵 part of each paycheck', TEAL, r(SETUP))}
            {chip('📅 every 6 months', TEAL, r(SIX))}
            {chip('📈 buys shares at −15%', GOLD, r(DISC))}
          </div>
        ) : null}

        {/* the numbers */}
        {numOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: numOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: '#e6e9ee' }}>$500/mo</div>
            <div style={{ marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: '#e6e9ee', opacity: r(K6) }}>= $6,000 a year</div>
            <div style={{ marginTop: 30, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(K7) }}>BUYS SHARES WORTH</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: TEAL, opacity: r(K7) }}>${shares.toLocaleString('en-US')}</div>
          </div>
        ) : null}

        {/* sell the same day */}
        {sellOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 540, opacity: sellOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: TEAL }}>sell the day you get them ✓</div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee', opacity: r(NOBET) }}>no bet on the stock 🎲❌</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 62, color: '#e6e9ee' }}>pay $85 · sell for $100</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 68, color: GOLD }}>your return: ?%</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 170, color: TEAL }}>+{pct}%</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: MUTED, opacity: r(MONTHS) }}>IN 6 MONTHS OR LESS</div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: GOLD, opacity: r(YEAR) }}>≈ +$1,059/yr</div>
          </div>
        ) : null}

        {/* skipping is not safe */}
        {safeOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 560, opacity: safeOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: '#e6e9ee' }}>skipping ≠ safe</div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: RED, opacity: r(RAISE) }}>= turning down a raise</div>
          </div>
        ) : null}

        {/* fine print: taxes */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: printOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: '#e6e9ee' }}>+$1,059 discount</div>
            {chip('🧾 taxed as income', RED, r(TAXED), 60)}
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: TEAL, opacity: r(KEEP) }}>keep ≈ $700+</div>
          </div>
        ) : null}

        {/* don't pile up */}
        {pileOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: pileOp, textAlign: 'center' }}>
            <div style={{ fontSize: 130 }}>🧺🥚🥚🥚</div>
            <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee', opacity: r(DEPENDS) }}>your paycheck + your shares</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED, opacity: r(DEPENDS) }}>= same company</div>
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD, opacity: r(SPREAD) }}>sell → spread it out</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="buy at 15% off, sell right away. what return did you earn?" durSec={5.2} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · plans and price moves vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short85Espp;
