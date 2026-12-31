import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #60: insurance paid monthly vs in full (immersive, 64.2s)
// =============================================================================
export const compositionConfig = {
  id: 'Short79PayFull',
  durationInSeconds: 64.2,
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

// THE MATH (illustrative annual policy): pay in full $1,140 vs 12 x $105 = $1,260 -> $120 more.
// As a loan: you keep 1,140 - 105 = $1,035 now and repay 11 x $105 -> ~1.87%/month ≈ 22.5% APR.
// Sinking fund: $1,140 / 12 = $95/mo.

const COST = F(1.55); // "a hundred and five" @ 1.57
const EASY = F(3.45); // "Easy" @ 3.50
const LOAN = F(5.75); // "a loan" @ 5.81
const SETUP = F(7.6);
const FULL = F(10.8); // "eleven forty" @ 10.83
const MONTHLY = F(14.1); // "twelve sixty" @ 14.14
const DIFF = F(15.7); // "a hundred twenty dollars more" @ 15.71
const INSTALL = F(20.55); // "installment fees" @ 20.58
const LOST = F(21.85); // "lost pay-in-full discount" @ 21.89
const ISIT = F(25.85); // "But that's what it is" @ 25.90
const PAUSE_FROM = F(27.4);
const PAUSE_DUR = F(6.5);
const REVEAL = F(34.1); // "Around twenty-two percent" @ 34.15
const CARD = F(36.25); // "Credit card territory" @ 36.27
const EVERY = F(39.1); // "every single year" @ 39.13
const PRINT = F(42.1); // "Here's the fine print" @ 42.15
const BOTH = F(44.6); // "ask for both prices" @ 44.63
const NOTEVERY = F(46.15); // "Not every company" @ 46.16
const SET = F(52.5); // "set aside" @ 52.54
const K95 = F(53.1); // "ninety-five a month" @ 53.13
const RENEW = F(55.2); // "At renewal" @ 55.21
const KEEP = F(57.2); // "keep the hundred twenty" @ 57.24
const SINK = F(50.25); // "If paying in full" @ 50.31
const OUTRO = F(59.1); // loop line @ 59.14
const LOOP = F(62.8);
const END = F(64.2);

const Short79PayFull: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const cmpOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, F(19.5) - 8, F(19.5)));
  const whyOp = prog(f, F(19.5), F(19.5) + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 6, REVEAL));
  const revOp = prog(f, REVEAL, REVEAL + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const apr = Math.round(22 * EASE_INOUT(prog(f, REVEAL, REVEAL + 30)));
  const askOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, SINK - 8, SINK));
  const sinkOp = prog(f, SINK, SINK + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const jar = EASE_INOUT(prog(f, K95, RENEW));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const card = (label: string, amt: string, sub: string, color: string, op: number) => (
    <div style={{ opacity: op, flex: 1, textAlign: 'center', background: '#1d232b', border: `5px solid ${color}`, borderRadius: 22, padding: '24px 8px' }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>{label}</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 86, color }}>{amt}</div>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED }}>{sub}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2430" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$105 A MONTH', color: '#ffffff' },
              { text: 'IS A 22% LOAN', color: RED },
            ]}
            subtitle="your insurance installment plan"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="SAME POLICY" color={GOLD} y={200} at={SETUP} until={F(27.1)} />
        <Kicker text="AS A LOAN" color={RED} y={200} at={REVEAL} until={F(41.9)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(58.9)} />

        {/* hook: the monthly bill */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 190, width: 700, top: 480, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontSize: 90 }}>🚗🛡️</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: '#6a6458' }}>AUTO POLICY · AUTOPAY</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: '#1a1d24', opacity: hk(COST) }}>$105<span style={{ fontSize: 50 }}>/mo</span></div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: '#2a8a7a', opacity: hk(EASY) }}>easy ✓</div>
            </div>
            <div style={{ marginTop: 34, display: 'inline-block', padding: '14px 30px', borderRadius: 14, border: `5px solid ${RED}`, transform: 'rotate(-4deg)', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED, opacity: hk(LOAN) }}>HIDDEN LOAN</div>
          </div>
        ) : null}

        {/* same policy, two prices */}
        {cmpOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: cmpOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', gap: 26 }}>
              {card('PAY IN FULL', '$1,140', 'one payment', TEAL, r(FULL))}
              {card('MONTHLY', '$1,260', '12 × $105', RED, r(MONTHLY))}
            </div>
            <div style={{ marginTop: 50, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: RED, opacity: r(DIFF) }}>+$120</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(DIFF) }}>a year · same exact policy</div>
          </div>
        ) : null}

        {/* where the $120 comes from */}
        {whyOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: whyOp, textAlign: 'center' }}>
            {[
              ['installment fees', INSTALL],
              ['lost pay-in-full discount', LOST],
            ].map(([t, at]) => (
              <div key={t as string} style={{ opacity: r(at as number), marginTop: 26, padding: '24px 20px', borderRadius: 18, border: '3px solid #3a4450', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: '#e6e9ee' }}>+ {t}</div>
            ))}
            <div style={{ marginTop: 50, display: 'inline-block', padding: '14px 30px', borderRadius: 14, border: `5px solid ${RED}`, transform: 'rotate(-3deg)', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: RED, opacity: r(ISIT) }}>= INTEREST</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>YOU KEEP $1,035 UP FRONT</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: '#e6e9ee', marginTop: 10 }}>repay 11 × $105</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: GOLD, marginTop: 10 }}>rate = ?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 200, color: RED, lineHeight: 1 }}>≈{apr}%</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>a year</div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD, opacity: r(CARD) }}>💳 credit card territory</div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#e6e9ee', opacity: r(EVERY) }}>−$120 · every year you drive</div>
          </div>
        ) : null}

        {/* ask for both prices */}
        {askOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 540, opacity: askOp, textAlign: 'center' }}>
            <div style={{ fontSize: 160 }}>📞</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 66, color: GOLD, opacity: r(BOTH) }}>"what's the pay-in-full price?"</div>
            <div style={{ marginTop: 30, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(NOTEVERY) }}>not every insurer charges extra. some charge a lot.</div>
          </div>
        ) : null}

        {/* sinking fund */}
        {sinkOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sinkOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>CAN'T PAY IN FULL YET?</div>
            <div style={{ position: 'relative', margin: '24px auto 0', width: 300, height: 340, borderRadius: '30px 30px 60px 60px', border: `6px solid ${TEAL}`, overflow: 'hidden', opacity: r(SET) }}>
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${jar * 100}%`, background: 'rgba(77,184,168,0.4)' }} />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6fffa' }}>${Math.round(1140 * jar).toLocaleString('en-US')}</div>
            </div>
            <div style={{ marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: TEAL, opacity: r(K95) }}>$95/mo into savings</div>
            <div style={{ marginTop: 14, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: '#e6e9ee', opacity: r(RENEW) }}>renewal → pay in full</div>
            <div style={{ marginTop: 14, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD, opacity: r(KEEP) }}>keep the $120</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$120 extra for paying monthly. as an interest rate?" durSec={6.5} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · fees vary by insurer · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short79PayFull;
