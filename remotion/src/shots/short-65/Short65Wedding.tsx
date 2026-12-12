import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #46: one day vs a down payment (immersive, 62.1s)
// =============================================================================
export const compositionConfig = {
  id: 'Short65Wedding',
  durationInSeconds: 62.1,
  fps: 30,
  width: 1080,
  height: 1920,
};

const TEAL = '#4db8a8';
const GOLD = '#f5d76e';
const RED = '#ef5f6b';
const PINK = '#f4a6c0';
const MUTED = '#8b96a5';
const INK = '#0f1216';
const EASE_INOUT = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);

// THE MATH: average wedding ≈ $33,000 (The Knot 2024 study, rounded) = 10% down on a $330,000 house.
// Invested at 7% for 30 years: 33,000 × 1.07^30 ≈ $251,000. Illustrative; not a guilt trip.

const COST = F(1.5); // "thirty-three thousand dollars" @ 1.55
const HOUSE = F(6.3); // "ten percent down payment" @ 6.33
const ITEMS = [
  { t: '🏛️ venue', at: 10.74, v: 10700 },
  { t: '🍽️ catering', at: 11.79, v: 9000 },
  { t: '📸 photos', at: 12.53, v: 3000 },
  { t: '👗 the dress', at: 13.4, v: 2000 },
  { t: '💐 flowers', at: 14.08, v: 2800 },
  { t: '🎸 a band', at: 15.04, v: 5500 },
];
const REASON = F(16.3); // "Every line item feels reasonable" @ 16.34
const CAR = F(21.25); // "a car" @ 21.29
const DEPOSIT = F(22.7); // "a house deposit" @ 22.73
const HEAD = F(24.5); // "a head start" @ 24.51
const PAUSE_FROM = F(27.75);
const PAUSE_DUR = F(7.0);
const GROW = F(36.3); // "At seven percent a year" @ 36.34
const K250 = F(38.25); // "about two hundred fifty thousand" @ 38.29
const GUILT = F(41.0); // "That's not a guilt trip" @ 41.03
const TAG = F(43.35); // "the price tag nobody prints" @ 43.39
const TWIST = F(47.85); // "Spend what makes you happy" @ 47.89
const PURPOSE = F(50.05); // "Just pick on purpose" @ 50.08
const SMALLER = F(51.95); // "a smaller guest list" @ 51.98
const OUTRO = F(57.9); // "One day." @ 57.91
const LOOP = F(60.7);
const END = F(62.1);

const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const Short65Wedding: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  const payoffOp = Math.max(early, outro, prog(f, F(0.4), F(0.8)) * (1 - prog(f, F(10.3), F(10.7))));
  const houseOp = Math.max(early, outro, r(HOUSE) * (1 - prog(f, F(10.3), F(10.7))));
  const listOp = prog(f, F(10.6), F(10.9)) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const growOp = prog(f, F(36.0), F(36.3)) * (1 - prog(f, TWIST - 8, TWIST));
  const g = EASE_INOUT(prog(f, GROW + 4, K250 + 14));
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const running = ITEMS.reduce((s, it) => s + (f >= F(it.at) ? it.v : 0), 0);

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const BW = 760;
  const val = 33000 * Math.pow(1.07, 30 * g);

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#2a1c24" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'ONE DAY', color: '#ffffff' },
              { text: '≈ $33,000', color: PINK },
            ]}
            subtitle="the average wedding, in house money"
            y={110}
            size={96}
            warm
          />
        </div>

        <Kicker text="THE LINE ITEMS" color={GOLD} y={200} at={F(10.6)} until={F(27.5)} />
        <Kicker text="THIRTY YEARS" color={TEAL} y={200} at={F(36.0)} until={F(47.6)} />
        <Kicker text="PICK ON PURPOSE" color={TEAL} y={200} at={TWIST} until={F(57.7)} />

        {/* frame 0 / hook / outro */}
        {payoffOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, display: 'flex', justifyContent: 'space-between', opacity: payoffOp }}>
            <div style={{ width: 360, padding: '24px 10px', borderRadius: 22, border: `5px solid ${PINK}`, textAlign: 'center' }}>
              <div style={{ fontSize: 100 }}>💒</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>ONE DAY</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: PINK, opacity: Math.max(early, outro, r(COST)) }}>$33,000</div>
            </div>
            <div style={{ width: 360, padding: '24px 10px', borderRadius: 22, border: `5px solid ${TEAL}`, textAlign: 'center', opacity: houseOp }}>
              <div style={{ fontSize: 100 }}>🏡</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>10% DOWN ON</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: TEAL }}>$330K</div>
            </div>
          </div>
        ) : null}

        {/* the line items */}
        {listOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 160, right: 200, top: 480, opacity: listOp }}>
            <div style={{ background: '#f8f0ec', borderRadius: 16, padding: '22px 34px', color: INK }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, opacity: 0.6 }}>WEDDING BUDGET · example split</div>
              {ITEMS.map((it) => (
                <div key={it.t} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontSize: 36, padding: '4px 0', opacity: r(F(it.at)) }}>
                  <span>{it.t}</span><b>{fmt(it.v)}</b>
                </div>
              ))}
              <div style={{ borderTop: '3px dashed #c8b8b0', marginTop: 10, display: 'flex', justifyContent: 'space-between', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: '#c0306a' }}>
                <span>total</span><span>{fmt(running)}</span>
              </div>
            </div>
            <div style={{ marginTop: 22, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 38, color: '#e6e9ee', opacity: r(REASON) }}>each one feels reasonable…</div>
            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center', gap: 18 }}>
              {[
                { t: '🚗 a car', at: CAR },
                { t: '🏡 a deposit', at: DEPOSIT },
                { t: '📈 a head start', at: HEAD },
              ].map((x) => (
                <div key={x.t} style={{ opacity: r(x.at), padding: '14px 20px', borderRadius: 14, border: `3px solid ${GOLD}`, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 32, color: GOLD }}>{x.t}</div>
              ))}
            </div>
          </div>
        ) : null}

        {/* thirty years */}
        {growOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 520, opacity: growOp }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginBottom: 10 }}>$33,000 invested · 7% · 30 years</div>
            <div style={{ width: BW, height: 90, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
              <div style={{ width: (BW * val) / 251204, height: 90, borderRadius: 12, background: TEAL }} />
            </div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: TEAL }}>{fmt(val)}</div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: '#e6e9ee', opacity: r(GUILT) }}>not a guilt trip 💛</div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 38, color: MUTED, opacity: r(TAG) }}>just the price tag nobody prints</div>
          </div>
        ) : null}

        {/* twist */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 540, opacity: twistOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 66, color: PINK }}>spend what makes you happy</div>
            <div style={{ marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 66, color: GOLD, opacity: r(PURPOSE) }}>…on purpose</div>
            <div style={{ marginTop: 40, padding: '24px 30px', borderRadius: 18, border: `3px solid ${TEAL}`, opacity: r(SMALLER) }}>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#e6e9ee' }}>smaller guest list → 🏡 first home fund</div>
            </div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$33,000 invested for 30 years. what does it grow to?" durSec={7.0} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={PINK} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        rounded national average · 7% illustrative · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short65Wedding;
