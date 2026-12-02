import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #39: the weekly lottery habit (immersive, 61.6s)
// =============================================================================
export const compositionConfig = {
  id: 'Short58Lotto',
  durationInSeconds: 61.6,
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

// THE MATH: $20/week × 52 × 30 = $31,200 cash. Invested at 7%/yr (weekly compounding) = $106,298.
// Jackpot odds ≈ 1 in 290 million (Powerball 1 in 292.2M; Mega Millions ~1 in 290M).

const fv = (years: number) => {
  const r = 0.07 / 52;
  const n = 52 * years;
  return (20 * (Math.pow(1 + r, n) - 1)) / r;
};

const LIFE = F(3.55); // "a better life" @ 3.57
const HUNDRED = F(6.9); // "about a hundred thousand" @ 6.96
const ODDS = F(10.85); // "one in two hundred ninety million" @ 10.88
const NOTHING = F(15.5); // "feels like nothing" @ 15.54
const WEEKLY = F(16.8); // "So you play every single week" @ 16.84
const LUCKY = F(18.7); // "Same lucky numbers" @ 18.73
const PAUSE_FROM = F(21.55);
const PAUSE_DUR = F(6.0);
const CASH = F(30.4); // "thirty-one thousand, two hundred" @ 30.43
const INVEST = F(33.95); // "But if you'd invested" @ 33.95
const GROWN = F(37.8); // "a hundred and six thousand" @ 37.85
const KEEP = F(42.3); // "a hundred and six thousand you actually get to keep" @ 42.34
const TWIST = F(46.7); // "Still want the thrill?" @ 46.71
const ONE = F(48.75); // "Buy one dollar ticket" @ 48.77
const NINETEEN = F(50.45); // "Invest the other nineteen" @ 50.46
const ODDS2 = F(52.6); // "Your odds of retiring comfortably" @ 52.65
const OUTRO = F(57.1); // "Twenty dollars a week." @ 57.15
const LOOP = F(60.2);
const END = F(61.6);

const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const Ticket: React.FC<{ op?: number; nums?: string }> = ({ op = 1, nums = '07 · 12 · 25 · 31 · 44' }) => (
  <div style={{ opacity: op, background: '#f6eccc', borderRadius: 14, padding: '18px 26px', color: INK, border: '4px dashed #c8a850', width: 560, margin: '0 auto' }}>
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, opacity: 0.6 }}>JACKPOT · $20 PLAY</div>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, letterSpacing: 2 }}>{nums}</div>
  </div>
);

const Short58Lotto: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  const payoffOp = Math.max(early, outro);
  const hookOp = prog(f, F(0.4), F(0.8)) * (1 - prog(f, ODDS - 30, ODDS - 22));
  const oddsOp = prog(f, ODDS - 22, ODDS - 14) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const weeks = EASE_INOUT(prog(f, WEEKLY, WEEKLY + 120));

  const chartOp = prog(f, CASH - 40, CASH - 32) * (1 - prog(f, TWIST - 8, TWIST));
  const cashFill = EASE_INOUT(prog(f, CASH - 30, CASH + 10));
  const growFill = EASE_INOUT(prog(f, INVEST + 6, GROWN + 10));
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const BW = 760;
  const bar = (label: string, amount: number, w: number, color: string, op: number) => (
    <div style={{ marginBottom: 34, opacity: op }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: BW, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginBottom: 8 }}>
        <span>{label}</span><span style={{ color }}>{fmt(amount * w)}</span>
      </div>
      <div style={{ width: BW, height: 80, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
        <div style={{ width: (BW * amount * w) / 106298, height: 80, borderRadius: 12, background: color }} />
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
              { text: '$20 A WEEK ON TICKETS', color: '#ffffff' },
              { text: '30 YEARS: $106,298', color: RED },
            ]}
            subtitle="the cost of the weekly lottery habit"
            y={110}
            size={78}
            warm
          />
        </div>

        <Kicker text="THE ODDS" color={GOLD} y={200} at={ODDS - 22} until={F(21.3)} />
        <Kicker text="30 YEARS LATER" color={RED} y={200} at={CASH - 40} until={F(46.5)} />
        <Kicker text="STILL WANT THE THRILL?" color={TEAL} y={200} at={TWIST} until={F(56.9)} />

        {/* frame 0 / outro */}
        {payoffOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 520, opacity: payoffOp }}>
            {bar('spent on tickets', 31200, 1, RED, 1)}
            {bar('invested instead (7%)', 106298, 1, TEAL, 1)}
          </div>
        ) : null}

        {/* hook */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 540, opacity: hookOp, textAlign: 'center' }}>
            <Ticket />
            <div style={{ marginTop: 36, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: r(LIFE) }}>a shot at a better life ✨</div>
            <div style={{ marginTop: 14, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: RED, opacity: r(HUNDRED) }}>30 yrs: ≈ −$100,000</div>
          </div>
        ) : null}

        {/* the odds + the habit */}
        {oddsOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: oddsOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>jackpot odds</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 74, color: GOLD, opacity: r(ODDS) }}>1 in 290,000,000</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 40, color: '#e6e9ee', opacity: r(NOTHING) }}>$20 feels like nothing 🤷</div>
            <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(13, 1fr)', gap: 6, opacity: r(WEEKLY) }}>
              {Array.from({ length: 52 }, (_, i) => (
                <div key={i} style={{ height: 34, borderRadius: 5, background: weeks * 52 > i ? GOLD : 'rgba(255,255,255,0.06)' }} />
              ))}
            </div>
            <div style={{ marginTop: 10, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED, opacity: r(WEEKLY) }}>every week · year after year</div>
            <div style={{ marginTop: 14, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 38, color: GOLD, opacity: r(LUCKY) }}>same lucky numbers since 25 🍀</div>
          </div>
        ) : null}

        {/* 30 years */}
        {chartOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 520, opacity: chartOp }}>
            {bar('spent on tickets', 31200, cashFill, RED, 1)}
            {bar('invested at 7%', fv(30 * growFill) / 106298, 106298, TEAL, r(INVEST))}
            <div style={{ width: BW, textAlign: 'center', marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD, opacity: r(KEEP) }}>not a jackpot.</div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: '#e6e9ee', opacity: r(KEEP + 20) }}>but you keep all of it 🏦</div>
          </div>
        ) : null}

        {/* the twist */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: twistOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30 }}>
              <div style={{ opacity: r(ONE), padding: '20px 30px', borderRadius: 16, border: `4px dashed ${GOLD}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD }}>$1 🎟️</div>
              <div style={{ opacity: r(NINETEEN), padding: '20px 30px', borderRadius: 16, border: `4px solid ${TEAL}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: TEAL }}>$19 📈</div>
            </div>
            <div style={{ marginTop: 40, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(NINETEEN + 20) }}>$19/week invested for 30 years</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: TEAL, opacity: r(NINETEEN + 20) }}>≈ $101,000</div>
            <div style={{ marginTop: 20, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 44, color: '#e6e9ee', opacity: r(ODDS2) }}>your odds of retiring well: ⬆️</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$20 a week for 30 years. the real cost?" durSec={6.0} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        7% illustrative, not guaranteed · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short58Lotto;
