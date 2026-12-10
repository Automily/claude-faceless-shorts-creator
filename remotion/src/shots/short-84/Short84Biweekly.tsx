import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #65: biweekly mortgage payments (immersive, 64.9s)
// =============================================================================
export const compositionConfig = {
  id: 'Short84Biweekly',
  durationInSeconds: 64.9,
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

// THE MATH: $300k @ 6.5%/30y = $1,896.20/mo; total interest $382,633. One extra payment a year
// (= +$158.02/mo, what true biweekly roughly does): paid off in 290 months (24.2 yrs), interest $295,377 -> saves $87,256.

const PMT = F(5.05); // "About nineteen hundred a month" @ 5.07
const SETUP = F(7.8);
const INT = F(9.5); // "three hundred eighty thousand" @ 9.54
const MORE = F(11.75); // "More than the house" @ 11.78
const CHANGE = F(13.5); // "Now one small change" @ 13.52
const HALF = F(15.6); // "Pay half your payment every two weeks" @ 15.64
const MONTHLY = F(18.05); // "instead of the full amount once a month" @ 18.06
const WEEKS = F(20.7); // "There are fifty-two weeks" @ 20.71
const HALVES = F(23.5); // "twenty-six half payments" @ 23.50
const THIRTEEN = F(25.2); // "Thirteen full payments" @ 25.24
const NOT12 = F(26.65); // "not twelve" @ 26.69
const PAUSE_FROM = F(28.8);
const PAUSE_DUR = F(5.0);
const REVEAL = F(33.9); // "About eighty-seven thousand" @ 33.90
const EARLY = F(36.15); // "And the loan is gone almost six years early" @ 36.19
const SAME = F(39.4); // "Same house" @ 39.44
const EXTRA = F(42.7); // "hundred fifty-eight extra" @ 42.70
const PRINT = F(45.45); // "Here's the fine print" @ 45.45
const FEE = F(47.7); // "charge a fee" @ 47.71
const SKIPF = F(50.75); // "Skip them" @ 50.77
const DIY = F(52.7); // "Just add a twelfth" @ 52.72
const MARK = F(55.5); // "mark it as extra principal" @ 55.53
const FREE = F(57.9); // "Same idea, free" @ 57.90
const OUTRO = F(59.7); // loop line @ 59.72
const LOOP = F(63.5);
const END = F(64.9);

const Short84Biweekly: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const intOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, CHANGE - 8, CHANGE));
  const calOp = prog(f, CHANGE, CHANGE + 8) * (1 - prog(f, WEEKS - 8, WEEKS));
  const cntOp = prog(f, WEEKS, WEEKS + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, SAME - 8, SAME));
  const sameOp = prog(f, SAME, SAME + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, DIY - 8, DIY));
  const diyOp = prog(f, DIY, DIY + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const intGrow = EASE_INOUT(prog(f, INT, INT + 30));
  const shrinkYrs = EASE_INOUT(prog(f, EARLY, EARLY + 24));
  const tiles = Math.round(12 * EASE_INOUT(prog(f, HALVES, HALVES + 30)));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const bar = (label: string, amt: string, w: number, color: string, op: number) => (
    <div style={{ opacity: op, marginTop: 30 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48 }}>
        <span style={{ color: '#e6e9ee' }}>{label}</span>
        <span style={{ color }}>{amt}</span>
      </div>
      <div style={{ marginTop: 10, height: 70, width: `${w}%`, borderRadius: 14, background: color }} />
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a2e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '1 EXTRA PAYMENT A YEAR', color: '#ffffff' },
              { text: '= $87,000 KEPT', color: TEAL },
            ]}
            subtitle="the biweekly mortgage trick"
            y={110}
            size={72}
            warm
          />
        </div>

        <Kicker text="THIRTY YEARS" color={RED} y={200} at={SETUP} until={F(28.6)} />
        <Kicker text="ONE EXTRA PAYMENT" color={TEAL} y={200} at={REVEAL} until={F(45.2)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.5)} />

        {/* hook: the mortgage statement */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 480, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 40px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: '#6a6458' }}>🏠 MORTGAGE STATEMENT</div>
              {[['loan', '$300,000'], ['rate', '6.5%'], ['term', '30 years']].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: '#1a1d24' }}>
                  <span style={{ color: '#6a6458' }}>{k}</span>
                  <span>{v}</span>
                </div>
              ))}
              <div style={{ marginTop: 20, paddingTop: 16, borderTop: '3px solid #d8d2c4', display: 'flex', justifyContent: 'space-between', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#c8323e', opacity: hk(PMT) }}>
                <span>monthly</span>
                <span>$1,896</span>
              </div>
            </div>
          </div>
        ) : null}

        {/* interest vs house */}
        {intOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: intOp }}>
            {bar('the house', '$300,000', 78, TEAL, 1)}
            {bar('the interest', `$${Math.round(382633 * intGrow).toLocaleString('en-US')}`, 100 * intGrow, RED, r(INT))}
            <div style={{ marginTop: 36, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: RED, opacity: r(MORE) }}>more than the house</div>
          </div>
        ) : null}

        {/* monthly vs every two weeks */}
        {calOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 460, opacity: calOp, textAlign: 'center' }}>
            <div style={{ marginBottom: 26, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD }}>one small change ✂️</div>
            <div style={{ padding: '24px', borderRadius: 22, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: r(HALF) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>EVERY 2 WEEKS</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: TEAL }}>½ + ½ + ½ …</div>
            </div>
            <div style={{ marginTop: 26, padding: '24px', borderRadius: 22, background: '#1d232b', border: '5px solid #2c3440', opacity: r(MONTHLY) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>INSTEAD OF ONCE A MONTH</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: '#e6e9ee' }}>1 + 1 + 1 …</div>
            </div>
          </div>
        ) : null}

        {/* the count: 13 not 12 */}
        {cntOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: cntOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee' }}>
              52 weeks <span style={{ opacity: r(HALVES) }}>→ 26 halves</span>
            </div>
            <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 14 }}>
              {Array.from({ length: 13 }, (_, i) => {
                const on = i < tiles || (i === 12 && f > THIRTEEN);
                return <div key={i} style={{ height: 90, borderRadius: 14, background: i === 12 ? GOLD : TEAL, opacity: on ? 1 : 0.08 }} />;
              })}
            </div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: GOLD, opacity: r(THIRTEEN) }}>= 13 payments</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(NOT12) }}>not 12</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 62, color: '#e6e9ee' }}>+1 payment a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 68, color: GOLD }}>interest saved: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>INTEREST YOU KEEP</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: TEAL }}>$87,000</div>
            <div style={{ marginTop: 30, opacity: r(EARLY) }}>
              <div style={{ height: 60, borderRadius: 14, background: '#2c3440', position: 'relative' }}>
                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${100 - 19.4 * shrinkYrs}%`, borderRadius: 14, background: TEAL }} />
              </div>
              <div style={{ marginTop: 14, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee' }}>
                paid off in <span style={{ color: GOLD }}>{(30 - 5.8 * shrinkYrs).toFixed(0)} years</span>
              </div>
            </div>
          </div>
        ) : null}

        {/* same house, same rate */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 540, opacity: sameOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee' }}>same house 🏠</div>
            <div style={{ marginTop: 16, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee', opacity: r(F(40.65)) }}>same rate %</div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: GOLD, opacity: r(EXTRA) }}>+$158/mo</div>
          </div>
        ) : null}

        {/* fine print: fee programs */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 540, opacity: printOp, textAlign: 'center' }}>
            <div style={{ padding: '28px', borderRadius: 22, background: '#1d232b', border: `5px solid ${RED}` }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>"BIWEEKLY PAYMENT PROGRAM"</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: r(FEE) }}>setup fee 💸</div>
            </div>
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: '#e6e9ee', opacity: r(SKIPF) }}>🚫 skip it</div>
          </div>
        ) : null}

        {/* do it yourself */}
        {diyOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: diyOp }}>
            <div style={{ borderRadius: 24, background: '#f2efe8', padding: '28px 36px' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: '#6a6458' }}>MONTHLY PAYMENT</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: '#1a1d24' }}>
                <span>regular</span>
                <span>$1,896</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: '#1a7a6a' }}>
                <span>+ 1/12 extra</span>
                <span>$158</span>
              </div>
              <div style={{ marginTop: 16, padding: '12px 16px', borderRadius: 12, border: '3px dashed #1a7a6a', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: '#1a7a6a', opacity: r(MARK) }}>☑ apply to PRINCIPAL</div>
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: TEAL, opacity: r(FREE) }}>same idea · $0 fee</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="one extra payment a year. how much interest does it save?" durSec={5.0} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · check for prepayment penalties · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short84Biweekly;
