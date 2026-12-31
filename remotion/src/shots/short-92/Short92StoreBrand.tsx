import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #73: store brand vs name brand (immersive, 65.1s)
// =============================================================================
export const compositionConfig = {
  id: 'Short92StoreBrand',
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

// THE MATH: $150/wk groceries, half name brand = $75. Store brand ~25% cheaper -> $18.75/wk -> $975/yr.
// $975/yr for 10 years at 7%: 975 * ((1.07^10 - 1) / 0.07) = $13,471. Illustrative; savings vary by store and item.

const HALF = F(3.45); // "Half that cart is name brands" @ 3.49
const FACTORY = F(5.7); // "And some are made in the same factories" @ 5.73
const SETUP = F(9.5);
const PCT = F(10.8); // "twenty to thirty percent cheaper" @ 10.84
const AISLE = F(13.3); // "Same aisle" @ 13.31
const INGR = F(14.7); // "Often the same ingredients" @ 14.74
const SWAP = F(17.55);
const OFF = F(20.1); // "At twenty-five percent off" @ 20.14
const WEEK = F(21.95); // "about nineteen dollars a week" @ 21.98
const SMALL = F(24.1);
const LUNCH = F(25.6); // "It's a lunch" @ 25.61
const YEAR = F(27.1); // "But a year of it is nine seventy-five" @ 27.15
const PAUSE_FROM = F(30.15);
const PAUSE_DUR = F(7.5);
const REVEAL = F(37.9); // "About thirteen and a half thousand" @ 37.91
const ITEMS = F(40.25); // "From cereal, pasta, and paper towels" @ 40.26
const SAME = F(43.6); // "Same food" @ 43.63
const BOX = F(44.85); // "Plainer box" @ 44.85
const PRICE = F(45.8); // "Different price" @ 45.82
const PRINT = F(47.75); // "Here's the fine print" @ 47.79
const EQUAL = F(49.7); // "Not everything is equal" @ 49.71
const COFFEE = F(51.2); // "If you hate the store-brand coffee" @ 51.22
const READ = F(54.85); // "Compare the ingredients" @ 54.88
const MATCH = F(57.15); // "Swap where they match" @ 57.19
const KEEP = F(58.65); // "Keep the few you'd really miss" @ 58.66
const OUTRO = F(60.7); // loop line @ 60.73
const LOOP = F(63.75);
const END = F(65.1);

const Short92StoreBrand: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const cheapOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, SWAP - 8, SWAP));
  const swapOp = prog(f, SWAP, SWAP + 8) * (1 - prog(f, SMALL - 8, SMALL));
  const smallOp = prog(f, SMALL, SMALL + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, SAME - 8, SAME));
  const sameOp = prog(f, SAME, SAME + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, READ - 8, READ));
  const readOp = prog(f, READ, READ + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const total = Math.round(13471 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 26)));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const chip = (text: string, color: string, op: number, size = 56) => (
    <div style={{ opacity: op, marginTop: 22, padding: '20px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${color}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: size, color: '#e6e9ee', textAlign: 'center' }}>{text}</div>
  );
  const row = (k: string, v: string, color = '#1a1d24', op = 1) => (
    <div style={{ opacity: op, display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color }}>
      <span style={{ color: '#6a6458' }}>{k}</span>
      <span>{v}</span>
    </div>
  );
  const box = (brand: string, price: string, color: string, bg: string, op = 1) => (
    <div style={{ opacity: op, flex: 1, textAlign: 'center' }}>
      <div style={{ margin: '0 auto', width: 230, height: 300, borderRadius: 16, background: bg, border: `6px solid ${color}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ fontSize: 80 }}>🥣</div>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 36, color: '#ffffff' }}>{brand}</div>
      </div>
      <div style={{ marginTop: 14, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color }}>{price}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a2e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'ALWAYS BUYING NAME BRANDS?', color: '#ffffff' },
              { text: '= ~$13,500 OVER 10 YEARS', color: RED },
            ]}
            subtitle="same food, plainer box"
            y={110}
            size={60}
            warm
          />
        </div>

        <Kicker text="THE SHELF" color={TEAL} y={200} at={SETUP} until={F(29.9)} />
        <Kicker text="10 YEARS LATER" color={GOLD} y={200} at={REVEAL} until={F(47.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.5)} />

        {/* hook: the weekly receipt */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🧾 WEEKLY GROCERIES</div>
              {row('store brand', '$75')}
              {row('name brand', '$75', '#c8323e', hk(HALF))}
              <div style={{ marginTop: 18, paddingTop: 14, borderTop: '3px solid #d8d2c4', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: FONT_DISPLAY, fontWeight: 700, color: '#1a1d24' }}>
                <span style={{ fontSize: 44 }}>total</span>
                <span style={{ fontSize: 76 }}>$150</span>
              </div>
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: GOLD, opacity: hk(FACTORY) }}>🏭 sometimes the same factory</div>
          </div>
        ) : null}

        {/* cheaper: side by side */}
        {cheapOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 440, opacity: cheapOp }}>
            <div style={{ display: 'flex', gap: 30 }}>
              {box('NAME BRAND', '$5.49', RED, '#7a2a2a')}
              {box('STORE BRAND', '$3.99', TEAL, '#2a4a4a', Math.max(0.35, r(PCT)))}
            </div>
            <div style={{ display: 'flex', gap: 20 }}>
              <div style={{ flex: 1 }}>{chip('same aisle', TEAL, r(AISLE), 34)}</div>
              <div style={{ flex: 1 }}>{chip('same ingredients', TEAL, r(INGR), 34)}</div>
            </div>
          </div>
        ) : null}

        {/* swap the name-brand half */}
        {swapOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: swapOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>THE NAME-BRAND HALF</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: '#e6e9ee' }}>$75</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: MUTED, opacity: Math.max(0.3, r(OFF)) }}>× 25% off</div>
            <div style={{ marginTop: 16, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: TEAL, opacity: r(WEEK) }}>= $19 a week</div>
          </div>
        ) : null}

        {/* small */}
        {smallOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: smallOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 100, color: '#e6e9ee' }}>$19</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: MUTED, opacity: Math.max(0.3, r(LUNCH)) }}>= one lunch 🥪</div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: GOLD, opacity: r(YEAR) }}>× 52 = $975/yr</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee' }}>$975 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED }}>× 10 years @ 7%</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>= $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>10 YEARS OF STORE BRAND</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: GOLD }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: TEAL, opacity: r(ITEMS) }}>🥣 🍝 🧻</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same food', TEAL, 1)}
            {chip('plainer box', TEAL, r(BOX))}
            {chip('different price', GOLD, r(PRICE))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: printOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 62, color: '#e6e9ee', opacity: Math.max(0.3, r(EQUAL)) }}>not everything is equal</div>
            {chip('☕ love your coffee? keep it', GOLD, r(COFFEE), 52)}
          </div>
        ) : null}

        {/* read the labels */}
        {readOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: readOp }}>
            {chip('🔍 ingredients side by side', TEAL, 1, 50)}
            {chip('✓ swap where they match', TEAL, r(MATCH), 50)}
            {chip('❤️ keep the few you love', GOLD, r(KEEP), 50)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$975 a year, invested 10 years at 7%. what does it grow to?" durSec={7.5} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · prices vary by store and item · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short92StoreBrand;
