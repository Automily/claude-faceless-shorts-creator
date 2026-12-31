import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #63: FSA use-it-or-lose-it (immersive, 65.2s)
// =============================================================================
export const compositionConfig = {
  id: 'Short82Fsa',
  durationInSeconds: 65.2,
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

// THE MATH: $2,000 pre-tax FSA, $1,100 spent, $900 left. Tax saved ~ 22% fed + 7.65% FICA = 29.65% ~ 30c/$,
// so ~$270 saved on the $900 that gets forfeited. 2026 health FSA: carryover up to $680 OR grace period up to
// 2.5 months (mid-March) -- the plan picks one or neither. Illustrative.

const BUBBLE = F(4.35); // "You figure it rolls over" @ 4.38
const SETUP = F(7.6);
const LOSE = F(8.9); // "use it or lose it" @ 8.94
const EMPLOYER = F(12.8); // "goes back to your employer" @ 12.82
const K2 = F(15.0); // "You put in two thousand" @ 15.01
const CENTS = F(18.9); // "thirty cents" @ 18.90
const SPENT = F(21.25); // "But you only spent eleven hundred" @ 21.25
const LEFT = F(23.2); // "The other nine hundred" @ 23.20
const PAUSE_FROM = F(26.55);
const PAUSE_DUR = F(6.5);
const ZERO = F(33.15); // "Zero" @ 33.17
const SAVED = F(38.1); // "two seventy" @ 38.12
const TRADE = F(39.45); // "You gave up nine hundred" @ 39.48
const PRINT = F(42.65); // "Here's the fine print" @ 42.68
const CARRY = F(46.05); // "carry over" @ 46.07
const GRACE = F(48.75); // "Others give you until March" @ 48.76
const STUCK = F(51.45); // "Still stuck?" @ 51.49
const GLASSES = F(52.55);
const CONTACTS = F(53.2);
const SUN = F(54.0);
const AID = F(55.0);
const ANYWAY = F(57.5); // "Spend it on what you'd buy anyway" @ 57.52
const OUTRO = F(60.2); // loop line @ 60.24
const LOOP = F(63.8);
const END = F(65.2);

const Short82Fsa: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const loseOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, K2 - 8, K2));
  const taxOp = prog(f, K2, K2 + 8) * (1 - prog(f, SPENT - 8, SPENT));
  const barOp = prog(f, SPENT, SPENT + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, ZERO - 12, ZERO - 6));
  const revOp = prog(f, ZERO - 6, ZERO) * (1 - prog(f, PRINT - 8, PRINT));
  const drain = EASE_INOUT(prog(f, ZERO, ZERO + 20));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, STUCK - 8, STUCK));
  const shopOp = prog(f, STUCK, STUCK + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const fill = EASE_INOUT(prog(f, SPENT, SPENT + 30));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const card = (balance: string, color: string) => (
    <div style={{ borderRadius: 30, padding: '34px 40px', background: 'linear-gradient(135deg,#2c6e8f,#1b3f5a)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', textAlign: 'left' }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: '#cfe6f2' }}>FSA BALANCE</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color }}>{balance}</div>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#cfe6f2' }}>•••• 2026</div>
    </div>
  );
  const tile = (icon: string, label: string, at: number) => (
    <div style={{ opacity: r(at), background: '#1d232b', border: `5px solid ${TEAL}`, borderRadius: 22, padding: '18px 8px', textAlign: 'center' }}>
      <div style={{ fontSize: 100 }}>{icon}</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 42, color: '#e6e9ee' }}>{label}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a2e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$900 LEFT IN YOUR FSA', color: '#ffffff' },
              { text: '= $0 ON JANUARY 1', color: RED },
            ]}
            subtitle="use it or lose it"
            y={110}
            size={76}
            warm
          />
        </div>

        <Kicker text="USE IT OR LOSE IT" color={RED} y={200} at={SETUP} until={F(26.3)} />
        <Kicker text="JANUARY 1" color={RED} y={200} at={ZERO} until={F(42.4)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.0)} />

        {/* hook: the card with $900 in December */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 190, width: 700, top: 500, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ display: 'inline-block', marginBottom: 26, padding: '10px 30px', borderRadius: 14, background: '#f2efe8', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 36, color: '#c8323e' }}>DEC 31</div>
            {card('$900', '#ffffff')}
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED, opacity: hk(BUBBLE) }}>"it rolls over, right?" 🙂</div>
          </div>
        ) : null}

        {/* use it or lose it */}
        {loseOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 540, opacity: loseOp, textAlign: 'center' }}>
            <div style={{ display: 'inline-block', padding: '24px 40px', border: `8px solid ${RED}`, borderRadius: 20, transform: `rotate(-6deg) scale(${1.3 - 0.3 * EASE_INOUT(prog(f, LOSE, LOSE + 8))})`, opacity: r(LOSE), fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: RED }}>USE IT OR LOSE IT</div>
            <div style={{ marginTop: 80, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee', opacity: r(EMPLOYER) }}>leftover → 🏢 your employer</div>
          </div>
        ) : null}

        {/* pre-tax */}
        {taxOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: taxOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>YOU PUT IN, BEFORE TAX</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: '#e6e9ee' }}>$2,000</div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: TEAL, opacity: r(CENTS) }}>≈30¢ saved per $1</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED, opacity: r(CENTS) }}>22% income tax + 7.65% payroll tax</div>
          </div>
        ) : null}

        {/* spent vs left */}
        {barOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 560, opacity: barOp, textAlign: 'center' }}>
            <div style={{ height: 120, borderRadius: 24, background: '#1d232b', border: '4px solid #2c3440', overflow: 'hidden', position: 'relative' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${55 * fill}%`, background: TEAL }} />
              <div style={{ position: 'absolute', left: '55%', top: 0, bottom: 0, right: 0, background: GOLD, opacity: r(LEFT) }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56 }}>
              <span style={{ color: TEAL }}>spent $1,100</span>
              <span style={{ color: GOLD, opacity: r(LEFT) }}>left $900</span>
            </div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${RED}` }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: MUTED }}>NO CARRYOVER · JAN 1</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 74, color: '#e6e9ee' }}>$900 → you keep</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: GOLD }}>$ ?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 190, width: 700, top: 470, opacity: revOp, textAlign: 'center' }}>
            {card(`$${Math.round(900 * (1 - drain))}`, drain > 0.5 ? RED : '#ffffff')}
            <div style={{ marginTop: 40, display: 'flex', justifyContent: 'space-between', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60 }}>
              <span style={{ color: RED, opacity: r(TRADE) }}>lost $900</span>
              <span style={{ color: TEAL, opacity: r(SAVED) }}>saved $270</span>
            </div>
            <div style={{ marginTop: 16, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(TRADE) }}>you paid $900 to save $270</div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: printOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>CHECK YOUR PLAN · IT HAS ONE OR NEITHER</div>
            <div style={{ marginTop: 26, padding: '26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: r(CARRY) }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>carryover up to <span style={{ color: GOLD }}>$680</span></div>
            </div>
            <div style={{ marginTop: 22, padding: '26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: r(GRACE) }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>grace period to <span style={{ color: GOLD }}>mid-March</span></div>
            </div>
          </div>
        ) : null}

        {/* shopping list */}
        {shopOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: shopOp, textAlign: 'center' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
              {tile('👓', 'glasses', GLASSES)}
              {tile('👁️', 'contacts', CONTACTS)}
              {tile('🧴', 'sunscreen', SUN)}
              {tile('🩹', 'first aid', AID)}
            </div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: GOLD, opacity: r(ANYWAY) }}>stuff you'd buy anyway</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="no carryover. on January 1, how much of the $900 do you keep?" durSec={6.5} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · 2026 IRS limits · plans vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short82Fsa;
