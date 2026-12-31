import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #90: credit card annual fee (immersive, 64.9s)
// =============================================================================
export const compositionConfig = {
  id: 'Short109AnnualFee',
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

// THE MATH: $95/yr card at 2% back vs free card at 1.5%. Spend $800/mo = $9,600/yr.
// 2% = $192 - $95 = $97 net. 1.5% = $144. Free card wins by $47/yr. Break-even: $95 / 0.5% = $19,000/yr. Illustrative.

const TWO = F(3.0); // "two percent back" @ 3.04
const FREE = F(4.4); // "The free one only gives one and a half" @ 4.42
const EASY = F(6.5); // "Easy choice, right?" @ 6.51
const SETUP = F(8.15);
const MONTH = F(8.3); // "eight hundred a month" @ 8.31
const YEAR = F(10.2); // "ninety six hundred a year" @ 10.21
const COST = F(12.85);
const C192 = F(14.05); // "a hundred ninety two" @ 14.07
const MINUS = F(15.4); // "Minus the fee" @ 15.42
const KEEP = F(17.1); // "You keep ninety seven" @ 17.15
const PAUSE_FROM = F(19.0);
const PAUSE_DUR = F(6.4);
const REVEAL = F(25.55); // "The free one" @ 25.61
const C144 = F(26.6); // "A hundred forty four dollars" @ 26.66
const LOSE = F(28.5); // "losing forty seven a year" @ 28.55
const ALT = F(31.45); // "To break even" @ 31.63
const COVER = F(34.35); // "cover ninety five dollars" @ 34.39
const NINETEEN = F(36.55); // "nineteen thousand dollars of spending" @ 36.59
const EVERY = F(39.65); // "Every single year" @ 39.70
const SAME = F(41.5); // "Same purchases" @ 41.68
const GROC = F(42.9); // "Same groceries" @ 42.96
const LESS = F(44.3); // "Less money" @ 44.35
const PRINT = F(45.7); // "Here's the fine print" @ 45.87
const BONUS = F(47.7); // "Sign up bonuses and travel credits" @ 47.73
const ONLY = F(50.65); // "only if you actually use them" @ 50.69
const ACTION = F(53.3); // "So divide the fee by the extra rate" @ 53.50
const TAKE = F(56.0); // "If you don't spend that much, take the free card" @ 56.05
const OUTRO = F(59.5); // loop line @ 59.63
const LOOP = F(63.5);
const END = F(64.9);

const Short109AnnualFee: React.FC = () => {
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
  const free = Math.round(144 * EASE_INOUT(prog(f, C144 - 4, C144 + 20)));
  const be = Math.round(19000 * EASE_INOUT(prog(f, NINETEEN - 4, NINETEEN + 24)));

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

  const card = (name: string, rate: string, fee: string, color: string, op: number) => (
    <div style={{ opacity: op, flex: 1, borderRadius: 24, padding: '26px 20px', background: color, boxShadow: '0 18px 50px rgba(0,0,0,0.5)', textAlign: 'center' }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: 'rgba(255,255,255,0.8)' }}>{name}</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 84, color: '#ffffff' }}>{rate}</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 38, color: '#ffffff' }}>{fee}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1a2434" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'THE 2% CARD WITH A FEE', color: '#ffffff' },
              { text: 'LOSES TO THE FREE ONE', color: RED },
            ]}
            subtitle="the annual fee, divided out"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="YOUR SPENDING" color={TEAL} y={200} at={SETUP} until={F(18.8)} />
        <Kicker text="BREAK-EVEN" color={TEAL} y={200} at={ALT} until={F(45.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.3)} />

        {/* hook: two cards */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 470, opacity: hookOp }}>
            <div style={{ display: 'flex', gap: 30 }}>
              {card('PREMIUM', '2%', '$95 / year', '#2a5ea8', Math.max(0.3, hk(TWO)))}
              {card('FREE', '1.5%', '$0 / year', '#3a4250', hk(FREE))}
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: GOLD, opacity: hk(EASY) }}>easy choice, right? 🤔</div>
          </div>
        ) : null}

        {/* what: spending */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {chip('🛒 $800 / month', GOLD, Math.max(0.3, r(MONTH)), 56)}
            {chip('= $9,600 / year', GOLD, r(YEAR), 56)}
          </div>
        ) : null}

        {/* cost: premium net */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp }}>
            {row('2% of $9,600', '$192', '#e6e9ee', Math.max(0.3, r(C192)))}
            {row('annual fee', '−$95', RED, Math.max(0.3, r(MINUS)))}
            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: TEAL, opacity: r(KEEP) }}>you keep $97</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>2% card: $97</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: MUTED }}>free card: 1.5%</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 68, color: GOLD }}>who pays more?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>THE FREE CARD PAYS</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: TEAL }}>${free}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: RED, opacity: r(LOSE) }}>you lose $47 / year</div>
          </div>
        ) : null}

        {/* alt: break-even */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp, textAlign: 'center' }}>
            {chip('$95 fee ÷ 0.5% extra', TEAL, Math.max(0.3, r(COVER)), 56)}
            <div style={{ marginTop: 26, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: GOLD, opacity: r(NINETEEN) }}>${be.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: RED, opacity: r(EVERY) }}>of spending, every year</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same purchases', TEAL, 1)}
            {chip('same groceries 🛒', TEAL, r(GROC))}
            {chip('less money', RED, r(LESS))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('sign-up bonuses + travel credits', MUTED, Math.max(0.3, r(BONUS)), 44)}
            {chip('can change the math…', MUTED, Math.max(0.3, r(BONUS + 30)), 48)}
            {chip('only if you use them', RED, r(ONLY), 50)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('1. fee ÷ extra rate', TEAL, 1, 52)}
            {chip('2. spend less? take the free card', GOLD, r(TAKE), 44)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="2% back with a $95 fee, or 1.5% free. on $800 a month, which pays more?" durSec={6.4} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · rewards and fees vary by card · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short109AnnualFee;
