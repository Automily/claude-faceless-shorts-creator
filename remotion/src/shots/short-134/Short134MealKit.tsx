import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #115: meal kit subscriptions (immersive, 65.2s)
// =============================================================================
export const compositionConfig = {
  id: 'Short134MealKit',
  durationInSeconds: 65.2,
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

// THE MATH: 6 servings x $11.50 = $69/wk vs ~$4 x 6 = $24/wk home-cooked; $45/wk x 52 = $2,340/yr. Illustrative.

const GROCERY = F(5.65); // "About twenty four" @ 5.69
const SETUP = F(7.3);
const SPICES = F(8.85); // "Pre-measured spices" @ 8.87
const CARD = F(10.25); // "a recipe card" @ 10.28
const THREE = F(11.25); // "three dinners for two" @ 11.30
const COST = F(14.6);
const ELEVEN = F(15.7); // "eleven fifty a serving" @ 15.75
const FOUR = F(19.6); // "runs about four" @ 19.66
const PAUSE_FROM = F(21.8);
const PAUSE_DUR = F(7.4);
const REVEAL = F(29.3); // "Twenty three hundred and forty" @ 29.35
const SPICE2 = F(32.05); // "For pre-measured spices" @ 32.09
const ALT = F(35.2); // "Steal the recipes" @ 35.23
const ONLINE = F(37.7); // "online for free" @ 37.77
const SUNDAY = F(41.05); // "plan three dinners on Sunday" @ 41.10
const PRINT = F(43.95); // "Here's the fine print" @ 43.98
const PROMO = F(46.0); // "cheap first box is a promo" @ 46.05
const SKIP = F(48.5); // "ships every week unless you skip" @ 48.53
const TAKEOUT = F(52.05); // "replaces takeout" @ 52.11
const ACTION = F(56.2); // "So open the app" @ 56.26
const DATE = F(57.95); // "check your next delivery date" @ 57.98
const OUTRO = F(60.15); // loop line @ 60.23
const LOOP = F(63.8);
const END = F(65.2);

const Short134MealKit: React.FC = () => {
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
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const yearly = Math.round(2340 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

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
        <div style={{ opacity: Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18)) }}>
          <BigTitle
            lines={[
              { text: 'THE MEAL KIT BOX', color: '#ffffff' },
              { text: '$69 A WEEK', color: RED },
            ]}
            subtitle="vs. the same dinners from the store"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE CONVENIENCE" color={TEAL} y={200} at={SETUP} until={F(21.6)} />
        <Kicker text="PER YEAR" color={TEAL} y={200} at={REVEAL} until={F(43.8)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.0)} />

        {/* hook: box vs grocery bag */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 470, opacity: hookOp, display: 'flex', justifyContent: 'center', gap: 50, textAlign: 'center' }}>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${RED}` }}>
              <div style={{ fontSize: 110 }}>📦</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>meal kit</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 76, color: RED }}>$69</div>
            </div>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: Math.max(0.25, hk(GROCERY)) }}>
              <div style={{ fontSize: 110 }}>🛒</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>grocery store</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 76, color: TEAL }}>~$24</div>
            </div>
          </div>
        ) : null}

        {/* what: what's in the box */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp, textAlign: 'center' }}>
            {chip('pre-measured spices', TEAL, Math.max(0.3, r(SPICES)), 46)}
            {chip('a recipe card', TEAL, r(CARD), 46)}
            {chip('3 dinners for 2, delivered', TEAL, r(THREE), 46)}
          </div>
        ) : null}

        {/* cost: per serving */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 470, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: MUTED }}>PER SERVING</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 50, marginTop: 24 }}>
              <div style={{ width: 340, padding: '26px 0', borderRadius: 24, background: '#1d232b', border: `5px solid ${RED}`, opacity: Math.max(0.3, r(ELEVEN)) }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: RED }}>$11.50</div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>kit</div>
              </div>
              <div style={{ width: 340, padding: '26px 0', borderRadius: 24, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: r(FOUR) }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: TEAL }}>~$4</div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>from scratch</div>
              </div>
            </div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$45 extra a week</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 52 weeks</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${yearly.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16, opacity: r(SPICE2) }}>a year, for pre-measured spices</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('steal the recipes', TEAL, 1, 46)}
              {chip('many are free online', TEAL, r(ONLINE), 44)}
              {chip('plan 3 dinners on Sunday', TEAL, r(SUNDAY), 44)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('cheap first box = promo', RED, Math.max(0.3, r(PROMO)), 44)}
            {chip('ships weekly unless you skip', RED, r(SKIP), 42)}
            {chip('replacing takeout? may save', TEAL, r(TAKEOUT), 42)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('tonight: open the app', GOLD, 1, 46)}
            {chip('check the next delivery date', TEAL, r(DATE), 44)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$45 extra a week, every week, for a year. what's the convenience costing you?" durSec={7.4} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · plans vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short134MealKit;
