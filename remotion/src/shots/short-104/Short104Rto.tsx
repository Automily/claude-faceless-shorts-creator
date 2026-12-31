import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #85: rent-to-own (immersive, 62.1s)
// =============================================================================
export const compositionConfig = {
  id: 'Short104Rto',
  durationInSeconds: 62.1,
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

// THE MATH: $599 TV at $19.99/wk x 78 wks = $1,559.22 (~$1,560), ~2.6x the sticker. Illustrative; rent-to-own totals commonly run 2-3x retail.
// Saving $20/wk buys it outright in 30 wks; the other 48 wks x $20 = $960 stays yours.

const STORE = F(1.8); // "The rent to own store" @ 1.85
const WEEK = F(3.9); // "just twenty dollars a week" @ 3.94
const WALK = F(5.85); // "You walk out with a six hundred dollar TV" @ 5.87
const SETUP = F(8.5);
const DINNER = F(10.7); // "Less than a dinner out" @ 10.70
const NOBODY = F(12.0); // "nobody asked about your credit" @ 12.04
const COST = F(14.45);
const WEEKS78 = F(15.8); // "seventy eight weeks" @ 15.81
const HALF = F(17.15); // "a year and a half of payments" @ 17.17
const PAUSE_FROM = F(19.5);
const PAUSE_DUR = F(6.0);
const REVEAL = F(25.65); // "About fifteen hundred sixty dollars" @ 25.69
const TVS = F(28.1); // "More than two and a half TVs" @ 28.12
const SAME = F(30.8); // "Same TV" @ 30.92
const COUCH = F(31.85); // "Same couch" @ 31.87
const MORE = F(32.9); // "Nearly a thousand dollars more" @ 32.92
const ALT = F(35.0); // "Now flip it" @ 35.18
const SAVE = F(36.6); // "Save that same twenty a week" @ 36.62
const THIRTY = F(38.3); // "In thirty weeks, you buy it outright" @ 38.34
const KEEP = F(40.45); // "and keep the other nine hundred sixty" @ 40.47
const PRINT = F(42.9); // "Here's the fine print" @ 43.07
const VARY = F(44.75); // "Terms vary by store and state" @ 44.77
const MISS = F(46.95); // "miss a payment, they can take it back" @ 46.98
const KEEPING = F(49.5); // "keeping everything you paid" @ 49.54
const ACTION = F(52.1); // "So before you sign" @ 52.24
const MULT = F(53.65); // "multiply the weekly payment by the number of weeks" @ 53.70
const STICKER = F(56.5); // "Then compare it to the sticker" @ 56.51
const OUTRO = F(58.75); // loop line @ 58.82
const LOOP = F(60.6);
const END = F(62.1);

const Short104Rto: React.FC = () => {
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
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, SAME - 8, SAME));
  const sameOp = prog(f, SAME, SAME + 8) * (1 - prog(f, ALT - 8, ALT));
  const altOp = prog(f, ALT, ALT + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const weeks = Math.max(1, Math.min(78, Math.ceil(78 * EASE_INOUT(prog(f, WEEKS78 - 2, HALF + 30)))));
  const total = Math.round(1560 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));
  const saved = Math.max(1, Math.min(30, Math.ceil(30 * EASE_INOUT(prog(f, SAVE, THIRTY + 10)))));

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
      <ShortsBackdrop base={INK} glow="#1e2230" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$20 A WEEK TV', color: '#ffffff' },
              { text: '= $1,560', color: RED },
            ]}
            subtitle="rent-to-own, multiplied out"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE DEAL" color={TEAL} y={200} at={SETUP} until={F(19.3)} />
        <Kicker text="SAME TV" color={GOLD} y={200} at={REVEAL} until={F(34.8)} />
        <Kicker text="THE FLIP" color={TEAL} y={200} at={ALT} until={F(42.7)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(58.5)} />

        {/* hook: the TV with a weekly tag */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 460, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ fontSize: 180 }}>📺</div>
            <div style={{ marginTop: 6, opacity: Math.max(0.3, hk(STORE)) }}>{chip('no credit check ✅', TEAL, 1, 48)}</div>
            <div style={{ marginTop: 4, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 84, color: GOLD, opacity: hk(WEEK) }}>$20/week</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: hk(WALK) }}>sticker: $599</div>
          </div>
        ) : null}

        {/* what: sounds tiny */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: '#e6e9ee' }}>$20</div>
            {chip('< a dinner out 🍔', MUTED, Math.max(0.3, r(DINNER)), 48)}
            {chip('no one asks about credit', TEAL, r(NOBODY), 46)}
          </div>
        ) : null}

        {/* cost: weeks counter */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>CONTRACT</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: weeks === 78 ? RED : '#e6e9ee' }}>week {weeks}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: RED, opacity: r(HALF) }}>1.5 years of payments</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 62, color: '#e6e9ee' }}><span style={{ color: GOLD }}>$20</span> × 78 weeks</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: MUTED }}>for a $599 TV</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>real cost $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>YOU ACTUALLY PAY</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, opacity: r(TVS) }}>📺📺📺 <span style={{ fontSize: 44, color: MUTED }}>(2.6 TVs)</span></div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same TV', TEAL, 1)}
            {chip('same couch 🛋️', TEAL, r(COUCH))}
            {chip('~$960 more', RED, r(MORE))}
          </div>
        ) : null}

        {/* flip: save instead */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp, textAlign: 'center' }}>
            {chip('save $20/week 🫙', TEAL, Math.max(0.3, r(SAVE)), 50)}
            <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: TEAL, opacity: r(SAVE) }}>week {saved}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#e6e9ee', opacity: r(THIRTY) }}>buy it outright ✅</div>
            <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: r(KEEP) }}>+$960 stays yours</div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('terms vary by store + state', MUTED, Math.max(0.3, r(VARY)), 46)}
            {chip('miss a payment → they take it', RED, r(MISS), 44)}
            {chip('you keep nothing you paid', RED, r(KEEPING), 46)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('weekly × weeks = ?', TEAL, Math.max(0.3, r(MULT)), 56)}
            {chip('vs the sticker 🏷️', GOLD, r(STICKER), 56)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$20 a week for 78 weeks. what did that $599 TV really cost?" durSec={6.0} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · terms vary by store and state · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short104Rto;
