import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #33: the 72-month car loan (immersive, 66.4s)
// =============================================================================
export const compositionConfig = {
  id: 'Short52CarLoan',
  durationInSeconds: 66.4,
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

// THE MATH: $30,000 @ 7% APR. 48 mo: $718.39/mo, $4,482.59 interest. 72 mo: $511.47/mo, $6,825.85 interest.
// Difference $2,343.26 (same APR assumed; longer terms usually priced higher → gap bigger).

const ASK = F(1.7); // "what monthly payment" @ 1.72
const SAY = F(4.25); // "about five hundred" @ 4.30
const COST = F(6.25); // "over two thousand dollars" @ 6.28
const PRICE = F(8.35); // "thirty thousand" @ 8.40
const P48 = F(12.7); // "seven eighteen" @ 12.75
const TOO = F(14.2); // "Too much" @ 14.24
const P72 = F(17.25); // "Five eleven" @ 17.27
const SIGN = F(18.7); // "You sign" @ 18.74
const DEAL = F(19.85); // "feels like a deal" @ 19.87
const PAUSE_FROM = F(21.7);
const PAUSE_DUR = F(6.2);
const LEDGER = F(28.95); // "Four years" @ 28.98
const I48 = F(30.35); // "four thousand, four hundred eighty-three" @ 30.39
const L72 = F(34.7); // "Six years" @ 34.73
const I72 = F(36.1); // "six thousand, eight hundred twenty-six" @ 36.12
const DIFF = F(40.4); // "two thousand, three hundred forty-three" @ 40.41
const WARR = F(44.95); // "by year five, the factory warranty is gone" @ 44.96
const GONE = F(47.45); // "gone" @ 47.49
const REPAIR = F(48.55); // "making payments and paying for repairs" @ 48.56
const TWIST = F(52.15); // "Longer loans usually carry higher rates" @ 52.20
const SHOP = F(55.55); // "shop the total price" @ 55.60
const FITS = F(58.65); // "If only the six-year payment fits" @ 58.67
const NOPE = F(60.5); // "the car doesn't" @ 60.56
const OUTRO = F(62.75); // "Five hundred a month." @ 62.77
const LOOP = F(65.1);
const END = F(66.4);

const LoanCard: React.FC<{ term: string; pay: string; color: string; op?: number; sub?: string; subColor?: string; glow?: number }> = ({ term, pay, color, op = 1, sub, subColor = MUTED, glow = 0 }) => (
  <div style={{ width: 360, opacity: op, textAlign: 'center', background: '#1d232b', border: `6px solid ${color}`, borderRadius: 22, padding: '22px 10px', boxShadow: glow > 0.05 ? `0 0 ${46 * glow}px ${color}` : 'none' }}>
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>{term}</div>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color }}>{pay}</div>
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>per month</div>
    {sub ? <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: subColor }}>{sub}</div> : null}
  </div>
);

