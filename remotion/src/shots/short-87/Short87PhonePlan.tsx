import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #68: paying for the carrier logo (immersive, 64.4s)
// =============================================================================
export const compositionConfig = {
  id: 'Short87PhonePlan',
  durationInSeconds: 64.4,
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

// THE MATH: $85/mo big-carrier line vs ~$25/mo prepaid brand on the same network: $60/mo = $720/yr = $7,200 per 10 yrs.
// $60/mo for 120 months at 7% (monthly) = $10,385. Prices vary; prepaid brands can be deprioritized when the network is busy.

const SAME = F(3.5); // "Same as everyone's" @ 3.54
const JUST = F(4.85); // "That's just what phones cost" @ 4.89
const SETUP = F(7.85);
const RENT = F(9.1); // "rent their networks" @ 9.10
const BRANDS = F(9.95); // "smaller brands" @ 9.96
const TOWERS = F(11.3); // "Same towers" @ 11.34
const COVER = F(12.45); // "Same coverage" @ 12.49
const K25 = F(14.7); // "twenty-five a month" @ 14.71
const GAP = F(17.0); // "That's sixty dollars a month" @ 16.99
const LOGO = F(18.6); // "for the logo" @ 18.63
const K720 = F(19.85); // "Seven hundred twenty a year" @ 19.86
const TEN = F(22.45); // "Over ten years" @ 22.46
const K72 = F(23.6); // "seventy-two hundred" @ 23.60
const SIGNAL = F(25.65); // "For the exact same signal" @ 25.65
const PAUSE_FROM = F(28.55);
const PAUSE_DUR = F(8.1);
const REVEAL = F(36.7); // "About ten thousand four hundred" @ 36.72
const CALLS = F(40.0); // "For the same calls" @ 40.04
const TEXTS = F(41.05); // "the same texts" @ 41.09
const TOWERS2 = F(42.05); // "from the same towers" @ 42.06
const PRINT = F(44.35); // "Here's the fine print" @ 44.38
const MOST = F(50.05); // "Most days, you won't notice" @ 50.07
const CHECK = F(52.85); // "Check coverage on your street" @ 52.85
const KEEP = F(55.1); // "keep your number" @ 55.14
const MINS = F(56.55); // "It takes about ten minutes" @ 56.55
const OUTRO = F(59.1); // loop line @ 59.15
const LOOP = F(63.0);
const END = F(64.4);

const Short87PhonePlan: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const towerOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, GAP - 8, GAP));
  const gapOp = prog(f, GAP, GAP + 8) * (1 - prog(f, TEN - 8, TEN));
  const tenOp = prog(f, TEN, TEN + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, CHECK - 8, CHECK));
  const switchOp = prog(f, CHECK, CHECK + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const grow = EASE_INOUT(prog(f, REVEAL, REVEAL + 30));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const chip = (text: string, color: string, op: number, size = 56) => (
    <div style={{ opacity: op, marginTop: 22, padding: '20px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${color}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: size, color: '#e6e9ee', textAlign: 'center' }}>{text}</div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a2e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$85 PHONE BILL', color: '#ffffff' },
              { text: '= $60 FOR A LOGO', color: RED },
            ]}
            subtitle="same towers, different sticker"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="SAME NETWORK" color={TEAL} y={200} at={SETUP} until={F(28.3)} />
        <Kicker text="10 YEARS INVESTED" color={TEAL} y={200} at={REVEAL} until={F(44.1)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(58.9)} />

        {/* hook: the bill */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 480, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>📱 WIRELESS BILL</div>
              {[['unlimited plan', '$75.00'], ['fees + taxes', '$10.00']].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: '#1a1d24' }}>
                  <span style={{ color: '#6a6458' }}>{k}</span>
                  <span>{v}</span>
                </div>
              ))}
              <div style={{ marginTop: 18, paddingTop: 14, borderTop: '3px solid #d8d2c4', display: 'flex', justifyContent: 'space-between', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: '#c8323e' }}>
                <span>due</span>
                <span>$85/mo</span>
              </div>
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: MUTED, opacity: hk(SAME) }}>same as everyone's 🤷</div>
            <div style={{ marginTop: 6, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: MUTED, opacity: hk(JUST) }}>"that's just what phones cost"</div>
          </div>
        ) : null}

        {/* same towers */}
        {towerOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: towerOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ width: 300 }}>
                <div style={{ fontSize: 110 }}>📡</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: '#e6e9ee' }}>big carrier</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: RED }}>$85</div>
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: MUTED, opacity: r(RENT) }}>→</div>
              <div style={{ width: 300, opacity: r(BRANDS) }}>
                <div style={{ fontSize: 110 }}>📶</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: '#e6e9ee' }}>smaller brand</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: TEAL, opacity: r(K25) }}>~$25</div>
              </div>
            </div>
            {chip('✓ same towers', TEAL, r(TOWERS))}
            {chip('✓ same coverage', TEAL, r(COVER))}
          </div>
        ) : null}

        {/* the gap */}
        {gapOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: gapOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: '#e6e9ee' }}>$85 − $25 =</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: RED }}>$60/mo</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD, opacity: r(LOGO) }}>for the logo 🏷️</div>
            <div style={{ marginTop: 26, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: '#e6e9ee', opacity: r(K720) }}>$720 a year</div>
          </div>
        ) : null}

        {/* ten years */}
        {tenOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 540, opacity: tenOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: MUTED }}>OVER 10 YEARS</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, opacity: r(K72) }}>$7,200</div>
            <div style={{ marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee', opacity: r(SIGNAL) }}>for the exact same signal 📶</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee' }}>$60/mo · index fund</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee' }}>10 years · 7%</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>worth $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 160, color: TEAL }}>${Math.round(10385 * grow).toLocaleString('en-US')}</div>
            <div style={{ marginTop: 30, display: 'flex', justifyContent: 'center', gap: 24, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: '#e6e9ee' }}>
              <span style={{ opacity: r(CALLS) }}>same calls</span>
              <span style={{ opacity: r(TEXTS) }}>same texts</span>
            </div>
            <div style={{ marginTop: 16, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: r(TOWERS2) }}>same towers 📡</div>
          </div>
        ) : null}

        {/* fine print: deprioritization */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: printOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: GOLD }}>the catch 👇</div>
            {chip('🐢 slower data when the network is busy', RED, r(F(46.45)), 50)}
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: TEAL, opacity: r(MOST) }}>most days: you won't notice</div>
          </div>
        ) : null}

        {/* switch checklist */}
        {switchOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: switchOp }}>
            {chip('🗺️ check coverage on your street', TEAL, 1, 52)}
            {chip('📲 switch, keep your number', TEAL, r(KEEP), 52)}
            <div style={{ marginTop: 34, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: GOLD, opacity: r(MINS) }}>⏱ about 10 minutes</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="invest that $60 a month for 10 years at 7%. what's it worth?" durSec={8.1} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · prices and coverage vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short87PhonePlan;
