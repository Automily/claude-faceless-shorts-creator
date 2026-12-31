import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #76: rental car counter insurance (immersive, 66.2s)
// =============================================================================
export const compositionConfig = {
  id: 'Short95Cdw',
  durationInSeconds: 66.2,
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

// THE MATH: counter CDW ~$30/day x 7 days = $210 per trip. Two trips a year = $420.
// Many travel cards include (often secondary) rental damage cover; personal auto policies often extend. Illustrative.

const INITIAL = F(3.8); // "one more box to initial" @ 3.80
const CDW = F(5.4); // "Collision damage waiver" @ 5.44
const THIRTY = F(6.75); // "Thirty dollars a day" @ 6.75
const SETUP = F(8.1);
const REAL = F(10.85); // "That part is real" @ 10.88
const DENT = F(11.55); // "Nobody wants a bill" @ 11.59
const COST = F(13.7);
const TWOTEN = F(15.2); // "two hundred ten" @ 15.23
const ALMOST = F(17.0); // "Almost as much as the car" @ 17.05
const ALT = F(19.1);
const MANY = F(22.7); // "Many travel cards do" @ 22.74
const OWN = F(24.3); // "your own car insurance" @ 24.34
const PAUSE_FROM = F(27.6);
const PAUSE_DUR = F(8.3);
const REVEAL = F(36.05); // "About four hundred twenty" @ 36.07
const CHECK = F(38.3); // "For checking two things" @ 38.32
const SAME = F(40.95); // "Same car" @ 41.00
const KEYS = F(42.0); // "Same keys" @ 42.00
const TRIP = F(42.95); // "Same trip" @ 42.97
const PRINT = F(44.15); // "Here's the fine print" @ 44.21
const SECOND = F(45.8); // "Card coverage is often secondary" @ 45.85
const EXCL = F(48.05); // "some cards exclude" @ 48.08
const NOINS = F(52.0); // "No car insurance at home?" @ 52.06
const WORTH = F(53.9); // "Then the waiver may be worth it" @ 53.95
const ACTION = F(56.1); // "So before the trip" @ 56.13
const CALL = F(57.3); // "call your card and your insurer" @ 57.30
const ASK = F(59.05); // "Ask one question" @ 59.06
const OUTRO = F(62.1); // loop line @ 62.16
const LOOP = F(64.7);
const END = F(66.2);

const Short95Cdw: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const whatOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, COST - 8, COST));
  const costOp = prog(f, COST, COST + 8) * (1 - prog(f, ALT - 8, ALT));
  const altOp = prog(f, ALT, ALT + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, SAME - 8, SAME));
  const sameOp = prog(f, SAME, SAME + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const saved = Math.round(420 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));
  const days = Math.max(1, Math.min(7, Math.ceil(7 * EASE_INOUT(prog(f, COST + 6, TWOTEN)))));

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
      <ShortsBackdrop base={INK} glow="#1c2a2e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'RENTAL COUNTER INSURANCE?', color: '#ffffff' },
              { text: '= ~$420 A YEAR', color: RED },
            ]}
            subtitle="you may already be covered"
            y={110}
            size={60}
            warm
          />
        </div>

        <Kicker text="WHAT IT IS" color={TEAL} y={200} at={SETUP} until={F(19.0)} />
        <Kicker text="YOU MAY HAVE IT" color={GOLD} y={200} at={ALT} until={F(27.3)} />
        <Kicker text="TWO THINGS TO CHECK" color={TEAL} y={200} at={REVEAL} until={F(43.9)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(61.9)} />

        {/* hook: the rental agreement */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🔑 RENTAL AGREEMENT</div>
              {row('compact · 7 days', '$245')}
              {row('taxes + fees', '$58')}
              {row('collision waiver', '$30/day', '#c8323e', hk(CDW))}
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED, opacity: hk(INITIAL) }}>initial here: ____ ✍️</div>
          </div>
        ) : null}

        {/* what it is */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontSize: 200 }}>🚗</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>covers damage to the rental</div>
            <div style={{ marginTop: 16, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: TEAL, opacity: r(REAL) }}>that part is real ✓</div>
            <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, opacity: r(DENT) }}>nobody wants a dent bill</div>
          </div>
        ) : null}

        {/* cost per trip */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>$30 × {days} DAYS</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: days === 7 ? RED : '#e6e9ee' }}>${(30 * days).toLocaleString('en-US')}</div>
            <div style={{ opacity: Math.max(0.3, r(ALMOST)) }}>
              {[['the car', 245, TEAL], ['the waiver', 210, RED]].map(([k, v, c]) => (
                <div key={k as string} style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 18 }}>
                  <span style={{ width: 230, textAlign: 'left', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: MUTED }}>{k}</span>
                  <div style={{ width: (v as number) * 1.8, height: 54, borderRadius: 12, background: c as string }} />
                  <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: c as string }}>${v}</span>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* you may already have it */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('💳 your card may cover it', TEAL, 1, 54)}
            {chip('many travel cards do', MUTED, r(MANY), 48)}
            {chip('🛡️ auto policy often extends', TEAL, r(OWN), 46)}
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}><span style={{ color: RED }}>$210</span> per trip</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>× 2 trips a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>saying no saves $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>YOU KEEP · PER YEAR</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 160, color: GOLD }}>${saved}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: TEAL, opacity: r(CHECK) }}>check 2 things first ✈️</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same car', TEAL, 1)}
            {chip('same keys', TEAL, r(KEYS))}
            {chip('same trip', GOLD, r(TRIP))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('card cover is often secondary', MUTED, Math.max(0.3, r(SECOND)), 46)}
            {chip('some skip trucks, luxury, long rentals', MUTED, r(EXCL), 40)}
            {chip('no auto insurance at home?', RED, r(NOINS), 46)}
            {chip('→ the waiver may be worth it', TEAL, r(WORTH), 46)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('📞 call your card + insurer', TEAL, Math.max(0.3, r(CALL)), 50)}
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD, opacity: r(ASK) }}>“am I covered on a rental?”</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$210 at the counter, two trips a year. what does saying no save you?" durSec={8.3} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · coverage varies by card and policy · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short95Cdw;
