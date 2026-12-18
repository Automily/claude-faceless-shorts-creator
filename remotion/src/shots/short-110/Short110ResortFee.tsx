import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #91: hotel resort fees (immersive, 65.6s)
// =============================================================================
export const compositionConfig = {
  id: 'Short110ResortFee',
  durationInSeconds: 65.6,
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

// THE MATH: $189/night x 4 = $756. Resort fee $45/night x 4 = $180 -> $936. ~15% lodging tax (illustrative; often applied
// to the fee too) -> ~$1,076 (+$320). Alt: $210/night, no fee: $840 x 1.15 = $966 -> $110 less. FTC fee rule (May 12, 2025):
// lodging prices must include mandatory fees; government taxes may be excluded.

const FOUR = F(2.8); // "Four nights" @ 2.85
const BOOKED = F(3.8); // "You booked it" @ 3.85
const BILL = F(5.15); // "Then the bill came" @ 5.18
const SETUP = F(7.0);
const FEE = F(7.75); // "a resort fee" @ 7.80
const F45 = F(8.6); // "Forty five dollars a night" @ 8.65
const WIFI = F(10.5); // "For wifi" @ 10.53
const TOWEL = F(11.3); // "a pool towel" @ 11.29
const GYM = F(12.4); // "a gym you never saw" @ 12.40
const COST = F(13.9);
const F180 = F(15.6); // "One eighty" @ 15.65
const F936 = F(17.4); // "nine thirty six" @ 17.47
const PAUSE_FROM = F(20.0);
const PAUSE_DUR = F(7.9);
const REVEAL = F(28.1); // "About ten seventy six" @ 28.12
const MORE = F(30.25); // "over three hundred dollars more" @ 30.30
const ALT = F(33.95); // "Now compare" @ 34.07
const NOFEE = F(36.05); // "with no resort fee" @ 36.09
const A966 = F(39.35); // "About nine sixty six" @ 39.38
const SAME = F(41.3); // "Higher sticker" @ 41.40
const LOWER = F(42.6); // "Lower bill" @ 42.64
const BY110 = F(43.6); // "By a hundred and ten dollars" @ 43.62
const PRINT = F(45.7); // "Here's the fine print" @ 45.82
const RULE = F(47.5); // "Since May twenty twenty five" @ 47.57
const NOTTAX = F(53.4); // "But not taxes" @ 53.46
const ACTION = F(55.5); // "click through to the final screen" @ 55.61
const COMPARE = F(58.3); // "Compare totals, not nightly rates" @ 58.36
const OUTRO = F(61.35); // loop line @ 61.41
const LOOP = F(64.2);
const END = F(65.6);

const Short110ResortFee: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const whatOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, COST - 8, COST));
  const costOp = prog(f, COST, COST + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, ALT - 8, ALT));
  const altOp = prog(f, ALT, ALT + 8) * (1 - prog(f, SAME - 8, SAME));
  const sameOp = prog(f, SAME, SAME + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const total = Math.round(756 + 320 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const chip = (text: string, color: string, op: number, size = 56) => (
    <div style={{ opacity: op, marginTop: 22, padding: '20px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${color}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: size, color: '#e6e9ee', textAlign: 'center' }}>{text}</div>
  );
  const row = (k: string, v: string, color = '#1a1d24', op = 1) => (
    <div style={{ opacity: op, display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color }}>
      <span style={{ color: color === '#1a1d24' ? '#6a6458' : color }}>{k}</span>
      <span>{v}</span>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1a2434" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$189 A NIGHT HOTEL', color: '#ffffff' },
              { text: '= $1,076 FOR 4 NIGHTS', color: RED },
            ]}
            subtitle="resort fee + tax, added up"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="THE RESORT FEE" color={TEAL} y={200} at={SETUP} until={F(19.8)} />
        <Kicker text="COMPARE" color={TEAL} y={200} at={ALT} until={F(45.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(61.1)} />

        {/* hook: booking card */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🏨 HOTEL · KING ROOM</div>
              {row('nightly rate', '$189', '#1a1d24')}
              {row('4 nights', '$756', '#1a1d24', Math.max(0.3, hk(FOUR)))}
              {row('booked', '✅', '#1f8a5a', hk(BOOKED))}
            </div>
            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: GOLD, opacity: hk(BILL) }}>then the bill came… 🧾</div>
          </div>
        ) : null}

        {/* what: the resort fee */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {chip('resort fee: $45 / night', RED, Math.max(0.3, r(F45)), 56)}
            {chip('📶 wifi', MUTED, r(WIFI), 46)}
            {chip('🏊 a pool towel', MUTED, r(TOWEL), 46)}
            {chip('🏋️ a gym you never saw', MUTED, r(GYM), 46)}
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp }}>
            {row('4 nights', '$756', '#e6e9ee')}
            {row('resort fee × 4', '+$180', RED, Math.max(0.3, r(F180)))}
            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD, opacity: r(F936) }}>$936 before tax</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee' }}>$936</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED }}>+ ~15% tax (on the fee too)</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>real total $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>THE REAL TOTAL</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>~${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: RED, opacity: r(MORE) }}>+$320 vs the price you saw</div>
          </div>
        ) : null}

        {/* alt */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('$210 / night', TEAL, 1, 56)}
            {chip('no resort fee ✓', TEAL, Math.max(0.3, r(NOFEE)), 52)}
            {chip('4 nights + tax ≈ $966', GOLD, r(A966), 52)}
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('higher sticker', MUTED, 1)}
            {chip('lower bill', TEAL, r(LOWER))}
            {chip('by $110', GOLD, r(BY110))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('since May 2025: shown price', MUTED, Math.max(0.3, r(RULE)), 46)}
            {chip('must include mandatory fees', TEAL, Math.max(0.3, r(RULE + 60)), 46)}
            {chip('but not taxes 🚫', RED, r(NOTTAX), 50)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('1. click to the final screen', TEAL, 1, 48)}
            {chip('2. compare totals, not nightly', GOLD, r(COMPARE), 46)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$936 in room + resort fees, plus ~15% tax on all of it. what's the real total?" durSec={7.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · fees and taxes vary by hotel and city · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short110ResortFee;
