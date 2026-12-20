import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #97: mortgage refinance break-even (immersive, 62.9s)
// =============================================================================
export const compositionConfig = {
  id: 'Short116Refi',
  durationInSeconds: 62.9,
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

// THE MATH (illustrative): $300K 30-yr fixed: 7.00% = $1,995.91/mo, 6.25% = $1,847.15/mo -> saves $148.76/mo.
// Closing costs 3% = $9,000. Break-even = 9,000 / 148.76 = 60.5 months ~ 5 years.
// Sell at month 36: 36 x 148.76 = $5,355 saved -> $3,645 behind. Stay 10 yrs: $17,851 - $9,000 = $8,851 ahead.

const LOSE = F(3.3); // "Move in three years, and you lose thirty six hundred" @ 3.35
const SETUP = F(7.25);
const RATE = F(8.85); // "dropped from seven percent" @ 8.88
const SAVE = F(11.5); // "You save a hundred forty nine" @ 11.56
const COST = F(14.35);
const NINE = F(16.9); // "Nine thousand dollars" @ 16.94
const PAUSE_FROM = F(20.2);
const PAUSE_DUR = F(6.6);
const REVEAL = F(27.0); // "Sixty months" @ 27.10
const FIVE = F(28.55); // "Five full years" @ 28.60
const ALT = F(32.65); // "Sell in year three" @ 32.75
const HOLE = F(34.7); // "thirty six hundred in the hole" @ 34.73
const SAME = F(37.3); // "Stay ten years" @ 37.37
const UP = F(38.65); // "you're up almost nine thousand" @ 38.69
const PRINT = F(41.35); // "Here's the fine print" @ 41.45
const NOCOST = F(42.85); // "A no closing cost refi" @ 42.89
const CLOCK = F(46.8); // "restarting a thirty year clock" @ 46.86
const ACTION = F(51.1); // "So divide your closing costs" @ 51.19
const DONT = F(54.95); // "If you'll move before then, don't sign" @ 55.01
const OUTRO = F(58.05); // loop line @ 58.14
const LOOP = F(61.5);
const END = F(62.9);

const Short116Refi: React.FC = () => {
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
  const months = Math.round(60 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));
  // break-even bar: savings fill toward the $9,000 line
  const fill = (m: number) => Math.min(1, (m * 148.76) / 9000);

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

  const bar = (m: number, color: string, op: number, label: string) => (
    <div style={{ opacity: op, marginTop: 26 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>
        <span>{label}</span><span>saved ${Math.round(m * 148.76).toLocaleString('en-US')}</span>
      </div>
      <div style={{ position: 'relative', height: 54, marginTop: 8, borderRadius: 14, background: '#1d232b', border: '3px solid #2c343e', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fill(m) * 100}%`, background: color }} />
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1a2434" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'REFI SAVES $149/MO', color: '#ffffff' },
              { text: 'MOVE IN 3 YRS: −$3,645', color: RED },
            ]}
            subtitle="refinance break-even"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="THE REFI" color={TEAL} y={200} at={SETUP} until={F(20.0)} />
        <Kicker text="WHEN YOU MOVE" color={TEAL} y={200} at={ALT} until={F(41.1)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.8)} />

        {/* hook: refi summary card */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🏠 REFINANCE · CLOSED</div>
              {row('monthly savings', '+$149', '#1f7a5a')}
              {row('closing costs', '−$9,000', '#c0303a')}
              {row('move in year 3', '−$3,645', '#c0303a', Math.max(0.3, hk(LOSE)))}
            </div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {chip('$300K mortgage', MUTED, 1, 54)}
            {chip('7% → 6.25%', TEAL, Math.max(0.3, r(RATE)), 64)}
            {chip('payment: −$149 a month', GOLD, r(SAVE), 52)}
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee' }}>closing costs: 3%</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: RED, opacity: r(NINE) }}>$9,000</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: MUTED, opacity: r(NINE + 36) }}>due at closing 🖊️</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$9,000 ÷ $149/mo</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED }}>until you break even</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>how long?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>BREAK-EVEN</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>{months} mo</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: GOLD, opacity: r(FIVE) }}>5 full years ⏳</div>
          </div>
        ) : null}

        {/* alt: sell in year three */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp, textAlign: 'center' }}>
            {bar(36 * Math.min(1, prog(f, ALT, ALT + 40)), RED, 1, 'SELL AT YEAR 3')}
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED, marginTop: 10, textAlign: 'right' }}>goal: $9,000</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: RED, marginTop: 20, opacity: r(HOLE) }}>−$3,645</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: MUTED, opacity: r(HOLE) }}>still in the hole</div>
          </div>
        ) : null}

        {/* same: stay ten years */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: sameOp, textAlign: 'center' }}>
            {bar(120 * Math.min(1, prog(f, SAME, SAME + 30)), TEAL, 1, 'STAY 10 YEARS')}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: TEAL, marginTop: 30, opacity: r(UP) }}>+$8,851</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: MUTED, opacity: r(UP) }}>after the $9,000</div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('"no closing cost" = higher rate', RED, Math.max(0.3, r(NOCOST)), 44)}
            {chip('new 30-year clock = more interest', RED, r(CLOCK), 44)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('closing costs ÷ monthly savings', TEAL, 1, 46)}
            {chip("moving before then? don't sign", GOLD, r(DONT), 46)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$9,000 in closing costs, earned back at $149 a month. how long until you're even?" durSec={6.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · rates and closing costs vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short116Refi;
