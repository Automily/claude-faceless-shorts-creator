import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #69: refinancing a car loan (immersive, 65.2s)
// =============================================================================
export const compositionConfig = {
  id: 'Short88CarRefi',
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

// THE MATH: $30,000 @ 12% / 60 mo = $667.33. After 12 on-time payments the balance is $25,341.
// Refi $25,341 @ 7% / 48 mo (same end date) = $606.83 -> saves $60.50/mo, $2,904 total. Illustrative; rates and fees vary.

const RATE12 = F(1.45); // "twelve percent" @ 1.46
const PMT = F(4.7); // "Six sixty-seven a month" @ 4.71
const CREDIT = F(6.45); // "Your credit wasn't great" @ 6.49
const SETUP = F(9.9);
const SCORE = F(11.85); // "Your score went up" @ 11.86
const KNOW = F(13.35); // "But your loan doesn't know that" @ 13.39
const OWE = F(15.45); // "You still owe" @ 15.48
const STILL12 = F(18.4); // "Still at twelve percent" @ 18.44
const FOUR = F(19.95); // "Four more years" @ 19.98
const BANKS = F(21.65); // "Banks and credit unions compete" @ 21.69
const SEVEN = F(26.9); // "seven percent can be realistic" @ 26.93
const PAUSE_FROM = F(29.55);
const PAUSE_DUR = F(7.1);
const REVEAL = F(36.75); // "About sixty dollars a month" @ 36.79
const TOTAL = F(38.65); // "Roughly twenty-nine hundred" @ 38.68
const CAR = F(41.5); // "Same car" @ 41.50
const DATE = F(42.9); // "Same end date" @ 42.92
const APP = F(44.45); // "One application" @ 44.49
const PRINT = F(46.45); // "Here's the fine print" @ 46.48
const LONGER = F(51.2); // "A longer loan can cost you more" @ 51.22
const FEES = F(53.85); // "And check for fees" @ 53.89
const SWITCH = F(55.6); // "If the new rate saves more than it costs" @ 55.61
const OUTRO = F(59.3); // loop line @ 59.31
const LOOP = F(64.1);
const END = F(65.2);

const Short88CarRefi: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const scoreOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, OWE - 8, OWE));
  const oweOp = prog(f, OWE, OWE + 8) * (1 - prog(f, BANKS - 8, BANKS));
  const bankOp = prog(f, BANKS, BANKS + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, CAR - 8, CAR));
  const sameOp = prog(f, CAR, CAR + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, FEES - 8, FEES));
  const feeOp = prog(f, FEES, FEES + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const score = Math.round(620 + 100 * EASE_INOUT(prog(f, SCORE, SCORE + 24)));
  const saved = Math.round(2904 * EASE_INOUT(prog(f, TOTAL, TOTAL + 24)));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const chip = (text: string, color: string, op: number, size = 56) => (
    <div style={{ opacity: op, marginTop: 22, padding: '20px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${color}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: size, color: '#e6e9ee', textAlign: 'center' }}>{text}</div>
  );
  const row = (k: string, v: string, color = '#1a1d24', op = 1) => (
    <div style={{ opacity: op, display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color }}>
      <span style={{ color: '#6a6458' }}>{k}</span>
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
              { text: 'STILL PAYING 12% ON YOUR CAR?', color: '#ffffff' },
              { text: '= ~$2,900 LEFT ON THE TABLE', color: RED },
            ]}
            subtitle="your loan doesn't know your score went up"
            y={110}
            size={60}
            warm
          />
        </div>

        <Kicker text="ONE YEAR LATER" color={TEAL} y={200} at={SETUP} until={F(29.3)} />
        <Kicker text="REFINANCED AT 7%" color={TEAL} y={200} at={REVEAL} until={F(46.2)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.1)} />

        {/* hook: the loan */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 480, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🚗 AUTO LOAN</div>
              {row('amount', '$30,000')}
              {row('APR', '12%', '#c8323e', hk(RATE12))}
              {row('term', '60 months')}
              <div style={{ marginTop: 18, paddingTop: 14, borderTop: '3px solid #d8d2c4', display: 'flex', justifyContent: 'space-between', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 66, color: '#c8323e', opacity: hk(PMT) }}>
                <span>monthly</span>
                <span>$667</span>
              </div>
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED, opacity: hk(CREDIT) }}>"my credit wasn't great" 😬</div>
          </div>
        ) : null}

        {/* score went up */}
        {scoreOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: scoreOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: TEAL }}>12 on-time payments ✓</div>
            <div style={{ marginTop: 20, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>CREDIT SCORE</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: score > 680 ? TEAL : '#e6e9ee' }}>{score}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED, opacity: r(KNOW) }}>your loan doesn't know 🤷</div>
          </div>
        ) : null}

        {/* still owe */}
        {oweOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: oweOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>STILL OWE</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: '#e6e9ee' }}>$25,341</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64 }}>
              <span style={{ color: RED, opacity: r(STILL12) }}>still 12%</span>
              <span style={{ color: '#e6e9ee', opacity: r(FOUR) }}>4 more years</span>
            </div>
          </div>
        ) : null}

        {/* lenders compete */}
        {bankOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: bankOp, textAlign: 'center' }}>
            <div style={{ fontSize: 120 }}>🏦 🏦 🏦</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>banks + credit unions compete</div>
            <div style={{ marginTop: 30, display: 'inline-block', padding: '20px 44px', borderRadius: 22, border: `6px solid ${TEAL}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: TEAL, opacity: r(SEVEN) }}>7% APR</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee' }}>$25,341 · 4 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee' }}><span style={{ color: RED }}>12%</span> → <span style={{ color: TEAL }}>7%</span></div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>you save $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 30, fontFamily: FONT_DISPLAY, fontWeight: 700 }}>
              <span style={{ fontSize: 70, color: MUTED, textDecoration: 'line-through' }}>$667</span>
              <span style={{ fontSize: 110, color: TEAL }}>$607</span>
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: TEAL }}>−$60 a month</div>
            <div style={{ marginTop: 30, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(TOTAL) }}>BY PAYOFF</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: GOLD, opacity: r(TOTAL) }}>${saved.toLocaleString('en-US')}</div>
          </div>
        ) : null}

        {/* same car, same date */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('🚗 same car', TEAL, 1)}
            {chip('📅 same end date', TEAL, r(DATE))}
            {chip('📝 one application', GOLD, r(APP))}
          </div>
        ) : null}

        {/* fine print: don't stretch */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: printOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED }}>don't stretch the term ✗</div>
            <div style={{ display: 'flex', gap: 24, marginTop: 34, opacity: r(LONGER) }}>
              <div style={{ flex: 1, padding: '22px 10px', borderRadius: 22, border: `5px solid ${TEAL}`, background: '#1d232b' }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: TEAL }}>48 mo</div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>same end date</div>
              </div>
              <div style={{ flex: 1, padding: '22px 10px', borderRadius: 22, border: `5px solid ${RED}`, background: '#1d232b' }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: RED }}>72 mo</div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>smaller bill, more interest</div>
              </div>
            </div>
          </div>
        ) : null}

        {/* fees */}
        {feeOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: feeOp, textAlign: 'center' }}>
            {chip('🔍 check the fees', GOLD, 1, 62)}
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee', opacity: r(SWITCH) }}>savings &gt; costs</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: TEAL, opacity: r(F(57.9)) }}>→ switch ✓</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="same balance, same 4 years, 7% instead of 12%. what do you save?" durSec={7.1} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · rates and fees vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short88CarRefi;
