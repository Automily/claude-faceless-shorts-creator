import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, Stamp, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #32: skipping the 401(k) match (immersive, 64.7s)
// =============================================================================
export const compositionConfig = {
  id: 'Short51Match',
  durationInSeconds: 64.7,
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

// THE MATH: $60k salary, match 100% up to 4% = $2,400/yr. Pre-tax at 22%: take-home −$1,872/yr = −$156/mo.
// $4,800/yr × 30y @ 7% = $453,412; the match half = $226,706. (7% illustrative; check vesting.)

const SKIP_IN = F(3.6); // "You skip it" @ 3.63
const COST_IN = F(7.3); // "two hundred twenty thousand" @ 7.32
const PAY_IN = F(9.45); // "You make sixty thousand" @ 9.48
const MATCH_IN = F(12.6); // "matches every dollar" @ 12.63
const YR_IN = F(16.75); // "twenty-four hundred a year" @ 16.79
const RENT_IN = F(19.6); // "rent is due" @ 19.63
const PAUSE_FROM = F(21.3);
const PAUSE_DUR = F(4.7);
const TAX = F(26.4); // "First, it comes out pre-tax" @ 26.46
const BRK = F(29.25); // "twenty-two percent bracket" @ 29.28
const DROP = F(32.45); // "a hundred fifty-six a month" @ 32.49
const EMP = F(34.9); // "Then your employer adds" @ 34.92
const EMP2 = F(36.25); // "another twenty-four hundred" @ 36.26
const FREE = F(37.3); // "Free." @ 37.32
const HUND = F(38.5); // "a hundred percent return" @ 38.54
const GROW = F(41.3); // "Forty-eight hundred a year" @ 41.32
const BIG = F(46.3); // "four hundred fifty thousand" @ 46.31
const HALF = F(48.35); // "Half of it, from the match" @ 48.35
const TWIST = F(51.75); // "Can't afford the full four percent?" @ 51.78
const ONE = F(54.1); // "Start with one" @ 54.10
const RAISE = F(55.7); // "Raise it a point" @ 55.75
const TABLE = F(58.2); // "don't leave the match on the table" @ 58.25
const OUTRO = F(61.45); // "Free money." @ 61.46
const LOOP = F(63.5);
const END = F(64.7);

const fv = (years: number) => (4800 * (Math.pow(1.07, years) - 1)) / 0.07;
const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const Short51Match: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  // hook: the enrollment form
  const formOp = Math.max(early, prog(f, F(0.4), F(0.8)) * (1 - prog(f, PAY_IN - 8, PAY_IN)), outro);
  const skipped = Math.max(early, outro, r(SKIP_IN));
  const payoffOp = Math.max(early, outro, r(COST_IN) * (1 - prog(f, PAY_IN - 8, PAY_IN)));

  // setup: the paycheck
  const payOp = prog(f, PAY_IN, PAY_IN + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const rentShake = f > RENT_IN && f < RENT_IN + 16 ? Math.sin(f * 2.2) * 8 * (1 - (f - RENT_IN) / 16) : 0;

  // reveal 1: the tax math
  const taxOp = prog(f, TAX, TAX + 8) * (1 - prog(f, EMP - 8, EMP));
  // reveal 2: the two stacks
  const stackOp = prog(f, EMP, EMP + 8) * (1 - prog(f, GROW - 8, GROW));
  const youH = 300;
  const empH = 300 * EASE_INOUT(prog(f, EMP2, EMP2 + 14));
  // reveal 3: growth chart
  const chartOp = prog(f, GROW, GROW + 8) * (1 - prog(f, TWIST - 8, TWIST));
  const grow = EASE_INOUT(prog(f, GROW + 6, BIG));
  const half = r(HALF);

  // twist: the step ladder
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const steps = Math.min(4, 1 * r(ONE) + 3 * EASE_INOUT(prog(f, RAISE, RAISE + 50)));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const row = (k: string, v: string, color: string, op: number, big = false) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 0', borderBottom: '2px solid rgba(255,255,255,0.1)', opacity: op }}>
      <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: big ? 44 : 38, color: '#e6e9ee' }}>{k}</span>
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: big ? 96 : 60, color }}>{v}</span>
    </div>
  );

  // chart geometry
  const CW = 760;
  const CH = 460;
  const pts = Array.from({ length: 31 }, (_, y) => ({ x: (CW * y) / 30, y: CH - (CH * fv(y)) / fv(30) }));
  const shown = Math.max(1, Math.round(30 * grow));
  const line = pts.slice(0, shown + 1).map((p, i) => `${i ? 'L' : 'M'} ${p.x} ${p.y}`).join(' ');
  const area = `${line} L ${pts[shown].x} ${CH} L 0 ${CH} Z`;
  const halfArea = pts.slice(0, shown + 1).map((p, i) => `${i ? 'L' : 'M'} ${p.x} ${CH - (CH - p.y) / 2}`).join(' ') + ` L ${pts[shown].x} ${CH} L 0 ${CH} Z`;

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'FREE MONEY', color: '#ffffff' },
              { text: 'YOU SAID NO', color: RED },
            ]}
            subtitle="the 401(k) match you skipped"
            y={110}
            size={90}
            warm
          />
        </div>

        <Kicker text="THE OFFER" color={TEAL} y={200} at={PAY_IN} until={F(21.1)} />
        <Kicker text="THE PAYCHECK MATH" color={GOLD} y={200} at={TAX} until={F(34.7)} />
        <Kicker text="THE MATCH" color={TEAL} y={200} at={EMP} until={F(41.1)} />
        <Kicker text="30 YEARS LATER" color={GOLD} y={200} at={GROW} until={F(51.5)} />
        <Kicker text="THE FIX" color={TEAL} y={200} at={TWIST} until={F(61.2)} />

        {/* hook: enrollment form */}
        {formOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 180, right: 220, top: 500, opacity: formOp }}>
            <div style={{ background: '#e9e4d6', borderRadius: 16, padding: '30px 38px', color: INK }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, opacity: 0.6 }}>401(k) ENROLLMENT</div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, marginTop: 6 }}>Employer match: 100% up to 4%</div>
              {[['4% (full match)', false], ['0% (not now)', true]].map(([label, pick]) => (
                <div key={label as string} style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 18, fontFamily: FONT_BODY, fontSize: 36 }}>
                  <div style={{ width: 44, height: 44, border: '4px solid #0f1216', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: RED }}>{pick && skipped > 0.5 ? '✗' : ''}</div>
                  <span>{label as string}</span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
        <div style={{ position: 'absolute', left: 0, right: 40, top: 960, textAlign: 'center', opacity: payoffOp }}>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>match skipped, 30 years</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: RED }}>−$226,706</div>
        </div>

        {/* setup: paycheck */}
        {payOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: payOp }}>
            {row('your salary', '$60,000', '#ffffff', r(PAY_IN))}
            {row('employer match', '$1 for $1', TEAL, r(MATCH_IN))}
            {row('up to 4% =', '$2,400/yr', GOLD, r(YR_IN))}
            <div style={{ marginTop: 40, textAlign: 'center', opacity: r(RENT_IN), transform: `translateX(${rentShake}px)` }}>
              <span style={{ display: 'inline-block', padding: '16px 34px', borderRadius: 14, border: `4px solid ${RED}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: RED }}>🏠 RENT DUE</span>
            </div>
          </div>
        ) : null}

        {/* reveal 1: tax */}
        {taxOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: taxOp }}>
            {row('you put in', '−$200/mo', '#ffffff', r(TAX))}
            {row('tax you skip (22%)', '+$44/mo', TEAL, r(BRK))}
            {row('take-home', '−$156/mo', GOLD, r(DROP), true)}
          </div>
        ) : null}

        {/* reveal 2: the stacks */}
        {stackOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 480, height: 640, opacity: stackOp }}>
            <div style={{ position: 'absolute', bottom: 120, left: 80, width: 260, height: youH, background: '#3a4350', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#fff' }}>$2,400</div>
            <div style={{ position: 'absolute', bottom: 120, right: 80, width: 260, height: empH, background: TEAL, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: INK, overflow: 'hidden' }}>$2,400</div>
            <div style={{ position: 'absolute', bottom: 60, left: 80, width: 260, textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>you</div>
            <div style={{ position: 'absolute', bottom: 60, right: 80, width: 260, textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: TEAL }}>employer</div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: GOLD, opacity: r(HUND) }}>+100% on day one</div>
          </div>
        ) : null}
        {stackOp > 0.01 ? <Stamp text="FREE" color={TEAL} at={FREE} until={HUND + 4} x={540} y={620} size={90} rotate={-8} /> : null}

        {/* reveal 3: the chart */}
        {chartOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 470, opacity: chartOp }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, marginBottom: 18 }}>$4,800/yr · 30 yrs · 7%</div>
            <svg width={CW} height={CH}>
              <path d={area} fill={GOLD} opacity={0.18} />
              <path d={halfArea} fill={TEAL} opacity={0.55 * half} />
              <path d={line} fill="none" stroke={GOLD} strokeWidth={8} />
            </svg>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: GOLD, textAlign: 'center', width: CW }}>{fmt(fv(30 * grow))}</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: TEAL, textAlign: 'center', width: CW, opacity: half }}>from the match: $226,706</div>
          </div>
        ) : null}

        {/* twist: ladder */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 480, opacity: twistOp }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 22, height: 440 }}>
              {[1, 2, 3, 4].map((p, i) => (
                <div key={p} style={{ flex: 1, height: 100 + i * 100, borderRadius: 14, background: steps > i + 0.5 ? (p === 4 ? GOLD : TEAL) : 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 16, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: steps > i + 0.5 ? INK : MUTED }}>{p}%</div>
              ))}
            </div>
            <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED, opacity: r(RAISE) }}>
              <span>start</span><span>raise</span><span>raise</span><span>raise</span>
            </div>
            <div style={{ marginTop: 34, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD, opacity: r(TABLE) }}>never leave the match 🫴</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="skip a 4% match. what does it really cost?" durSec={4.7} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        7% illustrative, not guaranteed · check vesting · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short51Match;
