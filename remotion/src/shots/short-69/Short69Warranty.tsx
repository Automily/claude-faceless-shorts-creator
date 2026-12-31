import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #50: the extended car warranty (immersive, 65.8s)
// =============================================================================
export const compositionConfig = {
  id: 'Short69Warranty',
  durationInSeconds: 65.8,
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

// THE MATH (illustrative): $2,800 plan rolled into a 60-month loan at 8% -> $56.77/mo, $3,406 total.
// Saving $57/mo instead for 60 months -> $3,420 (no interest assumed).

const SIGN = F(8.15); // "You sign." @ 8.15
const SETUP = F(9.6); // "Five years at eight percent" @ 9.67
const K34 = F(13.85); // "thirty-four hundred" @ 13.88
const MO57 = F(15.5); // "Fifty-seven dollars" @ 15.56
const PEACE = F(18.5); // "peace of mind" @ 18.53
const NOBILLS = F(21.05); // "No surprise repair bills" @ 21.10
const PAUSE_FROM = F(24.1);
const PAUSE_DUR = F(5.5);
const NOTMUCH = F(29.7); // "Often, not much" @ 29.74
const MARKUP = F(32.1); // "mark these plans up" @ 32.12
const NEVER = F(34.45); // "never pay for a single repair" @ 34.47
const FACTORY = F(37.15); // "factory warranty" @ 37.19
const THREE = F(40.15); // "three years or more" @ 40.17
const TWICE = F(43.4); // "same years twice" @ 43.46
const INSTEAD = F(45.1); // "Instead" @ 45.16
const K3400 = F(49.85); // "thirty-four hundred dollars for repairs" @ 49.90
const YOURS = F(53.65); // "still yours" @ 53.69
const ANYWAY = F(55.65); // "Want a plan anyway?" @ 55.69
const NEGOT = F(57.9); // "negotiable" @ 57.92
const TODAY = F(59.2); // "don't have to buy it today" @ 59.20
const OUTRO = F(61.2); // "One more paper." @ 61.26
const LOOP = F(64.0);
const END = F(65.8);

const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const Contract: React.FC<{ f: number; sign: number }> = ({ f, sign }) => (
  <div style={{ width: 720, margin: '0 auto', background: '#f4f1ea', borderRadius: 10, padding: '34px 44px', boxShadow: '0 30px 60px rgba(0,0,0,0.55)', transform: 'rotate(-2deg)' }}>
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#55606e', letterSpacing: 2 }}>VEHICLE SERVICE CONTRACT</div>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: '#1a1f26', marginTop: 6 }}>Extended Warranty · 5 yr</div>
    {[0, 1, 2, 3].map((i) => (
      <div key={i} style={{ height: 12, borderRadius: 6, background: '#d9d4c8', marginTop: 18, width: `${92 - i * 9}%` }} />
    ))}
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 26 }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: '#55606e' }}>PRICE (financed)</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 92, color: '#c8323f' }}>$2,800</div>
    </div>
    <div style={{ position: 'relative', marginTop: 14, borderBottom: '3px solid #1a1f26', height: 80 }}>
      <svg width={420} height={80} style={{ position: 'absolute', left: 20, top: 0 }}>
        <path d="M 10 60 C 40 10, 60 10, 70 50 S 110 70, 130 30 S 170 10, 190 55 S 240 60, 260 30 S 320 20, 400 45" fill="none" stroke="#1f3a8a" strokeWidth={5} strokeLinecap="round" strokeDasharray={520} strokeDashoffset={520 * (1 - sign)} opacity={sign > 0.02 ? 1 : 0} />
      </svg>
      <div style={{ position: 'absolute', right: 0, bottom: -34, fontFamily: FONT_MONO, fontSize: 22, color: '#55606e' }}>signature</div>
    </div>
  </div>
);

