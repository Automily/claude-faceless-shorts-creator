import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #96: out-of-network ATM fees (immersive, 62.4s)
// =============================================================================
export const compositionConfig = {
  id: 'Short115Atm',
  durationInSeconds: 62.4,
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

// THE MATH (illustrative): $3 ATM operator surcharge + $2.50 own-bank out-of-network fee = $5.50 per $40 = 13.75%.
// 2x/week x 52 = 104 withdrawals x $5.50 = $572/yr. In-network ATMs free; store cash back often free (some charge).

const PCT = F(3.5); // "That's almost fourteen percent" @ 3.55
const SETUP = F(5.95);
const OWNER = F(6.2); // "The ATM's owner charged three dollars" @ 6.25
const BANK = F(8.5); // "your own bank charged two fifty" @ 8.55
const COST = F(12.65);
const TWICE = F(15.35); // "you do it twice a week" @ 15.39
const PAUSE_FROM = F(19.1);
const PAUSE_DUR = F(6.5);
const REVEAL = F(25.6); // "Five hundred seventy two dollars" @ 25.69
const OWN = F(27.7); // "To get your own cash" @ 27.72
const CAR = F(29.5); // "a whole car payment, gone" @ 29.57
const ALT = F(32.0); // "Your bank's app shows free ATMs" @ 32.09
const CASHBACK = F(35.1); // "cash back at the register costs nothing" @ 35.12
const SAME = F(39.7); // "Same forty bucks" @ 39.78
const ZERO = F(41.15); // "Zero fees" @ 41.17
const PRINT = F(42.65); // "Here's the fine print" @ 42.73
const REFUND = F(44.7); // "Some accounts refund ATM fees" @ 44.74
const CHARGE = F(46.95); // "some stores do charge for cash back" @ 46.98
const ACTION = F(51.55); // "So open your bank's free ATM map" @ 51.64
const LESSOFTEN = F(54.25); // "Or take out more cash, less often" @ 54.27
const OUTRO = F(57.55); // loop line @ 57.65
const LOOP = F(61.0);
const END = F(62.4);

const Short115Atm: React.FC = () => {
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
  const yr = Math.round(572 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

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
              { text: '$40 FROM THE ATM', color: '#ffffff' },
              { text: '$5.50 TO GET IT', color: RED },
            ]}
            subtitle="out-of-network ATM fees"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="TWO FEES" color={TEAL} y={200} at={SETUP} until={F(18.9)} />
        <Kicker text="FREE WAYS" color={TEAL} y={200} at={ALT} until={F(42.4)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.3)} />

        {/* hook: ATM receipt */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🏧 ATM RECEIPT</div>
              {row('withdrawal', '$40.00', '#1a1d24')}
              {row('fees', '$5.50', '#c0303a')}
              {row('fee rate', '≈14%', '#c0303a', Math.max(0.3, hk(PCT)))}
            </div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {chip('ATM owner: $3.00', RED, Math.max(0.3, r(OWNER)), 54)}
            {chip('your own bank: $2.50', RED, r(BANK), 54)}
            {chip("for using someone else's machine", MUTED, r(BANK + 40), 40)}
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: RED }}>$5.50 / $40</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: GOLD, opacity: r(TWICE) }}>× 2 a week 📍</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 42, color: MUTED, opacity: r(TWICE + 30) }}>it's on the way…</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$5.50 × 2 a week</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED }}>for a whole year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>$ in fees?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>104 WITHDRAWALS</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>${yr}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: RED, opacity: r(OWN) }}>to get your own cash</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: GOLD, opacity: r(CAR) }}>a whole car payment 🚗</div>
          </div>
        ) : null}

        {/* alt */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip("bank app: free ATMs near you 📍", TEAL, 1, 44)}
            {chip('store cash back at the register', TEAL, Math.max(0.3, r(CASHBACK)), 44)}
            {chip('often $0', GOLD, r(CASHBACK + 45), 56)}
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same $40', TEAL, 1)}
            {chip('$0 in fees', GOLD, r(ZERO))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('some accounts refund ATM fees ✓', TEAL, Math.max(0.3, r(REFUND)), 44)}
            {chip('some stores charge for cash back', RED, r(CHARGE), 44)}
            {chip('check yours', MUTED, r(CHARGE + 75), 50)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip("1. open your bank's free ATM map", TEAL, 1, 44)}
            {chip('2. take out more, less often', GOLD, r(LESSOFTEN), 48)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$5.50 in fees per withdrawal, twice a week, for a year. how much is that?" durSec={6.5} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · fees vary by bank and ATM · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short115Atm;
