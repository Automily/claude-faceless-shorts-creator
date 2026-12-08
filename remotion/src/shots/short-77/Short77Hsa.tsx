import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #58: the HSA used as a debit card (immersive, 66.3s)
// =============================================================================
export const compositionConfig = {
  id: 'Short77Hsa',
  durationInSeconds: 66.3,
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

// THE MATH: $300/mo at 7%/yr (monthly) for 30 yrs = $365,991. HSA: pre-tax in, tax-free growth,
// tax-free out for qualified medical. No deadline to reimburse post-establishment expenses (keep receipts).
// Must have an HSA-eligible HDHP to contribute. Some states (CA, NJ) tax HSAs.

const SWIPE = F(2.1); // "swipe it" @ 2.12
const BAL = F(4.2); // "balance never grows" @ 4.24
const DEBIT = F(8.1); // "debit card" @ 8.16
const SETUP = F(9.25);
const IN = F(11.5); // "before tax" @ 11.53
const GROW = F(12.95); // "grows without tax" @ 12.96
const OUT = F(15.15); // "tax-free" @ 15.17
const THREE = F(17.1); // "Three tax breaks" @ 17.10
const K401 = F(18.45); // "401k gets two" @ 18.48
const ROTH = F(20.1); // "Roth gets two" @ 20.15
const ALONE = F(21.85); // "But it only works" @ 21.90
const INVEST = F(24.5); // "invest it" @ 24.55
const CASH = F(25.75); // "park it in cash" @ 25.78
const PAUSE_FROM = F(27.95);
const PAUSE_DUR = F(7.4);
const REVEAL = F(35.45); // "About three hundred sixty-six" @ 35.49
const TAXFREE = F(38.3); // "Tax-free for medical" @ 38.33
const RETIREES = F(40.65); // "retirees spend a lot" @ 40.67
const PRINT = F(44.1); // "Here's the fine print" @ 44.16
const POCKET = F(45.75); // "Pay today's bills out of pocket" @ 45.80
const RECEIPT = F(48.95); // "Save every receipt" @ 48.97
const NODEAD = F(51.15); // "no deadline" @ 51.19
const TEN = F(53.1); // "Ten years later" @ 53.14
const PAYBACK = F(54.45); // "pay yourself back" @ 54.51
const HDHP = F(57.7); // "You need a high-deductible" @ 57.72
const CHECK = F(60.6); // "Check yours" @ 60.62
const OUTRO = F(61.85); // loop line @ 61.91
const LOOP = F(65.1);
const END = F(66.3);

const Short77Hsa: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const threeOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, ALONE - 8, ALONE));
  const cmpOn = r(K401);
  const aloneOp = prog(f, ALONE, ALONE + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 6, REVEAL));
  const revOp = prog(f, REVEAL, REVEAL + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const total = Math.round(365991 * EASE_INOUT(prog(f, REVEAL, REVEAL + 40)));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, HDHP - 8, HDHP));
  const hdhpOp = prog(f, HDHP, HDHP + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const mark = (ok: boolean, op: number) => (
    <span style={{ opacity: op, color: ok ? TEAL : RED, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64 }}>{ok ? '✓' : '✗'}</span>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1a2a2a" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'YOUR HSA', color: TEAL },
              { text: 'IS NOT A DEBIT CARD', color: RED },
            ]}
            subtitle="the triple-tax account"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="3 TAX BREAKS" color={TEAL} y={200} at={SETUP} until={F(27.6)} />
        <Kicker text="LEFT ALONE" color={TEAL} y={200} at={REVEAL} until={F(43.9)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(61.6)} />

        {/* hook: the HSA card + pharmacy swipes */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ margin: '0 auto', width: 620, height: 360, borderRadius: 34, background: 'linear-gradient(135deg, #2a7a70, #163a38)', border: '4px solid #5fd0c0', padding: '30px 40px', textAlign: 'left', boxShadow: '0 0 70px rgba(77,184,168,0.35)' }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#ffffff' }}>HSA</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#bfeee6' }}>HEALTH SAVINGS ACCOUNT</div>
              <div style={{ marginTop: 40, width: 90, height: 66, borderRadius: 12, background: GOLD, opacity: 0.85 }} />
              <div style={{ marginTop: 26, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 36, color: '#e6fffa', letterSpacing: 6 }}>•••• 3300</div>
            </div>
            <div style={{ display: 'flex', gap: 16, marginTop: 30, justifyContent: 'center', opacity: hk(SWIPE) }}>
              {['💊 −$40', '💊 −$40', '💊 −$40'].map((x, i) => (
                <div key={i} style={{ padding: '14px 22px', borderRadius: 16, border: `3px solid ${RED}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: RED }}>{x}</div>
              ))}
            </div>
            <div style={{ marginTop: 26, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: MUTED, opacity: hk(BAL) }}>balance: $212 <span style={{ color: RED }}>→ $212</span></div>
          </div>
        ) : null}

        {/* three tax breaks + comparison */}
        {threeOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 480, opacity: threeOp }}>
            <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr 1fr 1fr', rowGap: 26, alignItems: 'center', textAlign: 'center' }}>
              <div />
              {['IN', 'GROWS', 'OUT'].map((h) => (
                <div key={h} style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>{h}</div>
              ))}
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: TEAL, textAlign: 'left' }}>HSA</div>
              {mark(true, r(IN))}
              {mark(true, r(GROW))}
              {mark(true, r(OUT))}
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#e6e9ee', textAlign: 'left', opacity: cmpOn }}>401(k)</div>
              {mark(true, cmpOn)}
              {mark(true, cmpOn)}
              {mark(false, cmpOn)}
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#e6e9ee', textAlign: 'left', opacity: r(ROTH) }}>Roth</div>
              {mark(false, r(ROTH))}
              {mark(true, r(ROTH))}
              {mark(true, r(ROTH))}
            </div>
            <div style={{ marginTop: 50, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: GOLD, opacity: r(THREE) }}>3 for 3</div>
            <div style={{ textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED, opacity: r(OUT) }}>out = tax-free for qualified medical</div>
          </div>
        ) : null}

        {/* only if invested */}
        {aloneOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: aloneOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: '#e6e9ee' }}>leave it alone</div>
            <div style={{ display: 'flex', gap: 24, marginTop: 50 }}>
              <div style={{ flex: 1, padding: '26px 8px', borderRadius: 20, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: r(INVEST) }}>
                <div style={{ fontSize: 100 }}>📈</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: TEAL }}>invested</div>
              </div>
              <div style={{ flex: 1, padding: '26px 8px', borderRadius: 20, background: '#1d232b', border: `5px solid ${RED}`, opacity: r(CASH) }}>
                <div style={{ fontSize: 100 }}>💵</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: RED }}>parked in cash</div>
              </div>
            </div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${TEAL}` }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>INVESTED INSIDE THE HSA</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: TEAL }}>$300/mo</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: '#e6e9ee' }}>30 years · 7%</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: TEAL, textShadow: '0 0 40px rgba(77,184,168,0.4)' }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: r(TAXFREE) }}>tax-free for medical</div>
            <div style={{ marginTop: 50, opacity: r(RETIREES) }}>
              <div style={{ fontSize: 130 }}>🏥</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#e6e9ee' }}>you will need it</div>
            </div>
          </div>
        ) : null}

        {/* fine print: receipts */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: printOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee', opacity: r(POCKET) }}>pay today out of pocket</div>
            <div style={{ marginTop: 20, fontSize: 120, opacity: r(RECEIPT) }}>🧾🧾🧾</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(RECEIPT) }}>save every receipt</div>
            <div style={{ marginTop: 40, padding: '24px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}`, opacity: r(NODEAD) }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD }}>no deadline to reimburse</div>
              <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: '#e6e9ee', opacity: r(TEN) }}>
                10 years later → <span style={{ color: TEAL, opacity: r(PAYBACK) }}>pay yourself back, tax-free</span>
              </div>
            </div>
          </div>
        ) : null}

        {/* fine print: eligibility */}
        {hdhpOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 560, opacity: hdhpOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>TO CONTRIBUTE, YOU NEED A</div>
            <div style={{ marginTop: 16, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: '#e6e9ee' }}>high-deductible<br />health plan</div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD, opacity: r(CHECK) }}>check yours ✓</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$300 a month, invested at 7% for 30 years. how much?" durSec={7.4} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        federal rules · some states tax HSAs · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short77Hsa;