const Check: React.FC<{ text: string; op: number; color: string }> = ({ text, op, color }) => (
  <div style={{ opacity: op, marginTop: 24, padding: '22px 28px', borderRadius: 18, border: `3px solid ${color}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color, textAlign: 'center', transform: `scale(${1.12 - 0.12 * op})` }}>
    {text}
  </div>
);

const Short69Warranty: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const r = (at: number) => prog(f, at, at + 6);

  // contract: hook + outro (unsigned again for the loop)
  const contractOp = Math.max(1 - prog(f, SETUP - 6, SETUP + 4), outro);
  const sign = f < OUTRO ? EASE_INOUT(prog(f, SIGN, SIGN + 22)) : 0;

  const loanOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, PEACE - 8, PEACE));
  const grow = EASE_INOUT(prog(f, F(11.6), K34 + 6));
  const peaceOp = prog(f, PEACE, PEACE + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const splitOp = prog(f, NOTMUCH - 8, NOTMUCH) * (1 - prog(f, FACTORY - 8, FACTORY));
  const lineOp = prog(f, FACTORY, FACTORY + 8) * (1 - prog(f, INSTEAD - 8, INSTEAD));
  const saveOp = prog(f, INSTEAD, INSTEAD + 8) * (1 - prog(f, ANYWAY - 8, ANYWAY));
  const saved = 57 * 60 * EASE_INOUT(prog(f, F(46.4), K3400 + 4));
  const tipsOp = prog(f, ANYWAY, ANYWAY + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const BW = 800;
  const yr = BW / 5;

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#2a1c1c" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'EXTENDED WARRANTY', color: '#ffffff' },
              { text: '$2,800 → $3,406', color: RED },
            ]}
            subtitle="the last paper at the dealership"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="ROLLED INTO THE LOAN" color={GOLD} y={200} at={SETUP} until={F(23.8)} />
        <Kicker text="WHERE THE MONEY GOES" color={RED} y={200} at={NOTMUCH - 8} until={F(36.9)} />
        <Kicker text="YOU MAY ALREADY BE COVERED" color={TEAL} y={200} at={FACTORY} until={F(44.9)} />
        <Kicker text="THE OTHER WAY" color={TEAL} y={200} at={INSTEAD} until={F(60.9)} />

        {/* the contract */}
        {contractOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 500, opacity: contractOp }}>
            <Contract f={f} sign={sign} />
          </div>
        ) : null}

        {/* loan math */}
        {loanOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: BW, top: 520, opacity: loanOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>$2,800 · 60 months · 8% APR</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: grow > 0.95 ? RED : '#e6e9ee' }}>{fmt(2800 + 606 * grow)}</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(K34) }}>total you repay</div>
            <div style={{ marginTop: 40, display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(239,95,107,0.15)', border: `3px solid ${RED}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: RED, opacity: r(MO57) }}>+$57 / month</div>
          </div>
        ) : null}

        {/* peace of mind */}
        {peaceOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: BW, top: 520, opacity: peaceOp, textAlign: 'center' }}>
            <div style={{ fontSize: 200 }}>🛡️</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 66, color: '#e6e9ee' }}>peace of mind</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: TEAL, marginTop: 16, opacity: r(NOBILLS) }}>no surprise repair bills</div>
          </div>
        ) : null}

        {/* where the money goes */}
        {splitOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: BW, top: 520, opacity: splitOp }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, marginBottom: 14 }}>your $2,800</div>
            <div style={{ display: 'flex', height: 120, borderRadius: 14, overflow: 'hidden', background: 'rgba(255,255,255,0.06)' }}>
              <div style={{ width: `${45 + 0 * r(MARKUP)}%`, background: TEAL, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 32, color: INK }}>coverage</div>
              <div style={{ flex: 1, background: RED, opacity: r(MARKUP), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 32, color: '#fff' }}>dealer markup</div>
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, color: MUTED, marginTop: 10, opacity: r(MARKUP) }}>split shown is an example: markups vary and can be large</div>
            <div style={{ marginTop: 60, textAlign: 'center', opacity: r(NEVER) }}>
              <div style={{ display: 'inline-block', padding: '16px 36px', border: `6px solid ${RED}`, borderRadius: 14, transform: 'rotate(-6deg)', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: RED, letterSpacing: 4 }}>NEVER USED</div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, color: '#e6e9ee', marginTop: 24 }}>plenty of plans never pay for a repair</div>
            </div>
          </div>
        ) : null}

        {/* overlap timeline */}
        {lineOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: BW, top: 540, opacity: lineOp }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>
              {[1, 2, 3, 4, 5].map((y) => (
                <div key={y} style={{ width: yr, textAlign: 'center' }}>yr {y}</div>
              ))}
            </div>
            <div style={{ position: 'relative', height: 300, marginTop: 14 }}>
              <div style={{ position: 'absolute', left: 0, top: 0, height: 110, width: yr * 3 * EASE_INOUT(prog(f, FACTORY, THREE + 6)), borderRadius: 12, background: TEAL, display: 'flex', alignItems: 'center', paddingLeft: 20, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 34, color: INK, overflow: 'hidden', whiteSpace: 'nowrap' }}>factory warranty</div>
              <div style={{ position: 'absolute', left: 0, top: 150, height: 110, width: BW, borderRadius: 12, background: GOLD, opacity: r(F(41.7)), display: 'flex', alignItems: 'center', paddingLeft: 20, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 34, color: INK }}>the plan you bought</div>
              <div style={{ position: 'absolute', left: -8, top: -16, width: yr * 3 + 16, height: 292, borderRadius: 18, border: `6px dashed ${RED}`, opacity: r(TWICE) }} />
            </div>
            <div style={{ textAlign: 'center', marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: RED, opacity: r(TWICE) }}>same years, paid twice?</div>
            <div style={{ textAlign: 'center', marginTop: 8, fontFamily: FONT_BODY, fontSize: 26, color: MUTED, opacity: r(THREE) }}>factory terms vary by maker; some plans start later</div>
          </div>
        ) : null}

        {/* the other way: save it */}
        {saveOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: BW, top: 520, opacity: saveOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>$57/month into savings · 5 years</div>
            <div style={{ margin: '24px auto 0', width: 300, height: 340, borderRadius: '40px 40px 60px 60px', border: `8px solid ${TEAL}`, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${(saved / 3420) * 100}%`, background: 'rgba(77,184,168,0.55)' }} />
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: TEAL }}>{fmt(saved)}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: r(YOURS) }}>nothing breaks? still yours.</div>
          </div>
        ) : null}

        {/* want one anyway */}
        {tipsOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: BW, top: 560, opacity: tipsOp }}>
            <Check text="price is negotiable ✓" op={r(NEGOT)} color={TEAL} />
            <Check text="you don't have to buy it today ✓" op={r(TODAY)} color={GOLD} />
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="how much of the $2,800 goes to fixing your car?" durSec={5.5} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        numbers illustrative · terms vary · read the contract · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short69Warranty;
