import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #93: payday loan rollovers (immersive, 63.6s)
// =============================================================================
export const compositionConfig = {
  id: 'Short112Payday',
  durationInSeconds: 63.6,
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

// THE MATH: $15 per $100 per 2 weeks (CFPB typical) -> $400 loan = $60 fee, $460 due. APR = 15% x 26 = 390% ("almost 400%").
// Roll over 10 times (~5 months): 10 x $60 = $600 in fees, $400 still owed. Federal credit union PALs are capped at 28% APR. Illustrative.

const PAID = F(3.7); // "you've paid six hundred" @ 3.74
const OWE = F(5.0); // "And you still owe four hundred" @ 5.06
const SETUP = F(7.4);
const F15 = F(9.1); // "Fifteen dollars for every hundred" @ 9.17
const WEEKS = F(11.4); // "due in two weeks" @ 11.47
const COST = F(13.45);
const RENT = F(16.05); // "rent comes" @ 16.12
const FULL = F(18.0); // "the full four sixty" @ 18.08
const PAUSE_FROM = F(19.85);
const PAUSE_DUR = F(5.6);
const REVEAL = F(25.5); // "About three hundred ninety percent" @ 25.54
const PER = F(27.9); // "Fifteen percent every two weeks" @ 27.93
const ALT = F(31.85); // "Ten rollovers" @ 31.94
const FEES = F(33.85); // "Six hundred dollars in fees" @ 33.89
const STILL = F(35.9); // "the four hundred is still sitting there" @ 35.93
const SAME = F(38.5); // "Same four hundred" @ 38.60
const SIXH = F(40.55); // "Six hundred in fees" @ 40.60
const ZERO = F(42.8); // "Zero paid down" @ 42.83
const PRINT = F(45.25); // "Here's the fine print" @ 45.37
const VARY = F(47.2); // "Fees and limits vary by state" @ 47.26
const BAN = F(49.25); // "some states ban these loans" @ 49.27
const ACTION = F(52.7); // "ask a credit union" @ 52.79
const ADV = F(56.75); // "Or a pay advance" @ 56.81
const OUTRO = F(59.5); // loop line @ 59.61
const LOOP = F(62.2);
const END = F(63.6);

const Short112Payday: React.FC = () => {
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
  const apr = Math.round(390 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));
  const rolls = Math.round(10 * prog(f, ALT + 4, FEES + 6));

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
              { text: 'BORROW $400', color: '#ffffff' },
              { text: 'PAY $600. STILL OWE $400', color: RED },
            ]}
            subtitle="the payday loan rollover"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="THE FEE" color={TEAL} y={200} at={SETUP} until={F(19.6)} />
        <Kicker text="THE ROLLOVER" color={RED} y={200} at={ALT} until={F(45.0)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.3)} />

        {/* hook: loan card */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>💵 PAYDAY LOAN · 5 MONTHS LATER</div>
              {row('borrowed', '$400', '#1a1d24')}
              {row('fees paid', '$600', '#c0303a', Math.max(0.3, hk(PAID)))}
              {row('still owed', '$400', '#c0303a', hk(OWE))}
            </div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {chip('"just a small fee"', MUTED, 1, 52)}
            {chip('$15 per $100 borrowed', GOLD, Math.max(0.3, r(F15)), 54)}
            {chip('due in 2 weeks ⏳', TEAL, r(WEEKS), 52)}
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp }}>
            {row('fee on $400', '$60', '#e6e9ee')}
            {row('rent is due too 🏠', '−', RED, Math.max(0.3, r(RENT)))}
            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: RED, opacity: r(FULL) }}>can't pay the full $460</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>pay $60, roll it over</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED }}>every 2 weeks</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>APR = ?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>THE YEARLY RATE</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>~{apr}%</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: GOLD, opacity: r(PER) }}>15% every 2 weeks × 26</div>
          </div>
        ) : null}

        {/* alt: rollover counter */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {row('rollovers', `${rolls}`, '#e6e9ee')}
            {row('fees paid', `$${(rolls * 60).toLocaleString('en-US')}`, RED)}
            {row('still owed', '$400', RED, Math.max(0.3, r(STILL)))}
            <div style={{ marginTop: 20, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED, opacity: r(FEES) }}>≈ 5 months</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same $400', TEAL, 1)}
            {chip('$600 in fees', RED, r(SIXH))}
            {chip('$0 paid down', GOLD, r(ZERO))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('fees + limits vary by state', MUTED, Math.max(0.3, r(VARY)), 46)}
            {chip('some states ban them 🚫', RED, r(BAN), 50)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('credit union payday', TEAL, 1, 50)}
            {chip('alternative loan (≤28% APR)', TEAL, 1, 44)}
            {chip('or a pay advance from work', GOLD, r(ADV), 46)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$15 per $100, every two weeks, rolled over. what's the yearly rate?" durSec={5.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · rules vary by state · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short112Payday;
