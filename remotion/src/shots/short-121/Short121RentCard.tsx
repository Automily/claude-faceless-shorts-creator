import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #102: paying rent by credit card (immersive, 65.7s)
// =============================================================================
export const compositionConfig = {
  id: 'Short121RentCard',
  durationInSeconds: 65.7,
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

// THE MATH (illustrative): $1,800 rent x 2.9% card fee = $52.20/mo; 2% rewards = $36.00/mo.
// Net -$16.20/mo x 12 = -$194.40/yr. Bank transfer (ACH) usually $0-2.

const LOSING = F(4.7); // "You're losing almost two hundred" @ 4.75
const SETUP = F(8.05);
const FEE = F(11.45); // "That's fifty two dollars" @ 11.50
const COST = F(14.5);
const REWARD = F(16.85); // "That's thirty six dollars in rewards" @ 16.91
const PAUSE_FROM = F(20.0);
const PAUSE_DUR = F(7.3);
const REVEAL = F(27.3); // "A hundred ninety four dollars" @ 27.34
const EXTRA = F(29.35); // "You paid extra" @ 29.38
const ALT = F(32.0); // "Pay straight from your bank" @ 32.07
const ZERO = F(35.35); // "usually zero" @ 35.39
const SAME = F(38.35); // "Same rent" @ 38.42
const NOFEE = F(41.4); // "No fee" @ 41.43
const PRINT = F(43.25); // "Here's the fine print" @ 43.33
const BONUS = F(45.0); // "A big sign-up bonus" @ 45.05
const BAL = F(48.2); // "carry a balance" @ 48.25
const ACTION = F(51.55); // "So check the fee" @ 51.64
const BANK = F(56.1); // "pay from your bank" @ 56.17
const OUTRO = F(60.05); // loop line @ 60.13
const LOOP = F(64.3);
const END = F(65.7);

const Short121RentCard: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const whatOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, ALT - 8, ALT));
  const altOp = prog(f, ALT, ALT + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const lost = Math.round(194 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  // fee vs reward scale
  const pan = (label: string, amt: string, color: string, h: number, op: number) => (
    <div style={{ opacity: op, width: 330, textAlign: 'center' }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>{label}</div>
      <div style={{ height: 300, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', marginTop: 10 }}>
        <div style={{ width: 200, height: h, borderRadius: '16px 16px 0 0', background: color }} />
      </div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color }}>{amt}</div>
    </div>
  );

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
              { text: 'RENT ON A CREDIT CARD', color: '#ffffff' },
              { text: '−$194 A YEAR', color: RED },
            ]}
            subtitle="convenience fee vs rewards"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="FEE VS POINTS" color={TEAL} y={200} at={SETUP} until={F(19.8)} />
        <Kicker text="THE FREE WAY" color={TEAL} y={200} at={ALT} until={F(43.0)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.9)} />

        {/* hook: rent payment receipt */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🏢 RENT PAID · CARD</div>
              {row('rent', '$1,800.00', '#1a1d24')}
              {row('convenience fee', '+$52.20', '#c0303a')}
              {row('per year, net', '−$194', '#c0303a', Math.max(0.3, hk(LOSING)))}
            </div>
          </div>
        ) : null}

        {/* what + cost: fee vs rewards */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: whatOp }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              {pan('2.9% FEE', '$52.20', RED, 260 * r(FEE), 1)}
              {pan('2% POINTS', '$36.00', TEAL, 180 * r(REWARD), Math.max(0.3, r(REWARD)))}
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: GOLD, textAlign: 'center', marginTop: 16, opacity: r(REWARD + 30) }}>every month</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$52 out, $36 back</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED }}>× 12 months</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>points cost $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>$16.20 × 12</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>−${lost}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: GOLD, opacity: r(EXTRA) }}>paid extra to earn points</div>
          </div>
        ) : null}

        {/* alt + same */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('pay from your bank account 🏦', TEAL, 1, 48)}
            {chip('fee: usually $0 (or $1–2)', GOLD, r(ZERO), 50)}
            {chip('same rent, same apartment', MUTED, r(SAME), 46)}
            {chip('no fee ✓', TEAL, r(NOFEE), 58)}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('sign-up bonus can beat 1–2 months of fees', TEAL, Math.max(0.3, r(BONUS)), 42)}
            {chip('carry a balance? interest wipes it all out', RED, r(BAL), 42)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('fee > rewards?', GOLD, 1, 56)}
            {chip('pay from your bank, keep the $194', TEAL, r(BANK), 46)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$52 in fees out, $36 in points back, every month for a year. what did the points cost?" durSec={7.3} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · fees and rewards vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short121RentCard;
