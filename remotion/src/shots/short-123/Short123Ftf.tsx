import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #104: foreign transaction fees (immersive, 64.4s)
// =============================================================================
export const compositionConfig = {
  id: 'Short123Ftf',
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

// THE MATH (illustrative): typical foreign transaction fee 3%. $3,000 trip x 3% = $90.
// 2 trips/yr x 10 yrs x $90 = $1,800. Many cards charge 0%.

const NINETY = F(3.9); // "ninety dollars" @ 3.92
const SETUP = F(6.75);
const PCT = F(10.1); // "Three percent" @ 10.16
const COST = F(13.7);
const GONE = F(17.45); // "that's ninety dollars, gone" @ 17.51
const PAUSE_FROM = F(20.1);
const PAUSE_DUR = F(5.1);
const REVEAL = F(25.2); // "Eighteen hundred dollars" @ 25.27
const WRONG = F(27.15); // "For tapping the wrong card" @ 27.20
const ALT = F(29.55); // "Plenty of cards" @ 29.61
const NOAF = F(33.25); // "many with no annual fee" @ 33.28
const SAME = F(36.2); // "Same trip" @ 36.25
const ZERO = F(38.3); // "Zero fee" @ 38.35
const PRINT = F(39.9); // "Here's the fine print" @ 39.99
const ONLINE = F(42.35); // "online orders" @ 42.39
const LOCAL = F(47.05); // "always pay in local currency" @ 47.08
const ACTION = F(52.6); // "So before you fly" @ 52.66
const BRING = F(57.2); // "If it says three percent" @ 57.25
const OUTRO = F(60.8); // loop line @ 60.86
const LOOP = F(63.0);
const END = F(64.4);

const Short123Ftf: React.FC = () => {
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
  const lost = Math.round(1800 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));
  const trip = Math.round(3000 * EASE_INOUT(prog(f, COST, COST + 40)));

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
              { text: 'FOREIGN TRANSACTION FEE', color: '#ffffff' },
              { text: '3% OF YOUR TRIP', color: RED },
            ]}
            subtitle="the card fee most people never check"
            y={110}
            size={56}
            warm
          />
        </div>

        <Kicker text="THE QUIET 3%" color={TEAL} y={200} at={SETUP} until={F(19.9)} />
        <Kicker text="THE ZERO-FEE CARD" color={TEAL} y={200} at={ALT} until={F(39.7)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.6)} />

        {/* hook: card statement with FX fee lines */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>✈️ CARD STATEMENT · TRIP WEEK</div>
              {row('hotel (abroad)', '$1,400.00', '#1a1d24')}
              {row('foreign txn fee', '+$42.00', '#c0303a')}
              {row('dinners + shops', '$1,600.00', '#1a1d24')}
              {row('foreign txn fee', '+$48.00', '#c0303a')}
              {row('fees this trip', '$90.00', '#c0303a', Math.max(0.3, hk(NINETY)))}
            </div>
          </div>
        ) : null}

        {/* what + cost */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 170, color: RED, opacity: Math.max(0.25, r(PCT)) }}>3%</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: '#e6e9ee', opacity: r(PCT) }}>on every purchase abroad</div>
            <div style={{ marginTop: 40, opacity: r(COST) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: MUTED }}>trip spend</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: '#e6e9ee' }}>${trip.toLocaleString('en-US')}</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: RED, opacity: r(GONE) }}>−$90 gone</div>
            </div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$90 a trip</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED }}>× 2 trips × 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>= $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>20 trips × $90</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>−${lost.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: GOLD, opacity: r(WRONG) }}>for tapping the wrong card</div>
          </div>
        ) : null}

        {/* alt + same */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('0% foreign transaction fee cards 💳', TEAL, 1, 46)}
            {chip('many have no annual fee', GOLD, r(NOAF), 50)}
            {chip('same trip, same purchases', MUTED, r(SAME), 46)}
            {chip('fee: $0 ✓', TEAL, r(ZERO), 58)}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('foreign websites can trigger it, even at home', RED, Math.max(0.3, r(ONLINE)), 40)}
            {chip('card machine asks? pay in local currency', TEAL, r(LOCAL), 42)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('search terms: "foreign transaction fee"', GOLD, 1, 42)}
            {chip('3%? bring a different card', TEAL, r(BRING), 50)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$90 a trip, two trips a year, ten years. how much went to that one fee?" durSec={5.1} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · card terms vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short123Ftf;
