import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, Stamp, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #31: student-loan capitalized interest (immersive, 66s)
// =============================================================================
export const compositionConfig = {
  id: 'Short50StudentLoan',
  durationInSeconds: 65.9,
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

// THE MATH: $20,000 unsubsidized @ 6.5%, 4y school + 6mo grace = 4.5y → $5,850 accrued (simple).
// Capitalizes → $25,850; 10-yr standard $293.52/mo → $35,223 total.
// Pay $108.33/mo interest in school → $227.10/mo on $20k = $27,252 + $5,850 = $33,102. Keep $2,121.

const T20 = F(0.95); // "twenty thousand" @ 0.96
const T35 = F(5.3); // "thirty-five thousand" @ 5.31
const WARN = F(6.75); // "Nobody warned you" @ 6.75
const DOC_IN = F(8.0); // "unsubsidized loan" @ 8.38
const SIGN_IN = F(11.4); // "interest starts the day you sign" @ 11.44
const NOT_IN = F(13.1); // "Not the day you graduate" @ 13.12
const YEARS_IN = F(15.15); // "Four years of school" @ 15.19
const GRACE_IN = F(16.65); // "Six months of grace" @ 16.68
const PILE_IN = F(19.7); // "piles up quietly" @ 20.22
const PAUSE_FROM = F(22.5);
const PAUSE_DUR = F(4.6);
const REVEAL = F(28.0); // "Five thousand, eight hundred and fifty" @ 28.03
const CAP_IN = F(33.45); // "capitalizes" @ 33.50
const ADD_IN = F(35.4); // "added to your balance" @ 35.43
const OWE_IN = F(37.95); // "twenty-five eight fifty" @ 37.99
const IOI_IN = F(41.15); // "interest on that interest" @ 41.19
const PAY_IN = F(44.5); // "two ninety-four a month" @ 44.55
const TOT_IN = F(46.7); // "Thirty-five thousand, two hundred" @ 46.71
const TWIST = F(50.05); // "But pay just the interest" @ 50.10
const P108 = F(52.6); // "a hundred and eight a month" @ 52.61
const NOCAP = F(54.45); // "nothing capitalizes" @ 54.49
const SAME = F(56.5); // "Same loan. Same rate." @ 56.53
const KEEP = F(58.6); // "You keep about twenty-one hundred" @ 58.64
const OUTRO = F(61.8); // "You borrowed twenty." @ 61.81
const LOOP = F(64.8);
const END = F(65.9);

const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const Short50StudentLoan: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));

  // hook bar: borrowed vs paid back
  const hookOp = Math.max(early, prog(f, F(0.4), F(0.8)) * (1 - prog(f, DOC_IN - 8, DOC_IN)), outro);
  const grow = Math.max(early, outro, EASE_INOUT(prog(f, T35, T35 + 24)));
  const warnOp = prog(f, WARN, WARN + 6) * (1 - prog(f, DOC_IN - 8, DOC_IN));
  const payoffOp = Math.max(early, outro);

  // loan doc
  const docOp = prog(f, DOC_IN, DOC_IN + 8) * (1 - prog(f, YEARS_IN - 8, YEARS_IN));
  const signOp = prog(f, SIGN_IN, SIGN_IN + 6);
  const notOp = prog(f, NOT_IN, NOT_IN + 6);

  // timeline
  const tlOp = prog(f, YEARS_IN, YEARS_IN + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const yearsFill = EASE_INOUT(prog(f, YEARS_IN, GRACE_IN));
  const graceFill = EASE_INOUT(prog(f, GRACE_IN, F(18.2)));
  const pile = EASE_INOUT(prog(f, YEARS_IN, F(21.8)));

  // reveal: the balance merge
  const revOp = prog(f, REVEAL, REVEAL + 8) * (1 - prog(f, TWIST - 8, TWIST));
  const accrued = 5850 * EASE_INOUT(prog(f, REVEAL, REVEAL + 30));
  const merge = EASE_INOUT(prog(f, ADD_IN, ADD_IN + 18));
  const oweOp = prog(f, OWE_IN, OWE_IN + 6);
  const ioiOp = prog(f, IOI_IN, IOI_IN + 6);
  const payOp = prog(f, PAY_IN, PAY_IN + 6);
  const totOp = prog(f, TOT_IN, TOT_IN + 6);
  const totPop = 1 + 0.12 * (1 - EASE_INOUT(prog(f, TOT_IN, TOT_IN + 10)));

  // twist
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const r = (at: number) => prog(f, at, at + 6);

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const BAR_W = 780;
  const bar = (label: string, amount: number, max: number, color: string, op: number, w = 1) => (
    <div style={{ marginBottom: 30, opacity: op }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginBottom: 8 }}>
        <span>{label}</span>
        <span style={{ color }}>{fmt(amount)}</span>
      </div>
      <div style={{ width: BAR_W, height: 70, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
        <div style={{ width: (BAR_W * amount * w) / max, height: 70, borderRadius: 12, background: color }} />
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'BORROWED $20,000', color: '#ffffff' },
              { text: 'PAID BACK $35,223', color: RED },
            ]}
            subtitle="the student-loan interest trap"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="THE LOAN" color={TEAL} y={200} at={DOC_IN} until={F(15.0)} />
        <Kicker text="WHILE YOU'RE IN SCHOOL" color={GOLD} y={200} at={YEARS_IN} until={F(22.3)} />
        <Kicker text="GRADUATION DAY" color={RED} y={200} at={REVEAL} until={F(49.9)} />
        <Kicker text="THE FIX" color={TEAL} y={200} at={TWIST} until={F(61.6)} />

        {/* hook bars */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 130, top: 560, opacity: hookOp }}>
            {bar('borrowed', 20000, 35223, TEAL, Math.max(early, outro, prog(f, T20, T20 + 6)))}
            {bar('paid back over 10 years', 35223, 35223, RED, Math.max(early, outro, prog(f, T35, T35 + 6)), grow)}
          </div>
        ) : null}
        <div style={{ position: 'absolute', left: 0, right: 40, top: 960, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 66, color: GOLD, opacity: warnOp }}>nobody warned you 🤐</div>
        <div style={{ position: 'absolute', left: 0, right: 40, top: 950, textAlign: 'center', opacity: payoffOp }}>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>total interest you paid</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 88, color: RED }}>+$15,223</div>
        </div>

        {/* the loan document */}
        {docOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, right: 210, top: 470, opacity: docOp }}>
            <div style={{ background: '#e9e4d6', borderRadius: 14, padding: '34px 40px', color: INK }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, opacity: 0.6 }}>FEDERAL DIRECT LOAN</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64 }}>$20,000</div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 38 }}>UNSUBSIDIZED · 6.5%</div>
              <div style={{ marginTop: 26, borderTop: '3px solid #0f1216', paddingTop: 10, fontFamily: FONT_BODY, fontSize: 30, fontStyle: 'italic' }}>x  your signature ✍️</div>
            </div>
            <div style={{ marginTop: 34, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: RED, opacity: signOp }}>interest starts: TODAY</div>
            <div style={{ marginTop: 10, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 42, color: MUTED, opacity: notOp, textDecoration: 'line-through' }}>not at graduation 🎓</div>
          </div>
        ) : null}

        {/* the timeline */}
        {tlOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, right: 160, top: 520, opacity: tlOp }}>
            <div style={{ display: 'flex', gap: 10 }}>
              {['YR 1', 'YR 2', 'YR 3', 'YR 4'].map((y, i) => (
                <div key={y} style={{ flex: 2, height: 90, borderRadius: 10, background: yearsFill * 4 > i ? '#3a4350' : 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: '#e6e9ee' }}>{y}</div>
              ))}
              <div style={{ flex: 1, height: 90, borderRadius: 10, background: graceFill > 0.5 ? GOLD : 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22, color: INK }}>GRACE</div>
            </div>
            <div style={{ marginTop: 18, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, textAlign: 'center' }}>payments: $0 · interest: running</div>
            <div style={{ marginTop: 40, display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', width: 760 }}>
              {Array.from({ length: 27 }, (_, i) => (
                <div key={i} style={{ width: 68, height: 68, borderRadius: 34, background: RED, opacity: pile * 27 > i ? 0.85 : 0.06, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 30, color: INK }}>$</div>
              ))}
            </div>
            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: RED, opacity: prog(f, PILE_IN, PILE_IN + 6) }}>piling up quietly…</div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 130, top: 470, opacity: revOp }}>
            <div style={{ textAlign: 'center', width: BAR_W, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: RED, opacity: 1 - 0.6 * merge }}>{fmt(accrued)}</div>
            <div style={{ textAlign: 'center', width: BAR_W, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginBottom: 30 }}>unpaid interest at graduation</div>
            <div style={{ width: BAR_W, height: 80, borderRadius: 12, background: 'rgba(255,255,255,0.06)', display: 'flex', overflow: 'hidden' }}>
              <div style={{ width: (BAR_W * 20000) / 25850, background: TEAL }} />
              <div style={{ width: (BAR_W * 5850 * merge) / 25850, background: RED }} />
            </div>
            <div style={{ marginTop: 14, textAlign: 'center', width: BAR_W, opacity: oweOp }}>
              <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 40, color: '#e6e9ee' }}>new balance </span>
              <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: GOLD }}>$25,850</span>
            </div>
            <div style={{ marginTop: 10, textAlign: 'center', width: BAR_W, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: RED, opacity: ioiOp }}>interest on interest 🔁</div>
            <div style={{ marginTop: 20, textAlign: 'center', width: BAR_W, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 40, color: '#e6e9ee', opacity: payOp }}>$294/mo × 120 months</div>
            <div style={{ textAlign: 'center', width: BAR_W, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: RED, opacity: totOp, transform: `scale(${totPop})` }}>$35,223</div>
          </div>
        ) : null}
        {revOp > 0.01 ? <Stamp text="CAPITALIZED" color={RED} at={CAP_IN} until={ADD_IN + 18} x={540} y={560} size={80} rotate={-8} /> : null}

        {/* the twist */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: twistOp }}>
            <div style={{ padding: '24px 30px', borderRadius: 18, border: `3px solid ${TEAL}`, marginBottom: 24 }}>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 38, color: '#e6e9ee' }}>pay the interest in school</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 66, color: TEAL, opacity: r(P108) }}>≈ $108/month</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(NOCAP) }}>nothing capitalizes ✓</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '2px solid rgba(255,255,255,0.1)', opacity: r(SAME) }}>
              <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 38, color: '#e6e9ee' }}>let it capitalize</span>
              <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED }}>$35,223</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '2px solid rgba(255,255,255,0.1)', opacity: r(SAME) }}>
              <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 38, color: '#e6e9ee' }}>pay interest early</span>
              <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: TEAL }}>$33,102</span>
            </div>
            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 84, color: GOLD, opacity: r(KEEP) }}>you keep ≈ $2,100</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="4.5 years of unpaid interest. how much?" durSec={4.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · 10-yr standard plan · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short50StudentLoan;
