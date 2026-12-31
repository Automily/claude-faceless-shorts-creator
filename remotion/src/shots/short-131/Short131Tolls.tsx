import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #112: rental car toll fees (immersive, 63.3s)
// =============================================================================
export const compositionConfig = {
  id: 'Short131Tolls',
  durationInSeconds: 63.3,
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

// THE MATH: $5.95/day toll-device fee x 7 rental days = $41.65 + $3 toll = $44.65 (~15x the toll). Illustrative.

const BILL = F(4.2); // "forty four dollars" @ 4.25
const SETUP = F(6.45);
const DAILY = F(8.0); // "daily convenience fee" @ 8.03
const EVERY = F(13.85); // "every day of the rental" @ 13.91
const COST = F(16.4);
const PARKED = F(17.9); // "hotel parking lot" @ 17.96
const PAUSE_FROM = F(20.05);
const PAUSE_DUR = F(7.3);
const REVEAL = F(27.35); // "Forty four sixty five" @ 27.42
const FIFTEEN = F(31.55); // "almost fifteen times" @ 31.61
const ALT = F(34.4); // "Set your maps" @ 34.42
const PLATE = F(38.3); // "pay the toll online by plate" @ 38.31
const PRINT = F(42.45); // "Here's the fine print" @ 42.49
const CAP = F(45.15); // "cap the fee" @ 45.20
const ONLY = F(47.3); // "some only charge" @ 47.33
const DIFF = F(50.5); // "Every company does it differently" @ 50.57
const ACTION = F(53.4); // "So at the counter" @ 53.44
const ASK = F(56.05); // "How do tolls work" @ 56.08
const OUTRO = F(58.45); // loop line @ 58.53
const LOOP = F(61.9);
const END = F(63.3);

const Short131Tolls: React.FC = () => {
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
  const total = (44.65 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 20))).toFixed(2);
  const daysOn = EASE_INOUT(prog(f, EVERY - 10, EVERY + 30));

  // 7-day strip: day 1 has the toll, every day gets the fee
  const week = (on: number, park: number) => (
    <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
      {Array.from({ length: 7 }).map((_, i) => {
        const lit = Math.min(1, Math.max(0, on * 7 - i));
        return (
          <div key={i} style={{ width: 122, borderRadius: 16, overflow: 'hidden', background: '#1d232b', border: `3px solid ${lit > 0.5 ? RED : '#2a313b'}` }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED, padding: '10px 0' }}>DAY {i + 1}</div>
            <div style={{ fontSize: 54, height: 72 }}>{i === 0 ? '🛣️' : park > 0.5 ? '🅿️' : ''}</div>
            <div style={{ background: `rgba(230,70,80,${lit})`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 30, color: '#fff', padding: '10px 0', minHeight: 36 }}>{lit > 0.5 ? '$5.95' : ''}</div>
          </div>
        );
      })}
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
              { text: 'ONE $3 TOLL', color: '#ffffff' },
              { text: 'A $44 BILL', color: RED },
            ]}
            subtitle="the rental car toll device"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE DAILY FEE" color={TEAL} y={200} at={SETUP} until={F(19.9)} />
        <Kicker text="THE BILL" color={TEAL} y={200} at={REVEAL} until={F(42.3)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(58.3)} />

        {/* hook: rental receipt */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>RENTAL RECEIPT · TOLLS</div>
              {row('tolls used', '$3.00', '#1a1d24')}
              {row('toll device fee', '7 × $5.95', '#c0303a', Math.max(0.3, hk(BILL)))}
              {row('toll charges', '$44.65', '#c0303a', Math.max(0.3, hk(BILL)))}
            </div>
          </div>
        ) : null}

        {/* what + cost: 7-day strip */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 60, width: 960, top: 460, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee', marginBottom: 30, opacity: Math.max(0.35, r(DAILY)) }}>daily convenience fee</div>
            {week(daysOn, r(PARKED))}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: RED, marginTop: 30, opacity: r(PARKED) }}>even parked days</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: '#e6e9ee' }}>$5.95 × 7 days</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>+ one $3 toll</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the bill: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 430, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total}</div>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 50, height: 260, marginTop: 70 }}>
              <div style={{ width: 160 }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: TEAL }}>$3</div>
                <div style={{ height: 16, background: TEAL, borderRadius: '8px 8px 0 0' }} />
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED, marginTop: 8 }}>the toll</div>
              </div>
              <div style={{ width: 160, opacity: r(FIFTEEN) }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: RED }}>~15×</div>
                <div style={{ height: 220 * r(FIFTEEN) + 2, background: RED, borderRadius: '8px 8px 0 0' }} />
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED, marginTop: 8 }}>the bill</div>
              </div>
            </div>
            <div style={{ marginTop: 40, opacity: r(ALT) }}>
              {chip('maps: avoid tolls', TEAL, 1, 44)}
              {chip('pay online by plate, if allowed', TEAL, r(PLATE), 42)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('many programs cap the fee', TEAL, Math.max(0.3, r(CAP)), 42)}
            {chip('some charge only on toll days', TEAL, r(ONLY), 42)}
            {chip('every company is different', GOLD, r(DIFF), 42)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('at the counter, ask:', GOLD, 1, 46)}
            {chip('"how do tolls work on this car?"', TEAL, r(ASK), 44)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$5.95 a day for a 7-day rental, plus your $3 toll. what's the bill?" durSec={7.3} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative fee · toll programs vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short131Tolls;
