import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #74: one late credit card payment (immersive, 64.8s)
// =============================================================================
export const compositionConfig = {
  id: 'Short93LatePay',
  durationInSeconds: 64.8,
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

// THE MATH: late fee up to ~$40. Penalty APR 21% -> 29.99% on $5,000 = +$37.46/mo interest.
// Penalty lasts at least 6 months: 6 x $37.46 = $224.75 + $40 = ~$265. Reported to bureaus once 30+ days late. Illustrative.

const MISSED = F(1.8); // "payment" @ 1.84
const NEVER = F(3.75); // "You've never been late before" @ 3.77
const COSTS = F(5.45); // "Here's what that costs" @ 5.45
const SETUP = F(7.95);
const FORTY = F(9.6); // "Up to about forty dollars" @ 9.60
const DAYAFTER = F(10.9); // "the day after it's due" @ 10.93
const PEN = F(12.9);
const PENRATE = F(16.5); // "a penalty rate" @ 16.55
const THIRTY = F(17.5); // "Almost thirty percent" @ 17.50
const MONTHLY = F(19.45);
const PLUS37 = F(21.65); // "thirty-seven dollars more interest" @ 21.69
const EVERY = F(24.05); // "Every month" @ 24.06
const PAUSE_FROM = F(26.0);
const PAUSE_DUR = F(8.0);
const REVEAL = F(34.2); // "About two hundred sixty-five" @ 34.22
const ONEDATE = F(36.7); // "For one missed date" @ 36.72
const REPORT = F(38.85); // "And if it hits thirty days late" @ 38.90
const SEVEN = F(42.1); // "follow you for seven years" @ 42.15
const PRINT = F(44.9); // "Here's the fine print" @ 44.96
const UNDER = F(46.65); // "Under thirty days?" @ 46.69
const PAYTODAY = F(48.25); // "Pay it today" @ 48.27
const WAIVE = F(49.65); // "Then call and ask them to waive the fee" @ 49.69
const FIRST = F(52.35); // "First-timers often get it" @ 52.38
const AUTO = F(54.8); // "Then set autopay" @ 54.84
const NEVERAGAIN = F(57.45); // "So forgetting never costs you again" @ 57.50
const OUTRO = F(60.5); // loop line @ 60.56
const LOOP = F(63.4);
const END = F(64.8);

const Short93LatePay: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const feeOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, PEN - 8, PEN));
  const penOp = prog(f, PEN, PEN + 8) * (1 - prog(f, MONTHLY - 8, MONTHLY));
  const monOp = prog(f, MONTHLY, MONTHLY + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, REPORT - 8, REPORT));
  const repOp = prog(f, REPORT, REPORT + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, AUTO - 8, AUTO));
  const autoOp = prog(f, AUTO, AUTO + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const total = Math.round(265 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));
  const apr = 21 + 8.99 * EASE_INOUT(prog(f, THIRTY - 6, THIRTY + 12));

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

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a2e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'MISSED ONE CARD PAYMENT?', color: '#ffffff' },
              { text: '= ~$265 + YOUR CREDIT', color: RED },
            ]}
            subtitle="what one forgotten date really costs"
            y={110}
            size={60}
            warm
          />
        </div>

        <Kicker text="DAY 1 LATE" color={RED} y={200} at={SETUP} until={F(25.8)} />
        <Kicker text="ONE MISSED DATE" color={GOLD} y={200} at={REVEAL} until={F(44.6)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.3)} />

        {/* hook: the missed statement */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: hookOp }}>
            <div style={{ position: 'relative', borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>💳 CARD STATEMENT</div>
              {row('balance', '$5,000')}
              {row('minimum due', '$150')}
              {row('due date', 'the 1st')}
              <div style={{ position: 'absolute', right: -30, top: -40, background: '#f2efe8', padding: '10px 22px', border: '6px solid #c8323e', borderRadius: 12, transform: 'rotate(-10deg)', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#c8323e', opacity: hk(MISSED) }}>MISSED</div>
            </div>
            <div style={{ marginTop: 26, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: TEAL, opacity: hk(NEVER) }}>never late before ✓</div>
            <div style={{ marginTop: 10, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: GOLD, opacity: hk(COSTS) }}>so what does it cost? ↓</div>
          </div>
        ) : null}

        {/* fee */}
        {feeOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: feeOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>LATE FEE</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, opacity: Math.max(0.3, r(FORTY)) }}>up to $40</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED, opacity: r(DAYAFTER) }}>the day after it's due 📅</div>
          </div>
        ) : null}

        {/* penalty APR */}
        {penOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: penOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>YOUR APR</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: apr > 22 ? RED : '#e6e9ee' }}>{apr.toFixed(apr > 21.05 ? 2 : 0)}%</div>
            <div style={{ marginTop: 10, display: 'inline-block', padding: '14px 28px', borderRadius: 14, border: `6px solid ${RED}`, transform: 'rotate(-4deg)', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: RED, opacity: r(PENRATE) }}>PENALTY APR</div>
          </div>
        ) : null}

        {/* monthly hit */}
        {monOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: monOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>ON A $5,000 BALANCE</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: RED, opacity: Math.max(0.3, r(PLUS37)) }}>+$37</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee', opacity: Math.max(0.3, r(PLUS37)) }}>more interest</div>
            <div style={{ marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: GOLD, opacity: r(EVERY) }}>every month 🔁</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee' }}>6 months × $37</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED }}>+ the $40 fee</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>= $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>ONE FORGOTTEN PAYMENT</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 170, color: GOLD }}>~${total}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee', opacity: r(ONEDATE) }}>for one missed date 📅</div>
          </div>
        ) : null}

        {/* credit report */}
        {repOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: repOp }}>
            {chip('30+ days late → credit report', RED, 1, 50)}
            {chip('⏳ can stay up to 7 years', GOLD, r(SEVEN), 54)}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('under 30 days? pay today', TEAL, Math.max(0.3, r(UNDER)), 52)}
            {chip('📞 ask them to waive the fee', GOLD, r(WAIVE), 50)}
            {chip('first-timers often get it ✓', TEAL, r(FIRST), 50)}
          </div>
        ) : null}

        {/* autopay */}
        {autoOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: autoOp, textAlign: 'center' }}>
            {chip('🔁 autopay the minimum', TEAL, 1, 56)}
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 66, color: GOLD, opacity: r(NEVERAGAIN) }}>forgetting costs $0 ✓</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="penalty rate for at least 6 months, plus the fee. what did one forgotten payment cost?" durSec={8.0} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · fees and penalty APRs vary by card · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short93LatePay;
