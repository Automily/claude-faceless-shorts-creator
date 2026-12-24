import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #110: credit card late fees (immersive, 64.3s)
// =============================================================================
export const compositionConfig = {
  id: 'Short129LateFee',
  durationInSeconds: 64.3,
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

// THE MATH: Reg Z safe harbor ~$30 first late fee, ~$41 repeat within 6 cycles. ($30+$41) x 10 yrs = $710.

const THIRTY = F(3.15); // "about a thirty dollar fee" @ 3.19
const FORTY1 = F(6.55); // "about forty one" @ 6.59
const SETUP = F(8.45);
const DUE = F(11.8); // "the due date" @ 11.88
const SAME = F(13.9); // "The same day" @ 13.96
const COST = F(15.7);
const SLIPS = F(18.75); // "a payment that slips" @ 18.79
const PAUSE_FROM = F(21.35);
const PAUSE_DUR = F(6.2);
const REVEAL = F(28.2); // "About seven hundred ten" @ 28.25
const PAIR = F(30.7); // "Thirty, then forty one" @ 30.73
const ALT = F(36.8); // "Set autopay" @ 36.87
const HAND = F(40.85); // "pay the rest by hand" @ 40.91
const PRINT = F(43.7); // "Here's the fine print" @ 43.77
const WAIVE = F(45.5); // "If you call" @ 45.55
const REPORT = F(49.3); // "thirty days late ... credit report" @ 49.33
const ACTION = F(55.45); // "So today" @ 55.50
const AUTOPAY = F(57.6); // "turn on autopay" @ 57.62
const OUTRO = F(60.15); // loop line @ 60.23
const LOOP = F(62.9);
const END = F(64.3);

const Short129LateFee: React.FC = () => {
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
  const total = Math.round(710 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));
  const bars = EASE_INOUT(prog(f, PAIR, PAIR + 40));

  // calendar: due date 15, paid 16
  const cal = (lateOn: number) => (
    <div style={{ width: 560, margin: '0 auto', borderRadius: 24, background: '#f2efe8', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
      <div style={{ background: '#c0303a', padding: '14px 0', textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: '#fff' }}>PAYMENT DUE</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, padding: 18 }}>
        {Array.from({ length: 21 }).map((_, i) => {
          const d = i + 1;
          const isDue = d === 15;
          const isPaid = d === 16;
          return (
            <div key={i} style={{ height: 58, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 28,
              background: isDue ? '#1a1d24' : isPaid ? `rgba(192,48,58,${lateOn})` : '#e4dfd4', color: isDue ? '#fff' : isPaid && lateOn > 0.5 ? '#fff' : '#5a564e' }}>{d}</div>
          );
        })}
      </div>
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
              { text: 'ONE DAY LATE', color: '#ffffff' },
              { text: '~$30. THEN ~$41.', color: RED },
            ]}
            subtitle="the credit card late fee"
            y={110}
            size={62}
            warm
          />
        </div>

        <Kicker text="THE SAME DAY" color={TEAL} y={200} at={SETUP} until={F(21.2)} />
        <Kicker text="TEN YEARS OF IT" color={TEAL} y={200} at={REVEAL} until={F(43.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.0)} />

        {/* hook: statement with late fee lines */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>CARD STATEMENT · FEES</div>
              {row('paid 1 day late', 'Dec 16', '#1a1d24')}
              {row('late fee', '~$30', '#c0303a', Math.max(0.3, hk(THIRTY)))}
              {row('again within 6 mo', '~$41', '#c0303a', Math.max(0.3, hk(FORTY1)))}
            </div>
          </div>
        ) : null}

        {/* what + cost: due-date calendar */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 440, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ opacity: Math.max(0.35, r(DUE)) }}>{cal(r(SAME))}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, marginTop: 24, opacity: r(SAME) }}>1 day = fee</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: MUTED, opacity: r(SLIPS) }}>travel · busy week · it slips</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>late 2x a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>for 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>total fees: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 430, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>~${total}</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 14, height: 200, marginTop: 30, opacity: r(PAIR) }}>
              {Array.from({ length: 10 }).map((_, i) => {
                const on = Math.min(1, Math.max(0, bars * 10 - i));
                return (
                  <div key={i} style={{ width: 62, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: 200 }}>
                    <div style={{ height: 82 * on, background: RED, borderRadius: '8px 8px 0 0' }} />
                    <div style={{ height: 60 * on, background: '#c0606a' }} />
                  </div>
                );
              })}
            </div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED, marginTop: 10, opacity: r(PAIR) }}>$30 + $41 · every year · 10 years</div>
            <div style={{ marginTop: 30, opacity: r(ALT) }}>
              {chip('autopay the minimum: $0 late fees', TEAL, 1, 42)}
              {chip('pay the rest by hand', TEAL, r(HAND), 42)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('call: many issuers waive the first one', TEAL, Math.max(0.3, r(WAIVE)), 40)}
            {chip('30 days late: credit report hit', RED, r(REPORT), 42)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('open your card app today', GOLD, 1, 46)}
            {chip('autopay: minimum ✓', TEAL, r(AUTOPAY), 52)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="late twice a year, every year, for ten years. how much in late fees?" durSec={6.2} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        typical fees · vary by card and year · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short129LateFee;
