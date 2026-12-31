import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #81: deferred interest (immersive, 65.2s)
// =============================================================================
export const compositionConfig = {
  id: 'Short100Deferred',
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

// THE MATH: $2,400 couch, "no interest if paid in full in 12 months", 29.99% deferred APR. Pay $190/mo x 12 = $2,280,
// $120 left. Back-charged interest on the declining balance = ~$406. Tip: $2,400 / 11 = ~$218/mo. Illustrative.

const COUCH = F(3.75); // "twenty four hundred dollar couch" @ 3.77
const SETUP = F(6.5);
const IFPAID = F(8.05); // "if paid in full" @ 8.07
const DEFERRED = F(9.55); // "That's deferred interest" @ 9.58
const COUNTING = F(11.25); // "still counting" @ 11.26
const COST = F(14.8);
const DAY365 = F(17.1); // "On day three sixty five" @ 17.14
const OWE = F(18.7); // "you still owe a hundred twenty" @ 18.75
const ALT = F(21.65);
const BACK = F(23.6); // "back to day one" @ 23.61
const THIRTY = F(24.8); // "At about thirty percent" @ 24.84
const PAUSE_FROM = F(27.55);
const PAUSE_DUR = F(6.7);
const REVEAL = F(34.3); // "About four hundred dollars" @ 34.34
const BECAUSE = F(36.35); // "Because of a hundred twenty" @ 36.36
const SAME = F(38.55); // "Same couch" @ 38.60
const PAYS = F(39.5); // "Same payments" @ 39.56
const SHORT = F(41.0); // "One month short" @ 41.06
const PRINT = F(43.25); // "Here's the fine print" @ 43.33
const TRUE0 = F(45.1); // "A true zero percent card" @ 45.13
const BACKWARD = F(49.1); // "Deferred interest reaches backward" @ 49.12
const WORDS = F(51.45); // "Look for the words" @ 51.50
const ACTION = F(54.9); // "So divide the price by eleven" @ 54.98
const ELEVEN = F(56.1); // "eleven, not twelve" @ 56.16
const EARLY = F(58.1); // "Pay that every month, and finish early" @ 58.13
const OUTRO = F(60.9); // loop line @ 60.96
const LOOP = F(63.7);
const END = F(65.2);

const Short100Deferred: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const whatOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, COST - 8, COST));
  const costOp = prog(f, COST, COST + 8) * (1 - prog(f, ALT - 8, ALT));
  const altOp = prog(f, ALT, ALT + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, SAME - 8, SAME));
  const sameOp = prog(f, SAME, SAME + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const total = Math.round(406 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));
  const meter = Math.round(406 * EASE_INOUT(prog(f, COUNTING - 4, COUNTING + 50)));
  const month = Math.max(1, Math.min(12, Math.ceil(12 * EASE_INOUT(prog(f, COST + 4, DAY365 + 6)))));
  const left = 2400 - 190 * month;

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
      <ShortsBackdrop base={INK} glow="#1c2a2e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '"NO INTEREST FOR 12 MONTHS"?', color: '#ffffff' },
              { text: '$120 SHORT = ~$400', color: RED },
            ]}
            subtitle="deferred interest reaches backward"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="DEFERRED INTEREST" color={TEAL} y={200} at={SETUP} until={F(21.4)} />
        <Kicker text="DAY ONE" color={GOLD} y={200} at={ALT} until={F(27.3)} />
        <Kicker text="ONE MONTH SHORT" color={TEAL} y={200} at={REVEAL} until={F(43.0)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.7)} />

        {/* hook: the sign + the couch */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#c8323e' }}>NO INTEREST</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#1a1d24' }}>for 12 months!</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: '#9a9488' }}>*if paid in full</div>
            </div>
            <div style={{ marginTop: 24, fontSize: 120, opacity: Math.max(0.3, hk(COUCH)) }}>🛋️</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: hk(COUCH) }}>$2,400</div>
          </div>
        ) : null}

        {/* what: deferred interest, quietly counting */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp, textAlign: 'center' }}>
            {chip('*if paid in full', RED, Math.max(0.3, r(IFPAID)), 56)}
            {chip('= deferred interest', MUTED, r(DEFERRED), 52)}
            <div style={{ marginTop: 30, opacity: r(COUNTING) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>QUIETLY COUNTING 🤫</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: RED, opacity: 0.55 }}>${meter}</div>
            </div>
          </div>
        ) : null}

        {/* cost: paying down */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>$190/MO · MONTH {month}</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginTop: 10 }}>STILL OWED</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: month === 12 ? RED : '#e6e9ee' }}>${left.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: RED, opacity: r(OWE) }}>on day 365</div>
          </div>
        ) : null}

        {/* back to day one */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('all the interest', RED, 1, 56)}
            {chip('⏪ back to day one', RED, r(BACK), 54)}
            {chip('~30% for the whole year', GOLD, r(THIRTY), 50)}
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}><span style={{ color: RED }}>$120</span> short</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>1 year × ~30%</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>your bill: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>BACK-CHARGED INTEREST</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 160, color: RED }}>~${total}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED, opacity: r(BECAUSE) }}>because of $120</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same couch', TEAL, 1)}
            {chip('same payments', TEAL, r(PAYS))}
            {chip('one month short', RED, r(SHORT))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('true 0% → interest going forward', TEAL, Math.max(0.3, r(TRUE0)), 42)}
            {chip('deferred → reaches backward ⏪', RED, r(BACKWARD), 44)}
            {chip('look for: "if paid in full"', GOLD, r(WORDS), 46)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('price ÷ 11, not 12', TEAL, Math.max(0.3, r(ELEVEN)), 56)}
            {chip('$2,400 ÷ 11 ≈ $218/mo', MUTED, r(ELEVEN + 12), 50)}
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 62, color: GOLD, opacity: r(EARLY) }}>finish early ✓</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$120 short, a year of ~30% interest. what lands on your bill?" durSec={6.7} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · terms vary by store and lender · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short100Deferred;
