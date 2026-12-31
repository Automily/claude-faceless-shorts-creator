import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #80: checking account maintenance fee (immersive, 64.8s)
// =============================================================================
export const compositionConfig = {
  id: 'Short99BankFee',
  durationInSeconds: 64.8,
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

// THE MATH: $12/month maintenance fee x 12 = $144/yr; x 10 years = $1,440. Fees commonly ~$5-15/mo,
// often waived with direct deposit or a minimum balance; many banks/credit unions charge $0. Illustrative.

const NEVER = F(2.45); // "There's a line you never noticed" @ 2.47
const FEE = F(4.15); // "Monthly maintenance fee" @ 4.18
const TWELVE = F(5.45); // "Twelve dollars" @ 5.47
const SETUP = F(6.95);
const OWN = F(8.35); // "to hold your own money" @ 8.36
const EVERY = F(9.55); // "Every month, whether you use it or not" @ 9.57
const COST = F(12.5);
const YEAR = F(13.65); // "a hundred forty four a year" @ 13.69
const SINCE = F(16.2); // "since the day you opened the account" @ 16.20
const ALT = F(20.25);
const WAIVED = F(21.35); // "waived with direct deposit" @ 21.35
const MINBAL = F(22.85); // "or a minimum balance" @ 22.87
const ZERO = F(24.45); // "plenty charge nothing at all" @ 24.46
const PAUSE_FROM = F(28.25);
const PAUSE_DUR = F(5.7);
const REVEAL = F(33.95); // "One thousand four hundred forty" @ 33.98
const CHECKING = F(36.4); // "For a checking account" @ 36.44
const SAME = F(38.3); // "Same debit card" @ 38.35
const APP = F(39.55); // "Same app" @ 39.58
const PAY = F(40.35); // "Same paycheck" @ 40.39
const PRINT = F(42.5); // "Here's the fine print" @ 42.54
const LIST = F(44.6); // "Switching means moving your autopays" @ 44.61
const CALL = F(49.35); // "Or just call and ask them to waive it" @ 49.38
const MANY = F(52.15); // "Many will" @ 52.19
const ACTION = F(53.95); // "So find that line" @ 54.00
const PHONE = F(56.75); // "Then make one phone call" @ 56.77
const OUTRO = F(59.0); // loop line @ 59.05
const LOOP = F(63.3);
const END = F(64.8);

const Short99BankFee: React.FC = () => {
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
  const total = Math.round(1440 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));
  const months = Math.max(1, Math.min(12, Math.ceil(12 * EASE_INOUT(prog(f, COST + 4, YEAR + 10)))));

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
              { text: 'A $12 BANK FEE?', color: '#ffffff' },
              { text: '= $1,440 IN 10 YEARS', color: RED },
            ]}
            subtitle="for holding your own money"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE FEE" color={TEAL} y={200} at={SETUP} until={F(20.0)} />
        <Kicker text="IT'S OPTIONAL" color={GOLD} y={200} at={ALT} until={F(28.0)} />
        <Kicker text="SAME EVERYTHING" color={TEAL} y={200} at={REVEAL} until={F(42.3)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(58.8)} />

        {/* hook: the statement */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🏦 CHECKING · STATEMENT</div>
              {row('paycheck deposit', '+$2,400', '#1f8a70')}
              {row('groceries', '−$86')}
              {row('maintenance fee', '−$12', '#c8323e', hk(NEVER))}
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED, opacity: hk(FEE) }}>↑ never noticed it</div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {chip('🏦 a fee to hold YOUR money', RED, Math.max(0.3, r(OWN)), 50)}
            {chip('every month', MUTED, r(EVERY), 52)}
            {chip('used or not', MUTED, r(F(10.4)), 52)}
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>$12 × {months} MONTHS</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: months === 12 ? RED : '#e6e9ee' }}>${12 * months}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: MUTED, opacity: r(SINCE) }}>since the day you opened it</div>
          </div>
        ) : null}

        {/* optional */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('waived with direct deposit ✓', TEAL, Math.max(0.3, r(WAIVED)), 48)}
            {chip('or a minimum balance ✓', TEAL, r(MINBAL), 48)}
            {chip('many banks + credit unions: $0', GOLD, r(ZERO), 44)}
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}><span style={{ color: RED }}>$12</span> a month</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>costs you $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>10 YEARS OF ONE LINE</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 160, color: RED }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED, opacity: r(CHECKING) }}>for a checking account 🙃</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same debit card', TEAL, 1)}
            {chip('same app', TEAL, r(APP))}
            {chip('same paycheck', GOLD, r(PAY))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('switching? list your autopays first', MUTED, Math.max(0.3, r(LIST)), 42)}
            {chip('📞 or ask them to waive it', TEAL, r(CALL), 48)}
            {chip('many will ✓', GOLD, r(MANY), 52)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip("🔍 check this month's statement", TEAL, 1, 46)}
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD, opacity: r(PHONE) }}>then one phone call 📞</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$12 a month for 10 years. what is that one line costing you?" durSec={5.7} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · fees and waivers vary by bank · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short99BankFee;
