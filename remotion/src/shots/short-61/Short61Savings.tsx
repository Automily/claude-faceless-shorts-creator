import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #42: the savings account that pays $1 (immersive, 64.0s)
// =============================================================================
export const compositionConfig = {
  id: 'Short61Savings',
  durationInSeconds: 64.0,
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

// THE MATH: $10,000. Big bank 0.01% APY → $1/yr, $5.00 over 5 yrs.
// HYSA ~4% APY (illustrative) → 10000 × (1.04^5 − 1) = $2,166.53 over 5 yrs. Difference ≈ $2,161.

const ONE = F(5.85); // "one dollar" @ 5.90
const RATE = F(9.15); // "point zero one percent" @ 9.20
const PER = F(11.7); // "One dollar for every ten thousand" @ 11.72
const ONLINE = F(15.6); // "online high-yield savings" @ 15.63
const FOUR = F(18.15); // "around four percent" @ 18.20
const FDIC = F(19.7); // "Same FDIC insurance" @ 19.73
const PAUSE_FROM = F(25.25);
const PAUSE_DUR = F(5.8);
const GROW = F(31.5); // "At four percent, compounding" @ 31.51
const HYSA5 = F(35.1); // "twenty-one hundred sixty-seven" @ 35.12
const BIG5 = F(39.3); // "Your big bank pays you five" @ 39.33
const LOYAL = F(42.1); // "your loyalty cost you" @ 42.12
const NOTHING = F(44.75); // "For doing absolutely nothing" @ 44.77
const TWIST = F(47.8); // "Moving it takes about ten minutes" @ 47.83
const CUSHION = F(49.9); // "Keep a cushion in checking" @ 49.91
const REST = F(52.0); // "move the rest" @ 52.01
const COMPARE = F(54.75); // "Rates change, so compare yours" @ 54.75
const OUTRO = F(59.45); // "Ten thousand dollars." @ 59.45
const LOOP = F(62.7);
const END = F(64.0);

const fmt2 = (n: number) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const Short61Savings: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  const payoffOp = Math.max(early, outro);
  const hookOp = prog(f, F(0.4), F(0.8)) * (1 - prog(f, ONLINE - 8, ONLINE));
  const compareOp = prog(f, ONLINE, ONLINE + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const growOp = prog(f, GROW, GROW + 8) * (1 - prog(f, TWIST - 8, TWIST));
  const g = EASE_INOUT(prog(f, GROW + 6, HYSA5 + 12));
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const Acct: React.FC<{ name: string; rate: string; earn: string; color: string; op?: number }> = ({ name, rate, earn, color, op = 1 }) => (
    <div style={{ width: 360, opacity: op, textAlign: 'center', background: '#1d232b', border: `6px solid ${color}`, borderRadius: 22, padding: '22px 10px' }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>{name}</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color }}>{rate}</div>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>on $10,000 / year</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color }}>{earn}</div>
    </div>
  );

  const BW = 760;
  const hysaVal = 10000 * (Math.pow(1.04, 5 * g) - 1);

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$10,000 IN SAVINGS', color: '#ffffff' },
              { text: 'IT EARNED $1', color: RED },
            ]}
            subtitle="the big-bank savings account"
            y={110}
            size={88}
            warm
          />
        </div>

        <Kicker text="TWO ACCOUNTS" color={GOLD} y={200} at={ONLINE} until={F(25.0)} />
        <Kicker text="FIVE YEARS" color={RED} y={200} at={GROW} until={F(47.6)} />
        <Kicker text="TEN MINUTES" color={TEAL} y={200} at={TWIST} until={F(59.2)} />

        {/* frame 0 / outro */}
        {payoffOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, display: 'flex', justifyContent: 'space-between', opacity: payoffOp }}>
            <Acct name="BIG BANK" rate="0.01%" earn="$1" color={RED} />
            <Acct name="HIGH-YIELD" rate="~4%" earn="~$400" color={TEAL} />
          </div>
        ) : null}

        {/* hook: the statement */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 180, right: 220, top: 520, opacity: hookOp }}>
            <div style={{ background: '#e9e4d6', borderRadius: 16, padding: '28px 36px', color: INK }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, opacity: 0.6 }}>SAVINGS · YEAR-END SUMMARY</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontSize: 36, marginTop: 14 }}><span>Balance</span><b>$10,000.00</b></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontSize: 36, opacity: r(RATE) }}><span>APY</span><b>0.01%</b></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, padding: '10px 14px', borderRadius: 10, background: r(ONE) > 0.5 ? '#ffd0d4' : 'transparent', fontFamily: FONT_BODY, fontSize: 40 }}>
                <span>Interest earned</span><b style={{ fontSize: 56 }}>$1.00</b>
              </div>
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: GOLD, opacity: r(PER) }}>$1 per $10,000 😐</div>
          </div>
        ) : null}

        {/* two accounts */}
        {compareOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: compareOp }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Acct name="BIG BANK" rate="0.01%" earn="$1" color={RED} />
              <Acct name="ONLINE HYSA" rate="~4%" earn="~$400" color={TEAL} op={r(FOUR)} />
            </div>
            <div style={{ marginTop: 40, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#e6e9ee', opacity: r(FDIC) }}>🛡️ same FDIC insurance*</div>
            <div style={{ marginTop: 8, textAlign: 'center', fontFamily: FONT_MONO, fontSize: 24, color: MUTED, opacity: r(FDIC) }}>*at FDIC-insured banks, up to the limits</div>
          </div>
        ) : null}

        {/* five years */}
        {growOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 520, opacity: growOp }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: BW, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginBottom: 8 }}>
              <span>HYSA · 4% · 5 years</span><span style={{ color: TEAL }}>{fmt2(hysaVal)}</span>
            </div>
            <div style={{ width: BW, height: 90, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
              <div style={{ width: (BW * hysaVal) / 2166.53, height: 90, borderRadius: 12, background: TEAL }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: BW, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginTop: 30, marginBottom: 8, opacity: r(BIG5) }}>
              <span>big bank · 0.01% · 5 years</span><span style={{ color: RED }}>$5.00</span>
            </div>
            <div style={{ width: BW, height: 90, borderRadius: 12, background: 'rgba(255,255,255,0.06)', opacity: r(BIG5) }}>
              <div style={{ width: 4, height: 90, borderRadius: 2, background: RED }} />
            </div>
            <div style={{ width: BW, textAlign: 'center', marginTop: 40, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(LOYAL) }}>the cost of loyalty</div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: GOLD, opacity: r(LOYAL) }}>−$2,161</div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#e6e9ee', opacity: r(NOTHING) }}>for doing absolutely nothing</div>
          </div>
        ) : null}

        {/* ten minutes */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: twistOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: TEAL }}>⏱️ 10 minutes</div>
            <div style={{ marginTop: 40, display: 'flex', justifyContent: 'center', gap: 30 }}>
              <div style={{ opacity: r(CUSHION), padding: '22px 28px', borderRadius: 16, border: `3px solid ${GOLD}`, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 38, color: GOLD }}>cushion → checking</div>
              <div style={{ opacity: r(REST), padding: '22px 28px', borderRadius: 16, border: `3px solid ${TEAL}`, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 38, color: TEAL }}>rest → HYSA</div>
            </div>
            <div style={{ marginTop: 40, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(COMPARE) }}>rates change · compare yours</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$10,000 at 0.01% vs 4%. 5-year cost of staying?" durSec={5.8} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        rates illustrative & change often · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short61Savings;
