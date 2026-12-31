import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, Stamp, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #34: the minimum-payment trap (immersive, 65.5s)
// =============================================================================
export const compositionConfig = {
  id: 'Short53Minimum',
  durationInSeconds: 65.5,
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

// THE MATH: $5,000 @ 24% APR (2%/mo). Minimum = 1% of balance + interest (floor $25) → first min $150.
// Minimum only: 234 months (19.5 yrs), $13,887 paid, $8,887 interest.
// Fixed $150: 56 months (4.7 yrs), $8,322 paid, $3,322 interest. Keep $5,565.

const MINS: number[] = (() => {
  const out: number[] = [];
  let b = 5000;
  while (b > 0.005 && out.length < 240) {
    const i = b * 0.02;
    const pay = Math.min(Math.max(b * 0.01 + i, 25), b + i);
    out.push(pay);
    b = b + i - pay;
  }
  return out;
})();

const MIN_IN = F(2.1); // "minimum payment" @ 2.10
const PAID = F(4.7); // "You pay exactly that" @ 4.73
const YRS = F(8.2); // "nineteen and a half years" @ 8.22
const OWE = F(9.95); // "You owe five thousand" @ 9.96
const APR = F(11.55); // "twenty-four percent" @ 11.59
const RULE = F(13.3); // "The minimum is one percent" @ 13.33
const PLUS = F(15.1); // "plus that month's interest" @ 15.13
const SHRINK = F(17.35); // "as your balance shrinks" @ 17.36
const PROG = F(21.0); // "It feels like progress" @ 20.99
const TRAP = F(23.35); // "It's a trap" @ 23.36
const PAUSE_FROM = F(24.65);
const PAUSE_DUR = F(5.4);
const TOTAL = F(30.65); // "Thirteen thousand, eight hundred eighty-seven" @ 30.68
const INT = F(35.5); // "nine thousand in interest" @ 35.53
const PAYS = F(39.5); // "Two hundred thirty-four payments" @ 39.55
const TWIST = F(43.95); // "Now, keep paying that first hundred and fifty" @ 44.00
const DONE = F(49.2); // "You're done in under five years" @ 49.24
const INT2 = F(52.4); // "about thirty-three hundred" @ 52.43
const KEEP = F(53.7); // "You keep over fifty-five hundred" @ 53.76
const PLAN = F(56.35); // "The minimum isn't your plan" @ 56.38
const OUTRO = F(61.2); // "A hundred and fifty a month." @ 61.22
const LOOP = F(64.1);
const END = F(65.5);

const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const Short53Minimum: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  // the statement (frame 0, hook, outro)
  const stmtOp = Math.max(early, prog(f, F(0.4), F(0.8)) * (1 - prog(f, OWE - 8, OWE)), outro);
  const minGlow = Math.max(early, outro, r(MIN_IN));
  const yrsOp = Math.max(early, outro, r(YRS) * (1 - prog(f, OWE - 8, OWE)));

  // the rule
  const ruleOp = prog(f, OWE, OWE + 8) * (1 - prog(f, SHRINK - 8, SHRINK));

  // the shrinking minimum
  const chartOp = prog(f, SHRINK, SHRINK + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const draw = EASE_INOUT(prog(f, SHRINK + 4, PROG + 10));

  // the bill
  const billOp = prog(f, TOTAL, TOTAL + 8) * (1 - prog(f, TWIST - 8, TWIST));
  const count = 13887 * EASE_INOUT(prog(f, TOTAL, TOTAL + 36));

  // twist
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const barMin = EASE_INOUT(prog(f, TWIST + 6, TWIST + 40));
  const barFix = EASE_INOUT(prog(f, DONE, DONE + 30));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const row = (k: string, v: string, color: string, op: number, big = false) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 0', borderBottom: '2px solid rgba(255,255,255,0.1)', opacity: op }}>
      <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: big ? 44 : 38, color: '#e6e9ee' }}>{k}</span>
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: big ? 90 : 60, color }}>{v}</span>
    </div>
  );

  // chart geometry: 234 bars squeezed into 760px
  const CW = 760;
  const CH = 360;
  const shownBars = Math.round(MINS.length * draw);
  const barW = CW / MINS.length;

  const BW = 760;
  const years = (y: number) => (BW * y) / 19.5;

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#2a1c1e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'PAY THE MINIMUM', color: '#ffffff' },
              { text: 'FOR 19.5 YEARS', color: RED },
            ]}
            subtitle="the credit-card minimum trap"
            y={110}
            size={84}
            warm
          />
        </div>

        <Kicker text="THE RULE" color={GOLD} y={200} at={OWE} until={F(17.1)} />
        <Kicker text="THE SHRINKING MINIMUM" color={TEAL} y={200} at={SHRINK} until={F(24.4)} />
        <Kicker text="THE REAL BILL" color={RED} y={200} at={TOTAL} until={F(43.7)} />
        <Kicker text="THE FIX" color={TEAL} y={200} at={TWIST} until={F(61.0)} />

        {/* the statement */}
        {stmtOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 180, right: 220, top: 500, opacity: stmtOp }}>
            <div style={{ background: '#e9e4d6', borderRadius: 16, padding: '28px 36px', color: INK }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, opacity: 0.6 }}>CREDIT CARD STATEMENT</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontSize: 34, marginTop: 14 }}><span>Balance</span><b>$5,000.00</b></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontSize: 34 }}><span>APR</span><b>24%</b></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, padding: '12px 16px', borderRadius: 10, background: minGlow > 0.5 ? '#ffe9a8' : 'transparent', fontFamily: FONT_BODY, fontSize: 38 }}>
                <span>Minimum due</span><b style={{ fontSize: 48 }}>$150.00</b>
              </div>
              <div style={{ marginTop: 10, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: '#1f7a52', opacity: r(PAID) * (1 - outro) }}>✓ PAID $150.00</div>
            </div>
          </div>
        ) : null}
        <div style={{ position: 'absolute', left: 0, right: 40, top: 1040, textAlign: 'center', opacity: yrsOp }}>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>paying only the minimum</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: RED }}>19.5 years</div>
        </div>

        {/* the rule */}
        {ruleOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: ruleOp }}>
            {row('you owe', '$5,000', '#ffffff', r(OWE))}
            {row('APR', '24%', RED, r(APR))}
            {row('1% of balance', '$50', GOLD, r(RULE))}
            {row("+ this month's interest", '$100', GOLD, r(PLUS))}
            {row('minimum', '$150', TEAL, r(PLUS + 12), true)}
          </div>
        ) : null}

        {/* the shrinking minimum */}
        {chartOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 520, opacity: chartOp }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginBottom: 16 }}>your minimum payment, month by month</div>
            <svg width={CW} height={CH}>
              {MINS.slice(0, shownBars).map((m, i) => (
                <rect key={i} x={i * barW} y={CH - (CH * m) / 150} width={Math.max(1, barW - 0.6)} height={(CH * m) / 150} fill={i < 12 ? TEAL : '#3a6a64'} />
              ))}
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: CW, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED, marginTop: 8 }}>
              <span>$150</span><span>…$25 for years</span>
            </div>
            <div style={{ marginTop: 34, width: CW, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: TEAL, opacity: r(PROG) }}>feels like progress 📉</div>
          </div>
        ) : null}
        {chartOp > 0.01 ? <Stamp text="TRAP" color={RED} at={TRAP} until={PAUSE_FROM} x={540} y={700} size={120} rotate={-10} /> : null}

        {/* the real bill */}
        {billOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: billOp }}>
            <div style={{ textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>you pay in total</div>
            <div style={{ textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: RED }}>{fmt(count)}</div>
            <div style={{ marginTop: 20 }}>
              {row('borrowed', '$5,000', '#ffffff', r(INT))}
              {row('interest', '$8,887', RED, r(INT))}
              {row('payments', '234', GOLD, r(PAYS))}
              {row('time', '19.5 years', GOLD, r(PAYS + 18))}
            </div>
          </div>
        ) : null}

        {/* the fix */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 500, opacity: twistOp }}>
            <div style={{ marginBottom: 34 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', width: BW, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginBottom: 8 }}>
                <span>minimum only</span><span style={{ color: RED }}>19.5 yrs · $8,887 interest</span>
              </div>
              <div style={{ width: BW, height: 70, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
                <div style={{ width: years(19.5) * barMin, height: 70, borderRadius: 12, background: RED }} />
              </div>
            </div>
            <div style={{ marginBottom: 34, opacity: r(TWIST + 30) }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', width: BW, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginBottom: 8 }}>
                <span>always $150</span><span style={{ color: TEAL, opacity: r(INT2) }}>4.7 yrs · $3,322 interest</span>
              </div>
              <div style={{ width: BW, height: 70, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
                <div style={{ width: years(4.67) * barFix, height: 70, borderRadius: 12, background: TEAL }} />
              </div>
            </div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 84, color: GOLD, opacity: r(KEEP) }}>you keep $5,565</div>
            <div style={{ marginTop: 24, width: BW, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 46, color: '#e6e9ee', opacity: r(PLAN) }}>the minimum is <span style={{ color: RED }}>the bank's plan</span></div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$5,000 at 24%, minimum only. total paid?" durSec={5.4} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · minimum formulas vary by issuer · no new charges · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short53Minimum;
