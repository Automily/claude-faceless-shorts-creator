import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #71: credit card to personal loan (immersive, 64.7s)
// =============================================================================
export const compositionConfig = {
  id: 'Short90Consolidate',
  durationInSeconds: 64.7,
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

// THE MATH: $8,000 @ 24% APR paying $300/mo -> 39 months, $3,547 interest.
// Personal loan $8,000 @ 11% / 36 mo = $261.91/mo, $1,429 interest, + 4% fee ($320). Saves $3,547 - $1,429 - $320 = $1,798. Illustrative.

const APR = F(2.9); // "Twenty-four percent" @ 2.94
const PAY = F(4.25); // "You pay three hundred a month" @ 4.27
const ONTIME = F(5.5); // "on time" @ 5.55
const SETUP = F(7.43);
const YEARS = F(8.95); // "about three years" @ 9.00
const INTEREST = F(10.8); // "thirty-five hundred dollars" @ 10.85
const LOAN = F(13.63);
const ELEVEN = F(16.65); // "Eleven percent" @ 16.69
const FIXED = F(17.6); // "fixed" @ 17.63
const THREE = F(18.35); // "three years" @ 18.37
const PAYOFF = F(19.95); // "It pays the card off today" @ 19.96
const PMT = F(22.45); // "Your new payment" @ 22.47
const NEWPMT = F(23.3); // "two sixty-two" @ 23.33
const SAME3 = F(25.9); // "Same three years" @ 25.91
const ENDDATE = F(27.6); // "the debt has an end date" @ 27.65
const PAUSE_FROM = F(30.5);
const PAUSE_DUR = F(6.7);
const REVEAL = F(37.3); // "About eighteen hundred" @ 37.34
const PLUS = F(39.5); // "Plus almost forty bucks" @ 39.56
const SAME = F(43.35); // "Same debt" @ 43.36
const TIMELINE = F(44.5); // "Same timeline" @ 44.50
const HALF = F(45.7); // "About half the interest" @ 45.75
const PRINT = F(47.9); // "Here's the fine print" @ 47.95
const ZERO = F(49.3); // "The card is now at zero" @ 49.34
const TRAP = F(50.95); // "That's the trap" @ 50.96
const BOTH = F(52.15); // "Run it back up" @ 52.18
const CUT = F(55.15); // "So put the card in a drawer" @ 55.16
const FEE = F(56.75); // "And check the fee" @ 56.77
const OUTRO = F(59.35); // loop line @ 59.40
const LOOP = F(63.35);
const END = F(64.7);

const Short90Consolidate: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const paceOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, LOAN - 8, LOAN));
  const loanOp = prog(f, LOAN, LOAN + 8) * (1 - prog(f, PMT - 8, PMT));
  const pmtOp = prog(f, PMT, PMT + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, SAME - 8, SAME));
  const sameOp = prog(f, SAME, SAME + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, CUT - 8, CUT));
  const cutOp = prog(f, CUT, CUT + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const saved = Math.round(1798 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 26)));
  const months = Math.round(39 * EASE_INOUT(prog(f, SETUP, YEARS + 10)));
  const interest = Math.round(3547 * EASE_INOUT(prog(f, INTEREST - 4, INTEREST + 22)));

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
              { text: '$8,000 ON A 24% CARD?', color: '#ffffff' },
              { text: '= ~$1,800 EXTRA INTEREST', color: RED },
            ]}
            subtitle="same debt, same 3 years, half the interest"
            y={110}
            size={60}
            warm
          />
        </div>

        <Kicker text="ON THE CARD" color={RED} y={200} at={SETUP} until={F(13.4)} />
        <Kicker text="THE LOAN" color={TEAL} y={200} at={LOAN} until={F(30.2)} />
        <Kicker text="AFTER THE SWITCH" color={TEAL} y={200} at={REVEAL} until={F(47.6)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.1)} />

        {/* hook: the card statement */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 480, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>💳 CARD STATEMENT</div>
              {row('balance', '$8,000')}
              {row('APR', '24%', '#c8323e', hk(APR))}
              {row('you pay', '$300/mo', '#1a1d24', hk(PAY))}
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: TEAL, opacity: hk(ONTIME) }}>on time, every month ✓</div>
          </div>
        ) : null}

        {/* pace */}
        {paceOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: paceOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>MONTHS TO PAY OFF</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: '#e6e9ee' }}>{months}</div>
            <div style={{ margin: '10px auto 0', width: 760, height: 26, borderRadius: 13, background: '#1d232b', overflow: 'hidden' }}>
              <div style={{ width: `${(months / 39) * 100}%`, height: '100%', background: RED }} />
            </div>
            <div style={{ marginTop: 34, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(INTEREST) }}>JUST IN INTEREST</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: RED, opacity: r(INTEREST) }}>${interest.toLocaleString('en-US')}</div>
          </div>
        ) : null}

        {/* loan offer */}
        {loanOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: loanOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🏦 PERSONAL LOAN OFFER</div>
              {row('rate', '11%', '#1f8a70', Math.max(0.3, r(ELEVEN)))}
              {row('type', 'fixed', '#1a1d24', Math.max(0.3, r(FIXED)))}
              {row('term', '36 months', '#1a1d24', Math.max(0.3, r(THREE)))}
            </div>
            <div style={{ marginTop: 34, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 24, fontFamily: FONT_DISPLAY, fontWeight: 700, opacity: r(PAYOFF) }}>
              <span style={{ fontSize: 54, color: MUTED }}>💳 card balance →</span>
              <span style={{ fontSize: 90, color: TEAL }}>$0</span>
            </div>
          </div>
        ) : null}

        {/* new payment */}
        {pmtOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: pmtOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>MONTHLY PAYMENT</div>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 34, fontFamily: FONT_DISPLAY, fontWeight: 700 }}>
              <span style={{ fontSize: 80, color: MUTED, textDecoration: 'line-through' }}>$300</span>
              <span style={{ fontSize: 130, color: TEAL, opacity: r(NEWPMT) }}>$262</span>
            </div>
            <div style={{ display: 'flex', gap: 20 }}>
              <div style={{ flex: 1 }}>{chip('same 3 years', TEAL, r(SAME3), 40)}</div>
              <div style={{ flex: 1 }}>{chip('📅 an end date', GOLD, r(ENDDATE), 40)}</div>
            </div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: '#e6e9ee' }}>card interest <span style={{ color: RED }}>$3,547</span></div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: '#e6e9ee' }}>loan interest <span style={{ color: TEAL }}>$1,429</span></div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>+ 4% fee up front</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>you save $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>SAVED, AFTER THE FEE</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: GOLD }}>${saved.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: TEAL, opacity: r(PLUS) }}>+ $38 a month back</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same debt', TEAL, 1)}
            {chip('same timeline', TEAL, r(TIMELINE))}
            {chip('½ the interest', GOLD, r(HALF))}
          </div>
        ) : null}

        {/* fine print: the trap */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp, textAlign: 'center' }}>
            <div style={{ display: 'inline-block', padding: '24px 40px', borderRadius: 24, background: '#1d232b', border: `5px solid ${TEAL}` }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>💳 CARD BALANCE</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 100, color: TEAL }}>$0</div>
            </div>
            <div style={{ marginTop: 26, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: RED, opacity: r(TRAP) }}>← the trap</div>
            <div style={{ marginTop: 16, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee', opacity: r(BOTH) }}>run it up = <span style={{ color: RED }}>2 debts</span></div>
          </div>
        ) : null}

        {/* cut */}
        {cutOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: cutOp }}>
            {chip('🗄️ card in a drawer', TEAL, 1, 60)}
            {chip('🔍 check the fee first', GOLD, r(FEE), 60)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="even after a 4% fee up front, how much does the switch save you?" durSec={6.7} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · rates and fees depend on credit · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short90Consolidate;
