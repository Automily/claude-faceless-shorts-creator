import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #100: cashing out a 401(k) (immersive, 64.5s)
// =============================================================================
export const compositionConfig = {
  id: 'Short119Cashout',
  durationInSeconds: 64.5,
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

// THE MATH (illustrative): $10,000 cashed out before 59 1/2: 10% penalty $1,000 + 22% income tax $2,200 -> net $6,800.
// Left invested 30 yrs at 7%: 10,000 x 1.07^30 = $76,123. Direct rollover: no tax, no penalty, no 20% withholding.

const ONLY = F(4.25); // "You only got sixty eight hundred" @ 4.31
const SETUP = F(6.95);
const PENALTY = F(9.5); // "early withdrawal penalty" @ 9.56
const THOUSAND = F(11.5); // "One thousand dollars" @ 11.58
const COST = F(14.0);
const TAX = F(16.8); // "At twenty two percent" @ 16.87
const PAUSE_FROM = F(20.35);
const PAUSE_DUR = F(7.8);
const REVEAL = F(28.2); // "Seventy six thousand" @ 28.30
const TRADED = F(30.25); // "You traded it for sixty eight hundred" @ 30.30
const ALT = F(33.2); // "Instead, roll it straight" @ 33.27
const NOTAX = F(37.6); // "No tax. No penalty." @ 37.66
const SAME = F(40.0); // "Same ten thousand" @ 40.11
const GROW = F(41.4); // "Still growing" @ 41.43
const PRINT = F(42.85); // "Here's the fine print" @ 42.94
const WITHHOLD = F(44.5); // "withholds twenty percent" @ 44.55
const EXCEPT = F(49.85); // "Some exceptions exist" @ 49.88
const ACTION = F(53.45); // "So when you change jobs" @ 53.54
const DONT = F(56.9); // "Don't take the check" @ 56.95
const OUTRO = F(58.8); // loop line @ 58.87
const LOOP = F(63.1);
const END = F(64.5);

const Short119Cashout: React.FC = () => {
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
  const grown = Math.round(76123 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)) / 100) * 100;
  // running net while deductions land
  const net = 10000 - 1000 * prog(f, THOUSAND, THOUSAND + 8) - 2200 * prog(f, TAX + 30, TAX + 38);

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
              { text: 'CASHED OUT $10,000', color: '#ffffff' },
              { text: 'GOT $6,800', color: RED },
            ]}
            subtitle="cashing out a 401(k)"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="THE CASH-OUT" color={TEAL} y={200} at={SETUP} until={F(20.1)} />
        <Kicker text="THE BETTER MOVE" color={TEAL} y={200} at={ALT} until={F(42.6)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(58.6)} />

        {/* hook: distribution check stub */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🧾 401(K) CASH-OUT</div>
              {row('balance', '$10,000', '#1a1d24')}
              {row('penalty + tax', '−$3,200', '#c0303a')}
              {row('you got', '$6,800', '#c0303a', Math.max(0.3, hk(ONLY)))}
            </div>
          </div>
        ) : null}

        {/* what + cost: the deductions stack */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: net < 9999 ? RED : '#e6e9ee' }}>${Math.round(net).toLocaleString('en-US')}</div>
            {chip('under 59½: 10% penalty = −$1,000', RED, Math.max(0.3, r(PENALTY)), 44)}
            {chip('counts as income: 22% = −$2,200', RED, r(TAX), 44)}
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$10,000 left alone</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED }}>30 years at 7%</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>becomes $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>IN 30 YEARS</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: TEAL }}>${grown.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: RED, opacity: r(TRADED) }}>traded for $6,800</div>
          </div>
        ) : null}

        {/* alt + same */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip("roll it into your new job's plan", TEAL, 1, 46)}
            {chip('…or an IRA', TEAL, Math.max(0.3, r(F(36.4))), 50)}
            {chip('no tax · no penalty', GOLD, r(NOTAX), 54)}
            {chip('same $10,000, still growing 📈', TEAL, r(SAME), 46)}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('cash-outs withhold 20% up front', RED, Math.max(0.3, r(WITHHOLD)), 44)}
            {chip('state tax can take more', RED, r(F(47.6)), 46)}
            {chip('exceptions exist: check your plan', MUTED, r(EXCEPT), 44)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('ask for a DIRECT rollover', TEAL, 1, 54)}
            {chip("don't take the check ✋", GOLD, r(DONT), 56)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$10,000 left invested for 30 years at 7%. what does it become?" durSec={7.8} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · taxes vary · not tax or investment advice
      </div>
    </AbsoluteFill>
  );
};

export default Short119Cashout;
