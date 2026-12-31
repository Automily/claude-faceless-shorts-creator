import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #108: gift card inactivity fees (immersive, 62.4s)
// =============================================================================
export const compositionConfig = {
  id: 'Short127GiftCard',
  durationInSeconds: 62.4,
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

// THE MATH: CARD Act / Reg E 1005.20: no inactivity fee in first 12 months, max one per month after.
// $50 / $2.50 (illustrative) = 20 months after year one -> ~32 months total.

const ZERO = F(5.6); // "down to zero" @ 5.65
const SETUP = F(7.25);
const YEAR = F(8.4); // "one year" @ 8.44
const MONTHLY = F(11.0); // "After that" @ 11.02
const COST = F(14.7);
const NOBODY = F(18.6); // "nobody's spending" @ 18.64
const PAUSE_FROM = F(20.95);
const PAUSE_DUR = F(5.5);
const REVEAL = F(27.05); // "Twenty months later" @ 27.10
const THREE = F(28.7); // "Less than three years" @ 28.71
const GONE = F(31.6); // "whole gift is gone" @ 31.62
const ALT = F(33.5); // "Spend it in January" @ 33.58
const STORE = F(36.85); // "most regular store" @ 36.87
const PRINT = F(40.65); // "Here's the fine print" @ 40.72
const BUYFEE = F(42.3); // "purchase fee" @ 42.32
const RULES = F(46.5); // "Fee rules" @ 46.51
const STATES = F(48.5); // "some states" @ 48.55
const ACTION = F(51.35); // "So this week" @ 51.43
const WALLET = F(53.6); // "move it ... wallet" @ 53.65
const OUTRO = F(57.75); // loop line @ 57.83
const LOOP = F(61.0);
const END = F(62.4);

const Short127GiftCard: React.FC = () => {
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
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  // hook card balance drains to zero then snaps back at loop
  const drain = f < SETUP ? EASE_INOUT(prog(f, F(3.4), ZERO + 6)) * (1 - outro) : 0;
  const bal = (50 * (1 - drain)).toFixed(2);
  // timeline: 12 free months then 20 fee months
  const tl = EASE_INOUT(prog(f, REVEAL - 6, GONE));
  const feeMonths = Math.round(20 * Math.max(0, (tl - 0.375) / 0.625));
  const left = Math.max(0, 50 - 2.5 * feeMonths).toFixed(2);

  const card = (balance: string, red: boolean, w = 640) => (
    <div style={{ width: w, height: w * 0.62, borderRadius: 34, background: 'linear-gradient(135deg, #c0303a 0%, #8a1f2a 100%)', position: 'relative', boxShadow: '0 24px 70px rgba(0,0,0,0.55)', margin: '0 auto', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: w * 0.74, top: 0, width: w * 0.08, height: '100%', background: GOLD }} />
      <div style={{ position: 'absolute', left: 0, top: w * 0.30, width: '100%', height: w * 0.08, background: GOLD }} />
      <div style={{ position: 'absolute', left: 36, top: 28, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: '#ffe9e9' }}>🎁 PREPAID GIFT CARD</div>
      <div style={{ position: 'absolute', right: 40, bottom: 26, padding: '8px 22px', borderRadius: 16, background: '#2a0a0e', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: red ? '#ff7a7a' : '#ffffff' }}>${balance}</div>
    </div>
  );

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
              { text: 'YOUR $50 GIFT CARD', color: '#ffffff' },
              { text: 'IS SHRINKING', color: RED },
            ]}
            subtitle="inactivity fees, after year one"
            y={110}
            size={60}
            warm
          />
        </div>

        <Kicker text="THE RULE" color={TEAL} y={200} at={SETUP} until={F(20.8)} />
        <Kicker text="THE COUNTDOWN" color={TEAL} y={200} at={REVEAL} until={F(40.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.6)} />

        {/* hook: the card balance drains */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 470, opacity: hookOp }}>
            {card(bal, drain > 0.05)}
            <div style={{ textAlign: 'center', marginTop: 26, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: RED, opacity: hk(ZERO) * (drain > 0.9 ? 1 : 0) }}>eaten by fees</div>
          </div>
        ) : null}

        {/* rule */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', height: 110, borderRadius: 18, overflow: 'hidden', opacity: Math.max(0.3, r(YEAR)) }}>
              <div style={{ width: '37.5%', background: TEAL, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 36, color: '#0b1a1a' }}>year 1: no fees</div>
              <div style={{ flex: 1, background: r(MONTHLY) > 0.5 ? RED : '#2a313b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 36, color: '#fff' }}>{r(MONTHLY) > 0.5 ? '1 fee / month' : ''}</div>
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: RED, marginTop: 50, opacity: r(COST) }}>$2.50 / mo</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: MUTED, opacity: r(NOBODY) }}>card sits in a drawer</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$50 card</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>$2.50/mo after year one</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>$0 when?</div>
            </div>
          </div>
        ) : null}

        {/* reveal: 32-month timeline */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 430, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: RED, lineHeight: 1 }}>+{feeMonths} mo</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginTop: 8 }}>balance left: ${left}</div>
            <div style={{ position: 'relative', height: 60, marginTop: 40, borderRadius: 14, background: '#2a313b', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${Math.min(37.5, 100 * tl) + 0.0001}%`, background: TEAL }} />
              <div style={{ position: 'absolute', left: '37.5%', top: 0, height: '100%', width: `${Math.max(0, 100 * tl - 37.5) + 0.0001}%`, background: RED }} />
            </div>
            <div style={{ position: 'relative', height: 34, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED, marginTop: 8 }}>
              <span style={{ position: 'absolute', left: 0 }}>Christmas</span>
              <span style={{ position: 'absolute', left: '37.5%', transform: 'translateX(-50%)' }}>month 12</span>
              <span style={{ position: 'absolute', right: 0 }}>month 32</span>
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: GOLD, marginTop: 30, opacity: r(THREE) }}>&lt; 3 years · gift gone</div>
            <div style={{ marginTop: 40, opacity: r(ALT) }}>
              {chip('spend it in January: keep all $50', TEAL, 1, 42)}
              {chip('most store gift cards: no fees', TEAL, r(STORE), 40)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('giver likely paid ~$5 purchase fee', GOLD, Math.max(0.3, r(BUYFEE)), 42)}
            {chip('fee rules are printed on the card', TEAL, r(RULES), 42)}
            {chip('some states ban these fees', TEAL, r(STATES), 42)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('spend it this week', GOLD, 1, 50)}
            {chip('drawer → wallet 👛', TEAL, r(WALLET), 50)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$2.50 a month after the first year. when does your $50 hit zero?" durSec={5.5} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative fee · rules vary by card and state · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short127GiftCard;
