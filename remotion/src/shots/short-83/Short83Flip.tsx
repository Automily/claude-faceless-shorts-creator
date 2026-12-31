import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #64: selling a house after two years (immersive, 65.2s)
// =============================================================================
export const compositionConfig = {
  id: 'Short83Flip',
  durationInSeconds: 65.2,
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

// THE MATH: $350k house, 10% down, $315k @ 6.5%/30y -> $1,991/mo. 24 months: principal ~$7,280, interest ~$40,500.
// Value at +3%/yr: $371,315 (+$21,315). Buy closing ~3% = $10,500; sell commission+fees ~6% = $21,000.
// In: $28.6k. Out: $31.5k. Net ~ -$2.9k, plus ~$40.5k interest paid. Illustrative; costs vary by market.

const JOB = F(3.3); // "Two years later" @ 3.31
const SELLH = F(6.05); // "You sell" @ 6.06
const EASY = F(7.4); // "Easy profit" @ 7.43
const SETUP = F(9.05);
const BUYC = F(9.5); // "buying a house costs money" @ 9.52
const SELLC = F(11.45); // "Selling one costs even more" @ 11.47
const COSTS = F(14.05); // "Closing costs" @ 14.08
const P3 = F(15.85); // "about three percent" @ 15.88
const K105 = F(17.4); // "Ten thousand five hundred" @ 17.40
const AGENT = F(19.65); // "Agent commissions" @ 19.68
const P6 = F(22.8); // "six percent" @ 23.14
const K21 = F(24.55); // "Twenty-one thousand" @ 24.58
const PAUSE_FROM = F(26.65);
const PAUSE_DUR = F(6.3);
const REVEAL = F(33.0); // "It's worth about three seventy-one" @ 33.02
const GROW = F(35.55); // "Twenty-one thousand of growth" @ 35.59
const PAID = F(37.45); // "seven thousand of loan paid down" @ 37.45
const IN = F(39.55); // "Twenty-eight thousand in" @ 39.57
const OUT = F(41.4); // "Thirty-one five out" @ 41.42
const DOWN = F(42.9); // "You're down about three thousand" @ 42.92
const INTEREST = F(44.75); // "Plus forty thousand in interest" @ 44.76
const PRINT = F(47.0); // "Here's the fine print" @ 47.03
const FIVE = F(48.65); // "If you might move within about five years" @ 48.68
const RENT = F(50.8); // "renting often wins" @ 50.80
const RUN = F(52.35); // "Run the numbers" @ 52.36
const NEG = F(53.8); // "And if you do sell" @ 53.80
const NEGO = F(55.15); // "commissions are negotiable" @ 55.17
const ASK = F(57.05); // "Ask before you sign the listing" @ 57.06
const OUTRO = F(59.3); // loop line @ 59.33
const LOOP = F(64.1);
const END = F(65.2);

const Short83Flip: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const tripOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, COSTS - 8, COSTS));
  const costOp = prog(f, COSTS, COSTS + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const valOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, IN - 8, IN));
  const netOp = prog(f, IN, IN + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, NEG - 8, NEG));
  const negOp = prog(f, NEG, NEG + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const worth = Math.round(350000 + 21315 * EASE_INOUT(prog(f, REVEAL + 6, REVEAL + 36)));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const lineRow = (label: string, amt: string, color: string, op: number, big = false) => (
    <div style={{ opacity: op, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '20px 0', borderTop: '3px solid #2c3440', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: big ? 64 : 48 }}>
      <span style={{ color: '#e6e9ee', whiteSpace: 'nowrap' }}>{label}</span>
      <span style={{ color, whiteSpace: 'nowrap' }}>{amt}</span>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a2e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$350K HOUSE · SOLD IN 2 YRS', color: '#ffffff' },
              { text: '= YOU LOSE MONEY', color: RED },
            ]}
            subtitle="the round-trip cost of a house"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE ROUND TRIP" color={RED} y={200} at={SETUP} until={F(26.4)} />
        <Kicker text="2 YEARS LATER" color={GOLD} y={200} at={REVEAL} until={F(46.8)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.1)} />

        {/* hook: the house, then SOLD */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 190, width: 700, top: 470, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ position: 'relative', borderRadius: 30, padding: '30px 30px 24px', background: '#1d232b', border: '5px solid #2c3440' }}>
              <div style={{ fontSize: 200, lineHeight: '220px' }}>🏡</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: '#ffffff' }}>$350,000</div>
              <div style={{ position: 'absolute', right: -30, top: 30, padding: '10px 26px', borderRadius: 12, background: RED, transform: 'rotate(10deg)', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: '#ffffff', opacity: hk(SELLH) }}>SOLD</div>
            </div>
            <div style={{ marginTop: 26, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: MUTED, opacity: hk(JOB) }}>2 YEARS LATER · NEW JOB ✈️</div>
            <div style={{ marginTop: 18, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: TEAL, opacity: hk(EASY) }}>"easy profit, right?" 🙂</div>
          </div>
        ) : null}

        {/* buy costs, sell costs more */}
        {tripOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 560, opacity: tripOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: '#e6e9ee', opacity: r(BUYC) }}>BUY → 💸</div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: RED, opacity: r(SELLC) }}>SELL → 💸💸</div>
            <div style={{ marginTop: 30, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(SELLC) }}>before the market does anything</div>
          </div>
        ) : null}

        {/* the costs ledger */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: costOp }}>
            {lineRow('buy: ~3% closing', r(K105) > 0.5 ? '−$10,500' : '', RED, r(COSTS))}
            {lineRow('sell: ~6% agent + fees', r(K21) > 0.5 ? '−$21,000' : '', RED, r(AGENT))}
            {lineRow('round trip', '−$31,500', RED, r(K21 + 12), true)}
            <div style={{ marginTop: 20, textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED, opacity: r(P6) }}>on a $350,000 house</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontSize: 110 }}>🏡📈</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 62, color: '#e6e9ee' }}>+3% a year · 2 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 68, color: GOLD }}>ahead or behind?</div>
            </div>
          </div>
        ) : null}

        {/* what you gained */}
        {valOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: valOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>WORTH NOW</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: '#ffffff' }}>${worth.toLocaleString('en-US')}</div>
            <div style={{ marginTop: 20 }}>
              {lineRow('growth', '+$21,315', TEAL, r(GROW))}
              {lineRow('loan paid down', '+$7,280', TEAL, r(PAID))}
            </div>
          </div>
        ) : null}

        {/* in vs out */}
        {netOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: netOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', gap: 24 }}>
              <div style={{ flex: 1, padding: '24px 10px', borderRadius: 22, border: `5px solid ${TEAL}`, background: '#1d232b' }}>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>IN</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 76, color: TEAL }}>$28,600</div>
              </div>
              <div style={{ flex: 1, padding: '24px 10px', borderRadius: 22, border: `5px solid ${RED}`, background: '#1d232b', opacity: r(OUT) }}>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>OUT</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 76, color: RED }}>$31,500</div>
              </div>
            </div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: RED, opacity: r(DOWN) }}>≈ −$3,000</div>
            <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: '#e6e9ee', opacity: r(INTEREST) }}>+ <span style={{ color: RED }}>$40,500</span> interest paid</div>
          </div>
        ) : null}

        {/* fine print: 5 years */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: printOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee', opacity: r(FIVE) }}>moving within ~5 years?</div>
            <div style={{ marginTop: 30, padding: '26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${TEAL}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: TEAL, opacity: r(RENT) }}>🔑 renting often wins</div>
            <div style={{ marginTop: 30, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: GOLD, opacity: r(RUN) }}>RUN THE NUMBERS FIRST</div>
          </div>
        ) : null}

        {/* negotiate commission */}
        {negOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: negOp, textAlign: 'center' }}>
            <div style={{ fontSize: 160 }}>🤝</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD, opacity: r(NEGO) }}>commission is negotiable</div>
            <div style={{ marginTop: 26, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#e6e9ee', opacity: r(ASK) }}>ask <span style={{ color: RED }}>before</span> you sign the listing</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="your house rose 3% a year. after 2 years, ahead or behind?" durSec={6.3} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · 10% down at 6.5% · costs vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short83Flip;
