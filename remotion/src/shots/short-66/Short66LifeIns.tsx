import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #47: term vs whole life (immersive, 65.1s)
// =============================================================================
export const compositionConfig = {
  id: 'Short66LifeIns',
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

// THE MATH (illustrative premiums): $500k payout. 20-yr term ≈ $30/mo; whole life ≈ $350/mo.
// Invest the $320/mo difference at 7% for 20 years → ≈ $166,700 (contributions $76,800).

const PAYOUT = F(2.6); // "Same half-million dollar payout" @ 2.65
const T30 = F(5.05); // "about thirty dollars a month" @ 5.07
const W350 = F(7.45); // "three hundred fifty" @ 7.46
const PUSH = F(8.75); // "Guess which one the salesperson pushes" @ 8.75
const TERM = F(11.4); // "Term life covers you" @ 11.44
const KIDS = F(16.4); // "while your kids are young" @ 16.40
const WHOLE = F(19.5); // "Whole life lasts forever" @ 19.50
const TENX = F(23.2); // "ten times more" @ 23.24
const COMM = F(24.5); // "the commission is often much bigger" @ 24.55
const PAUSE_FROM = F(26.95);
const PAUSE_DUR = F(6.6);
const INVEST = F(34.05); // "Three hundred twenty dollars a month, invested" @ 34.09
const K166 = F(38.9); // "a hundred sixty-six thousand" @ 38.92
const PAIDIN = F(41.85); // "seventy-six thousand eight hundred" @ 41.89
const SLOWER = F(45.9); // "grows slower" @ 45.93
const TWIST = F(50.45); // "Whole life can make sense for a few people" @ 50.50
const BUYTERM = F(55.6); // "buy term, invest the rest" @ 55.63
const ASK = F(57.9); // "ask how your agent gets paid" @ 57.95
const OUTRO = F(60.75); // "Same payout." @ 60.79
const LOOP = F(63.7);
const END = F(65.1);

const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const Policy: React.FC<{ name: string; price: string; color: string; op?: number; sub?: string; glow?: number }> = ({ name, price, color, op = 1, sub, glow = 0 }) => (
  <div style={{ width: 360, opacity: op, textAlign: 'center', background: '#1d232b', border: `6px solid ${color}`, borderRadius: 22, padding: '22px 10px', boxShadow: glow > 0.05 ? `0 0 ${46 * glow}px ${color}` : 'none' }}>
    <div style={{ fontSize: 70 }}>🛡️</div>
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>{name}</div>
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>pays $500,000</div>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color }}>{price}</div>
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>per month</div>
    {sub ? <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 32, color }}>{sub}</div> : null}
  </div>
);

const Short66LifeIns: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  const cardsOp = Math.max(early, outro, prog(f, F(0.4), F(0.8)) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM)));
  const inHook = f < TERM;
  const tOp = Math.max(early, outro, inHook ? r(T30) : 1);
  const wOp = Math.max(early, outro, inHook ? r(W350) : 1);
  const growOp = prog(f, INVEST - 8, INVEST) * (1 - prog(f, TWIST - 8, TWIST));
  const g = EASE_INOUT(prog(f, INVEST + 4, K166 + 12));
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const BW = 760;
  const r12 = 0.07 / 12;
  const months = 240 * g;
  const val = (320 * (Math.pow(1 + r12, months) - 1)) / r12;

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'SAME $500K PAYOUT', color: '#ffffff' },
              { text: '$30 OR $350 A MONTH', color: RED },
            ]}
            subtitle="term vs whole life insurance"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="TWO POLICIES" color={GOLD} y={200} at={TERM} until={F(26.7)} />
        <Kicker text="INVEST THE DIFFERENCE" color={TEAL} y={200} at={INVEST - 8} until={F(50.2)} />
        <Kicker text="WHO IT'S FOR" color={TEAL} y={200} at={TWIST} until={F(60.5)} />

        {/* the two policies */}
        {cardsOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, display: 'flex', justifyContent: 'space-between', opacity: cardsOp }}>
            <Policy name="TERM · 20 YRS" price="~$30" color={TEAL} op={tOp} sub={!inHook && outro < 0.5 ? (r(KIDS) > 0.5 ? 'while kids are young' : 'simple') : undefined} glow={inHook ? 0 : r(TERM) * (1 - r(WHOLE))} />
            <Policy name="WHOLE LIFE" price="~$350" color={RED} op={wOp} sub={!inHook && outro < 0.5 && f >= WHOLE ? (r(COMM) > 0.5 ? 'bigger commission' : r(TENX) > 0.5 ? '~10× the price' : 'cash value') : undefined} glow={outro > 0.5 || early > 0.5 ? 0 : inHook ? r(PUSH) : r(WHOLE)} />
          </div>
        ) : null}
        <div style={{ position: 'absolute', left: 0, right: 40, top: 1080, textAlign: 'center', opacity: Math.max(early, outro) ? 0 : r(PUSH) * (1 - r(TERM)) }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD }}>which one gets pushed? 🤔</div>
        </div>

        {/* invest the difference */}
        {growOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 520, opacity: growOp }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginBottom: 10 }}>$320/mo difference · 7% · 20 years</div>
            <div style={{ width: BW, height: 90, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
              <div style={{ width: (BW * val) / 166697, height: 90, borderRadius: 12, background: TEAL }} />
            </div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: TEAL }}>{fmt(val)}</div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(PAIDIN) }}>you put in $76,800</div>
            <div style={{ width: BW, marginTop: 30, padding: '20px 24px', borderRadius: 16, border: `3px solid ${GOLD}`, textAlign: 'center', opacity: r(SLOWER), fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, color: GOLD }}>whole-life cash value often grows slower early on, after fees</div>
          </div>
        ) : null}

        {/* twist */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: twistOp, textAlign: 'center' }}>
            <div style={{ padding: '22px 28px', borderRadius: 18, border: `3px solid ${MUTED}`, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 38, color: '#e6e9ee' }}>whole life can fit a few people<br />(e.g. estate planning)</div>
            <div style={{ marginTop: 26, padding: '22px 28px', borderRadius: 18, border: `3px solid ${TEAL}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: TEAL, opacity: r(BUYTERM) }}>most families: buy term, invest the rest</div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: GOLD, opacity: r(ASK) }}>"how do you get paid?" 💬</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="buy term, invest the $320 difference for 20 years. result?" durSec={6.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        premiums illustrative, vary by age & health · 7% not guaranteed · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short66LifeIns;
