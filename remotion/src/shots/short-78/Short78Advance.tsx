import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #59: the credit-card cash advance (immersive, 66.0s)
// =============================================================================
export const compositionConfig = {
  id: 'Short78Advance',
  durationInSeconds: 66.0,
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

// THE MATH: $500 advance. Fee 5% = $25, ATM fee $3, interest from day one at ~29.99%:
// 500 x 0.2999 / 12 = $12.50. One month total ≈ $40.50 -> 40.50/500 x 12 ≈ 97% a year.
// CARD Act: payments ABOVE the minimum go to the highest-APR balance first; the minimum can go to the cheapest.

const CARD = F(1.65); // "put your credit card" @ 1.69
const CASH = F(3.65); // "five hundred dollars" @ 3.70
const FEELS = F(5.1); // "feels like a purchase" @ 5.15
const NOT = F(6.5); // "It's not" @ 6.55
const SETUP = F(7.7);
const ADV = F(8.1); // "cash advance" @ 8.15
const FEE5 = F(11.7); // "five percent" @ 11.73
const FEE25 = F(13.4); // "Twenty-five dollars" @ 13.41
const ATM = F(17.0); // "ATM fee" @ 17.06
const GRACE = F(19.45); // "no grace period" @ 19.50
const DAY1 = F(21.55); // "Interest starts today" @ 21.57
const HIGHER = F(23.35); // "higher rate" @ 23.40
const THIRTY = F(25.55); // "thirty percent" @ 25.58
const PAUSE_FROM = F(27.45);
const PAUSE_DUR = F(7.8);
const REVEAL = F(35.3); // "About forty dollars" @ 35.32
const HUNDRED = F(38.2); // "close to a hundred percent" @ 38.25
const MIN = F(39.8); // "only make the minimum" @ 39.84
const CHEAP = F(43.25); // "cheapest balance" @ 43.30
const GROWS = F(45.9); // "keeps growing" @ 45.94
const PRINT = F(47.2); // "Here's the fine print" @ 47.25
const EXTRA = F(50.4); // "the extra" @ 50.43
const HIGHEST = F(51.3); // "highest rate first" @ 51.31
const AIM = F(52.8); // "Aim it at the advance" @ 52.86
const NEXT = F(54.95); // "Next time" @ 54.97
const CU = F(56.05); // "credit union" @ 56.07
const EMPLOYER = F(58.9); // "employer" @ 58.94
const OUTRO = F(61.45); // loop line @ 61.50
const LOOP = F(64.8);
const END = F(66.0);

const Short78Advance: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const feeOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, GRACE - 8, GRACE));
  const graceOp = prog(f, GRACE, GRACE + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 6, REVEAL));
  const revOp = prog(f, REVEAL, REVEAL + 8) * (1 - prog(f, MIN - 8, MIN));
  const minOp = prog(f, MIN, MIN + 8) * (1 - prog(f, NEXT - 8, NEXT));
  const altOp = prog(f, NEXT, NEXT + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const fineMode = f >= PRINT;
  const grow = EASE_INOUT(prog(f, GROWS, GROWS + 24)) * (1 - EASE_INOUT(prog(f, AIM, AIM + 24)));
  const total = (40.5 * EASE_INOUT(prog(f, REVEAL, REVEAL + 30))).toFixed(2);

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const row = (label: string, amt: string, color: string, op: number) => (
    <div style={{ opacity: op, display: 'flex', justifyContent: 'space-between', padding: '20px 4px', borderTop: '3px dashed #2a323d', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54 }}>
      <span style={{ color: '#e6e9ee' }}>{label}</span>
      <span style={{ color }}>{amt}</span>
    </div>
  );

  const bucket = (label: string, apr: string, color: string, h: number, glow: number) => (
    <div style={{ flex: 1, textAlign: 'center' }}>
      <div style={{ height: 360, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
        <div style={{ width: 220, height: h, borderRadius: '18px 18px 0 0', background: `${color}55`, border: `5px solid ${color}`, borderBottom: 'none', boxShadow: glow > 0 ? `0 0 ${40 * glow}px ${color}` : 'none' }} />
      </div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: '#e6e9ee', marginTop: 10 }}>{label}</div>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color }}>{apr}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#2a1c1c" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$500 FROM THE ATM', color: '#ffffff' },
              { text: 'ON YOUR CREDIT CARD', color: RED },
            ]}
            subtitle="the cash advance"
            y={110}
            size={78}
            warm
          />
        </div>

        <Kicker text="THE RECEIPT" color={RED} y={200} at={SETUP} until={F(27.2)} />
        <Kicker text="ONE MONTH" color={RED} y={200} at={REVEAL} until={F(47.0)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(61.2)} />

        {/* hook: the ATM */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 190, width: 700, top: 470, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ borderRadius: 30, background: '#1d232b', border: '6px solid #3a4450', padding: '30px 30px 40px' }}>
              <div style={{ borderRadius: 16, background: '#0c2a26', border: `4px solid ${TEAL}`, padding: '26px 10px' }}>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: '#9fe0d6' }}>WITHDRAW · CREDIT</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: '#e6fffa', opacity: hk(CASH) }}>$500</div>
              </div>
              <div style={{ marginTop: 30, height: 20, borderRadius: 10, background: '#0a0d12' }} />
              <div style={{ marginTop: -14, fontSize: 90, opacity: hk(CARD) }}>💳</div>
              <div style={{ marginTop: 6, fontSize: 80, opacity: hk(CASH) }}>💵💵💵</div>
            </div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED, opacity: hk(FEELS) }}>
              "just a purchase" <span style={{ color: RED, opacity: hk(NOT) }}>✗</span>
            </div>
          </div>
        ) : null}

        {/* the receipt */}
        {feeOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: feeOp }}>
            <div style={{ borderRadius: 24, background: '#f2efe8', padding: '30px 36px 20px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: '#6a6458', textAlign: 'center' }}>CASH ADVANCE · TODAY</div>
              <div style={{ opacity: r(ADV), display: 'flex', justifyContent: 'space-between', padding: '20px 4px', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54 }}>
                <span style={{ color: '#1a1d24' }}>cash</span>
                <span style={{ color: '#1a1d24' }}>$500.00</span>
              </div>
              <div style={{ opacity: r(FEE5), display: 'flex', justifyContent: 'space-between', padding: '20px 4px', borderTop: '3px dashed #c8c0b0', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54 }}>
                <span style={{ color: '#1a1d24' }}>fee (5%)</span>
                <span style={{ color: '#c8323e', opacity: r(FEE25) }}>+$25.00</span>
              </div>
              <div style={{ opacity: r(ATM), display: 'flex', justifyContent: 'space-between', padding: '20px 4px', borderTop: '3px dashed #c8c0b0', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54 }}>
                <span style={{ color: '#1a1d24' }}>ATM fee</span>
                <span style={{ color: '#c8323e' }}>+$3.00</span>
              </div>
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: r(FEE25) }}>gone instantly</div>
          </div>
        ) : null}

        {/* no grace period */}
        {graceOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: graceOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>GRACE PERIOD</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: RED }}>NONE</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: GOLD, opacity: r(DAY1) }}>interest starts day 1</div>
            <div style={{ marginTop: 50, opacity: r(HIGHER) }}>
              {row('purchases', '~22%', TEAL, 1)}
              {row('cash advance', '~30%', RED, r(THIRTY))}
            </div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${RED}` }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>PAID BACK IN ONE MONTH</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: '#e6e9ee' }}>$500</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD }}>yearly rate = ?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>$25 fee + $3 ATM + $12.50 interest</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: RED }}>${total}</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>for ONE month</div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: GOLD, opacity: r(HUNDRED) }}>≈ 97%</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(HUNDRED) }}>a year</div>
          </div>
        ) : null}

        {/* where payments go */}
        {minOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 480, opacity: minOp, textAlign: 'center' }}>
            <div style={{ padding: '18px 20px', borderRadius: 18, border: `4px solid ${fineMode ? TEAL : MUTED}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: fineMode ? TEAL : '#e6e9ee' }}>
              {fineMode ? 'extra above the minimum' : 'minimum payment only'}
            </div>
            <div style={{ display: 'flex', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, height: 100 }}>
              <div style={{ flex: 1, color: MUTED, opacity: fineMode ? 0 : r(CHEAP) }}>↓</div>
              <div style={{ flex: 1, color: TEAL, opacity: fineMode ? r(HIGHEST) : 0 }}>↓</div>
            </div>
            <div style={{ display: 'flex', gap: 30 }}>
              {bucket('purchases', '~22%', TEAL, 180, 0)}
              {bucket('cash advance', '~30%', RED, 200 + 140 * grow, fineMode ? r(AIM) : 0)}
            </div>
            <div style={{ marginTop: 26, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: fineMode ? GOLD : RED, opacity: fineMode ? r(AIM) : r(GROWS) }}>
              {fineMode ? 'aim it at the advance' : 'the advance keeps growing'}
            </div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED, opacity: fineMode ? r(EXTRA) : 0 }}>CARD Act: extra goes to the highest rate first</div>
          </div>
        ) : null}

        {/* alternatives */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 540, opacity: altOp }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, textAlign: 'center' }}>NEXT TIME, ASK FIRST</div>
            {[
              ['🏦', 'credit union', 'small-dollar loan', CU],
              ['💼', 'your employer', 'advance on your pay', EMPLOYER],
            ].map(([icon, a, b, at]) => (
              <div key={a as string} style={{ opacity: r(at as number), display: 'flex', alignItems: 'center', gap: 28, marginTop: 30, padding: '24px 30px', borderRadius: 22, background: '#1d232b', border: `5px solid ${TEAL}` }}>
                <div style={{ fontSize: 90 }}>{icon}</div>
                <div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>{a}</div>
                  <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: TEAL }}>{b}</div>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$500 cash advance, paid back in a month. as a yearly rate?" durSec={7.8} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        typical terms · check your card · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short78Advance;
