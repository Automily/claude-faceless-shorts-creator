import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #88: lease mileage overage (immersive, 66.1s)
// =============================================================================
export const compositionConfig = {
  id: 'Short107Miles',
  durationInSeconds: 66.1,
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

// THE MATH: 10,000 mi/yr allowance vs ~13,000 driven (FHWA avg ~13.5K/driver) = 3,000/yr x 3 yrs = 9,000 over.
// 9,000 x $0.25/mi (typical overage $0.15-0.30) = $2,250. Prepaid at ~$0.15 = $1,350, ~$900 less. Illustrative.

const GREAT = F(2.8); // "The payment looks great" @ 2.80
const SIGN = F(4.35); // "You sign" @ 4.37
const DRIVE = F(5.35); // "Then you actually drive" @ 5.37
const SETUP = F(7.4);
const K13 = F(8.6); // "around thirteen thousand miles a year" @ 8.64
const COMMUTE = F(10.75); // "The commute" @ 10.79
const GROC = F(11.75); // "Groceries" @ 11.79
const TRIP = F(12.6); // "One road trip" @ 12.65
const COST = F(13.95);
const OVER3 = F(14.05); // "three thousand extra miles a year" @ 14.09
const OVER9 = F(17.9); // "nine thousand miles over" @ 17.96
const PAUSE_FROM = F(20.15);
const PAUSE_DUR = F(8.9);
const CENTS = F(21.3); // "twenty five cents for every extra mile" @ 21.34
const REVEAL = F(29.1); // "Twenty two hundred fifty dollars" @ 29.15
const TURNIN = F(31.55); // "Due at turn in" @ 31.59
const BILL = F(32.8); // "In one bill" @ 32.82
const ALT = F(34.75); // "Buying extra miles when you sign" @ 34.87
const TEN15 = F(37.8); // "Sometimes ten to fifteen cents a mile" @ 37.82
const K1350 = F(40.5); // "That's about thirteen fifty instead" @ 40.51
const SAME = F(43.1); // "Same car" @ 43.21
const MILES = F(44.1); // "Same miles" @ 44.14
const LESS = F(45.3); // "About nine hundred dollars less" @ 45.36
const PRINT = F(47.35); // "Here's the fine print" @ 47.46
const VARY = F(49.05); // "Overage rates and mile packages vary" @ 49.07
const REFUND = F(52.4); // "prepaid miles you don't use aren't always refunded" @ 52.43
const ACTION = F(55.65); // "So before you sign" @ 55.75
const ODO = F(57.2); // "check your odometer from last year" @ 57.22
const LEASE = F(59.2); // "lease the miles you actually drive" @ 59.20
const OUTRO = F(61.8); // loop line @ 61.87
const LOOP = F(64.7);
const END = F(66.1);

const Short107Miles: React.FC = () => {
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
  const odo = Math.round(10000 + 3000 * EASE_INOUT(prog(f, K13 - 2, K13 + 24)));
  const over = Math.round(9000 * EASE_INOUT(prog(f, OVER3, OVER9 + 12)));
  const total = Math.round(2250 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));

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
      <ShortsBackdrop base={INK} glow="#1c2430" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '10,000-MILE LEASE?', color: '#ffffff' },
              { text: '= $2,250 AT TURN-IN', color: RED },
            ]}
            subtitle="the mileage overage"
            y={110}
            size={60}
            warm
          />
        </div>

        <Kicker text="THE MILES" color={TEAL} y={200} at={SETUP} until={F(19.9)} />
        <Kicker text="THE FIX" color={TEAL} y={200} at={ALT} until={F(47.1)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(61.5)} />

        {/* hook: lease sheet */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🚙 LEASE · 36 MONTHS</div>
              {row('miles / year', '10,000', '#1a1d24')}
              {row('payment', '$289/mo ✨', '#1f8a5a', Math.max(0.3, hk(GREAT)))}
              {row('signed', '✍️', '#1a1d24', hk(SIGN))}
            </div>
            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: GOLD, opacity: hk(DRIVE) }}>then you drive 🛣️</div>
          </div>
        ) : null}

        {/* what: odometer */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>TYPICAL YEAR</div>
            <div style={{ display: 'inline-block', marginTop: 8, padding: '10px 30px', borderRadius: 16, background: '#05070a', border: '4px solid #3a404a', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 110, color: odo > 10000 ? RED : '#e6e9ee' }}>{odo.toLocaleString('en-US')}</div>
            <div style={{ marginTop: 20 }}>{chip('commute · groceries · road trip', MUTED, Math.max(0.3, r(COMMUTE)), 44)}</div>
          </div>
        ) : null}

        {/* cost: over */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            {chip('+3,000 miles / year', GOLD, 1, 52)}
            <div style={{ marginTop: 10, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>× 3 YEARS</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: RED }}>{over.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: RED, opacity: r(OVER9) }}>miles over</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee', opacity: Math.max(0.3, r(CENTS)) }}><span style={{ color: GOLD }}>$0.25</span> / extra mile</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: MUTED }}>× 9,000 miles</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>you owe $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>AT TURN-IN</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>${total.toLocaleString('en-US')}</div>
            <div style={{ opacity: r(TURNIN) }}>{chip('🔑 hand back the keys', MUTED, 1, 46)}</div>
            <div style={{ opacity: r(BILL) }}>{chip('one bill 🧾', RED, 1, 50)}</div>
          </div>
        ) : null}

        {/* alt: prepaid miles */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {row('overage', '$0.25/mi → $2,250', RED, 1)}
            {row('prepaid at signing', '$0.10–0.15/mi', TEAL, Math.max(0.3, r(TEN15)))}
            {row('9,000 × $0.15', '$1,350', TEAL, r(K1350))}
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same car', TEAL, 1)}
            {chip('same miles', TEAL, r(MILES))}
            {chip('~$900 less', GOLD, r(LESS))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('rates + packages vary by lender', MUTED, Math.max(0.3, r(VARY)), 44)}
            {chip('unused prepaid miles', RED, r(REFUND), 48)}
            {chip("aren't always refunded", RED, r(REFUND + 30), 48)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip("1. check last year's odometer", TEAL, Math.max(0.3, r(ODO)), 46)}
            {chip('2. lease the miles you drive', GOLD, r(LEASE), 46)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="25 cents a mile, 9,000 miles over. what do you owe at turn-in?" durSec={8.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · terms vary by lender · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short107Miles;
