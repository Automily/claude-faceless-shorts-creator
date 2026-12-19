import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #94: leaving the 401k match on the table (immersive, 61.8s)
// =============================================================================
export const compositionConfig = {
  id: 'Short113Match',
  durationInSeconds: 61.8,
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

// THE MATH: employer matches 50% of contributions up to 6% of pay (a common formula). $60K salary:
// 3% in ($1,800) -> $900 match; 6% in ($3,600) -> $1,800 match. Missing $900/yr x 30y @ 7% = 900 x 94.46 = ~$85,000.
// Extra 3% = $150/mo pre-tax and brings $75/mo of match. Matches may vest; formulas vary. Illustrative.

const HALF = F(3.25); // "turning down half of it" @ 3.29
const SETUP = F(6.25);
const MATCH50 = F(7.15); // "fifty cents on every dollar" @ 7.19
const UPTO6 = F(10.55); // "up to six percent of your pay" @ 10.61
const COST = F(13.25);
const THREE = F(14.8); // "You put in three percent" @ 14.85
const ADD900 = F(16.15); // "They add nine hundred a year" @ 16.17
const NICE = F(17.7); // "Nice" @ 17.75
const PAUSE_FROM = F(19.35);
const PAUSE_DUR = F(3.7);
const REVEAL = F(23.1); // "Eighteen hundred" @ 23.13
const LEAVE = F(24.75); // "leaving nine hundred dollars on the table" @ 24.77
const EVERY = F(27.0); // "Every single year" @ 27.03
const ALT = F(29.05); // "Invest that missing nine hundred" @ 29.12
const THIRTY = F(31.1); // "thirty years at seven percent" @ 31.13
const K85 = F(32.9); // "about eighty five thousand dollars" @ 32.92
const SAME = F(35.75); // "Same job" @ 35.83
const SBOSS = F(36.9); // "Same boss" @ 36.96
const LESS = F(38.1); // "Eighty five thousand dollars less" @ 38.13
const PRINT = F(40.9); // "Here's the fine print" @ 40.98
const VEST = F(42.6); // "Matches can vest over time" @ 42.62
const FORMULA = F(45.95); // "every plan's formula is different" @ 45.97
const ACTION = F(48.8); // "So look up your match formula" @ 48.89
const COST150 = F(50.7); // "a hundred fifty more a month, before taxes" @ 50.74
const FREE75 = F(54.1); // "it comes with seventy five free" @ 54.11
const OUTRO = F(57.4); // loop line @ 57.46
const LOOP = F(60.4);
const END = F(61.8);

const Short113Match: React.FC = () => {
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
  const full = Math.round(900 + 900 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 20)));
  const grown = Math.round(85000 * EASE_INOUT(prog(f, THIRTY, K85 + 20)) / 100) * 100;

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
              { text: 'FREE MONEY EVERY PAYCHECK', color: '#ffffff' },
              { text: "YOU'RE TURNING DOWN HALF", color: RED },
            ]}
            subtitle="the 401(k) match, added up"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="THE MATCH" color={TEAL} y={200} at={SETUP} until={F(19.1)} />
        <Kicker text="OVER 30 YEARS" color={TEAL} y={200} at={ALT} until={F(40.6)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.2)} />

        {/* hook: paystub */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🧾 PAYSTUB · 401(k)</div>
              {row('you put in', '3%', '#1a1d24')}
              {row('employer match', '1.5%', '#1f8a5a')}
              {row('match offered', '3%', '#c0303a', Math.max(0.3, hk(HALF)))}
            </div>
            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: GOLD, opacity: hk(HALF) }}>half of it, turned down 💸</div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {chip('50¢ per $1 you put in', GOLD, Math.max(0.3, r(MATCH50)), 54)}
            {chip('up to 6% of your pay', TEAL, r(UPTO6), 54)}
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp }}>
            {row('salary', '$60,000', '#e6e9ee')}
            {row('you put in 3%', '$1,800', '#e6e9ee', Math.max(0.3, r(THREE)))}
            {row('they add', '$900 / yr', TEAL, Math.max(0.3, r(ADD900)))}
            <div style={{ marginTop: 20, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: TEAL, opacity: r(NICE) }}>nice 👍</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>put in the full 6%</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>they add $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>THE FULL MATCH</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: TEAL }}>${full.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: RED, opacity: r(LEAVE) }}>$900 left on the table</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: GOLD, opacity: r(EVERY) }}>every single year</div>
          </div>
        ) : null}

        {/* alt */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp, textAlign: 'center' }}>
            {chip('$900 / year invested', TEAL, 1, 52)}
            {chip('30 years · 7%', MUTED, Math.max(0.3, r(THIRTY)), 50)}
            <div style={{ marginTop: 26, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: GOLD, opacity: Math.max(0.3, r(THIRTY)) }}>~${grown.toLocaleString('en-US')}</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same job', TEAL, 1)}
            {chip('same boss', TEAL, r(SBOSS))}
            {chip('$85,000 less', RED, r(LESS))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('matches can vest over time', MUTED, Math.max(0.3, r(VEST)), 46)}
            {chip('leave early = lose some', RED, Math.max(0.3, r(VEST + 50)), 48)}
            {chip("every plan's formula differs", MUTED, r(FORMULA), 44)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('1. look up your match formula', TEAL, 1, 46)}
            {chip('+$150 / mo (pre-tax)', MUTED, Math.max(0.3, r(COST150)), 50)}
            {chip('comes with $75 free 💰', GOLD, r(FREE75), 50)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="50% match up to 6% on a $60k salary. put in the full 6% — how much do they add?" durSec={3.7} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · returns not guaranteed · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short113Match;
