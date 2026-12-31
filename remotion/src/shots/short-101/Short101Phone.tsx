import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #82: phone protection plan (immersive, 65.1s)
// =============================================================================
export const compositionConfig = {
  id: 'Short101Phone',
  durationInSeconds: 65.1,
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

// THE MATH: carrier device protection ~$17/mo (typical $15-18 for premium phones) x 24 months = $408.
// Case + screen protector ~$40. If nothing breaks, keep ~$368. Claims carry deductibles. Illustrative.

const LINE = F(1.5); // "they add one more line" @ 1.50
const PROT = F(3.25); // "Device protection" @ 3.29
const SEVENTEEN = F(4.75); // "Seventeen dollars a month" @ 4.76
const SETUP = F(7.6);
const COVERS = F(7.78); // "It covers a cracked screen" @ 7.78
const DEDUCT = F(10.4); // "But every claim still has a deductible" @ 10.43
const HUNDRED = F(12.9); // "Often a hundred dollars or more" @ 12.92
const COST = F(15.25);
const TWOYRS = F(16.25); // "about two years" @ 16.28
const TOTAL = F(19.75); // "is four hundred eight dollars" @ 19.75
const ALT = F(22.05);
const FORTY = F(24.5); // "cost about forty" @ 24.52
const CARDS = F(25.7); // "some credit cards cover your phone" @ 25.74
const PAUSE_FROM = F(29.5);
const PAUSE_DUR = F(6.25);
const REVEAL = F(35.8); // "About three hundred seventy" @ 35.83
const NEVER = F(38.4); // "For a phone that never cracked" @ 38.43
const SAME = F(40.85); // "Same phone" @ 40.92
const YEARS = F(42.1); // "Same two years" @ 42.14
const POCKET = F(43.25); // "Same pocket" @ 43.30
const PRINT = F(45.0); // "Here's the fine print" @ 45.09
const OFTEN = F(46.85); // "If you break phones often" @ 46.88
const PAYOFF = F(48.2); // "the plan can pay off" @ 48.23
const CARDLIM = F(50.6); // "card coverage has its own deductible and limits" @ 50.62
const BOTH = F(54.3); // "Read both" @ 54.33
const ACTION = F(55.95); // "So before you sign" @ 55.99
const QUESTION = F(58.7); // "What is the deductible?" @ 58.74
const OUTRO = F(60.7); // loop line @ 60.78
const LOOP = F(63.6);
const END = F(65.1);

const Short101Phone: React.FC = () => {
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
  const kept = Math.round(368 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));
  const months = Math.max(1, Math.min(24, Math.ceil(24 * EASE_INOUT(prog(f, COST + 4, TOTAL)))));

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
              { text: 'PHONE PROTECTION PLAN?', color: '#ffffff' },
              { text: '= $408 FOR "JUST IN CASE"', color: RED },
            ]}
            subtitle="ask about the deductible"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="WHAT YOU GET" color={TEAL} y={200} at={SETUP} until={F(21.8)} />
        <Kicker text="THE CHEAP WAY" color={GOLD} y={200} at={ALT} until={F(29.2)} />
        <Kicker text="SAME PHONE" color={TEAL} y={200} at={REVEAL} until={F(44.8)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.5)} />

        {/* hook: the checkout */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>📱 NEW PHONE · CHECKOUT</div>
              {row('phone', '$42/mo')}
              {row('line access', '$35/mo')}
              {row('device protection', '+$17/mo', '#c8323e', Math.max(hk(LINE) * 0.3, hk(PROT)))}
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED, opacity: hk(F(6.2)) }}>“just in case” 🤷</div>
          </div>
        ) : null}

        {/* what you get */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {chip('covers cracks + loss ✓', TEAL, Math.max(0.3, r(COVERS)), 52)}
            {chip('every claim: a deductible', RED, r(DEDUCT), 48)}
            {chip('often $100+', RED, r(HUNDRED), 56)}
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>$17 × {months} MONTHS</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: months === 24 ? RED : '#e6e9ee' }}>${17 * months}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: MUTED, opacity: Math.max(0.3, r(TWOYRS)) }}>about one phone's life</div>
          </div>
        ) : null}

        {/* cheap way */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('🛡️ case + screen protector', TEAL, 1, 50)}
            {chip('≈ $40 once', TEAL, r(FORTY), 56)}
            {chip('💳 some cards cover phones', GOLD, r(CARDS), 48)}
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>plan <span style={{ color: RED }}>$408</span></div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>case <span style={{ color: TEAL }}>$40</span></div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 68, color: GOLD }}>nothing breaks: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>YOU KEEP</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 160, color: GOLD }}>~${kept}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: TEAL, opacity: r(NEVER) }}>for a phone that never cracked</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same phone', TEAL, 1)}
            {chip('same two years', TEAL, r(YEARS))}
            {chip('same pocket', GOLD, r(POCKET))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('break phones often?', MUTED, Math.max(0.3, r(OFTEN)), 52)}
            {chip('→ the plan can pay off ✓', TEAL, r(PAYOFF), 48)}
            {chip('card cover: own deductible + limits', MUTED, r(CARDLIM), 40)}
            {chip('read both 📄', GOLD, r(BOTH), 50)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('before you sign ✍️', MUTED, 1, 52)}
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD, opacity: r(QUESTION) }}>“what's the deductible?”</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$408 for the plan vs $40 for a case. if nothing breaks, what do you keep?" durSec={6.25} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · plans and deductibles vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short101Phone;
