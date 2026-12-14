import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #78: fund expense ratio (immersive, 65.0s)
// =============================================================================
export const compositionConfig = {
  id: 'Short97Fees',
  durationInSeconds: 65.0,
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

// THE MATH: $500/mo for 360 months. 7% gross minus 1.00% fee = 6.00% net -> ~$502,258.
// 7% minus 0.05% fee = 6.95% net -> ~$604,002. Difference ~$101,744. Illustrative; returns not guaranteed.

const ONE = F(4.55); // "one percent" @ 4.60
const NOTHING = F(6.15); // "Sounds like nothing" @ 6.19
const SETUP = F(7.6);
const WHOLE = F(10.4); // "your whole balance" @ 10.46
const EVERY = F(11.25); // "every year" @ 11.27
const BAD = F(12.05); // "good year or bad" @ 12.08
const COST = F(14.15);
const LEAVES = F(16.3); // "that one percent leaves you" @ 16.34
const ALT = F(19.7);
const FIVEH = F(21.3); // "five hundredths" @ 21.30
const SIX = F(25.1); // "About six hundred thousand" @ 25.13
const PAUSE_FROM = F(27.4);
const PAUSE_DUR = F(7.2);
const REVEAL = F(34.65); // "About a hundred thousand" @ 34.67
const LOOKED = F(37.2); // "For a number that looked like nothing" @ 37.20
const SAME = F(39.75); // "Same money in" @ 39.80
const MARKET = F(41.5); // "Same market" @ 41.54
const YEARS = F(43.15); // "Same thirty years" @ 43.19
const PRINT = F(45.85); // "Here's the fine print" @ 45.90
const GUAR = F(47.2); // "Returns aren't guaranteed" @ 47.20
const PLAN = F(48.8); // "your plan may not offer every fund" @ 48.83
const KNOW = F(51.3); // "But the fee, you know in advance" @ 51.32
const ACTION = F(53.8); // "So look up the expense ratio" @ 53.84
const NEAR = F(57.1); // "Near one percent?" @ 57.15
const ASK = F(58.6); // "Ask what it's buying you" @ 58.61
const OUTRO = F(60.4); // loop line @ 60.48
const LOOP = F(63.6);
const END = F(65.0);

const Short97Fees: React.FC = () => {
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
  const lost = Math.round(101744 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 26)));
  const grow = EASE_INOUT(prog(f, COST + 6, LEAVES + 40));
  const bal = Math.round(502258 * grow);
  const yr = Math.round(30 * grow);
  const hiBar = EASE_INOUT(prog(f, ALT + 4, ALT + 24));
  const loBar = EASE_INOUT(prog(f, SIX - 10, SIX + 14));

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
              { text: 'A 1% FUND FEE?', color: '#ffffff' },
              { text: '= ~$100,000', color: RED },
            ]}
            subtitle="over 30 years of $500 a month"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="EXPENSE RATIO" color={TEAL} y={200} at={SETUP} until={F(19.4)} />
        <Kicker text="THE INDEX FUND" color={GOLD} y={200} at={ALT} until={F(27.1)} />
        <Kicker text="SAME EVERYTHING" color={TEAL} y={200} at={REVEAL} until={F(45.6)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.2)} />

        {/* hook: the plan statement */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>📄 RETIREMENT PLAN · YOUR FUND</div>
              {row('monthly contribution', '$500')}
              {row('expense ratio', '1.00%', '#c8323e', Math.max(0.3, hk(ONE)))}
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: MUTED, opacity: hk(NOTHING) }}>sounds like nothing 🤷</div>
          </div>
        ) : null}

        {/* what it is */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {chip('a cut of your WHOLE balance', RED, Math.max(0.3, r(WHOLE)), 50)}
            {chip('every year', MUTED, r(EVERY), 52)}
            {chip('good year or bad', MUTED, r(BAD), 52)}
          </div>
        ) : null}

        {/* cost: 30 years at 1% */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>7% − 1% FEE · YEAR {yr}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: '#e6e9ee' }}>${bal.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: RED, opacity: r(LEAVES) }}>≈ a 6% return</div>
          </div>
        ) : null}

        {/* the index fund */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 480, opacity: altOp }}>
            {chip('index fund fee: 0.05%', TEAL, Math.max(0.3, r(FIVEH)), 52)}
            {[['1% fee', 502, RED, hiBar], ['0.05% fee', 604, TEAL, loBar]].map(([k, v, c, p]) => (
              <div key={k as string} style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 30, opacity: Math.max(0.3, p as number) }}>
                <span style={{ width: 200, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: MUTED }}>{k}</span>
                <div style={{ width: (v as number) * 0.8 * (p as number), height: 60, borderRadius: 12, background: c as string }} />
                <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: c as string }}>${v}K</span>
              </div>
            ))}
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}><span style={{ color: RED }}>1%</span> vs <span style={{ color: TEAL }}>0.05%</span></div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>30 years · $500/mo</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the fee costs $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 100, width: 880, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>THE 1% FEE COSTS YOU</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>${lost.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED, opacity: r(LOOKED) }}>for “nothing”</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same money in', TEAL, 1)}
            {chip('same market', TEAL, r(MARKET))}
            {chip('same 30 years', GOLD, r(YEARS))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip("returns aren't guaranteed", MUTED, Math.max(0.3, r(GUAR)), 48)}
            {chip('your plan may not offer every fund', MUTED, r(PLAN), 42)}
            {chip('the fee you know in advance ✓', TEAL, r(KNOW), 46)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('🔍 look up each expense ratio', TEAL, 1, 48)}
            {chip('near 1%?', RED, r(NEAR), 52)}
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD, opacity: r(ASK) }}>ask what it's buying you</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="1% vs 0.05%, $500 a month for 30 years. what does the fee cost you?" durSec={7.2} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · assumes 7% before fees · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short97Fees;
