import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #92: cancel PMI at 80% (immersive, 64.9s)
// =============================================================================
export const compositionConfig = {
  id: 'Short111Pmi',
  durationInSeconds: 64.9,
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

// THE MATH: $300K home, 5% down -> $285K loan, 6.5%/30yr (P&I ~$1,801). PMI 0.8%/yr x $285K = $2,280 = $190/mo.
// Homeowners Protection Act: request cancellation at 80% of original value; automatic termination at 78% (scheduled).
// Amortization: 80% at month 124, 78% at month 135 -> 11 months x $190 = $2,090. FHA MIP differs. Illustrative.

const NOTYOU = F(2.9); // "doesn't protect you" @ 2.92
const LENDER = F(4.35); // "It protects your lender" @ 4.37
const SETUP = F(6.1);
const LESS = F(8.85); // "less than twenty percent down" @ 8.92
const SAY = F(10.8); // "Say, five percent on a $300K home" @ 10.85
const COST = F(14.25);
const M190 = F(16.75); // "About a hundred ninety a month" @ 16.80
const TOP = F(18.35); // "on top of your mortgage" @ 18.39
const PAUSE_FROM = F(20.85);
const PAUSE_DUR = F(7.7);
const REVEAL = F(28.65); // "At eighty percent" @ 28.70
const SOONER = F(30.9); // "eleven months sooner" @ 30.92
const K2 = F(32.45); // "About two thousand dollars" @ 32.47
const ALT = F(35.0); // "And if your home's value went up" @ 35.10
const APPR = F(37.0); // "a new appraisal" @ 37.03
const YEARS = F(38.4); // "years earlier" @ 38.45
const SAME = F(39.95); // "Same house" @ 40.07
const SLOAN = F(41.1); // "Same loan" @ 41.14
const ASK = F(42.1); // "You just had to ask" @ 42.14
const PRINT = F(44.1); // "Here's the fine print" @ 44.24
const HIST = F(45.8); // "good payment history" @ 45.82
const RULES = F(47.45); // "lenders have their own rules" @ 47.48
const FHA = F(49.6); // "FHA loans work differently" @ 49.67
const ACTION = F(52.4); // "So look up your loan balance" @ 52.55
const DIV = F(54.1); // "Divide it by what you paid" @ 54.14
const CALL = F(56.05); // "Near eighty percent? Call your lender" @ 56.09
const OUTRO = F(59.7); // loop line @ 59.76
const LOOP = F(63.5);
const END = F(64.9);

const Short111Pmi: React.FC = () => {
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
  const saved = Math.round(2090 * EASE_INOUT(prog(f, K2 - 4, K2 + 20)));
  // loan-to-value bar 95% -> 78%; marker at 80% lights on the reveal
  const ltvX = (p: number) => ((95 - p) / 17) * 700;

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
              { text: '$190 A MONTH', color: '#ffffff' },
              { text: 'TO PROTECT YOUR LENDER', color: RED },
            ]}
            subtitle="PMI, and when you can drop it"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="WHAT IS PMI" color={TEAL} y={200} at={SETUP} until={F(20.6)} />
        <Kicker text="EVEN SOONER" color={TEAL} y={200} at={ALT} until={F(43.9)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.5)} />

        {/* hook: mortgage statement */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🏠 MONTHLY MORTGAGE STATEMENT</div>
              {row('principal + interest', '$1,801', '#1a1d24')}
              {row('PMI', '$190', '#c0303a')}
              {row('protects you?', '✗', '#c0303a', Math.max(0.3, hk(NOTYOU)))}
            </div>
            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: GOLD, opacity: hk(LENDER) }}>it protects your lender 🏦</div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {chip('PMI = private mortgage insurance', GOLD, 1, 44)}
            {chip('owed under 20% down', MUTED, Math.max(0.3, r(LESS)), 50)}
            {chip('$300K home · 5% down', TEAL, r(SAY), 50)}
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp }}>
            {row('loan', '$285,000', '#e6e9ee')}
            {row('PMI 0.8% / year', '$2,280', RED, 1)}
            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: r(M190) }}>≈ $190 / month</div>
            <div style={{ textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: MUTED, opacity: r(TOP) }}>on top of your mortgage</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#e6e9ee' }}>auto-drops at 78%</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED }}>of the original value</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 68, color: GOLD }}>ask earlier at…?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>ASK TO CANCEL AT</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: TEAL, lineHeight: 1.1 }}>80%</div>
            <div style={{ position: 'relative', height: 70, margin: '10px 50px 0' }}>
              <div style={{ position: 'absolute', left: 0, right: 0, top: 28, height: 14, borderRadius: 7, background: '#2a323c' }} />
              <div style={{ position: 'absolute', left: ltvX(80), top: 6, width: 8, height: 58, background: TEAL }} />
              <div style={{ position: 'absolute', left: ltvX(78), top: 6, width: 8, height: 58, background: MUTED }} />
            </div>
            <div style={{ position: 'relative', height: 40, margin: '0 50px', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26 }}>
              <span style={{ position: 'absolute', left: 0, color: MUTED }}>95%</span>
              <span style={{ position: 'absolute', left: ltvX(80) - 40, color: TEAL }}>80</span>
              <span style={{ position: 'absolute', left: ltvX(78) - 4, color: MUTED }}>78</span>
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: GOLD, opacity: r(SOONER) }}>11 months sooner</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: TEAL, opacity: r(K2) }}>~${saved.toLocaleString('en-US')} you stop paying</div>
          </div>
        ) : null}

        {/* alt */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('home value went up? 📈', TEAL, 1, 52)}
            {chip('new appraisal', GOLD, Math.max(0.3, r(APPR)), 52)}
            {chip('could mean years earlier', TEAL, r(YEARS), 48)}
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same house 🏠', TEAL, 1)}
            {chip('same loan', TEAL, r(SLOAN))}
            {chip('you just had to ask', GOLD, r(ASK))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('good payment history needed', MUTED, Math.max(0.3, r(HIST)), 46)}
            {chip('lenders have their own rules', MUTED, Math.max(0.3, r(RULES)), 46)}
            {chip('FHA loans work differently', RED, r(FHA), 48)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('1. look up your balance', TEAL, 1, 50)}
            {chip('2. ÷ what you paid', TEAL, Math.max(0.3, r(DIV)), 50)}
            {chip('3. near 80%? call your lender 📞', GOLD, r(CALL), 44)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="PMI drops off on its own at 78%. at what point can you ask to cancel it?" durSec={7.7} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · conventional loans · rules vary by lender · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short111Pmi;
