import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #114: unlimited car wash membership (immersive, 63.1s)
// =============================================================================
export const compositionConfig = {
  id: 'Short133CarWash',
  durationInSeconds: 63.1,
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

// THE MATH: $30/mo x 12 = $360/yr; ~1 wash/mo x $12 = $144 of washes; $30 per wash. Break-even ~3 washes/mo. Illustrative.

const ONCE = F(4.45); // "you went once" @ 4.49
const SETUP = F(7.2);
const SINGLE = F(9.25); // "a single wash is twelve bucks" @ 9.26
const THREE = F(12.25); // "after just three visits" @ 12.30
const COST = F(14.45);
const RENEWS = F(15.2); // "renews every month" @ 15.23
const LIFE = F(18.4); // "life gets in the way" @ 18.45
const PAUSE_FROM = F(20.8);
const PAUSE_DUR = F(7.3);
const REVEAL = F(28.65); // "Thirty dollars a wash" @ 28.70
const PAID = F(30.6); // "You paid three sixty" @ 30.64
const ALT = F(35.5); // "Count your washes" @ 35.54
const CANCEL = F(38.9); // "cancel, and just pay per wash" @ 38.97
const PRINT = F(42.2); // "Here's the fine print" @ 42.26
const PERSON = F(45.4); // "cancel in person" @ 45.46
const WINTER = F(49.2); // "Others pause in winter" @ 49.21
const TERMS = F(51.25); // "Read the terms" @ 51.28
const ACTION = F(53.95); // "So check your bank app" @ 53.99
const COUNT = F(55.85); // "count the washes" @ 55.88
const OUTRO = F(58.05); // loop line @ 58.12
const LOOP = F(61.7);
const END = F(63.1);

const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

const Short133CarWash: React.FC = () => {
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
  const perWash = Math.round(30 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 18)));
  const renew = EASE_INOUT(prog(f, RENEWS, RENEWS + 60));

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
              { text: 'UNLIMITED WASHES', color: '#ffffff' },
              { text: 'USED ONCE', color: RED },
            ]}
            subtitle="the car wash membership"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE DEAL" color={TEAL} y={200} at={SETUP} until={F(20.6)} />
        <Kicker text="PER WASH" color={TEAL} y={200} at={REVEAL} until={F(42.0)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.9)} />

        {/* hook: membership card + last month's visits */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>UNLIMITED WASH CLUB</div>
              {row('monthly plan', '$30', '#c0303a')}
              {row('visits last month', '1', '#1a1d24', Math.max(0.3, hk(ONCE)))}
            </div>
          </div>
        ) : null}

        {/* what: $12 single wash, break-even at 3 */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 470, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee', opacity: Math.max(0.35, r(SINGLE)) }}>single wash: $12</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 36 }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ width: 200, padding: '22px 0', borderRadius: 20, background: '#1d232b', border: `4px solid ${TEAL}`, opacity: r(THREE + i * 4) }}>
                  <div style={{ fontSize: 64 }}>🚗</div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: TEAL }}>$12</div>
                </div>
              ))}
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: TEAL, marginTop: 30, opacity: r(THREE + 10) }}>3 visits/mo to beat $30</div>
          </div>
        ) : null}

        {/* cost: 12 months renewing, one wash each */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 90, width: 900, top: 460, opacity: costOp, textAlign: 'center' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {MONTHS.map((m, i) => {
                const on = Math.min(1, Math.max(0, renew * 12 - i));
                return (
                  <div key={i} style={{ borderRadius: 16, background: '#1d232b', border: `3px solid ${on > 0.5 ? RED : '#2a313b'}`, padding: '12px 0' }}>
                    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: MUTED }}>{m}</div>
                    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: on > 0.5 ? RED : '#3a424c' }}>$30</div>
                    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: TEAL, opacity: r(LIFE) }}>1 wash</div>
                  </div>
                );
              })}
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: RED, marginTop: 34, opacity: r(RENEWS) }}>auto-renews every month</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$30 × 12 months</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>~1 wash a month</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>per wash: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 430, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: RED, lineHeight: 1 }}>${perWash}<span style={{ fontSize: 60 }}> / wash</span></div>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 50, height: 260, marginTop: 60 }}>
              <div style={{ width: 180 }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: TEAL }}>$144</div>
                <div style={{ height: 88, background: TEAL, borderRadius: '8px 8px 0 0' }} />
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED, marginTop: 8 }}>pay per wash</div>
              </div>
              <div style={{ width: 180, opacity: r(PAID) }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: RED }}>$360</div>
                <div style={{ height: 210 * r(PAID) + 2, background: RED, borderRadius: '8px 8px 0 0' }} />
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED, marginTop: 8 }}>membership</div>
              </div>
            </div>
            <div style={{ marginTop: 40, opacity: r(ALT) }}>
              {chip('count washes for 3 months', TEAL, 1, 44)}
              {chip('under 3 a month? cancel', TEAL, r(CANCEL), 44)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('some: cancel in person', RED, Math.max(0.3, r(PERSON)), 42)}
            {chip('or days before billing', RED, r(PERSON + 40), 42)}
            {chip('some pause in winter', TEAL, r(WINTER), 42)}
            {chip('read the terms first', GOLD, r(TERMS), 42)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('tonight: open your bank app', GOLD, 1, 46)}
            {chip('count the washes', TEAL, r(COUNT), 48)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$30 a month for a year, about one wash a month. what did each wash cost?" durSec={7.3} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · plans vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short133CarWash;
