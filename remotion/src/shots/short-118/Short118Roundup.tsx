import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #99: flat fees on round-up apps (immersive, 64.7s)
// =============================================================================
export const compositionConfig = {
  id: 'Short118Roundup',
  durationInSeconds: 64.7,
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

// THE MATH (illustrative): flat $3/mo = $36/yr. On a $500 balance: 36/500 = 7.2%/yr. At $2,000: 1.8%.
// Broad index fund ~0.05% expense ratio: $500 x 0.05% = $0.25/yr.

const PCT = F(5.55); // "that's a seven percent fee" @ 5.62
const SETUP = F(7.85);
const FREE = F(10.0); // "It feels like free money" @ 10.02
const COST = F(13.6);
const LITTLE = F(16.0); // "whether you saved a lot or a little" @ 16.05
const PAUSE_FROM = F(18.9);
const PAUSE_DUR = F(5.8);
const REVEAL = F(24.7); // "Seven point two percent" @ 24.80
const MARKET = F(26.85); // "most of what the stock market earns" @ 26.90
const ALT = F(30.95); // "A plain index fund" @ 31.05
const CENTS = F(36.2); // "twenty five cents" @ 36.26
const SAME = F(38.85); // "Same five hundred dollars" @ 38.94
const QUARTER = F(40.7); // "Thirty six dollars, or a quarter" @ 40.79
const PRINT = F(44.1); // "Here's the fine print" @ 44.17
const SHRINK = F(45.95); // "Flat fees shrink" @ 45.99
const EXTRAS = F(48.65); // "some plans bundle extras" @ 48.70
const ACTION = F(53.9); // "So divide the yearly fee" @ 53.99
const MOVE = F(56.9); // "If it's over one percent, move the money" @ 56.94
const OUTRO = F(60.2); // loop line @ 60.29
const LOOP = F(63.3);
const END = F(64.7);

const Short118Roundup: React.FC = () => {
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
  const pct = (72 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22))) / 10;
  const coins = (n: number) => Math.floor(Math.min(6, prog(f, SETUP + 10, FREE + 40) * 7)) > n ? 1 : 0;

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
              { text: '$3 A MONTH ON $500', color: '#ffffff' },
              { text: '= A 7.2% FEE', color: RED },
            ]}
            subtitle="round-up investing apps"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="SPARE CHANGE" color={TEAL} y={200} at={SETUP} until={F(18.7)} />
        <Kicker text="THE CHEAP WAY" color={TEAL} y={200} at={ALT} until={F(43.9)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.0)} />

        {/* hook: app statement */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>📱 ROUND-UP ACCOUNT</div>
              {row('balance', '$500', '#1a1d24')}
              {row('monthly fee', '$3', '#c0303a')}
              {row('yearly cost', '7.2%', '#c0303a', Math.max(0.3, hk(PCT)))}
            </div>
          </div>
        ) : null}

        {/* what: round-ups trickling in */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>☕ $4.35 → $5.00</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: TEAL, marginTop: 10 }}>+$0.65</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 20 }}>
              {[0, 1, 2, 3, 4, 5].map((n) => <div key={n} style={{ width: 70, height: 70, borderRadius: 35, background: GOLD, opacity: coins(n), fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: INK, lineHeight: '70px' }}>¢</div>)}
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED, marginTop: 20, opacity: r(FREE) }}>feels like free money…</div>
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp }}>
            {chip('flat fee: $3 every month', RED, 1, 54)}
            {chip('saved a lot? $3', MUTED, r(LITTLE), 48)}
            {chip('saved a little? still $3', RED, r(LITTLE + 30), 48)}
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$3 × 12 on $500</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED }}>every year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>what %?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>$36 ÷ $500</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>{pct.toFixed(1)}%</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: GOLD, opacity: r(MARKET) }}>most of a typical market year 📉</div>
          </div>
        ) : null}

        {/* alt */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('plain index fund: ~0.05%', TEAL, 1, 52)}
            {chip('on $500: $0.25 a year', GOLD, r(CENTS), 54)}
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: sameOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>same $500</div>
            <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 30, opacity: r(QUARTER) }}>
              <div><div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: RED }}>$36</div><div style={{ fontFamily: FONT_MONO, fontSize: 30, color: MUTED }}>round-up app</div></div>
              <div><div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: TEAL }}>25¢</div><div style={{ fontFamily: FONT_MONO, fontSize: 30, color: MUTED }}>index fund</div></div>
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('at $2,000, $36 is 1.8%', TEAL, Math.max(0.3, r(SHRINK)), 48)}
            {chip('some plans bundle extras', MUTED, r(EXTRAS), 48)}
            {chip('do the math on yours', GOLD, r(EXTRAS + 75), 50)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('yearly fee ÷ balance', TEAL, 1, 54)}
            {chip('over 1%? move the money', GOLD, r(MOVE), 52)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$3 a month on a $500 balance. what percent is that per year?" durSec={5.8} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · fees vary by app and plan · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short118Roundup;
