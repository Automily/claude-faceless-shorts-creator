import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #83: check cashing fees (immersive, 65.4s)
// =============================================================================
export const compositionConfig = {
  id: 'Short102CheckCash',
  durationInSeconds: 65.4,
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

// THE MATH: $1,000 payroll check at ~2.5% fee = $25 (payroll-check fees commonly ~1-3%, regulated by state).
// Paid biweekly: 26 checks x $25 = $650/yr. Free bank/credit-union account + direct deposit = $0. Illustrative.

const STORE = F(3.35); // "check cashing store" @ 3.37
const HAND = F(4.75); // "They hand you nine seventy five" @ 4.78
const SETUP = F(7.15);
const FEE = F(7.65); // "two and a half percent fee" @ 7.67
const QUICK = F(9.2); // "Quick, no account, no waiting" @ 9.25
const NOTHING = F(11.5); // "It feels like nothing" @ 11.52
const COST = F(13.25);
const TWENTY6 = F(15.45); // "Twenty six paychecks a year" @ 15.46
const EVERY = F(17.25); // "Twenty five dollars, every single time" @ 17.27
const ALT = F(20.1);
const ZERO = F(23.2); // "can cost nothing" @ 23.23
const EARLY = F(24.85); // "Some even pay you a day or two early" @ 24.89
const PAUSE_FROM = F(27.8);
const PAUSE_DUR = F(6.6);
const REVEAL = F(34.45); // "Six hundred fifty dollars a year" @ 34.47
const OWN = F(36.9); // "To get your own money" @ 36.90
const SAME = F(38.75); // "Same paycheck" @ 38.79
const JOB = F(39.9); // "Same job" @ 39.94
const MONEY = F(40.85); // "Same money" @ 40.89
const PRINT = F(42.35); // "Here's the fine print" @ 42.43
const VARY = F(44.5); // "Fees vary by state and by check" @ 44.54
const TRAPS = F(47.2); // "some bank accounts have traps" @ 47.20
const PICK = F(49.95); // "pick one with no monthly fee and no overdraft" @ 49.97
const ACTION = F(53.9); // "So this payday" @ 53.95
const FORM = F(55.25); // "ask for a direct deposit form" @ 55.26
const FIVE = F(57.75); // "It takes five minutes" @ 57.78
const OUTRO = F(60.2); // loop line @ 60.23
const LOOP = F(63.9);
const END = F(65.4);

const Short102CheckCash: React.FC = () => {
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
  const total = Math.round(650 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));
  const checks = Math.max(1, Math.min(26, Math.ceil(26 * EASE_INOUT(prog(f, COST + 4, EVERY + 30)))));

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
              { text: 'CASHING YOUR PAYCHECK?', color: '#ffffff' },
              { text: '= $650 A YEAR', color: RED },
            ]}
            subtitle="to get your own money"
            y={110}
            size={62}
            warm
          />
        </div>

        <Kicker text="THE FEE" color={TEAL} y={200} at={SETUP} until={F(19.9)} />
        <Kicker text="THE FREE WAY" color={GOLD} y={200} at={ALT} until={F(27.5)} />
        <Kicker text="SAME PAYCHECK" color={TEAL} y={200} at={REVEAL} until={F(42.1)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.0)} />

        {/* hook: the counter receipt */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>💵 CHECK CASHING · RECEIPT</div>
              {row('payroll check', '$1,000.00')}
              {row('fee', '−$25.00', '#c8323e', Math.max(0.3, hk(STORE)))}
              {row('you get', '$975.00', '#1a1d24', hk(HAND))}
            </div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: RED, opacity: Math.max(0.3, r(FEE)) }}>2.5%</div>
            {chip('quick · no account · no wait', MUTED, r(QUICK), 46)}
            <div style={{ marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: MUTED, opacity: r(NOTHING) }}>feels like nothing 🤷</div>
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>PAYCHECK {checks} OF 26</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: checks === 26 ? RED : '#e6e9ee' }}>${25 * checks}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: RED, opacity: r(EVERY) }}>$25, every single time</div>
          </div>
        ) : null}

        {/* free way */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('🏦 basic bank / credit union', TEAL, 1, 50)}
            {chip('+ direct deposit = $0', TEAL, r(ZERO), 52)}
            {chip('some pay 1–2 days early ⚡', GOLD, r(EARLY), 48)}
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}><span style={{ color: RED }}>$25</span> per check</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>× 26 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>costs you $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>EVERY YEAR</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 160, color: RED }}>${total}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED, opacity: r(OWN) }}>to get your own money</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same paycheck', TEAL, 1)}
            {chip('same job', TEAL, r(JOB))}
            {chip('same money', GOLD, r(MONEY))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('fees vary by state + check', MUTED, Math.max(0.3, r(VARY)), 48)}
            {chip('some bank accounts have traps', RED, r(TRAPS), 46)}
            {chip('pick: no monthly fee, no overdraft', TEAL, r(PICK), 42)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('📝 ask for a direct deposit form', TEAL, Math.max(0.3, r(FORM)), 46)}
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD, opacity: r(FIVE) }}>5 minutes ⏱️</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$25 a check, 26 times a year. what does the check cashing store cost you?" durSec={6.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · fees vary by state and store · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short102CheckCash;
