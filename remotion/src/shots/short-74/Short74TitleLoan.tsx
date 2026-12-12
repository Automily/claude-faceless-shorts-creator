import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #55: the car title loan (immersive, 63.8s)
// =============================================================================
export const compositionConfig = {
  id: 'Short74TitleLoan',
  durationInSeconds: 63.8,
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

// THE MATH: $1,000 at a 25% monthly fee -> owe $1,250 in 30 days (~300% APR).
// Pay only the $250 fee and roll over for 12 months -> $3,000 in fees, still owe $1,000.
// CFPB (2016): ~1 in 5 single-payment auto title loan borrowers had their vehicle seized. NCUA PALs: max 28% APR.

const K1000 = F(0.85); // "a thousand dollars" @ 0.88
const SIGN = F(2.55); // "A sign says" @ 2.58
const OWE = F(7.15); // "owe twelve hundred fifty" @ 7.20
const SETUP = F(9.3);
const FEE25 = F(9.6); // "twenty-five percent fee" @ 9.65
const PAY250 = F(13.0); // "Pay the two-fifty" @ 13.05
const ROLL = F(14.35); // "roll it over" @ 14.39
const AGAIN = F(15.3); // "owe twelve-fifty again" @ 15.34
const OWN = F(17.9); // "something you already own" @ 17.93
const PAUSE_FROM = F(21.3);
const PAUSE_DUR = F(6.6);
const K3000 = F(28.05); // "Three thousand dollars in fees" @ 28.07
const STILL = F(30.5); // "still owe the original thousand" @ 30.55
const APR = F(32.85); // "Twenty-five percent a month" @ 32.88
const P300 = F(34.5); // "three hundred percent" @ 34.53
const FIVE = F(37.9); // "one in five" @ 37.94
const PRINT = F(41.95); // "Here's the fine print" @ 41.97
const STATES = F(44.25); // "Many states cap or ban" @ 44.26
const CU = F(48.45); // "credit union" @ 48.47
const P28 = F(53.4); // "twenty-eight percent" @ 53.42
const PLAN = F(55.85); // "ask for a payment plan" @ 55.87
const OUTRO = F(59.0); // "A thousand dollars." @ 59.01
const LOOP = F(62.2);
const END = F(63.8);

const Short74TitleLoan: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const rollOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, OWN - 8, OWN));
  const ownOp = prog(f, OWN, OWN + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const feesOp = prog(f, F(27.9), F(28.2)) * (1 - prog(f, APR - 8, APR));
  const months = Math.floor(12 * EASE_INOUT(prog(f, K3000 - 10, K3000 + 30)) + 0.0001);
  const aprOp = prog(f, APR, APR + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, PLAN - 8, PLAN));
  const planOp = prog(f, PLAN, PLAN + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const card = (label: string, amt: string, color: string, op: number) => (
    <div style={{ opacity: op, flex: 1, textAlign: 'center', background: '#1d232b', border: `5px solid ${color}`, borderRadius: 20, padding: '20px 8px' }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>{label}</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color }}>{amt}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#2a1c1c" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'BORROW $1,000', color: '#ffffff' },
              { text: 'OWE $1,250 IN 30 DAYS', color: RED },
            ]}
            subtitle="the car title loan"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="THE ROLLOVER" color={RED} y={200} at={SETUP} until={F(21.0)} />
        <Kicker text="ONE YEAR LATER" color={RED} y={200} at={F(27.9)} until={F(41.7)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(58.8)} />

        {/* hook: the sign */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ display: 'inline-block', padding: '26px 40px', borderRadius: 18, background: '#1a0f12', border: `6px solid ${GOLD}`, boxShadow: `0 0 60px rgba(245,215,110,0.35)`, opacity: hk(SIGN) }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: GOLD, lineHeight: 1.1 }}>CASH FOR YOUR</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: '#ffffff', lineHeight: 1.1 }}>CAR TITLE 🔑</div>
            </div>
            <div style={{ display: 'flex', gap: 30, marginTop: 50 }}>
              {card('YOU GET', '$1,000', TEAL, hk(K1000))}
              {card('30 DAYS LATER', '$1,250', RED, hk(OWE))}
            </div>
          </div>
        ) : null}

        {/* rollover */}
        {rollOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: rollOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: RED, opacity: r(FEE25) }}>+25%</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(FEE25) }}>for ONE month</div>
            <div style={{ display: 'flex', gap: 24, marginTop: 50 }}>
              {card('YOU PAY', '$250', GOLD, r(PAY250))}
              {card('STILL OWE', '$1,250', RED, r(AGAIN))}
            </div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD, opacity: r(ROLL) }}>↻ rolled over</div>
          </div>
        ) : null}

        {ownOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 600, opacity: ownOp, textAlign: 'center' }}>
            <div style={{ fontSize: 200 }}>🚗🔑</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 62, color: '#e6e9ee' }}>"it's my own car"</div>
          </div>
        ) : null}

        {/* a year of fees */}
        {feesOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: feesOp, textAlign: 'center' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} style={{ height: 90, borderRadius: 14, background: i < months ? 'rgba(239,95,107,0.2)' : 'rgba(255,255,255,0.04)', border: `3px solid ${i < months ? RED : '#2a323d'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: i < months ? RED : '#3a424d' }}>$250</div>
              ))}
            </div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: RED }}>${(months * 250).toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>in fees</div>
            <div style={{ marginTop: 26, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: GOLD, opacity: r(STILL) }}>still owe: $1,000</div>
          </div>
        ) : null}

        {/* APR + repossession */}
        {aprOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: aprOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: MUTED }}>25% a month ≈</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 160, color: RED, opacity: r(P300) }}>300% APR</div>
            <div style={{ marginTop: 50, opacity: r(FIVE) }}>
              <div style={{ fontSize: 100, letterSpacing: 14 }}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} style={{ opacity: i === 4 ? 1 : 0.35, filter: i === 4 ? 'none' : 'grayscale(1)' }}>🚗</span>
                ))}
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: GOLD, marginTop: 10 }}>~1 in 5 had their car taken</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED, marginTop: 6 }}>CFPB study of single-payment title loans</div>
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: printOp, textAlign: 'center' }}>
            <div style={{ padding: '24px 26px', borderRadius: 18, border: `3px solid ${MUTED}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: '#e6e9ee', opacity: r(STATES) }}>many states cap or ban them</div>
            <div style={{ marginTop: 40, padding: '28px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: r(CU) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>CREDIT UNION · PAYDAY ALTERNATIVE LOAN</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: TEAL, opacity: r(P28) }}>≤ 28%</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(P28) }}>a year (federal credit unions)</div>
            </div>
          </div>
        ) : null}

        {planOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 640, opacity: planOp, textAlign: 'center' }}>
            <div style={{ fontSize: 170 }}>📞</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 62, color: GOLD }}>ask for a payment plan</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="pay the $250 fee and roll it over for a year. total paid?" durSec={6.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        fees & laws vary by state · illustrative · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short74TitleLoan;