const Short52CarLoan: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  // frame 0 / outro: the two cards with the interest under them
  const payoffOp = Math.max(early, outro);

  // hook: the dealer
  const dealerOp = prog(f, F(0.4), F(0.8)) * (1 - prog(f, PRICE - 8, PRICE));

  // setup: the two loans
  const loansOp = prog(f, PRICE, PRICE + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const tooOp = r(TOO);

  // ledger
  const ledgerOp = prog(f, LEDGER, LEDGER + 8) * (1 - prog(f, WARR - 8, WARR));
  const b48 = EASE_INOUT(prog(f, LEDGER, I48 + 10));
  const b72 = EASE_INOUT(prog(f, L72, I72 + 10));
  const diffPop = 1 + 0.12 * (1 - EASE_INOUT(prog(f, DIFF, DIFF + 10)));

  // warranty timeline
  const warrOp = prog(f, WARR, WARR + 8) * (1 - prog(f, TWIST - 8, TWIST));
  const yearsShown = 6 * EASE_INOUT(prog(f, WARR, GONE));

  // twist
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const BW = 760;
  const card = (head: string, body: string, color: string, op: number) => (
    <div style={{ padding: '22px 30px', borderRadius: 18, border: `3px solid ${color}`, marginBottom: 22, opacity: op }}>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 38, color: '#e6e9ee' }}>{head}</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color }}>{body}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$511 A MONTH', color: '#ffffff' },
              { text: '+$2,343', color: RED },
            ]}
            subtitle="the 6-year car loan"
            y={110}
            size={88}
            warm
          />
        </div>

        <Kicker text="THE DEALERSHIP" color={GOLD} y={200} at={F(0.9)} until={F(7.6)} />
        <Kicker text="THE OFFER" color={TEAL} y={200} at={PRICE} until={F(21.5)} />
        <Kicker text="TOTAL INTEREST" color={GOLD} y={200} at={LEDGER} until={F(44.8)} />
        <Kicker text="YEARS 5 AND 6" color={RED} y={200} at={WARR} until={F(52.0)} />
        <Kicker text="THE RULE" color={TEAL} y={200} at={TWIST} until={F(62.5)} />

        {/* frame 0 / outro */}
        {payoffOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, display: 'flex', justifyContent: 'space-between', opacity: payoffOp }}>
            <LoanCard term="4 YEARS" pay="$718" color={MUTED} sub="$4,483 interest" />
            <LoanCard term="6 YEARS" pay="$511" color={GOLD} sub="$6,826 interest" subColor={RED} />
          </div>
        ) : null}

        {/* hook: the dealer */}
        {dealerOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: dealerOp }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, opacity: r(ASK) }}>
              <div style={{ fontSize: 110 }}>🧑‍💼</div>
              <div style={{ background: '#262a33', borderRadius: 30, padding: '24px 30px', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 42, color: '#fff' }}>What monthly payment works for you?</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 28, opacity: r(SAY) }}>
              <div style={{ background: '#2f7cf6', borderRadius: 30, padding: '24px 34px', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 46, color: '#fff' }}>about $500?</div>
            </div>
            <div style={{ marginTop: 50, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: RED, opacity: r(COST) }}>−$2,000+</div>
          </div>
        ) : null}

        {/* setup: the two loans */}
        {loansOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 480, opacity: loansOp }}>
            <div style={{ textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#fff', opacity: r(PRICE) }}>🚗 $30,000 · 7% APR</div>
            <div style={{ marginTop: 40, display: 'flex', justifyContent: 'space-between' }}>
              <div style={{ position: 'relative' }}>
                <LoanCard term="4 YEARS" pay="$718" color={MUTED} op={r(P48)} />
                <div style={{ position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontSize: 200, color: RED, fontWeight: 900, opacity: tooOp, transform: `scale(${1.3 - 0.3 * tooOp})` }}>✗</div>
              </div>
              <LoanCard term="6 YEARS" pay="$511" color={GOLD} op={r(P72)} glow={r(DEAL)} />
            </div>
            <div style={{ marginTop: 36, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: r(SIGN) }}>✍️ signed · feels like a deal</div>
          </div>
        ) : null}

        {/* ledger: interest bars */}
        {ledgerOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 520, opacity: ledgerOp }}>
            {[
              { label: '4-year loan · interest', v: 4483, w: b48, color: TEAL, at: I48 },
              { label: '6-year loan · interest', v: 6826, w: b72, color: RED, at: I72 },
            ].map((x) => (
              <div key={x.label} style={{ marginBottom: 40, opacity: prog(f, x.at - 40, x.at - 34) }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: BW, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginBottom: 10 }}>
                  <span>{x.label}</span>
                  <span style={{ color: x.color, opacity: r(x.at) }}>${x.v.toLocaleString('en-US')}</span>
                </div>
                <div style={{ width: BW, height: 80, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
                  <div style={{ width: (BW * (x.v / 6826)) * x.w, height: 80, borderRadius: 12, background: x.color }} />
                </div>
              </div>
            ))}
            <div style={{ width: BW, textAlign: 'center', opacity: r(DIFF), transform: `scale(${diffPop})` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: GOLD }}>+$2,343</div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 40, color: '#e6e9ee' }}>for the exact same car</div>
            </div>
          </div>
        ) : null}

        {/* warranty timeline */}
        {warrOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 560, opacity: warrOp }}>
            <div style={{ display: 'flex', gap: 10 }}>
              {[1, 2, 3, 4, 5, 6].map((y, i) => (
                <div key={y} style={{ flex: 1, opacity: yearsShown > i ? 1 : 0.1 }}>
                  <div style={{ height: 110, borderRadius: 12, background: i < 3 ? TEAL : i < 4 ? '#3a4350' : RED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: INK }}>Y{y}</div>
                  <div style={{ marginTop: 10, textAlign: 'center', fontSize: 50 }}>{i < 3 ? '🛡️' : i < 4 ? '' : '🔧'}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 30, display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30 }}>
              <span style={{ color: TEAL }}>factory warranty*</span>
              <span style={{ color: RED, opacity: r(GONE) }}>warranty: gone</span>
            </div>
            <div style={{ marginTop: 50, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED, opacity: r(REPAIR) }}>payments + repair bills</div>
            <div style={{ marginTop: 16, textAlign: 'center', fontFamily: FONT_MONO, fontSize: 24, color: MUTED }}>*typical 3-year basic coverage; varies by maker</div>
          </div>
        ) : null}

        {/* twist */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: twistOp }}>
            {card('longer term', 'usually a higher APR ↑', GOLD, prog(f, TWIST, TWIST + 8))}
            {card('shop the', 'total price, not the payment', TEAL, r(SHOP))}
            {card('if only the 6-year payment fits…', "the car doesn't ✗", RED, r(FITS))}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="same car, same rate. what do 2 extra years cost?" durSec={6.2} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · same APR assumed · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short52CarLoan;
