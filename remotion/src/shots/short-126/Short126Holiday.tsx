import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #107: holiday gifts on a 24% card (immersive, 62.4s)
// =============================================================================
export const compositionConfig = {
  id: 'Short126Holiday',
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

// THE MATH: $1,000 at 24% APR (2%/mo). $50/mo -> 26 months, $289.87 interest (total $1,289.87).
// First payment: $20 interest + $30 principal. 3 months at $346.75 -> $40.26 interest.

const REALLY = F(6.1); // "really cost you twelve ninety" @ 6.13
const SETUP = F(9.05);
const TWO = F(11.8); // "Two percent of the balance" @ 11.84
const COST = F(14.65);
const FIRST = F(18.0); // "twenty of it is just interest" @ 18.07
const PAUSE_FROM = F(20.95);
const PAUSE_DUR = F(5.3);
const REVEAL = F(26.25); // "Twenty six months" @ 26.29
const XMAS = F(27.55); // "Two more Christmases" @ 27.61
const INTEREST = F(29.1); // "about two hundred ninety" @ 29.17
const ALT = F(32.55); // "Clear it in three months" @ 32.59
const FORTY = F(37.4); // "drops to about forty" @ 37.49
const PRINT = F(39.95); // "Here's the fine print" @ 40.01
const PROMO = F(41.55); // "zero percent promo" @ 41.58
const DEFER = F(45.75); // "deferred interest deal" @ 45.80
const ACTION = F(51.0); // "So before you swipe" @ 51.09
const STOP = F(55.4); // "Then stop there" @ 55.42
const OUTRO = F(57.55); // loop line @ 57.62
const LOOP = F(61.0);
const END = F(62.4);

const Short126Holiday: React.FC = () => {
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
  const months = Math.round(26 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));
  const paid = Math.round(290 * EASE_INOUT(prog(f, INTEREST, INTEREST + 22)));
  const altIn = r(ALT);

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
              { text: '$1,000 OF HOLIDAY GIFTS', color: '#ffffff' },
              { text: 'REALLY COST $1,290', color: RED },
            ]}
            subtitle="24% card, $50 a month"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="2% A MONTH" color={TEAL} y={200} at={SETUP} until={F(20.8)} />
        <Kicker text="THE PAYOFF" color={TEAL} y={200} at={REVEAL} until={F(39.8)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.4)} />

        {/* hook: holiday statement */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🎁 CARD STATEMENT · DECEMBER</div>
              {row('holiday gifts', '$1,000.00', '#1a1d24')}
              {row('APR', '24%', '#c0303a')}
              {row('min-ish payment', '$50 / mo', '#1a1d24')}
              {row('what you really pay', '$1,289.87', '#c0303a', Math.max(0.3, hk(REALLY)))}
            </div>
          </div>
        ) : null}

        {/* what + cost: 2% per month, first payment split */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee' }}>24% a year</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: RED, opacity: Math.max(0.25, r(TWO)) }}>= 2% / mo</div>
            <div style={{ marginTop: 40, opacity: r(COST) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>your first $50 payment</div>
              <div style={{ display: 'flex', height: 90, borderRadius: 16, overflow: 'hidden', marginTop: 14 }}>
                <div style={{ width: `${40 * r(FIRST) + 0.0001}%`, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: '#fff' }}>{r(FIRST) > 0.5 ? '$20 interest' : ''}</div>
                <div style={{ flex: 1, background: TEAL, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: '#0b1a1a' }}>{r(FIRST) > 0.5 ? '$30 debt' : '$50'}</div>
              </div>
            </div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$1,000 at 24%</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED }}>$50 a month</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>paid off in ? months</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: RED, lineHeight: 1 }}>{months} mo</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: GOLD, marginTop: 10, opacity: r(XMAS) }}>🎄 🎄 two more Christmases</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 60, marginTop: 40, alignItems: 'flex-end', height: 330 }}>
              <div style={{ width: 260, opacity: r(INTEREST) }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: RED }}>${paid}</div>
                <div style={{ height: 230 * r(INTEREST), background: RED, borderRadius: '14px 14px 0 0' }} />
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED, marginTop: 8 }}>$50/mo · 26 mo</div>
              </div>
              <div style={{ width: 260, opacity: altIn }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: TEAL, opacity: r(FORTY) }}>$40</div>
                <div style={{ height: 32 * r(FORTY) + 4, background: TEAL, borderRadius: '14px 14px 0 0' }} />
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED, marginTop: 8 }}>$347/mo · 3 mo</div>
              </div>
            </div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED, marginTop: 10 }}>interest paid</div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('0% promo? write down the day it ends', TEAL, Math.max(0.3, r(PROMO)), 42)}
            {chip('store "deferred interest": charged back to day one', RED, r(DEFER), 38)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('pick a number you can clear by March', GOLD, 1, 44)}
            {chip('then stop there 🛑', TEAL, r(STOP), 54)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$1,000 on a 24% card, paying $50 a month. how long until it's paid off?" durSec={5.3} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · 24% APR, monthly compounding · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short126Holiday;
